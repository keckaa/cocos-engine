/****************************************************************************
 Copyright (c) 2026 Xiamen Yaji Software Co., Ltd.

 http://www.cocos.com

 Permission is hereby granted, free of charge, to any person obtaining a copy
 of this software and associated documentation files (the "Software"), to deal
 in the Software without restriction, including without limitation the rights
 to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in
 all copies or substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 THE SOFTWARE.
****************************************************************************/

#include "NativeVideoGLES.h"

#if CC_PLATFORM == CC_PLATFORM_ANDROID

    #include <android/native_window_jni.h>

    #include <algorithm>
    #include <chrono>
    #include <cstring>
    #include <limits>
    #include <vector>

    #include "application/ApplicationManager.h"
    #include "base/Log.h"
    #include "gfx-base/AndroidNativeVideo.h"
    #include "base/Scheduler.h"
    #include "engine/BaseEngine.h"
    #include "engine/EngineEvents.h"
    #include "platform/interfaces/modules/ISystemWindow.h"
    #include "renderer/gfx-base/GFXDevice.h"
    #include "platform/java/jni/JniHelper.h"

namespace cc {
namespace gfx {
namespace {

bool hasExtension(const char *extensions, const char *required) {
    if (extensions == nullptr || required == nullptr || *required == '\0') return false;
    const size_t requiredLength = std::strlen(required);
    const char *position = extensions;
    while ((position = std::strstr(position, required)) != nullptr) {
        const bool startsAtBoundary = position == extensions || position[-1] == ' ';
        const char tail = position[requiredLength];
        if (startsAtBoundary && (tail == '\0' || tail == ' ')) return true;
        position += requiredLength;
    }
    return false;
}

void clearGLErrors() {
    while (glGetError() != GL_NO_ERROR) {
    }
}

constexpr const char *SURFACE_TEXTURE_CLASS = "com/cocos/lib/CocosVideoSurfaceTexture";

bool clearJniException(JNIEnv *env, const char *action) {
    if (env == nullptr || !env->ExceptionCheck()) return false;
    env->ExceptionDescribe();
    env->ExceptionClear();
    CC_LOG_ERROR("[NativeVideoGPU] SurfaceTexture JNI exception action=%s", action);
    return true;
}

jlong surfaceTextureDiagnosticIdentity(void *javaObject) {
    if (javaObject == nullptr) return 0;
    JniMethodInfo method;
    if (!JniHelper::getMethodInfo(
            method, SURFACE_TEXTURE_CLASS, "diagnosticIdentity", "()J")) {
        return 0;
    }
    const jlong result = method.env->CallLongMethod(
        static_cast<jobject>(javaObject), method.methodID);
    const bool failed = clearJniException(method.env, "diagnosticIdentity");
    method.env->DeleteLocalRef(method.classID);
    return failed ? 0 : result;
}

class NativeVideoPresentationGate final {
public:
    static NativeVideoPresentationGate &instance() {
        // The listeners must outlive every pooled SurfaceTexture transport.
        static auto *gate = new NativeVideoPresentationGate();
        return *gate;
    }

    bool isAvailable() const {
        return _appActive.load(std::memory_order_acquire)
            && _windowAvailable.load(std::memory_order_acquire);
    }

    bool waitUntilAvailable(int32_t timeoutMs) {
        if (timeoutMs < 0) return false;
        if (isAvailable()) return true;
        std::unique_lock<std::mutex> lock(_mutex);
        if (timeoutMs == 0) return isAvailable();
        _condition.wait_for(lock, std::chrono::milliseconds(timeoutMs), [this]() {
            return isAvailable();
        });
        return isAvailable();
    }

private:
    NativeVideoPresentationGate() {
        _presentationSuspendedListener.bind([this](uint32_t windowId) {
            if (windowId != ISystemWindow::mainWindowId) return;
            _appActive.store(false, std::memory_order_release);
            _condition.notify_all();
            CC_LOG_INFO("[NativeVideoGPU] SurfaceTexture app presentation suspended window=%u",
                        windowId);
        });
        _presentationResumedListener.bind([this](uint32_t windowId) {
            if (windowId != ISystemWindow::mainWindowId) return;
            _appActive.store(true, std::memory_order_release);
            _condition.notify_all();
            CC_LOG_INFO("[NativeVideoGPU] SurfaceTexture app presentation resumed window=%u",
                        windowId);
        });
        _windowDestroyListener.bind([this](uint32_t windowId) {
            if (windowId != ISystemWindow::mainWindowId) return;
            _windowAvailable.store(false, std::memory_order_release);
            _condition.notify_all();
            CC_LOG_INFO("[NativeVideoGPU] SurfaceTexture presentation suspended window=%u",
                        windowId);
        });
        _windowRecreatedListener.bind([this](uint32_t windowId) {
            if (windowId != ISystemWindow::mainWindowId) return;
            _windowAvailable.store(true, std::memory_order_release);
            _condition.notify_all();
            CC_LOG_INFO("[NativeVideoGPU] SurfaceTexture presentation resumed window=%u",
                        windowId);
        });
    }

    std::atomic<bool> _appActive{true};
    std::atomic<bool> _windowAvailable{true};
    std::mutex _mutex;
    std::condition_variable _condition;
    events::WindowPresentationSuspended::Listener _presentationSuspendedListener;
    events::WindowPresentationResumed::Listener _presentationResumedListener;
    events::WindowDestroy::Listener _windowDestroyListener;
    events::WindowRecreated::Listener _windowRecreatedListener;
};

} // namespace

class NativeVideoSurfaceTexturePool final {
public:
    static NativeVideoSurfaceTexturePool &instance() {
        // SurfaceTexture transports are a process-lifetime engine baseline.
        // Deliberately keep the pool alive until Android tears down the process.
        static auto *pool = new NativeVideoSurfaceTexturePool();
        return *pool;
    }

