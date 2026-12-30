/****************************************************************************
 Copyright (c) 2019-2023 Xiamen Yaji Software Co., Ltd.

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

#include "GLES3Std.h"

#include "GLES3Buffer.h"
#include "GLES3CommandBuffer.h"
#include "GLES3Commands.h"
#include "GLES3DescriptorSet.h"
#include "GLES3DescriptorSetLayout.h"
#include "GLES3Device.h"
#include "GLES3Framebuffer.h"
#include "GLES3GPUObjects.h"
#include "GLES3InputAssembler.h"
#include "GLES3PipelineCache.h"
#include "GLES3PipelineLayout.h"
#include "GLES3PipelineState.h"
#include "GLES3PrimaryCommandBuffer.h"
#include "GLES3QueryPool.h"
#include "GLES3Queue.h"
#include "GLES3RenderPass.h"
#include "GLES3Shader.h"
#include "GLES3Swapchain.h"
#include "GLES3Texture.h"
#include "application/ApplicationManager.h"
#include "platform/interfaces/modules/IXRInterface.h"
#include "profiler/Profiler.h"
#include "states/GLES3GeneralBarrier.h"
#include "states/GLES3Sampler.h"

#if CC_PLATFORM == CC_PLATFORM_ANDROID
    #include "gfx-base/AndroidNativeVideo.h"

    #include <chrono>
    #include <mutex>

    #include "gfx-gles-common/NativeVideoGLES.h"
#endif

// when capturing GLES commands (RENDERDOC_HOOK_EGL=1, default value)
// renderdoc doesn't support this extension during replay
#define ALLOW_MULTISAMPLED_RENDER_TO_TEXTURE_ON_DESKTOP 0

namespace cc {
namespace gfx {

#if CC_PLATFORM == CC_PLATFORM_ANDROID
namespace {

using NativeVideoPerfClock = std::chrono::steady_clock;

double nativeVideoElapsedMs(NativeVideoPerfClock::time_point begin,
                            NativeVideoPerfClock::time_point end) {
    return std::chrono::duration<double, std::milli>(end - begin).count();
}

class NativeVideoGLES3Blitter final {
public:
    bool initialize(GLES3Device *device) {
        _gpuShader.name = "Native Video GLES3 Blit";
        _gpuShader.samplerTextures.push_back({0, 0, "u_videoFrame", Type::SAMPLER2D, 1});
        _gpuShader.gpuStages.push_back({ShaderStageFlagBit::VERTEX, R"(
            in vec2 a_position;
            in vec2 a_texCoord;
            out vec2 v_texCoord;
            void main() {
                gl_Position = vec4(a_position, 0.0, 1.0);
                v_texCoord = a_texCoord;
            }
        )"});
        _gpuShader.gpuStages.push_back({ShaderStageFlagBit::FRAGMENT, R"(
            #extension GL_OES_EGL_image_external_essl3 : require
            precision mediump float;
            in vec2 v_texCoord;
            uniform samplerExternalOES u_videoFrame;
            out vec4 o_color;
            void main() {
                o_color = vec4(texture(u_videoFrame, v_texCoord).rgb, 1.0);
            }
        )"});
        _gpuDescriptorSetLayout.descriptorCount = 1;
        _gpuDescriptorSetLayout.bindingIndices = {0};
        _gpuDescriptorSetLayout.descriptorIndices = {0};
        _gpuDescriptorSetLayout.bindings.push_back(
            {0, DescriptorType::SAMPLER_TEXTURE, 1, ShaderStageFlagBit::FRAGMENT});
        _gpuPipelineLayout.setLayouts.push_back(&_gpuDescriptorSetLayout);
        _gpuPipelineLayout.dynamicOffsetIndices.emplace_back();
        _gpuPipelineLayout.dynamicOffsetOffsets.push_back(0);

        cmdFuncGLES3CreateShader(device, &_gpuShader, &_gpuPipelineLayout);
        if (_gpuShader.glProgram == 0) return false;

        _gpuPipelineState.glPrimitive = GL_TRIANGLE_STRIP;
        _gpuPipelineState.gpuShader = &_gpuShader;
        _gpuPipelineState.rs.cullMode = CullMode::NONE;
        _gpuPipelineState.dss.depthTest = false;
        _gpuPipelineState.dss.depthWrite = false;
        _gpuPipelineState.gpuPipelineLayout = &_gpuPipelineLayout;

        _gpuVertexBuffer.usage = BufferUsage::VERTEX;
        _gpuVertexBuffer.memUsage = MemoryUsage::DEVICE;
        _gpuVertexBuffer.size = 16 * sizeof(float);
        _gpuVertexBuffer.stride = 4 * sizeof(float);
        _gpuVertexBuffer.count = 4;
        cmdFuncGLES3CreateBuffer(device, &_gpuVertexBuffer);
        const float vertices[]{
            -1.F, -1.F, 0.F, 0.F,
             1.F, -1.F, 1.F, 0.F,
            -1.F,  1.F, 0.F, 1.F,
             1.F,  1.F, 1.F, 1.F,
        };
        cmdFuncGLES3UpdateBuffer(device, &_gpuVertexBuffer, vertices, 0, sizeof(vertices));

        _gpuInputAssembler.attributes.push_back({"a_position", Format::RG32F});
        _gpuInputAssembler.attributes.push_back({"a_texCoord", Format::RG32F});
        _gpuInputAssembler.gpuVertexBuffers.push_back(&_gpuVertexBuffer);
        cmdFuncGLES3CreateInputAssembler(device, &_gpuInputAssembler);

        _gpuSampler.minFilter = Filter::LINEAR;
        _gpuSampler.magFilter = Filter::LINEAR;
        _gpuSampler.addressU = Address::CLAMP;
        _gpuSampler.addressV = Address::CLAMP;
        cmdFuncGLES3PrepareSamplerInfo(device, &_gpuSampler);

        _gpuDescriptorSet.gpuDescriptors.push_back({DescriptorType::SAMPLER_TEXTURE});
        _gpuDescriptorSet.descriptorIndices = &_gpuDescriptorSetLayout.descriptorIndices;
        _drawInfo.vertexCount = 4;
        return true;
    }

    void destroy(GLES3Device *device) {
        cmdFuncGLES3DestroyInputAssembler(device, &_gpuInputAssembler);
        cmdFuncGLES3DestroyBuffer(device, &_gpuVertexBuffer);
        cmdFuncGLES3DestroyShader(device, &_gpuShader);
    }

    bool draw(GLES3Device *device, const ExternalVideoFrame &frame,
              GLuint sourceTexture, uint32_t sourceWidth, uint32_t sourceHeight,
              const float *textureTransform, GLES3GPUTextureView *targetView) {
        auto *target = targetView != nullptr ? targetView->gpuTexture : nullptr;
        if (target == nullptr || target->format != Format::RGBA8
            || !hasFlag(target->usage, TextureUsageBit::COLOR_ATTACHMENT)
            || sourceTexture == 0
            || sourceWidth != frame.allocationWidth
            || sourceHeight != frame.allocationHeight
            || frame.visibleRect.width != target->width
            || frame.visibleRect.height != target->height) {
            return false;
        }

        GLES3GPUTexture source;
        source.type = TextureType::TEX2D;
        source.format = Format::RGBA8;
        source.usage = TextureUsage::SAMPLED;
        source.width = sourceWidth;
        source.height = sourceHeight;
        source.size = source.width * source.height * 4U;
        source.flags = TextureFlagBit::EXTERNAL_OES;
        source.isPowerOf2 = math::isPowerOfTwo(source.width)
            && math::isPowerOfTwo(source.height);
        source.memoryAllocated = false;
        source.glSamples = 1;
        source.glTexture = sourceTexture;

        GLES3GPUTextureView sourceView;
        sourceView.gpuTexture = &source;
        sourceView.type = TextureType::TEX2D;
        sourceView.format = Format::RGBA8;
        cmdFuncGLES3CreateTextureView(device, &sourceView);

        device->context()->makeCurrent();
        // SurfaceTexture's producer transform already includes decoder crop and orientation.
        // Applying visibleRect UV normalization again would crop padded frames twice.
        // Flip input V before that matrix so the target matches decoded row order;
        // flipping its output would change asymmetric crop and rotated coordinates.
        const float left = textureTransform == nullptr
            ? static_cast<float>(frame.visibleRect.x) / frame.allocationWidth : 0.F;
        const float top = textureTransform == nullptr
            ? static_cast<float>(frame.visibleRect.y) / frame.allocationHeight : 1.F;
        const float right = textureTransform == nullptr
            ? static_cast<float>(frame.visibleRect.x + frame.visibleRect.width)
                / frame.allocationWidth
            : 1.F;
        const float bottom = textureTransform == nullptr
            ? static_cast<float>(frame.visibleRect.y + frame.visibleRect.height)
                / frame.allocationHeight
            : 0.F;
        const auto transformU = [textureTransform](float u, float v) {
            return textureTransform == nullptr
                ? u : textureTransform[0] * u + textureTransform[4] * v + textureTransform[12];
        };
        const auto transformV = [textureTransform](float u, float v) {
            return textureTransform == nullptr
                ? v : textureTransform[1] * u + textureTransform[5] * v + textureTransform[13];
        };
        const float vertices[]{
            -1.F, -1.F, transformU(left, top), transformV(left, top),
             1.F, -1.F, transformU(right, top), transformV(right, top),
            -1.F,  1.F, transformU(left, bottom), transformV(left, bottom),
             1.F,  1.F, transformU(right, bottom), transformV(right, bottom),
        };
        cmdFuncGLES3UpdateBuffer(device, &_gpuVertexBuffer, vertices, 0, sizeof(vertices));
        auto *cache = device->stateCache();
        TextureSubresLayers subresource;
        const GLuint framebuffer = device->framebufferCacheMap()->getFramebufferFromTexture(
            targetView, subresource);
        if (cache->glDrawFramebuffer != framebuffer) {
            glBindFramebuffer(GL_DRAW_FRAMEBUFFER, framebuffer);
            cache->glDrawFramebuffer = framebuffer;
        }
        if (glCheckFramebufferStatus(GL_DRAW_FRAMEBUFFER) != GL_FRAMEBUFFER_COMPLETE) return false;

        const Viewport previousViewport = cache->viewport;
        const Rect previousScissor = cache->scissor;
        glViewport(0, 0, static_cast<GLsizei>(target->width), static_cast<GLsizei>(target->height));
        glScissor(0, 0, static_cast<GLsizei>(target->width), static_cast<GLsizei>(target->height));

        auto &descriptor = _gpuDescriptorSet.gpuDescriptors.front();
        descriptor.gpuTextureView = &sourceView;
        descriptor.gpuSampler = &_gpuSampler;
        const GLES3GPUDescriptorSet *descriptorSets[]{&_gpuDescriptorSet};
        cmdFuncGLES3BindState(
            device, &_gpuPipelineState, &_gpuInputAssembler, descriptorSets);
        cmdFuncGLES3Draw(device, _drawInfo);

        glViewport(previousViewport.left, previousViewport.top,
                   static_cast<GLsizei>(previousViewport.width),
                   static_cast<GLsizei>(previousViewport.height));
        glScissor(previousScissor.x, previousScissor.y,
                  static_cast<GLsizei>(previousScissor.width),
                  static_cast<GLsizei>(previousScissor.height));
        return glGetError() == GL_NO_ERROR;
    }

private:
    GLES3GPUShader _gpuShader;
    GLES3GPUDescriptorSetLayout _gpuDescriptorSetLayout;
    GLES3GPUPipelineLayout _gpuPipelineLayout;
    GLES3GPUPipelineState _gpuPipelineState;
    GLES3GPUBuffer _gpuVertexBuffer;
    GLES3GPUInputAssembler _gpuInputAssembler;
    GLES3GPUSampler _gpuSampler;
    GLES3GPUDescriptorSet _gpuDescriptorSet;
    DrawInfo _drawInfo;
};

} // namespace
#endif

struct GLES3Device::NativeVideoGLESState {
#if CC_PLATFORM == CC_PLATFORM_ANDROID
    explicit NativeVideoGLESState(GLES3Device *ownerIn) : owner(ownerIn) {}
    ~NativeVideoGLESState() {
        bool syncFailed = false;
        for (const auto &frame : inFlightFrames) {
            if (!frame->wait()) syncFailed = true;
        }
        if (syncFailed) glFinish();
        inFlightFrames.clear();
        if (blitter) blitter->destroy(owner);
        imports.clear();
        for (auto *buffer : retiredBuffers) {
            if (buffer != nullptr) androidVideo::hardwareBuffers().release(buffer);
        }
    }

    GLES3Device *owner{nullptr};
    std::unique_ptr<NativeVideoGLES3Blitter> blitter;
    ccstd::vector<std::shared_ptr<NativeVideoGLESImport>> imports;
    ccstd::vector<std::shared_ptr<NativeVideoGLESFrameSync>> inFlightFrames;
    std::mutex retiredBuffersMutex;
    ccstd::vector<AHardwareBuffer *> retiredBuffers;
    uint64_t importCacheHits{0};
    uint64_t importCacheMisses{0};
    bool fenceSyncLogged{false};
    bool finishFallbackLogged{false};
    uint64_t perfCount{0};
    uint64_t perfFailures{0};
    double perfTotalMs{0};
    double perfValidateMs{0};
    double perfThrottleMs{0};
    double perfRetireMs{0};
    double perfImportMs{0};
    double perfDrawMs{0};
    double perfFenceMs{0};
    double perfMaxTotalMs{0};

    void recordPerf(bool result, double totalMs, double validateMs,
                    double throttleMs, double retireMs, double importMs,
                    double drawMs, double fenceMs) {
        ++perfCount;
        if (!result) ++perfFailures;
        perfTotalMs += totalMs;
        perfValidateMs += validateMs;
        perfThrottleMs += throttleMs;
        perfRetireMs += retireMs;
        perfImportMs += importMs;
        perfDrawMs += drawMs;
        perfFenceMs += fenceMs;
        perfMaxTotalMs = std::max(perfMaxTotalMs, totalMs);
        constexpr uint64_t PERF_WINDOW_SIZE = 30;
        if (perfCount < PERF_WINDOW_SIZE) return;

        const double count = static_cast<double>(perfCount);
        const double knownMs = perfValidateMs + perfThrottleMs + perfRetireMs
            + perfImportMs + perfDrawMs + perfFenceMs;
        CC_LOG_INFO(
            "[NativeVideoPerf] GLES3 count=%llu failures=%llu avgTotalMs=%.3f "
            "avgValidateMs=%.3f avgThrottleMs=%.3f avgRetireMs=%.3f "
            "avgImportMs=%.3f avgDrawMs=%.3f avgFenceMs=%.3f avgOtherMs=%.3f "
            "maxTotalMs=%.3f cacheHits=%llu cacheMisses=%llu inFlight=%zu",
            static_cast<unsigned long long>(perfCount),
            static_cast<unsigned long long>(perfFailures), perfTotalMs / count,
            perfValidateMs / count, perfThrottleMs / count, perfRetireMs / count,
            perfImportMs / count, perfDrawMs / count, perfFenceMs / count,
            std::max(0.0, perfTotalMs - knownMs) / count, perfMaxTotalMs,
            static_cast<unsigned long long>(importCacheHits),
            static_cast<unsigned long long>(importCacheMisses), inFlightFrames.size());
        perfCount = 0;
        perfFailures = 0;
        perfTotalMs = 0;
        perfValidateMs = 0;
        perfThrottleMs = 0;
        perfRetireMs = 0;
        perfImportMs = 0;
        perfDrawMs = 0;
        perfFenceMs = 0;
        perfMaxTotalMs = 0;
    }
#endif
};

GLES3Device *GLES3Device::instance = nullptr;

GLES3Device *GLES3Device::getInstance() {
    return GLES3Device::instance;
}

GLES3Device::GLES3Device() {
    _api = API::GLES3;
    _deviceName = "GLES3";

    GLES3Device::instance = this;
}

GLES3Device::~GLES3Device() {
    GLES3Device::instance = nullptr;
}

bool GLES3Device::doInit(const DeviceInfo & /*info*/) {
    _xr = CC_GET_XR_INTERFACE();
    if (_xr) _xr->preGFXDeviceInitialize(_api);
    _gpuContext = ccnew GLES3GPUContext;
    _gpuStateCache = ccnew GLES3GPUStateCache;
    _gpuFramebufferHub = ccnew GLES3GPUFramebufferHub;
    _gpuConstantRegistry = ccnew GLES3GPUConstantRegistry;
    _gpuFramebufferCacheMap = ccnew GLES3GPUFramebufferCacheMap(_gpuStateCache);

    if (!_gpuContext->initialize(_gpuStateCache, _gpuConstantRegistry)) {
        destroy();
        return false;
    };
#if CC_PLATFORM == CC_PLATFORM_ANDROID
    NativeVideoSurfaceTexture::initializePresentationTracking();
#endif

    _bindingMappings.blockOffsets.resize(_bindingMappingInfo.setIndices.size());
    _bindingMappings.samplerTextureOffsets.resize(_bindingMappingInfo.setIndices.size());
    for (size_t i = 0; i < _bindingMappingInfo.setIndices.size(); ++i) {
        uint32_t curSet{_bindingMappingInfo.setIndices[i]};
        uint32_t prevSet{i ? _bindingMappingInfo.setIndices[i - 1] : curSet};
        // accumulate the per set offset according to the specified capacity
        _bindingMappings.blockOffsets[curSet] = i ? static_cast<int32_t>(_bindingMappingInfo.maxBlockCounts[prevSet]) + _bindingMappings.blockOffsets[prevSet] : 0;
        _bindingMappings.samplerTextureOffsets[curSet] = i ? static_cast<int32_t>(_bindingMappingInfo.maxSamplerTextureCounts[prevSet]) + _bindingMappings.samplerTextureOffsets[prevSet] : 0;
    }
    for (uint32_t curSet : _bindingMappingInfo.setIndices) {
        // textures always come after UBOs
        _bindingMappings.samplerTextureOffsets[curSet] -= static_cast<int32_t>(_bindingMappingInfo.maxBlockCounts[curSet]);
    }
    _bindingMappings.flexibleSet = _bindingMappingInfo.setIndices.back();

    ccstd::string extStr = reinterpret_cast<const char *>(glGetString(GL_EXTENSIONS));
    _extensions = StringUtil::split(extStr, " ");

    initFormatFeature();

    _multithreadedCommandRecording = false;

    _features[toNumber(Feature::INSTANCED_ARRAYS)] = true;
    _features[toNumber(Feature::MULTIPLE_RENDER_TARGETS)] = true;
    _features[toNumber(Feature::BLEND_MINMAX)] = true;
    _features[toNumber(Feature::ELEMENT_INDEX_UINT)] = true;
    _features[toNumber(Feature::RASTERIZATION_ORDER_NOCOHERENT)] = false;

    if (_gpuConstantRegistry->glMinorVersion) {
        _features[toNumber(Feature::COMPUTE_SHADER)] = true;
    }

    ccstd::string fbfLevelStr = "NONE";
    // PVRVFrame has issues on their support
    if (checkExtension("framebuffer_fetch")) {
        ccstd::string nonCoherent = "framebuffer_fetch_non";

        auto it = std::find_if(_extensions.begin(), _extensions.end(), [&nonCoherent](auto &ext) {
            return ext.find(nonCoherent) != ccstd::string::npos;
        });

        if (it != _extensions.end()) {
            if (*it == CC_TOSTR(GL_EXT_shader_framebuffer_fetch_non_coherent)) {
                _gpuConstantRegistry->mFBF = FBFSupportLevel::NON_COHERENT_EXT;
                _features[toNumber(Feature::RASTERIZATION_ORDER_NOCOHERENT)] = true;
                fbfLevelStr                = "NON_COHERENT_EXT";
            } else if (*it == CC_TOSTR(GL_QCOM_shader_framebuffer_fetch_noncoherent)) {
                _gpuConstantRegistry->mFBF = FBFSupportLevel::NON_COHERENT_QCOM;
                fbfLevelStr                = "NON_COHERENT_QCOM";
                _features[toNumber(Feature::RASTERIZATION_ORDER_NOCOHERENT)] = true;
                GL_CHECK(glEnable(GL_FRAMEBUFFER_FETCH_NONCOHERENT_QCOM));
            }
        } else if (checkExtension(CC_TOSTR(GL_EXT_shader_framebuffer_fetch))) {
            // we only care about EXT_shader_framebuffer_fetch, the ARM version does not support MRT
            _gpuConstantRegistry->mFBF = FBFSupportLevel::COHERENT;
            fbfLevelStr                = "COHERENT";
        }
        _features[toNumber(Feature::INPUT_ATTACHMENT_BENEFIT)] = _gpuConstantRegistry->mFBF != FBFSupportLevel::NONE;
        _features[toNumber(Feature::SUBPASS_COLOR_INPUT)] = true;
    }

    if (checkExtension(CC_TOSTR(GL_EXT_debug_marker))) {
        _gpuConstantRegistry->debugMarker = true;
    }

    if (checkExtension(CC_TOSTR(ARM_shader_framebuffer_fetch_depth_stencil))) {
        _features[toNumber(Feature::SUBPASS_DEPTH_STENCIL_INPUT)] = true;
        fbfLevelStr                += "_DEPTH_STENCIL";
    }

    ccstd::string msaaLevelStr = "NONE";
#if CC_PLATFORM != CC_PLATFORM_WINDOWS || ALLOW_MULTISAMPLED_RENDER_TO_TEXTURE_ON_DESKTOP
    if (checkExtension("multisampled_render_to_texture")) {
        msaaLevelStr = "MSRT1";
        if (checkExtension("multisampled_render_to_texture2")) {
            _gpuConstantRegistry->mMSRT = MSRTSupportLevel::LEVEL2;
            msaaLevelStr = "MSRT2";
        } else {
            _gpuConstantRegistry->mMSRT = MSRTSupportLevel::LEVEL1;
        }
    }
#endif
    _features[toNumber(Feature::MULTI_SAMPLE_RESOLVE_DEPTH_STENCIL)] = true;

    ccstd::string compressedFmts;

    if (getFormatFeatures(Format::ETC_RGB8) != FormatFeature::NONE) {
        compressedFmts += "etc1 ";
    }

    compressedFmts += "etc2 ";

    if (getFormatFeatures(Format::PVRTC_RGB2) != FormatFeature::NONE) {
        compressedFmts += "pvrtc ";
    }

    if (getFormatFeatures(Format::ASTC_RGBA_4X4) != FormatFeature::NONE) {
        compressedFmts += "astc ";
    }

    _renderer = reinterpret_cast<const char *>(glGetString(GL_RENDERER));
    _vendor = reinterpret_cast<const char *>(glGetString(GL_VENDOR));
    _version = reinterpret_cast<const char *>(glGetString(GL_VERSION));

    glGetIntegerv(GL_MAX_VERTEX_ATTRIBS, reinterpret_cast<GLint *>(&_caps.maxVertexAttributes));
    glGetIntegerv(GL_MAX_VERTEX_UNIFORM_VECTORS, reinterpret_cast<GLint *>(&_caps.maxVertexUniformVectors));
    glGetIntegerv(GL_MAX_FRAGMENT_UNIFORM_VECTORS, reinterpret_cast<GLint *>(&_caps.maxFragmentUniformVectors));
    glGetIntegerv(GL_MAX_UNIFORM_BUFFER_BINDINGS, reinterpret_cast<GLint *>(&_caps.maxUniformBufferBindings));
    glGetIntegerv(GL_MAX_UNIFORM_BLOCK_SIZE, reinterpret_cast<GLint *>(&_caps.maxUniformBlockSize));
    glGetIntegerv(GL_MAX_DRAW_BUFFERS, reinterpret_cast<GLint *>(&_caps.maxColorRenderTargets));
    glGetIntegerv(GL_MAX_TEXTURE_IMAGE_UNITS, reinterpret_cast<GLint *>(&_caps.maxTextureUnits));
    glGetIntegerv(GL_MAX_VERTEX_TEXTURE_IMAGE_UNITS, reinterpret_cast<GLint *>(&_caps.maxVertexTextureUnits));
    glGetIntegerv(GL_MAX_TEXTURE_SIZE, reinterpret_cast<GLint *>(&_caps.maxTextureSize));
    glGetIntegerv(GL_MAX_CUBE_MAP_TEXTURE_SIZE, reinterpret_cast<GLint *>(&_caps.maxCubeMapTextureSize));
    glGetIntegerv(GL_UNIFORM_BUFFER_OFFSET_ALIGNMENT, reinterpret_cast<GLint *>(&_caps.uboOffsetAlignment));
    glGetIntegerv(GL_MAX_ARRAY_TEXTURE_LAYERS, reinterpret_cast<GLint *>(&_caps.maxArrayTextureLayers));
    glGetIntegerv(GL_MAX_3D_TEXTURE_SIZE, reinterpret_cast<GLint *>(&_caps.max3DTextureSize));

    if (_gpuConstantRegistry->glMinorVersion) {
        glGetIntegerv(GL_MAX_IMAGE_UNITS, reinterpret_cast<GLint *>(&_caps.maxImageUnits));
        glGetIntegerv(GL_MAX_SHADER_STORAGE_BLOCK_SIZE, reinterpret_cast<GLint *>(&_caps.maxShaderStorageBlockSize));
        glGetIntegerv(GL_MAX_SHADER_STORAGE_BUFFER_BINDINGS, reinterpret_cast<GLint *>(&_caps.maxShaderStorageBufferBindings));
        glGetIntegerv(GL_MAX_COMPUTE_SHARED_MEMORY_SIZE, reinterpret_cast<GLint *>(&_caps.maxComputeSharedMemorySize));
        glGetIntegerv(GL_MAX_COMPUTE_WORK_GROUP_INVOCATIONS, reinterpret_cast<GLint *>(&_caps.maxComputeWorkGroupInvocations));
        glGetIntegeri_v(GL_MAX_COMPUTE_WORK_GROUP_SIZE, 0, reinterpret_cast<GLint *>(&_caps.maxComputeWorkGroupSize.x));
        glGetIntegeri_v(GL_MAX_COMPUTE_WORK_GROUP_SIZE, 1, reinterpret_cast<GLint *>(&_caps.maxComputeWorkGroupSize.y));
        glGetIntegeri_v(GL_MAX_COMPUTE_WORK_GROUP_SIZE, 2, reinterpret_cast<GLint *>(&_caps.maxComputeWorkGroupSize.z));
        glGetIntegeri_v(GL_MAX_COMPUTE_WORK_GROUP_COUNT, 0, reinterpret_cast<GLint *>(&_caps.maxComputeWorkGroupCount.x));
        glGetIntegeri_v(GL_MAX_COMPUTE_WORK_GROUP_COUNT, 1, reinterpret_cast<GLint *>(&_caps.maxComputeWorkGroupCount.y));
        glGetIntegeri_v(GL_MAX_COMPUTE_WORK_GROUP_COUNT, 2, reinterpret_cast<GLint *>(&_caps.maxComputeWorkGroupCount.z));
    }

    if (checkExtension("occlusion_query_boolean")) {
        _caps.supportQuery = true;
    }

    QueueInfo queueInfo;
    queueInfo.type = QueueType::GRAPHICS;
    _queue = createQueue(queueInfo);

    QueryPoolInfo queryPoolInfo{QueryType::OCCLUSION, DEFAULT_MAX_QUERY_OBJECTS, true};
    _queryPool = createQueryPool(queryPoolInfo);

    CommandBufferInfo cmdBuffInfo;
    cmdBuffInfo.type = CommandBufferType::PRIMARY;
    cmdBuffInfo.queue = _queue;
    _cmdBuff = createCommandBuffer(cmdBuffInfo);

    _gpuStateCache->initialize(_caps.maxTextureUnits, _caps.maxImageUnits, _caps.maxUniformBufferBindings, _caps.maxShaderStorageBufferBindings, _caps.maxVertexAttributes);

#if CC_USE_PIPELINE_CACHE
    _pipelineCache = std::make_unique<GLES3PipelineCache>();
    _pipelineCache->init();
#endif

    CC_LOG_INFO("GLES3 device initialized.");
    CC_LOG_INFO("RENDERER: %s", _renderer.c_str());
    CC_LOG_INFO("VENDOR: %s", _vendor.c_str());
    CC_LOG_INFO("VERSION: %s", _version.c_str());
    CC_LOG_INFO("COMPRESSED_FORMATS: %s", compressedFmts.c_str());
    CC_LOG_INFO("FRAMEBUFFER_FETCH: %s", fbfLevelStr.c_str());
    CC_LOG_INFO("MULTI_SAMPLE_RENDER_TO_TEXTURE: %s", msaaLevelStr.c_str());

    if (_xr) {
        _xr->initializeGLESData(pfnGLES3wLoadProc(), GLES3Device::getInstance()->context());
        _xr->postGFXDeviceInitialize(_api);
    }
    return true;
}

