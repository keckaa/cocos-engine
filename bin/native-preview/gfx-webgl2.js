System.register(['./system-info-DPlhJ1GK.js', './device-DYzS-TSw.js', './buffer-barrier-k9N9amMk.js', './gl-constants-CMgFTCa4.js', './global-exports-h5aS7I8G.js', './index-DuJlV67f.js', './pipeline-sub-state.jsb-BJuV4LAv.js', './murmurhash2_gc-CyPc09FF.js'], (function (exports) {
    'use strict';
    var errorID, assertID, systemInfo, OS, error, debugID, warnID, logID, macro, debug, warn, BrowserType, DESCRIPTOR_BUFFER_TYPE, DESCRIPTOR_SAMPLER_TYPE, TextureFlagBit, FormatInfos, getTypedArrayConstructor, formatAlignment, alignTo, FormatSize, MemoryUsageBit, BufferUsageBit, TextureType, SampleCount, Filter, ShaderStageFlagBit, UniformSamplerTexture, Type, Format, LoadOp, ColorMask, CullMode, DynamicStateFlagBit, Extent, Offset, DynamicStates, StencilFace, DESCRIPTOR_DYNAMIC_TYPE, PipelineState, TextureBlit, Viewport, Rect, IsPowerOf2, FormatSurfaceSize, TextureInfo, TextureUsageBit, BufferTextureCopy, Device, API, QueueInfo, QueueType, CommandBufferInfo, Feature, FormatFeatureBit, CommandBufferType, DescriptorSet, Buffer, CommandBuffer, Framebuffer, InputAssembler, DescriptorSetLayout, PipelineLayout, Queue, RenderPass, Sampler, Shader, Texture, Swapchain, GeneralBarrier, TextureBarrier, BufferBarrier, WebGLConstants, cclegacy, USE_XR, EDITOR, legacyCC, nextPow2, sys, RasterizerState, DepthStencilState, BlendState;
    return {
        setters: [function (module) {
            errorID = module.j;
            assertID = module.K;
            systemInfo = module.Y;
            OS = module.R;
            error = module.N;
            debugID = module.a6;
            warnID = module.w;
            logID = module.U;
            macro = module.y;
            debug = module.d;
            warn = module.e;
            BrowserType = module.u;
        }, function (module) {
            DESCRIPTOR_BUFFER_TYPE = module.a5;
            DESCRIPTOR_SAMPLER_TYPE = module.a7;
            TextureFlagBit = module.u;
            FormatInfos = module.a;
            getTypedArrayConstructor = module.g;
            formatAlignment = module.b5;
            alignTo = module.b4;
            FormatSize = module.am;
            MemoryUsageBit = module.N;
            BufferUsageBit = module.L;
            TextureType = module.b;
            SampleCount = module.v;
            Filter = module.k;
            ShaderStageFlagBit = module.o;
            UniformSamplerTexture = module.r;
            Type = module.q;
            Format = module.F;
            LoadOp = module.av;
            ColorMask = module.i;
            CullMode = module.C;
            DynamicStateFlagBit = module.ag;
            Extent = module.aj;
            Offset = module.az;
            DynamicStates = module.ah;
            StencilFace = module.aO;
            DESCRIPTOR_DYNAMIC_TYPE = module.a6;
            PipelineState = module.b7;
            TextureBlit = module.aU;
            Viewport = module.b2;
            Rect = module.W;
            IsPowerOf2 = module.au;
            FormatSurfaceSize = module.an;
            TextureInfo = module.T;
            TextureUsageBit = module.c;
            BufferTextureCopy = module.B;
            Device = module.G;
            API = module.w;
            QueueInfo = module.aF;
            QueueType = module.aG;
            CommandBufferInfo = module.a3;
            Feature = module.ak;
            FormatFeatureBit = module.t;
            CommandBufferType = module.a4;
        }, function (module) {
            DescriptorSet = module.D;
            Buffer = module.B;
            CommandBuffer = module.C;
            Framebuffer = module.F;
            InputAssembler = module.I;
            DescriptorSetLayout = module.a;
            PipelineLayout = module.P;
            Queue = module.Q;
            RenderPass = module.R;
            Sampler = module.c;
            Shader = module.S;
            Texture = module.T;
            Swapchain = module.b;
            GeneralBarrier = module.G;
            TextureBarrier = module.d;
            BufferBarrier = module.e;
        }, function (module) {
            WebGLConstants = module.W;
        }, function (module) {
            cclegacy = module.c;
            USE_XR = module.U;
            EDITOR = module.E;
            legacyCC = module.l;
        }, function (module) {
            nextPow2 = module.aq;
            sys = module.f;
        }, function (module) {
            RasterizerState = module.R;
            DepthStencilState = module.D;
            BlendState = module.a;
        }, null],
        execute: (function () {

            class WebGL2DescriptorSet extends DescriptorSet {
              constructor() {
                super();
                this._gpuDescriptorSet = null;
              }
              get gpuDescriptorSet() {
                return this._gpuDescriptorSet;
              }
              initialize(info) {
                this._layout = info.layout;
                const {
                  bindings,
                  descriptorIndices,
                  descriptorCount
                } = info.layout.getGpuDescriptorSetLayout();
                this._buffers = Array(descriptorCount).fill(null);
                this._textures = Array(descriptorCount).fill(null);
                this._samplers = Array(descriptorCount).fill(null);
                const gpuDescriptors = [];
                this._gpuDescriptorSet = {
                  gpuDescriptors,
                  descriptorIndices
                };
                for (let i = 0; i < bindings.length; ++i) {
                  const binding = bindings[i];
                  for (let j = 0; j < binding.count; j++) {
                    const gpuDescriptor = {
                      type: binding.descriptorType,
                      gpuBuffer: null,
                      gpuTextureView: null,
                      gpuSampler: null
                    };
                    gpuDescriptors.push(gpuDescriptor);
                  }
                }
              }
              destroy() {
                this._layout = null;
                this._gpuDescriptorSet = null;
              }
              update() {
                if (this._isDirty && this._gpuDescriptorSet) {
                  const descriptors = this._gpuDescriptorSet.gpuDescriptors;
                  for (let i = 0; i < descriptors.length; ++i) {
                    if (descriptors[i].type & DESCRIPTOR_BUFFER_TYPE) {
                      if (this._buffers[i]) {
                        descriptors[i].gpuBuffer = this._buffers[i].getGpuBuffer();
                      }
                    } else if (descriptors[i].type & DESCRIPTOR_SAMPLER_TYPE) {
                      if (this._textures[i]) {
                        descriptors[i].gpuTextureView = this._textures[i].gpuTextureView;
                      }
                      if (this._samplers[i]) {
                        descriptors[i].gpuSampler = this._samplers[i].gpuSampler;
                      }
                    }
                  }
                  this._isDirty = false;
                }
              }
            }

            let WebGL2EXT;
            (function (WebGL2EXT) {
              WebGL2EXT[WebGL2EXT["COMPRESSED_RGB_S3TC_DXT1_EXT"] = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT";
              WebGL2EXT[WebGL2EXT["COMPRESSED_RGBA_S3TC_DXT1_EXT"] = 33777] = "COMPRESSED_RGBA_S3TC_DXT1_EXT";
              WebGL2EXT[WebGL2EXT["COMPRESSED_RGBA_S3TC_DXT3_EXT"] = 33778] = "COMPRESSED_RGBA_S3TC_DXT3_EXT";
              WebGL2EXT[WebGL2EXT["COMPRESSED_RGBA_S3TC_DXT5_EXT"] = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT";
              WebGL2EXT[WebGL2EXT["COMPRESSED_SRGB_S3TC_DXT1_EXT"] = 35916] = "COMPRESSED_SRGB_S3TC_DXT1_EXT";
              WebGL2EXT[WebGL2EXT["COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT"] = 35917] = "COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT";
              WebGL2EXT[WebGL2EXT["COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT"] = 35918] = "COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT";
              WebGL2EXT[WebGL2EXT["COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT"] = 35919] = "COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT";
              WebGL2EXT[WebGL2EXT["COMPRESSED_RGB_PVRTC_4BPPV1_IMG"] = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG";
              WebGL2EXT[WebGL2EXT["COMPRESSED_RGB_PVRTC_2BPPV1_IMG"] = 35841] = "COMPRESSED_RGB_PVRTC_2BPPV1_IMG";
              WebGL2EXT[WebGL2EXT["COMPRESSED_RGBA_PVRTC_4BPPV1_IMG"] = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG";
              WebGL2EXT[WebGL2EXT["COMPRESSED_RGBA_PVRTC_2BPPV1_IMG"] = 35843] = "COMPRESSED_RGBA_PVRTC_2BPPV1_IMG";
              WebGL2EXT[WebGL2EXT["COMPRESSED_RGB_ETC1_WEBGL"] = 36196] = "COMPRESSED_RGB_ETC1_WEBGL";
              WebGL2EXT[WebGL2EXT["COMPRESSED_R11_EAC"] = 37488] = "COMPRESSED_R11_EAC";
              WebGL2EXT[WebGL2EXT["COMPRESSED_SIGNED_R11_EAC"] = 37489] = "COMPRESSED_SIGNED_R11_EAC";
              WebGL2EXT[WebGL2EXT["COMPRESSED_RG11_EAC"] = 37490] = "COMPRESSED_RG11_EAC";
              WebGL2EXT[WebGL2EXT["COMPRESSED_SIGNED_RG11_EAC"] = 37491] = "COMPRESSED_SIGNED_RG11_EAC";
              WebGL2EXT[WebGL2EXT["COMPRESSED_RGB8_ETC2"] = 37492] = "COMPRESSED_RGB8_ETC2";
              WebGL2EXT[WebGL2EXT["COMPRESSED_SRGB8_ETC2"] = 37493] = "COMPRESSED_SRGB8_ETC2";
              WebGL2EXT[WebGL2EXT["COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2"] = 37494] = "COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2";
              WebGL2EXT[WebGL2EXT["COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2"] = 37495] = "COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2";
              WebGL2EXT[WebGL2EXT["COMPRESSED_RGBA8_ETC2_EAC"] = 37496] = "COMPRESSED_RGBA8_ETC2_EAC";
              WebGL2EXT[WebGL2EXT["COMPRESSED_SRGB8_ALPHA8_ETC2_EAC"] = 37497] = "COMPRESSED_SRGB8_ALPHA8_ETC2_EAC";
              WebGL2EXT[WebGL2EXT["COMPRESSED_RGBA_ASTC_4x4_KHR"] = 37808] = "COMPRESSED_RGBA_ASTC_4x4_KHR";
              WebGL2EXT[WebGL2EXT["COMPRESSED_RGBA_ASTC_5x4_KHR"] = 37809] = "COMPRESSED_RGBA_ASTC_5x4_KHR";
              WebGL2EXT[WebGL2EXT["COMPRESSED_RGBA_ASTC_5x5_KHR"] = 37810] = "COMPRESSED_RGBA_ASTC_5x5_KHR";
              WebGL2EXT[WebGL2EXT["COMPRESSED_RGBA_ASTC_6x5_KHR"] = 37811] = "COMPRESSED_RGBA_ASTC_6x5_KHR";
              WebGL2EXT[WebGL2EXT["COMPRESSED_RGBA_ASTC_6x6_KHR"] = 37812] = "COMPRESSED_RGBA_ASTC_6x6_KHR";
              WebGL2EXT[WebGL2EXT["COMPRESSED_RGBA_ASTC_8x5_KHR"] = 37813] = "COMPRESSED_RGBA_ASTC_8x5_KHR";
              WebGL2EXT[WebGL2EXT["COMPRESSED_RGBA_ASTC_8x6_KHR"] = 37814] = "COMPRESSED_RGBA_ASTC_8x6_KHR";
              WebGL2EXT[WebGL2EXT["COMPRESSED_RGBA_ASTC_8x8_KHR"] = 37815] = "COMPRESSED_RGBA_ASTC_8x8_KHR";
              WebGL2EXT[WebGL2EXT["COMPRESSED_RGBA_ASTC_10x5_KHR"] = 37816] = "COMPRESSED_RGBA_ASTC_10x5_KHR";
              WebGL2EXT[WebGL2EXT["COMPRESSED_RGBA_ASTC_10x6_KHR"] = 37817] = "COMPRESSED_RGBA_ASTC_10x6_KHR";
              WebGL2EXT[WebGL2EXT["COMPRESSED_RGBA_ASTC_10x8_KHR"] = 37818] = "COMPRESSED_RGBA_ASTC_10x8_KHR";
              WebGL2EXT[WebGL2EXT["COMPRESSED_RGBA_ASTC_10x10_KHR"] = 37819] = "COMPRESSED_RGBA_ASTC_10x10_KHR";
              WebGL2EXT[WebGL2EXT["COMPRESSED_RGBA_ASTC_12x10_KHR"] = 37820] = "COMPRESSED_RGBA_ASTC_12x10_KHR";
              WebGL2EXT[WebGL2EXT["COMPRESSED_RGBA_ASTC_12x12_KHR"] = 37821] = "COMPRESSED_RGBA_ASTC_12x12_KHR";
              WebGL2EXT[WebGL2EXT["COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR"] = 37840] = "COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR";
              WebGL2EXT[WebGL2EXT["COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR"] = 37841] = "COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR";
              WebGL2EXT[WebGL2EXT["COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR"] = 37842] = "COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR";
              WebGL2EXT[WebGL2EXT["COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR"] = 37843] = "COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR";
              WebGL2EXT[WebGL2EXT["COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR"] = 37844] = "COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR";
              WebGL2EXT[WebGL2EXT["COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR"] = 37845] = "COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR";
              WebGL2EXT[WebGL2EXT["COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR"] = 37846] = "COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR";
              WebGL2EXT[WebGL2EXT["COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR"] = 37847] = "COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR";
              WebGL2EXT[WebGL2EXT["COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR"] = 37848] = "COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR";
              WebGL2EXT[WebGL2EXT["COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR"] = 37849] = "COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR";
              WebGL2EXT[WebGL2EXT["COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR"] = 37850] = "COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR";
              WebGL2EXT[WebGL2EXT["COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR"] = 37851] = "COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR";
              WebGL2EXT[WebGL2EXT["COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR"] = 37852] = "COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR";
              WebGL2EXT[WebGL2EXT["COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR"] = 37853] = "COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR";
            })(WebGL2EXT || (WebGL2EXT = {}));
            class WebGL2DeviceManager {
              static get instance() {
                return WebGL2DeviceManager._instance;
              }
              static setInstance(instance) {
                WebGL2DeviceManager._instance = instance;
              }
            }
            WebGL2DeviceManager._instance = null;

            const WebGLWraps = [WebGLConstants.REPEAT, WebGLConstants.MIRRORED_REPEAT, WebGLConstants.CLAMP_TO_EDGE, WebGLConstants.CLAMP_TO_EDGE];
            const _f32v4 = new Float32Array(4);
            const max = Math.max;
            const min = Math.min;
            function GFXFormatToWebGLType(format, gl) {
              switch (format) {
                case Format.R8:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.R8SN:
                  return WebGLConstants.BYTE;
                case Format.R8UI:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.R8I:
                  return WebGLConstants.BYTE;
                case Format.R16F:
                  return WebGLConstants.HALF_FLOAT;
                case Format.R16UI:
                  return WebGLConstants.UNSIGNED_SHORT;
                case Format.R16I:
                  return WebGLConstants.SHORT;
                case Format.R32F:
                  return WebGLConstants.FLOAT;
                case Format.R32UI:
                  return WebGLConstants.UNSIGNED_INT;
                case Format.R32I:
                  return WebGLConstants.INT;
                case Format.RG8:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.RG8SN:
                  return WebGLConstants.BYTE;
                case Format.RG8UI:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.RG8I:
                  return WebGLConstants.BYTE;
                case Format.RG16F:
                  return WebGLConstants.HALF_FLOAT;
                case Format.RG16UI:
                  return WebGLConstants.UNSIGNED_SHORT;
                case Format.RG16I:
                  return WebGLConstants.SHORT;
                case Format.RG32F:
                  return WebGLConstants.FLOAT;
                case Format.RG32UI:
                  return WebGLConstants.UNSIGNED_INT;
                case Format.RG32I:
                  return WebGLConstants.INT;
                case Format.RGB8:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.SRGB8:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.RGB8SN:
                  return WebGLConstants.BYTE;
                case Format.RGB8UI:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.RGB8I:
                  return WebGLConstants.BYTE;
                case Format.RGB16F:
                  return WebGLConstants.HALF_FLOAT;
                case Format.RGB16UI:
                  return WebGLConstants.UNSIGNED_SHORT;
                case Format.RGB16I:
                  return WebGLConstants.SHORT;
                case Format.RGB32F:
                  return WebGLConstants.FLOAT;
                case Format.RGB32UI:
                  return WebGLConstants.UNSIGNED_INT;
                case Format.RGB32I:
                  return WebGLConstants.INT;
                case Format.BGRA8:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.RGBA8:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.SRGB8_A8:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.RGBA8SN:
                  return WebGLConstants.BYTE;
                case Format.RGBA8UI:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.RGBA8I:
                  return WebGLConstants.BYTE;
                case Format.RGBA16F:
                  return WebGLConstants.HALF_FLOAT;
                case Format.RGBA16UI:
                  return WebGLConstants.UNSIGNED_SHORT;
                case Format.RGBA16I:
                  return WebGLConstants.SHORT;
                case Format.RGBA32F:
                  return WebGLConstants.FLOAT;
                case Format.RGBA32UI:
                  return WebGLConstants.UNSIGNED_INT;
                case Format.RGBA32I:
                  return WebGLConstants.INT;
                case Format.R5G6B5:
                  return WebGLConstants.UNSIGNED_SHORT_5_6_5;
                case Format.R11G11B10F:
                  return WebGLConstants.UNSIGNED_INT_10F_11F_11F_REV;
                case Format.RGB5A1:
                  return WebGLConstants.UNSIGNED_SHORT_5_5_5_1;
                case Format.RGBA4:
                  return WebGLConstants.UNSIGNED_SHORT_4_4_4_4;
                case Format.RGB10A2:
                  return WebGLConstants.UNSIGNED_INT_2_10_10_10_REV;
                case Format.RGB10A2UI:
                  return WebGLConstants.UNSIGNED_INT_2_10_10_10_REV;
                case Format.RGB9E5:
                  return WebGLConstants.FLOAT;
                case Format.DEPTH:
                  return WebGLConstants.FLOAT;
                case Format.DEPTH_STENCIL:
                  return WebGLConstants.UNSIGNED_INT_24_8;
                case Format.BC1:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.BC1_SRGB:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.BC2:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.BC2_SRGB:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.BC3:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.BC3_SRGB:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.BC4:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.BC4_SNORM:
                  return WebGLConstants.BYTE;
                case Format.BC5:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.BC5_SNORM:
                  return WebGLConstants.BYTE;
                case Format.BC6H_SF16:
                  return WebGLConstants.FLOAT;
                case Format.BC6H_UF16:
                  return WebGLConstants.FLOAT;
                case Format.BC7:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.BC7_SRGB:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.ETC_RGB8:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.ETC2_RGB8:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.ETC2_SRGB8:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.ETC2_RGB8_A1:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.ETC2_SRGB8_A1:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.EAC_R11:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.EAC_R11SN:
                  return WebGLConstants.BYTE;
                case Format.EAC_RG11:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.EAC_RG11SN:
                  return WebGLConstants.BYTE;
                case Format.PVRTC_RGB2:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.PVRTC_RGBA2:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.PVRTC_RGB4:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.PVRTC_RGBA4:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.PVRTC2_2BPP:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.PVRTC2_4BPP:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.ASTC_RGBA_4X4:
                case Format.ASTC_RGBA_5X4:
                case Format.ASTC_RGBA_5X5:
                case Format.ASTC_RGBA_6X5:
                case Format.ASTC_RGBA_6X6:
                case Format.ASTC_RGBA_8X5:
                case Format.ASTC_RGBA_8X6:
                case Format.ASTC_RGBA_8X8:
                case Format.ASTC_RGBA_10X5:
                case Format.ASTC_RGBA_10X6:
                case Format.ASTC_RGBA_10X8:
                case Format.ASTC_RGBA_10X10:
                case Format.ASTC_RGBA_12X10:
                case Format.ASTC_RGBA_12X12:
                case Format.ASTC_SRGBA_4X4:
                case Format.ASTC_SRGBA_5X4:
                case Format.ASTC_SRGBA_5X5:
                case Format.ASTC_SRGBA_6X5:
                case Format.ASTC_SRGBA_6X6:
                case Format.ASTC_SRGBA_8X5:
                case Format.ASTC_SRGBA_8X6:
                case Format.ASTC_SRGBA_8X8:
                case Format.ASTC_SRGBA_10X5:
                case Format.ASTC_SRGBA_10X6:
                case Format.ASTC_SRGBA_10X8:
                case Format.ASTC_SRGBA_10X10:
                case Format.ASTC_SRGBA_12X10:
                case Format.ASTC_SRGBA_12X12:
                  return WebGLConstants.UNSIGNED_BYTE;
                default:
                  {
                    return WebGLConstants.UNSIGNED_BYTE;
                  }
              }
            }
            function GFXFormatToWebGLInternalFormat(format, gl) {
              switch (format) {
                case Format.A8:
                  return WebGLConstants.ALPHA;
                case Format.L8:
                  return WebGLConstants.LUMINANCE;
                case Format.LA8:
                  return WebGLConstants.LUMINANCE_ALPHA;
                case Format.R8:
                  return WebGLConstants.R8;
                case Format.R8SN:
                  return WebGLConstants.R8_SNORM;
                case Format.R8UI:
                  return WebGLConstants.R8UI;
                case Format.R8I:
                  return WebGLConstants.R8I;
                case Format.RG8:
                  return WebGLConstants.RG8;
                case Format.RG8SN:
                  return WebGLConstants.RG8_SNORM;
                case Format.RG8UI:
                  return WebGLConstants.RG8UI;
                case Format.RG8I:
                  return WebGLConstants.RG8I;
                case Format.RGB8:
                  return WebGLConstants.RGB8;
                case Format.RGB8SN:
                  return WebGLConstants.RGB8_SNORM;
                case Format.RGB8UI:
                  return WebGLConstants.RGB8UI;
                case Format.RGB8I:
                  return WebGLConstants.RGB8I;
                case Format.BGRA8:
                  return WebGLConstants.RGBA8;
                case Format.RGBA8:
                  return WebGLConstants.RGBA8;
                case Format.RGBA8SN:
                  return WebGLConstants.RGBA8_SNORM;
                case Format.RGBA8UI:
                  return WebGLConstants.RGBA8UI;
                case Format.RGBA8I:
                  return WebGLConstants.RGBA8I;
                case Format.R16I:
                  return WebGLConstants.R16I;
                case Format.R16UI:
                  return WebGLConstants.R16UI;
                case Format.R16F:
                  return WebGLConstants.R16F;
                case Format.RG16I:
                  return WebGLConstants.RG16I;
                case Format.RG16UI:
                  return WebGLConstants.RG16UI;
                case Format.RG16F:
                  return WebGLConstants.RG16F;
                case Format.RGB16I:
                  return WebGLConstants.RGB16I;
                case Format.RGB16UI:
                  return WebGLConstants.RGB16UI;
                case Format.RGB16F:
                  return WebGLConstants.RGB16F;
                case Format.RGBA16I:
                  return WebGLConstants.RGBA16I;
                case Format.RGBA16UI:
                  return WebGLConstants.RGBA16UI;
                case Format.RGBA16F:
                  return WebGLConstants.RGBA16F;
                case Format.R32I:
                  return WebGLConstants.R32I;
                case Format.R32UI:
                  return WebGLConstants.R32UI;
                case Format.R32F:
                  return WebGLConstants.R32F;
                case Format.RG32I:
                  return WebGLConstants.RG32I;
                case Format.RG32UI:
                  return WebGLConstants.RG32UI;
                case Format.RG32F:
                  return WebGLConstants.RG32F;
                case Format.RGB32I:
                  return WebGLConstants.RGB32I;
                case Format.RGB32UI:
                  return WebGLConstants.RGB32UI;
                case Format.RGB32F:
                  return WebGLConstants.RGB32F;
                case Format.RGBA32I:
                  return WebGLConstants.RGBA32I;
                case Format.RGBA32UI:
                  return WebGLConstants.RGBA32UI;
                case Format.RGBA32F:
                  return WebGLConstants.RGBA32F;
                case Format.R5G6B5:
                  return WebGLConstants.RGB565;
                case Format.RGB5A1:
                  return WebGLConstants.RGB5_A1;
                case Format.RGBA4:
                  return WebGLConstants.RGBA4;
                case Format.SRGB8:
                  return WebGLConstants.SRGB8;
                case Format.SRGB8_A8:
                  return WebGLConstants.SRGB8_ALPHA8;
                case Format.RGB10A2:
                  return WebGLConstants.RGB10_A2;
                case Format.RGB10A2UI:
                  return WebGLConstants.RGB10_A2UI;
                case Format.R11G11B10F:
                  return WebGLConstants.R11F_G11F_B10F;
                case Format.DEPTH:
                  return WebGLConstants.DEPTH_COMPONENT32F;
                case Format.DEPTH_STENCIL:
                  return WebGLConstants.DEPTH24_STENCIL8;
                case Format.BC1:
                  return WebGL2EXT.COMPRESSED_RGB_S3TC_DXT1_EXT;
                case Format.BC1_ALPHA:
                  return WebGL2EXT.COMPRESSED_RGBA_S3TC_DXT1_EXT;
                case Format.BC1_SRGB:
                  return WebGL2EXT.COMPRESSED_SRGB_S3TC_DXT1_EXT;
                case Format.BC1_SRGB_ALPHA:
                  return WebGL2EXT.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
                case Format.BC2:
                  return WebGL2EXT.COMPRESSED_RGBA_S3TC_DXT3_EXT;
                case Format.BC2_SRGB:
                  return WebGL2EXT.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
                case Format.BC3:
                  return WebGL2EXT.COMPRESSED_RGBA_S3TC_DXT5_EXT;
                case Format.BC3_SRGB:
                  return WebGL2EXT.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
                case Format.ETC_RGB8:
                  return WebGL2EXT.COMPRESSED_RGB_ETC1_WEBGL;
                case Format.ETC2_RGB8:
                  return WebGL2EXT.COMPRESSED_RGB8_ETC2;
                case Format.ETC2_SRGB8:
                  return WebGL2EXT.COMPRESSED_SRGB8_ETC2;
                case Format.ETC2_RGB8_A1:
                  return WebGL2EXT.COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2;
                case Format.ETC2_SRGB8_A1:
                  return WebGL2EXT.COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2;
                case Format.ETC2_RGBA8:
                  return WebGL2EXT.COMPRESSED_RGBA8_ETC2_EAC;
                case Format.ETC2_SRGB8_A8:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC;
                case Format.EAC_R11:
                  return WebGL2EXT.COMPRESSED_R11_EAC;
                case Format.EAC_R11SN:
                  return WebGL2EXT.COMPRESSED_SIGNED_R11_EAC;
                case Format.EAC_RG11:
                  return WebGL2EXT.COMPRESSED_RG11_EAC;
                case Format.EAC_RG11SN:
                  return WebGL2EXT.COMPRESSED_SIGNED_RG11_EAC;
                case Format.PVRTC_RGB2:
                  return WebGL2EXT.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
                case Format.PVRTC_RGBA2:
                  return WebGL2EXT.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
                case Format.PVRTC_RGB4:
                  return WebGL2EXT.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
                case Format.PVRTC_RGBA4:
                  return WebGL2EXT.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
                case Format.ASTC_RGBA_4X4:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_4x4_KHR;
                case Format.ASTC_RGBA_5X4:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_5x4_KHR;
                case Format.ASTC_RGBA_5X5:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_5x5_KHR;
                case Format.ASTC_RGBA_6X5:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_6x5_KHR;
                case Format.ASTC_RGBA_6X6:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_6x6_KHR;
                case Format.ASTC_RGBA_8X5:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_8x5_KHR;
                case Format.ASTC_RGBA_8X6:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_8x6_KHR;
                case Format.ASTC_RGBA_8X8:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_8x8_KHR;
                case Format.ASTC_RGBA_10X5:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_10x5_KHR;
                case Format.ASTC_RGBA_10X6:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_10x6_KHR;
                case Format.ASTC_RGBA_10X8:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_10x8_KHR;
                case Format.ASTC_RGBA_10X10:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_10x10_KHR;
                case Format.ASTC_RGBA_12X10:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_12x10_KHR;
                case Format.ASTC_RGBA_12X12:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_12x12_KHR;
                case Format.ASTC_SRGBA_4X4:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;
                case Format.ASTC_SRGBA_5X4:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;
                case Format.ASTC_SRGBA_5X5:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;
                case Format.ASTC_SRGBA_6X5:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;
                case Format.ASTC_SRGBA_6X6:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;
                case Format.ASTC_SRGBA_8X5:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;
                case Format.ASTC_SRGBA_8X6:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;
                case Format.ASTC_SRGBA_8X8:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;
                case Format.ASTC_SRGBA_10X5:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;
                case Format.ASTC_SRGBA_10X6:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;
                case Format.ASTC_SRGBA_10X8:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;
                case Format.ASTC_SRGBA_10X10:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;
                case Format.ASTC_SRGBA_12X10:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;
                case Format.ASTC_SRGBA_12X12:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;
                default:
                  {
                    errorID(16309);
                    return WebGLConstants.RGBA;
                  }
              }
            }
            function GFXFormatToWebGLFormat(format, gl) {
              switch (format) {
                case Format.A8:
                  return WebGLConstants.ALPHA;
                case Format.L8:
                  return WebGLConstants.LUMINANCE;
                case Format.LA8:
                  return WebGLConstants.LUMINANCE_ALPHA;
                case Format.R8:
                case Format.R8SN:
                  return WebGLConstants.RED;
                case Format.R8UI:
                case Format.R8I:
                  return WebGLConstants.RED;
                case Format.RG8:
                case Format.RG8SN:
                case Format.RG8UI:
                case Format.RG8I:
                  return WebGLConstants.RG;
                case Format.RGB8:
                case Format.RGB8SN:
                case Format.RGB8UI:
                case Format.RGB8I:
                  return WebGLConstants.RGB;
                case Format.BGRA8:
                case Format.RGBA8:
                case Format.RGBA8SN:
                case Format.RGBA8UI:
                case Format.RGBA8I:
                  return WebGLConstants.RGBA;
                case Format.R16UI:
                case Format.R16I:
                case Format.R16F:
                  return WebGLConstants.RED;
                case Format.RG16UI:
                case Format.RG16I:
                case Format.RG16F:
                  return WebGLConstants.RG;
                case Format.RGB16UI:
                case Format.RGB16I:
                case Format.RGB16F:
                  return WebGLConstants.RGB;
                case Format.RGBA16UI:
                case Format.RGBA16I:
                case Format.RGBA16F:
                  return WebGLConstants.RGBA;
                case Format.R32UI:
                case Format.R32I:
                case Format.R32F:
                  return WebGLConstants.RED;
                case Format.RG32UI:
                case Format.RG32I:
                case Format.RG32F:
                  return WebGLConstants.RG;
                case Format.RGB32UI:
                case Format.RGB32I:
                case Format.RGB32F:
                  return WebGLConstants.RGB;
                case Format.RGBA32UI:
                case Format.RGBA32I:
                case Format.RGBA32F:
                  return WebGLConstants.RGBA;
                case Format.RGB10A2:
                  return WebGLConstants.RGBA;
                case Format.R11G11B10F:
                  return WebGLConstants.RGB;
                case Format.R5G6B5:
                  return WebGLConstants.RGB;
                case Format.RGB5A1:
                  return WebGLConstants.RGBA;
                case Format.RGBA4:
                  return WebGLConstants.RGBA;
                case Format.SRGB8:
                  return WebGLConstants.RGB;
                case Format.SRGB8_A8:
                  return WebGLConstants.RGBA;
                case Format.DEPTH:
                  return WebGLConstants.DEPTH_COMPONENT;
                case Format.DEPTH_STENCIL:
                  return WebGLConstants.DEPTH_STENCIL;
                case Format.BC1:
                  return WebGL2EXT.COMPRESSED_RGB_S3TC_DXT1_EXT;
                case Format.BC1_ALPHA:
                  return WebGL2EXT.COMPRESSED_RGBA_S3TC_DXT1_EXT;
                case Format.BC1_SRGB:
                  return WebGL2EXT.COMPRESSED_SRGB_S3TC_DXT1_EXT;
                case Format.BC1_SRGB_ALPHA:
                  return WebGL2EXT.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
                case Format.BC2:
                  return WebGL2EXT.COMPRESSED_RGBA_S3TC_DXT3_EXT;
                case Format.BC2_SRGB:
                  return WebGL2EXT.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
                case Format.BC3:
                  return WebGL2EXT.COMPRESSED_RGBA_S3TC_DXT5_EXT;
                case Format.BC3_SRGB:
                  return WebGL2EXT.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
                case Format.ETC_RGB8:
                  return WebGL2EXT.COMPRESSED_RGB_ETC1_WEBGL;
                case Format.ETC2_RGB8:
                  return WebGL2EXT.COMPRESSED_RGB8_ETC2;
                case Format.ETC2_SRGB8:
                  return WebGL2EXT.COMPRESSED_SRGB8_ETC2;
                case Format.ETC2_RGB8_A1:
                  return WebGL2EXT.COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2;
                case Format.ETC2_SRGB8_A1:
                  return WebGL2EXT.COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2;
                case Format.ETC2_RGBA8:
                  return WebGL2EXT.COMPRESSED_RGBA8_ETC2_EAC;
                case Format.ETC2_SRGB8_A8:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC;
                case Format.EAC_R11:
                  return WebGL2EXT.COMPRESSED_R11_EAC;
                case Format.EAC_R11SN:
                  return WebGL2EXT.COMPRESSED_SIGNED_R11_EAC;
                case Format.EAC_RG11:
                  return WebGL2EXT.COMPRESSED_RG11_EAC;
                case Format.EAC_RG11SN:
                  return WebGL2EXT.COMPRESSED_SIGNED_RG11_EAC;
                case Format.PVRTC_RGB2:
                  return WebGL2EXT.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
                case Format.PVRTC_RGBA2:
                  return WebGL2EXT.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
                case Format.PVRTC_RGB4:
                  return WebGL2EXT.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
                case Format.PVRTC_RGBA4:
                  return WebGL2EXT.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
                case Format.ASTC_RGBA_4X4:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_4x4_KHR;
                case Format.ASTC_RGBA_5X4:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_5x4_KHR;
                case Format.ASTC_RGBA_5X5:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_5x5_KHR;
                case Format.ASTC_RGBA_6X5:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_6x5_KHR;
                case Format.ASTC_RGBA_6X6:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_6x6_KHR;
                case Format.ASTC_RGBA_8X5:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_8x5_KHR;
                case Format.ASTC_RGBA_8X6:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_8x6_KHR;
                case Format.ASTC_RGBA_8X8:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_8x8_KHR;
                case Format.ASTC_RGBA_10X5:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_10x5_KHR;
                case Format.ASTC_RGBA_10X6:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_10x6_KHR;
                case Format.ASTC_RGBA_10X8:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_10x8_KHR;
                case Format.ASTC_RGBA_10X10:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_10x10_KHR;
                case Format.ASTC_RGBA_12X10:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_12x10_KHR;
                case Format.ASTC_RGBA_12X12:
                  return WebGL2EXT.COMPRESSED_RGBA_ASTC_12x12_KHR;
                case Format.ASTC_SRGBA_4X4:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;
                case Format.ASTC_SRGBA_5X4:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;
                case Format.ASTC_SRGBA_5X5:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;
                case Format.ASTC_SRGBA_6X5:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;
                case Format.ASTC_SRGBA_6X6:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;
                case Format.ASTC_SRGBA_8X5:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;
                case Format.ASTC_SRGBA_8X6:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;
                case Format.ASTC_SRGBA_8X8:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;
                case Format.ASTC_SRGBA_10X5:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;
                case Format.ASTC_SRGBA_10X6:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;
                case Format.ASTC_SRGBA_10X8:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;
                case Format.ASTC_SRGBA_10X10:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;
                case Format.ASTC_SRGBA_12X10:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;
                case Format.ASTC_SRGBA_12X12:
                  return WebGL2EXT.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;
                default:
                  {
                    errorID(16310);
                    return WebGLConstants.RGBA;
                  }
              }
            }
            function GFXTypeToWebGLType(type, gl) {
              switch (type) {
                case Type.BOOL:
                  return WebGLConstants.BOOL;
                case Type.BOOL2:
                  return WebGLConstants.BOOL_VEC2;
                case Type.BOOL3:
                  return WebGLConstants.BOOL_VEC3;
                case Type.BOOL4:
                  return WebGLConstants.BOOL_VEC4;
                case Type.INT:
                  return WebGLConstants.INT;
                case Type.INT2:
                  return WebGLConstants.INT_VEC2;
                case Type.INT3:
                  return WebGLConstants.INT_VEC3;
                case Type.INT4:
                  return WebGLConstants.INT_VEC4;
                case Type.UINT:
                  return WebGLConstants.UNSIGNED_INT;
                case Type.FLOAT:
                  return WebGLConstants.FLOAT;
                case Type.FLOAT2:
                  return WebGLConstants.FLOAT_VEC2;
                case Type.FLOAT3:
                  return WebGLConstants.FLOAT_VEC3;
                case Type.FLOAT4:
                  return WebGLConstants.FLOAT_VEC4;
                case Type.MAT2:
                  return WebGLConstants.FLOAT_MAT2;
                case Type.MAT2X3:
                  return WebGLConstants.FLOAT_MAT2x3;
                case Type.MAT2X4:
                  return WebGLConstants.FLOAT_MAT2x4;
                case Type.MAT3X2:
                  return WebGLConstants.FLOAT_MAT3x2;
                case Type.MAT3:
                  return WebGLConstants.FLOAT_MAT3;
                case Type.MAT3X4:
                  return WebGLConstants.FLOAT_MAT3x4;
                case Type.MAT4X2:
                  return WebGLConstants.FLOAT_MAT4x2;
                case Type.MAT4X3:
                  return WebGLConstants.FLOAT_MAT4x3;
                case Type.MAT4:
                  return WebGLConstants.FLOAT_MAT4;
                case Type.SAMPLER2D:
                  return WebGLConstants.SAMPLER_2D;
                case Type.SAMPLER2D_ARRAY:
                  return WebGLConstants.SAMPLER_2D_ARRAY;
                case Type.SAMPLER3D:
                  return WebGLConstants.SAMPLER_3D;
                case Type.SAMPLER_CUBE:
                  return WebGLConstants.SAMPLER_CUBE;
                default:
                  {
                    errorID(16311);
                    return Type.UNKNOWN;
                  }
              }
            }
            function WebGLTypeToGFXType(glType, gl) {
              switch (glType) {
                case WebGLConstants.BOOL:
                  return Type.BOOL;
                case WebGLConstants.BOOL_VEC2:
                  return Type.BOOL2;
                case WebGLConstants.BOOL_VEC3:
                  return Type.BOOL3;
                case WebGLConstants.BOOL_VEC4:
                  return Type.BOOL4;
                case WebGLConstants.INT:
                  return Type.INT;
                case WebGLConstants.INT_VEC2:
                  return Type.INT2;
                case WebGLConstants.INT_VEC3:
                  return Type.INT3;
                case WebGLConstants.INT_VEC4:
                  return Type.INT4;
                case WebGLConstants.UNSIGNED_INT:
                  return Type.UINT;
                case WebGLConstants.UNSIGNED_INT_VEC2:
                  return Type.UINT2;
                case WebGLConstants.UNSIGNED_INT_VEC3:
                  return Type.UINT3;
                case WebGLConstants.UNSIGNED_INT_VEC4:
                  return Type.UINT4;
                case WebGLConstants.FLOAT:
                  return Type.FLOAT;
                case WebGLConstants.FLOAT_VEC2:
                  return Type.FLOAT2;
                case WebGLConstants.FLOAT_VEC3:
                  return Type.FLOAT3;
                case WebGLConstants.FLOAT_VEC4:
                  return Type.FLOAT4;
                case WebGLConstants.FLOAT_MAT2:
                  return Type.MAT2;
                case WebGLConstants.FLOAT_MAT2x3:
                  return Type.MAT2X3;
                case WebGLConstants.FLOAT_MAT2x4:
                  return Type.MAT2X4;
                case WebGLConstants.FLOAT_MAT3x2:
                  return Type.MAT3X2;
                case WebGLConstants.FLOAT_MAT3:
                  return Type.MAT3;
                case WebGLConstants.FLOAT_MAT3x4:
                  return Type.MAT3X4;
                case WebGLConstants.FLOAT_MAT4x2:
                  return Type.MAT4X2;
                case WebGLConstants.FLOAT_MAT4x3:
                  return Type.MAT4X3;
                case WebGLConstants.FLOAT_MAT4:
                  return Type.MAT4;
                case WebGLConstants.SAMPLER_2D:
                  return Type.SAMPLER2D;
                case WebGLConstants.SAMPLER_2D_ARRAY:
                  return Type.SAMPLER2D_ARRAY;
                case WebGLConstants.SAMPLER_3D:
                  return Type.SAMPLER3D;
                case WebGLConstants.SAMPLER_CUBE:
                  return Type.SAMPLER_CUBE;
                default:
                  {
                    errorID(16313);
                    return Type.UNKNOWN;
                  }
              }
            }
            function WebGLGetTypeSize(glType, gl) {
              switch (glType) {
                case WebGLConstants.BOOL:
                  return 4;
                case WebGLConstants.BOOL_VEC2:
                  return 8;
                case WebGLConstants.BOOL_VEC3:
                  return 12;
                case WebGLConstants.BOOL_VEC4:
                  return 16;
                case WebGLConstants.INT:
                  return 4;
                case WebGLConstants.INT_VEC2:
                  return 8;
                case WebGLConstants.INT_VEC3:
                  return 12;
                case WebGLConstants.INT_VEC4:
                  return 16;
                case WebGLConstants.UNSIGNED_INT:
                  return 4;
                case WebGLConstants.UNSIGNED_INT_VEC2:
                  return 8;
                case WebGLConstants.UNSIGNED_INT_VEC3:
                  return 12;
                case WebGLConstants.UNSIGNED_INT_VEC4:
                  return 16;
                case WebGLConstants.FLOAT:
                  return 4;
                case WebGLConstants.FLOAT_VEC2:
                  return 8;
                case WebGLConstants.FLOAT_VEC3:
                  return 12;
                case WebGLConstants.FLOAT_VEC4:
                  return 16;
                case WebGLConstants.FLOAT_MAT2:
                  return 16;
                case WebGLConstants.FLOAT_MAT2x3:
                  return 24;
                case WebGLConstants.FLOAT_MAT2x4:
                  return 32;
                case WebGLConstants.FLOAT_MAT3x2:
                  return 24;
                case WebGLConstants.FLOAT_MAT3:
                  return 36;
                case WebGLConstants.FLOAT_MAT3x4:
                  return 48;
                case WebGLConstants.FLOAT_MAT4x2:
                  return 32;
                case WebGLConstants.FLOAT_MAT4x3:
                  return 48;
                case WebGLConstants.FLOAT_MAT4:
                  return 64;
                case WebGLConstants.SAMPLER_2D:
                  return 4;
                case WebGLConstants.SAMPLER_2D_ARRAY:
                  return 4;
                case WebGLConstants.SAMPLER_2D_ARRAY_SHADOW:
                  return 4;
                case WebGLConstants.SAMPLER_3D:
                  return 4;
                case WebGLConstants.SAMPLER_CUBE:
                  return 4;
                case WebGLConstants.INT_SAMPLER_2D:
                  return 4;
                case WebGLConstants.INT_SAMPLER_2D_ARRAY:
                  return 4;
                case WebGLConstants.INT_SAMPLER_3D:
                  return 4;
                case WebGLConstants.INT_SAMPLER_CUBE:
                  return 4;
                case WebGLConstants.UNSIGNED_INT_SAMPLER_2D:
                  return 4;
                case WebGLConstants.UNSIGNED_INT_SAMPLER_2D_ARRAY:
                  return 4;
                case WebGLConstants.UNSIGNED_INT_SAMPLER_3D:
                  return 4;
                case WebGLConstants.UNSIGNED_INT_SAMPLER_CUBE:
                  return 4;
                default:
                  {
                    errorID(16314);
                    return 0;
                  }
              }
            }
            function WebGLGetComponentCount(glType, gl) {
              switch (glType) {
                case WebGLConstants.FLOAT_MAT2:
                  return 2;
                case WebGLConstants.FLOAT_MAT2x3:
                  return 2;
                case WebGLConstants.FLOAT_MAT2x4:
                  return 2;
                case WebGLConstants.FLOAT_MAT3x2:
                  return 3;
                case WebGLConstants.FLOAT_MAT3:
                  return 3;
                case WebGLConstants.FLOAT_MAT3x4:
                  return 3;
                case WebGLConstants.FLOAT_MAT4x2:
                  return 4;
                case WebGLConstants.FLOAT_MAT4x3:
                  return 4;
                case WebGLConstants.FLOAT_MAT4:
                  return 4;
                default:
                  {
                    return 1;
                  }
              }
            }
            const WebGLCmpFuncs = [WebGLConstants.NEVER, WebGLConstants.LESS, WebGLConstants.EQUAL, WebGLConstants.LEQUAL, WebGLConstants.GREATER, WebGLConstants.NOTEQUAL, WebGLConstants.GEQUAL, WebGLConstants.ALWAYS];
            const WebGLStencilOps = [WebGLConstants.ZERO, WebGLConstants.KEEP, WebGLConstants.REPLACE, WebGLConstants.INCR, WebGLConstants.DECR, WebGLConstants.INVERT, WebGLConstants.INCR_WRAP, WebGLConstants.DECR_WRAP];
            const WebGLBlendOps = [WebGLConstants.FUNC_ADD, WebGLConstants.FUNC_SUBTRACT, WebGLConstants.FUNC_REVERSE_SUBTRACT, WebGLConstants.MIN, WebGLConstants.MAX];
            const WebGLBlendFactors = [WebGLConstants.ZERO, WebGLConstants.ONE, WebGLConstants.SRC_ALPHA, WebGLConstants.DST_ALPHA, WebGLConstants.ONE_MINUS_SRC_ALPHA, WebGLConstants.ONE_MINUS_DST_ALPHA, WebGLConstants.SRC_COLOR, WebGLConstants.DST_COLOR, WebGLConstants.ONE_MINUS_SRC_COLOR, WebGLConstants.ONE_MINUS_DST_COLOR, WebGLConstants.SRC_ALPHA_SATURATE, WebGLConstants.CONSTANT_COLOR, WebGLConstants.ONE_MINUS_CONSTANT_COLOR, WebGLConstants.CONSTANT_ALPHA, WebGLConstants.ONE_MINUS_CONSTANT_ALPHA];
            function WebGL2CmdFuncCreateBuffer(device, gpuBuffer) {
              const {
                gl
              } = device;
              const cache = device.getStateCache();
              const glUsage = gpuBuffer.memUsage & MemoryUsageBit.HOST ? WebGLConstants.DYNAMIC_DRAW : WebGLConstants.STATIC_DRAW;
              if (gpuBuffer.usage & BufferUsageBit.VERTEX) {
                gpuBuffer.glTarget = WebGLConstants.ARRAY_BUFFER;
                const glBuffer = gl.createBuffer();
                if (glBuffer) {
                  gpuBuffer.glBuffer = glBuffer;
                  if (gpuBuffer.size > 0) {
                    if (device.extensions.useVAO) {
                      if (cache.glVAO) {
                        gl.bindVertexArray(null);
                        cache.glVAO = null;
                      }
                    }
                    gfxStateCache.gpuInputAssembler = null;
                    if (cache.glArrayBuffer !== gpuBuffer.glBuffer) {
                      gl.bindBuffer(WebGLConstants.ARRAY_BUFFER, gpuBuffer.glBuffer);
                      cache.glArrayBuffer = gpuBuffer.glBuffer;
                    }
                    gl.bufferData(WebGLConstants.ARRAY_BUFFER, gpuBuffer.size, glUsage);
                    gl.bindBuffer(WebGLConstants.ARRAY_BUFFER, null);
                    cache.glArrayBuffer = null;
                  }
                }
              } else if (gpuBuffer.usage & BufferUsageBit.INDEX) {
                gpuBuffer.glTarget = WebGLConstants.ELEMENT_ARRAY_BUFFER;
                const glBuffer = gl.createBuffer();
                if (glBuffer) {
                  gpuBuffer.glBuffer = glBuffer;
                  if (gpuBuffer.size > 0) {
                    if (device.extensions.useVAO) {
                      if (cache.glVAO) {
                        gl.bindVertexArray(null);
                        cache.glVAO = null;
                      }
                    }
                    gfxStateCache.gpuInputAssembler = null;
                    if (cache.glElementArrayBuffer !== gpuBuffer.glBuffer) {
                      gl.bindBuffer(WebGLConstants.ELEMENT_ARRAY_BUFFER, gpuBuffer.glBuffer);
                      cache.glElementArrayBuffer = gpuBuffer.glBuffer;
                    }
                    gl.bufferData(WebGLConstants.ELEMENT_ARRAY_BUFFER, gpuBuffer.size, glUsage);
                    gl.bindBuffer(WebGLConstants.ELEMENT_ARRAY_BUFFER, null);
                    cache.glElementArrayBuffer = null;
                  }
                }
              } else if (gpuBuffer.usage & BufferUsageBit.UNIFORM) {
                gpuBuffer.glTarget = WebGLConstants.UNIFORM_BUFFER;
                const glBuffer = gl.createBuffer();
                if (glBuffer && gpuBuffer.size > 0) {
                  gpuBuffer.glBuffer = glBuffer;
                  if (cache.glUniformBuffer !== gpuBuffer.glBuffer) {
                    gl.bindBuffer(WebGLConstants.UNIFORM_BUFFER, gpuBuffer.glBuffer);
                    cache.glUniformBuffer = gpuBuffer.glBuffer;
                  }
                  gl.bufferData(WebGLConstants.UNIFORM_BUFFER, gpuBuffer.size, glUsage);
                  gl.bindBuffer(WebGLConstants.UNIFORM_BUFFER, null);
                  cache.glUniformBuffer = null;
                }
              } else if (gpuBuffer.usage & BufferUsageBit.INDIRECT) {
                gpuBuffer.glTarget = WebGLConstants.NONE;
              } else if (gpuBuffer.usage & BufferUsageBit.TRANSFER_DST) {
                gpuBuffer.glTarget = WebGLConstants.NONE;
              } else if (gpuBuffer.usage & BufferUsageBit.TRANSFER_SRC) {
                gpuBuffer.glTarget = WebGLConstants.NONE;
              } else {
                errorID(16315);
                gpuBuffer.glTarget = WebGLConstants.NONE;
              }
            }
            function WebGL2CmdFuncDestroyBuffer(device, gpuBuffer) {
              const {
                gl
              } = device;
              const cache = device.getStateCache();
              const useVAO = device.extensions.useVAO;
              if (gpuBuffer.glBuffer) {
                switch (gpuBuffer.glTarget) {
                  case WebGLConstants.ARRAY_BUFFER:
                    if (useVAO) {
                      if (cache.glVAO) {
                        gl.bindVertexArray(null);
                        cache.glVAO = null;
                      }
                    }
                    gfxStateCache.gpuInputAssembler = null;
                    gl.bindBuffer(WebGLConstants.ARRAY_BUFFER, null);
                    cache.glArrayBuffer = null;
                    break;
                  case WebGLConstants.ELEMENT_ARRAY_BUFFER:
                    if (useVAO) {
                      if (cache.glVAO) {
                        gl.bindVertexArray(null);
                        cache.glVAO = null;
                      }
                    }
                    gfxStateCache.gpuInputAssembler = null;
                    gl.bindBuffer(WebGLConstants.ELEMENT_ARRAY_BUFFER, null);
                    cache.glElementArrayBuffer = null;
                    break;
                  case WebGLConstants.UNIFORM_BUFFER:
                    gl.bindBuffer(WebGLConstants.UNIFORM_BUFFER, null);
                    cache.glUniformBuffer = null;
                    break;
                }
                gl.deleteBuffer(gpuBuffer.glBuffer);
                gpuBuffer.glBuffer = null;
              }
            }
            function WebGL2CmdFuncResizeBuffer(device, gpuBuffer) {
              const {
                gl
              } = device;
              const cache = device.getStateCache();
              const glUsage = gpuBuffer.memUsage & MemoryUsageBit.HOST ? WebGLConstants.DYNAMIC_DRAW : WebGLConstants.STATIC_DRAW;
              if (gpuBuffer.usage & BufferUsageBit.VERTEX) {
                if (device.extensions.useVAO) {
                  if (cache.glVAO) {
                    gl.bindVertexArray(null);
                    cache.glVAO = null;
                  }
                }
                gfxStateCache.gpuInputAssembler = null;
                if (cache.glArrayBuffer !== gpuBuffer.glBuffer) {
                  gl.bindBuffer(WebGLConstants.ARRAY_BUFFER, gpuBuffer.glBuffer);
                }
                if (gpuBuffer.buffer) {
                  gl.bufferData(WebGLConstants.ARRAY_BUFFER, gpuBuffer.buffer, glUsage);
                } else {
                  gl.bufferData(WebGLConstants.ARRAY_BUFFER, gpuBuffer.size, glUsage);
                }
                gl.bindBuffer(WebGLConstants.ARRAY_BUFFER, null);
                cache.glArrayBuffer = null;
              } else if (gpuBuffer.usage & BufferUsageBit.INDEX) {
                if (device.extensions.useVAO) {
                  if (cache.glVAO) {
                    gl.bindVertexArray(null);
                    cache.glVAO = null;
                  }
                }
                gfxStateCache.gpuInputAssembler = null;
                if (cache.glElementArrayBuffer !== gpuBuffer.glBuffer) {
                  gl.bindBuffer(WebGLConstants.ELEMENT_ARRAY_BUFFER, gpuBuffer.glBuffer);
                }
                if (gpuBuffer.buffer) {
                  gl.bufferData(WebGLConstants.ELEMENT_ARRAY_BUFFER, gpuBuffer.buffer, glUsage);
                } else {
                  gl.bufferData(WebGLConstants.ELEMENT_ARRAY_BUFFER, gpuBuffer.size, glUsage);
                }
                gl.bindBuffer(WebGLConstants.ELEMENT_ARRAY_BUFFER, null);
                cache.glElementArrayBuffer = null;
              } else if (gpuBuffer.usage & BufferUsageBit.UNIFORM) {
                if (cache.glUniformBuffer !== gpuBuffer.glBuffer) {
                  gl.bindBuffer(WebGLConstants.UNIFORM_BUFFER, gpuBuffer.glBuffer);
                }
                gl.bufferData(WebGLConstants.UNIFORM_BUFFER, gpuBuffer.size, glUsage);
                gl.bindBuffer(WebGLConstants.UNIFORM_BUFFER, null);
                cache.glUniformBuffer = null;
              } else if (gpuBuffer.usage & BufferUsageBit.INDIRECT || gpuBuffer.usage & BufferUsageBit.TRANSFER_DST || gpuBuffer.usage & BufferUsageBit.TRANSFER_SRC) {
                gpuBuffer.glTarget = WebGLConstants.NONE;
              } else {
                errorID(16315);
                gpuBuffer.glTarget = WebGLConstants.NONE;
              }
            }
            function WebGL2CmdFuncUpdateBuffer(device, gpuBuffer, buffer, offset, size) {
              if (gpuBuffer.usage & BufferUsageBit.INDIRECT) {
                gpuBuffer.indirects.clearDraws();
                const drawInfos = buffer.drawInfos;
                for (let i = 0; i < drawInfos.length; ++i) {
                  gpuBuffer.indirects.setDrawInfo(offset + i, drawInfos[i]);
                }
              } else {
                const buff = buffer;
                const {
                  gl
                } = device;
                const cache = device.getStateCache();
                switch (gpuBuffer.glTarget) {
                  case WebGLConstants.ARRAY_BUFFER:
                    {
                      if (device.extensions.useVAO) {
                        if (cache.glVAO) {
                          gl.bindVertexArray(null);
                          cache.glVAO = null;
                        }
                      }
                      gfxStateCache.gpuInputAssembler = null;
                      if (cache.glArrayBuffer !== gpuBuffer.glBuffer) {
                        gl.bindBuffer(WebGLConstants.ARRAY_BUFFER, gpuBuffer.glBuffer);
                        cache.glArrayBuffer = gpuBuffer.glBuffer;
                      }
                      if (systemInfo.os === OS.IOS && gpuBuffer.memUsage & MemoryUsageBit.HOST && offset === 0 && size === buff.byteLength) {
                        gl.bufferData(gpuBuffer.glTarget, buff, gl.DYNAMIC_DRAW);
                      } else if (size === buff.byteLength) {
                        gl.bufferSubData(gpuBuffer.glTarget, offset, buff);
                      } else {
                        gl.bufferSubData(gpuBuffer.glTarget, offset, buff.slice(0, size));
                      }
                      break;
                    }
                  case WebGLConstants.ELEMENT_ARRAY_BUFFER:
                    {
                      if (device.extensions.useVAO) {
                        if (cache.glVAO) {
                          gl.bindVertexArray(null);
                          cache.glVAO = null;
                        }
                      }
                      gfxStateCache.gpuInputAssembler = null;
                      if (cache.glElementArrayBuffer !== gpuBuffer.glBuffer) {
                        gl.bindBuffer(WebGLConstants.ELEMENT_ARRAY_BUFFER, gpuBuffer.glBuffer);
                        cache.glElementArrayBuffer = gpuBuffer.glBuffer;
                      }
                      if (systemInfo.os === OS.IOS && gpuBuffer.memUsage & MemoryUsageBit.HOST && offset === 0 && size === buff.byteLength) {
                        gl.bufferData(gpuBuffer.glTarget, buff, gl.DYNAMIC_DRAW);
                      } else if (size === buff.byteLength) {
                        gl.bufferSubData(gpuBuffer.glTarget, offset, buff);
                      } else {
                        gl.bufferSubData(gpuBuffer.glTarget, offset, buff.slice(0, size));
                      }
                      break;
                    }
                  case WebGLConstants.UNIFORM_BUFFER:
                    {
                      if (cache.glUniformBuffer !== gpuBuffer.glBuffer) {
                        gl.bindBuffer(WebGLConstants.UNIFORM_BUFFER, gpuBuffer.glBuffer);
                        cache.glUniformBuffer = gpuBuffer.glBuffer;
                      }
                      if (systemInfo.os === OS.IOS && gpuBuffer.memUsage & MemoryUsageBit.HOST && offset === 0 && size === buff.byteLength) {
                        gl.bufferData(gpuBuffer.glTarget, buff, gl.DYNAMIC_DRAW);
                      } else if (size === buff.byteLength) {
                        gl.bufferSubData(gpuBuffer.glTarget, offset, buff);
                      } else {
                        gl.bufferSubData(gpuBuffer.glTarget, offset, new Float32Array(buff, 0, size / 4));
                      }
                      break;
                    }
                  default:
                    {
                      errorID(16316);
                    }
                }
              }
            }
            function WebGL2CmdFuncCreateTexture(device, gpuTexture) {
              const {
                gl
              } = device;
              const cache = device.getStateCache();
              const capabilities = device.capabilities;
              gpuTexture.glInternalFmt = GFXFormatToWebGLInternalFormat(gpuTexture.format);
              gpuTexture.glFormat = GFXFormatToWebGLFormat(gpuTexture.format);
              gpuTexture.glType = GFXFormatToWebGLType(gpuTexture.format);
              let w = gpuTexture.width;
              let h = gpuTexture.height;
              const d = gpuTexture.depth;
              const l = gpuTexture.arrayLayer;
              switch (gpuTexture.type) {
                case TextureType.TEX2D:
                  {
                    gpuTexture.glTarget = WebGLConstants.TEXTURE_2D;
                    const maxSize = max(w, h);
                    if (maxSize > capabilities.maxTextureSize) {
                      errorID(9100, maxSize, capabilities.maxTextureSize);
                    }
                    if (gpuTexture.samples === SampleCount.X1) {
                      gpuTexture.glTexture = gl.createTexture();
                      if (gpuTexture.size > 0) {
                        const glTexUnit = cache.glTexUnits[cache.texUnit];
                        if (glTexUnit.glTexture !== gpuTexture.glTexture) {
                          gl.bindTexture(WebGLConstants.TEXTURE_2D, gpuTexture.glTexture);
                          glTexUnit.glTexture = gpuTexture.glTexture;
                        }
                        if (FormatInfos[gpuTexture.format].isCompressed) {
                          for (let i = 0; i < gpuTexture.mipLevel; ++i) {
                            const imgSize = FormatSize(gpuTexture.format, w, h, 1);
                            const view = new Uint8Array(imgSize);
                            gl.compressedTexImage2D(WebGLConstants.TEXTURE_2D, i, gpuTexture.glInternalFmt, w, h, 0, view);
                            w = max(1, w >> 1);
                            h = max(1, h >> 1);
                          }
                        } else if (gpuTexture.flags & TextureFlagBit.MUTABLE_STORAGE) {
                          gl.texImage2D(WebGLConstants.TEXTURE_2D, 0, gpuTexture.glInternalFmt, w, h, 0, gpuTexture.glFormat, gpuTexture.glType, null);
                        } else {
                          gl.texStorage2D(WebGLConstants.TEXTURE_2D, gpuTexture.mipLevel, gpuTexture.glInternalFmt, w, h);
                        }
                      }
                    } else {
                      gpuTexture.glRenderbuffer = gl.createRenderbuffer();
                      if (gpuTexture.size > 0) {
                        if (cache.glRenderbuffer !== gpuTexture.glRenderbuffer) {
                          gl.bindRenderbuffer(WebGLConstants.RENDERBUFFER, gpuTexture.glRenderbuffer);
                          cache.glRenderbuffer = gpuTexture.glRenderbuffer;
                        }
                        gl.renderbufferStorageMultisample(WebGLConstants.RENDERBUFFER, gpuTexture.samples, gpuTexture.glInternalFmt, gpuTexture.width, gpuTexture.height);
                      }
                    }
                    break;
                  }
                case TextureType.TEX2D_ARRAY:
                  {
                    gpuTexture.glTarget = WebGLConstants.TEXTURE_2D_ARRAY;
                    const maxSize = max(w, h);
                    if (maxSize > capabilities.maxTextureSize) {
                      errorID(9100, maxSize, capabilities.maxTextureSize);
                    }
                    if (l > capabilities.maxArrayTextureLayers) {
                      errorID(9100, l, capabilities.maxArrayTextureLayers);
                    }
                    gpuTexture.glTexture = gl.createTexture();
                    if (gpuTexture.size > 0) {
                      const glTexUnit = cache.glTexUnits[cache.texUnit];
                      if (glTexUnit.glTexture !== gpuTexture.glTexture) {
                        gl.bindTexture(WebGLConstants.TEXTURE_2D_ARRAY, gpuTexture.glTexture);
                        glTexUnit.glTexture = gpuTexture.glTexture;
                      }
                      if (FormatInfos[gpuTexture.format].isCompressed) {
                        for (let i = 0; i < gpuTexture.mipLevel; ++i) {
                          const imgSize = FormatSize(gpuTexture.format, w, h, l);
                          const view = new Uint8Array(imgSize);
                          gl.compressedTexImage3D(WebGLConstants.TEXTURE_2D_ARRAY, i, gpuTexture.glInternalFmt, w, h, l, 0, view);
                          w = max(1, w >> 1);
                          h = max(1, h >> 1);
                        }
                      } else {
                        gl.texStorage3D(WebGLConstants.TEXTURE_2D_ARRAY, gpuTexture.mipLevel, gpuTexture.glInternalFmt, w, h, l);
                      }
                    }
                    break;
                  }
                case TextureType.TEX3D:
                  {
                    gpuTexture.glTarget = WebGLConstants.TEXTURE_3D;
                    const maxSize = max(max(w, h), d);
                    if (maxSize > capabilities.max3DTextureSize) {
                      errorID(9100, maxSize, capabilities.max3DTextureSize);
                    }
                    gpuTexture.glTexture = gl.createTexture();
                    if (gpuTexture.size > 0) {
                      const glTexUnit = cache.glTexUnits[cache.texUnit];
                      if (glTexUnit.glTexture !== gpuTexture.glTexture) {
                        gl.bindTexture(WebGLConstants.TEXTURE_3D, gpuTexture.glTexture);
                        glTexUnit.glTexture = gpuTexture.glTexture;
                      }
                      if (FormatInfos[gpuTexture.format].isCompressed) {
                        for (let i = 0; i < gpuTexture.mipLevel; ++i) {
                          const imgSize = FormatSize(gpuTexture.format, w, h, d);
                          const view = new Uint8Array(imgSize);
                          gl.compressedTexImage3D(WebGLConstants.TEXTURE_3D, i, gpuTexture.glInternalFmt, w, h, d, 0, view);
                          w = max(1, w >> 1);
                          h = max(1, h >> 1);
                        }
                      } else {
                        gl.texStorage3D(WebGLConstants.TEXTURE_3D, gpuTexture.mipLevel, gpuTexture.glInternalFmt, w, h, d);
                      }
                    }
                    break;
                  }
                case TextureType.CUBE:
                  {
                    gpuTexture.glTarget = WebGLConstants.TEXTURE_CUBE_MAP;
                    const maxSize = max(w, h);
                    if (maxSize > capabilities.maxCubeMapTextureSize) {
                      errorID(9100, maxSize, capabilities.maxTextureSize);
                    }
                    gpuTexture.glTexture = gl.createTexture();
                    if (gpuTexture.size > 0) {
                      const glTexUnit = cache.glTexUnits[cache.texUnit];
                      if (glTexUnit.glTexture !== gpuTexture.glTexture) {
                        gl.bindTexture(WebGLConstants.TEXTURE_CUBE_MAP, gpuTexture.glTexture);
                        glTexUnit.glTexture = gpuTexture.glTexture;
                      }
                      if (FormatInfos[gpuTexture.format].isCompressed) {
                        for (let i = 0; i < gpuTexture.mipLevel; ++i) {
                          const imgSize = FormatSize(gpuTexture.format, w, h, 1);
                          const view = new Uint8Array(imgSize);
                          for (let f = 0; f < 6; ++f) {
                            gl.compressedTexImage2D(WebGLConstants.TEXTURE_CUBE_MAP_POSITIVE_X + f, i, gpuTexture.glInternalFmt, w, h, 0, view);
                          }
                          w = max(1, w >> 1);
                          h = max(1, h >> 1);
                        }
                      } else {
                        gl.texStorage2D(WebGLConstants.TEXTURE_CUBE_MAP, gpuTexture.mipLevel, gpuTexture.glInternalFmt, w, h);
                      }
                    }
                    break;
                  }
                default:
                  {
                    errorID(16317);
                    gpuTexture.type = TextureType.TEX2D;
                    gpuTexture.glTarget = WebGLConstants.TEXTURE_2D;
                  }
              }
            }
            function WebGL2CmdFuncDestroyTexture(device, gpuTexture) {
              const {
                gl
              } = device;
              const cache = device.getStateCache();
              if (gpuTexture.glTexture) {
                const glTexUnits = cache.glTexUnits;
                let texUnit = cache.texUnit;
                gl.deleteTexture(gpuTexture.glTexture);
                for (let i = 0; i < glTexUnits.length; ++i) {
                  if (glTexUnits[i].glTexture === gpuTexture.glTexture) {
                    gl.activeTexture(WebGLConstants.TEXTURE0 + i);
                    texUnit = i;
                    gl.bindTexture(gpuTexture.glTarget, null);
                    glTexUnits[i].glTexture = null;
                  }
                }
                cache.texUnit = texUnit;
                gpuTexture.glTexture = null;
              }
              if (gpuTexture.glRenderbuffer) {
                const glRenderbuffer = cache.glRenderbuffer;
                gl.deleteRenderbuffer(gpuTexture.glRenderbuffer);
                if (glRenderbuffer === gpuTexture.glRenderbuffer) {
                  gl.bindRenderbuffer(WebGLConstants.RENDERBUFFER, null);
                  cache.glRenderbuffer = null;
                }
                gpuTexture.glRenderbuffer = null;
              }
            }
            function WebGL2CmdFuncResizeTexture(device, gpuTexture) {
              if (!gpuTexture.size) return;
              const {
                gl
              } = device;
              const cache = device.getStateCache();
              const capabilities = device.capabilities;
              let w = gpuTexture.width;
              let h = gpuTexture.height;
              const d = gpuTexture.depth;
              const l = gpuTexture.arrayLayer;
              switch (gpuTexture.type) {
                case TextureType.TEX2D:
                  {
                    gpuTexture.glTarget = WebGLConstants.TEXTURE_2D;
                    const maxSize = max(w, h);
                    if (maxSize > capabilities.maxTextureSize) {
                      errorID(9100, maxSize, capabilities.maxTextureSize);
                    }
                    if (gpuTexture.samples === SampleCount.X1) {
                      const glTexUnit = cache.glTexUnits[cache.texUnit];
                      if (glTexUnit.glTexture !== gpuTexture.glTexture) {
                        gl.bindTexture(WebGLConstants.TEXTURE_2D, gpuTexture.glTexture);
                        glTexUnit.glTexture = gpuTexture.glTexture;
                      }
                      if (FormatInfos[gpuTexture.format].isCompressed) {
                        for (let i = 0; i < gpuTexture.mipLevel; ++i) {
                          const imgSize = FormatSize(gpuTexture.format, w, h, 1);
                          const view = new Uint8Array(imgSize);
                          gl.compressedTexImage2D(WebGLConstants.TEXTURE_2D, i, gpuTexture.glInternalFmt, w, h, 0, view);
                          w = max(1, w >> 1);
                          h = max(1, h >> 1);
                        }
                      } else {
                        WebGL2CmdFuncDestroyTexture(device, gpuTexture);
                        WebGL2CmdFuncCreateTexture(device, gpuTexture);
                      }
                    } else if (gpuTexture.glRenderbuffer) {
                      if (cache.glRenderbuffer !== gpuTexture.glRenderbuffer) {
                        gl.bindRenderbuffer(WebGLConstants.RENDERBUFFER, gpuTexture.glRenderbuffer);
                        cache.glRenderbuffer = gpuTexture.glRenderbuffer;
                      }
                      gl.renderbufferStorageMultisample(WebGLConstants.RENDERBUFFER, gpuTexture.samples, gpuTexture.glInternalFmt, gpuTexture.width, gpuTexture.height);
                    }
                    break;
                  }
                case TextureType.TEX2D_ARRAY:
                  {
                    gpuTexture.glTarget = WebGLConstants.TEXTURE_2D_ARRAY;
                    const maxSize = max(w, h);
                    if (maxSize > capabilities.maxTextureSize) {
                      errorID(9100, maxSize, capabilities.maxTextureSize);
                    }
                    if (l > capabilities.maxArrayTextureLayers) {
                      errorID(9100, l, capabilities.maxArrayTextureLayers);
                    }
                    gpuTexture.glTexture = gl.createTexture();
                    if (gpuTexture.size > 0) {
                      const glTexUnit = cache.glTexUnits[cache.texUnit];
                      if (glTexUnit.glTexture !== gpuTexture.glTexture) {
                        gl.bindTexture(WebGLConstants.TEXTURE_2D_ARRAY, gpuTexture.glTexture);
                        glTexUnit.glTexture = gpuTexture.glTexture;
                      }
                      if (FormatInfos[gpuTexture.format].isCompressed) {
                        for (let i = 0; i < gpuTexture.mipLevel; ++i) {
                          const imgSize = FormatSize(gpuTexture.format, w, h, l);
                          const view = new Uint8Array(imgSize);
                          gl.compressedTexImage3D(WebGLConstants.TEXTURE_2D_ARRAY, i, gpuTexture.glInternalFmt, w, h, l, 0, view);
                          w = max(1, w >> 1);
                          h = max(1, h >> 1);
                        }
                      } else {
                        gl.texStorage3D(WebGLConstants.TEXTURE_2D_ARRAY, gpuTexture.mipLevel, gpuTexture.glInternalFmt, w, h, l);
                      }
                    }
                    break;
                  }
                case TextureType.TEX3D:
                  {
                    gpuTexture.glTarget = WebGLConstants.TEXTURE_3D;
                    const maxSize = max(max(w, h), d);
                    if (maxSize > capabilities.max3DTextureSize) {
                      errorID(9100, maxSize, capabilities.max3DTextureSize);
                    }
                    gpuTexture.glTexture = gl.createTexture();
                    if (gpuTexture.size > 0) {
                      const glTexUnit = cache.glTexUnits[cache.texUnit];
                      if (glTexUnit.glTexture !== gpuTexture.glTexture) {
                        gl.bindTexture(WebGLConstants.TEXTURE_3D, gpuTexture.glTexture);
                        glTexUnit.glTexture = gpuTexture.glTexture;
                      }
                      if (FormatInfos[gpuTexture.format].isCompressed) {
                        for (let i = 0; i < gpuTexture.mipLevel; ++i) {
                          const imgSize = FormatSize(gpuTexture.format, w, h, d);
                          const view = new Uint8Array(imgSize);
                          gl.compressedTexImage3D(WebGLConstants.TEXTURE_3D, i, gpuTexture.glInternalFmt, w, h, d, 0, view);
                          w = max(1, w >> 1);
                          h = max(1, h >> 1);
                        }
                      } else {
                        gl.texStorage3D(WebGLConstants.TEXTURE_3D, gpuTexture.mipLevel, gpuTexture.glInternalFmt, w, h, d);
                      }
                    }
                    break;
                  }
                case TextureType.CUBE:
                  {
                    gpuTexture.type = TextureType.CUBE;
                    gpuTexture.glTarget = WebGLConstants.TEXTURE_CUBE_MAP;
                    const maxSize = max(w, h);
                    if (maxSize > capabilities.maxCubeMapTextureSize) {
                      errorID(9100, maxSize, capabilities.maxTextureSize);
                    }
                    const glTexUnit = cache.glTexUnits[cache.texUnit];
                    if (glTexUnit.glTexture !== gpuTexture.glTexture) {
                      gl.bindTexture(WebGLConstants.TEXTURE_CUBE_MAP, gpuTexture.glTexture);
                      glTexUnit.glTexture = gpuTexture.glTexture;
                    }
                    if (FormatInfos[gpuTexture.format].isCompressed) {
                      for (let f = 0; f < 6; ++f) {
                        w = gpuTexture.width;
                        h = gpuTexture.height;
                        for (let i = 0; i < gpuTexture.mipLevel; ++i) {
                          const imgSize = FormatSize(gpuTexture.format, w, h, 1);
                          const view = new Uint8Array(imgSize);
                          gl.compressedTexImage2D(WebGLConstants.TEXTURE_CUBE_MAP_POSITIVE_X + f, i, gpuTexture.glInternalFmt, w, h, 0, view);
                          w = max(1, w >> 1);
                          h = max(1, h >> 1);
                        }
                      }
                    } else {
                      WebGL2CmdFuncDestroyTexture(device, gpuTexture);
                      WebGL2CmdFuncCreateTexture(device, gpuTexture);
                    }
                    break;
                  }
                default:
                  {
                    errorID(16317);
                    gpuTexture.type = TextureType.TEX2D;
                    gpuTexture.glTarget = WebGLConstants.TEXTURE_2D;
                  }
              }
            }
            function WebGL2CmdFuncPrepareSamplerInfo(device, gpuSampler) {
              if (gpuSampler.minFilter === Filter.LINEAR || gpuSampler.minFilter === Filter.ANISOTROPIC) {
                if (gpuSampler.mipFilter === Filter.LINEAR || gpuSampler.mipFilter === Filter.ANISOTROPIC) {
                  gpuSampler.glMinFilter = WebGLConstants.LINEAR_MIPMAP_LINEAR;
                } else if (gpuSampler.mipFilter === Filter.POINT) {
                  gpuSampler.glMinFilter = WebGLConstants.LINEAR_MIPMAP_NEAREST;
                } else {
                  gpuSampler.glMinFilter = WebGLConstants.LINEAR;
                }
              } else if (gpuSampler.mipFilter === Filter.LINEAR || gpuSampler.mipFilter === Filter.ANISOTROPIC) {
                gpuSampler.glMinFilter = WebGLConstants.NEAREST_MIPMAP_LINEAR;
              } else if (gpuSampler.mipFilter === Filter.POINT) {
                gpuSampler.glMinFilter = WebGLConstants.NEAREST_MIPMAP_NEAREST;
              } else {
                gpuSampler.glMinFilter = WebGLConstants.NEAREST;
              }
              if (gpuSampler.magFilter === Filter.LINEAR || gpuSampler.magFilter === Filter.ANISOTROPIC) {
                gpuSampler.glMagFilter = WebGLConstants.LINEAR;
              } else {
                gpuSampler.glMagFilter = WebGLConstants.NEAREST;
              }
              gpuSampler.glWrapS = WebGLWraps[gpuSampler.addressU];
              gpuSampler.glWrapT = WebGLWraps[gpuSampler.addressV];
              gpuSampler.glWrapR = WebGLWraps[gpuSampler.addressW];
            }
            function WebGL2CmdFuncDestroySampler(device, gpuSampler) {
              const {
                gl
              } = device;
              const it = gpuSampler.glSamplers.values();
              const res = it.next();
              while (!res.done) {
                gl.deleteSampler(res.value);
                const glSamplerUnits = device.getStateCache().glSamplerUnits;
                for (let i = 0; i < glSamplerUnits.length; ++i) {
                  if (glSamplerUnits[i] === res.value) {
                    gl.bindSampler(i, null);
                    glSamplerUnits[i] = null;
                  }
                }
              }
              gpuSampler.glSamplers.clear();
            }
            function WebGL2CmdFuncCreateFramebuffer(device, gpuFramebuffer) {
              const cache = device.getStateCache();
              for (let i = 0; i < gpuFramebuffer.gpuColorViews.length; ++i) {
                const tex = gpuFramebuffer.gpuColorViews[i].gpuTexture;
                if (tex.isSwapchainTexture) {
                  gpuFramebuffer.isOffscreen = false;
                  return;
                }
              }
              const {
                gl
              } = device;
              const attachments = [];
              const glFramebuffer = gl.createFramebuffer();
              if (glFramebuffer) {
                gpuFramebuffer.glFramebuffer = glFramebuffer;
                if (cache.glFramebuffer !== gpuFramebuffer.glFramebuffer) {
                  gl.bindFramebuffer(WebGLConstants.FRAMEBUFFER, gpuFramebuffer.glFramebuffer);
                }
                for (let i = 0; i < gpuFramebuffer.gpuColorViews.length; ++i) {
                  const colorTextureView = gpuFramebuffer.gpuColorViews[i];
                  const colorTexture = colorTextureView.gpuTexture;
                  if (colorTexture) {
                    if (colorTexture.glTexture) {
                      gl.framebufferTexture2D(WebGLConstants.FRAMEBUFFER, WebGLConstants.COLOR_ATTACHMENT0 + i, colorTexture.glTarget, colorTexture.glTexture, colorTextureView.baseLevel);
                    } else {
                      gl.framebufferRenderbuffer(WebGLConstants.FRAMEBUFFER, WebGLConstants.COLOR_ATTACHMENT0 + i, WebGLConstants.RENDERBUFFER, colorTexture.glRenderbuffer);
                    }
                    attachments.push(WebGLConstants.COLOR_ATTACHMENT0 + i);
                    gpuFramebuffer.width = min(gpuFramebuffer.width, colorTexture.width >> colorTextureView.baseLevel);
                    gpuFramebuffer.height = min(gpuFramebuffer.height, colorTexture.height >> colorTextureView.baseLevel);
                  }
                }
                const dstView = gpuFramebuffer.gpuDepthStencilView;
                if (dstView) {
                  const dst = dstView.gpuTexture;
                  const glAttachment = FormatInfos[dst.format].hasStencil ? WebGLConstants.DEPTH_STENCIL_ATTACHMENT : WebGLConstants.DEPTH_ATTACHMENT;
                  if (dst.glTexture) {
                    gl.framebufferTexture2D(WebGLConstants.FRAMEBUFFER, glAttachment, dst.glTarget, dst.glTexture, gpuFramebuffer.gpuDepthStencilView.baseLevel);
                  } else {
                    gl.framebufferRenderbuffer(WebGLConstants.FRAMEBUFFER, glAttachment, WebGLConstants.RENDERBUFFER, dst.glRenderbuffer);
                  }
                  gpuFramebuffer.width = min(gpuFramebuffer.width, dst.width >> dstView.baseLevel);
                  gpuFramebuffer.height = min(gpuFramebuffer.height, dst.height >> dstView.baseLevel);
                }
                gl.drawBuffers(attachments);
                const status = gl.checkFramebufferStatus(WebGLConstants.FRAMEBUFFER);
                if (status !== WebGLConstants.FRAMEBUFFER_COMPLETE) {
                  switch (status) {
                    case WebGLConstants.FRAMEBUFFER_INCOMPLETE_ATTACHMENT:
                      {
                        errorID(16318);
                        break;
                      }
                    case WebGLConstants.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT:
                      {
                        errorID(16319);
                        break;
                      }
                    case WebGLConstants.FRAMEBUFFER_INCOMPLETE_DIMENSIONS:
                      {
                        errorID(16320);
                        break;
                      }
                    case WebGLConstants.FRAMEBUFFER_UNSUPPORTED:
                      {
                        errorID(16321);
                        break;
                      }
                  }
                }
                if (cache.glFramebuffer !== gpuFramebuffer.glFramebuffer) {
                  gl.bindFramebuffer(WebGLConstants.FRAMEBUFFER, cache.glFramebuffer);
                }
              }
            }
            function WebGL2CmdFuncDestroyFramebuffer(device, gpuFramebuffer) {
              const {
                gl
              } = device;
              const cache = device.getStateCache();
              if (gpuFramebuffer.glFramebuffer) {
                gl.deleteFramebuffer(gpuFramebuffer.glFramebuffer);
                if (cache.glFramebuffer === gpuFramebuffer.glFramebuffer) {
                  gl.bindFramebuffer(WebGLConstants.FRAMEBUFFER, null);
                  cache.glFramebuffer = null;
                }
                gpuFramebuffer.glFramebuffer = null;
              }
            }
            function WebGL2CmdFuncCreateShader(device, gpuShader) {
              const {
                gl
              } = device;
              const cache = device.getStateCache();
              const capabilities = device.capabilities;
              for (let k = 0; k < gpuShader.gpuStages.length; k++) {
                const gpuStage = gpuShader.gpuStages[k];
                let glShaderType = 0;
                let shaderTypeStr = '';
                let lineNumber = 1;
                switch (gpuStage.type) {
                  case ShaderStageFlagBit.VERTEX:
                    {
                      shaderTypeStr = 'VertexShader';
                      glShaderType = WebGLConstants.VERTEX_SHADER;
                      break;
                    }
                  case ShaderStageFlagBit.FRAGMENT:
                    {
                      shaderTypeStr = 'FragmentShader';
                      glShaderType = WebGLConstants.FRAGMENT_SHADER;
                      break;
                    }
                  default:
                    {
                      errorID(16322);
                      return;
                    }
                }
                const glShader = gl.createShader(glShaderType);
                if (glShader) {
                  gpuStage.glShader = glShader;
                  gl.shaderSource(gpuStage.glShader, `#version 300 es\n${gpuStage.source}`);
                  gl.compileShader(gpuStage.glShader);
                  if (!gl.getShaderParameter(gpuStage.glShader, WebGLConstants.COMPILE_STATUS)) {
                    errorID(16323, shaderTypeStr, gpuShader.name);
                    errorID(16324, gpuStage.source.replace(/^|\n/g, () => `\n${lineNumber++} `));
                    error(gl.getShaderInfoLog(gpuStage.glShader));
                    for (let l = 0; l < gpuShader.gpuStages.length; l++) {
                      const stage = gpuShader.gpuStages[k];
                      if (stage.glShader) {
                        gl.deleteShader(stage.glShader);
                        stage.glShader = null;
                      }
                    }
                    return;
                  }
                }
              }
              const glProgram = gl.createProgram();
              if (!glProgram) {
                return;
              }
              gpuShader.glProgram = glProgram;
              const enableEffectImport = !!(cclegacy.rendering && cclegacy.rendering.enableEffectImport);
              for (let k = 0; k < gpuShader.gpuStages.length; k++) {
                const gpuStage = gpuShader.gpuStages[k];
                gl.attachShader(gpuShader.glProgram, gpuStage.glShader);
              }
              gl.linkProgram(gpuShader.glProgram);
              for (let k = 0; k < gpuShader.gpuStages.length; k++) {
                const gpuStage = gpuShader.gpuStages[k];
                if (gpuStage.glShader) {
                  gl.detachShader(gpuShader.glProgram, gpuStage.glShader);
                  gl.deleteShader(gpuStage.glShader);
                  gpuStage.glShader = null;
                }
              }
              if (gl.getProgramParameter(gpuShader.glProgram, WebGLConstants.LINK_STATUS)) {
                debugID(16325, gpuShader.name);
              } else {
                errorID(16326, gpuShader.name);
                error(gl.getProgramInfoLog(gpuShader.glProgram));
                return;
              }
              const activeAttribCount = gl.getProgramParameter(gpuShader.glProgram, WebGLConstants.ACTIVE_ATTRIBUTES);
              gpuShader.glInputs = new Array(activeAttribCount);
              for (let i = 0; i < activeAttribCount; ++i) {
                const attribInfo = gl.getActiveAttrib(gpuShader.glProgram, i);
                if (attribInfo) {
                  let varName;
                  const nameOffset = attribInfo.name.indexOf('[');
                  if (nameOffset !== -1) {
                    varName = attribInfo.name.substring(0, nameOffset);
                  } else {
                    varName = attribInfo.name;
                  }
                  const glLoc = gl.getAttribLocation(gpuShader.glProgram, varName);
                  const type = WebGLTypeToGFXType(attribInfo.type);
                  const stride = WebGLGetTypeSize(attribInfo.type);
                  gpuShader.glInputs[i] = {
                    name: varName,
                    type,
                    stride,
                    count: attribInfo.size,
                    size: stride * attribInfo.size,
                    glType: attribInfo.type,
                    glLoc
                  };
                }
              }
              const activeBlockCount = gl.getProgramParameter(gpuShader.glProgram, WebGLConstants.ACTIVE_UNIFORM_BLOCKS);
              let blockName;
              let blockIdx;
              let blockSize;
              let block;
              if (activeBlockCount) {
                gpuShader.glBlocks = new Array(activeBlockCount);
                for (let b = 0; b < activeBlockCount; ++b) {
                  blockName = gl.getActiveUniformBlockName(gpuShader.glProgram, b);
                  const nameOffset = blockName.indexOf('[');
                  if (nameOffset !== -1) {
                    blockName = blockName.substring(0, nameOffset);
                  }
                  block = null;
                  for (let k = 0; k < gpuShader.blocks.length; k++) {
                    if (gpuShader.blocks[k].name === blockName) {
                      block = gpuShader.blocks[k];
                      break;
                    }
                  }
                  if (!block) {
                    errorID(16404, blockName);
                  } else {
                    blockIdx = b;
                    blockSize = gl.getActiveUniformBlockParameter(gpuShader.glProgram, blockIdx, WebGLConstants.UNIFORM_BLOCK_DATA_SIZE);
                    const glBinding = enableEffectImport ? block.flattened : block.binding + (device.bindingMappings.blockOffsets[block.set] || 0);
                    gl.uniformBlockBinding(gpuShader.glProgram, blockIdx, glBinding);
                    gpuShader.glBlocks[b] = {
                      set: block.set,
                      binding: block.binding,
                      idx: blockIdx,
                      name: blockName,
                      size: blockSize,
                      glBinding
                    };
                  }
                }
              }
              for (let i = 0; i < gpuShader.subpassInputs.length; ++i) {
                const subpassInput = gpuShader.subpassInputs[i];
                gpuShader.samplerTextures.push(new UniformSamplerTexture(subpassInput.set, subpassInput.binding, subpassInput.name, Type.SAMPLER2D, subpassInput.count));
              }
              if (gpuShader.samplerTextures.length > 0) {
                gpuShader.glSamplerTextures = new Array(gpuShader.samplerTextures.length);
                for (let i = 0; i < gpuShader.samplerTextures.length; ++i) {
                  const sampler = gpuShader.samplerTextures[i];
                  gpuShader.glSamplerTextures[i] = {
                    set: sampler.set,
                    binding: sampler.binding,
                    name: sampler.name,
                    type: sampler.type,
                    count: sampler.count,
                    units: [],
                    glUnits: null,
                    glType: GFXTypeToWebGLType(sampler.type),
                    glLoc: null
                  };
                }
              }
              const glActiveSamplers = [];
              const glActiveSamplerLocations = [];
              const texUnitCacheMap = cache.texUnitCacheMap;
              if (!enableEffectImport) {
                let flexibleSetBaseOffset = 0;
                for (let i = 0; i < gpuShader.blocks.length; ++i) {
                  if (gpuShader.blocks[i].set === device.bindingMappings.flexibleSet) {
                    flexibleSetBaseOffset++;
                  }
                }
                let arrayOffset = 0;
                for (let i = 0; i < gpuShader.samplerTextures.length; ++i) {
                  const sampler = gpuShader.samplerTextures[i];
                  const glLoc = gl.getUniformLocation(gpuShader.glProgram, sampler.name);
                  if (glLoc && glLoc.id !== -1) {
                    glActiveSamplers.push(gpuShader.glSamplerTextures[i]);
                    glActiveSamplerLocations.push(glLoc);
                  }
                  if (texUnitCacheMap[sampler.name] === undefined) {
                    let binding = sampler.binding + device.bindingMappings.samplerTextureOffsets[sampler.set] + arrayOffset;
                    if (sampler.set === device.bindingMappings.flexibleSet) {
                      binding -= flexibleSetBaseOffset;
                    }
                    texUnitCacheMap[sampler.name] = binding % capabilities.maxTextureUnits;
                    arrayOffset += sampler.count - 1;
                  }
                }
              } else {
                for (let i = 0; i < gpuShader.samplerTextures.length; ++i) {
                  const sampler = gpuShader.samplerTextures[i];
                  const glLoc = gl.getUniformLocation(gpuShader.glProgram, sampler.name);
                  if (glLoc && glLoc.id !== -1) {
                    glActiveSamplers.push(gpuShader.glSamplerTextures[i]);
                    glActiveSamplerLocations.push(glLoc);
                  }
                  if (texUnitCacheMap[sampler.name] === undefined) {
                    texUnitCacheMap[sampler.name] = sampler.flattened % capabilities.maxTextureUnits;
                  }
                }
              }
              if (glActiveSamplers.length) {
                const usedTexUnits = [];
                for (let i = 0; i < glActiveSamplers.length; ++i) {
                  const glSampler = glActiveSamplers[i];
                  let cachedUnit = texUnitCacheMap[glSampler.name];
                  if (cachedUnit !== undefined) {
                    glSampler.glLoc = glActiveSamplerLocations[i];
                    for (let t = 0; t < glSampler.count; ++t) {
                      while (usedTexUnits[cachedUnit]) {
                        cachedUnit = (cachedUnit + 1) % capabilities.maxTextureUnits;
                      }
                      glSampler.units.push(cachedUnit);
                      usedTexUnits[cachedUnit] = true;
                    }
                  }
                }
                let unitIdx = 0;
                for (let i = 0; i < glActiveSamplers.length; ++i) {
                  const glSampler = glActiveSamplers[i];
                  if (!glSampler.glLoc) {
                    glSampler.glLoc = glActiveSamplerLocations[i];
                    while (usedTexUnits[unitIdx]) {
                      unitIdx++;
                    }
                    for (let t = 0; t < glSampler.count; ++t) {
                      while (usedTexUnits[unitIdx]) {
                        unitIdx = (unitIdx + 1) % capabilities.maxTextureUnits;
                      }
                      if (texUnitCacheMap[glSampler.name] === undefined) {
                        texUnitCacheMap[glSampler.name] = unitIdx;
                      }
                      glSampler.units.push(unitIdx);
                      usedTexUnits[unitIdx] = true;
                    }
                  }
                }
                if (cache.glProgram !== gpuShader.glProgram) {
                  gl.useProgram(gpuShader.glProgram);
                }
                for (let k = 0; k < glActiveSamplers.length; k++) {
                  const glSampler = glActiveSamplers[k];
                  glSampler.glUnits = new Int32Array(glSampler.units);
                  gl.uniform1iv(glSampler.glLoc, glSampler.glUnits);
                }
                if (cache.glProgram !== gpuShader.glProgram) {
                  gl.useProgram(cache.glProgram);
                }
              }
              gpuShader.glSamplerTextures = glActiveSamplers;
            }
            function WebGL2CmdFuncDestroyShader(device, gpuShader) {
              const {
                gl
              } = device;
              const cache = device.getStateCache();
              if (gpuShader.glProgram) {
                gl.deleteProgram(gpuShader.glProgram);
                if (cache.glProgram === gpuShader.glProgram) {
                  gl.useProgram(null);
                  cache.glProgram = null;
                }
                gpuShader.glProgram = null;
              }
            }
            function WebGL2CmdFuncCreateInputAssember(device, gpuInputAssembler) {
              gpuInputAssembler.glAttribs = new Array(gpuInputAssembler.attributes.length);
              const offsets = [0, 0, 0, 0, 0, 0, 0, 0];
              for (let i = 0; i < gpuInputAssembler.attributes.length; ++i) {
                const attrib = gpuInputAssembler.attributes[i];
                const stream = attrib.stream !== undefined ? attrib.stream : 0;
                const gpuBuffer = gpuInputAssembler.gpuVertexBuffers[stream];
                const glType = GFXFormatToWebGLType(attrib.format);
                const {
                  size
                } = FormatInfos[attrib.format];
                gpuInputAssembler.glAttribs[i] = {
                  name: attrib.name,
                  glBuffer: gpuBuffer.glBuffer,
                  glType,
                  size,
                  count: FormatInfos[attrib.format].count,
                  stride: gpuBuffer.stride,
                  componentCount: WebGLGetComponentCount(glType),
                  isNormalized: attrib.isNormalized !== undefined ? attrib.isNormalized : false,
                  isInstanced: attrib.isInstanced !== undefined ? attrib.isInstanced : false,
                  offset: offsets[stream]
                };
                offsets[stream] += size;
              }
            }
            function WebGL2CmdFuncDestroyInputAssembler(device, gpuInputAssembler) {
              const {
                gl
              } = device;
              const cache = device.getStateCache();
              const it = gpuInputAssembler.glVAOs.values();
              let res = it.next();
              let glVAO = cache.glVAO;
              while (!res.done) {
                gl.deleteVertexArray(res.value);
                if (glVAO === res.value) {
                  gl.bindVertexArray(null);
                  glVAO = null;
                }
                res = it.next();
              }
              cache.glVAO = glVAO;
              gpuInputAssembler.glVAOs.clear();
            }
            const gfxStateCache = {
              gpuPipelineState: null,
              gpuInputAssembler: null,
              glPrimitive: 0,
              invalidateAttachments: []
            };
            function WebGL2CmdFuncBeginRenderPass(device, gpuRenderPass, gpuFramebuffer, renderArea, clearColors, clearDepth, clearStencil) {
              const {
                gl
              } = device;
              const cache = device.getStateCache();
              let clears = 0;
              if (gpuFramebuffer && gpuRenderPass) {
                if (cache.glFramebuffer !== gpuFramebuffer.glFramebuffer) {
                  gl.bindFramebuffer(WebGLConstants.FRAMEBUFFER, gpuFramebuffer.glFramebuffer);
                  cache.glFramebuffer = gpuFramebuffer.glFramebuffer;
                }
                if (cache.viewport.left !== renderArea.x || cache.viewport.top !== renderArea.y || cache.viewport.width !== renderArea.width || cache.viewport.height !== renderArea.height) {
                  gl.viewport(renderArea.x, renderArea.y, renderArea.width, renderArea.height);
                  cache.viewport.left = renderArea.x;
                  cache.viewport.top = renderArea.y;
                  cache.viewport.width = renderArea.width;
                  cache.viewport.height = renderArea.height;
                }
                if (cache.scissorRect.x !== renderArea.x || cache.scissorRect.y !== renderArea.y || cache.scissorRect.width !== renderArea.width || cache.scissorRect.height !== renderArea.height) {
                  gl.scissor(renderArea.x, renderArea.y, renderArea.width, renderArea.height);
                  cache.scissorRect.x = renderArea.x;
                  cache.scissorRect.y = renderArea.y;
                  cache.scissorRect.width = renderArea.width;
                  cache.scissorRect.height = renderArea.height;
                }
                gfxStateCache.invalidateAttachments.length = 0;
                for (let j = 0; j < clearColors.length; ++j) {
                  const colorAttachment = gpuRenderPass.colorAttachments[j];
                  if (colorAttachment.format !== Format.UNKNOWN) {
                    switch (colorAttachment.loadOp) {
                      case LoadOp.LOAD:
                        break;
                      case LoadOp.CLEAR:
                        {
                          if (cache.bs.targets[0].blendColorMask !== ColorMask.ALL) {
                            gl.colorMask(true, true, true, true);
                          }
                          if (gpuRenderPass.colorAttachments.length === 1) {
                            const clearColor = clearColors[0];
                            gl.clearColor(clearColor.x, clearColor.y, clearColor.z, clearColor.w);
                            clears |= WebGLConstants.COLOR_BUFFER_BIT;
                          } else {
                            _f32v4[0] = clearColors[j].x;
                            _f32v4[1] = clearColors[j].y;
                            _f32v4[2] = clearColors[j].z;
                            _f32v4[3] = clearColors[j].w;
                            gl.clearBufferfv(WebGLConstants.COLOR, j, _f32v4);
                          }
                          break;
                        }
                      case LoadOp.DISCARD:
                        {
                          gfxStateCache.invalidateAttachments.push(WebGLConstants.COLOR_ATTACHMENT0 + j);
                          break;
                        }
                    }
                  }
                }
                if (gpuRenderPass.depthStencilAttachment) {
                  if (gpuRenderPass.depthStencilAttachment.format !== Format.UNKNOWN) {
                    switch (gpuRenderPass.depthStencilAttachment.depthLoadOp) {
                      case LoadOp.LOAD:
                        break;
                      case LoadOp.CLEAR:
                        {
                          if (!cache.dss.depthWrite) {
                            gl.depthMask(true);
                          }
                          gl.clearDepth(clearDepth);
                          clears |= WebGLConstants.DEPTH_BUFFER_BIT;
                          break;
                        }
                      case LoadOp.DISCARD:
                        {
                          gfxStateCache.invalidateAttachments.push(WebGLConstants.DEPTH_ATTACHMENT);
                          break;
                        }
                    }
                    if (FormatInfos[gpuRenderPass.depthStencilAttachment.format].hasStencil) {
                      switch (gpuRenderPass.depthStencilAttachment.stencilLoadOp) {
                        case LoadOp.LOAD:
                          break;
                        case LoadOp.CLEAR:
                          {
                            if (!cache.dss.stencilWriteMaskFront) {
                              gl.stencilMaskSeparate(WebGLConstants.FRONT, 0xffff);
                            }
                            if (!cache.dss.stencilWriteMaskBack) {
                              gl.stencilMaskSeparate(WebGLConstants.BACK, 0xffff);
                            }
                            gl.clearStencil(clearStencil);
                            clears |= WebGLConstants.STENCIL_BUFFER_BIT;
                            break;
                          }
                        case LoadOp.DISCARD:
                          {
                            gfxStateCache.invalidateAttachments.push(WebGLConstants.STENCIL_ATTACHMENT);
                            break;
                          }
                      }
                    }
                  }
                }
                if (gpuFramebuffer.glFramebuffer && gfxStateCache.invalidateAttachments.length) {
                  gl.invalidateFramebuffer(WebGLConstants.FRAMEBUFFER, gfxStateCache.invalidateAttachments);
                }
                if (clears) {
                  gl.clear(clears);
                }
                if (clears & WebGLConstants.COLOR_BUFFER_BIT) {
                  const colorMask = cache.bs.targets[0].blendColorMask;
                  if (colorMask !== ColorMask.ALL) {
                    const r = (colorMask & ColorMask.R) !== ColorMask.NONE;
                    const g = (colorMask & ColorMask.G) !== ColorMask.NONE;
                    const b = (colorMask & ColorMask.B) !== ColorMask.NONE;
                    const a = (colorMask & ColorMask.A) !== ColorMask.NONE;
                    gl.colorMask(r, g, b, a);
                  }
                }
                if (clears & WebGLConstants.DEPTH_BUFFER_BIT && !cache.dss.depthWrite) {
                  gl.depthMask(false);
                }
                if (clears & WebGLConstants.STENCIL_BUFFER_BIT) {
                  if (!cache.dss.stencilWriteMaskFront) {
                    gl.stencilMaskSeparate(WebGLConstants.FRONT, 0);
                  }
                  if (!cache.dss.stencilWriteMaskBack) {
                    gl.stencilMaskSeparate(WebGLConstants.BACK, 0);
                  }
                }
              }
            }
            function WebGL2CmdFuncBindStates(device, gpuPipelineState, gpuInputAssembler, gpuDescriptorSets, dynamicOffsets, dynamicStates) {
              const {
                gl
              } = device;
              const capabilities = device.capabilities;
              const cache = device.getStateCache();
              const cacheRs = cache.rs;
              const cacheDss = cache.dss;
              const cacheBs = cache.bs;
              const cacheBlendColor = cacheBs.blendColor;
              const gpuShader = gpuPipelineState && gpuPipelineState.gpuShader;
              let isShaderChanged = false;
              if (gpuPipelineState && gfxStateCache.gpuPipelineState !== gpuPipelineState) {
                gfxStateCache.gpuPipelineState = gpuPipelineState;
                gfxStateCache.glPrimitive = gpuPipelineState.glPrimitive;
                if (gpuShader) {
                  const {
                    glProgram
                  } = gpuShader;
                  if (cache.glProgram !== glProgram) {
                    gl.useProgram(glProgram);
                    cache.glProgram = glProgram;
                    isShaderChanged = true;
                  }
                }
                const {
                  rs
                } = gpuPipelineState;
                if (rs) {
                  if (cacheRs.cullMode !== rs.cullMode) {
                    switch (rs.cullMode) {
                      case CullMode.NONE:
                        {
                          gl.disable(WebGLConstants.CULL_FACE);
                          break;
                        }
                      case CullMode.FRONT:
                        {
                          gl.enable(WebGLConstants.CULL_FACE);
                          gl.cullFace(WebGLConstants.FRONT);
                          break;
                        }
                      case CullMode.BACK:
                        {
                          gl.enable(WebGLConstants.CULL_FACE);
                          gl.cullFace(WebGLConstants.BACK);
                          break;
                        }
                    }
                    cacheRs.cullMode = rs.cullMode;
                  }
                  const isFrontFaceCCW = rs.isFrontFaceCCW;
                  if (cacheRs.isFrontFaceCCW !== isFrontFaceCCW) {
                    gl.frontFace(isFrontFaceCCW ? WebGLConstants.CCW : WebGLConstants.CW);
                    cacheRs.isFrontFaceCCW = isFrontFaceCCW;
                  }
                  if (cacheRs.depthBias !== rs.depthBias || cacheRs.depthBiasSlop !== rs.depthBiasSlop) {
                    gl.polygonOffset(rs.depthBias, rs.depthBiasSlop);
                    cacheRs.depthBias = rs.depthBias;
                    cacheRs.depthBiasSlop = rs.depthBiasSlop;
                  }
                  if (cacheRs.lineWidth !== rs.lineWidth) {
                    gl.lineWidth(rs.lineWidth);
                    cacheRs.lineWidth = rs.lineWidth;
                  }
                }
                const {
                  dss
                } = gpuPipelineState;
                if (dss) {
                  if (cacheDss.depthTest !== dss.depthTest) {
                    if (dss.depthTest) {
                      gl.enable(WebGLConstants.DEPTH_TEST);
                    } else {
                      gl.disable(WebGLConstants.DEPTH_TEST);
                    }
                    cacheDss.depthTest = dss.depthTest;
                  }
                  if (cacheDss.depthWrite !== dss.depthWrite) {
                    gl.depthMask(dss.depthWrite);
                    cacheDss.depthWrite = dss.depthWrite;
                  }
                  if (cacheDss.depthFunc !== dss.depthFunc) {
                    gl.depthFunc(WebGLCmpFuncs[dss.depthFunc]);
                    cacheDss.depthFunc = dss.depthFunc;
                  }
                  if (cacheDss.stencilTestFront !== dss.stencilTestFront || cacheDss.stencilTestBack !== dss.stencilTestBack) {
                    if (dss.stencilTestFront || dss.stencilTestBack) {
                      gl.enable(WebGLConstants.STENCIL_TEST);
                    } else {
                      gl.disable(WebGLConstants.STENCIL_TEST);
                    }
                    cacheDss.stencilTestFront = dss.stencilTestFront;
                    cacheDss.stencilTestBack = dss.stencilTestBack;
                  }
                  if (cacheDss.stencilFuncFront !== dss.stencilFuncFront || cacheDss.stencilRefFront !== dss.stencilRefFront || cacheDss.stencilReadMaskFront !== dss.stencilReadMaskFront) {
                    gl.stencilFuncSeparate(WebGLConstants.FRONT, WebGLCmpFuncs[dss.stencilFuncFront], dss.stencilRefFront, dss.stencilReadMaskFront);
                    cacheDss.stencilFuncFront = dss.stencilFuncFront;
                    cacheDss.stencilRefFront = dss.stencilRefFront;
                    cacheDss.stencilReadMaskFront = dss.stencilReadMaskFront;
                  }
                  if (cacheDss.stencilFailOpFront !== dss.stencilFailOpFront || cacheDss.stencilZFailOpFront !== dss.stencilZFailOpFront || cacheDss.stencilPassOpFront !== dss.stencilPassOpFront) {
                    gl.stencilOpSeparate(WebGLConstants.FRONT, WebGLStencilOps[dss.stencilFailOpFront], WebGLStencilOps[dss.stencilZFailOpFront], WebGLStencilOps[dss.stencilPassOpFront]);
                    cacheDss.stencilFailOpFront = dss.stencilFailOpFront;
                    cacheDss.stencilZFailOpFront = dss.stencilZFailOpFront;
                    cacheDss.stencilPassOpFront = dss.stencilPassOpFront;
                  }
                  if (cacheDss.stencilWriteMaskFront !== dss.stencilWriteMaskFront) {
                    gl.stencilMaskSeparate(WebGLConstants.FRONT, dss.stencilWriteMaskFront);
                    cacheDss.stencilWriteMaskFront = dss.stencilWriteMaskFront;
                  }
                  if (cacheDss.stencilFuncBack !== dss.stencilFuncBack || cacheDss.stencilRefBack !== dss.stencilRefBack || cacheDss.stencilReadMaskBack !== dss.stencilReadMaskBack) {
                    gl.stencilFuncSeparate(WebGLConstants.BACK, WebGLCmpFuncs[dss.stencilFuncBack], dss.stencilRefBack, dss.stencilReadMaskBack);
                    cacheDss.stencilFuncBack = dss.stencilFuncBack;
                    cacheDss.stencilRefBack = dss.stencilRefBack;
                    cacheDss.stencilReadMaskBack = dss.stencilReadMaskBack;
                  }
                  if (cacheDss.stencilFailOpBack !== dss.stencilFailOpBack || cacheDss.stencilZFailOpBack !== dss.stencilZFailOpBack || cacheDss.stencilPassOpBack !== dss.stencilPassOpBack) {
                    gl.stencilOpSeparate(WebGLConstants.BACK, WebGLStencilOps[dss.stencilFailOpBack], WebGLStencilOps[dss.stencilZFailOpBack], WebGLStencilOps[dss.stencilPassOpBack]);
                    cacheDss.stencilFailOpBack = dss.stencilFailOpBack;
                    cacheDss.stencilZFailOpBack = dss.stencilZFailOpBack;
                    cacheDss.stencilPassOpBack = dss.stencilPassOpBack;
                  }
                  if (cacheDss.stencilWriteMaskBack !== dss.stencilWriteMaskBack) {
                    gl.stencilMaskSeparate(WebGLConstants.BACK, dss.stencilWriteMaskBack);
                    cacheDss.stencilWriteMaskBack = dss.stencilWriteMaskBack;
                  }
                }
                const {
                  bs
                } = gpuPipelineState;
                if (bs) {
                  if (cacheBs.isA2C !== bs.isA2C) {
                    if (bs.isA2C) {
                      gl.enable(WebGLConstants.SAMPLE_ALPHA_TO_COVERAGE);
                    } else {
                      gl.disable(WebGLConstants.SAMPLE_ALPHA_TO_COVERAGE);
                    }
                    cacheBs.isA2C = bs.isA2C;
                  }
                  const blendColor = bs.blendColor;
                  if (cacheBlendColor.x !== blendColor.x || cacheBlendColor.y !== blendColor.y || cacheBlendColor.z !== blendColor.z || cacheBlendColor.w !== blendColor.w) {
                    gl.blendColor(blendColor.x, blendColor.y, blendColor.z, blendColor.w);
                    cacheBlendColor.x = blendColor.x;
                    cacheBlendColor.y = blendColor.y;
                    cacheBlendColor.z = blendColor.z;
                    cacheBlendColor.w = blendColor.w;
                  }
                  const target0 = bs.targets[0];
                  const target0Cache = cache.bs.targets[0];
                  if (target0Cache.blend !== target0.blend) {
                    if (target0.blend) {
                      gl.enable(WebGLConstants.BLEND);
                    } else {
                      gl.disable(WebGLConstants.BLEND);
                    }
                    target0Cache.blend = target0.blend;
                  }
                  if (target0Cache.blendEq !== target0.blendEq || target0Cache.blendAlphaEq !== target0.blendAlphaEq) {
                    gl.blendEquationSeparate(WebGLBlendOps[target0.blendEq], WebGLBlendOps[target0.blendAlphaEq]);
                    target0Cache.blendEq = target0.blendEq;
                    target0Cache.blendAlphaEq = target0.blendAlphaEq;
                  }
                  if (target0Cache.blendSrc !== target0.blendSrc || target0Cache.blendDst !== target0.blendDst || target0Cache.blendSrcAlpha !== target0.blendSrcAlpha || target0Cache.blendDstAlpha !== target0.blendDstAlpha) {
                    gl.blendFuncSeparate(WebGLBlendFactors[target0.blendSrc], WebGLBlendFactors[target0.blendDst], WebGLBlendFactors[target0.blendSrcAlpha], WebGLBlendFactors[target0.blendDstAlpha]);
                    target0Cache.blendSrc = target0.blendSrc;
                    target0Cache.blendDst = target0.blendDst;
                    target0Cache.blendSrcAlpha = target0.blendSrcAlpha;
                    target0Cache.blendDstAlpha = target0.blendDstAlpha;
                  }
                  if (target0Cache.blendColorMask !== target0.blendColorMask) {
                    gl.colorMask((target0.blendColorMask & ColorMask.R) !== ColorMask.NONE, (target0.blendColorMask & ColorMask.G) !== ColorMask.NONE, (target0.blendColorMask & ColorMask.B) !== ColorMask.NONE, (target0.blendColorMask & ColorMask.A) !== ColorMask.NONE);
                    target0Cache.blendColorMask = target0.blendColorMask;
                  }
                }
              }
              if (gpuPipelineState && gpuPipelineState.gpuPipelineLayout && gpuShader) {
                const blockLen = gpuShader.glBlocks.length;
                const {
                  dynamicOffsetIndices
                } = gpuPipelineState.gpuPipelineLayout;
                for (let j = 0; j < blockLen; j++) {
                  const glBlock = gpuShader.glBlocks[j];
                  const gpuDescriptorSet = gpuDescriptorSets[glBlock.set];
                  const descriptorIndex = gpuDescriptorSet && gpuDescriptorSet.descriptorIndices[glBlock.binding];
                  const gpuDescriptor = descriptorIndex >= 0 && gpuDescriptorSet.gpuDescriptors[descriptorIndex];
                  if (!gpuDescriptor || !gpuDescriptor.gpuBuffer) {
                    continue;
                  }
                  const dynamicOffsetIndexSet = dynamicOffsetIndices[glBlock.set];
                  const dynamicOffsetIndex = dynamicOffsetIndexSet && dynamicOffsetIndexSet[glBlock.binding];
                  let offset = gpuDescriptor.gpuBuffer.glOffset;
                  if (dynamicOffsetIndex >= 0) {
                    offset += dynamicOffsets[dynamicOffsetIndex];
                  }
                  if (cache.glBindUBOs[glBlock.glBinding] !== gpuDescriptor.gpuBuffer.glBuffer || cache.glBindUBOOffsets[glBlock.glBinding] !== offset) {
                    if (offset) {
                      gl.bindBufferRange(WebGLConstants.UNIFORM_BUFFER, glBlock.glBinding, gpuDescriptor.gpuBuffer.glBuffer, offset, gpuDescriptor.gpuBuffer.size);
                    } else {
                      gl.bindBufferBase(WebGLConstants.UNIFORM_BUFFER, glBlock.glBinding, gpuDescriptor.gpuBuffer.glBuffer);
                    }
                    cache.glUniformBuffer = cache.glBindUBOs[glBlock.glBinding] = gpuDescriptor.gpuBuffer.glBuffer;
                    cache.glBindUBOOffsets[glBlock.glBinding] = offset;
                  }
                }
                const samplerLen = gpuShader.glSamplerTextures.length;
                for (let i = 0; i < samplerLen; i++) {
                  const glSampler = gpuShader.glSamplerTextures[i];
                  const gpuDescriptorSet = gpuDescriptorSets[glSampler.set];
                  let descriptorIndex = gpuDescriptorSet && gpuDescriptorSet.descriptorIndices[glSampler.binding];
                  let gpuDescriptor = descriptorIndex >= 0 && gpuDescriptorSet.gpuDescriptors[descriptorIndex];
                  for (let l = 0; l < glSampler.units.length; l++) {
                    const texUnit = glSampler.units[l];
                    const glTexUnit = cache.glTexUnits[texUnit];
                    if (!gpuDescriptor || !gpuDescriptor.gpuTextureView || !gpuDescriptor.gpuTextureView.gpuTexture || !gpuDescriptor.gpuSampler) {
                      continue;
                    }
                    const gpuTextureView = gpuDescriptor.gpuTextureView;
                    const gpuTexture = gpuTextureView.gpuTexture;
                    const minLod = gpuTextureView.baseLevel;
                    const maxLod = minLod + gpuTextureView.levelCount;
                    if (gpuTexture.size > 0) {
                      if (glTexUnit.glTexture !== gpuTexture.glTexture) {
                        if (cache.texUnit !== texUnit) {
                          gl.activeTexture(WebGLConstants.TEXTURE0 + texUnit);
                          cache.texUnit = texUnit;
                        }
                        if (gpuTexture.glTexture) {
                          gl.bindTexture(gpuTexture.glTarget, gpuTexture.glTexture);
                        } else {
                          gl.bindTexture(gpuTexture.glTarget, device.nullTex2D.gpuTexture.glTexture);
                        }
                        glTexUnit.glTexture = gpuTexture.glTexture;
                      }
                      const {
                        gpuSampler
                      } = gpuDescriptor;
                      const glSampler = gpuSampler.getGLSampler(device, minLod, maxLod);
                      if (cache.glSamplerUnits[texUnit] !== glSampler) {
                        gl.bindSampler(texUnit, glSampler);
                        cache.glSamplerUnits[texUnit] = glSampler;
                      }
                    }
                    gpuDescriptor = gpuDescriptorSet.gpuDescriptors[++descriptorIndex];
                  }
                }
              }
              if (gpuInputAssembler && gpuShader && (isShaderChanged || gfxStateCache.gpuInputAssembler !== gpuInputAssembler)) {
                gfxStateCache.gpuInputAssembler = gpuInputAssembler;
                if (device.extensions.useVAO) {
                  let glVAO = gpuInputAssembler.glVAOs.get(gpuShader.glProgram);
                  if (!glVAO) {
                    glVAO = gl.createVertexArray();
                    gpuInputAssembler.glVAOs.set(gpuShader.glProgram, glVAO);
                    gl.bindVertexArray(glVAO);
                    gl.bindBuffer(WebGLConstants.ARRAY_BUFFER, null);
                    gl.bindBuffer(WebGLConstants.ELEMENT_ARRAY_BUFFER, null);
                    cache.glArrayBuffer = null;
                    cache.glElementArrayBuffer = null;
                    let glAttrib;
                    for (let j = 0; j < gpuShader.glInputs.length; j++) {
                      const glInput = gpuShader.glInputs[j];
                      glAttrib = null;
                      for (let k = 0; k < gpuInputAssembler.glAttribs.length; k++) {
                        const attrib = gpuInputAssembler.glAttribs[k];
                        if (attrib.name === glInput.name) {
                          glAttrib = attrib;
                          break;
                        }
                      }
                      if (glAttrib) {
                        if (cache.glArrayBuffer !== glAttrib.glBuffer) {
                          gl.bindBuffer(WebGLConstants.ARRAY_BUFFER, glAttrib.glBuffer);
                          cache.glArrayBuffer = glAttrib.glBuffer;
                        }
                        for (let c = 0; c < glAttrib.componentCount; ++c) {
                          const glLoc = glInput.glLoc + c;
                          const attribOffset = glAttrib.offset + glAttrib.size * c;
                          gl.enableVertexAttribArray(glLoc);
                          cache.glCurrentAttribLocs[glLoc] = true;
                          gl.vertexAttribPointer(glLoc, glAttrib.count, glAttrib.glType, glAttrib.isNormalized, glAttrib.stride, attribOffset);
                          gl.vertexAttribDivisor(glLoc, glAttrib.isInstanced ? 1 : 0);
                        }
                      }
                    }
                    const gpuBuffer = gpuInputAssembler.gpuIndexBuffer;
                    if (gpuBuffer) {
                      gl.bindBuffer(WebGLConstants.ELEMENT_ARRAY_BUFFER, gpuBuffer.glBuffer);
                    }
                    gl.bindVertexArray(null);
                    gl.bindBuffer(WebGLConstants.ARRAY_BUFFER, null);
                    gl.bindBuffer(WebGLConstants.ELEMENT_ARRAY_BUFFER, null);
                    cache.glArrayBuffer = null;
                    cache.glElementArrayBuffer = null;
                  }
                  if (cache.glVAO !== glVAO) {
                    gl.bindVertexArray(glVAO);
                    cache.glVAO = glVAO;
                  }
                } else {
                  for (let a = 0; a < capabilities.maxVertexAttributes; ++a) {
                    cache.glCurrentAttribLocs[a] = false;
                  }
                  for (let j = 0; j < gpuShader.glInputs.length; j++) {
                    const glInput = gpuShader.glInputs[j];
                    let glAttrib = null;
                    for (let k = 0; k < gpuInputAssembler.glAttribs.length; k++) {
                      const attrib = gpuInputAssembler.glAttribs[k];
                      if (attrib.name === glInput.name) {
                        glAttrib = attrib;
                        break;
                      }
                    }
                    if (glAttrib) {
                      if (cache.glArrayBuffer !== glAttrib.glBuffer) {
                        gl.bindBuffer(WebGLConstants.ARRAY_BUFFER, glAttrib.glBuffer);
                        cache.glArrayBuffer = glAttrib.glBuffer;
                      }
                      for (let c = 0; c < glAttrib.componentCount; ++c) {
                        const glLoc = glInput.glLoc + c;
                        const attribOffset = glAttrib.offset + glAttrib.size * c;
                        if (!cache.glEnabledAttribLocs[glLoc] && glLoc >= 0) {
                          gl.enableVertexAttribArray(glLoc);
                          cache.glEnabledAttribLocs[glLoc] = true;
                        }
                        cache.glCurrentAttribLocs[glLoc] = true;
                        gl.vertexAttribPointer(glLoc, glAttrib.count, glAttrib.glType, glAttrib.isNormalized, glAttrib.stride, attribOffset);
                        gl.vertexAttribDivisor(glLoc, glAttrib.isInstanced ? 1 : 0);
                      }
                    }
                  }
                  const gpuBuffer = gpuInputAssembler.gpuIndexBuffer;
                  if (gpuBuffer) {
                    if (cache.glElementArrayBuffer !== gpuBuffer.glBuffer) {
                      gl.bindBuffer(WebGLConstants.ELEMENT_ARRAY_BUFFER, gpuBuffer.glBuffer);
                      cache.glElementArrayBuffer = gpuBuffer.glBuffer;
                    }
                  }
                  for (let a = 0; a < capabilities.maxVertexAttributes; ++a) {
                    if (cache.glEnabledAttribLocs[a] !== cache.glCurrentAttribLocs[a]) {
                      gl.disableVertexAttribArray(a);
                      cache.glEnabledAttribLocs[a] = false;
                    }
                  }
                }
              }
              if (gpuPipelineState && gpuPipelineState.dynamicStates.length) {
                const dsLen = gpuPipelineState.dynamicStates.length;
                for (let k = 0; k < dsLen; k++) {
                  const dynamicState = gpuPipelineState.dynamicStates[k];
                  switch (dynamicState) {
                    case DynamicStateFlagBit.LINE_WIDTH:
                      {
                        if (cacheRs.lineWidth !== dynamicStates.lineWidth) {
                          gl.lineWidth(dynamicStates.lineWidth);
                          cacheRs.lineWidth = dynamicStates.lineWidth;
                        }
                        break;
                      }
                    case DynamicStateFlagBit.DEPTH_BIAS:
                      {
                        if (cacheRs.depthBias !== dynamicStates.depthBiasConstant || cache.rs.depthBiasSlop !== dynamicStates.depthBiasSlope) {
                          gl.polygonOffset(dynamicStates.depthBiasConstant, dynamicStates.depthBiasSlope);
                          cacheRs.depthBias = dynamicStates.depthBiasConstant;
                          cacheRs.depthBiasSlop = dynamicStates.depthBiasSlope;
                        }
                        break;
                      }
                    case DynamicStateFlagBit.BLEND_CONSTANTS:
                      {
                        const blendConstant = dynamicStates.blendConstant;
                        if (cacheBlendColor.x !== blendConstant.x || cacheBlendColor.y !== blendConstant.y || cacheBlendColor.z !== blendConstant.z || cacheBlendColor.w !== blendConstant.w) {
                          gl.blendColor(blendConstant.x, blendConstant.y, blendConstant.z, blendConstant.w);
                          cacheBlendColor.copy(blendConstant);
                        }
                        break;
                      }
                    case DynamicStateFlagBit.STENCIL_WRITE_MASK:
                      {
                        const front = dynamicStates.stencilStatesFront;
                        const back = dynamicStates.stencilStatesBack;
                        if (cacheDss.stencilWriteMaskFront !== front.writeMask) {
                          gl.stencilMaskSeparate(WebGLConstants.FRONT, front.writeMask);
                          cacheDss.stencilWriteMaskFront = front.writeMask;
                        }
                        if (cacheDss.stencilWriteMaskBack !== back.writeMask) {
                          gl.stencilMaskSeparate(WebGLConstants.BACK, back.writeMask);
                          cacheDss.stencilWriteMaskBack = back.writeMask;
                        }
                        break;
                      }
                    case DynamicStateFlagBit.STENCIL_COMPARE_MASK:
                      {
                        const front = dynamicStates.stencilStatesFront;
                        const back = dynamicStates.stencilStatesBack;
                        if (cacheDss.stencilRefFront !== front.reference || cacheDss.stencilReadMaskFront !== front.compareMask) {
                          gl.stencilFuncSeparate(WebGLConstants.FRONT, WebGLCmpFuncs[cacheDss.stencilFuncFront], front.reference, front.compareMask);
                          cacheDss.stencilRefFront = front.reference;
                          cacheDss.stencilReadMaskFront = front.compareMask;
                        }
                        if (cacheDss.stencilRefBack !== back.reference || cacheDss.stencilReadMaskBack !== back.compareMask) {
                          gl.stencilFuncSeparate(WebGLConstants.BACK, WebGLCmpFuncs[cacheDss.stencilFuncBack], back.reference, back.compareMask);
                          cacheDss.stencilRefBack = back.reference;
                          cacheDss.stencilReadMaskBack = back.compareMask;
                        }
                        break;
                      }
                  }
                }
              }
            }
            function WebGL2CmdFuncDraw(device, drawInfo) {
              const {
                gl
              } = device;
              const {
                gpuInputAssembler,
                glPrimitive
              } = gfxStateCache;
              const md = device.extensions.WEBGL_multi_draw;
              if (gpuInputAssembler) {
                const indexBuffer = gpuInputAssembler.gpuIndexBuffer;
                if (gpuInputAssembler.gpuIndirectBuffer) {
                  const {
                    indirects
                  } = gpuInputAssembler.gpuIndirectBuffer;
                  if (indirects.drawByIndex) {
                    for (let j = 0; j < indirects.drawCount; j++) {
                      indirects.byteOffsets[j] = indirects.offsets[j] * indexBuffer.stride;
                    }
                    if (md) {
                      if (indirects.instancedDraw) {
                        md.multiDrawElementsInstancedWEBGL(glPrimitive, indirects.counts, 0, gpuInputAssembler.glIndexType, indirects.byteOffsets, 0, indirects.instances, 0, indirects.drawCount);
                      } else {
                        md.multiDrawElementsWEBGL(glPrimitive, indirects.counts, 0, gpuInputAssembler.glIndexType, indirects.byteOffsets, 0, indirects.drawCount);
                      }
                    } else {
                      for (let j = 0; j < indirects.drawCount; j++) {
                        if (indirects.instances[j]) {
                          gl.drawElementsInstanced(glPrimitive, indirects.counts[j], gpuInputAssembler.glIndexType, indirects.byteOffsets[j], indirects.instances[j]);
                        } else {
                          gl.drawElements(glPrimitive, indirects.counts[j], gpuInputAssembler.glIndexType, indirects.byteOffsets[j]);
                        }
                      }
                    }
                  } else if (md) {
                    if (indirects.instancedDraw) {
                      md.multiDrawArraysInstancedWEBGL(glPrimitive, indirects.offsets, 0, indirects.counts, 0, indirects.instances, 0, indirects.drawCount);
                    } else {
                      md.multiDrawArraysWEBGL(glPrimitive, indirects.offsets, 0, indirects.counts, 0, indirects.drawCount);
                    }
                  } else {
                    for (let j = 0; j < indirects.drawCount; j++) {
                      if (indirects.instances[j]) {
                        gl.drawArraysInstanced(glPrimitive, indirects.offsets[j], indirects.counts[j], indirects.instances[j]);
                      } else {
                        gl.drawArrays(glPrimitive, indirects.offsets[j], indirects.counts[j]);
                      }
                    }
                  }
                } else if (drawInfo.instanceCount) {
                  if (indexBuffer) {
                    if (drawInfo.indexCount > 0) {
                      const offset = drawInfo.firstIndex * indexBuffer.stride;
                      gl.drawElementsInstanced(glPrimitive, drawInfo.indexCount, gpuInputAssembler.glIndexType, offset, drawInfo.instanceCount);
                    }
                  } else if (drawInfo.vertexCount > 0) {
                    gl.drawArraysInstanced(glPrimitive, drawInfo.firstVertex, drawInfo.vertexCount, drawInfo.instanceCount);
                  }
                } else if (indexBuffer) {
                  if (drawInfo.indexCount > 0) {
                    const offset = drawInfo.firstIndex * indexBuffer.stride;
                    gl.drawElements(glPrimitive, drawInfo.indexCount, gpuInputAssembler.glIndexType, offset);
                  }
                } else if (drawInfo.vertexCount > 0) {
                  gl.drawArrays(glPrimitive, drawInfo.firstVertex, drawInfo.vertexCount);
                }
              }
            }
            function toUseTexImage2D(texImages, regions) {
              if (texImages.length > 1 || regions.length > 1) return false;
              const isVideoElement = texImages[0] instanceof HTMLVideoElement;
              if (isVideoElement) {
                const videoElement = texImages[0];
                const isSameSize = regions[0].texOffset.x === 0 && regions[0].texOffset.y === 0 && regions[0].texExtent.width === videoElement.videoWidth && regions[0].texExtent.height === videoElement.videoHeight;
                return isSameSize;
              }
              return false;
            }
            function WebGL2CmdFuncCopyTexImagesToTexture(device, texImages, gpuTexture, regions) {
              const {
                gl
              } = device;
              const cache = device.getStateCache();
              const glTexUnit = cache.glTexUnits[cache.texUnit];
              if (glTexUnit.glTexture !== gpuTexture.glTexture) {
                gl.bindTexture(gpuTexture.glTarget, gpuTexture.glTexture);
                glTexUnit.glTexture = gpuTexture.glTexture;
              }
              let n = 0;
              let f = 0;
              switch (gpuTexture.glTarget) {
                case WebGLConstants.TEXTURE_2D:
                  {
                    if (gpuTexture.flags & TextureFlagBit.MUTABLE_STORAGE || toUseTexImage2D(texImages, regions)) {
                      gl.texImage2D(WebGLConstants.TEXTURE_2D, regions[0].texSubres.mipLevel, gpuTexture.glInternalFmt, regions[0].texExtent.width, regions[0].texExtent.height, 0, gpuTexture.glFormat, gpuTexture.glType, texImages[0]);
                    } else {
                      for (let k = 0; k < regions.length; k++) {
                        const region = regions[k];
                        gl.texSubImage2D(WebGLConstants.TEXTURE_2D, region.texSubres.mipLevel, region.texOffset.x, region.texOffset.y, gpuTexture.glFormat, gpuTexture.glType, texImages[n++]);
                      }
                    }
                    break;
                  }
                case WebGLConstants.TEXTURE_CUBE_MAP:
                  {
                    for (let k = 0; k < regions.length; k++) {
                      const region = regions[k];
                      const regionTexSubres = region.texSubres;
                      const regionTexOffset = region.texOffset;
                      const fcount = regionTexSubres.baseArrayLayer + regionTexSubres.layerCount;
                      for (f = regionTexSubres.baseArrayLayer; f < fcount; ++f) {
                        gl.texSubImage2D(WebGLConstants.TEXTURE_CUBE_MAP_POSITIVE_X + f, regionTexSubres.mipLevel, regionTexOffset.x, regionTexOffset.y, gpuTexture.glFormat, gpuTexture.glType, texImages[n++]);
                      }
                    }
                    break;
                  }
                default:
                  {
                    errorID(16327);
                  }
              }
              if (gpuTexture.flags & TextureFlagBit.GEN_MIPMAP) {
                gl.generateMipmap(gpuTexture.glTarget);
              }
            }
            let stagingBuffer = new Uint8Array(1);
            function pixelBufferPick(buffer, format, offset, stride, extent) {
              const blockHeight = formatAlignment(format).height;
              const bufferSize = FormatSize(format, extent.width, extent.height, extent.depth);
              const rowStrideSize = FormatSize(format, stride.width, 1, 1);
              const sliceStrideSize = FormatSize(format, stride.width, stride.height, 1);
              const destRowSize = FormatSize(format, extent.width, 1, 1);
              const ArrayBufferCtor = getTypedArrayConstructor(FormatInfos[format]);
              if (stagingBuffer.byteLength < bufferSize) {
                stagingBuffer = new Uint8Array(bufferSize);
              }
              let destOffset = 0;
              let bufferOffset = offset;
              for (let i = 0; i < extent.depth; i++) {
                bufferOffset = offset + sliceStrideSize * i;
                for (let j = 0; j < extent.height; j += blockHeight) {
                  stagingBuffer.subarray(destOffset, destOffset + destRowSize).set(new Uint8Array(buffer.buffer, buffer.byteOffset + bufferOffset, destRowSize));
                  destOffset += destRowSize;
                  bufferOffset += rowStrideSize;
                }
              }
              const length = bufferSize / ArrayBufferCtor.BYTES_PER_ELEMENT;
              assertID(Number.isInteger(length), 9101);
              return new ArrayBufferCtor(stagingBuffer.buffer, 0, length);
            }
            function WebGL2CmdFuncCopyBuffersToTexture(device, buffers, gpuTexture, regions) {
              const {
                gl
              } = device;
              const cache = device.getStateCache();
              const glTexUnit = cache.glTexUnits[cache.texUnit];
              if (glTexUnit.glTexture !== gpuTexture.glTexture) {
                gl.bindTexture(gpuTexture.glTarget, gpuTexture.glTexture);
                glTexUnit.glTexture = gpuTexture.glTexture;
              }
              let n = 0;
              let f = 0;
              const fmtInfo = FormatInfos[gpuTexture.format];
              const ArrayBufferCtor = getTypedArrayConstructor(fmtInfo);
              const {
                isCompressed
              } = fmtInfo;
              const blockSize = formatAlignment(gpuTexture.format);
              const extent = new Extent();
              const offset = new Offset();
              const stride = new Extent();
              switch (gpuTexture.glTarget) {
                case WebGLConstants.TEXTURE_2D:
                  {
                    for (let k = 0; k < regions.length; k++) {
                      const region = regions[k];
                      const mipLevel = region.texSubres.mipLevel;
                      const regionTexOffset = region.texOffset;
                      const regionTexExtent = region.texExtent;
                      const regionTexExtentWidth = regionTexExtent.width;
                      const regionTexExtentHeight = regionTexExtent.height;
                      const blockSizeWidth = blockSize.width;
                      const blockSizeHeight = blockSize.height;
                      const regionBuffStride = region.buffStride;
                      offset.x = regionTexOffset.x === 0 ? 0 : alignTo(regionTexOffset.x, blockSizeWidth);
                      offset.y = regionTexOffset.y === 0 ? 0 : alignTo(regionTexOffset.y, blockSizeHeight);
                      extent.width = regionTexExtentWidth < blockSizeWidth ? regionTexExtentWidth : alignTo(regionTexExtentWidth, blockSizeWidth);
                      extent.height = regionTexExtentHeight < blockSizeHeight ? regionTexExtentWidth : alignTo(regionTexExtentHeight, blockSizeHeight);
                      stride.width = regionBuffStride > 0 ? regionBuffStride : extent.width;
                      stride.height = region.buffTexHeight > 0 ? region.buffTexHeight : extent.height;
                      const destWidth = regionTexExtentWidth + offset.x === gpuTexture.width >> mipLevel ? regionTexExtentWidth : extent.width;
                      const destHeight = regionTexExtentHeight + offset.y === gpuTexture.height >> mipLevel ? regionTexExtentHeight : extent.height;
                      let pixels;
                      const buffer = buffers[n++];
                      if (stride.width === extent.width && stride.height === extent.height) {
                        const length = FormatSize(gpuTexture.format, destWidth, destHeight, 1) / ArrayBufferCtor.BYTES_PER_ELEMENT;
                        assertID(Number.isInteger(length), 9101);
                        pixels = new ArrayBufferCtor(buffer.buffer, buffer.byteOffset + region.buffOffset, length);
                      } else {
                        pixels = pixelBufferPick(buffer, gpuTexture.format, region.buffOffset, stride, extent);
                      }
                      if (!isCompressed) {
                        gl.texSubImage2D(WebGLConstants.TEXTURE_2D, mipLevel, offset.x, offset.y, destWidth, destHeight, gpuTexture.glFormat, gpuTexture.glType, pixels);
                      } else if (gpuTexture.glInternalFmt !== WebGL2EXT.COMPRESSED_RGB_ETC1_WEBGL) {
                        gl.compressedTexSubImage2D(WebGLConstants.TEXTURE_2D, mipLevel, offset.x, offset.y, destWidth, destHeight, gpuTexture.glFormat, pixels);
                      } else {
                        gl.compressedTexImage2D(WebGLConstants.TEXTURE_2D, mipLevel, gpuTexture.glInternalFmt, destWidth, destHeight, 0, pixels);
                      }
                    }
                    break;
                  }
                case WebGLConstants.TEXTURE_2D_ARRAY:
                  {
                    for (let k = 0; k < regions.length; k++) {
                      const region = regions[k];
                      const mipLevel = region.texSubres.mipLevel;
                      const regionTexOffset = region.texOffset;
                      const regionTexExtent = region.texExtent;
                      const regionTexExtentWidth = regionTexExtent.width;
                      const regionTexExtentHeight = regionTexExtent.height;
                      const blockSizeWidth = blockSize.width;
                      const blockSizeHeight = blockSize.height;
                      const regionBuffStride = region.buffStride;
                      const regionTexSubres = region.texSubres;
                      offset.x = regionTexOffset.x === 0 ? 0 : alignTo(regionTexOffset.x, blockSizeWidth);
                      offset.y = regionTexOffset.y === 0 ? 0 : alignTo(regionTexOffset.y, blockSizeHeight);
                      extent.width = regionTexExtentWidth < blockSizeWidth ? regionTexExtentWidth : alignTo(regionTexExtentWidth, blockSizeWidth);
                      extent.height = regionTexExtentHeight < blockSizeHeight ? regionTexExtentWidth : alignTo(regionTexExtentHeight, blockSizeHeight);
                      extent.depth = 1;
                      stride.width = regionBuffStride > 0 ? regionBuffStride : extent.width;
                      stride.height = region.buffTexHeight > 0 ? region.buffTexHeight : extent.height;
                      const destWidth = regionTexExtentWidth + offset.x === gpuTexture.width >> mipLevel ? regionTexExtentWidth : extent.width;
                      const destHeight = regionTexExtentHeight + offset.y === gpuTexture.height >> mipLevel ? regionTexExtentHeight : extent.height;
                      const fcount = regionTexSubres.baseArrayLayer + regionTexSubres.layerCount;
                      for (f = regionTexSubres.baseArrayLayer; f < fcount; ++f) {
                        offset.z = f;
                        let pixels;
                        const buffer = buffers[n++];
                        if (stride.width === extent.width && stride.height === extent.height) {
                          const length = FormatSize(gpuTexture.format, destWidth, destHeight, 1) / ArrayBufferCtor.BYTES_PER_ELEMENT;
                          assertID(Number.isInteger(length), 9101);
                          pixels = new ArrayBufferCtor(buffer.buffer, buffer.byteOffset + region.buffOffset, length);
                        } else {
                          pixels = pixelBufferPick(buffer, gpuTexture.format, region.buffOffset, stride, extent);
                        }
                        if (!isCompressed) {
                          gl.texSubImage3D(WebGLConstants.TEXTURE_2D_ARRAY, mipLevel, offset.x, offset.y, offset.z, destWidth, destHeight, extent.depth, gpuTexture.glFormat, gpuTexture.glType, pixels);
                        } else if (gpuTexture.glInternalFmt !== WebGL2EXT.COMPRESSED_RGB_ETC1_WEBGL) {
                          gl.compressedTexSubImage3D(WebGLConstants.TEXTURE_2D_ARRAY, mipLevel, offset.x, offset.y, offset.z, destWidth, destHeight, extent.depth, gpuTexture.glFormat, pixels);
                        } else {
                          gl.compressedTexImage3D(WebGLConstants.TEXTURE_2D_ARRAY, mipLevel, gpuTexture.glInternalFmt, destWidth, destHeight, extent.depth, 0, pixels);
                        }
                      }
                    }
                    break;
                  }
                case WebGLConstants.TEXTURE_3D:
                  {
                    for (let k = 0; k < regions.length; k++) {
                      const region = regions[k];
                      const mipLevel = region.texSubres.mipLevel;
                      const regionTexOffset = region.texOffset;
                      const regionTexExtent = region.texExtent;
                      const regionTexExtentWidth = regionTexExtent.width;
                      const regionTexExtentHeight = regionTexExtent.height;
                      const blockSizeWidth = blockSize.width;
                      const blockSizeHeight = blockSize.height;
                      const regionBuffStride = region.buffStride;
                      offset.x = regionTexOffset.x === 0 ? 0 : alignTo(regionTexOffset.x, blockSizeWidth);
                      offset.y = regionTexOffset.y === 0 ? 0 : alignTo(regionTexOffset.y, blockSizeHeight);
                      offset.z = regionTexOffset.z;
                      extent.width = regionTexExtentWidth < blockSizeWidth ? regionTexExtentWidth : alignTo(regionTexExtentWidth, blockSizeWidth);
                      extent.height = regionTexExtentHeight < blockSizeHeight ? regionTexExtentWidth : alignTo(regionTexExtentHeight, blockSizeHeight);
                      extent.depth = regionTexExtent.depth;
                      stride.width = regionBuffStride > 0 ? regionBuffStride : extent.width;
                      stride.height = region.buffTexHeight > 0 ? region.buffTexHeight : extent.height;
                      const destWidth = regionTexExtentWidth + offset.x === gpuTexture.width >> mipLevel ? regionTexExtentWidth : extent.width;
                      const destHeight = regionTexExtentHeight + offset.y === gpuTexture.height >> mipLevel ? regionTexExtentHeight : extent.height;
                      let pixels;
                      const buffer = buffers[n++];
                      if (stride.width === extent.width && stride.height === extent.height) {
                        const length = FormatSize(gpuTexture.format, destWidth, destHeight, extent.depth) / ArrayBufferCtor.BYTES_PER_ELEMENT;
                        assertID(Number.isInteger(length), 9101);
                        pixels = new ArrayBufferCtor(buffer.buffer, buffer.byteOffset + region.buffOffset, length);
                      } else {
                        pixels = pixelBufferPick(buffer, gpuTexture.format, region.buffOffset, stride, extent);
                      }
                      if (!isCompressed) {
                        gl.texSubImage3D(WebGLConstants.TEXTURE_2D_ARRAY, mipLevel, offset.x, offset.y, offset.z, destWidth, destHeight, extent.depth, gpuTexture.glFormat, gpuTexture.glType, pixels);
                      } else if (gpuTexture.glInternalFmt !== WebGL2EXT.COMPRESSED_RGB_ETC1_WEBGL) {
                        gl.compressedTexSubImage3D(WebGLConstants.TEXTURE_2D_ARRAY, mipLevel, offset.x, offset.y, offset.z, destWidth, destHeight, extent.depth, gpuTexture.glFormat, pixels);
                      } else {
                        gl.compressedTexImage3D(WebGLConstants.TEXTURE_2D_ARRAY, mipLevel, gpuTexture.glInternalFmt, destWidth, destHeight, extent.depth, 0, pixels);
                      }
                    }
                    break;
                  }
                case WebGLConstants.TEXTURE_CUBE_MAP:
                  {
                    for (let k = 0; k < regions.length; k++) {
                      const region = regions[k];
                      const mipLevel = region.texSubres.mipLevel;
                      const regionTexOffset = region.texOffset;
                      const regionTexExtent = region.texExtent;
                      const regionTexExtentWidth = regionTexExtent.width;
                      const regionTexExtentHeight = regionTexExtent.height;
                      const blockSizeWidth = blockSize.width;
                      const blockSizeHeight = blockSize.height;
                      const regionBuffStride = region.buffStride;
                      const regionTexSubres = region.texSubres;
                      offset.x = regionTexOffset.x === 0 ? 0 : alignTo(regionTexOffset.x, blockSizeWidth);
                      offset.y = regionTexOffset.y === 0 ? 0 : alignTo(regionTexOffset.y, blockSizeHeight);
                      extent.width = regionTexExtentWidth < blockSizeWidth ? regionTexExtentWidth : alignTo(regionTexExtentWidth, blockSizeWidth);
                      extent.height = regionTexExtentHeight < blockSizeHeight ? regionTexExtentWidth : alignTo(regionTexExtentHeight, blockSizeHeight);
                      stride.width = regionBuffStride > 0 ? regionBuffStride : extent.width;
                      stride.height = region.buffTexHeight > 0 ? region.buffTexHeight : extent.height;
                      const destWidth = regionTexExtentWidth + offset.x === gpuTexture.width >> mipLevel ? regionTexExtentWidth : extent.width;
                      const destHeight = regionTexExtentHeight + offset.y === gpuTexture.height >> mipLevel ? regionTexExtentHeight : extent.height;
                      const fcount = regionTexSubres.baseArrayLayer + regionTexSubres.layerCount;
                      for (f = regionTexSubres.baseArrayLayer; f < fcount; ++f) {
                        let pixels;
                        const buffer = buffers[n++];
                        if (stride.width === extent.width && stride.height === extent.height) {
                          const length = FormatSize(gpuTexture.format, destWidth, destHeight, 1) / ArrayBufferCtor.BYTES_PER_ELEMENT;
                          assertID(Number.isInteger(length), 9101);
                          pixels = new ArrayBufferCtor(buffer.buffer, buffer.byteOffset + region.buffOffset, length);
                        } else {
                          pixels = pixelBufferPick(buffer, gpuTexture.format, region.buffOffset, stride, extent);
                        }
                        if (!isCompressed) {
                          gl.texSubImage2D(WebGLConstants.TEXTURE_CUBE_MAP_POSITIVE_X + f, mipLevel, offset.x, offset.y, destWidth, destHeight, gpuTexture.glFormat, gpuTexture.glType, pixels);
                        } else if (gpuTexture.glInternalFmt !== WebGL2EXT.COMPRESSED_RGB_ETC1_WEBGL) {
                          gl.compressedTexSubImage2D(WebGLConstants.TEXTURE_CUBE_MAP_POSITIVE_X + f, mipLevel, offset.x, offset.y, destWidth, destHeight, gpuTexture.glFormat, pixels);
                        } else {
                          gl.compressedTexImage2D(WebGLConstants.TEXTURE_CUBE_MAP_POSITIVE_X + f, mipLevel, gpuTexture.glInternalFmt, destWidth, destHeight, 0, pixels);
                        }
                      }
                    }
                    break;
                  }
                default:
                  {
                    errorID(16327);
                  }
              }
              if (gpuTexture.flags & TextureFlagBit.GEN_MIPMAP) {
                gl.generateMipmap(gpuTexture.glTarget);
              }
            }
            function WebGL2CmdFuncCopyTextureToBuffers(device, gpuTexture, buffers, regions) {
              const {
                gl
              } = device;
              const cache = device.getStateCache();
              const framebuffer = gl.createFramebuffer();
              gl.bindFramebuffer(WebGLConstants.FRAMEBUFFER, framebuffer);
              let x = 0;
              let y = 0;
              let w = 1;
              let h = 1;
              switch (gpuTexture.glTarget) {
                case WebGLConstants.TEXTURE_2D:
                  {
                    for (let k = 0; k < regions.length; k++) {
                      const region = regions[k];
                      gl.framebufferTexture2D(WebGLConstants.FRAMEBUFFER, WebGLConstants.COLOR_ATTACHMENT0, gpuTexture.glTarget, gpuTexture.glTexture, region.texSubres.mipLevel);
                      x = region.texOffset.x;
                      y = region.texOffset.y;
                      w = region.texExtent.width;
                      h = region.texExtent.height;
                      gl.readPixels(x, y, w, h, gpuTexture.glFormat, gpuTexture.glType, buffers[k]);
                    }
                    break;
                  }
                default:
                  {
                    errorID(16399);
                  }
              }
              gl.bindFramebuffer(WebGLConstants.FRAMEBUFFER, null);
              cache.glFramebuffer = null;
              gl.deleteFramebuffer(framebuffer);
            }
            function bindDrawFramebuffer(gl, framebuffer, cache) {
              gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, framebuffer);
              cache.glFramebuffer = framebuffer;
            }
            function WebGL2CmdFuncBlitTexture(device, src, dst, regions, filter) {
              const {
                gl
              } = device;
              const cache = device.getStateCache();
              const blitManager = device.blitManager;
              if (!blitManager) {
                return;
              }
              const glFilter = filter === Filter.LINEAR || filter === Filter.ANISOTROPIC ? WebGLConstants.LINEAR : WebGLConstants.NEAREST;
              const srcFramebuffer = blitManager.srcFramebuffer;
              const dstFramebuffer = blitManager.dstFramebuffer;
              const origReadFBO = cache.glReadFramebuffer;
              const origDrawFBO = cache.glFramebuffer;
              let srcMip = regions[0].srcSubres.mipLevel;
              let dstMip = regions[0].dstSubres.mipLevel;
              const blitInfo = formatInfo => {
                let mask = 0;
                let attachment = WebGLConstants.COLOR_ATTACHMENT0;
                if (formatInfo.hasStencil) {
                  attachment = WebGLConstants.DEPTH_STENCIL_ATTACHMENT;
                } else if (formatInfo.hasDepth) {
                  attachment = WebGLConstants.DEPTH_ATTACHMENT;
                }
                if (formatInfo.hasDepth || formatInfo.hasStencil) {
                  if (formatInfo.hasDepth) {
                    mask |= WebGLConstants.DEPTH_BUFFER_BIT;
                  }
                  if (formatInfo.hasStencil) {
                    mask |= WebGLConstants.STENCIL_BUFFER_BIT;
                  }
                } else {
                  mask |= WebGLConstants.COLOR_BUFFER_BIT;
                }
                return {
                  mask,
                  attachment
                };
              };
              const regionIndices = regions.map((_, i) => i);
              regionIndices.sort((a, b) => regions[a].srcSubres.mipLevel - regions[b].srcSubres.mipLevel);
              const {
                mask: srcMask,
                attachment: srcAttachment
              } = blitInfo(FormatInfos[src.format]);
              const {
                mask: dstMask,
                attachment: dstAttachment
              } = blitInfo(FormatInfos[dst.format]);
              if (cache.glReadFramebuffer !== srcFramebuffer) {
                gl.bindFramebuffer(WebGLConstants.READ_FRAMEBUFFER, srcFramebuffer);
                cache.glReadFramebuffer = srcFramebuffer;
              }
              if (src.glTexture) {
                gl.framebufferTexture2D(WebGLConstants.READ_FRAMEBUFFER, srcAttachment, src.glTarget, src.glTexture, srcMip);
              } else {
                gl.framebufferRenderbuffer(WebGLConstants.READ_FRAMEBUFFER, srcAttachment, WebGLConstants.RENDERBUFFER, src.glRenderbuffer);
              }
              const status = gl.checkFramebufferStatus(gl.READ_FRAMEBUFFER);
              if (status !== gl.FRAMEBUFFER_COMPLETE) {
                warnID(16318);
              }
              const isSwapchain = dst.isSwapchainTexture;
              if (isSwapchain) {
                bindDrawFramebuffer(gl, null, cache);
              } else {
                if (cache.glFramebuffer !== dstFramebuffer) {
                  bindDrawFramebuffer(gl, dstFramebuffer, cache);
                }
                if (dst.glTexture) {
                  gl.framebufferTexture2D(gl.DRAW_FRAMEBUFFER, dstAttachment, dst.glTarget, dst.glTexture, dstMip);
                } else {
                  gl.framebufferRenderbuffer(gl.DRAW_FRAMEBUFFER, dstAttachment, gl.RENDERBUFFER, dst.glRenderbuffer);
                }
              }
              for (let i = 0; i < regionIndices.length; i++) {
                const region = regions[regionIndices[i]];
                if (src.glTexture && srcMip !== region.srcSubres.mipLevel) {
                  srcMip = region.srcSubres.mipLevel;
                  gl.framebufferTexture2D(WebGLConstants.READ_FRAMEBUFFER, srcAttachment, src.glTarget, src.glTexture, srcMip);
                }
                if (dst.glTexture && dstMip !== region.dstSubres.mipLevel && !isSwapchain) {
                  dstMip = region.dstSubres.mipLevel;
                  gl.framebufferTexture2D(WebGLConstants.DRAW_FRAMEBUFFER, dstAttachment, dst.glTarget, dst.glTexture, dstMip);
                }
                gl.blitFramebuffer(region.srcOffset.x, region.srcOffset.y, region.srcOffset.x + region.srcExtent.width, region.srcOffset.y + region.srcExtent.height, region.dstOffset.x, region.dstOffset.y, region.dstOffset.x + region.dstExtent.width, region.dstOffset.y + region.dstExtent.height, srcMask, glFilter);
              }
              if (cache.glReadFramebuffer !== origReadFBO) {
                gl.bindFramebuffer(WebGLConstants.READ_FRAMEBUFFER, origReadFBO);
                cache.glReadFramebuffer = origReadFBO;
              }
              if (cache.glFramebuffer !== origDrawFBO) {
                gl.bindFramebuffer(WebGLConstants.DRAW_FRAMEBUFFER, origDrawFBO);
                cache.glFramebuffer = origDrawFBO;
              }
            }

            const WebGL2IndirectDrawInfosEnums = {
              DEFAULT_CAPACITY: 4
            };
            class WebGL2IndirectDrawInfos {
              constructor() {
                this.counts = undefined;
                this.offsets = undefined;
                this.instances = undefined;
                this.drawCount = 0;
                this.drawByIndex = false;
                this.instancedDraw = false;
                this.byteOffsets = undefined;
                this._capacity = WebGL2IndirectDrawInfosEnums.DEFAULT_CAPACITY;
                this.counts = new Int32Array(WebGL2IndirectDrawInfosEnums.DEFAULT_CAPACITY);
                this.offsets = new Int32Array(WebGL2IndirectDrawInfosEnums.DEFAULT_CAPACITY);
                this.instances = new Int32Array(WebGL2IndirectDrawInfosEnums.DEFAULT_CAPACITY);
                this.byteOffsets = new Int32Array(WebGL2IndirectDrawInfosEnums.DEFAULT_CAPACITY);
              }
              clearDraws() {
                this.drawCount = 0;
                this.drawByIndex = false;
                this.instancedDraw = false;
              }
              setDrawInfo(idx, info) {
                this._ensureCapacity(idx);
                this.drawByIndex = info.indexCount > 0;
                this.instancedDraw = !!info.instanceCount;
                this.drawCount = Math.max(idx + 1, this.drawCount);
                if (this.drawByIndex) {
                  this.counts[idx] = info.indexCount;
                  this.offsets[idx] = info.firstIndex;
                } else {
                  this.counts[idx] = info.vertexCount;
                  this.offsets[idx] = info.firstVertex;
                }
                this.instances[idx] = Math.max(1, info.instanceCount);
              }
              _ensureCapacity(target) {
                if (this._capacity > target) return;
                this._capacity = nextPow2(target);
                const counts = new Int32Array(this._capacity);
                const offsets = new Int32Array(this._capacity);
                const instances = new Int32Array(this._capacity);
                this.byteOffsets = new Int32Array(this._capacity);
                counts.set(this.counts);
                offsets.set(this.offsets);
                instances.set(this.instances);
                this.counts = counts;
                this.offsets = offsets;
                this.instances = instances;
              }
            }
            class IWebGL2BlitManager {
              get srcFramebuffer() {
                return this._srcFramebuffer;
              }
              get dstFramebuffer() {
                return this._dstFramebuffer;
              }
              constructor() {
                this._srcFramebuffer = undefined;
                this._dstFramebuffer = undefined;
                const {
                  gl
                } = WebGL2DeviceManager.instance;
                this._srcFramebuffer = gl.createFramebuffer();
                this._dstFramebuffer = gl.createFramebuffer();
              }
              destroy() {
                const {
                  gl
                } = WebGL2DeviceManager.instance;
                gl.deleteFramebuffer(this._srcFramebuffer);
                gl.deleteFramebuffer(this._dstFramebuffer);
              }
            }

            class WebGL2Buffer extends Buffer {
              constructor() {
                super();
                this._gpuBuffer = null;
              }
              getGpuBuffer() {
                return this._gpuBuffer;
              }
              initialize(info) {
                if ('buffer' in info) {
                  this._isBufferView = true;
                  const buffer = info.buffer;
                  this._usage = buffer.usage;
                  this._memUsage = buffer.memUsage;
                  this._size = this._stride = info.range;
                  this._count = 1;
                  this._flags = buffer.flags;
                  this._gpuBuffer = {
                    usage: this._usage,
                    memUsage: this._memUsage,
                    size: this._size,
                    stride: this._stride,
                    buffer: null,
                    indirects: buffer.getGpuBuffer().indirects,
                    glTarget: buffer.getGpuBuffer().glTarget,
                    glBuffer: buffer.getGpuBuffer().glBuffer,
                    glOffset: info.offset
                  };
                } else {
                  this._usage = info.usage;
                  this._memUsage = info.memUsage;
                  this._size = info.size;
                  this._stride = Math.max(info.stride || this._size, 1);
                  this._count = this._size / this._stride;
                  this._flags = info.flags;
                  this._gpuBuffer = {
                    usage: this._usage,
                    memUsage: this._memUsage,
                    size: this._size,
                    stride: this._stride,
                    buffer: null,
                    indirects: new WebGL2IndirectDrawInfos(),
                    glTarget: 0,
                    glBuffer: null,
                    glOffset: 0
                  };
                  WebGL2CmdFuncCreateBuffer(WebGL2DeviceManager.instance, this._gpuBuffer);
                  WebGL2DeviceManager.instance.memoryStatus.bufferSize += this._size;
                }
              }
              destroy() {
                if (this._gpuBuffer) {
                  if (!this._isBufferView) {
                    WebGL2CmdFuncDestroyBuffer(WebGL2DeviceManager.instance, this._gpuBuffer);
                    WebGL2DeviceManager.instance.memoryStatus.bufferSize -= this._size;
                  }
                  this._gpuBuffer = null;
                }
              }
              resize(size) {
                if (this._isBufferView) {
                  warnID(16379);
                  return;
                }
                const oldSize = this._size;
                if (oldSize === size) {
                  return;
                }
                this._size = size;
                this._count = this._size / this._stride;
                if (this._gpuBuffer) {
                  this._gpuBuffer.size = size;
                  if (size > 0) {
                    WebGL2CmdFuncResizeBuffer(WebGL2DeviceManager.instance, this._gpuBuffer);
                    WebGL2DeviceManager.instance.memoryStatus.bufferSize -= oldSize;
                    WebGL2DeviceManager.instance.memoryStatus.bufferSize += size;
                  }
                }
              }
              update(buffer, size) {
                if (this._isBufferView) {
                  warnID(16380);
                  return;
                }
                let buffSize;
                if (size !== undefined) {
                  buffSize = size;
                } else if (this._usage & BufferUsageBit.INDIRECT) {
                  buffSize = 0;
                } else {
                  buffSize = buffer.byteLength;
                }
                WebGL2CmdFuncUpdateBuffer(WebGL2DeviceManager.instance, this._gpuBuffer, buffer, 0, buffSize);
              }
            }

            class WebGL2CommandBuffer extends CommandBuffer {
              constructor() {
                super();
                this._isInRenderPass = false;
                this._curGPUPipelineState = null;
                this._curGPUDescriptorSets = [];
                this._curGPUInputAssembler = null;
                this._curDynamicOffsets = Array(8).fill(0);
                this._curDynamicStates = new DynamicStates();
                this._isStateInvalid = false;
              }
              initialize(info) {
                this._type = info.type;
                this._queue = info.queue;
                const setCount = WebGL2DeviceManager.instance.bindingMappings.blockOffsets.length;
                for (let i = 0; i < setCount; i++) {
                  this._curGPUDescriptorSets.push(null);
                }
              }
              destroy() {}
              begin(renderPass, subpass, frameBuffer) {
                this._curGPUPipelineState = null;
                this._curGPUInputAssembler = null;
                this._curGPUDescriptorSets.length = 0;
                this._numDrawCalls = 0;
                this._numInstances = 0;
                this._numTris = 0;
              }
              end() {
                if (this._isStateInvalid) {
                  this.bindStates();
                }
                this._isInRenderPass = false;
              }
              beginRenderPass(renderPass, framebuffer, renderArea, clearColors, clearDepth, clearStencil) {
                errorID(16401);
                this._isInRenderPass = true;
              }
              endRenderPass() {
                this._isInRenderPass = false;
              }
              bindPipelineState(pipelineState) {
                const gpuPipelineState = pipelineState.gpuPipelineState;
                if (gpuPipelineState !== this._curGPUPipelineState) {
                  this._curGPUPipelineState = gpuPipelineState;
                  this._isStateInvalid = true;
                }
              }
              bindDescriptorSet(set, descriptorSet, dynamicOffsets) {
                const gpuDescriptorSets = descriptorSet.gpuDescriptorSet;
                if (gpuDescriptorSets !== this._curGPUDescriptorSets[set]) {
                  this._curGPUDescriptorSets[set] = gpuDescriptorSets;
                  this._isStateInvalid = true;
                }
                if (dynamicOffsets) {
                  var _this$_curGPUPipeline;
                  const gpuPipelineLayout = (_this$_curGPUPipeline = this._curGPUPipelineState) == null ? undefined : _this$_curGPUPipeline.gpuPipelineLayout;
                  if (gpuPipelineLayout) {
                    const offsets = this._curDynamicOffsets;
                    const idx = gpuPipelineLayout.dynamicOffsetOffsets[set];
                    for (let i = 0; i < dynamicOffsets.length; i++) offsets[idx + i] = dynamicOffsets[i];
                    this._isStateInvalid = true;
                  }
                }
              }
              bindInputAssembler(inputAssembler) {
                const gpuInputAssembler = inputAssembler.gpuInputAssembler;
                this._curGPUInputAssembler = gpuInputAssembler;
                this._isStateInvalid = true;
              }
              setViewport(viewport) {
                const cache = this._curDynamicStates.viewport;
                if (cache.left !== viewport.left || cache.top !== viewport.top || cache.width !== viewport.width || cache.height !== viewport.height || cache.minDepth !== viewport.minDepth || cache.maxDepth !== viewport.maxDepth) {
                  cache.left = viewport.left;
                  cache.top = viewport.top;
                  cache.width = viewport.width;
                  cache.height = viewport.height;
                  cache.minDepth = viewport.minDepth;
                  cache.maxDepth = viewport.maxDepth;
                  this._isStateInvalid = true;
                }
              }
              setScissor(scissor) {
                const cache = this._curDynamicStates.scissor;
                if (cache.x !== scissor.x || cache.y !== scissor.y || cache.width !== scissor.width || cache.height !== scissor.height) {
                  cache.x = scissor.x;
                  cache.y = scissor.y;
                  cache.width = scissor.width;
                  cache.height = scissor.height;
                  this._isStateInvalid = true;
                }
              }
              setLineWidth(lineWidth) {
                if (this._curDynamicStates.lineWidth !== lineWidth) {
                  this._curDynamicStates.lineWidth = lineWidth;
                  this._isStateInvalid = true;
                }
              }
              setDepthBias(depthBiasConstantFactor, depthBiasClamp, depthBiasSlopeFactor) {
                const cache = this._curDynamicStates;
                if (cache.depthBiasConstant !== depthBiasConstantFactor || cache.depthBiasClamp !== depthBiasClamp || cache.depthBiasSlope !== depthBiasSlopeFactor) {
                  cache.depthBiasConstant = depthBiasConstantFactor;
                  cache.depthBiasClamp = depthBiasClamp;
                  cache.depthBiasSlope = depthBiasSlopeFactor;
                  this._isStateInvalid = true;
                }
              }
              setBlendConstants(blendConstants) {
                const cache = this._curDynamicStates.blendConstant;
                if (cache.x !== blendConstants.x || cache.y !== blendConstants.y || cache.z !== blendConstants.z || cache.w !== blendConstants.w) {
                  cache.copy(blendConstants);
                  this._isStateInvalid = true;
                }
              }
              setDepthBound(minDepthBounds, maxDepthBounds) {
                const cache = this._curDynamicStates;
                if (cache.depthMinBounds !== minDepthBounds || cache.depthMaxBounds !== maxDepthBounds) {
                  cache.depthMinBounds = minDepthBounds;
                  cache.depthMaxBounds = maxDepthBounds;
                  this._isStateInvalid = true;
                }
              }
              setStencilWriteMask(face, writeMask) {
                const front = this._curDynamicStates.stencilStatesFront;
                const back = this._curDynamicStates.stencilStatesBack;
                if (face & StencilFace.FRONT) {
                  if (front.writeMask !== writeMask) {
                    front.writeMask = writeMask;
                    this._isStateInvalid = true;
                  }
                }
                if (face & StencilFace.BACK) {
                  if (back.writeMask !== writeMask) {
                    back.writeMask = writeMask;
                    this._isStateInvalid = true;
                  }
                }
              }
              setStencilCompareMask(face, reference, compareMask) {
                const front = this._curDynamicStates.stencilStatesFront;
                const back = this._curDynamicStates.stencilStatesBack;
                if (face & StencilFace.FRONT) {
                  if (front.compareMask !== compareMask || front.reference !== reference) {
                    front.reference = reference;
                    front.compareMask = compareMask;
                    this._isStateInvalid = true;
                  }
                }
                if (face & StencilFace.BACK) {
                  if (back.compareMask !== compareMask || back.reference !== reference) {
                    back.reference = reference;
                    back.compareMask = compareMask;
                    this._isStateInvalid = true;
                  }
                }
              }
              draw(infoOrAssembler) {
                errorID(16328);
              }
              updateBuffer(buffer, data, size) {
                errorID(16329);
              }
              copyBuffersToTexture(buffers, texture, regions) {
                errorID(16330);
              }
              execute(cmdBuffs, count) {
                errorID(16402);
              }
              pipelineBarrier(GeneralBarrier, bufferBarriers, buffers, textureBarriers, textures) {}
              bindStates() {
                errorID(16401);
                this._isStateInvalid = false;
              }
              blitTexture(srcTexture, dstTexture, regions, filter) {
                errorID(16401);
              }
            }

            class WebGL2Framebuffer extends Framebuffer {
              constructor() {
                super();
                this._gpuFramebuffer = null;
                this._gpuColorViews = [];
                this._gpuDepthStencilView = undefined;
              }
              getGpuFramebuffer() {
                return this._gpuFramebuffer;
              }
              get needRebuild() {
                const gpuFramebuffer = this.getGpuFramebuffer();
                if (gpuFramebuffer) {
                  var _gpuFramebuffer$gpuDe;
                  for (let i = 0; i < gpuFramebuffer.gpuColorViews.length; i++) {
                    if (gpuFramebuffer.gpuColorViews[i].gpuTexture.glTexture !== this._gpuColorViews[i]) {
                      return true;
                    }
                  }
                  if (((_gpuFramebuffer$gpuDe = gpuFramebuffer.gpuDepthStencilView) == null ? undefined : _gpuFramebuffer$gpuDe.gpuTexture.glTexture) !== this._gpuDepthStencilView) {
                    return true;
                  }
                }
                return false;
              }
              initialize(info) {
                var _this$_gpuFramebuffer;
                this._renderPass = info.renderPass;
                this._colorTextures = info.colorTextures || [];
                this._depthStencilTexture = info.depthStencilTexture || null;
                const gpuColorViews = [];
                for (let i = 0; i < info.colorTextures.length; i++) {
                  const colorTexture = info.colorTextures[i];
                  if (colorTexture) {
                    gpuColorViews.push(colorTexture.gpuTextureView);
                  }
                }
                let gpuDepthStencilView = null;
                if (info.depthStencilTexture) {
                  gpuDepthStencilView = info.depthStencilTexture.gpuTextureView;
                }
                let width = Number.MAX_SAFE_INTEGER;
                let height = Number.MAX_SAFE_INTEGER;
                this._gpuFramebuffer = {
                  gpuRenderPass: info.renderPass.getGpuRenderPass(),
                  gpuColorViews,
                  gpuDepthStencilView,
                  glFramebuffer: null,
                  isOffscreen: true,
                  get width() {
                    if (this.gpuColorViews.length > 0) {
                      return this.gpuColorViews[0].gpuTexture.width;
                    } else if (this.gpuDepthStencilView) {
                      return this.gpuDepthStencilView.gpuTexture.width;
                    }
                    return width;
                  },
                  set width(val) {
                    width = val;
                  },
                  get height() {
                    if (this.gpuColorViews.length > 0) {
                      return this.gpuColorViews[0].gpuTexture.height;
                    } else if (this.gpuDepthStencilView) {
                      return this.gpuDepthStencilView.gpuTexture.height;
                    }
                    return height;
                  },
                  set height(val) {
                    height = val;
                  }
                };
                WebGL2CmdFuncCreateFramebuffer(WebGL2DeviceManager.instance, this._gpuFramebuffer);
                this._gpuFramebuffer.gpuColorViews.forEach(tex => this._gpuColorViews.push(tex.gpuTexture.glTexture));
                this._gpuDepthStencilView = (_this$_gpuFramebuffer = this._gpuFramebuffer.gpuDepthStencilView) == null ? undefined : _this$_gpuFramebuffer.gpuTexture.glTexture;
                this._width = this._gpuFramebuffer.width;
                this._height = this._gpuFramebuffer.height;
              }
              destroy() {
                if (this._gpuFramebuffer) {
                  WebGL2CmdFuncDestroyFramebuffer(WebGL2DeviceManager.instance, this._gpuFramebuffer);
                  this._gpuFramebuffer = null;
                  this._gpuColorViews.length = 0;
                  this._gpuDepthStencilView = null;
                }
              }
            }

            class WebGL2InputAssembler extends InputAssembler {
              constructor() {
                super();
                this._gpuInputAssembler = null;
              }
              get gpuInputAssembler() {
                return this._gpuInputAssembler;
              }
              initialize(info) {
                if (info.vertexBuffers.length === 0) {
                  errorID(16331);
                  return;
                }
                this._attributes = info.attributes;
                this._attributesHash = this.computeAttributesHash();
                this._vertexBuffers = info.vertexBuffers;
                if (info.indexBuffer) {
                  this._indexBuffer = info.indexBuffer;
                  this._drawInfo.indexCount = this._indexBuffer.size / this._indexBuffer.stride;
                  this._drawInfo.firstIndex = 0;
                } else {
                  const vertBuff = this._vertexBuffers[0];
                  this._drawInfo.vertexCount = vertBuff.size / vertBuff.stride;
                  this._drawInfo.firstVertex = 0;
                  this._drawInfo.vertexOffset = 0;
                }
                this._drawInfo.instanceCount = 0;
                this._drawInfo.firstInstance = 0;
                this._indirectBuffer = info.indirectBuffer || null;
                const gpuVertexBuffers = new Array(info.vertexBuffers.length);
                for (let i = 0; i < info.vertexBuffers.length; ++i) {
                  const vb = info.vertexBuffers[i];
                  if (vb.getGpuBuffer()) {
                    gpuVertexBuffers[i] = vb.getGpuBuffer();
                  }
                }
                let gpuIndexBuffer = null;
                let glIndexType = 0;
                if (info.indexBuffer) {
                  gpuIndexBuffer = info.indexBuffer.getGpuBuffer();
                  if (gpuIndexBuffer) {
                    switch (gpuIndexBuffer.stride) {
                      case 1:
                        glIndexType = WebGLConstants.UNSIGNED_BYTE;
                        break;
                      case 2:
                        glIndexType = WebGLConstants.UNSIGNED_SHORT;
                        break;
                      case 4:
                        glIndexType = WebGLConstants.UNSIGNED_INT;
                        break;
                      default:
                        {
                          errorID(16332);
                        }
                    }
                  }
                }
                let gpuIndirectBuffer = null;
                if (info.indirectBuffer) {
                  gpuIndirectBuffer = info.indirectBuffer.getGpuBuffer();
                }
                this._gpuInputAssembler = {
                  attributes: info.attributes,
                  gpuVertexBuffers,
                  gpuIndexBuffer,
                  gpuIndirectBuffer,
                  glAttribs: [],
                  glIndexType,
                  glVAOs: new Map()
                };
                WebGL2CmdFuncCreateInputAssember(WebGL2DeviceManager.instance, this._gpuInputAssembler);
              }
              destroy() {
                const device = WebGL2DeviceManager.instance;
                if (this._gpuInputAssembler && device.extensions.useVAO) {
                  WebGL2CmdFuncDestroyInputAssembler(device, this._gpuInputAssembler);
                }
                this._gpuInputAssembler = null;
              }
            }

            class WebGL2DescriptorSetLayout extends DescriptorSetLayout {
              getGpuDescriptorSetLayout() {
                return this._gpuDescriptorSetLayout;
              }
              constructor() {
                super();
                this._gpuDescriptorSetLayout = null;
              }
              initialize(info) {
                Array.prototype.push.apply(this._bindings, info.bindings);
                let descriptorCount = 0;
                let maxBinding = -1;
                const flattenedIndices = [];
                for (let i = 0; i < this._bindings.length; i++) {
                  const binding = this._bindings[i];
                  flattenedIndices.push(descriptorCount);
                  descriptorCount += binding.count;
                  if (binding.binding > maxBinding) maxBinding = binding.binding;
                }
                this._bindingIndices = Array(maxBinding + 1).fill(-1);
                const descriptorIndices = this._descriptorIndices = Array(maxBinding + 1).fill(-1);
                for (let i = 0; i < this._bindings.length; i++) {
                  const binding = this._bindings[i];
                  this._bindingIndices[binding.binding] = i;
                  descriptorIndices[binding.binding] = flattenedIndices[i];
                }
                const dynamicBindings = [];
                for (let i = 0; i < this._bindings.length; i++) {
                  const binding = this._bindings[i];
                  if (binding.descriptorType & DESCRIPTOR_DYNAMIC_TYPE) {
                    for (let j = 0; j < binding.count; j++) {
                      dynamicBindings.push(binding.binding);
                    }
                  }
                }
                this._gpuDescriptorSetLayout = {
                  bindings: this._bindings,
                  dynamicBindings,
                  descriptorIndices,
                  descriptorCount
                };
              }
              destroy() {
                this._bindings.length = 0;
              }
            }

            class WebGL2PipelineLayout extends PipelineLayout {
              constructor() {
                super();
                this._gpuPipelineLayout = null;
              }
              getGpuPipelineLayout() {
                return this._gpuPipelineLayout;
              }
              initialize(info) {
                Array.prototype.push.apply(this._setLayouts, info.setLayouts);
                const dynamicOffsetIndices = [];
                const gpuSetLayouts = [];
                let dynamicOffsetCount = 0;
                const dynamicOffsetOffsets = [];
                for (let i = 0; i < this._setLayouts.length; i++) {
                  const setLayout = this._setLayouts[i];
                  const gpuDescriptorSetLayout = setLayout.getGpuDescriptorSetLayout();
                  const dynamicBindings = gpuDescriptorSetLayout.dynamicBindings;
                  const indices = Array(setLayout.bindingIndices.length).fill(-1);
                  for (let j = 0; j < dynamicBindings.length; j++) {
                    const binding = dynamicBindings[j];
                    if (indices[binding] < 0) indices[binding] = dynamicOffsetCount + j;
                  }
                  gpuSetLayouts.push(gpuDescriptorSetLayout);
                  dynamicOffsetIndices.push(indices);
                  dynamicOffsetOffsets.push(dynamicOffsetCount);
                  dynamicOffsetCount += dynamicBindings.length;
                }
                this._gpuPipelineLayout = {
                  gpuSetLayouts,
                  dynamicOffsetIndices,
                  dynamicOffsetCount,
                  dynamicOffsetOffsets
                };
              }
              destroy() {
                this._setLayouts.length = 0;
              }
            }

            const WebGLPrimitives = [WebGLConstants.POINTS, WebGLConstants.LINES, WebGLConstants.LINE_STRIP, WebGLConstants.LINE_LOOP, WebGLConstants.NONE, WebGLConstants.NONE, WebGLConstants.NONE, WebGLConstants.TRIANGLES, WebGLConstants.TRIANGLE_STRIP, WebGLConstants.TRIANGLE_FAN, WebGLConstants.NONE, WebGLConstants.NONE, WebGLConstants.NONE, WebGLConstants.NONE];
            class WebGL2PipelineState extends PipelineState {
              constructor() {
                super();
                this._gpuPipelineState = null;
              }
              get gpuPipelineState() {
                return this._gpuPipelineState;
              }
              initialize(info) {
                this._primitive = info.primitive;
                this._shader = info.shader;
                this._pipelineLayout = info.pipelineLayout;
                const bs = this._bs;
                if (info.blendState) {
                  const bsInfo = info.blendState;
                  const {
                    targets
                  } = bsInfo;
                  if (targets) {
                    targets.forEach((t, i) => {
                      bs.setTarget(i, t);
                    });
                  }
                  if (bsInfo.isA2C !== undefined) {
                    bs.isA2C = bsInfo.isA2C;
                  }
                  if (bsInfo.isIndepend !== undefined) {
                    bs.isIndepend = bsInfo.isIndepend;
                  }
                  if (bsInfo.blendColor !== undefined) {
                    bs.blendColor = bsInfo.blendColor;
                  }
                }
                Object.assign(this._rs, info.rasterizerState);
                Object.assign(this._dss, info.depthStencilState);
                this._is = info.inputState;
                this._renderPass = info.renderPass;
                this._dynamicStates = info.dynamicStates;
                const dynamicStates = [];
                for (let i = 0; i < 31; i++) {
                  if (this._dynamicStates & 1 << i) {
                    dynamicStates.push(1 << i);
                  }
                }
                this._gpuPipelineState = {
                  glPrimitive: WebGLPrimitives[info.primitive],
                  gpuShader: info.shader.gpuShader,
                  gpuPipelineLayout: info.pipelineLayout.getGpuPipelineLayout(),
                  rs: info.rasterizerState,
                  dss: info.depthStencilState,
                  bs: info.blendState,
                  gpuRenderPass: info.renderPass.getGpuRenderPass(),
                  dynamicStates
                };
              }
              destroy() {
                this._gpuPipelineState = null;
              }
            }

            let currGPUFBO;
            const textureBlit = new TextureBlit();
            class WebGL2PrimaryCommandBuffer extends WebGL2CommandBuffer {
              constructor() {
                super();
              }
              beginRenderPass(renderPass, framebuffer, renderArea, clearColors, clearDepth, clearStencil) {
                currGPUFBO = framebuffer.getGpuFramebuffer();
                WebGL2CmdFuncBeginRenderPass(WebGL2DeviceManager.instance, renderPass.getGpuRenderPass(), currGPUFBO, renderArea, clearColors, clearDepth, clearStencil);
                this._isInRenderPass = true;
              }
              endRenderPass() {
                super.endRenderPass();
                if (currGPUFBO) {
                  const colorViews = currGPUFBO.gpuColorViews;
                  for (const colorView of colorViews) {
                    if (colorView.gpuTexture.resolveTex) {
                      textureBlit.srcExtent.width = currGPUFBO.width;
                      textureBlit.srcExtent.height = currGPUFBO.height;
                      textureBlit.dstExtent.width = currGPUFBO.width;
                      textureBlit.dstExtent.height = currGPUFBO.height;
                      WebGL2CmdFuncBlitTexture(WebGL2DeviceManager.instance, colorView.gpuTexture, colorView.gpuTexture.resolveTex, [textureBlit], Filter.LINEAR);
                    }
                  }
                }
              }
              draw(infoOrAssembler) {
                if (this._isInRenderPass) {
                  if (this._isStateInvalid) {
                    this.bindStates();
                  }
                  const info = 'drawInfo' in infoOrAssembler ? infoOrAssembler.drawInfo : infoOrAssembler;
                  WebGL2CmdFuncDraw(WebGL2DeviceManager.instance, info);
                  ++this._numDrawCalls;
                  this._numInstances += info.instanceCount;
                  const indexCount = info.indexCount || info.vertexCount;
                  if (this._curGPUPipelineState) {
                    const glPrimitive = this._curGPUPipelineState.glPrimitive;
                    switch (glPrimitive) {
                      case 0x0004:
                        {
                          this._numTris += indexCount / 3 * Math.max(info.instanceCount, 1);
                          break;
                        }
                      case 0x0005:
                      case 0x0006:
                        {
                          this._numTris += (indexCount - 2) * Math.max(info.instanceCount, 1);
                          break;
                        }
                    }
                  }
                } else {
                  errorID(16328);
                }
              }
              setViewport(viewport) {
                const {
                  gl
                } = WebGL2DeviceManager.instance;
                const cache = WebGL2DeviceManager.instance.getStateCache();
                if (cache.viewport.left !== viewport.left || cache.viewport.top !== viewport.top || cache.viewport.width !== viewport.width || cache.viewport.height !== viewport.height) {
                  gl.viewport(viewport.left, viewport.top, viewport.width, viewport.height);
                  cache.viewport.left = viewport.left;
                  cache.viewport.top = viewport.top;
                  cache.viewport.width = viewport.width;
                  cache.viewport.height = viewport.height;
                }
              }
              setScissor(scissor) {
                const {
                  gl
                } = WebGL2DeviceManager.instance;
                const cache = WebGL2DeviceManager.instance.getStateCache();
                if (cache.scissorRect.x !== scissor.x || cache.scissorRect.y !== scissor.y || cache.scissorRect.width !== scissor.width || cache.scissorRect.height !== scissor.height) {
                  gl.scissor(scissor.x, scissor.y, scissor.width, scissor.height);
                  cache.scissorRect.x = scissor.x;
                  cache.scissorRect.y = scissor.y;
                  cache.scissorRect.width = scissor.width;
                  cache.scissorRect.height = scissor.height;
                }
              }
              updateBuffer(buffer, data, size) {
                if (!this._isInRenderPass) {
                  const gpuBuffer = buffer.getGpuBuffer();
                  if (gpuBuffer) {
                    let buffSize;
                    if (size !== undefined) {
                      buffSize = size;
                    } else if (buffer.usage & BufferUsageBit.INDIRECT) {
                      buffSize = 0;
                    } else {
                      buffSize = data.byteLength;
                    }
                    WebGL2CmdFuncUpdateBuffer(WebGL2DeviceManager.instance, gpuBuffer, data, 0, buffSize);
                  }
                } else {
                  errorID(16329);
                }
              }
              copyBuffersToTexture(buffers, texture, regions) {
                if (!this._isInRenderPass) {
                  const gpuTexture = texture.gpuTexture;
                  if (gpuTexture) {
                    WebGL2CmdFuncCopyBuffersToTexture(WebGL2DeviceManager.instance, buffers, gpuTexture, regions);
                  }
                } else {
                  errorID(16330);
                }
              }
              execute(cmdBuffs, count) {
                errorID(16402);
              }
              bindStates() {
                WebGL2CmdFuncBindStates(WebGL2DeviceManager.instance, this._curGPUPipelineState, this._curGPUInputAssembler, this._curGPUDescriptorSets, this._curDynamicOffsets, this._curDynamicStates);
                this._isStateInvalid = false;
              }
              blitTexture(srcTexture, dstTexture, regions, filter) {
                const gpuTextureSrc = srcTexture.gpuTexture;
                const gpuTextureDst = dstTexture.gpuTexture;
                WebGL2CmdFuncBlitTexture(WebGL2DeviceManager.instance, gpuTextureSrc, gpuTextureDst, regions, filter);
              }
            }

            class WebGL2Queue extends Queue {
              constructor() {
                super();
                this.numDrawCalls = 0;
                this.numInstances = 0;
                this.numTris = 0;
              }
              initialize(info) {
                this._type = info.type;
              }
              destroy() {}
              submit(cmdBuffs) {
                for (let i = 0; i < cmdBuffs.length; i++) {
                  const cmdBuff = cmdBuffs[i];
                  this.numDrawCalls += cmdBuff.numDrawCalls;
                  this.numInstances += cmdBuff.numInstances;
                  this.numTris += cmdBuff.numTris;
                }
              }
              clear() {
                this.numDrawCalls = 0;
                this.numInstances = 0;
                this.numTris = 0;
              }
            }

            class WebGL2RenderPass extends RenderPass {
              constructor() {
                super();
                this._gpuRenderPass = null;
              }
              getGpuRenderPass() {
                return this._gpuRenderPass;
              }
              initialize(info) {
                this._colorInfos = info.colorAttachments;
                this._depthStencilInfo = info.depthStencilAttachment;
                this._subpasses = info.subpasses;
                this._gpuRenderPass = {
                  colorAttachments: this._colorInfos,
                  depthStencilAttachment: this._depthStencilInfo
                };
                this._hash = this.computeHash();
              }
              destroy() {
                this._gpuRenderPass = null;
              }
            }

            class WebGL2Sampler extends Sampler {
              get gpuSampler() {
                return this._gpuSampler;
              }
              constructor(info, hash) {
                super(info, hash);
                this._gpuSampler = null;
                this._gpuSampler = {
                  glSamplers: new Map(),
                  minFilter: this._info.minFilter,
                  magFilter: this._info.magFilter,
                  mipFilter: this._info.mipFilter,
                  addressU: this._info.addressU,
                  addressV: this._info.addressV,
                  addressW: this._info.addressW,
                  glMinFilter: 0,
                  glMagFilter: 0,
                  glWrapS: 0,
                  glWrapT: 0,
                  glWrapR: 0,
                  getGLSampler(device, minLod, maxLod) {
                    const {
                      gl
                    } = device;
                    const samplerHash = minLod << 16 | maxLod;
                    if (!this.glSamplers.has(samplerHash)) {
                      const glSampler = gl.createSampler();
                      if (glSampler) {
                        this.glSamplers.set(samplerHash, glSampler);
                        const glSamplerParameteri = gl.samplerParameteri.bind(gl);
                        const glSamplerParameterf = gl.samplerParameterf.bind(gl);
                        glSamplerParameteri(glSampler, WebGLConstants.TEXTURE_MIN_FILTER, this.glMinFilter);
                        glSamplerParameteri(glSampler, WebGLConstants.TEXTURE_MAG_FILTER, this.glMagFilter);
                        glSamplerParameteri(glSampler, WebGLConstants.TEXTURE_WRAP_S, this.glWrapS);
                        glSamplerParameteri(glSampler, WebGLConstants.TEXTURE_WRAP_T, this.glWrapT);
                        glSamplerParameteri(glSampler, WebGLConstants.TEXTURE_WRAP_R, this.glWrapR);
                        glSamplerParameterf(glSampler, WebGLConstants.TEXTURE_MIN_LOD, minLod);
                        glSamplerParameterf(glSampler, WebGLConstants.TEXTURE_MAX_LOD, maxLod);
                      }
                    }
                    const sampler = this.glSamplers.get(samplerHash);
                    return sampler;
                  }
                };
                WebGL2CmdFuncPrepareSamplerInfo(WebGL2DeviceManager.instance, this._gpuSampler);
              }
              destroy() {
                if (this._gpuSampler) {
                  WebGL2CmdFuncDestroySampler(WebGL2DeviceManager.instance, this._gpuSampler);
                  this._gpuSampler = null;
                }
              }
            }

            class WebGL2Shader extends Shader {
              constructor() {
                super();
                this._gpuShader = null;
              }
              get gpuShader() {
                if (this._gpuShader.glProgram === null) {
                  WebGL2CmdFuncCreateShader(WebGL2DeviceManager.instance, this._gpuShader);
                }
                return this._gpuShader;
              }
              initialize(info) {
                this._name = info.name;
                this._stages = info.stages;
                this._attributes = info.attributes;
                this._blocks = info.blocks;
                this._samplers = info.samplers;
                this._gpuShader = {
                  name: info.name,
                  blocks: info.blocks.slice(),
                  samplerTextures: info.samplerTextures.slice(),
                  subpassInputs: info.subpassInputs.slice(),
                  gpuStages: new Array(info.stages.length),
                  glProgram: null,
                  glInputs: [],
                  glUniforms: [],
                  glBlocks: [],
                  glSamplerTextures: []
                };
                for (let i = 0; i < info.stages.length; ++i) {
                  const stage = info.stages[i];
                  this._gpuShader.gpuStages[i] = {
                    type: stage.stage,
                    source: stage.source,
                    glShader: null
                  };
                }
              }
              destroy() {
                if (this._gpuShader) {
                  WebGL2CmdFuncDestroyShader(WebGL2DeviceManager.instance, this._gpuShader);
                  this._gpuShader = null;
                }
              }
            }

            class WebGL2StateCache {
              constructor() {
                this.glArrayBuffer = null;
                this.glElementArrayBuffer = null;
                this.glUniformBuffer = null;
                this.glBindUBOs = [];
                this.glBindUBOOffsets = [];
                this.glVAO = null;
                this.texUnit = 0;
                this.glTexUnits = [];
                this.glSamplerUnits = [];
                this.glRenderbuffer = null;
                this.glFramebuffer = null;
                this.glReadFramebuffer = null;
                this.viewport = new Viewport();
                this.scissorRect = new Rect(0, 0, 0, 0);
                this.rs = new RasterizerState();
                this.dss = new DepthStencilState();
                this.bs = new BlendState();
                this.glProgram = null;
                this.glEnabledAttribLocs = [];
                this.glCurrentAttribLocs = [];
                this.texUnitCacheMap = {};
              }
              initialize(texUnit, bufferBindings, vertexAttributes) {
                for (let i = 0; i < texUnit; ++i) {
                  const glTexUnit = {
                    glTexture: null
                  };
                  this.glTexUnits.push(glTexUnit);
                }
                this.glSamplerUnits.length = texUnit;
                this.glSamplerUnits.fill(null);
                this.glBindUBOs.length = bufferBindings;
                this.glBindUBOs.fill(null);
                this.glBindUBOOffsets.length = bufferBindings;
                this.glBindUBOOffsets.fill(0);
                this.glEnabledAttribLocs.length = vertexAttributes;
                this.glEnabledAttribLocs.fill(false);
                this.glCurrentAttribLocs.length = vertexAttributes;
                this.glCurrentAttribLocs.fill(false);
              }
            }

            class WebGL2Texture extends Texture {
              constructor() {
                super();
                this._gpuTexture = null;
                this._gpuTextureView = null;
              }
              get gpuTexture() {
                return this._gpuTexture;
              }
              get gpuTextureView() {
                return this._gpuTextureView;
              }
              initialize(info, isSwapchainTexture) {
                const self = this;
                const {
                  instance
                } = WebGL2DeviceManager;
                const thisTextureInfo = self._info;
                const thisViewInfo = self._viewInfo;
                let texInfo = info;
                const viewInfo = info;
                if ('texture' in info) {
                  texInfo = viewInfo.texture.info;
                  self._isTextureView = true;
                }
                thisTextureInfo.copy(texInfo);
                self._isPowerOf2 = IsPowerOf2(thisTextureInfo.width) && IsPowerOf2(thisTextureInfo.height);
                self._size = FormatSurfaceSize(thisTextureInfo.format, self.width, self.height, self.depth, thisTextureInfo.levelCount) * thisTextureInfo.layerCount;
                if (!self._isTextureView) {
                  self._gpuTexture = {
                    type: texInfo.type,
                    format: texInfo.format,
                    usage: texInfo.usage,
                    width: texInfo.width,
                    height: texInfo.height,
                    depth: texInfo.depth,
                    size: self._size,
                    arrayLayer: texInfo.layerCount,
                    mipLevel: texInfo.levelCount,
                    samples: texInfo.samples,
                    flags: texInfo.flags,
                    isPowerOf2: self._isPowerOf2,
                    resolveTex: null,
                    glTarget: 0,
                    glInternalFmt: 0,
                    glFormat: 0,
                    glType: 0,
                    glUsage: 0,
                    glTexture: null,
                    glRenderbuffer: null,
                    glWrapS: 0,
                    glWrapT: 0,
                    glMinFilter: 0,
                    glMagFilter: 0,
                    isSwapchainTexture: isSwapchainTexture || false
                  };
                  if (!self._gpuTexture.isSwapchainTexture) {
                    WebGL2CmdFuncCreateTexture(instance, self._gpuTexture);
                    instance.memoryStatus.textureSize += self._size;
                  }
                  thisViewInfo.texture = self;
                  thisViewInfo.type = info.type;
                  thisViewInfo.format = info.format;
                  thisViewInfo.baseLevel = 0;
                  thisViewInfo.levelCount = info.levelCount;
                  thisViewInfo.baseLayer = 0;
                  thisViewInfo.layerCount = info.layerCount;
                  self._gpuTextureView = {
                    gpuTexture: self._gpuTexture,
                    type: thisViewInfo.type,
                    format: thisViewInfo.format,
                    baseLevel: thisViewInfo.baseLevel,
                    levelCount: thisViewInfo.levelCount
                  };
                } else {
                  var _self$_gpuTexture;
                  thisViewInfo.copy(viewInfo);
                  self._gpuTexture = viewInfo.texture._gpuTexture;
                  if (((_self$_gpuTexture = self._gpuTexture) == null ? undefined : _self$_gpuTexture.format) !== texInfo.format) {
                    logID(16403);
                    return;
                  }
                  self._gpuTextureView = {
                    gpuTexture: self._gpuTexture,
                    type: viewInfo.type,
                    format: viewInfo.format,
                    baseLevel: viewInfo.baseLevel,
                    levelCount: viewInfo.levelCount
                  };
                }
              }
              destroy() {
                const self = this;
                const {
                  instance
                } = WebGL2DeviceManager;
                if (!self._isTextureView && self._gpuTexture) {
                  WebGL2CmdFuncDestroyTexture(instance, self._gpuTexture);
                  instance.memoryStatus.textureSize -= self._size;
                  self._gpuTexture = null;
                }
              }
              getTextureHandle() {
                const gpuTexture = this._gpuTexture;
                if (!gpuTexture) {
                  return 0;
                }
                if (gpuTexture.glTexture) {
                  return gpuTexture.glTexture;
                } else if (gpuTexture.glRenderbuffer) {
                  return gpuTexture.glRenderbuffer;
                }
                return 0;
              }
              resize(width, height) {
                const self = this;
                const {
                  instance
                } = WebGL2DeviceManager;
                const thisTextureInfo = self._info;
                if (thisTextureInfo.width === width && thisTextureInfo.height === height) {
                  return;
                }
                if (thisTextureInfo.levelCount === WebGL2Texture.getLevelCount(thisTextureInfo.width, thisTextureInfo.height)) {
                  thisTextureInfo.levelCount = WebGL2Texture.getLevelCount(width, height);
                } else if (thisTextureInfo.levelCount > 1) {
                  thisTextureInfo.levelCount = Math.min(thisTextureInfo.levelCount, WebGL2Texture.getLevelCount(width, height));
                }
                const oldSize = self._size;
                thisTextureInfo.width = width;
                thisTextureInfo.height = height;
                self._size = FormatSurfaceSize(thisTextureInfo.format, self.width, self.height, self.depth, thisTextureInfo.levelCount) * thisTextureInfo.layerCount;
                const thisGpuTexture = self._gpuTexture;
                if (!self._isTextureView && thisGpuTexture) {
                  thisGpuTexture.width = width;
                  thisGpuTexture.height = height;
                  thisGpuTexture.size = self._size;
                  if (!thisGpuTexture.isSwapchainTexture) {
                    WebGL2CmdFuncResizeTexture(instance, thisGpuTexture);
                    instance.memoryStatus.textureSize -= oldSize;
                    instance.memoryStatus.textureSize += self._size;
                  }
                }
              }
              initAsSwapchainTexture(info) {
                const texInfo = new TextureInfo();
                texInfo.format = info.format;
                texInfo.usage = FormatInfos[info.format].hasDepth ? TextureUsageBit.DEPTH_STENCIL_ATTACHMENT : TextureUsageBit.COLOR_ATTACHMENT;
                texInfo.width = info.width;
                texInfo.height = info.height;
                this.initialize(texInfo, true);
              }
            }

            const eventWebGLContextLost = 'webglcontextlost';
            function initStates(gl) {
              gl.activeTexture(WebGLConstants.TEXTURE0);
              gl.pixelStorei(WebGLConstants.PACK_ALIGNMENT, 1);
              gl.pixelStorei(WebGLConstants.UNPACK_ALIGNMENT, 1);
              gl.pixelStorei(WebGLConstants.UNPACK_FLIP_Y_WEBGL, false);
              gl.bindFramebuffer(WebGLConstants.FRAMEBUFFER, null);
              gl.enable(WebGLConstants.SCISSOR_TEST);
              gl.enable(WebGLConstants.CULL_FACE);
              gl.cullFace(WebGLConstants.BACK);
              gl.frontFace(WebGLConstants.CCW);
              gl.polygonOffset(0.0, 0.0);
              gl.enable(WebGLConstants.DEPTH_TEST);
              gl.depthMask(true);
              gl.depthFunc(WebGLConstants.LESS);
              gl.stencilFuncSeparate(WebGLConstants.FRONT, WebGLConstants.ALWAYS, 1, 0xffff);
              gl.stencilOpSeparate(WebGLConstants.FRONT, WebGLConstants.KEEP, WebGLConstants.KEEP, WebGLConstants.KEEP);
              gl.stencilMaskSeparate(WebGLConstants.FRONT, 0xffff);
              gl.stencilFuncSeparate(WebGLConstants.BACK, WebGLConstants.ALWAYS, 1, 0xffff);
              gl.stencilOpSeparate(WebGLConstants.BACK, WebGLConstants.KEEP, WebGLConstants.KEEP, WebGLConstants.KEEP);
              gl.stencilMaskSeparate(WebGLConstants.BACK, 0xffff);
              gl.disable(WebGLConstants.STENCIL_TEST);
              gl.disable(WebGLConstants.SAMPLE_ALPHA_TO_COVERAGE);
              gl.disable(WebGLConstants.BLEND);
              gl.blendEquationSeparate(WebGLConstants.FUNC_ADD, WebGLConstants.FUNC_ADD);
              gl.blendFuncSeparate(WebGLConstants.ONE, WebGLConstants.ZERO, WebGLConstants.ONE, WebGLConstants.ZERO);
              gl.colorMask(true, true, true, true);
              gl.blendColor(0.0, 0.0, 0.0, 0.0);
            }
            function getExtension(gl, ext) {
              const prefixes = ['', 'WEBKIT_', 'MOZ_'];
              for (let i = 0; i < prefixes.length; ++i) {
                const _ext = gl.getExtension(prefixes[i] + ext);
                if (_ext) {
                  return _ext;
                }
              }
              return null;
            }
            function getExtensions(gl) {
              const res = {
                EXT_texture_filter_anisotropic: getExtension(gl, 'EXT_texture_filter_anisotropic'),
                EXT_color_buffer_half_float: getExtension(gl, 'EXT_color_buffer_half_float'),
                EXT_color_buffer_float: getExtension(gl, 'EXT_color_buffer_float'),
                WEBGL_compressed_texture_etc1: getExtension(gl, 'WEBGL_compressed_texture_etc1'),
                WEBGL_compressed_texture_etc: getExtension(gl, 'WEBGL_compressed_texture_etc'),
                WEBGL_compressed_texture_pvrtc: getExtension(gl, 'WEBGL_compressed_texture_pvrtc'),
                WEBGL_compressed_texture_astc: getExtension(gl, 'WEBGL_compressed_texture_astc'),
                WEBGL_compressed_texture_s3tc: getExtension(gl, 'WEBGL_compressed_texture_s3tc'),
                WEBGL_compressed_texture_s3tc_srgb: getExtension(gl, 'WEBGL_compressed_texture_s3tc_srgb'),
                WEBGL_debug_shaders: getExtension(gl, 'WEBGL_debug_shaders'),
                WEBGL_lose_context: getExtension(gl, 'WEBGL_lose_context'),
                WEBGL_debug_renderer_info: getExtension(gl, 'WEBGL_debug_renderer_info'),
                OES_texture_half_float_linear: getExtension(gl, 'OES_texture_half_float_linear'),
                OES_texture_float_linear: getExtension(gl, 'OES_texture_float_linear'),
                WEBGL_multi_draw: null,
                useVAO: true
              };
              {
                if (systemInfo.os !== OS.ANDROID && systemInfo.os !== OS.IOS) {
                  res.WEBGL_multi_draw = getExtension(gl, 'WEBGL_multi_draw');
                }
              }
              return res;
            }
            function getContext(canvas) {
              let context = null;
              try {
                var _globalThis$__globalX;
                if (USE_XR && (_globalThis$__globalX = globalThis.__globalXR) != null && _globalThis$__globalX.webxrCompatible) {
                  const glAttribs = {
                    alpha: macro.ENABLE_TRANSPARENT_CANVAS,
                    antialias: EDITOR || macro.ENABLE_WEBGL_ANTIALIAS,
                    depth: true,
                    stencil: true,
                    premultipliedAlpha: false,
                    preserveDrawingBuffer: false,
                    powerPreference: 'default',
                    failIfMajorPerformanceCaveat: false,
                    xrCompatible: true
                  };
                  context = canvas.getContext('webgl2', glAttribs);
                  return context;
                }
                const webGLCtxAttribs = {
                  alpha: macro.ENABLE_TRANSPARENT_CANVAS,
                  antialias: EDITOR || macro.ENABLE_WEBGL_ANTIALIAS,
                  depth: true,
                  stencil: true,
                  premultipliedAlpha: false,
                  preserveDrawingBuffer: false,
                  powerPreference: 'default',
                  failIfMajorPerformanceCaveat: false
                };
                context = canvas.getContext('webgl2', webGLCtxAttribs);
              } catch (err) {
                return null;
              }
              return context;
            }
            class WebGL2Swapchain extends Swapchain {
              constructor() {
                super();
                this.stateCache = new WebGL2StateCache();
                this.nullTex2D = null;
                this.nullTexCube = null;
                this._canvas = null;
                this._webGL2ContextLostHandler = null;
                this._extensions = null;
                this._blitManager = null;
              }
              get extensions() {
                return this._extensions;
              }
              get blitManager() {
                return this._blitManager;
              }
              initialize(info) {
                const self = this;
                self._canvas = info.windowHandle;
                self._webGL2ContextLostHandler = self._onWebGLContextLost.bind(self);
                self._canvas.addEventListener(eventWebGLContextLost, self._onWebGLContextLost);
                const {
                  instance
                } = WebGL2DeviceManager;
                const {
                  gl,
                  capabilities
                } = instance;
                self.stateCache.initialize(capabilities.maxTextureUnits, capabilities.maxUniformBufferBindings, capabilities.maxVertexAttributes);
                self._extensions = getExtensions(gl);
                initStates(gl);
                const colorFmt = Format.RGBA8;
                let depthStencilFmt = Format.DEPTH_STENCIL;
                const depthBits = gl.getParameter(WebGLConstants.DEPTH_BITS);
                const stencilBits = gl.getParameter(WebGLConstants.STENCIL_BITS);
                if (depthBits && stencilBits) depthStencilFmt = Format.DEPTH_STENCIL;else if (depthBits) depthStencilFmt = Format.DEPTH;
                self._colorTexture = new WebGL2Texture();
                self._colorTexture.initAsSwapchainTexture({
                  swapchain: self,
                  format: colorFmt,
                  width: info.width,
                  height: info.height
                });
                self._depthStencilTexture = new WebGL2Texture();
                self._depthStencilTexture.initAsSwapchainTexture({
                  swapchain: self,
                  format: depthStencilFmt,
                  width: info.width,
                  height: info.height
                });
                self.nullTex2D = instance.createTexture(new TextureInfo(TextureType.TEX2D, TextureUsageBit.SAMPLED, Format.RGBA8, 2, 2, TextureFlagBit.NONE));
                self.nullTexCube = instance.createTexture(new TextureInfo(TextureType.CUBE, TextureUsageBit.SAMPLED, Format.RGBA8, 2, 2, TextureFlagBit.NONE, 6));
                const nullTexRegion = new BufferTextureCopy();
                nullTexRegion.texExtent.width = 2;
                nullTexRegion.texExtent.height = 2;
                const nullTexBuff = new Uint8Array(self.nullTex2D.size);
                nullTexBuff.fill(0);
                instance.copyBuffersToTexture([nullTexBuff], self.nullTex2D, [nullTexRegion]);
                nullTexRegion.texSubres.layerCount = 6;
                instance.copyBuffersToTexture([nullTexBuff, nullTexBuff, nullTexBuff, nullTexBuff, nullTexBuff, nullTexBuff], self.nullTexCube, [nullTexRegion]);
                self._blitManager = new IWebGL2BlitManager();
              }
              destroy() {
                const self = this;
                if (self._canvas && self._webGL2ContextLostHandler) {
                  self._canvas.removeEventListener(eventWebGLContextLost, self._webGL2ContextLostHandler);
                  self._webGL2ContextLostHandler = null;
                }
                if (self.nullTex2D) {
                  self.nullTex2D.destroy();
                  self.nullTex2D = null;
                }
                if (self.nullTexCube) {
                  self.nullTexCube.destroy();
                  self.nullTexCube = null;
                }
                if (self._blitManager) {
                  self._blitManager.destroy();
                  self._blitManager = null;
                }
                self._extensions = null;
                self._canvas = null;
              }
              resize(width, height, surfaceTransform) {
                const self = this;
                if (self._colorTexture.width !== width || self._colorTexture.height !== height) {
                  debug(`Resizing swapchain: ${width}x${height}`);
                  self._canvas.width = width;
                  self._canvas.height = height;
                  self._colorTexture.resize(width, height);
                  self._depthStencilTexture.resize(width, height);
                }
              }
              _onWebGLContextLost(event) {
                warnID(11000);
                warn(event);
              }
            }

            function setFormatFeature(formatFeatures, indexArray, feature) {
              for (let i = 0; i < indexArray.length; ++i) {
                formatFeatures[indexArray[i]] = feature;
              }
            }
            function setTextureExclusive(textureExclusive, indexArray, isExclusive) {
              for (let i = 0; i < indexArray.length; ++i) {
                textureExclusive[indexArray[i]] = isExclusive;
              }
            }
            class WebGL2Device extends Device {
              constructor() {
                super();
                this._swapchain = null;
                this._context = null;
                this._bindingMappings = null;
                this._textureExclusive = new Array(Format.COUNT);
              }
              get gl() {
                return this._context;
              }
              get extensions() {
                return this._swapchain.extensions;
              }
              getStateCache() {
                return this._swapchain.stateCache;
              }
              get nullTex2D() {
                return this._swapchain.nullTex2D;
              }
              get nullTexCube() {
                return this._swapchain.nullTexCube;
              }
              get textureExclusive() {
                return this._textureExclusive;
              }
              get bindingMappings() {
                return this._bindingMappings;
              }
              get blitManager() {
                return this._swapchain.blitManager;
              }
              initialize(info) {
                WebGL2DeviceManager.setInstance(this);
                this._gfxAPI = API.WEBGL2;
                const mapping = this._bindingMappingInfo = info.bindingMappingInfo;
                const blockOffsets = [];
                const samplerTextureOffsets = [];
                const firstSet = mapping.setIndices[0];
                blockOffsets[firstSet] = 0;
                samplerTextureOffsets[firstSet] = 0;
                for (let i = 1; i < mapping.setIndices.length; ++i) {
                  const curSet = mapping.setIndices[i];
                  const prevSet = mapping.setIndices[i - 1];
                  blockOffsets[curSet] = mapping.maxBlockCounts[prevSet] + blockOffsets[prevSet];
                  samplerTextureOffsets[curSet] = mapping.maxSamplerTextureCounts[prevSet] + samplerTextureOffsets[prevSet];
                }
                for (let i = 0; i < mapping.setIndices.length; ++i) {
                  const curSet = mapping.setIndices[i];
                  samplerTextureOffsets[curSet] -= mapping.maxBlockCounts[curSet];
                }
                this._bindingMappings = {
                  blockOffsets,
                  samplerTextureOffsets,
                  flexibleSet: mapping.setIndices[mapping.setIndices.length - 1]
                };
                const gl = this._context = getContext(Device.canvas);
                if (!gl) {
                  errorID(16405);
                  return false;
                }
                this._queue = this.createQueue(new QueueInfo(QueueType.GRAPHICS));
                this._cmdBuff = this.createCommandBuffer(new CommandBufferInfo(this._queue));
                const glGetParameter = gl.getParameter.bind(gl);
                const caps = this._caps;
                caps.maxVertexAttributes = glGetParameter(WebGLConstants.MAX_VERTEX_ATTRIBS);
                caps.maxVertexUniformVectors = glGetParameter(WebGLConstants.MAX_VERTEX_UNIFORM_VECTORS);
                if (systemInfo.os === OS.IOS) {
                  const maxVertexUniformVectors = caps.maxVertexUniformVectors;
                  if (sys.browserType === BrowserType.WECHAT) {
                    caps.maxVertexUniformVectors = maxVertexUniformVectors < 256 ? maxVertexUniformVectors : 256;
                  } else if (sys.browserType === BrowserType.SAFARI) {
                    caps.maxVertexUniformVectors = maxVertexUniformVectors < 512 ? maxVertexUniformVectors : 512;
                  }
                }
                caps.maxFragmentUniformVectors = glGetParameter(WebGLConstants.MAX_FRAGMENT_UNIFORM_VECTORS);
                caps.maxTextureUnits = glGetParameter(WebGLConstants.MAX_TEXTURE_IMAGE_UNITS);
                caps.maxVertexTextureUnits = glGetParameter(WebGLConstants.MAX_VERTEX_TEXTURE_IMAGE_UNITS);
                caps.maxUniformBufferBindings = glGetParameter(WebGLConstants.MAX_UNIFORM_BUFFER_BINDINGS);
                caps.maxUniformBlockSize = glGetParameter(WebGLConstants.MAX_UNIFORM_BLOCK_SIZE);
                caps.maxTextureSize = glGetParameter(WebGLConstants.MAX_TEXTURE_SIZE);
                caps.maxCubeMapTextureSize = glGetParameter(WebGLConstants.MAX_CUBE_MAP_TEXTURE_SIZE);
                caps.maxArrayTextureLayers = glGetParameter(WebGLConstants.MAX_ARRAY_TEXTURE_LAYERS);
                caps.max3DTextureSize = glGetParameter(WebGLConstants.MAX_3D_TEXTURE_SIZE);
                caps.uboOffsetAlignment = glGetParameter(WebGLConstants.UNIFORM_BUFFER_OFFSET_ALIGNMENT);
                const extensions = gl.getSupportedExtensions();
                let extStr = '';
                if (extensions) {
                  extensions.forEach(ext => {
                    extStr += `${ext} `;
                  });
                }
                const exts = getExtensions(gl);
                if (exts.WEBGL_debug_renderer_info) {
                  this._renderer = glGetParameter(exts.WEBGL_debug_renderer_info.UNMASKED_RENDERER_WEBGL);
                  this._vendor = glGetParameter(exts.WEBGL_debug_renderer_info.UNMASKED_VENDOR_WEBGL);
                } else {
                  this._renderer = glGetParameter(WebGLConstants.RENDERER);
                  this._vendor = glGetParameter(WebGLConstants.VENDOR);
                }
                const version = glGetParameter(WebGLConstants.VERSION);
                const features = this._features;
                features.fill(false);
                this.initFormatFeatures(exts);
                features[Feature.ELEMENT_INDEX_UINT] = true;
                features[Feature.INSTANCED_ARRAYS] = true;
                features[Feature.MULTIPLE_RENDER_TARGETS] = true;
                features[Feature.BLEND_MINMAX] = true;
                let compressedFormat = '';
                if (this.getFormatFeatures(Format.ETC_RGB8)) {
                  compressedFormat += 'etc1 ';
                }
                if (this.getFormatFeatures(Format.ETC2_RGB8)) {
                  compressedFormat += 'etc2 ';
                }
                if (this.getFormatFeatures(Format.BC1)) {
                  compressedFormat += 'dxt ';
                }
                if (this.getFormatFeatures(Format.PVRTC_RGB2)) {
                  compressedFormat += 'pvrtc ';
                }
                if (this.getFormatFeatures(Format.ASTC_RGBA_4X4)) {
                  compressedFormat += 'astc ';
                }
                debug('WebGL2 device initialized.');
                debug(`RENDERER: ${this._renderer}`);
                debug(`VENDOR: ${this._vendor}`);
                debug(`VERSION: ${version}`);
                debug(`COMPRESSED_FORMAT: ${compressedFormat}`);
                debug(`EXTENSIONS: ${extStr}`);
                return true;
              }
              destroy() {
                if (this._queue) {
                  this._queue.destroy();
                  this._queue = null;
                }
                if (this._cmdBuff) {
                  this._cmdBuff.destroy();
                  this._cmdBuff = null;
                }
                const it = this._samplers.values();
                let res = it.next();
                while (!res.done) {
                  res.value.destroy();
                  res = it.next();
                }
                this._swapchain = null;
              }
              flushCommands(cmdBuffs) {}
              acquire(swapchains) {}
              present() {
                const queue = this._queue;
                this._numDrawCalls = queue.numDrawCalls;
                this._numInstances = queue.numInstances;
                this._numTris = queue.numTris;
                queue.clear();
              }
              initFormatFeatures(exts) {
                const formatFeatures = this._formatFeatures;
                const textureExclusive = this._textureExclusive;
                formatFeatures.fill(FormatFeatureBit.NONE);
                textureExclusive.fill(true);
                let tempFeature = FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.SAMPLED_TEXTURE | FormatFeatureBit.STORAGE_TEXTURE | FormatFeatureBit.LINEAR_FILTER | FormatFeatureBit.VERTEX_ATTRIBUTE;
                setFormatFeature(formatFeatures, [Format.R8, Format.RG8, Format.RGB8, Format.RGBA8], tempFeature);
                tempFeature = FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.SAMPLED_TEXTURE | FormatFeatureBit.STORAGE_TEXTURE | FormatFeatureBit.LINEAR_FILTER;
                setFormatFeature(formatFeatures, [Format.R8SN, Format.RG8SN, Format.RGB8SN, Format.RGBA8SN, Format.R5G6B5, Format.RGBA4, Format.RGB5A1, Format.RGB10A2, Format.SRGB8, Format.SRGB8_A8, Format.R11G11B10F, Format.RGB9E5, Format.DEPTH, Format.DEPTH_STENCIL], tempFeature);
                formatFeatures[Format.RGB10A2UI] = FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.STORAGE_TEXTURE | FormatFeatureBit.SAMPLED_TEXTURE | FormatFeatureBit.LINEAR_FILTER;
                tempFeature = FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.SAMPLED_TEXTURE | FormatFeatureBit.STORAGE_TEXTURE | FormatFeatureBit.VERTEX_ATTRIBUTE;
                setFormatFeature(formatFeatures, [Format.R16F, Format.RG16F, Format.RGB16F, Format.RGBA16F], tempFeature);
                tempFeature = FormatFeatureBit.STORAGE_TEXTURE | FormatFeatureBit.SAMPLED_TEXTURE | FormatFeatureBit.VERTEX_ATTRIBUTE;
                setFormatFeature(formatFeatures, [Format.R32F, Format.RG32F, Format.RGB32F, Format.RGBA32F], tempFeature);
                formatFeatures[Format.RGB10A2UI] = FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.STORAGE_TEXTURE | FormatFeatureBit.SAMPLED_TEXTURE | FormatFeatureBit.LINEAR_FILTER;
                tempFeature = FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.STORAGE_TEXTURE | FormatFeatureBit.SAMPLED_TEXTURE | FormatFeatureBit.LINEAR_FILTER | FormatFeatureBit.VERTEX_ATTRIBUTE;
                setFormatFeature(formatFeatures, [Format.R8I, Format.R8UI, Format.R16I, Format.R16UI, Format.R32I, Format.R32UI, Format.RG8I, Format.RG8UI, Format.RG16I, Format.RG16UI, Format.RG32I, Format.RG32UI, Format.RGB8I, Format.RGB8UI, Format.RGB16I, Format.RGB16UI, Format.RGB32I, Format.RGB32UI, Format.RGBA8I, Format.RGBA8UI, Format.RGBA16I, Format.RGBA16UI, Format.RGBA32I, Format.RGBA32UI], tempFeature);
                setTextureExclusive(textureExclusive, [Format.R8, Format.RG8, Format.RGB8, Format.R5G6B5, Format.RGBA4, Format.RGB5A1, Format.RGBA8, Format.RGB10A2, Format.RGB10A2UI, Format.SRGB8_A8, Format.R8I, Format.R8UI, Format.R16I, Format.R16UI, Format.R32I, Format.R32UI, Format.RG8I, Format.RG8UI, Format.RG16I, Format.RG16UI, Format.RG32I, Format.RG32UI, Format.RGBA8I, Format.RGBA8UI, Format.RGBA16I, Format.RGBA16UI, Format.RGBA32I, Format.RGBA32UI, Format.DEPTH, Format.DEPTH_STENCIL], false);
                if (exts.EXT_color_buffer_float) {
                  formatFeatures[Format.R32F] |= FormatFeatureBit.RENDER_TARGET;
                  formatFeatures[Format.RG32F] |= FormatFeatureBit.RENDER_TARGET;
                  formatFeatures[Format.RGBA32F] |= FormatFeatureBit.RENDER_TARGET;
                  setTextureExclusive(textureExclusive, [Format.R32F, Format.RG32F, Format.RGBA32F], false);
                }
                if (exts.EXT_color_buffer_half_float) {
                  setTextureExclusive(textureExclusive, [Format.R16F, Format.RG16F, Format.RGBA16F], false);
                }
                if (exts.OES_texture_float_linear) {
                  formatFeatures[Format.RGB32F] |= FormatFeatureBit.LINEAR_FILTER;
                  formatFeatures[Format.RGBA32F] |= FormatFeatureBit.LINEAR_FILTER;
                  formatFeatures[Format.R32F] |= FormatFeatureBit.LINEAR_FILTER;
                  formatFeatures[Format.RG32F] |= FormatFeatureBit.LINEAR_FILTER;
                }
                if (exts.OES_texture_half_float_linear) {
                  formatFeatures[Format.RGB16F] |= FormatFeatureBit.LINEAR_FILTER;
                  formatFeatures[Format.RGBA16F] |= FormatFeatureBit.LINEAR_FILTER;
                  formatFeatures[Format.R16F] |= FormatFeatureBit.LINEAR_FILTER;
                  formatFeatures[Format.RG16F] |= FormatFeatureBit.LINEAR_FILTER;
                }
                const compressedFeature = FormatFeatureBit.SAMPLED_TEXTURE | FormatFeatureBit.LINEAR_FILTER;
                if (exts.WEBGL_compressed_texture_etc1) {
                  formatFeatures[Format.ETC_RGB8] = compressedFeature;
                }
                if (exts.WEBGL_compressed_texture_etc) {
                  setFormatFeature(formatFeatures, [Format.ETC2_RGB8, Format.ETC2_RGBA8, Format.ETC2_SRGB8, Format.ETC2_SRGB8_A8, Format.ETC2_RGB8_A1, Format.ETC2_SRGB8_A1], compressedFeature);
                }
                if (exts.WEBGL_compressed_texture_s3tc) {
                  setFormatFeature(formatFeatures, [Format.BC1, Format.BC1_ALPHA, Format.BC1_SRGB, Format.BC1_SRGB_ALPHA, Format.BC2, Format.BC2_SRGB, Format.BC3, Format.BC3_SRGB], compressedFeature);
                }
                if (exts.WEBGL_compressed_texture_pvrtc) {
                  setFormatFeature(formatFeatures, [Format.PVRTC_RGB2, Format.PVRTC_RGBA2, Format.PVRTC_RGB4, Format.PVRTC_RGBA4], compressedFeature);
                }
                if (exts.WEBGL_compressed_texture_astc) {
                  setFormatFeature(formatFeatures, [Format.ASTC_RGBA_4X4, Format.ASTC_RGBA_5X4, Format.ASTC_RGBA_5X5, Format.ASTC_RGBA_6X5, Format.ASTC_RGBA_6X6, Format.ASTC_RGBA_8X5, Format.ASTC_RGBA_8X6, Format.ASTC_RGBA_8X8, Format.ASTC_RGBA_10X5, Format.ASTC_RGBA_10X6, Format.ASTC_RGBA_10X8, Format.ASTC_RGBA_10X10, Format.ASTC_RGBA_12X10, Format.ASTC_RGBA_12X12, Format.ASTC_SRGBA_4X4, Format.ASTC_SRGBA_5X4, Format.ASTC_SRGBA_5X5, Format.ASTC_SRGBA_6X5, Format.ASTC_SRGBA_6X6, Format.ASTC_SRGBA_8X5, Format.ASTC_SRGBA_8X6, Format.ASTC_SRGBA_8X8, Format.ASTC_SRGBA_10X5, Format.ASTC_SRGBA_10X6, Format.ASTC_SRGBA_10X8, Format.ASTC_SRGBA_10X10, Format.ASTC_SRGBA_12X10, Format.ASTC_SRGBA_12X12], compressedFeature);
                }
              }
              createCommandBuffer(info) {
                const Ctor = info.type === CommandBufferType.PRIMARY ? WebGL2PrimaryCommandBuffer : WebGL2CommandBuffer;
                const cmdBuff = new Ctor();
                cmdBuff.initialize(info);
                return cmdBuff;
              }
              createSwapchain(info) {
                const swapchain = new WebGL2Swapchain();
                this._swapchain = swapchain;
                swapchain.initialize(info);
                return swapchain;
              }
              createBuffer(info) {
                const buffer = new WebGL2Buffer();
                buffer.initialize(info);
                return buffer;
              }
              createTexture(info) {
                const texture = new WebGL2Texture();
                texture.initialize(info);
                return texture;
              }
              createDescriptorSet(info) {
                const descriptorSet = new WebGL2DescriptorSet();
                descriptorSet.initialize(info);
                return descriptorSet;
              }
              createShader(info) {
                const shader = new WebGL2Shader();
                shader.initialize(info);
                return shader;
              }
              createInputAssembler(info) {
                const inputAssembler = new WebGL2InputAssembler();
                inputAssembler.initialize(info);
                return inputAssembler;
              }
              createRenderPass(info) {
                const renderPass = new WebGL2RenderPass();
                renderPass.initialize(info);
                return renderPass;
              }
              createFramebuffer(info) {
                const framebuffer = new WebGL2Framebuffer();
                framebuffer.initialize(info);
                return framebuffer;
              }
              createDescriptorSetLayout(info) {
                const descriptorSetLayout = new WebGL2DescriptorSetLayout();
                descriptorSetLayout.initialize(info);
                return descriptorSetLayout;
              }
              createPipelineLayout(info) {
                const pipelineLayout = new WebGL2PipelineLayout();
                pipelineLayout.initialize(info);
                return pipelineLayout;
              }
              createPipelineState(info) {
                const pipelineState = new WebGL2PipelineState();
                pipelineState.initialize(info);
                return pipelineState;
              }
              createQueue(info) {
                const queue = new WebGL2Queue();
                queue.initialize(info);
                return queue;
              }
              getSampler(info) {
                const hash = Sampler.computeHash(info);
                if (!this._samplers.has(hash)) {
                  this._samplers.set(hash, new WebGL2Sampler(info, hash));
                }
                return this._samplers.get(hash);
              }
              getSwapchains() {
                return [this._swapchain];
              }
              getGeneralBarrier(info) {
                const hash = GeneralBarrier.computeHash(info);
                if (!this._generalBarrierss.has(hash)) {
                  this._generalBarrierss.set(hash, new GeneralBarrier(info, hash));
                }
                return this._generalBarrierss.get(hash);
              }
              getTextureBarrier(info) {
                const hash = TextureBarrier.computeHash(info);
                if (!this._textureBarriers.has(hash)) {
                  this._textureBarriers.set(hash, new TextureBarrier(info, hash));
                }
                return this._textureBarriers.get(hash);
              }
              getBufferBarrier(info) {
                const hash = BufferBarrier.computeHash(info);
                if (!this._bufferBarriers.has(hash)) {
                  this._bufferBarriers.set(hash, new BufferBarrier(info, hash));
                }
                return this._bufferBarriers.get(hash);
              }
              copyBuffersToTexture(buffers, texture, regions) {
                WebGL2CmdFuncCopyBuffersToTexture(this, buffers, texture.gpuTexture, regions);
              }
              copyTextureToBuffers(texture, buffers, regions) {
                WebGL2CmdFuncCopyTextureToBuffers(this, texture.gpuTexture, buffers, regions);
              }
              copyTexImagesToTexture(texImages, texture, regions) {
                WebGL2CmdFuncCopyTexImagesToTexture(this, texImages, texture.gpuTexture, regions);
              }
            } exports("WebGL2Device", WebGL2Device);

            legacyCC.WebGL2Device = WebGL2Device;

        })
    };
}));