    std::shared_ptr<NativeVideoSurfaceTexture> acquire(uint32_t width, uint32_t height) {
        NativeVideoSurfaceTexture *surfaceTexture = nullptr;
        bool reused = false;
        {
            std::lock_guard<std::mutex> lock(_mutex);
            if (!_idle.empty()) {
                surfaceTexture = _idle.back();
                _idle.pop_back();
                reused = true;
            }
        }

        if (surfaceTexture == nullptr) {
            surfaceTexture = new NativeVideoSurfaceTexture();
            if (!surfaceTexture->initialize(width, height)) {
                // A partially initialized transport has never been connected to
                // MediaCodec. Keep it process-owned instead of exercising a
                // vendor runtime destruction path that is known to be unsafe.
                std::lock_guard<std::mutex> lock(_mutex);
                _quarantined.push_back(surfaceTexture);
                return nullptr;
            }
            std::lock_guard<std::mutex> lock(_mutex);
            ++_created;
        }

        if (!surfaceTexture->prepareForReuse(width, height)) {
            std::lock_guard<std::mutex> lock(_mutex);
            _quarantined.push_back(surfaceTexture);
            return nullptr;
        }

        NativeVideoSurfaceTexturePoolDiagnostics diagnostics;
        {
            std::lock_guard<std::mutex> lock(_mutex);
            ++_active;
            _peak = std::max(_peak, _active);
            if (reused) ++_reused;
            diagnostics = diagnosticsLocked();
        }
        CC_LOG_INFO("[NativeVideoGPU] SurfaceTexture pool action=%s surface=%p active=%u idle=%u peak=%u created=%llu reused=%llu baseline=%lld size=%ux%u",
                    reused ? "reuse" : "create", static_cast<void *>(surfaceTexture),
                    diagnostics.active, diagnostics.idle,
                    diagnostics.peak, static_cast<unsigned long long>(diagnostics.created),
                    static_cast<unsigned long long>(diagnostics.reused),
                    static_cast<long long>(surfaceTexture->producerSequenceBaseline()),
                    width, height);
        return std::shared_ptr<NativeVideoSurfaceTexture>(
            surfaceTexture, [](NativeVideoSurfaceTexture *value) {
                NativeVideoSurfaceTexturePool::instance().release(value);
            });
    }

    void release(NativeVideoSurfaceTexture *surfaceTexture) {
        if (surfaceTexture == nullptr) return;
        NativeVideoSurfaceTexturePoolDiagnostics diagnostics;
        {
            std::lock_guard<std::mutex> lock(_mutex);
            if (_active > 0) --_active;
            _idle.push_back(surfaceTexture);
            diagnostics = diagnosticsLocked();
        }
        CC_LOG_INFO("[NativeVideoGPU] SurfaceTexture pool action=idle surface=%p active=%u idle=%u peak=%u created=%llu reused=%llu",
                    static_cast<void *>(surfaceTexture), diagnostics.active, diagnostics.idle, diagnostics.peak,
                    static_cast<unsigned long long>(diagnostics.created),
                    static_cast<unsigned long long>(diagnostics.reused));
    }

    NativeVideoSurfaceTexturePoolDiagnostics diagnostics() const {
        std::lock_guard<std::mutex> lock(_mutex);
        return diagnosticsLocked();
    }

private:
    NativeVideoSurfaceTexturePoolDiagnostics diagnosticsLocked() const {
        NativeVideoSurfaceTexturePoolDiagnostics result;
        result.active = _active;
        result.idle = static_cast<uint32_t>(_idle.size());
        result.peak = _peak;
        result.created = _created;
        result.reused = _reused;
        return result;
    }