void GLES3Device::doDestroy() {
    _nativeVideoGLESState.reset();
    CC_SAFE_DELETE(_gpuFramebufferCacheMap)
    CC_SAFE_DELETE(_gpuConstantRegistry)
    CC_SAFE_DELETE(_gpuFramebufferHub)
    CC_SAFE_DELETE(_gpuStateCache)

    CC_ASSERT(!_memoryStatus.bufferSize);  // Buffer memory leaked
    CC_ASSERT(!_memoryStatus.textureSize); // Texture memory leaked

    CC_SAFE_DESTROY_AND_DELETE(_cmdBuff)
    CC_SAFE_DESTROY_AND_DELETE(_queryPool)
    CC_SAFE_DESTROY_AND_DELETE(_queue)
    CC_SAFE_DESTROY_AND_DELETE(_gpuContext)

    _pipelineCache.reset();
}

void GLES3Device::acquire(Swapchain *const *swapchains, uint32_t count) {
    _gpuContext->makeCurrent();

    if (_onAcquire) _onAcquire->execute();

    _swapchains.clear();
    if (_xr) {
        GLuint xrFramebuffer = 0;
#if XR_OEM_HUAWEIVR
        stateCache()->glTextures[stateCache()->texUint] = 0;
        glGetIntegerv(GL_DRAW_FRAMEBUFFER_BINDING, reinterpret_cast<GLint *>(&xrFramebuffer));
        stateCache()->glDrawFramebuffer = xrFramebuffer;
#else
        xr::XRSwapchain xrSwapchain = _xr->doGFXDeviceAcquire(_api);
        xrFramebuffer = xrSwapchain.glDrawFramebuffer;
#endif
        for (uint32_t i = 0; i < count; ++i) {
            GL_CHECK(_xr->attachGLESFramebufferTexture2D(););
            static_cast<GLES3Swapchain *>(swapchains[i])->gpuSwapchain()->glFramebuffer = xrFramebuffer;
            _swapchains.push_back(static_cast<GLES3Swapchain *>(swapchains[i])->gpuSwapchain());
        }
        return;
    }

    for (uint32_t i = 0; i < count; ++i) {
        _swapchains.push_back(static_cast<GLES3Swapchain *>(swapchains[i])->gpuSwapchain());
    }
}

