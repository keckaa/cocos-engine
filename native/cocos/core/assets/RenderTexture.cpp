/****************************************************************************
 Copyright (c) 2021-2023 Xiamen Yaji Software Co., Ltd.

 http://www.cocos.com

 Permission is hereby granted, free of charge, to any person obtaining a copy
 of this software and associated documentation files (the "Software"), to deal
 in the Software without restriction, including without limitation the rights to
 use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies
 of the Software, and to permit persons to whom the Software is furnished to do so,
 subject to the following conditions:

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

#include "core/assets/RenderTexture.h"
#include "core/Root.h"
#include "core/platform/Debug.h"
#include "core/utils/IDGenerator.h"
#include "renderer/gfx-base/GFXDef-common.h"
#include "renderer/gfx-base/GFXDevice.h"
#include "scene/RenderWindow.h"

namespace cc {

namespace {
gfx::RenderPassInfo getDefaultRenderPassInfo(gfx::Device *device) {
    gfx::RenderPassInfo info;
    info.colorAttachments.push_back({
        gfx::Format::RGBA8,
        gfx::SampleCount::X1,
        gfx::LoadOp::CLEAR,
        gfx::StoreOp::STORE,
        device->getGeneralBarrier({
            gfx::AccessFlagBit::FRAGMENT_SHADER_READ_TEXTURE,
            gfx::AccessFlagBit::FRAGMENT_SHADER_READ_TEXTURE,
        }),
    });
    info.depthStencilAttachment.format = gfx::Format::DEPTH_STENCIL;
    return info;
}
} // namespace

RenderTexture::RenderTexture() = default;
RenderTexture::~RenderTexture() = default;

void RenderTexture::initialize(const IRenderTextureCreateInfo &info) {
    _name = info.name.has_value() ? info.name.value() : "";
    _width = info.width;
    _height = info.height;
    initWindow(info);
}

void RenderTexture::reset(const IRenderTextureCreateInfo &info) {
    initialize(info);
}

bool RenderTexture::destroy() {
    if (_window != nullptr) {
        auto *device = getGFXDevice();
        auto *target = getGFXTexture();
        if (device != nullptr && target != nullptr) {
            device->releaseExternalVideoFrameTarget(target);
        }
    }
    if (_window != nullptr) {
        Root::getInstance()->destroyWindow(_window);
        _window = nullptr;
    }
    return Super::destroy();
}

void RenderTexture::resize(uint32_t width, uint32_t height) {
    _width = std::floor(clampf(static_cast<float>(width), 1.F, 2048.F));
    _height = std::floor(clampf(static_cast<float>(height), 1.F, 2048.F));
    if (_window != nullptr) {
        auto *device = getGFXDevice();
        auto *target = getGFXTexture();
        if (device != nullptr && target != nullptr) {
            device->releaseExternalVideoFrameTarget(target);
        }
        _window->resize(_width, _height);
    }
    // emit(ccstd::string("resize"), _window); //TODO(xwx): not inherit form Eventify in Asset base class
}

gfx::Texture *RenderTexture::getGFXTexture() const {
    return _window ? _window->getFramebuffer()->getColorTextures()[0] : nullptr;
}

bool RenderTexture::uploadRGBAFrame(const uint8_t *source, uint32_t width, uint32_t height, uint32_t rowStridePixels) {
    if (!isValid() || source == nullptr || width == 0 || height == 0 || rowStridePixels < width || width != _width || height != _height || _window == nullptr) {
        return false;
    }

    auto *framebuffer = _window->getFramebuffer();
    if (framebuffer == nullptr || framebuffer->getColorTextures().empty()) {
        return false;
    }

    auto *texture = framebuffer->getColorTextures()[0];
    auto *device = getGFXDevice();
    if (texture == nullptr || device == nullptr || texture->getFormat() != gfx::Format::RGBA8
        || !gfx::hasFlag(texture->getInfo().usage, gfx::TextureUsageBit::TRANSFER_DST)) {
        return false;
    }

    gfx::BufferTextureCopy region;
    region.buffStride = rowStridePixels;
    region.buffTexHeight = height;
    region.texExtent.width = width;
    region.texExtent.height = height;
    const uint8_t *buffers[1]{source};
    device->copyBuffersToTexture(buffers, texture, &region, 1);
    return true;
}

bool RenderTexture::blitGFXFrame(gfx::Texture *source) {
    if (!isValid() || source == nullptr || _window == nullptr) {
        return false;
    }

    auto *framebuffer = _window->getFramebuffer();
    if (framebuffer == nullptr || framebuffer->getColorTextures().empty()) {
        return false;
    }

    auto *target = framebuffer->getColorTextures()[0];
    auto *device = getGFXDevice();
    if (target == nullptr || device == nullptr || source == target
        || target->getFormat() != gfx::Format::RGBA8
        || source->getFormat() != gfx::Format::RGBA8
        || source->getWidth() != _width || source->getHeight() != _height
        || !gfx::hasFlag(source->getInfo().usage, gfx::TextureUsageBit::TRANSFER_SRC)
        || !gfx::hasFlag(target->getInfo().usage, gfx::TextureUsageBit::TRANSFER_DST)) {
        return false;
    }

    gfx::TextureBlit region;
    region.srcExtent.width = _width;
    region.srcExtent.height = _height;
    region.dstExtent.width = _width;
    region.dstExtent.height = _height;
    return device->blitTexture(source, target, &region, 1, gfx::Filter::POINT);
}

bool RenderTexture::validateExternalVideoFrame(const gfx::ExternalVideoFrame &frame) {
    if (!isValid() || !frame.isValid()) {
        return false;
    }
    auto *device = getGFXDevice();
    return device != nullptr && device->validateExternalVideoFrame(frame);
}

bool RenderTexture::blitExternalVideoFrame(const gfx::ExternalVideoFrame &frame,
                                           std::shared_ptr<const void> lifetime) {
    if (!isValid() || !frame.isValid()
        || _width != frame.visibleRect.width || _height != frame.visibleRect.height) {
        return false;
    }
#if (CC_PLATFORM == CC_PLATFORM_ANDROID) \
    || (CC_PLATFORM == CC_PLATFORM_IOS) || (CC_PLATFORM == CC_PLATFORM_MACOS)
    auto *device = getGFXDevice();
    auto *target = getGFXTexture();
    return device != nullptr && target != nullptr
        && device->blitExternalVideoFrame(frame, target, std::move(lifetime));
#else
    return false;
#endif
}

void RenderTexture::onLoaded() {
    initWindow();
}

void RenderTexture::initWindow() {
    auto *device{Root::getInstance()->getDevice()};

    cc::scene::IRenderWindowInfo windowInfo;
    windowInfo.title = _name;
    windowInfo.width = _width;
    windowInfo.height = _height;
    windowInfo.renderPassInfo = getDefaultRenderPassInfo(device);
    windowInfo.colorTextureUsage |= gfx::TextureUsageBit::TRANSFER_SRC | gfx::TextureUsageBit::TRANSFER_DST;

    if (_window != nullptr) {
        auto *device = getGFXDevice();
        auto *target = getGFXTexture();
        if (device != nullptr && target != nullptr) {
            device->releaseExternalVideoFrameTarget(target);
        }
        _window->destroy();
        _window->initialize(device, windowInfo);
    } else {
        _window = Root::getInstance()->createWindow(windowInfo);
    }
}

void RenderTexture::initWindow(const IRenderTextureCreateInfo &info) {
    auto *device{Root::getInstance()->getDevice()};

    cc::scene::IRenderWindowInfo windowInfo;
    windowInfo.title = _name;
    windowInfo.width = _width;
    windowInfo.height = _height;
    if (info.passInfo.has_value()) {
        windowInfo.renderPassInfo = info.passInfo.value();
    } else {
        windowInfo.renderPassInfo = getDefaultRenderPassInfo(device);
    }

    if (info.externalResLow.has_value()) {
        windowInfo.externalResLow = info.externalResLow.value();
    }

    if (info.externalResHigh.has_value()) {
        windowInfo.externalResHigh = info.externalResHigh.value();
    }

    if (info.externalFlag.has_value()) {
        windowInfo.externalFlag = info.externalFlag.value();
    }

    if (!info.externalFlag.has_value() || info.externalFlag.value() == gfx::TextureFlagBit::NONE) {
        windowInfo.colorTextureUsage |= gfx::TextureUsageBit::TRANSFER_SRC | gfx::TextureUsageBit::TRANSFER_DST;
    } else {
        windowInfo.colorTextureUsage |= gfx::TextureUsageBit::TRANSFER_SRC;
    }

    if (_window != nullptr) {
        auto *device = getGFXDevice();
        auto *target = getGFXTexture();
        if (device != nullptr && target != nullptr) {
            device->releaseExternalVideoFrameTarget(target);
        }
        _window->destroy();
        _window->initialize(device, windowInfo);
    } else {
        _window = Root::getInstance()->createWindow(windowInfo);
    }
}

void RenderTexture::initDefault(const ccstd::optional<ccstd::string> &uuid) {
    Super::initDefault(uuid);
    _width = 1;
    _height = 1;
    initWindow();
}

bool RenderTexture::validate() const {
    return _width >= 1 && _width <= 2048 && _height >= 1 && _height <= 2048;
}

ccstd::vector<uint8_t> RenderTexture::readPixels(uint32_t x, uint32_t y, uint32_t width, uint32_t height) const {
    auto *gfxTexture = getGFXTexture();
    if (!gfxTexture) {
        debug::errorID(7606);
        return {};
    }

    auto *gfxDevice = getGFXDevice();

    gfx::BufferTextureCopy region0{};
    region0.texOffset.x = static_cast<int32_t>(x);
    region0.texOffset.y = static_cast<int32_t>(y);
    region0.texExtent.width = width;
    region0.texExtent.height = height;

    ccstd::vector<uint8_t> buffer;
    buffer.resize(width * height * 4);
    uint8_t *pBuffer = buffer.data();
    gfxDevice->copyTextureToBuffers(gfxTexture, &pBuffer, &region0, 1);

    return buffer;
}

} // namespace cc