    mutable std::mutex _mutex;
    std::vector<NativeVideoSurfaceTexture *> _idle;
    std::vector<NativeVideoSurfaceTexture *> _quarantined;
    uint32_t _active{0};
    uint32_t _peak{0};
    uint64_t _created{0};
    uint64_t _reused{0};
};

std::shared_ptr<NativeVideoSurfaceTexture> NativeVideoSurfaceTexture::create(
    uint32_t width, uint32_t height) {
    if (!androidVideo::isSupported() || width == 0 || height == 0) return nullptr;
    return NativeVideoSurfaceTexturePool::instance().acquire(width, height);
}

NativeVideoSurfaceTexturePoolDiagnostics NativeVideoSurfaceTexture::poolDiagnostics() {
    return NativeVideoSurfaceTexturePool::instance().diagnostics();
}

void NativeVideoSurfaceTexture::initializePresentationTracking() {
    if (androidVideo::isSupported()) std::ignore = NativeVideoPresentationGate::instance();
}

bool NativeVideoSurfaceTexture::isPresentationAvailable() {
    return androidVideo::isSupported() && NativeVideoPresentationGate::instance().isAvailable();
}

bool NativeVideoSurfaceTexture::waitForPresentationAvailable(int32_t timeoutMs) {
    return androidVideo::isSupported() && NativeVideoPresentationGate::instance().waitUntilAvailable(timeoutMs);
}

bool NativeVideoSurfaceTexture::initialize(uint32_t width, uint32_t height) {
    JNIEnv *env = JniHelper::getEnv();
    if (env == nullptr) return false;
    jobject localObject = JniHelper::newObject(
        SURFACE_TEXTURE_CLASS, static_cast<jint>(width), static_cast<jint>(height));
    if (localObject == nullptr || clearJniException(env, "construct")) {
        if (localObject != nullptr) env->DeleteLocalRef(localObject);
        return false;
    }

    JniMethodInfo method;
    if (!JniHelper::getMethodInfo(
            method, SURFACE_TEXTURE_CLASS, "getSurface", "()Landroid/view/Surface;")) {
        env->DeleteLocalRef(localObject);
        return false;
    }
    jobject surface = method.env->CallObjectMethod(localObject, method.methodID);
    method.env->DeleteLocalRef(method.classID);
    if (surface == nullptr || clearJniException(method.env, "getSurface")) {
        if (surface != nullptr) method.env->DeleteLocalRef(surface);
        env->DeleteLocalRef(localObject);
        return false;
    }
    ANativeWindow *window = ANativeWindow_fromSurface(method.env, surface);
    method.env->DeleteLocalRef(surface);
    if (window == nullptr) {
        env->DeleteLocalRef(localObject);
        return false;
    }

    jobject globalObject = env->NewGlobalRef(localObject);
    env->DeleteLocalRef(localObject);
    if (globalObject == nullptr || clearJniException(env, "NewGlobalRef")) {
        ANativeWindow_release(window);
        return false;
    }
    _javaObject = globalObject;
    _window = window;
    _width = width;
    _height = height;
    _transform = {1.F, 0.F, 0.F, 0.F,
                  0.F, 1.F, 0.F, 0.F,
                  0.F, 0.F, 1.F, 0.F,
                  0.F, 0.F, 0.F, 1.F};
    return true;
}

bool NativeVideoSurfaceTexture::prepareForReuse(uint32_t width, uint32_t height) {
    if (_javaObject == nullptr || _window == nullptr || width == 0 || height == 0) return false;
    const uint32_t previousWidth = this->width();
    const uint32_t previousHeight = this->height();
    JniMethodInfo method;
    if (!JniHelper::getMethodInfo(
            method, SURFACE_TEXTURE_CLASS, "prepareForReuse", "(II)J")) {
        return false;
    }
    const jlong baseline = method.env->CallLongMethod(
        static_cast<jobject>(_javaObject), method.methodID,
        static_cast<jint>(width), static_cast<jint>(height));
    const bool failed = clearJniException(method.env, "prepareForReuse");
    method.env->DeleteLocalRef(method.classID);
    if (failed || baseline == std::numeric_limits<jlong>::min()) {
        CC_LOG_WARNING("[NativeVideoGPU] SurfaceTexture prepare-for-reuse failed surface=%p javaSurfaceId=%lld size=%ux%u",
                       static_cast<void *>(this),
                       static_cast<long long>(surfaceTextureDiagnosticIdentity(_javaObject)),
                       width, height);
        return false;
    }

    _width.store(width, std::memory_order_release);
    _height.store(height, std::memory_order_release);
    _producerSequenceBaseline.store(static_cast<int64_t>(baseline), std::memory_order_release);
    _timestampNs = -1;
    {
        std::lock_guard<std::mutex> lock(_updateMutex);
        const uint64_t sequence = baseline > 0 ? static_cast<uint64_t>(baseline) : 0;
        _requestedSequence = sequence;
        _completedSequence = sequence;
        _suspendedSequence = sequence;
        _failedSequence = sequence;
    }
    CC_LOG_INFO("[NativeVideoGPU] SurfaceTexture prepare-for-reuse surface=%p javaSurfaceId=%lld baseline=%lld previousSize=%ux%u size=%ux%u",
                static_cast<void *>(this),
                static_cast<long long>(surfaceTextureDiagnosticIdentity(_javaObject)),
                static_cast<long long>(baseline), previousWidth, previousHeight, width, height);
    return true;
}

bool NativeVideoSurfaceTexture::synchronizeFrameCallbacks(int64_t *producedSequence) const {
    if (_javaObject == nullptr || producedSequence == nullptr) return false;
    JniMethodInfo method;
    if (!JniHelper::getMethodInfo(
            method, SURFACE_TEXTURE_CLASS, "synchronizeFrameCallbacks", "()J")) {
        return false;
    }
    const jlong result = method.env->CallLongMethod(
        static_cast<jobject>(_javaObject), method.methodID);
    const bool failed = clearJniException(method.env, "synchronizeFrameCallbacks");
    method.env->DeleteLocalRef(method.classID);
    if (failed || result == std::numeric_limits<jlong>::min()) return false;
    *producedSequence = static_cast<int64_t>(result);
    return true;
}

NativeVideoSurfaceTextureReuseStatus NativeVideoSurfaceTexture::prepareForReuseAndDrain(
    uint32_t width, uint32_t height, bool *drained,
    NativeVideoSurfaceTextureUpdateContext updateContext,
    const std::function<bool()> &isCancelled) {
    using ReuseStatus = NativeVideoSurfaceTextureReuseStatus;
    if (drained != nullptr) *drained = false;
#if CC_DEBUG
    _reuseDrainObserved.store(false, std::memory_order_release);
    _reuseDrainAcknowledged.store(false, std::memory_order_release);
    _reuseDrainSequence.store(0, std::memory_order_release);
    _reuseDrainTextureBefore.store(0, std::memory_order_release);
    _reuseDrainTextureAfter.store(0, std::memory_order_release);
    _reuseDrainTimestampNs.store(-1, std::memory_order_release);
#endif
    if (_javaObject == nullptr || _window == nullptr || width == 0 || height == 0) {
        return ReuseStatus::FAILED;
    }

    const auto cancelled = [&isCancelled]() { return isCancelled && isCancelled(); };
    if (cancelled()) return ReuseStatus::CANCELLED;
    int64_t producedSequence = 0;
    if (!synchronizeFrameCallbacks(&producedSequence)) return ReuseStatus::FAILED;
    if (cancelled()) return ReuseStatus::CANCELLED;
    const uint64_t textureBefore = textureSequence();
    const bool hadResidual = producedSequence > static_cast<int64_t>(textureBefore);
    CC_LOG_INFO("[NativeVideoGPU] SurfaceTexture reuse check surface=%p "
                "producerSequence=%lld textureSequence=%llu residual=%s",
                static_cast<void *>(this), static_cast<long long>(producedSequence),
                static_cast<unsigned long long>(textureBefore), hadResidual ? "true" : "false");
    if (hadResidual) {
        if (!isPresentationAvailable()) return ReuseStatus::SUSPENDED;
        const ExternalVideoFrame frame{
            this, this->width(), this->height(),
            {0, 0, this->width(), this->height()},
            ExternalVideoFrameSource::ANDROID_SURFACE_TEXTURE,
            static_cast<uint64_t>(producedSequence),
        };
        if (!requestUpdate(frame, updateContext)) return ReuseStatus::FAILED;
        auto status = NativeVideoSurfaceTextureUpdateStatus::PENDING;
        // A pending Scheduler/device request may legitimately span many frames.
        // Preserve cancellation and actual failure without a queue-time deadline.
        do {
            status = waitForUpdate(static_cast<uint64_t>(producedSequence), 10);
            if (status == NativeVideoSurfaceTextureUpdateStatus::FAILED) {
                return ReuseStatus::FAILED;
            }
            if (cancelled()) return ReuseStatus::CANCELLED;
            if (status == NativeVideoSurfaceTextureUpdateStatus::SUSPENDED
                || (status == NativeVideoSurfaceTextureUpdateStatus::PENDING
                    && !isPresentationAvailable())) {
                return ReuseStatus::SUSPENDED;
            }
        } while (status == NativeVideoSurfaceTextureUpdateStatus::PENDING);
        const uint64_t textureAfter = textureSequence();
        if (status != NativeVideoSurfaceTextureUpdateStatus::SUCCEEDED
            || textureAfter < static_cast<uint64_t>(producedSequence)) {
            CC_LOG_WARNING("[NativeVideoGPU] SurfaceTexture reuse drain failed surface=%p "
                           "producerSequence=%lld textureBefore=%llu textureAfter=%llu status=%u",
                           static_cast<void *>(this), static_cast<long long>(producedSequence),
                           static_cast<unsigned long long>(textureBefore),
                           static_cast<unsigned long long>(textureAfter),
                           static_cast<unsigned int>(status));
            return ReuseStatus::FAILED;
        }
        if (drained != nullptr) *drained = true;
#if CC_DEBUG
        _reuseDrainObserved.store(true, std::memory_order_release);
        _reuseDrainAcknowledged.store(true, std::memory_order_release);
        _reuseDrainSequence.store(static_cast<uint64_t>(producedSequence), std::memory_order_release);
        _reuseDrainTextureBefore.store(textureBefore, std::memory_order_release);
        _reuseDrainTextureAfter.store(textureAfter, std::memory_order_release);
        _reuseDrainTimestampNs.store(_timestampNs, std::memory_order_release);
#endif
        CC_LOG_INFO("[NativeVideoGPU] SurfaceTexture reuse drain surface=%p "
                    "producerSequence=%lld textureBefore=%llu textureAfter=%llu",
                    static_cast<void *>(this), static_cast<long long>(producedSequence),
                    static_cast<unsigned long long>(textureBefore),
                    static_cast<unsigned long long>(textureAfter));
    }

    if (cancelled()) return ReuseStatus::CANCELLED;
    if (!prepareForReuse(width, height)) return ReuseStatus::FAILED;

    // prepareForReuse has its own callback-handler barrier. A callback that
    // appears after the drain is therefore never hidden by the new baseline.
    int64_t verifiedSequence = 0;
    if (!synchronizeFrameCallbacks(&verifiedSequence)
        || verifiedSequence > static_cast<int64_t>(textureSequence())) {
        CC_LOG_WARNING("[NativeVideoGPU] SurfaceTexture reuse baseline invalid surface=%p "
                       "baseline=%lld textureSequence=%llu",
                       static_cast<void *>(this), static_cast<long long>(verifiedSequence),
                       static_cast<unsigned long long>(textureSequence()));
        return ReuseStatus::FAILED;
    }
    return cancelled() ? ReuseStatus::CANCELLED : ReuseStatus::SUCCEEDED;
}

#if CC_DEBUG
NativeVideoSurfaceTextureReuseDiagnostic NativeVideoSurfaceTexture::reuseDrainDiagnostic() const {
    NativeVideoSurfaceTextureReuseDiagnostic result;
    result.observed = _reuseDrainObserved.load(std::memory_order_acquire);
    result.acknowledged = _reuseDrainAcknowledged.load(std::memory_order_acquire);
    result.sequence = _reuseDrainSequence.load(std::memory_order_acquire);
    result.textureBefore = _reuseDrainTextureBefore.load(std::memory_order_acquire);
    result.textureAfter = _reuseDrainTextureAfter.load(std::memory_order_acquire);
    result.timestampNs = _reuseDrainTimestampNs.load(std::memory_order_acquire);
    return result;
}
#endif

NativeVideoSurfaceTexture::~NativeVideoSurfaceTexture() {
    CC_LOG_INFO("[NativeVideoGPU] SurfaceTexture destroy surface=%p texture=%u context=%p",
                static_cast<void *>(this), _texture, eglGetCurrentContext());
    if (_texture != 0) {
        if (eglGetCurrentContext() != EGL_NO_CONTEXT) {
            JniMethodInfo detach;
            if (JniHelper::getMethodInfo(
                    detach, SURFACE_TEXTURE_CLASS, "detachFromGLContext", "()V")) {
                detach.env->CallVoidMethod(static_cast<jobject>(_javaObject), detach.methodID);
                clearJniException(detach.env, "detachFromGLContext");
                detach.env->DeleteLocalRef(detach.classID);
            }
            glDeleteTextures(1, &_texture);
        } else {
            CC_LOG_WARNING("[NativeVideoGPU] SurfaceTexture OES texture released without current context id=%u",
                           _texture);
        }
        _texture = 0;
    }
    // Drop every native producer reference before releasing the Java
    // SurfaceTexture consumer. Older vendor Binder implementations can crash
    // while processing deferred producer dereferences in the opposite order.
    if (_window != nullptr) {
        ANativeWindow_release(_window);
        _window = nullptr;
    }
    JNIEnv *env = JniHelper::getEnv();
    if (env != nullptr && _javaObject != nullptr) {
        JniMethodInfo method;
        if (JniHelper::getMethodInfo(method, SURFACE_TEXTURE_CLASS, "release", "()V")) {
            method.env->CallVoidMethod(static_cast<jobject>(_javaObject), method.methodID);
            clearJniException(method.env, "release");
            method.env->DeleteLocalRef(method.classID);
        }
        env->DeleteGlobalRef(static_cast<jobject>(_javaObject));
        _javaObject = nullptr;
    }
}

bool NativeVideoSurfaceTexture::isValid() const {
    return _javaObject != nullptr && _window != nullptr && width() > 0 && height() > 0;
}

bool NativeVideoSurfaceTexture::isSupported(bool requireESSL3) {
    if (!androidVideo::isSupported()) return false;
    const char *extensions = reinterpret_cast<const char *>(glGetString(GL_EXTENSIONS));
    return hasExtension(extensions, "GL_OES_EGL_image_external")
        && (!requireESSL3
            || hasExtension(extensions, "GL_OES_EGL_image_external_essl3"));
}

bool NativeVideoSurfaceTexture::adoptProducerAllocation(uint32_t width, uint32_t height) {
    if (!isValid() || width == 0 || height == 0) return false;
    _width.store(width, std::memory_order_release);
    _height.store(height, std::memory_order_release);
    return true;
}

bool NativeVideoSurfaceTexture::awaitFrameAfter(
    int64_t sequence, int32_t timeoutMs, int64_t *producedSequence) const {
    if (!isValid() || producedSequence == nullptr || timeoutMs < 0) return false;
    JniMethodInfo method;
    if (!JniHelper::getMethodInfo(
            method, SURFACE_TEXTURE_CLASS, "awaitFrameAfter", "(JI)J")) {
        CC_LOG_WARNING("[NativeVideoGPU] SurfaceTexture await-frame method-unavailable surface=%p",
                       static_cast<const void *>(this));
        return false;
    }
    const auto startedAt = std::chrono::steady_clock::now();
    const jlong result = method.env->CallLongMethod(
        static_cast<jobject>(_javaObject), method.methodID,
        static_cast<jlong>(sequence), static_cast<jint>(timeoutMs));
    const bool failed = clearJniException(method.env, "awaitFrameAfter");
    method.env->DeleteLocalRef(method.classID);
    const bool succeeded = !failed && result > sequence;
    if (failed || result <= sequence || sequence == producerSequenceBaseline()) {
        const auto elapsedNs = std::chrono::duration_cast<std::chrono::nanoseconds>(
            std::chrono::steady_clock::now() - startedAt).count();
        CC_LOG_INFO("[NativeVideoGPU] SurfaceTexture await-frame surface=%p inputSequence=%lld resultSequence=%lld timeoutMs=%d jniFailed=%s succeeded=%s elapsedNs=%lld",
                    static_cast<const void *>(this),
                    static_cast<long long>(sequence), static_cast<long long>(result), timeoutMs,
                    failed ? "true" : "false", succeeded ? "true" : "false",
                    static_cast<long long>(elapsedNs));
    }
    if (!succeeded) return false;
    *producedSequence = static_cast<int64_t>(result);
    return true;
}

bool NativeVideoSurfaceTexture::requestUpdate(
    const ExternalVideoFrame &frame,
    NativeVideoSurfaceTextureUpdateContext updateContext) {
    if (!isValid() || frame.source != this || frame.sequence == 0
        || frame.sourceType != ExternalVideoFrameSource::ANDROID_SURFACE_TEXTURE) {
        return false;
    }
    {
        std::lock_guard<std::mutex> lock(_updateMutex);
        if (_completedSequence >= frame.sequence) return true;
        if (_failedSequence >= frame.sequence) return false;
        _requestedSequence = std::max(_requestedSequence, frame.sequence);
        if (_suspendedSequence == frame.sequence) _suspendedSequence = 0;
    }
    if (!isPresentationAvailable()) {
        suspendUpdate(frame.sequence);
        return true;
    }
    auto self = shared_from_this();
    const auto consumeOnDevice = [self, frame]() {
        if (!NativeVideoSurfaceTexture::isPresentationAvailable()) {
            self->suspendUpdate(frame.sequence);
            return true;
        }
        auto *device = Device::getInstance();
        if (device == nullptr
            || !device->consumeExternalVideoFrame(frame, self)) {
            self->completeUpdate(frame.sequence, false);
            return false;
        }
        return true;
    };
    if (updateContext == NativeVideoSurfaceTextureUpdateContext::COCOS_THREAD) {
        return consumeOnDevice();
    }

    const auto application = ApplicationManager::getInstance()->getCurrentApp();
    const auto engine = application ? application->getEngine() : nullptr;
    const auto scheduler = engine ? engine->getScheduler() : nullptr;
    if (!scheduler) {
        std::lock_guard<std::mutex> lock(_updateMutex);
        _failedSequence = std::max(_failedSequence, frame.sequence);
        _updateCondition.notify_all();
        return false;
    }
    scheduler->performFunctionInCocosThread([consumeOnDevice]() {
        consumeOnDevice();
    });
    return true;
}

NativeVideoSurfaceTextureUpdateStatus NativeVideoSurfaceTexture::updateStatusLocked(
    uint64_t sequence) const {
    if (_completedSequence >= sequence) {
        return NativeVideoSurfaceTextureUpdateStatus::SUCCEEDED;
    }
    if (_failedSequence >= sequence) {
        return NativeVideoSurfaceTextureUpdateStatus::FAILED;
    }
    if (_suspendedSequence >= sequence) {
        return NativeVideoSurfaceTextureUpdateStatus::SUSPENDED;
    }
    return NativeVideoSurfaceTextureUpdateStatus::PENDING;
}

NativeVideoSurfaceTextureUpdateStatus NativeVideoSurfaceTexture::waitForUpdate(
    uint64_t sequence, int32_t timeoutMs) const {
    if (sequence == 0 || timeoutMs < 0) {
        return NativeVideoSurfaceTextureUpdateStatus::FAILED;
    }
    std::unique_lock<std::mutex> lock(_updateMutex);
    if (updateStatusLocked(sequence) == NativeVideoSurfaceTextureUpdateStatus::PENDING
        && timeoutMs > 0) {
        _updateCondition.wait_for(
            lock, std::chrono::milliseconds(timeoutMs), [this, sequence]() {
                return updateStatusLocked(sequence)
                    != NativeVideoSurfaceTextureUpdateStatus::PENDING;
            });
    }
    return updateStatusLocked(sequence);
}

void NativeVideoSurfaceTexture::completeUpdate(uint64_t sequence, bool succeeded) {
    {
        std::lock_guard<std::mutex> lock(_updateMutex);
        if (succeeded) {
            _completedSequence = std::max(_completedSequence, sequence);
        } else {
            _failedSequence = std::max(_failedSequence, sequence);
        }
        if (_suspendedSequence <= sequence) _suspendedSequence = 0;
    }
    _updateCondition.notify_all();
}

void NativeVideoSurfaceTexture::suspendUpdate(uint64_t sequence) {
    {
        std::lock_guard<std::mutex> lock(_updateMutex);
        if (_completedSequence >= sequence || _failedSequence >= sequence) return;
        _suspendedSequence = std::max(_suspendedSequence, sequence);
    }
    _updateCondition.notify_all();
}

bool NativeVideoSurfaceTexture::updateTexture(uint64_t sequence) {
    if (sequence == 0) return false;
    if (_textureSequence.load(std::memory_order_acquire) >= sequence) return true;
    if (!isValid()) return false;
    const int64_t baseline = producerSequenceBaseline();
    const bool firstUpdateForReuse = _textureSequence.load(std::memory_order_acquire)
        <= static_cast<uint64_t>(baseline);
    if (firstUpdateForReuse) {
        CC_LOG_INFO("[NativeVideoGPU] SurfaceTexture update-begin surface=%p texture=%u sequence=%llu baseline=%lld context=%p",
                    static_cast<void *>(this), _texture,
                    static_cast<unsigned long long>(sequence), static_cast<long long>(baseline),
                    eglGetCurrentContext());
    }
    clearGLErrors();
    if (_texture == 0) {
        glGenTextures(1, &_texture);
        glBindTexture(GL_TEXTURE_EXTERNAL_OES, _texture);
        glTexParameteri(GL_TEXTURE_EXTERNAL_OES, GL_TEXTURE_MIN_FILTER, GL_LINEAR);
        glTexParameteri(GL_TEXTURE_EXTERNAL_OES, GL_TEXTURE_MAG_FILTER, GL_LINEAR);
        glTexParameteri(GL_TEXTURE_EXTERNAL_OES, GL_TEXTURE_WRAP_S, GL_CLAMP_TO_EDGE);
        glTexParameteri(GL_TEXTURE_EXTERNAL_OES, GL_TEXTURE_WRAP_T, GL_CLAMP_TO_EDGE);
        if (_texture == 0 || glGetError() != GL_NO_ERROR) {
            if (_texture != 0) glDeleteTextures(1, &_texture);
            _texture = 0;
            return false;
        }
        JniMethodInfo attach;
        if (!JniHelper::getMethodInfo(
                attach, SURFACE_TEXTURE_CLASS, "attachToGLContext", "(I)Z")) {
            glDeleteTextures(1, &_texture);
            _texture = 0;
            return false;
        }
        const jboolean attached = attach.env->CallBooleanMethod(
            static_cast<jobject>(_javaObject), attach.methodID, static_cast<jint>(_texture));
        const bool failed = clearJniException(attach.env, "attachToGLContext");
        attach.env->DeleteLocalRef(attach.classID);
        if (failed || attached != JNI_TRUE) {
            CC_LOG_WARNING("[NativeVideoGPU] SurfaceTexture attach failed surface=%p texture=%u sequence=%llu",
                           static_cast<void *>(this),
                           _texture, static_cast<unsigned long long>(sequence));
            glDeleteTextures(1, &_texture);
            _texture = 0;
            return false;
        }
        CC_LOG_INFO("[NativeVideoGPU] SurfaceTexture attach surface=%p texture=%u sequence=%llu",
                    static_cast<void *>(this),
                    _texture, static_cast<unsigned long long>(sequence));
    }

    JniMethodInfo update;
    if (!JniHelper::getMethodInfo(
            update, SURFACE_TEXTURE_CLASS, "updateTexture", "([F)J")) {
        return false;
    }
    jfloatArray matrix = update.env->NewFloatArray(16);
    if (matrix == nullptr) {
        update.env->DeleteLocalRef(update.classID);
        return false;
    }
    const jlong timestamp = update.env->CallLongMethod(
        static_cast<jobject>(_javaObject), update.methodID, matrix);
    const bool failed = clearJniException(update.env, "updateTexture");
    if (!failed && timestamp != std::numeric_limits<jlong>::min()) {
        update.env->GetFloatArrayRegion(matrix, 0, 16, _transform.data());
    }
    update.env->DeleteLocalRef(matrix);
    update.env->DeleteLocalRef(update.classID);
    if (failed || timestamp == std::numeric_limits<jlong>::min()) {
        if (firstUpdateForReuse) {
            CC_LOG_WARNING("[NativeVideoGPU] SurfaceTexture update failed surface=%p texture=%u sequence=%llu timestamp=%lld",
                           static_cast<void *>(this),
                           _texture, static_cast<unsigned long long>(sequence),
                           static_cast<long long>(timestamp));
        }
        return false;
    }
    _timestampNs = static_cast<int64_t>(timestamp);
    if (glGetError() != GL_NO_ERROR) {
        if (firstUpdateForReuse) {
            CC_LOG_WARNING("[NativeVideoGPU] SurfaceTexture update GL error surface=%p texture=%u sequence=%llu",
                           static_cast<void *>(this),
                           _texture, static_cast<unsigned long long>(sequence));
        }
        return false;
    }
    _textureSequence.store(sequence, std::memory_order_release);
    if (firstUpdateForReuse) {
        CC_LOG_INFO("[NativeVideoGPU] SurfaceTexture update-return surface=%p texture=%u sequence=%llu timestampNs=%lld context=%p",
                    static_cast<void *>(this),
                    _texture, static_cast<unsigned long long>(sequence),
                    static_cast<long long>(_timestampNs), eglGetCurrentContext());
    }
    return true;
}

bool NativeVideoGLESImport::isSupported(EGLDisplay display, bool requireESSL3) {
    if (!androidVideo::hardwareBuffers().available()
        || display == EGL_NO_DISPLAY || eglGetNativeClientBufferANDROID == nullptr
        || eglCreateImageKHR == nullptr || eglDestroyImageKHR == nullptr
        || eglQueryString == nullptr
        || glEGLImageTargetTexture2DOES == nullptr) {
        return false;
    }
    const char *eglExtensions = eglQueryString(display, EGL_EXTENSIONS);
    const char *glExtensions = reinterpret_cast<const char *>(glGetString(GL_EXTENSIONS));
    return hasExtension(eglExtensions, "EGL_ANDROID_image_native_buffer")
        && hasExtension(glExtensions, "GL_OES_EGL_image_external")
        && (!requireESSL3
            || hasExtension(glExtensions, "GL_OES_EGL_image_external_essl3"));
}

bool NativeVideoGLESImport::validateHardwareBuffer(const ExternalVideoFrame &frame) {
    if (!frame.isValid() || !androidVideo::hardwareBuffers().available()
        || frame.sourceType != ExternalVideoFrameSource::ANDROID_HARDWARE_BUFFER) {
        return false;
    }
    AHardwareBuffer_Desc desc{};
    androidVideo::hardwareBuffers().describe(static_cast<AHardwareBuffer *>(frame.source), &desc);
    return desc.width > 0 && desc.height > 0
        && desc.width == frame.allocationWidth && desc.height == frame.allocationHeight
        && (desc.usage & AHARDWAREBUFFER_USAGE_GPU_SAMPLED_IMAGE) != 0;
}

std::shared_ptr<NativeVideoGLESImport> NativeVideoGLESImport::create(
    EGLDisplay display, AHardwareBuffer *hardwareBuffer) {
    AHardwareBuffer_Desc desc{};
    if (!hardwareBuffer || !isSupported(display, false)) return nullptr;
    androidVideo::hardwareBuffers().describe(hardwareBuffer, &desc);
    const ExternalVideoFrame fullFrame{
        hardwareBuffer, desc.width, desc.height,
        {0, 0, desc.width, desc.height},
    };
    if (!validateHardwareBuffer(fullFrame)) {
        return nullptr;
    }

    EGLClientBuffer clientBuffer = eglGetNativeClientBufferANDROID(hardwareBuffer);
    if (clientBuffer == nullptr) {
        CC_LOG_WARNING("[NativeVideoGPU] GLES AHardwareBuffer client buffer unavailable buffer=%p",
                       static_cast<void *>(hardwareBuffer));
        return nullptr;
    }

    const EGLint attributes[]{EGL_IMAGE_PRESERVED_KHR, EGL_TRUE, EGL_NONE};
    EGLImageKHR image = eglCreateImageKHR(
        display, EGL_NO_CONTEXT, EGL_NATIVE_BUFFER_ANDROID, clientBuffer, attributes);
    if (image == EGL_NO_IMAGE_KHR) {
        CC_LOG_WARNING("[NativeVideoGPU] GLES EGLImage import failed buffer=%p error=0x%x",
                       static_cast<void *>(hardwareBuffer), eglGetError());
        return nullptr;
    }

    clearGLErrors();
    GLuint texture = 0;
    glGenTextures(1, &texture);
    glBindTexture(GL_TEXTURE_EXTERNAL_OES, texture);
    glTexParameteri(GL_TEXTURE_EXTERNAL_OES, GL_TEXTURE_MIN_FILTER, GL_LINEAR);
    glTexParameteri(GL_TEXTURE_EXTERNAL_OES, GL_TEXTURE_MAG_FILTER, GL_LINEAR);
    glTexParameteri(GL_TEXTURE_EXTERNAL_OES, GL_TEXTURE_WRAP_S, GL_CLAMP_TO_EDGE);
    glTexParameteri(GL_TEXTURE_EXTERNAL_OES, GL_TEXTURE_WRAP_T, GL_CLAMP_TO_EDGE);
    glEGLImageTargetTexture2DOES(GL_TEXTURE_EXTERNAL_OES, image);
    const GLenum error = glGetError();
    if (texture == 0 || error != GL_NO_ERROR) {
        if (texture != 0) glDeleteTextures(1, &texture);
        eglDestroyImageKHR(display, image);
        CC_LOG_WARNING("[NativeVideoGPU] GLES external texture import failed buffer=%p error=0x%x",
                       static_cast<void *>(hardwareBuffer), error);
        return nullptr;
    }

    auto imported = std::shared_ptr<NativeVideoGLESImport>(new NativeVideoGLESImport());
    imported->_display = display;
    imported->_image = image;
    imported->_hardwareBuffer = hardwareBuffer;
    imported->_texture = texture;
    imported->_width = desc.width;
    imported->_height = desc.height;
    androidVideo::hardwareBuffers().acquire(hardwareBuffer);
    return imported;
}

NativeVideoGLESImport::~NativeVideoGLESImport() {
    if (_texture != 0) glDeleteTextures(1, &_texture);
    if (_display != EGL_NO_DISPLAY && _image != EGL_NO_IMAGE_KHR
        && eglDestroyImageKHR != nullptr) {
        eglDestroyImageKHR(_display, _image);
    }
    if (_hardwareBuffer != nullptr) androidVideo::hardwareBuffers().release(_hardwareBuffer);
}

std::shared_ptr<NativeVideoGLESFrameSync> NativeVideoGLESFrameSync::create(
    EGLDisplay display,
    std::shared_ptr<NativeVideoGLESImport> imported,
    std::shared_ptr<const void> lifetime) {
    if (display == EGL_NO_DISPLAY || !lifetime
        || eglCreateSyncKHR == nullptr || eglDestroySyncKHR == nullptr
        || eglClientWaitSyncKHR == nullptr || eglQueryString == nullptr
        || !hasExtension(eglQueryString(display, EGL_EXTENSIONS), "EGL_KHR_fence_sync")) {
        return nullptr;
    }
    const EGLSyncKHR sync = eglCreateSyncKHR(display, EGL_SYNC_FENCE_KHR, nullptr);
    if (sync == EGL_NO_SYNC_KHR) return nullptr;
    glFlush();
    auto frameSync = std::shared_ptr<NativeVideoGLESFrameSync>(
        new NativeVideoGLESFrameSync());
    frameSync->_display = display;
    frameSync->_sync = sync;
    frameSync->_imported = std::move(imported);
    frameSync->_lifetime = std::move(lifetime);
    return frameSync;
}

NativeVideoGLESFrameSync::~NativeVideoGLESFrameSync() {
    if (_display != EGL_NO_DISPLAY && _sync != EGL_NO_SYNC_KHR
        && eglDestroySyncKHR != nullptr) {
        eglDestroySyncKHR(_display, _sync);
    }
}

bool NativeVideoGLESFrameSync::isSignaled() const {
    if (_display == EGL_NO_DISPLAY || _sync == EGL_NO_SYNC_KHR
        || eglClientWaitSyncKHR == nullptr) {
        return false;
    }
    return eglClientWaitSyncKHR(_display, _sync, 0, 0)
        == EGL_CONDITION_SATISFIED_KHR;
}

bool NativeVideoGLESFrameSync::wait() const {
    if (_display == EGL_NO_DISPLAY || _sync == EGL_NO_SYNC_KHR
        || eglClientWaitSyncKHR == nullptr) {
        return false;
    }
    return eglClientWaitSyncKHR(
        _display, _sync, EGL_SYNC_FLUSH_COMMANDS_BIT_KHR, EGL_FOREVER_KHR)
        == EGL_CONDITION_SATISFIED_KHR;
}

} // namespace gfx
} // namespace cc

#endif