void GLES3Device::present() {
    CC_PROFILE(GLES3DevicePresent);
    auto *queue = static_cast<GLES3Queue *>(_queue);
    _numDrawCalls = queue->_numDrawCalls;
    _numInstances = queue->_numInstances;
    _numTriangles = queue->_numTriangles;

    bool isGFXDeviceNeedsPresent = _xr ? _xr->isGFXDeviceNeedsPresent(_api) : true;
    for (auto *swapchain : _swapchains) {
        if (isGFXDeviceNeedsPresent) _gpuContext->present(swapchain);
    }
    if (_xr) _xr->postGFXDevicePresent(_api);

    // Clear queue stats
    queue->_numDrawCalls = 0;
    queue->_numInstances = 0;
    queue->_numTriangles = 0;
}

bool GLES3Device::validateExternalVideoFrame(const ExternalVideoFrame &frame) {
#if CC_PLATFORM == CC_PLATFORM_ANDROID
    if (!androidVideo::isSupported()) return false;
    context()->makeCurrent();
    if (frame.sourceType == ExternalVideoFrameSource::ANDROID_SURFACE_TEXTURE) {
        auto *surfaceTexture = static_cast<NativeVideoSurfaceTexture *>(frame.source);
        return surfaceTexture != nullptr && surfaceTexture->isValid()
            && surfaceTexture->width() == frame.allocationWidth
            && surfaceTexture->height() == frame.allocationHeight
            && NativeVideoSurfaceTexture::isSupported(true);
    }
    return frame.sourceType == ExternalVideoFrameSource::ANDROID_HARDWARE_BUFFER
        && NativeVideoGLESImport::isSupported(context()->eglDisplay, true)
        && NativeVideoGLESImport::validateHardwareBuffer(frame);
#else
    std::ignore = frame;
    return false;
#endif
}

