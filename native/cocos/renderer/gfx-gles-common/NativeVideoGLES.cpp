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

    #include <cstring>

    #include "base/Log.h"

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

} // namespace

bool NativeVideoGLESImport::isSupported(EGLDisplay display, bool requireESSL3) {
    if (display == EGL_NO_DISPLAY || eglGetNativeClientBufferANDROID == nullptr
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
    if (!frame.isValid()) return false;
    AHardwareBuffer_Desc desc{};
    AHardwareBuffer_describe(static_cast<AHardwareBuffer *>(frame.source), &desc);
    return desc.width > 0 && desc.height > 0
        && desc.width == frame.allocationWidth && desc.height == frame.allocationHeight
        && (desc.usage & AHARDWAREBUFFER_USAGE_GPU_SAMPLED_IMAGE) != 0;
}

std::shared_ptr<NativeVideoGLESImport> NativeVideoGLESImport::create(
    EGLDisplay display, AHardwareBuffer *hardwareBuffer) {
    AHardwareBuffer_Desc desc{};
    if (hardwareBuffer != nullptr) AHardwareBuffer_describe(hardwareBuffer, &desc);
    const ExternalVideoFrame fullFrame{
        hardwareBuffer, desc.width, desc.height,
        {0, 0, desc.width, desc.height},
    };
    if (!isSupported(display, false) || !validateHardwareBuffer(fullFrame)) {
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
    AHardwareBuffer_acquire(hardwareBuffer);
    return imported;
}

NativeVideoGLESImport::~NativeVideoGLESImport() {
    if (_texture != 0) glDeleteTextures(1, &_texture);
    if (_display != EGL_NO_DISPLAY && _image != EGL_NO_IMAGE_KHR
        && eglDestroyImageKHR != nullptr) {
        eglDestroyImageKHR(_display, _image);
    }
    if (_hardwareBuffer != nullptr) AHardwareBuffer_release(_hardwareBuffer);
}

std::shared_ptr<NativeVideoGLESFrameSync> NativeVideoGLESFrameSync::create(
    EGLDisplay display,
    std::shared_ptr<NativeVideoGLESImport> imported,
    std::shared_ptr<const void> lifetime) {
    if (display == EGL_NO_DISPLAY || !imported || !lifetime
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
