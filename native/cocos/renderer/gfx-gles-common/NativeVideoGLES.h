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

#pragma once

#include "base/Macros.h"
#include "gfx-base/GFXDef.h"

#if CC_PLATFORM == CC_PLATFORM_ANDROID

    #include <android/hardware_buffer.h>
    #include <android/native_window.h>

    #include <array>
    #include <atomic>
    #include <condition_variable>
    #include <functional>
    #include <memory>
    #include <mutex>

    #include "eglw.h"
    #include "gles2w.h"

namespace cc {
namespace gfx {

enum class NativeVideoSurfaceTextureUpdateStatus : uint8_t {
    PENDING,
    SUCCEEDED,
    SUSPENDED,
    FAILED,
};

enum class NativeVideoSurfaceTextureReuseStatus : uint8_t {
    SUCCEEDED,
    SUSPENDED,
    CANCELLED,
    FAILED,
};

// The caller supplies the dispatch context explicitly. Cocos/JSB probe calls
// are already on the Cocos thread and must submit directly to DeviceAgent;
// background decode workers must marshal through the Cocos scheduler.
enum class NativeVideoSurfaceTextureUpdateContext : uint8_t {
    COCOS_THREAD,
    BACKGROUND_THREAD,
};

struct NativeVideoSurfaceTexturePoolDiagnostics {
    uint32_t active{0};
    uint32_t idle{0};
    uint32_t peak{0};
    uint64_t created{0};
    uint64_t reused{0};
};

#if CC_DEBUG
struct NativeVideoSurfaceTextureReuseDiagnostic {
    bool observed{false};
    bool acknowledged{false};
    uint64_t sequence{0};
    uint64_t textureBefore{0};
    uint64_t textureAfter{0};
    int64_t timestampNs{-1};
};
#endif

class NativeVideoSurfaceTexturePool;

class NativeVideoSurfaceTexture final
: public std::enable_shared_from_this<NativeVideoSurfaceTexture> {
public:
    static std::shared_ptr<NativeVideoSurfaceTexture> create(uint32_t width, uint32_t height);

    ~NativeVideoSurfaceTexture();

    ANativeWindow *nativeWindow() const { return _window; }
    uint32_t width() const { return _width.load(std::memory_order_acquire); }
    uint32_t height() const { return _height.load(std::memory_order_acquire); }
    GLuint texture() const { return _texture; }
    const std::array<float, 16> &transform() const { return _transform; }
    int64_t timestampNs() const { return _timestampNs; }
    uint64_t textureSequence() const { return _textureSequence.load(std::memory_order_acquire); }
    int64_t producerSequenceBaseline() const {
        return _producerSequenceBaseline.load(std::memory_order_acquire);
    }

    bool isValid() const;
    static bool isSupported(bool requireESSL3);
    static void initializePresentationTracking();
    static bool isPresentationAvailable();
    static bool waitForPresentationAvailable(int32_t timeoutMs);
    static NativeVideoSurfaceTexturePoolDiagnostics poolDiagnostics();
    bool prepareForReuse(uint32_t width, uint32_t height);
    NativeVideoSurfaceTextureReuseStatus prepareForReuseAndDrain(
        uint32_t width, uint32_t height, int32_t updateTimeoutMs, bool *drained,
        NativeVideoSurfaceTextureUpdateContext updateContext,
        const std::function<bool()> &isCancelled = {});
#if CC_DEBUG
    NativeVideoSurfaceTextureReuseDiagnostic reuseDrainDiagnostic() const;
#endif
    bool adoptProducerAllocation(uint32_t width, uint32_t height);
    bool awaitFrameAfter(int64_t sequence, int32_t timeoutMs, int64_t *producedSequence) const;
    bool requestUpdate(
        const ExternalVideoFrame &frame,
        NativeVideoSurfaceTextureUpdateContext updateContext);
    NativeVideoSurfaceTextureUpdateStatus waitForUpdate(
        uint64_t sequence, int32_t timeoutMs) const;
    void completeUpdate(uint64_t sequence, bool succeeded);
    void suspendUpdate(uint64_t sequence);
    bool updateTexture(uint64_t sequence);

private:
    friend class NativeVideoSurfaceTexturePool;

    NativeVideoSurfaceTexture() = default;

    bool initialize(uint32_t width, uint32_t height);
    bool synchronizeFrameCallbacks(int64_t *producedSequence) const;
    NativeVideoSurfaceTextureUpdateStatus updateStatusLocked(uint64_t sequence) const;

    void *_javaObject{nullptr};
    ANativeWindow *_window{nullptr};
    GLuint _texture{0};
    std::atomic<uint32_t> _width{0};
    std::atomic<uint32_t> _height{0};
    int64_t _timestampNs{-1};
    std::atomic<uint64_t> _textureSequence{0};
    std::atomic<int64_t> _producerSequenceBaseline{0};
    std::array<float, 16> _transform{};
    mutable std::mutex _updateMutex;
    mutable std::condition_variable _updateCondition;
    uint64_t _requestedSequence{0};
    uint64_t _completedSequence{0};
    uint64_t _suspendedSequence{0};
    uint64_t _failedSequence{0};
#if CC_DEBUG
    std::atomic<bool> _reuseDrainObserved{false};
    std::atomic<bool> _reuseDrainAcknowledged{false};
    std::atomic<uint64_t> _reuseDrainSequence{0};
    std::atomic<uint64_t> _reuseDrainTextureBefore{0};
    std::atomic<uint64_t> _reuseDrainTextureAfter{0};
    std::atomic<int64_t> _reuseDrainTimestampNs{-1};
#endif
};

class NativeVideoGLESImport final {
public:
    static bool isSupported(EGLDisplay display, bool requireESSL3);
    static bool validateHardwareBuffer(const ExternalVideoFrame &frame);
    static std::shared_ptr<NativeVideoGLESImport> create(
        EGLDisplay display, AHardwareBuffer *hardwareBuffer);

    ~NativeVideoGLESImport();

    AHardwareBuffer *hardwareBuffer() const { return _hardwareBuffer; }
    GLuint texture() const { return _texture; }
    uint32_t width() const { return _width; }
    uint32_t height() const { return _height; }

private:
    NativeVideoGLESImport() = default;

    EGLDisplay _display{EGL_NO_DISPLAY};
    EGLImageKHR _image{EGL_NO_IMAGE_KHR};
    AHardwareBuffer *_hardwareBuffer{nullptr};
    GLuint _texture{0};
    uint32_t _width{0};
    uint32_t _height{0};
};

class NativeVideoGLESFrameSync final {
public:
    static std::shared_ptr<NativeVideoGLESFrameSync> create(
        EGLDisplay display,
        std::shared_ptr<NativeVideoGLESImport> imported,
        std::shared_ptr<const void> lifetime);

    ~NativeVideoGLESFrameSync();

    bool isSignaled() const;
    bool wait() const;

private:
    NativeVideoGLESFrameSync() = default;

    EGLDisplay _display{EGL_NO_DISPLAY};
    EGLSyncKHR _sync{EGL_NO_SYNC_KHR};
    std::shared_ptr<NativeVideoGLESImport> _imported;
    std::shared_ptr<const void> _lifetime;
};

} // namespace gfx
} // namespace cc

#endif