bool GLES3Device::consumeExternalVideoFrame(
    const ExternalVideoFrame &frame, std::shared_ptr<const void> lifetime) {
#if CC_PLATFORM == CC_PLATFORM_ANDROID
    std::ignore = lifetime;
    if (!androidVideo::isSupported()
        || frame.sourceType != ExternalVideoFrameSource::ANDROID_SURFACE_TEXTURE) return false;
    auto *surfaceTexture = static_cast<NativeVideoSurfaceTexture *>(frame.source);
    if (surfaceTexture == nullptr) return false;
    if (!NativeVideoSurfaceTexture::isPresentationAvailable()) {
        surfaceTexture->suspendUpdate(frame.sequence);
        return true;
    }
    context()->makeCurrent();
    const bool succeeded = frame.sequence != 0
        && validateExternalVideoFrame(frame)
        && surfaceTexture->updateTexture(frame.sequence);
    surfaceTexture->completeUpdate(frame.sequence, succeeded);
    return succeeded;
#else
    std::ignore = frame;
    std::ignore = lifetime;
    return false;
#endif
}

bool GLES3Device::blitExternalVideoFrame(const ExternalVideoFrame &frame, Texture *target,
                                         std::shared_ptr<const void> lifetime) {
#if CC_PLATFORM == CC_PLATFORM_ANDROID
    const auto totalStartedAt = NativeVideoPerfClock::now();
    const auto validateStartedAt = NativeVideoPerfClock::now();
    const bool valid = target != nullptr && validateExternalVideoFrame(frame);
    const double validateMs = nativeVideoElapsedMs(validateStartedAt, NativeVideoPerfClock::now());
    if (!valid) {
        return false;
    }
    if (!_nativeVideoGLESState) {
        _nativeVideoGLESState = std::make_unique<NativeVideoGLESState>(this);
    }
    auto &state = *_nativeVideoGLESState;

    const auto throttleStartedAt = NativeVideoPerfClock::now();
    while (!state.inFlightFrames.empty() && state.inFlightFrames.front()->isSignaled()) {
        state.inFlightFrames.erase(state.inFlightFrames.begin());
    }
    constexpr size_t MAX_IN_FLIGHT_VIDEO_FRAMES = 2;
    if (state.inFlightFrames.size() >= MAX_IN_FLIGHT_VIDEO_FRAMES) {
        if (!state.inFlightFrames.front()->wait()) {
            glFinish();
            state.inFlightFrames.clear();
        } else {
            state.inFlightFrames.erase(state.inFlightFrames.begin());
        }
    }
    const double throttleMs = nativeVideoElapsedMs(throttleStartedAt, NativeVideoPerfClock::now());

    const auto retireStartedAt = NativeVideoPerfClock::now();
    ccstd::vector<AHardwareBuffer *> retired;
    {
        std::lock_guard<std::mutex> lock(state.retiredBuffersMutex);
        retired.swap(state.retiredBuffers);
    }
    for (auto *buffer : retired) {
        for (auto it = state.imports.begin(); it != state.imports.end();) {
            if ((*it)->hardwareBuffer() == buffer) {
                const GLuint texture = (*it)->texture();
                for (auto &bound : stateCache()->glTextures) {
                    if (bound == texture) bound = 0;
                }
                it = state.imports.erase(it);
            } else {
                ++it;
            }
        }
        androidVideo::hardwareBuffers().release(buffer);
    }
    const double retireMs = nativeVideoElapsedMs(retireStartedAt, NativeVideoPerfClock::now());

    const auto importStartedAt = NativeVideoPerfClock::now();
    std::shared_ptr<NativeVideoGLESImport> imported;
    NativeVideoSurfaceTexture *surfaceTexture = nullptr;
    if (frame.sourceType == ExternalVideoFrameSource::ANDROID_HARDWARE_BUFFER) {
        auto *hardwareBuffer = static_cast<AHardwareBuffer *>(frame.source);
        for (const auto &candidate : state.imports) {
            if (candidate->hardwareBuffer() == hardwareBuffer) {
                imported = candidate;
                break;
            }
        }
        if (imported) {
            ++state.importCacheHits;
        } else {
            ++state.importCacheMisses;
            imported = NativeVideoGLESImport::create(context()->eglDisplay, hardwareBuffer);
            if (!imported) return false;
            constexpr size_t MAX_IMPORTED_VIDEO_BUFFERS = 32;
            if (state.imports.size() < MAX_IMPORTED_VIDEO_BUFFERS) {
                state.imports.push_back(imported);
            } else {
                auto idle = std::find_if(
                    state.imports.begin(), state.imports.end(),
                    [](const auto &candidate) { return candidate.use_count() == 1; });
                if (idle != state.imports.end()) *idle = imported;
            }
            if (state.importCacheMisses <= 3 || state.importCacheMisses % 120 == 0) {
                CC_LOG_INFO("[NativeVideoGPU] GLES3 import cache miss buffer=%p size=%zu hits=%llu misses=%llu",
                            frame.source, state.imports.size(),
                            static_cast<unsigned long long>(state.importCacheHits),
                            static_cast<unsigned long long>(state.importCacheMisses));
            }
        }
    } else {
        surfaceTexture = static_cast<NativeVideoSurfaceTexture *>(frame.source);
        if (surfaceTexture == nullptr
            || surfaceTexture->textureSequence() < frame.sequence) return false;
    }
    const double importMs = nativeVideoElapsedMs(importStartedAt, NativeVideoPerfClock::now());

    const auto drawStartedAt = NativeVideoPerfClock::now();
    if (!state.blitter) {
        state.blitter = std::make_unique<NativeVideoGLES3Blitter>();
        if (!state.blitter->initialize(this)) {
            state.blitter.reset();
            return false;
        }
    }
    auto *targetView = static_cast<GLES3Texture *>(target)->gpuTextureView();
    const GLuint sourceTexture = imported ? imported->texture() : surfaceTexture->texture();
    const uint32_t sourceWidth = imported ? imported->width() : surfaceTexture->width();
    const uint32_t sourceHeight = imported ? imported->height() : surfaceTexture->height();
    const float *textureTransform = imported ? nullptr : surfaceTexture->transform().data();
    const bool result = state.blitter->draw(
        this, frame, sourceTexture, sourceWidth, sourceHeight, textureTransform, targetView);
    const double drawMs = nativeVideoElapsedMs(drawStartedAt, NativeVideoPerfClock::now());
    const auto fenceStartedAt = NativeVideoPerfClock::now();
    if (result) {
        auto sync = NativeVideoGLESFrameSync::create(
            context()->eglDisplay, imported, std::move(lifetime));
        if (sync) {
            if (!state.fenceSyncLogged) {
                CC_LOG_INFO("[NativeVideoGPU] GLES3 frame sync=egl-fence maxInFlight=%zu",
                            MAX_IN_FLIGHT_VIDEO_FRAMES);
                state.fenceSyncLogged = true;
            }
            state.inFlightFrames.emplace_back(std::move(sync));
        } else {
            if (!state.finishFallbackLogged) {
                CC_LOG_WARNING("[NativeVideoGPU] GLES3 frame sync=glFinish-fallback");
                state.finishFallbackLogged = true;
            }
            glFinish();
        }
    }
    const double fenceMs = nativeVideoElapsedMs(fenceStartedAt, NativeVideoPerfClock::now());
    state.recordPerf(result,
                     nativeVideoElapsedMs(totalStartedAt, NativeVideoPerfClock::now()),
                     validateMs, throttleMs, retireMs, importMs, drawMs, fenceMs);
    return result;
#else
    std::ignore = frame;
    std::ignore = target;
    std::ignore = lifetime;
    return false;
#endif
}

bool GLES3Device::queueExternalVideoBufferRetirement(void *source) {
#if CC_PLATFORM == CC_PLATFORM_ANDROID
    if (source == nullptr || !androidVideo::hardwareBuffers().available()) return false;
    if (!_nativeVideoGLESState) {
        _nativeVideoGLESState = std::make_unique<NativeVideoGLESState>(this);
    }
    std::lock_guard<std::mutex> lock(_nativeVideoGLESState->retiredBuffersMutex);
    _nativeVideoGLESState->retiredBuffers.push_back(
        static_cast<AHardwareBuffer *>(source));
    return true;
#else
    std::ignore = source;
    return false;
#endif
}

bool GLES3Device::destroyExternalVideoFrameSource(
    ExternalVideoFrameSource sourceType, void *source) {
#if CC_PLATFORM == CC_PLATFORM_ANDROID
    if (sourceType != ExternalVideoFrameSource::ANDROID_SURFACE_TEXTURE
        || source == nullptr) return false;
    context()->makeCurrent();
    delete static_cast<NativeVideoSurfaceTexture *>(source);
    return true;
#else
    std::ignore = sourceType;
    std::ignore = source;
    return false;
#endif
}

void GLES3Device::releaseExternalVideoFrameTarget(Texture *target) {
#if CC_PLATFORM == CC_PLATFORM_ANDROID
    std::ignore = target;
    if (!_nativeVideoGLESState) return;
    context()->makeCurrent();
    bool syncFailed = false;
    for (const auto &frame : _nativeVideoGLESState->inFlightFrames) {
        if (!frame->wait()) syncFailed = true;
    }
    if (syncFailed) glFinish();
    _nativeVideoGLESState->inFlightFrames.clear();
#else
    std::ignore = target;
#endif
}

void GLES3Device::bindContext(bool bound) {
    _gpuContext->bindContext(bound);
}

void GLES3Device::initFormatFeature() {
    _textureExclusive.fill(true);

    FormatFeature tempFeature = {};

    // builtin
    tempFeature = FormatFeature::SAMPLED_TEXTURE | FormatFeature::RENDER_TARGET | FormatFeature::LINEAR_FILTER | FormatFeature::STORAGE_TEXTURE | FormatFeature::VERTEX_ATTRIBUTE;

    _formatFeatures[toNumber(Format::R8)] = tempFeature;
    _formatFeatures[toNumber(Format::RG8)] = tempFeature;
    _formatFeatures[toNumber(Format::RGB8)] = tempFeature;
    _formatFeatures[toNumber(Format::RGBA8)] = tempFeature;

    tempFeature = FormatFeature::SAMPLED_TEXTURE | FormatFeature::RENDER_TARGET | FormatFeature::LINEAR_FILTER | FormatFeature::STORAGE_TEXTURE;

    _formatFeatures[toNumber(Format::R8SN)] = tempFeature;
    _formatFeatures[toNumber(Format::RG8SN)] = tempFeature;
    _formatFeatures[toNumber(Format::RGB8SN)] = tempFeature;
    _formatFeatures[toNumber(Format::RGBA8SN)] = tempFeature;
    _formatFeatures[toNumber(Format::R5G6B5)] = tempFeature;
    _formatFeatures[toNumber(Format::RGBA4)] = tempFeature;
    _formatFeatures[toNumber(Format::RGB5A1)] = tempFeature;
    _formatFeatures[toNumber(Format::RGB10A2)] = tempFeature;

    _formatFeatures[toNumber(Format::SRGB8)] = tempFeature;
    _formatFeatures[toNumber(Format::SRGB8_A8)] = tempFeature;

    _formatFeatures[toNumber(Format::R11G11B10F)] = tempFeature;
    _formatFeatures[toNumber(Format::RGB9E5)] = tempFeature;

    _formatFeatures[toNumber(Format::DEPTH)] = tempFeature;
    _formatFeatures[toNumber(Format::DEPTH_STENCIL)] = tempFeature;

    tempFeature = FormatFeature::SAMPLED_TEXTURE | FormatFeature::RENDER_TARGET | FormatFeature::LINEAR_FILTER | FormatFeature::STORAGE_TEXTURE | FormatFeature::VERTEX_ATTRIBUTE;

    _formatFeatures[toNumber(Format::R16F)] = tempFeature;
    _formatFeatures[toNumber(Format::RG16F)] = tempFeature;
    _formatFeatures[toNumber(Format::RGB16F)] = tempFeature;
    _formatFeatures[toNumber(Format::RGBA16F)] = tempFeature;

    tempFeature = FormatFeature::SAMPLED_TEXTURE | FormatFeature::STORAGE_TEXTURE | FormatFeature::VERTEX_ATTRIBUTE;

    _formatFeatures[toNumber(Format::R32F)] = tempFeature;
    _formatFeatures[toNumber(Format::RG32F)] = tempFeature;
    _formatFeatures[toNumber(Format::RGB32F)] = tempFeature;
    _formatFeatures[toNumber(Format::RGBA32F)] = tempFeature;

    _formatFeatures[toNumber(Format::RGB10A2UI)] = FormatFeature::RENDER_TARGET | FormatFeature::LINEAR_FILTER | FormatFeature::STORAGE_TEXTURE;

    tempFeature = FormatFeature::SAMPLED_TEXTURE | FormatFeature::RENDER_TARGET | FormatFeature::LINEAR_FILTER | FormatFeature::STORAGE_TEXTURE | FormatFeature::VERTEX_ATTRIBUTE;

    _formatFeatures[toNumber(Format::R8I)] = tempFeature;
    _formatFeatures[toNumber(Format::R8UI)] = tempFeature;
    _formatFeatures[toNumber(Format::R16I)] = tempFeature;
    _formatFeatures[toNumber(Format::R16UI)] = tempFeature;
    _formatFeatures[toNumber(Format::R32I)] = tempFeature;
    _formatFeatures[toNumber(Format::R32UI)] = tempFeature;

    _formatFeatures[toNumber(Format::RG8I)] = tempFeature;
    _formatFeatures[toNumber(Format::RG8UI)] = tempFeature;
    _formatFeatures[toNumber(Format::RG16I)] = tempFeature;
    _formatFeatures[toNumber(Format::RG16UI)] = tempFeature;
    _formatFeatures[toNumber(Format::RG32I)] = tempFeature;
    _formatFeatures[toNumber(Format::RG32UI)] = tempFeature;

    _formatFeatures[toNumber(Format::RGB8I)] = tempFeature;
    _formatFeatures[toNumber(Format::RGB8UI)] = tempFeature;
    _formatFeatures[toNumber(Format::RGB16I)] = tempFeature;
    _formatFeatures[toNumber(Format::RGB16UI)] = tempFeature;
    _formatFeatures[toNumber(Format::RGB32I)] = tempFeature;
    _formatFeatures[toNumber(Format::RGB32UI)] = tempFeature;

    _formatFeatures[toNumber(Format::RGBA8I)] = tempFeature;
    _formatFeatures[toNumber(Format::RGBA8UI)] = tempFeature;
    _formatFeatures[toNumber(Format::RGBA16I)] = tempFeature;
    _formatFeatures[toNumber(Format::RGBA16UI)] = tempFeature;
    _formatFeatures[toNumber(Format::RGBA32I)] = tempFeature;
    _formatFeatures[toNumber(Format::RGBA32UI)] = tempFeature;

    _textureExclusive[toNumber(Format::R8)] = false;
    _textureExclusive[toNumber(Format::RG8)] = false;
    _textureExclusive[toNumber(Format::RGB8)] = false;
    _textureExclusive[toNumber(Format::R5G6B5)] = false;
    _textureExclusive[toNumber(Format::RGBA4)] = false;

    _textureExclusive[toNumber(Format::RGB5A1)] = false;
    _textureExclusive[toNumber(Format::RGBA8)] = false;
    _textureExclusive[toNumber(Format::RGB10A2)] = false;
    _textureExclusive[toNumber(Format::RGB10A2UI)] = false;
    _textureExclusive[toNumber(Format::SRGB8_A8)] = false;

    _textureExclusive[toNumber(Format::R8I)] = false;
    _textureExclusive[toNumber(Format::R8UI)] = false;
    _textureExclusive[toNumber(Format::R16I)] = false;
    _textureExclusive[toNumber(Format::R16UI)] = false;
    _textureExclusive[toNumber(Format::R32I)] = false;
    _textureExclusive[toNumber(Format::R32UI)] = false;

    _textureExclusive[toNumber(Format::RG8I)] = false;
    _textureExclusive[toNumber(Format::RG8UI)] = false;
    _textureExclusive[toNumber(Format::RG16I)] = false;
    _textureExclusive[toNumber(Format::RG16UI)] = false;
    _textureExclusive[toNumber(Format::RG32I)] = false;
    _textureExclusive[toNumber(Format::RG32UI)] = false;

    _textureExclusive[toNumber(Format::RGBA8I)] = false;
    _textureExclusive[toNumber(Format::RGBA8UI)] = false;
    _textureExclusive[toNumber(Format::RGBA16I)] = false;
    _textureExclusive[toNumber(Format::RGBA16UI)] = false;
    _textureExclusive[toNumber(Format::RGBA32I)] = false;
    _textureExclusive[toNumber(Format::RGBA32UI)] = false;

    _textureExclusive[toNumber(Format::DEPTH)] = false;
    _textureExclusive[toNumber(Format::DEPTH_STENCIL)] = false;

    if (checkExtension("render_snorm")) {
        // https://www.khronos.org/registry/OpenGL/extensions/EXT/EXT_render_snorm.txt
        // For 16, see https://www.khronos.org/registry/OpenGL/extensions/EXT/EXT_texture_norm16.txt
        _textureExclusive[toNumber(Format::R8SN)] = false;
        _textureExclusive[toNumber(Format::RG8SN)] = false;
        _textureExclusive[toNumber(Format::RGB8SN)] = false;
        _textureExclusive[toNumber(Format::RGBA8SN)] = false;
    }

    if (checkExtension("color_buffer_float")) {
        _formatFeatures[toNumber(Format::R32F)] |= FormatFeature::RENDER_TARGET;
        _formatFeatures[toNumber(Format::RG32F)] |= FormatFeature::RENDER_TARGET;
        _formatFeatures[toNumber(Format::RGBA32F)] |= FormatFeature::RENDER_TARGET;

        _textureExclusive[toNumber(Format::R32F)] = false;
        _textureExclusive[toNumber(Format::RG32F)] = false;
        _textureExclusive[toNumber(Format::RGBA32F)] = false;
    }
    if (checkExtension("color_buffer_half_float")) {
        _textureExclusive[toNumber(Format::R16F)] = false;
        _textureExclusive[toNumber(Format::RG16F)] = false;
        _textureExclusive[toNumber(Format::RGB16F)] = false;
        _textureExclusive[toNumber(Format::RGBA16F)] = false;
    }

    if (checkExtension("texture_float_linear")) {
        _formatFeatures[toNumber(Format::RGB32F)] |= FormatFeature::LINEAR_FILTER;
        _formatFeatures[toNumber(Format::RGBA32F)] |= FormatFeature::LINEAR_FILTER;
        _formatFeatures[toNumber(Format::R32F)] |= FormatFeature::LINEAR_FILTER;
        _formatFeatures[toNumber(Format::RG32F)] |= FormatFeature::LINEAR_FILTER;
    }

    if (checkExtension("texture_half_float_linear")) {
        _formatFeatures[toNumber(Format::RGB16F)] |= FormatFeature::LINEAR_FILTER;
        _formatFeatures[toNumber(Format::RGBA16F)] |= FormatFeature::LINEAR_FILTER;
        _formatFeatures[toNumber(Format::R16F)] |= FormatFeature::LINEAR_FILTER;
        _formatFeatures[toNumber(Format::RG16F)] |= FormatFeature::LINEAR_FILTER;
    }

    const FormatFeature compressedFeature = FormatFeature::SAMPLED_TEXTURE | FormatFeature::LINEAR_FILTER;

    if (checkExtension("compressed_ETC1")) {
        _formatFeatures[toNumber(Format::ETC_RGB8)] = compressedFeature;
    }

    _formatFeatures[toNumber(Format::ETC2_RGB8)] = compressedFeature;
    _formatFeatures[toNumber(Format::ETC2_RGBA8)] = compressedFeature;
    _formatFeatures[toNumber(Format::ETC2_SRGB8)] = compressedFeature;
    _formatFeatures[toNumber(Format::ETC2_SRGB8_A8)] = compressedFeature;
    _formatFeatures[toNumber(Format::ETC2_RGB8_A1)] = compressedFeature;
    _formatFeatures[toNumber(Format::ETC2_SRGB8_A1)] = compressedFeature;

    if (checkExtension("texture_compression_pvrtc")) {
        _formatFeatures[toNumber(Format::PVRTC_RGB2)] |= compressedFeature;
        _formatFeatures[toNumber(Format::PVRTC_RGBA2)] |= compressedFeature;
        _formatFeatures[toNumber(Format::PVRTC_RGB4)] |= compressedFeature;
        _formatFeatures[toNumber(Format::PVRTC_RGBA4)] |= compressedFeature;
    }

    if (checkExtension("texture_compression_astc")) {
        _formatFeatures[toNumber(Format::ASTC_RGBA_4X4)] |= compressedFeature;
        _formatFeatures[toNumber(Format::ASTC_RGBA_5X4)] |= compressedFeature;
        _formatFeatures[toNumber(Format::ASTC_RGBA_5X5)] |= compressedFeature;
        _formatFeatures[toNumber(Format::ASTC_RGBA_6X5)] |= compressedFeature;
        _formatFeatures[toNumber(Format::ASTC_RGBA_6X6)] |= compressedFeature;
        _formatFeatures[toNumber(Format::ASTC_RGBA_8X5)] |= compressedFeature;
        _formatFeatures[toNumber(Format::ASTC_RGBA_8X6)] |= compressedFeature;
        _formatFeatures[toNumber(Format::ASTC_RGBA_8X8)] |= compressedFeature;
        _formatFeatures[toNumber(Format::ASTC_RGBA_10X5)] |= compressedFeature;
        _formatFeatures[toNumber(Format::ASTC_RGBA_10X6)] |= compressedFeature;
        _formatFeatures[toNumber(Format::ASTC_RGBA_10X8)] |= compressedFeature;
        _formatFeatures[toNumber(Format::ASTC_RGBA_10X10)] |= compressedFeature;
        _formatFeatures[toNumber(Format::ASTC_RGBA_12X10)] |= compressedFeature;
        _formatFeatures[toNumber(Format::ASTC_RGBA_12X12)] |= compressedFeature;

        _formatFeatures[toNumber(Format::ASTC_SRGBA_4X4)] |= compressedFeature;
        _formatFeatures[toNumber(Format::ASTC_SRGBA_5X4)] |= compressedFeature;
        _formatFeatures[toNumber(Format::ASTC_SRGBA_5X5)] |= compressedFeature;
        _formatFeatures[toNumber(Format::ASTC_SRGBA_6X5)] |= compressedFeature;
        _formatFeatures[toNumber(Format::ASTC_SRGBA_6X6)] |= compressedFeature;
        _formatFeatures[toNumber(Format::ASTC_SRGBA_8X5)] |= compressedFeature;
        _formatFeatures[toNumber(Format::ASTC_SRGBA_8X6)] |= compressedFeature;
        _formatFeatures[toNumber(Format::ASTC_SRGBA_8X8)] |= compressedFeature;
        _formatFeatures[toNumber(Format::ASTC_SRGBA_10X5)] |= compressedFeature;
        _formatFeatures[toNumber(Format::ASTC_SRGBA_10X6)] |= compressedFeature;
        _formatFeatures[toNumber(Format::ASTC_SRGBA_10X8)] |= compressedFeature;
        _formatFeatures[toNumber(Format::ASTC_SRGBA_10X10)] |= compressedFeature;
        _formatFeatures[toNumber(Format::ASTC_SRGBA_12X10)] |= compressedFeature;
        _formatFeatures[toNumber(Format::ASTC_SRGBA_12X12)] |= compressedFeature;
    }
}

CommandBuffer *GLES3Device::createCommandBuffer(const CommandBufferInfo &info, bool hasAgent) {
    if (hasAgent || info.type == CommandBufferType::PRIMARY) return ccnew GLES3PrimaryCommandBuffer;
    return ccnew GLES3CommandBuffer;
}

Queue *GLES3Device::createQueue() {
    return ccnew GLES3Queue;
}

QueryPool *GLES3Device::createQueryPool() {
    return ccnew GLES3QueryPool;
}

Swapchain *GLES3Device::createSwapchain() {
    if (_xr) {
        _xr->createXRSwapchains();
    }
    return ccnew GLES3Swapchain;
}

Buffer *GLES3Device::createBuffer() {
    return ccnew GLES3Buffer;
}

Texture *GLES3Device::createTexture() {
    return ccnew GLES3Texture;
}

Shader *GLES3Device::createShader() {
    return ccnew GLES3Shader;
}

InputAssembler *GLES3Device::createInputAssembler() {
    return ccnew GLES3InputAssembler;
}

RenderPass *GLES3Device::createRenderPass() {
    return ccnew GLES3RenderPass;
}

Framebuffer *GLES3Device::createFramebuffer() {
    return ccnew GLES3Framebuffer;
}

DescriptorSet *GLES3Device::createDescriptorSet() {
    return ccnew GLES3DescriptorSet;
}

DescriptorSetLayout *GLES3Device::createDescriptorSetLayout() {
    return ccnew GLES3DescriptorSetLayout;
}

PipelineLayout *GLES3Device::createPipelineLayout() {
    return ccnew GLES3PipelineLayout;
}

PipelineState *GLES3Device::createPipelineState() {
    return ccnew GLES3PipelineState;
}

Sampler *GLES3Device::createSampler(const SamplerInfo &info) {
    return ccnew GLES3Sampler(info);
}

GeneralBarrier *GLES3Device::createGeneralBarrier(const GeneralBarrierInfo &info) {
    return ccnew GLES3GeneralBarrier(info);
}

void GLES3Device::copyBuffersToTexture(const uint8_t *const *buffers, Texture *dst, const BufferTextureCopy *regions, uint32_t count) {
    CC_PROFILE(GLES3DeviceCopyBuffersToTexture);
    cmdFuncGLES3CopyBuffersToTexture(this, buffers, static_cast<GLES3Texture *>(dst)->gpuTexture(), regions, count);
}

void GLES3Device::copyTextureToBuffers(Texture *srcTexture, uint8_t *const *buffers, const BufferTextureCopy *regions, uint32_t count) {
    CC_PROFILE(GLES3DeviceCopyTextureToBuffers);
    cmdFuncGLES3CopyTextureToBuffers(this, static_cast<GLES3Texture *>(srcTexture)->gpuTextureView(), buffers, regions, count);
}

void GLES3Device::getQueryPoolResults(QueryPool *queryPool) {
    CC_PROFILE(GLES3DeviceGetQueryPoolResults);
    auto *cmdBuff = static_cast<GLES3CommandBuffer *>(getCommandBuffer());
    cmdBuff->getQueryPoolResults(queryPool);
}

SampleCount GLES3Device::getMaxSampleCount(Format format, TextureUsage usage, TextureFlags flags) const {
    return static_cast<SampleCount>(cmdFuncGLES3GetMaxSampleCount(this, format, usage, flags));
}

} // namespace gfx
} // namespace cc
