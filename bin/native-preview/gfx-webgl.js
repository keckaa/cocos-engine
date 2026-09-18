System.register(['./device-DYzS-TSw.js', './buffer-barrier-k9N9amMk.js', './global-exports-h5aS7I8G.js', './system-info-DPlhJ1GK.js', './gl-constants-CMgFTCa4.js', './pipeline-sub-state.jsb-BJuV4LAv.js', './murmurhash2_gc-CyPc09FF.js'], (function (exports) {
    'use strict';
    var DESCRIPTOR_BUFFER_TYPE, DESCRIPTOR_SAMPLER_TYPE, TextureFlagBit, FormatInfos, getTypedArrayConstructor, formatAlignment, alignTo, FormatSize, MemoryUsageBit, BufferUsageBit, TextureType, ShaderStageFlagBit, UniformSamplerTexture, Type, Format, LoadOp, ColorMask, CullMode, DynamicStateFlagBit, Extent, Offset, Rect, UniformBlock, Uniform, DescriptorSetLayoutBinding, DescriptorType, Attribute, DrawInfo, Filter, DynamicStates, StencilFace, DESCRIPTOR_DYNAMIC_TYPE, PipelineState, Viewport, IsPowerOf2, FormatSurfaceSize, TextureInfo, TextureUsageBit, BufferTextureCopy, Device, API, QueueInfo, QueueType, CommandBufferInfo, Feature, FormatFeatureBit, CommandBufferType, DescriptorSet, Buffer, CommandBuffer, Framebuffer, InputAssembler, DescriptorSetLayout, PipelineLayout, Queue, RenderPass, Sampler, Shader, Texture, Swapchain, GeneralBarrier, TextureBarrier, BufferBarrier, BYTEDANCE, cclegacy, WECHAT_MINI_PROGRAM, EDITOR, legacyCC, errorID, assertID, systemInfo, OS, error, debugID, nextPow2, warnID, BrowserType, macro, debug, warn, WebGLConstants, DepthStencilState, RasterizerState, BlendState;
    return {
        setters: [function (module) {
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
            Rect = module.W;
            UniformBlock = module.U;
            Uniform = module.p;
            DescriptorSetLayoutBinding = module.D;
            DescriptorType = module.n;
            Attribute = module.J;
            DrawInfo = module.af;
            Filter = module.k;
            DynamicStates = module.ah;
            StencilFace = module.aO;
            DESCRIPTOR_DYNAMIC_TYPE = module.a6;
            PipelineState = module.b7;
            Viewport = module.b2;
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
            BYTEDANCE = module.B;
            cclegacy = module.c;
            WECHAT_MINI_PROGRAM = module.W;
            EDITOR = module.E;
            legacyCC = module.l;
        }, function (module) {
            errorID = module.j;
            assertID = module.K;
            systemInfo = module.Y;
            OS = module.R;
            error = module.N;
            debugID = module.a6;
            nextPow2 = module.ah;
            warnID = module.w;
            BrowserType = module.u;
            macro = module.y;
            debug = module.d;
            warn = module.e;
        }, function (module) {
            WebGLConstants = module.W;
        }, function (module) {
            DepthStencilState = module.D;
            RasterizerState = module.R;
            BlendState = module.a;
        }, null],
        execute: (function () {

            class WebGLDescriptorSet extends DescriptorSet {
              get gpuDescriptorSet() {
                return this._gpuDescriptorSet;
              }
              constructor() {
                super();
                this._gpuDescriptorSet = null;
              }
              initialize(info) {
                this._layout = info.layout;
                const {
                  bindings,
                  descriptorIndices,
                  descriptorCount
                } = info.layout.gpuDescriptorSetLayout;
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
                      gpuTexture: null,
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
                      const buffer = this._buffers[i];
                      if (buffer) {
                        descriptors[i].gpuBuffer = buffer.gpuBuffer || buffer.gpuBufferView;
                      }
                    } else if (descriptors[i].type & DESCRIPTOR_SAMPLER_TYPE) {
                      if (this._textures[i]) {
                        descriptors[i].gpuTexture = this._textures[i].gpuTexture;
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

            let WebGLEXT;
            (function (WebGLEXT) {
              WebGLEXT[WebGLEXT["RGBA16F_EXT"] = 34842] = "RGBA16F_EXT";
              WebGLEXT[WebGLEXT["RGB16F_EXT"] = 34843] = "RGB16F_EXT";
              WebGLEXT[WebGLEXT["RGBA32F_EXT"] = 34836] = "RGBA32F_EXT";
              WebGLEXT[WebGLEXT["FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE_EXT"] = 33297] = "FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE_EXT";
              WebGLEXT[WebGLEXT["UNSIGNED_NORMALIZED_EXT"] = 35863] = "UNSIGNED_NORMALIZED_EXT";
              WebGLEXT[WebGLEXT["UNSIGNED_INT_24_8_WEBGL"] = 34042] = "UNSIGNED_INT_24_8_WEBGL";
              WebGLEXT[WebGLEXT["HALF_FLOAT_OES"] = 36193] = "HALF_FLOAT_OES";
              WebGLEXT[WebGLEXT["SRGB_EXT"] = 35904] = "SRGB_EXT";
              WebGLEXT[WebGLEXT["SRGB_ALPHA_EXT"] = 35906] = "SRGB_ALPHA_EXT";
              WebGLEXT[WebGLEXT["SRGB8_ALPHA8_EXT"] = 35907] = "SRGB8_ALPHA8_EXT";
              WebGLEXT[WebGLEXT["COMPRESSED_RGB_S3TC_DXT1_EXT"] = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT";
              WebGLEXT[WebGLEXT["COMPRESSED_RGBA_S3TC_DXT1_EXT"] = 33777] = "COMPRESSED_RGBA_S3TC_DXT1_EXT";
              WebGLEXT[WebGLEXT["COMPRESSED_RGBA_S3TC_DXT3_EXT"] = 33778] = "COMPRESSED_RGBA_S3TC_DXT3_EXT";
              WebGLEXT[WebGLEXT["COMPRESSED_RGBA_S3TC_DXT5_EXT"] = 33779] = "COMPRESSED_RGBA_S3TC_DXT5_EXT";
              WebGLEXT[WebGLEXT["COMPRESSED_SRGB_S3TC_DXT1_EXT"] = 35916] = "COMPRESSED_SRGB_S3TC_DXT1_EXT";
              WebGLEXT[WebGLEXT["COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT"] = 35917] = "COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT";
              WebGLEXT[WebGLEXT["COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT"] = 35918] = "COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT";
              WebGLEXT[WebGLEXT["COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT"] = 35919] = "COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT";
              WebGLEXT[WebGLEXT["COMPRESSED_RGB_PVRTC_4BPPV1_IMG"] = 35840] = "COMPRESSED_RGB_PVRTC_4BPPV1_IMG";
              WebGLEXT[WebGLEXT["COMPRESSED_RGB_PVRTC_2BPPV1_IMG"] = 35841] = "COMPRESSED_RGB_PVRTC_2BPPV1_IMG";
              WebGLEXT[WebGLEXT["COMPRESSED_RGBA_PVRTC_4BPPV1_IMG"] = 35842] = "COMPRESSED_RGBA_PVRTC_4BPPV1_IMG";
              WebGLEXT[WebGLEXT["COMPRESSED_RGBA_PVRTC_2BPPV1_IMG"] = 35843] = "COMPRESSED_RGBA_PVRTC_2BPPV1_IMG";
              WebGLEXT[WebGLEXT["COMPRESSED_RGB_ETC1_WEBGL"] = 36196] = "COMPRESSED_RGB_ETC1_WEBGL";
              WebGLEXT[WebGLEXT["COMPRESSED_R11_EAC"] = 37488] = "COMPRESSED_R11_EAC";
              WebGLEXT[WebGLEXT["COMPRESSED_SIGNED_R11_EAC"] = 37489] = "COMPRESSED_SIGNED_R11_EAC";
              WebGLEXT[WebGLEXT["COMPRESSED_RG11_EAC"] = 37490] = "COMPRESSED_RG11_EAC";
              WebGLEXT[WebGLEXT["COMPRESSED_SIGNED_RG11_EAC"] = 37491] = "COMPRESSED_SIGNED_RG11_EAC";
              WebGLEXT[WebGLEXT["COMPRESSED_RGB8_ETC2"] = 37492] = "COMPRESSED_RGB8_ETC2";
              WebGLEXT[WebGLEXT["COMPRESSED_SRGB8_ETC2"] = 37493] = "COMPRESSED_SRGB8_ETC2";
              WebGLEXT[WebGLEXT["COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2"] = 37494] = "COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2";
              WebGLEXT[WebGLEXT["COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2"] = 37495] = "COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2";
              WebGLEXT[WebGLEXT["COMPRESSED_RGBA8_ETC2_EAC"] = 37496] = "COMPRESSED_RGBA8_ETC2_EAC";
              WebGLEXT[WebGLEXT["COMPRESSED_SRGB8_ALPHA8_ETC2_EAC"] = 37497] = "COMPRESSED_SRGB8_ALPHA8_ETC2_EAC";
              WebGLEXT[WebGLEXT["COMPRESSED_RGBA_ASTC_4x4_KHR"] = 37808] = "COMPRESSED_RGBA_ASTC_4x4_KHR";
              WebGLEXT[WebGLEXT["COMPRESSED_RGBA_ASTC_5x4_KHR"] = 37809] = "COMPRESSED_RGBA_ASTC_5x4_KHR";
              WebGLEXT[WebGLEXT["COMPRESSED_RGBA_ASTC_5x5_KHR"] = 37810] = "COMPRESSED_RGBA_ASTC_5x5_KHR";
              WebGLEXT[WebGLEXT["COMPRESSED_RGBA_ASTC_6x5_KHR"] = 37811] = "COMPRESSED_RGBA_ASTC_6x5_KHR";
              WebGLEXT[WebGLEXT["COMPRESSED_RGBA_ASTC_6x6_KHR"] = 37812] = "COMPRESSED_RGBA_ASTC_6x6_KHR";
              WebGLEXT[WebGLEXT["COMPRESSED_RGBA_ASTC_8x5_KHR"] = 37813] = "COMPRESSED_RGBA_ASTC_8x5_KHR";
              WebGLEXT[WebGLEXT["COMPRESSED_RGBA_ASTC_8x6_KHR"] = 37814] = "COMPRESSED_RGBA_ASTC_8x6_KHR";
              WebGLEXT[WebGLEXT["COMPRESSED_RGBA_ASTC_8x8_KHR"] = 37815] = "COMPRESSED_RGBA_ASTC_8x8_KHR";
              WebGLEXT[WebGLEXT["COMPRESSED_RGBA_ASTC_10x5_KHR"] = 37816] = "COMPRESSED_RGBA_ASTC_10x5_KHR";
              WebGLEXT[WebGLEXT["COMPRESSED_RGBA_ASTC_10x6_KHR"] = 37817] = "COMPRESSED_RGBA_ASTC_10x6_KHR";
              WebGLEXT[WebGLEXT["COMPRESSED_RGBA_ASTC_10x8_KHR"] = 37818] = "COMPRESSED_RGBA_ASTC_10x8_KHR";
              WebGLEXT[WebGLEXT["COMPRESSED_RGBA_ASTC_10x10_KHR"] = 37819] = "COMPRESSED_RGBA_ASTC_10x10_KHR";
              WebGLEXT[WebGLEXT["COMPRESSED_RGBA_ASTC_12x10_KHR"] = 37820] = "COMPRESSED_RGBA_ASTC_12x10_KHR";
              WebGLEXT[WebGLEXT["COMPRESSED_RGBA_ASTC_12x12_KHR"] = 37821] = "COMPRESSED_RGBA_ASTC_12x12_KHR";
              WebGLEXT[WebGLEXT["COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR"] = 37840] = "COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR";
              WebGLEXT[WebGLEXT["COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR"] = 37841] = "COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR";
              WebGLEXT[WebGLEXT["COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR"] = 37842] = "COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR";
              WebGLEXT[WebGLEXT["COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR"] = 37843] = "COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR";
              WebGLEXT[WebGLEXT["COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR"] = 37844] = "COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR";
              WebGLEXT[WebGLEXT["COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR"] = 37845] = "COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR";
              WebGLEXT[WebGLEXT["COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR"] = 37846] = "COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR";
              WebGLEXT[WebGLEXT["COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR"] = 37847] = "COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR";
              WebGLEXT[WebGLEXT["COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR"] = 37848] = "COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR";
              WebGLEXT[WebGLEXT["COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR"] = 37849] = "COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR";
              WebGLEXT[WebGLEXT["COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR"] = 37850] = "COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR";
              WebGLEXT[WebGLEXT["COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR"] = 37851] = "COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR";
              WebGLEXT[WebGLEXT["COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR"] = 37852] = "COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR";
              WebGLEXT[WebGLEXT["COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR"] = 37853] = "COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR";
            })(WebGLEXT || (WebGLEXT = {}));
            class WebGLDeviceManager {
              static get instance() {
                return WebGLDeviceManager._instance;
              }
              static setInstance(instance) {
                WebGLDeviceManager._instance = instance;
              }
            }
            WebGLDeviceManager._instance = null;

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
                  return WebGLEXT.HALF_FLOAT_OES;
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
                  return WebGLEXT.HALF_FLOAT_OES;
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
                  return WebGLEXT.HALF_FLOAT_OES;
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
                  return WebGLEXT.HALF_FLOAT_OES;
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
                  return WebGLConstants.FLOAT;
                case Format.RGB5A1:
                  return WebGLConstants.UNSIGNED_SHORT_5_5_5_1;
                case Format.RGBA4:
                  return WebGLConstants.UNSIGNED_SHORT_4_4_4_4;
                case Format.RGB10A2:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.RGB10A2UI:
                  return WebGLConstants.UNSIGNED_INT;
                case Format.RGB9E5:
                  return WebGLConstants.UNSIGNED_BYTE;
                case Format.DEPTH:
                  return WebGLConstants.UNSIGNED_INT;
                case Format.DEPTH_STENCIL:
                  return WebGLEXT.UNSIGNED_INT_24_8_WEBGL;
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
                case Format.R5G6B5:
                  return WebGLConstants.RGB565;
                case Format.RGB5A1:
                  return WebGLConstants.RGB5_A1;
                case Format.RGBA4:
                  return WebGLConstants.RGBA4;
                case Format.RGBA16F:
                  return WebGLEXT.RGBA16F_EXT;
                case Format.RGBA32F:
                  return WebGLEXT.RGBA32F_EXT;
                case Format.SRGB8_A8:
                  return WebGLEXT.SRGB8_ALPHA8_EXT;
                case Format.DEPTH:
                  return WebGLConstants.DEPTH_COMPONENT16;
                case Format.DEPTH_STENCIL:
                  return WebGLConstants.DEPTH_STENCIL;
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
                case Format.RGB8:
                  return WebGLConstants.RGB;
                case Format.RGB16F:
                  return WebGLConstants.RGB;
                case Format.RGB32F:
                  return WebGLConstants.RGB;
                case Format.BGRA8:
                  return WebGLConstants.RGBA;
                case Format.RGBA8:
                  return WebGLConstants.RGBA;
                case Format.SRGB8_A8:
                  return WebGLConstants.RGBA;
                case Format.RGBA16F:
                  return WebGLConstants.RGBA;
                case Format.RGBA32F:
                  return WebGLConstants.RGBA;
                case Format.R5G6B5:
                  return WebGLConstants.RGB;
                case Format.RGB5A1:
                  return WebGLConstants.RGBA;
                case Format.RGBA4:
                  return WebGLConstants.RGBA;
                case Format.DEPTH:
                  return WebGLConstants.DEPTH_COMPONENT;
                case Format.DEPTH_STENCIL:
                  return WebGLConstants.DEPTH_STENCIL;
                case Format.BC1:
                  return WebGLEXT.COMPRESSED_RGB_S3TC_DXT1_EXT;
                case Format.BC1_ALPHA:
                  return WebGLEXT.COMPRESSED_RGBA_S3TC_DXT1_EXT;
                case Format.BC1_SRGB:
                  return WebGLEXT.COMPRESSED_SRGB_S3TC_DXT1_EXT;
                case Format.BC1_SRGB_ALPHA:
                  return WebGLEXT.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
                case Format.BC2:
                  return WebGLEXT.COMPRESSED_RGBA_S3TC_DXT3_EXT;
                case Format.BC2_SRGB:
                  return WebGLEXT.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
                case Format.BC3:
                  return WebGLEXT.COMPRESSED_RGBA_S3TC_DXT5_EXT;
                case Format.BC3_SRGB:
                  return WebGLEXT.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
                case Format.ETC_RGB8:
                  return WebGLEXT.COMPRESSED_RGB_ETC1_WEBGL;
                case Format.ETC2_RGB8:
                  return WebGLEXT.COMPRESSED_RGB8_ETC2;
                case Format.ETC2_SRGB8:
                  return WebGLEXT.COMPRESSED_SRGB8_ETC2;
                case Format.ETC2_RGB8_A1:
                  return WebGLEXT.COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2;
                case Format.ETC2_SRGB8_A1:
                  return WebGLEXT.COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2;
                case Format.ETC2_RGBA8:
                  return WebGLEXT.COMPRESSED_RGBA8_ETC2_EAC;
                case Format.ETC2_SRGB8_A8:
                  return WebGLEXT.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC;
                case Format.EAC_R11:
                  return WebGLEXT.COMPRESSED_R11_EAC;
                case Format.EAC_R11SN:
                  return WebGLEXT.COMPRESSED_SIGNED_R11_EAC;
                case Format.EAC_RG11:
                  return WebGLEXT.COMPRESSED_RG11_EAC;
                case Format.EAC_RG11SN:
                  return WebGLEXT.COMPRESSED_SIGNED_RG11_EAC;
                case Format.PVRTC_RGB2:
                  return WebGLEXT.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
                case Format.PVRTC_RGBA2:
                  return WebGLEXT.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
                case Format.PVRTC_RGB4:
                  return WebGLEXT.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
                case Format.PVRTC_RGBA4:
                  return WebGLEXT.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
                case Format.ASTC_RGBA_4X4:
                  return WebGLEXT.COMPRESSED_RGBA_ASTC_4x4_KHR;
                case Format.ASTC_RGBA_5X4:
                  return WebGLEXT.COMPRESSED_RGBA_ASTC_5x4_KHR;
                case Format.ASTC_RGBA_5X5:
                  return WebGLEXT.COMPRESSED_RGBA_ASTC_5x5_KHR;
                case Format.ASTC_RGBA_6X5:
                  return WebGLEXT.COMPRESSED_RGBA_ASTC_6x5_KHR;
                case Format.ASTC_RGBA_6X6:
                  return WebGLEXT.COMPRESSED_RGBA_ASTC_6x6_KHR;
                case Format.ASTC_RGBA_8X5:
                  return WebGLEXT.COMPRESSED_RGBA_ASTC_8x5_KHR;
                case Format.ASTC_RGBA_8X6:
                  return WebGLEXT.COMPRESSED_RGBA_ASTC_8x6_KHR;
                case Format.ASTC_RGBA_8X8:
                  return WebGLEXT.COMPRESSED_RGBA_ASTC_8x8_KHR;
                case Format.ASTC_RGBA_10X5:
                  return WebGLEXT.COMPRESSED_RGBA_ASTC_10x5_KHR;
                case Format.ASTC_RGBA_10X6:
                  return WebGLEXT.COMPRESSED_RGBA_ASTC_10x6_KHR;
                case Format.ASTC_RGBA_10X8:
                  return WebGLEXT.COMPRESSED_RGBA_ASTC_10x8_KHR;
                case Format.ASTC_RGBA_10X10:
                  return WebGLEXT.COMPRESSED_RGBA_ASTC_10x10_KHR;
                case Format.ASTC_RGBA_12X10:
                  return WebGLEXT.COMPRESSED_RGBA_ASTC_12x10_KHR;
                case Format.ASTC_RGBA_12X12:
                  return WebGLEXT.COMPRESSED_RGBA_ASTC_12x12_KHR;
                case Format.ASTC_SRGBA_4X4:
                  return WebGLEXT.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR;
                case Format.ASTC_SRGBA_5X4:
                  return WebGLEXT.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR;
                case Format.ASTC_SRGBA_5X5:
                  return WebGLEXT.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR;
                case Format.ASTC_SRGBA_6X5:
                  return WebGLEXT.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR;
                case Format.ASTC_SRGBA_6X6:
                  return WebGLEXT.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR;
                case Format.ASTC_SRGBA_8X5:
                  return WebGLEXT.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR;
                case Format.ASTC_SRGBA_8X6:
                  return WebGLEXT.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR;
                case Format.ASTC_SRGBA_8X8:
                  return WebGLEXT.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR;
                case Format.ASTC_SRGBA_10X5:
                  return WebGLEXT.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR;
                case Format.ASTC_SRGBA_10X6:
                  return WebGLEXT.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR;
                case Format.ASTC_SRGBA_10X8:
                  return WebGLEXT.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR;
                case Format.ASTC_SRGBA_10X10:
                  return WebGLEXT.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR;
                case Format.ASTC_SRGBA_12X10:
                  return WebGLEXT.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR;
                case Format.ASTC_SRGBA_12X12:
                  return WebGLEXT.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR;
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
                case Type.MAT3:
                  return WebGLConstants.FLOAT_MAT3;
                case Type.MAT4:
                  return WebGLConstants.FLOAT_MAT4;
                case Type.SAMPLER2D:
                  return WebGLConstants.SAMPLER_2D;
                case Type.SAMPLER_CUBE:
                  return WebGLConstants.SAMPLER_CUBE;
                default:
                  {
                    errorID(16311);
                    return Type.UNKNOWN;
                  }
              }
            }
            function GFXTypeToTypedArrayCtor(type) {
              switch (type) {
                case Type.BOOL:
                case Type.BOOL2:
                case Type.BOOL3:
                case Type.BOOL4:
                case Type.INT:
                case Type.INT2:
                case Type.INT3:
                case Type.INT4:
                case Type.UINT:
                  return Int32Array;
                case Type.FLOAT:
                case Type.FLOAT2:
                case Type.FLOAT3:
                case Type.FLOAT4:
                case Type.MAT2:
                case Type.MAT3:
                case Type.MAT4:
                  return Float32Array;
                default:
                  {
                    errorID(16312);
                    return Float32Array;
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
                case WebGLConstants.FLOAT_MAT3:
                  return Type.MAT3;
                case WebGLConstants.FLOAT_MAT4:
                  return Type.MAT4;
                case WebGLConstants.SAMPLER_2D:
                  return Type.SAMPLER2D;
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
                case WebGLConstants.FLOAT_MAT3:
                  return 36;
                case WebGLConstants.FLOAT_MAT4:
                  return 64;
                case WebGLConstants.SAMPLER_2D:
                  return 4;
                case WebGLConstants.SAMPLER_CUBE:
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
                case WebGLConstants.FLOAT_MAT3:
                  return 3;
                case WebGLConstants.FLOAT_MAT4:
                  return 4;
                default:
                  {
                    return 1;
                  }
              }
            }
            const WebGLCmpFuncs = [WebGLConstants.NEVER, WebGLConstants.LESS, WebGLConstants.EQUAL, WebGLConstants.LEQUAL, WebGLConstants.GREATER, WebGLConstants.NOTEQUAL, WebGLConstants.GEQUAL, WebGLConstants.ALWAYS];
            const WebGLStencilOps = [0x0000, 0x1E00, 0x1E01, 0x1E02, 0x1E03, 0x150A, 0x8507, 0x8508];
            const WebGLBlendOps = [0x8006, 0x800A, 0x800B, 0x8007, 0x8008];
            const WebGLBlendFactors = [0x0000, 0x0001, 0x0302, 0x0304, 0x0303, 0x0305, 0x0300, 0x0306, 0x0301, 0x0307, 0x0308, 0x8001, 0x8002, 0x8003, 0x8004];
            function WebGLCmdFuncCreateBuffer(device, gpuBuffer) {
              const {
                gl,
                stateCache
              } = device;
              const glUsage = gpuBuffer.memUsage & MemoryUsageBit.HOST ? WebGLConstants.DYNAMIC_DRAW : WebGLConstants.STATIC_DRAW;
              if (gpuBuffer.usage & BufferUsageBit.VERTEX) {
                gpuBuffer.glTarget = WebGLConstants.ARRAY_BUFFER;
                const glBuffer = gl.createBuffer();
                if (glBuffer) {
                  gpuBuffer.glBuffer = glBuffer;
                  if (gpuBuffer.size > 0) {
                    if (device.extensions.useVAO) {
                      if (stateCache.glVAO) {
                        device.extensions.OES_vertex_array_object.bindVertexArrayOES(null);
                        stateCache.glVAO = null;
                      }
                    }
                    gfxStateCache.gpuInputAssembler = null;
                    if (stateCache.glArrayBuffer !== gpuBuffer.glBuffer) {
                      gl.bindBuffer(WebGLConstants.ARRAY_BUFFER, gpuBuffer.glBuffer);
                      stateCache.glArrayBuffer = gpuBuffer.glBuffer;
                    }
                    gl.bufferData(WebGLConstants.ARRAY_BUFFER, gpuBuffer.size, glUsage);
                    gl.bindBuffer(WebGLConstants.ARRAY_BUFFER, null);
                    stateCache.glArrayBuffer = null;
                  }
                }
              } else if (gpuBuffer.usage & BufferUsageBit.INDEX) {
                gpuBuffer.glTarget = WebGLConstants.ELEMENT_ARRAY_BUFFER;
                const glBuffer = gl.createBuffer();
                if (glBuffer) {
                  gpuBuffer.glBuffer = glBuffer;
                  if (gpuBuffer.size > 0) {
                    if (device.extensions.useVAO) {
                      if (stateCache.glVAO) {
                        device.extensions.OES_vertex_array_object.bindVertexArrayOES(null);
                        stateCache.glVAO = null;
                      }
                    }
                    gfxStateCache.gpuInputAssembler = null;
                    if (stateCache.glElementArrayBuffer !== gpuBuffer.glBuffer) {
                      gl.bindBuffer(WebGLConstants.ELEMENT_ARRAY_BUFFER, gpuBuffer.glBuffer);
                      stateCache.glElementArrayBuffer = gpuBuffer.glBuffer;
                    }
                    gl.bufferData(WebGLConstants.ELEMENT_ARRAY_BUFFER, gpuBuffer.size, glUsage);
                    gl.bindBuffer(WebGLConstants.ELEMENT_ARRAY_BUFFER, null);
                    stateCache.glElementArrayBuffer = null;
                  }
                }
              } else if (gpuBuffer.usage & BufferUsageBit.UNIFORM) {
                gpuBuffer.glTarget = WebGLConstants.NONE;
                if (gpuBuffer.buffer) {
                  gpuBuffer.vf32 = new Float32Array(gpuBuffer.buffer.buffer);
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
            function WebGLCmdFuncDestroyBuffer(device, gpuBuffer) {
              const {
                gl
              } = device;
              const cache = device.stateCache;
              if (gpuBuffer.glBuffer) {
                switch (gpuBuffer.glTarget) {
                  case WebGLConstants.ARRAY_BUFFER:
                    if (device.extensions.useVAO) {
                      if (cache.glVAO) {
                        device.extensions.OES_vertex_array_object.bindVertexArrayOES(null);
                        cache.glVAO = null;
                      }
                    }
                    gfxStateCache.gpuInputAssembler = null;
                    gl.bindBuffer(WebGLConstants.ARRAY_BUFFER, null);
                    cache.glArrayBuffer = null;
                    break;
                  case WebGLConstants.ELEMENT_ARRAY_BUFFER:
                    if (device.extensions.useVAO) {
                      if (cache.glVAO) {
                        device.extensions.OES_vertex_array_object.bindVertexArrayOES(null);
                        cache.glVAO = null;
                      }
                    }
                    gfxStateCache.gpuInputAssembler = null;
                    gl.bindBuffer(WebGLConstants.ELEMENT_ARRAY_BUFFER, null);
                    cache.glElementArrayBuffer = null;
                    break;
                }
                gl.deleteBuffer(gpuBuffer.glBuffer);
                gpuBuffer.glBuffer = null;
              }
            }
            function WebGLCmdFuncResizeBuffer(device, gpuBuffer) {
              const {
                gl,
                stateCache
              } = device;
              const glUsage = gpuBuffer.memUsage & MemoryUsageBit.HOST ? WebGLConstants.DYNAMIC_DRAW : WebGLConstants.STATIC_DRAW;
              if (gpuBuffer.usage & BufferUsageBit.VERTEX) {
                if (device.extensions.useVAO) {
                  if (stateCache.glVAO) {
                    device.extensions.OES_vertex_array_object.bindVertexArrayOES(null);
                    stateCache.glVAO = null;
                  }
                }
                gfxStateCache.gpuInputAssembler = null;
                if (stateCache.glArrayBuffer !== gpuBuffer.glBuffer) {
                  gl.bindBuffer(WebGLConstants.ARRAY_BUFFER, gpuBuffer.glBuffer);
                }
                if (gpuBuffer.buffer) {
                  gl.bufferData(WebGLConstants.ARRAY_BUFFER, gpuBuffer.buffer, glUsage);
                } else {
                  gl.bufferData(WebGLConstants.ARRAY_BUFFER, gpuBuffer.size, glUsage);
                }
                gl.bindBuffer(WebGLConstants.ARRAY_BUFFER, null);
                stateCache.glArrayBuffer = null;
              } else if (gpuBuffer.usage & BufferUsageBit.INDEX) {
                if (device.extensions.useVAO) {
                  if (stateCache.glVAO) {
                    device.extensions.OES_vertex_array_object.bindVertexArrayOES(null);
                    stateCache.glVAO = null;
                  }
                }
                gfxStateCache.gpuInputAssembler = null;
                if (stateCache.glElementArrayBuffer !== gpuBuffer.glBuffer) {
                  gl.bindBuffer(WebGLConstants.ELEMENT_ARRAY_BUFFER, gpuBuffer.glBuffer);
                }
                if (gpuBuffer.buffer) {
                  gl.bufferData(WebGLConstants.ELEMENT_ARRAY_BUFFER, gpuBuffer.buffer, glUsage);
                } else {
                  gl.bufferData(WebGLConstants.ELEMENT_ARRAY_BUFFER, gpuBuffer.size, glUsage);
                }
                gl.bindBuffer(WebGLConstants.ELEMENT_ARRAY_BUFFER, null);
                stateCache.glElementArrayBuffer = null;
              } else if (gpuBuffer.usage & BufferUsageBit.UNIFORM) {
                if (gpuBuffer.buffer) {
                  gpuBuffer.vf32 = new Float32Array(gpuBuffer.buffer.buffer);
                }
              } else if (gpuBuffer.usage & BufferUsageBit.INDIRECT || gpuBuffer.usage & BufferUsageBit.TRANSFER_DST || gpuBuffer.usage & BufferUsageBit.TRANSFER_SRC) {
                gpuBuffer.glTarget = WebGLConstants.NONE;
              } else {
                errorID(16315);
                gpuBuffer.glTarget = WebGLConstants.NONE;
              }
            }
            function WebGLCmdFuncUpdateBuffer(device, gpuBuffer, buffer, offset, size) {
              if (gpuBuffer.usage & BufferUsageBit.UNIFORM) {
                if (ArrayBuffer.isView(buffer)) {
                  gpuBuffer.vf32.set(buffer, offset / Float32Array.BYTES_PER_ELEMENT);
                } else {
                  gpuBuffer.vf32.set(new Float32Array(buffer), offset / Float32Array.BYTES_PER_ELEMENT);
                }
              } else if (gpuBuffer.usage & BufferUsageBit.INDIRECT) {
                gpuBuffer.indirects.clearDraws();
                const drawInfos = buffer.drawInfos;
                for (let i = 0; i < drawInfos.length; ++i) {
                  gpuBuffer.indirects.setDrawInfo(offset + i, drawInfos[i]);
                }
              } else {
                const buff = buffer;
                const {
                  gl,
                  stateCache
                } = device;
                switch (gpuBuffer.glTarget) {
                  case WebGLConstants.ARRAY_BUFFER:
                    {
                      if (device.extensions.useVAO) {
                        if (stateCache.glVAO) {
                          device.extensions.OES_vertex_array_object.bindVertexArrayOES(null);
                          stateCache.glVAO = null;
                        }
                      }
                      gfxStateCache.gpuInputAssembler = null;
                      if (stateCache.glArrayBuffer !== gpuBuffer.glBuffer) {
                        gl.bindBuffer(WebGLConstants.ARRAY_BUFFER, gpuBuffer.glBuffer);
                        stateCache.glArrayBuffer = gpuBuffer.glBuffer;
                      }
                      break;
                    }
                  case WebGLConstants.ELEMENT_ARRAY_BUFFER:
                    {
                      if (device.extensions.useVAO) {
                        if (stateCache.glVAO) {
                          device.extensions.OES_vertex_array_object.bindVertexArrayOES(null);
                          stateCache.glVAO = null;
                        }
                      }
                      gfxStateCache.gpuInputAssembler = null;
                      if (stateCache.glElementArrayBuffer !== gpuBuffer.glBuffer) {
                        gl.bindBuffer(WebGLConstants.ELEMENT_ARRAY_BUFFER, gpuBuffer.glBuffer);
                        stateCache.glElementArrayBuffer = gpuBuffer.glBuffer;
                      }
                      break;
                    }
                  default:
                    {
                      errorID(16316);
                      return;
                    }
                }
                if (systemInfo.os === OS.IOS && gpuBuffer.memUsage & MemoryUsageBit.HOST && offset === 0 && size === buff.byteLength) {
                  gl.bufferData(gpuBuffer.glTarget, buff, gl.DYNAMIC_DRAW);
                } else if (size === buff.byteLength) {
                  gl.bufferSubData(gpuBuffer.glTarget, offset, buff);
                } else {
                  gl.bufferSubData(gpuBuffer.glTarget, offset, buff.slice(0, size));
                }
              }
            }
            function WebGLCmdFuncCreateTexture(device, gpuTexture) {
              const {
                gl,
                stateCache
              } = device;
              gpuTexture.glFormat = gpuTexture.glInternalFmt = GFXFormatToWebGLFormat(gpuTexture.format);
              gpuTexture.glType = GFXFormatToWebGLType(gpuTexture.format);
              let w = gpuTexture.width;
              let h = gpuTexture.height;
              switch (gpuTexture.type) {
                case TextureType.TEX2D:
                  {
                    gpuTexture.glTarget = WebGLConstants.TEXTURE_2D;
                    const maxSize = max(w, h);
                    if (maxSize > device.capabilities.maxTextureSize) {
                      errorID(9100, maxSize, device.capabilities.maxTextureSize);
                    }
                    if (!device.textureExclusive[gpuTexture.format] && (!device.extensions.WEBGL_depth_texture || BYTEDANCE) && FormatInfos[gpuTexture.format].hasDepth) {
                      gpuTexture.glInternalFmt = GFXFormatToWebGLInternalFormat(gpuTexture.format);
                      gpuTexture.glRenderbuffer = gl.createRenderbuffer();
                      if (gpuTexture.size > 0) {
                        if (stateCache.glRenderbuffer !== gpuTexture.glRenderbuffer) {
                          gl.bindRenderbuffer(WebGLConstants.RENDERBUFFER, gpuTexture.glRenderbuffer);
                          stateCache.glRenderbuffer = gpuTexture.glRenderbuffer;
                        }
                        gl.renderbufferStorage(WebGLConstants.RENDERBUFFER, gpuTexture.glInternalFmt, w, h);
                      }
                    } else {
                      gpuTexture.glTexture = gl.createTexture();
                      if (gpuTexture.size > 0) {
                        const glTexUnit = stateCache.glTexUnits[stateCache.texUnit];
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
                          for (let i = 0; i < gpuTexture.mipLevel; ++i) {
                            gl.texImage2D(WebGLConstants.TEXTURE_2D, i, gpuTexture.glInternalFmt, w, h, 0, gpuTexture.glFormat, gpuTexture.glType, null);
                            w = max(1, w >> 1);
                            h = max(1, h >> 1);
                          }
                        }
                        if (gpuTexture.isPowerOf2) {
                          gpuTexture.glWrapS = WebGLConstants.REPEAT;
                          gpuTexture.glWrapT = WebGLConstants.REPEAT;
                        } else {
                          gpuTexture.glWrapS = WebGLConstants.CLAMP_TO_EDGE;
                          gpuTexture.glWrapT = WebGLConstants.CLAMP_TO_EDGE;
                        }
                        gpuTexture.glMinFilter = WebGLConstants.LINEAR;
                        gpuTexture.glMagFilter = WebGLConstants.LINEAR;
                        gl.texParameteri(gpuTexture.glTarget, WebGLConstants.TEXTURE_WRAP_S, gpuTexture.glWrapS);
                        gl.texParameteri(gpuTexture.glTarget, WebGLConstants.TEXTURE_WRAP_T, gpuTexture.glWrapT);
                        gl.texParameteri(gpuTexture.glTarget, WebGLConstants.TEXTURE_MIN_FILTER, gpuTexture.glMinFilter);
                        gl.texParameteri(gpuTexture.glTarget, WebGLConstants.TEXTURE_MAG_FILTER, gpuTexture.glMagFilter);
                      }
                    }
                    break;
                  }
                case TextureType.CUBE:
                  {
                    gpuTexture.glTarget = WebGLConstants.TEXTURE_CUBE_MAP;
                    const maxSize = max(w, h);
                    if (maxSize > device.capabilities.maxCubeMapTextureSize) {
                      errorID(9100, maxSize, device.capabilities.maxTextureSize);
                    }
                    gpuTexture.glTexture = gl.createTexture();
                    if (gpuTexture.size > 0) {
                      const glTexUnit = stateCache.glTexUnits[stateCache.texUnit];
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
                        for (let f = 0; f < 6; ++f) {
                          w = gpuTexture.width;
                          h = gpuTexture.height;
                          for (let i = 0; i < gpuTexture.mipLevel; ++i) {
                            gl.texImage2D(WebGLConstants.TEXTURE_CUBE_MAP_POSITIVE_X + f, i, gpuTexture.glInternalFmt, w, h, 0, gpuTexture.glFormat, gpuTexture.glType, null);
                            w = max(1, w >> 1);
                            h = max(1, h >> 1);
                          }
                        }
                      }
                      if (gpuTexture.isPowerOf2) {
                        gpuTexture.glWrapS = WebGLConstants.REPEAT;
                        gpuTexture.glWrapT = WebGLConstants.REPEAT;
                      } else {
                        gpuTexture.glWrapS = WebGLConstants.CLAMP_TO_EDGE;
                        gpuTexture.glWrapT = WebGLConstants.CLAMP_TO_EDGE;
                      }
                      gpuTexture.glMinFilter = WebGLConstants.LINEAR;
                      gpuTexture.glMagFilter = WebGLConstants.LINEAR;
                      gl.texParameteri(gpuTexture.glTarget, WebGLConstants.TEXTURE_WRAP_S, gpuTexture.glWrapS);
                      gl.texParameteri(gpuTexture.glTarget, WebGLConstants.TEXTURE_WRAP_T, gpuTexture.glWrapT);
                      gl.texParameteri(gpuTexture.glTarget, WebGLConstants.TEXTURE_MIN_FILTER, gpuTexture.glMinFilter);
                      gl.texParameteri(gpuTexture.glTarget, WebGLConstants.TEXTURE_MAG_FILTER, gpuTexture.glMagFilter);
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
            function WebGLCmdFuncDestroyTexture(device, gpuTexture) {
              const {
                gl,
                stateCache
              } = device;
              if (gpuTexture.glTexture) {
                const glTexUnits = stateCache.glTexUnits;
                let texUnit = stateCache.texUnit;
                gl.deleteTexture(gpuTexture.glTexture);
                for (let i = 0; i < glTexUnits.length; i++) {
                  if (glTexUnits[i].glTexture === gpuTexture.glTexture) {
                    gl.activeTexture(WebGLConstants.TEXTURE0 + i);
                    texUnit = i;
                    gl.bindTexture(gpuTexture.glTarget, null);
                    glTexUnits[i].glTexture = null;
                  }
                }
                stateCache.texUnit = texUnit;
                gpuTexture.glTexture = null;
              }
              if (gpuTexture.glRenderbuffer) {
                const glRenderbuffer = stateCache.glRenderbuffer;
                gl.deleteRenderbuffer(gpuTexture.glRenderbuffer);
                if (glRenderbuffer === gpuTexture.glRenderbuffer) {
                  gl.bindRenderbuffer(WebGLConstants.RENDERBUFFER, null);
                  stateCache.glRenderbuffer = null;
                }
                gpuTexture.glRenderbuffer = null;
              }
            }
            function WebGLCmdFuncResizeTexture(device, gpuTexture) {
              if (!gpuTexture.size) return;
              const {
                gl,
                stateCache
              } = device;
              let w = gpuTexture.width;
              let h = gpuTexture.height;
              switch (gpuTexture.type) {
                case TextureType.TEX2D:
                  {
                    gpuTexture.glTarget = WebGLConstants.TEXTURE_2D;
                    const maxSize = max(w, h);
                    if (maxSize > device.capabilities.maxTextureSize) {
                      errorID(9100, maxSize, device.capabilities.maxTextureSize);
                    }
                    if (gpuTexture.glRenderbuffer) {
                      if (stateCache.glRenderbuffer !== gpuTexture.glRenderbuffer) {
                        gl.bindRenderbuffer(WebGLConstants.RENDERBUFFER, gpuTexture.glRenderbuffer);
                        stateCache.glRenderbuffer = gpuTexture.glRenderbuffer;
                      }
                      gl.renderbufferStorage(WebGLConstants.RENDERBUFFER, gpuTexture.glInternalFmt, w, h);
                    } else if (gpuTexture.glTexture) {
                      const glTexUnit = stateCache.glTexUnits[stateCache.texUnit];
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
                        for (let i = 0; i < gpuTexture.mipLevel; ++i) {
                          gl.texImage2D(WebGLConstants.TEXTURE_2D, i, gpuTexture.glInternalFmt, w, h, 0, gpuTexture.glFormat, gpuTexture.glType, null);
                          w = max(1, w >> 1);
                          h = max(1, h >> 1);
                        }
                      }
                    }
                    break;
                  }
                case TextureType.CUBE:
                  {
                    gpuTexture.glTarget = WebGLConstants.TEXTURE_CUBE_MAP;
                    const maxSize = max(w, h);
                    if (maxSize > device.capabilities.maxCubeMapTextureSize) {
                      errorID(9100, maxSize, device.capabilities.maxTextureSize);
                    }
                    const glTexUnit = stateCache.glTexUnits[stateCache.texUnit];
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
                      for (let f = 0; f < 6; ++f) {
                        w = gpuTexture.width;
                        h = gpuTexture.height;
                        for (let i = 0; i < gpuTexture.mipLevel; ++i) {
                          gl.texImage2D(WebGLConstants.TEXTURE_CUBE_MAP_POSITIVE_X + f, i, gpuTexture.glInternalFmt, w, h, 0, gpuTexture.glFormat, gpuTexture.glType, null);
                          w = max(1, w >> 1);
                          h = max(1, h >> 1);
                        }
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
            function WebGLCmdFuncCreateFramebuffer(device, gpuFramebuffer) {
              for (let i = 0; i < gpuFramebuffer.gpuColorTextures.length; ++i) {
                const tex = gpuFramebuffer.gpuColorTextures[i];
                if (tex.isSwapchainTexture) {
                  gpuFramebuffer.isOffscreen = false;
                  return;
                }
              }
              const {
                gl,
                stateCache
              } = device;
              const attachments = [];
              const glFramebuffer = gl.createFramebuffer();
              if (glFramebuffer) {
                gpuFramebuffer.glFramebuffer = glFramebuffer;
                if (stateCache.glFramebuffer !== gpuFramebuffer.glFramebuffer) {
                  gl.bindFramebuffer(WebGLConstants.FRAMEBUFFER, gpuFramebuffer.glFramebuffer);
                }
                for (let i = 0; i < gpuFramebuffer.gpuColorTextures.length; ++i) {
                  const gpuTexture = gpuFramebuffer.gpuColorTextures[i];
                  if (gpuTexture) {
                    if (gpuTexture.glTexture) {
                      gl.framebufferTexture2D(WebGLConstants.FRAMEBUFFER, WebGLConstants.COLOR_ATTACHMENT0 + i, gpuTexture.glTarget, gpuTexture.glTexture, 0);
                    } else {
                      gl.framebufferRenderbuffer(WebGLConstants.FRAMEBUFFER, WebGLConstants.COLOR_ATTACHMENT0 + i, WebGLConstants.RENDERBUFFER, gpuTexture.glRenderbuffer);
                    }
                    attachments.push(WebGLConstants.COLOR_ATTACHMENT0 + i);
                    gpuFramebuffer.width = min(gpuFramebuffer.width, gpuTexture.width);
                    gpuFramebuffer.height = min(gpuFramebuffer.height, gpuTexture.height);
                  }
                }
                const dst = gpuFramebuffer.gpuDepthStencilTexture;
                if (dst) {
                  const glAttachment = FormatInfos[dst.format].hasStencil ? WebGLConstants.DEPTH_STENCIL_ATTACHMENT : WebGLConstants.DEPTH_ATTACHMENT;
                  if (dst.glTexture) {
                    gl.framebufferTexture2D(WebGLConstants.FRAMEBUFFER, glAttachment, dst.glTarget, dst.glTexture, 0);
                  } else {
                    gl.framebufferRenderbuffer(WebGLConstants.FRAMEBUFFER, glAttachment, WebGLConstants.RENDERBUFFER, dst.glRenderbuffer);
                  }
                  gpuFramebuffer.width = min(gpuFramebuffer.width, dst.width);
                  gpuFramebuffer.height = min(gpuFramebuffer.height, dst.height);
                }
                if (device.extensions.WEBGL_draw_buffers) {
                  device.extensions.WEBGL_draw_buffers.drawBuffersWEBGL(attachments);
                }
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
                if (stateCache.glFramebuffer !== gpuFramebuffer.glFramebuffer) {
                  gl.bindFramebuffer(WebGLConstants.FRAMEBUFFER, stateCache.glFramebuffer);
                }
              }
            }
            function WebGLCmdFuncDestroyFramebuffer(device, gpuFramebuffer) {
              const {
                gl,
                stateCache
              } = device;
              if (gpuFramebuffer.glFramebuffer) {
                gl.deleteFramebuffer(gpuFramebuffer.glFramebuffer);
                if (stateCache.glFramebuffer === gpuFramebuffer.glFramebuffer) {
                  gl.bindFramebuffer(WebGLConstants.FRAMEBUFFER, null);
                  stateCache.glFramebuffer = null;
                }
                gpuFramebuffer.glFramebuffer = null;
              }
            }
            function WebGLCmdFuncCreateShader(device, gpuShader) {
              const {
                gl,
                stateCache
              } = device;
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
                  gl.shaderSource(gpuStage.glShader, gpuStage.source);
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
              for (let k = 0; k < gpuShader.gpuStages.length; k++) {
                const gpuStage = gpuShader.gpuStages[k];
                gl.attachShader(gpuShader.glProgram, gpuStage.glShader);
              }
              gl.linkProgram(gpuShader.glProgram);
              if (device.extensions.destroyShadersImmediately) {
                for (let k = 0; k < gpuShader.gpuStages.length; k++) {
                  const gpuStage = gpuShader.gpuStages[k];
                  if (gpuStage.glShader) {
                    gl.detachShader(gpuShader.glProgram, gpuStage.glShader);
                    gl.deleteShader(gpuStage.glShader);
                    gpuStage.glShader = null;
                  }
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
                  const {
                    type: attribType,
                    name: attribName,
                    size: attribSize
                  } = attribInfo;
                  let varName;
                  const nameOffset = attribName.indexOf('[');
                  if (nameOffset !== -1) {
                    varName = attribName.substring(0, nameOffset);
                  } else {
                    varName = attribName;
                  }
                  const glLoc = gl.getAttribLocation(gpuShader.glProgram, varName);
                  const gfxType = WebGLTypeToGFXType(attribType);
                  const stride = WebGLGetTypeSize(attribType);
                  gpuShader.glInputs[i] = {
                    binding: glLoc,
                    name: varName,
                    type: gfxType,
                    stride,
                    count: attribSize,
                    size: stride * attribSize,
                    glType: attribType,
                    glLoc
                  };
                }
              }
              if (gpuShader.blocks.length > 0) {
                gpuShader.glBlocks = new Array(gpuShader.blocks.length);
                for (let i = 0; i < gpuShader.blocks.length; ++i) {
                  const block = gpuShader.blocks[i];
                  const glBlock = {
                    set: block.set,
                    binding: block.binding,
                    name: block.name,
                    size: 0,
                    glUniforms: new Array(block.members.length),
                    glActiveUniforms: []
                  };
                  gpuShader.glBlocks[i] = glBlock;
                  for (let u = 0; u < block.members.length; ++u) {
                    const uniform = block.members[u];
                    const glType = GFXTypeToWebGLType(uniform.type);
                    const stride = WebGLGetTypeSize(glType);
                    const size = stride * uniform.count;
                    glBlock.glUniforms[u] = {
                      binding: -1,
                      name: uniform.name,
                      type: uniform.type,
                      stride,
                      count: uniform.count,
                      size,
                      offset: 0,
                      glType,
                      glLoc: null,
                      array: null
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
              const activeUniformCount = gl.getProgramParameter(gpuShader.glProgram, WebGLConstants.ACTIVE_UNIFORMS);
              for (let i = 0; i < activeUniformCount; ++i) {
                const uniformInfo = gl.getActiveUniform(gpuShader.glProgram, i);
                if (uniformInfo) {
                  const isSampler = uniformInfo.type === WebGLConstants.SAMPLER_2D || uniformInfo.type === WebGLConstants.SAMPLER_CUBE;
                  if (!isSampler) {
                    const glLoc = gl.getUniformLocation(gpuShader.glProgram, uniformInfo.name);
                    if (device.extensions.isLocationActive(glLoc)) {
                      let varName;
                      const nameOffset = uniformInfo.name.indexOf('[');
                      if (nameOffset !== -1) {
                        varName = uniformInfo.name.substring(0, nameOffset);
                      } else {
                        varName = uniformInfo.name;
                      }
                      for (let j = 0; j < gpuShader.glBlocks.length; j++) {
                        const glBlock = gpuShader.glBlocks[j];
                        for (let k = 0; k < glBlock.glUniforms.length; k++) {
                          const glUniform = glBlock.glUniforms[k];
                          if (glUniform.name === varName) {
                            glUniform.glLoc = glLoc;
                            glUniform.count = uniformInfo.size;
                            glUniform.size = glUniform.stride * glUniform.count;
                            glUniform.array = new (GFXTypeToTypedArrayCtor(glUniform.type))(glUniform.size / 4);
                            glBlock.glActiveUniforms.push(glUniform);
                            break;
                          }
                        }
                      }
                    }
                  }
                }
              }
              for (let j = 0; j < gpuShader.glBlocks.length; j++) {
                const glBlock = gpuShader.glBlocks[j];
                for (let k = 0; k < glBlock.glUniforms.length; k++) {
                  const glUniform = glBlock.glUniforms[k];
                  glUniform.offset = glBlock.size / 4;
                  glBlock.size += glUniform.size;
                }
              }
              const glActiveSamplers = [];
              const glActiveSamplerLocations = [];
              const {
                bindingMappings,
                capabilities
              } = device;
              const {
                texUnitCacheMap
              } = device.stateCache;
              const {
                maxTextureUnits
              } = capabilities;
              if (!(cclegacy.rendering && cclegacy.rendering.enableEffectImport)) {
                let flexibleSetBaseOffset = 0;
                for (let i = 0; i < gpuShader.blocks.length; ++i) {
                  if (gpuShader.blocks[i].set === bindingMappings.flexibleSet) {
                    flexibleSetBaseOffset++;
                  }
                }
                let arrayOffset = 0;
                for (let i = 0; i < gpuShader.samplerTextures.length; ++i) {
                  const sampler = gpuShader.samplerTextures[i];
                  const glLoc = gl.getUniformLocation(gpuShader.glProgram, sampler.name);
                  if (device.extensions.isLocationActive(glLoc)) {
                    glActiveSamplers.push(gpuShader.glSamplerTextures[i]);
                    glActiveSamplerLocations.push(glLoc);
                  }
                  if (texUnitCacheMap[sampler.name] === undefined) {
                    let binding = sampler.binding + bindingMappings.samplerTextureOffsets[sampler.set] + arrayOffset;
                    if (sampler.set === bindingMappings.flexibleSet) {
                      binding -= flexibleSetBaseOffset;
                    }
                    texUnitCacheMap[sampler.name] = binding % maxTextureUnits;
                    arrayOffset += sampler.count - 1;
                  }
                }
              } else {
                for (let i = 0; i < gpuShader.samplerTextures.length; ++i) {
                  const sampler = gpuShader.samplerTextures[i];
                  const glLoc = gl.getUniformLocation(gpuShader.glProgram, sampler.name);
                  if (device.extensions.isLocationActive(glLoc)) {
                    glActiveSamplers.push(gpuShader.glSamplerTextures[i]);
                    glActiveSamplerLocations.push(glLoc);
                  }
                  if (texUnitCacheMap[sampler.name] === undefined) {
                    texUnitCacheMap[sampler.name] = sampler.flattened % maxTextureUnits;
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
                        cachedUnit = (cachedUnit + 1) % maxTextureUnits;
                      }
                      glSampler.units.push(cachedUnit);
                      usedTexUnits[cachedUnit] = true;
                    }
                  }
                }
                let unitIdx = 0;
                for (let i = 0; i < glActiveSamplers.length; ++i) {
                  const glSampler = glActiveSamplers[i];
                  if (!device.extensions.isLocationActive(glSampler.glLoc)) {
                    glSampler.glLoc = glActiveSamplerLocations[i];
                    for (let t = 0; t < glSampler.count; ++t) {
                      while (usedTexUnits[unitIdx]) {
                        unitIdx = (unitIdx + 1) % maxTextureUnits;
                      }
                      if (texUnitCacheMap[glSampler.name] === undefined) {
                        texUnitCacheMap[glSampler.name] = unitIdx;
                      }
                      glSampler.units.push(unitIdx);
                      usedTexUnits[unitIdx] = true;
                    }
                  }
                }
                if (stateCache.glProgram !== gpuShader.glProgram) {
                  gl.useProgram(gpuShader.glProgram);
                }
                for (let i = 0; i < glActiveSamplers.length; i++) {
                  const glSampler = glActiveSamplers[i];
                  glSampler.glUnits = new Int32Array(glSampler.units);
                  gl.uniform1iv(glSampler.glLoc, glSampler.glUnits);
                }
                if (stateCache.glProgram !== gpuShader.glProgram) {
                  gl.useProgram(stateCache.glProgram);
                }
              }
              for (let i = 0; i < gpuShader.glBlocks.length;) {
                if (gpuShader.glBlocks[i].glActiveUniforms.length) {
                  i++;
                } else {
                  gpuShader.glBlocks[i] = gpuShader.glBlocks[gpuShader.glBlocks.length - 1];
                  gpuShader.glBlocks.length--;
                }
              }
              gpuShader.glSamplerTextures = glActiveSamplers;
            }
            function WebGLCmdFuncDestroyShader(device, gpuShader) {
              if (gpuShader.glProgram) {
                const {
                  gl,
                  stateCache
                } = device;
                if (!device.extensions.destroyShadersImmediately) {
                  for (let k = 0; k < gpuShader.gpuStages.length; k++) {
                    const gpuStage = gpuShader.gpuStages[k];
                    if (gpuStage.glShader) {
                      gl.detachShader(gpuShader.glProgram, gpuStage.glShader);
                      gl.deleteShader(gpuStage.glShader);
                      gpuStage.glShader = null;
                    }
                  }
                }
                gl.deleteProgram(gpuShader.glProgram);
                if (stateCache.glProgram === gpuShader.glProgram) {
                  gl.useProgram(null);
                  stateCache.glProgram = null;
                }
                gpuShader.glProgram = null;
              }
            }
            function WebGLCmdFuncCreateInputAssember(device, gpuInputAssembler) {
              gpuInputAssembler.glAttribs = new Array(gpuInputAssembler.attributes.length);
              const offsets = [0, 0, 0, 0, 0, 0, 0, 0];
              for (let i = 0; i < gpuInputAssembler.attributes.length; ++i) {
                const attrib = gpuInputAssembler.attributes[i];
                const {
                  format: attribFormat,
                  isNormalized: attribIsNormalized,
                  isInstanced: attribIsInstanced
                } = attrib;
                const stream = attrib.stream !== undefined ? attrib.stream : 0;
                const gpuBuffer = gpuInputAssembler.gpuVertexBuffers[stream];
                const glType = GFXFormatToWebGLType(attribFormat);
                const {
                  size
                } = FormatInfos[attribFormat];
                gpuInputAssembler.glAttribs[i] = {
                  name: attrib.name,
                  glBuffer: gpuBuffer.glBuffer,
                  glType,
                  size,
                  count: FormatInfos[attribFormat].count,
                  stride: gpuBuffer.stride,
                  componentCount: WebGLGetComponentCount(glType),
                  isNormalized: attribIsNormalized !== undefined ? attribIsNormalized : false,
                  isInstanced: attribIsInstanced !== undefined ? attribIsInstanced : false,
                  offset: offsets[stream]
                };
                offsets[stream] += size;
              }
            }
            function WebGLCmdFuncDestroyInputAssembler(device, gpuInputAssembler) {
              const {
                stateCache
              } = device;
              const it = gpuInputAssembler.glVAOs.values();
              let res = it.next();
              const OES_vertex_array_object = device.extensions.OES_vertex_array_object;
              let glVAO = stateCache.glVAO;
              while (!res.done) {
                OES_vertex_array_object.deleteVertexArrayOES(res.value);
                if (glVAO === res.value) {
                  OES_vertex_array_object.bindVertexArrayOES(null);
                  glVAO = null;
                }
                res = it.next();
              }
              stateCache.glVAO = glVAO;
              gpuInputAssembler.glVAOs.clear();
            }
            const gfxStateCache = {
              gpuPipelineState: null,
              gpuInputAssembler: null,
              glPrimitive: 0
            };
            const realRenderArea = new Rect();
            function WebGLCmdFuncBeginRenderPass(device, gpuRenderPass, gpuFramebuffer, renderArea, clearColors, clearDepth, clearStencil) {
              const {
                gl
              } = device;
              const cache = device.stateCache;
              let clears = 0;
              if (gpuFramebuffer) {
                const lodLevel = gpuFramebuffer.lodLevel;
                realRenderArea.x = renderArea.x << lodLevel;
                realRenderArea.y = renderArea.y << lodLevel;
                realRenderArea.width = renderArea.width << lodLevel;
                realRenderArea.height = renderArea.height << lodLevel;
              }
              if (gpuFramebuffer && gpuRenderPass) {
                const curGPUFrameBuffer = gpuFramebuffer.glFramebuffer;
                const {
                  x: realRenderAreaX,
                  y: realRenderAreaY,
                  width: realRenderAreaWidth,
                  height: realRenderAreaHeight
                } = realRenderArea;
                if (cache.glFramebuffer !== curGPUFrameBuffer) {
                  gl.bindFramebuffer(WebGLConstants.FRAMEBUFFER, curGPUFrameBuffer);
                  cache.glFramebuffer = curGPUFrameBuffer;
                }
                const cacheViewport = cache.viewport;
                if (cacheViewport.left !== realRenderAreaX || cacheViewport.top !== realRenderAreaY || cacheViewport.width !== realRenderAreaWidth || cacheViewport.height !== realRenderAreaHeight) {
                  gl.viewport(realRenderAreaX, realRenderAreaY, realRenderAreaWidth, realRenderAreaHeight);
                  cacheViewport.left = realRenderAreaX;
                  cacheViewport.top = realRenderAreaY;
                  cacheViewport.width = realRenderAreaWidth;
                  cacheViewport.height = realRenderAreaHeight;
                }
                const cacheScissorRect = cache.scissorRect;
                if (cacheScissorRect.x !== realRenderAreaX || cacheScissorRect.y !== realRenderAreaY || cacheScissorRect.width !== realRenderAreaWidth || cacheScissorRect.height !== realRenderAreaHeight) {
                  gl.scissor(realRenderAreaX, realRenderAreaY, realRenderAreaWidth, realRenderAreaHeight);
                  cacheScissorRect.x = realRenderAreaX;
                  cacheScissorRect.y = realRenderAreaY;
                  cacheScissorRect.width = realRenderAreaWidth;
                  cacheScissorRect.height = realRenderAreaHeight;
                }
                let clearCount = clearColors.length;
                if (!device.extensions.WEBGL_draw_buffers) {
                  clearCount = 1;
                }
                const cacheDSS = cache.dss;
                for (let j = 0; j < clearCount; ++j) {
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
                          const clearColor = clearColors[0];
                          gl.clearColor(clearColor.x, clearColor.y, clearColor.z, clearColor.w);
                          clears |= WebGLConstants.COLOR_BUFFER_BIT;
                          break;
                        }
                      case LoadOp.DISCARD:
                        {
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
                          if (!cacheDSS.depthWrite) {
                            gl.depthMask(true);
                          }
                          gl.clearDepth(clearDepth);
                          clears |= WebGLConstants.DEPTH_BUFFER_BIT;
                          break;
                        }
                      case LoadOp.DISCARD:
                        {
                          break;
                        }
                    }
                    if (FormatInfos[gpuRenderPass.depthStencilAttachment.format].hasStencil) {
                      switch (gpuRenderPass.depthStencilAttachment.stencilLoadOp) {
                        case LoadOp.LOAD:
                          break;
                        case LoadOp.CLEAR:
                          {
                            if (!cacheDSS.stencilWriteMaskFront) {
                              gl.stencilMaskSeparate(WebGLConstants.FRONT, 0xffff);
                            }
                            if (!cacheDSS.stencilWriteMaskBack) {
                              gl.stencilMaskSeparate(WebGLConstants.BACK, 0xffff);
                            }
                            gl.clearStencil(clearStencil);
                            clears |= WebGLConstants.STENCIL_BUFFER_BIT;
                            break;
                          }
                        case LoadOp.DISCARD:
                          {
                            break;
                          }
                      }
                    }
                  }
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
                if (clears & WebGLConstants.DEPTH_BUFFER_BIT && !cacheDSS.depthWrite) {
                  gl.depthMask(false);
                }
                if (clears & WebGLConstants.STENCIL_BUFFER_BIT) {
                  if (!cacheDSS.stencilWriteMaskFront) {
                    gl.stencilMaskSeparate(WebGLConstants.FRONT, 0);
                  }
                  if (!cacheDSS.stencilWriteMaskBack) {
                    gl.stencilMaskSeparate(WebGLConstants.BACK, 0);
                  }
                }
              }
            }
            function WebGLCmdFuncBindStates(device, gpuPipelineState, gpuInputAssembler, gpuDescriptorSets, dynamicOffsets, dynamicStates) {
              const {
                gl
              } = device;
              const cache = device.stateCache;
              const cacheDSS = cache.dss;
              const cacheBS = cache.bs;
              const gpuShader = gpuPipelineState && gpuPipelineState.gpuShader;
              let isShaderChanged = false;
              let glWrapS;
              let glWrapT;
              let glMinFilter;
              if (gpuPipelineState && gfxStateCache.gpuPipelineState !== gpuPipelineState) {
                gfxStateCache.gpuPipelineState = gpuPipelineState;
                gfxStateCache.glPrimitive = gpuPipelineState.glPrimitive;
                if (gpuPipelineState.gpuShader) {
                  const {
                    glProgram
                  } = gpuPipelineState.gpuShader;
                  if (cache.glProgram !== glProgram) {
                    gl.useProgram(glProgram);
                    cache.glProgram = glProgram;
                    isShaderChanged = true;
                  }
                }
                const {
                  rs
                } = gpuPipelineState;
                const cacheRS = cache.rs;
                if (rs) {
                  if (cacheRS.cullMode !== rs.cullMode) {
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
                    cacheRS.cullMode = rs.cullMode;
                  }
                  const isFrontFaceCCW = rs.isFrontFaceCCW;
                  if (cacheRS.isFrontFaceCCW !== isFrontFaceCCW) {
                    gl.frontFace(isFrontFaceCCW ? WebGLConstants.CCW : WebGLConstants.CW);
                    cacheRS.isFrontFaceCCW = isFrontFaceCCW;
                  }
                  if (cacheRS.depthBias !== rs.depthBias || cacheRS.depthBiasSlop !== rs.depthBiasSlop) {
                    gl.polygonOffset(rs.depthBias, rs.depthBiasSlop);
                    cacheRS.depthBias = rs.depthBias;
                    cacheRS.depthBiasSlop = rs.depthBiasSlop;
                  }
                  if (cacheRS.lineWidth !== rs.lineWidth) {
                    gl.lineWidth(rs.lineWidth);
                    cacheRS.lineWidth = rs.lineWidth;
                  }
                }
                const {
                  dss
                } = gpuPipelineState;
                if (dss) {
                  if (cacheDSS.depthTest !== dss.depthTest) {
                    if (dss.depthTest) {
                      gl.enable(WebGLConstants.DEPTH_TEST);
                    } else {
                      gl.disable(WebGLConstants.DEPTH_TEST);
                    }
                    cacheDSS.depthTest = dss.depthTest;
                  }
                  if (cacheDSS.depthWrite !== dss.depthWrite) {
                    gl.depthMask(dss.depthWrite);
                    cacheDSS.depthWrite = dss.depthWrite;
                  }
                  if (cacheDSS.depthFunc !== dss.depthFunc) {
                    gl.depthFunc(WebGLCmpFuncs[dss.depthFunc]);
                    cacheDSS.depthFunc = dss.depthFunc;
                  }
                  if (cacheDSS.stencilTestFront !== dss.stencilTestFront || cacheDSS.stencilTestBack !== dss.stencilTestBack) {
                    if (dss.stencilTestFront || dss.stencilTestBack) {
                      gl.enable(WebGLConstants.STENCIL_TEST);
                    } else {
                      gl.disable(WebGLConstants.STENCIL_TEST);
                    }
                    cacheDSS.stencilTestFront = dss.stencilTestFront;
                    cacheDSS.stencilTestBack = dss.stencilTestBack;
                  }
                  if (cacheDSS.stencilFuncFront !== dss.stencilFuncFront || cacheDSS.stencilRefFront !== dss.stencilRefFront || cacheDSS.stencilReadMaskFront !== dss.stencilReadMaskFront) {
                    gl.stencilFuncSeparate(WebGLConstants.FRONT, WebGLCmpFuncs[dss.stencilFuncFront], dss.stencilRefFront, dss.stencilReadMaskFront);
                    cacheDSS.stencilFuncFront = dss.stencilFuncFront;
                    cacheDSS.stencilRefFront = dss.stencilRefFront;
                    cacheDSS.stencilReadMaskFront = dss.stencilReadMaskFront;
                  }
                  if (cacheDSS.stencilFailOpFront !== dss.stencilFailOpFront || cacheDSS.stencilZFailOpFront !== dss.stencilZFailOpFront || cacheDSS.stencilPassOpFront !== dss.stencilPassOpFront) {
                    gl.stencilOpSeparate(WebGLConstants.FRONT, WebGLStencilOps[dss.stencilFailOpFront], WebGLStencilOps[dss.stencilZFailOpFront], WebGLStencilOps[dss.stencilPassOpFront]);
                    cacheDSS.stencilFailOpFront = dss.stencilFailOpFront;
                    cacheDSS.stencilZFailOpFront = dss.stencilZFailOpFront;
                    cacheDSS.stencilPassOpFront = dss.stencilPassOpFront;
                  }
                  if (cacheDSS.stencilWriteMaskFront !== dss.stencilWriteMaskFront) {
                    gl.stencilMaskSeparate(WebGLConstants.FRONT, dss.stencilWriteMaskFront);
                    cacheDSS.stencilWriteMaskFront = dss.stencilWriteMaskFront;
                  }
                  if (cacheDSS.stencilFuncBack !== dss.stencilFuncBack || cacheDSS.stencilRefBack !== dss.stencilRefBack || cacheDSS.stencilReadMaskBack !== dss.stencilReadMaskBack) {
                    gl.stencilFuncSeparate(WebGLConstants.BACK, WebGLCmpFuncs[dss.stencilFuncBack], dss.stencilRefBack, dss.stencilReadMaskBack);
                    cacheDSS.stencilFuncBack = dss.stencilFuncBack;
                    cacheDSS.stencilRefBack = dss.stencilRefBack;
                    cacheDSS.stencilReadMaskBack = dss.stencilReadMaskBack;
                  }
                  if (cacheDSS.stencilFailOpBack !== dss.stencilFailOpBack || cacheDSS.stencilZFailOpBack !== dss.stencilZFailOpBack || cacheDSS.stencilPassOpBack !== dss.stencilPassOpBack) {
                    gl.stencilOpSeparate(WebGLConstants.BACK, WebGLStencilOps[dss.stencilFailOpBack], WebGLStencilOps[dss.stencilZFailOpBack], WebGLStencilOps[dss.stencilPassOpBack]);
                    cacheDSS.stencilFailOpBack = dss.stencilFailOpBack;
                    cacheDSS.stencilZFailOpBack = dss.stencilZFailOpBack;
                    cacheDSS.stencilPassOpBack = dss.stencilPassOpBack;
                  }
                  if (cacheDSS.stencilWriteMaskBack !== dss.stencilWriteMaskBack) {
                    gl.stencilMaskSeparate(WebGLConstants.BACK, dss.stencilWriteMaskBack);
                    cacheDSS.stencilWriteMaskBack = dss.stencilWriteMaskBack;
                  }
                }
                const {
                  bs
                } = gpuPipelineState;
                if (bs) {
                  if (cacheBS.isA2C !== bs.isA2C) {
                    if (bs.isA2C) {
                      gl.enable(WebGLConstants.SAMPLE_ALPHA_TO_COVERAGE);
                    } else {
                      gl.disable(WebGLConstants.SAMPLE_ALPHA_TO_COVERAGE);
                    }
                    cacheBS.isA2C = bs.isA2C;
                  }
                  if (cacheBS.blendColor.x !== bs.blendColor.x || cacheBS.blendColor.y !== bs.blendColor.y || cacheBS.blendColor.z !== bs.blendColor.z || cacheBS.blendColor.w !== bs.blendColor.w) {
                    gl.blendColor(bs.blendColor.x, bs.blendColor.y, bs.blendColor.z, bs.blendColor.w);
                    cacheBS.blendColor.x = bs.blendColor.x;
                    cacheBS.blendColor.y = bs.blendColor.y;
                    cacheBS.blendColor.z = bs.blendColor.z;
                    cacheBS.blendColor.w = bs.blendColor.w;
                  }
                  const target0 = bs.targets[0];
                  const target0Cache = cacheBS.targets[0];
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
                  const descriptorIdx = gpuDescriptorSet && gpuDescriptorSet.descriptorIndices[glBlock.binding];
                  const gpuDescriptor = descriptorIdx >= 0 && gpuDescriptorSet.gpuDescriptors[descriptorIdx];
                  let vf32 = null;
                  let offset = 0;
                  if (gpuDescriptor && gpuDescriptor.gpuBuffer) {
                    const {
                      gpuBuffer
                    } = gpuDescriptor;
                    const dynamicOffsetIndexSet = dynamicOffsetIndices[glBlock.set];
                    const dynamicOffsetIndex = dynamicOffsetIndexSet && dynamicOffsetIndexSet[glBlock.binding];
                    if (dynamicOffsetIndex >= 0) {
                      offset = dynamicOffsets[dynamicOffsetIndex];
                    }
                    if ('vf32' in gpuBuffer) {
                      vf32 = gpuBuffer.vf32;
                    } else {
                      offset += gpuBuffer.offset;
                      vf32 = gpuBuffer.gpuBuffer.vf32;
                    }
                    offset >>= 2;
                  }
                  if (!vf32) {
                    continue;
                  }
                  const uniformLen = glBlock.glActiveUniforms.length;
                  for (let l = 0; l < uniformLen; l++) {
                    const glUniform = glBlock.glActiveUniforms[l];
                    switch (glUniform.glType) {
                      case WebGLConstants.BOOL:
                      case WebGLConstants.INT:
                        {
                          for (let u = 0; u < glUniform.array.length; ++u) {
                            const idx = glUniform.offset + offset + u;
                            if (vf32[idx] !== glUniform.array[u]) {
                              for (let n = u, m = idx; n < glUniform.array.length; ++n, ++m) {
                                glUniform.array[n] = vf32[m];
                              }
                              gl.uniform1iv(glUniform.glLoc, glUniform.array);
                              break;
                            }
                          }
                          break;
                        }
                      case WebGLConstants.BOOL_VEC2:
                      case WebGLConstants.INT_VEC2:
                        {
                          for (let u = 0; u < glUniform.array.length; ++u) {
                            const idx = glUniform.offset + offset + u;
                            if (vf32[idx] !== glUniform.array[u]) {
                              for (let n = u, m = idx; n < glUniform.array.length; ++n, ++m) {
                                glUniform.array[n] = vf32[m];
                              }
                              gl.uniform2iv(glUniform.glLoc, glUniform.array);
                              break;
                            }
                          }
                          break;
                        }
                      case WebGLConstants.BOOL_VEC3:
                      case WebGLConstants.INT_VEC3:
                        {
                          for (let u = 0; u < glUniform.array.length; ++u) {
                            const idx = glUniform.offset + offset + u;
                            if (vf32[idx] !== glUniform.array[u]) {
                              for (let n = u, m = idx; n < glUniform.array.length; ++n, ++m) {
                                glUniform.array[n] = vf32[m];
                              }
                              gl.uniform3iv(glUniform.glLoc, glUniform.array);
                              break;
                            }
                          }
                          break;
                        }
                      case WebGLConstants.BOOL_VEC4:
                      case WebGLConstants.INT_VEC4:
                        {
                          for (let u = 0; u < glUniform.array.length; ++u) {
                            const idx = glUniform.offset + offset + u;
                            if (vf32[idx] !== glUniform.array[u]) {
                              for (let n = u, m = idx; n < glUniform.array.length; ++n, ++m) {
                                glUniform.array[n] = vf32[m];
                              }
                              gl.uniform4iv(glUniform.glLoc, glUniform.array);
                              break;
                            }
                          }
                          break;
                        }
                      case WebGLConstants.FLOAT:
                        {
                          for (let u = 0; u < glUniform.array.length; ++u) {
                            const idx = glUniform.offset + offset + u;
                            if (vf32[idx] !== glUniform.array[u]) {
                              for (let n = u, m = idx; n < glUniform.array.length; ++n, ++m) {
                                glUniform.array[n] = vf32[m];
                              }
                              gl.uniform1fv(glUniform.glLoc, glUniform.array);
                              break;
                            }
                          }
                          break;
                        }
                      case WebGLConstants.FLOAT_VEC2:
                        {
                          for (let u = 0; u < glUniform.array.length; ++u) {
                            const idx = glUniform.offset + offset + u;
                            if (vf32[idx] !== glUniform.array[u]) {
                              for (let n = u, m = idx; n < glUniform.array.length; ++n, ++m) {
                                glUniform.array[n] = vf32[m];
                              }
                              gl.uniform2fv(glUniform.glLoc, glUniform.array);
                              break;
                            }
                          }
                          break;
                        }
                      case WebGLConstants.FLOAT_VEC3:
                        {
                          for (let u = 0; u < glUniform.array.length; ++u) {
                            const idx = glUniform.offset + offset + u;
                            if (vf32[idx] !== glUniform.array[u]) {
                              for (let n = u, m = idx; n < glUniform.array.length; ++n, ++m) {
                                glUniform.array[n] = vf32[m];
                              }
                              gl.uniform3fv(glUniform.glLoc, glUniform.array);
                              break;
                            }
                          }
                          break;
                        }
                      case WebGLConstants.FLOAT_VEC4:
                        {
                          for (let u = 0; u < glUniform.array.length; ++u) {
                            const idx = glUniform.offset + offset + u;
                            if (vf32[idx] !== glUniform.array[u]) {
                              for (let n = u, m = idx; n < glUniform.array.length; ++n, ++m) {
                                glUniform.array[n] = vf32[m];
                              }
                              gl.uniform4fv(glUniform.glLoc, glUniform.array);
                              break;
                            }
                          }
                          break;
                        }
                      case WebGLConstants.FLOAT_MAT2:
                        {
                          for (let u = 0; u < glUniform.array.length; ++u) {
                            const idx = glUniform.offset + offset + u;
                            if (vf32[idx] !== glUniform.array[u]) {
                              for (let n = u, m = idx; n < glUniform.array.length; ++n, ++m) {
                                glUniform.array[n] = vf32[m];
                              }
                              gl.uniformMatrix2fv(glUniform.glLoc, false, glUniform.array);
                              break;
                            }
                          }
                          break;
                        }
                      case WebGLConstants.FLOAT_MAT3:
                        {
                          for (let u = 0; u < glUniform.array.length; ++u) {
                            const idx = glUniform.offset + offset + u;
                            if (vf32[idx] !== glUniform.array[u]) {
                              for (let n = u, m = idx; n < glUniform.array.length; ++n, ++m) {
                                glUniform.array[n] = vf32[m];
                              }
                              gl.uniformMatrix3fv(glUniform.glLoc, false, glUniform.array);
                              break;
                            }
                          }
                          break;
                        }
                      case WebGLConstants.FLOAT_MAT4:
                        {
                          for (let u = 0; u < glUniform.array.length; ++u) {
                            const idx = glUniform.offset + offset + u;
                            if (vf32[idx] !== glUniform.array[u]) {
                              for (let n = u, m = idx; n < glUniform.array.length; ++n, ++m) {
                                glUniform.array[n] = vf32[m];
                              }
                              gl.uniformMatrix4fv(glUniform.glLoc, false, glUniform.array);
                              break;
                            }
                          }
                          break;
                        }
                    }
                  }
                  continue;
                }
                const samplerLen = gpuShader.glSamplerTextures.length;
                for (let i = 0; i < samplerLen; i++) {
                  const glSampler = gpuShader.glSamplerTextures[i];
                  const gpuDescriptorSet = gpuDescriptorSets[glSampler.set];
                  let descriptorIndex = gpuDescriptorSet && gpuDescriptorSet.descriptorIndices[glSampler.binding];
                  let gpuDescriptor = descriptorIndex >= 0 && gpuDescriptorSet.gpuDescriptors[descriptorIndex];
                  const texUnitLen = glSampler.units.length;
                  for (let l = 0; l < texUnitLen; l++) {
                    const texUnit = glSampler.units[l];
                    if (!gpuDescriptor || !gpuDescriptor.gpuSampler) {
                      continue;
                    }
                    if (gpuDescriptor.gpuTexture && gpuDescriptor.gpuTexture.size > 0) {
                      const {
                        gpuTexture
                      } = gpuDescriptor;
                      const glTexUnit = cache.glTexUnits[texUnit];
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
                      if (gpuTexture.isPowerOf2) {
                        glWrapS = gpuSampler.glWrapS;
                        glWrapT = gpuSampler.glWrapT;
                      } else {
                        glWrapS = WebGLConstants.CLAMP_TO_EDGE;
                        glWrapT = WebGLConstants.CLAMP_TO_EDGE;
                      }
                      if (gpuTexture.isPowerOf2) {
                        if (gpuTexture.mipLevel <= 1 && (gpuSampler.glMinFilter === WebGLConstants.LINEAR_MIPMAP_NEAREST || gpuSampler.glMinFilter === WebGLConstants.LINEAR_MIPMAP_LINEAR)) {
                          glMinFilter = WebGLConstants.LINEAR;
                        } else {
                          glMinFilter = gpuSampler.glMinFilter;
                        }
                      } else if (gpuSampler.glMinFilter === WebGLConstants.LINEAR || gpuSampler.glMinFilter === WebGLConstants.LINEAR_MIPMAP_NEAREST || gpuSampler.glMinFilter === WebGLConstants.LINEAR_MIPMAP_LINEAR) {
                        glMinFilter = WebGLConstants.LINEAR;
                      } else {
                        glMinFilter = WebGLConstants.NEAREST;
                      }
                      if (gpuTexture.glWrapS !== glWrapS) {
                        if (cache.texUnit !== texUnit) {
                          gl.activeTexture(WebGLConstants.TEXTURE0 + texUnit);
                          cache.texUnit = texUnit;
                        }
                        gl.texParameteri(gpuTexture.glTarget, WebGLConstants.TEXTURE_WRAP_S, glWrapS);
                        gpuTexture.glWrapS = glWrapS;
                      }
                      if (gpuTexture.glWrapT !== glWrapT) {
                        if (cache.texUnit !== texUnit) {
                          gl.activeTexture(WebGLConstants.TEXTURE0 + texUnit);
                          cache.texUnit = texUnit;
                        }
                        gl.texParameteri(gpuTexture.glTarget, WebGLConstants.TEXTURE_WRAP_T, glWrapT);
                        gpuTexture.glWrapT = glWrapT;
                      }
                      if (gpuTexture.glMinFilter !== glMinFilter) {
                        if (cache.texUnit !== texUnit) {
                          gl.activeTexture(WebGLConstants.TEXTURE0 + texUnit);
                          cache.texUnit = texUnit;
                        }
                        gl.texParameteri(gpuTexture.glTarget, WebGLConstants.TEXTURE_MIN_FILTER, glMinFilter);
                        gpuTexture.glMinFilter = glMinFilter;
                      }
                      if (gpuTexture.glMagFilter !== gpuSampler.glMagFilter) {
                        if (cache.texUnit !== texUnit) {
                          gl.activeTexture(WebGLConstants.TEXTURE0 + texUnit);
                          cache.texUnit = texUnit;
                        }
                        gl.texParameteri(gpuTexture.glTarget, WebGLConstants.TEXTURE_MAG_FILTER, gpuSampler.glMagFilter);
                        gpuTexture.glMagFilter = gpuSampler.glMagFilter;
                      }
                    }
                    gpuDescriptor = gpuDescriptorSet.gpuDescriptors[++descriptorIndex];
                  }
                }
              }
              if (gpuInputAssembler && gpuShader && (isShaderChanged || gfxStateCache.gpuInputAssembler !== gpuInputAssembler)) {
                gfxStateCache.gpuInputAssembler = gpuInputAssembler;
                const ia = device.extensions.ANGLE_instanced_arrays;
                if (device.extensions.useVAO) {
                  const vao = device.extensions.OES_vertex_array_object;
                  let glVAO = gpuInputAssembler.glVAOs.get(gpuShader.glProgram);
                  if (!glVAO) {
                    glVAO = vao.createVertexArrayOES();
                    gpuInputAssembler.glVAOs.set(gpuShader.glProgram, glVAO);
                    vao.bindVertexArrayOES(glVAO);
                    gl.bindBuffer(WebGLConstants.ARRAY_BUFFER, null);
                    gl.bindBuffer(WebGLConstants.ELEMENT_ARRAY_BUFFER, null);
                    cache.glArrayBuffer = null;
                    cache.glElementArrayBuffer = null;
                    let glAttrib;
                    const inputLen = gpuShader.glInputs.length;
                    for (let j = 0; j < inputLen; j++) {
                      const glInput = gpuShader.glInputs[j];
                      glAttrib = null;
                      const attribLen = gpuInputAssembler.glAttribs.length;
                      for (let k = 0; k < attribLen; k++) {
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
                          if (ia) {
                            ia.vertexAttribDivisorANGLE(glLoc, glAttrib.isInstanced ? 1 : 0);
                          }
                        }
                      }
                    }
                    const gpuBuffer = gpuInputAssembler.gpuIndexBuffer;
                    if (gpuBuffer) {
                      gl.bindBuffer(WebGLConstants.ELEMENT_ARRAY_BUFFER, gpuBuffer.glBuffer);
                    }
                    vao.bindVertexArrayOES(null);
                    gl.bindBuffer(WebGLConstants.ARRAY_BUFFER, null);
                    gl.bindBuffer(WebGLConstants.ELEMENT_ARRAY_BUFFER, null);
                    cache.glArrayBuffer = null;
                    cache.glElementArrayBuffer = null;
                  }
                  if (cache.glVAO !== glVAO) {
                    vao.bindVertexArrayOES(glVAO);
                    cache.glVAO = glVAO;
                  }
                } else {
                  for (let a = 0; a < device.capabilities.maxVertexAttributes; ++a) {
                    cache.glCurrentAttribLocs[a] = false;
                  }
                  const inputLen = gpuShader.glInputs.length;
                  for (let j = 0; j < inputLen; j++) {
                    const glInput = gpuShader.glInputs[j];
                    let glAttrib = null;
                    const attribLen = gpuInputAssembler.glAttribs.length;
                    for (let k = 0; k < attribLen; k++) {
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
                        if (ia) {
                          ia.vertexAttribDivisorANGLE(glLoc, glAttrib.isInstanced ? 1 : 0);
                        }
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
                  for (let a = 0; a < device.capabilities.maxVertexAttributes; ++a) {
                    if (cache.glEnabledAttribLocs[a] !== cache.glCurrentAttribLocs[a]) {
                      gl.disableVertexAttribArray(a);
                      cache.glEnabledAttribLocs[a] = false;
                    }
                  }
                }
              }
              if (gpuPipelineState && gpuPipelineState.dynamicStates.length) {
                const dsLen = gpuPipelineState.dynamicStates.length;
                for (let j = 0; j < dsLen; j++) {
                  const dynamicState = gpuPipelineState.dynamicStates[j];
                  switch (dynamicState) {
                    case DynamicStateFlagBit.LINE_WIDTH:
                      {
                        if (cache.rs.lineWidth !== dynamicStates.lineWidth) {
                          gl.lineWidth(dynamicStates.lineWidth);
                          cache.rs.lineWidth = dynamicStates.lineWidth;
                        }
                        break;
                      }
                    case DynamicStateFlagBit.DEPTH_BIAS:
                      {
                        if (cache.rs.depthBias !== dynamicStates.depthBiasConstant || cache.rs.depthBiasSlop !== dynamicStates.depthBiasSlope) {
                          gl.polygonOffset(dynamicStates.depthBiasConstant, dynamicStates.depthBiasSlope);
                          cache.rs.depthBias = dynamicStates.depthBiasConstant;
                          cache.rs.depthBiasSlop = dynamicStates.depthBiasSlope;
                        }
                        break;
                      }
                    case DynamicStateFlagBit.BLEND_CONSTANTS:
                      {
                        const blendConstant = dynamicStates.blendConstant;
                        if (cacheBS.blendColor.x !== blendConstant.x || cacheBS.blendColor.y !== blendConstant.y || cacheBS.blendColor.z !== blendConstant.z || cacheBS.blendColor.w !== blendConstant.w) {
                          gl.blendColor(blendConstant.x, blendConstant.y, blendConstant.z, blendConstant.w);
                          cacheBS.blendColor.copy(blendConstant);
                        }
                        break;
                      }
                    case DynamicStateFlagBit.STENCIL_WRITE_MASK:
                      {
                        const front = dynamicStates.stencilStatesFront;
                        const back = dynamicStates.stencilStatesBack;
                        if (cacheDSS.stencilWriteMaskFront !== front.writeMask) {
                          gl.stencilMaskSeparate(WebGLConstants.FRONT, front.writeMask);
                          cacheDSS.stencilWriteMaskFront = front.writeMask;
                        }
                        if (cacheDSS.stencilWriteMaskBack !== back.writeMask) {
                          gl.stencilMaskSeparate(WebGLConstants.BACK, back.writeMask);
                          cacheDSS.stencilWriteMaskBack = back.writeMask;
                        }
                        break;
                      }
                    case DynamicStateFlagBit.STENCIL_COMPARE_MASK:
                      {
                        const front = dynamicStates.stencilStatesFront;
                        const back = dynamicStates.stencilStatesBack;
                        if (cacheDSS.stencilRefFront !== front.reference || cacheDSS.stencilReadMaskFront !== front.compareMask) {
                          gl.stencilFuncSeparate(WebGLConstants.FRONT, WebGLCmpFuncs[cacheDSS.stencilFuncFront], front.reference, front.compareMask);
                          cacheDSS.stencilRefFront = front.reference;
                          cacheDSS.stencilReadMaskFront = front.compareMask;
                        }
                        if (cacheDSS.stencilRefBack !== back.reference || cacheDSS.stencilReadMaskBack !== back.compareMask) {
                          gl.stencilFuncSeparate(WebGLConstants.BACK, WebGLCmpFuncs[cacheDSS.stencilFuncBack], back.reference, back.compareMask);
                          cacheDSS.stencilRefBack = back.reference;
                          cacheDSS.stencilReadMaskBack = back.compareMask;
                        }
                        break;
                      }
                  }
                }
              }
            }
            function WebGLCmdFuncDraw(device, drawInfo) {
              const {
                gl
              } = device;
              const {
                ANGLE_instanced_arrays: ia,
                WEBGL_multi_draw: md
              } = device.extensions;
              const {
                gpuInputAssembler,
                glPrimitive
              } = gfxStateCache;
              if (gpuInputAssembler) {
                const indexBuffer = gpuInputAssembler.gpuIndexBuffer;
                if (gpuInputAssembler.gpuIndirectBuffer) {
                  const indirects = gpuInputAssembler.gpuIndirectBuffer.indirects;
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
                        if (indirects.instances[j] && ia) {
                          ia.drawElementsInstancedANGLE(glPrimitive, indirects.counts[j], gpuInputAssembler.glIndexType, indirects.byteOffsets[j], indirects.instances[j]);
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
                      if (indirects.instances[j] && ia) {
                        ia.drawArraysInstancedANGLE(glPrimitive, indirects.offsets[j], indirects.counts[j], indirects.instances[j]);
                      } else {
                        gl.drawArrays(glPrimitive, indirects.offsets[j], indirects.counts[j]);
                      }
                    }
                  }
                } else if (drawInfo.instanceCount && ia) {
                  if (indexBuffer) {
                    if (drawInfo.indexCount > 0) {
                      const offset = drawInfo.firstIndex * indexBuffer.stride;
                      ia.drawElementsInstancedANGLE(glPrimitive, drawInfo.indexCount, gpuInputAssembler.glIndexType, offset, drawInfo.instanceCount);
                    }
                  } else if (drawInfo.vertexCount > 0) {
                    ia.drawArraysInstancedANGLE(glPrimitive, drawInfo.firstVertex, drawInfo.vertexCount, drawInfo.instanceCount);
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
            function WebGLCmdFuncCopyTexImagesToTexture(device, texImages, gpuTexture, regions) {
              const {
                gl,
                stateCache
              } = device;
              const glTexUnit = stateCache.glTexUnits[stateCache.texUnit];
              if (glTexUnit.glTexture !== gpuTexture.glTexture) {
                gl.bindTexture(gpuTexture.glTarget, gpuTexture.glTexture);
                glTexUnit.glTexture = gpuTexture.glTexture;
              }
              let n = 0;
              let f = 0;
              switch (gpuTexture.glTarget) {
                case WebGLConstants.TEXTURE_2D:
                  {
                    for (let i = 0; i < regions.length; i++) {
                      const region = regions[i];
                      gl.texSubImage2D(WebGLConstants.TEXTURE_2D, region.texSubres.mipLevel, region.texOffset.x, region.texOffset.y, gpuTexture.glFormat, gpuTexture.glType, texImages[n++]);
                    }
                    break;
                  }
                case WebGLConstants.TEXTURE_CUBE_MAP:
                  {
                    for (let i = 0; i < regions.length; i++) {
                      const region = regions[i];
                      const regionTexOffset = region.texOffset;
                      const regionTexSubres = region.texSubres;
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
              if (gpuTexture.flags & TextureFlagBit.GEN_MIPMAP && gpuTexture.isPowerOf2) {
                gl.generateMipmap(gpuTexture.glTarget);
              }
            }
            let stagingBuffer = new Uint8Array(1);
            function pixelBufferPick(buffer, format, offset, stride, extent) {
              const blockHeight = formatAlignment(format).height;
              const bufferSize = FormatSize(format, extent.width, extent.height, extent.depth);
              const rowStride = FormatSize(format, stride.width, 1, 1);
              const sliceStride = FormatSize(format, stride.width, stride.height, 1);
              const chunkSize = FormatSize(format, extent.width, 1, 1);
              const ArrayBufferCtor = getTypedArrayConstructor(FormatInfos[format]);
              if (stagingBuffer.byteLength < bufferSize) {
                stagingBuffer = new Uint8Array(bufferSize);
              }
              let destOffset = 0;
              let bufferOffset = offset;
              for (let i = 0; i < extent.depth; i++) {
                bufferOffset = offset + sliceStride * i;
                for (let j = 0; j < extent.height; j += blockHeight) {
                  stagingBuffer.subarray(destOffset, destOffset + chunkSize).set(new Uint8Array(buffer.buffer, buffer.byteOffset + bufferOffset, chunkSize));
                  destOffset += chunkSize;
                  bufferOffset += rowStride;
                }
              }
              const length = bufferSize / ArrayBufferCtor.BYTES_PER_ELEMENT;
              assertID(Number.isInteger(length), 9101);
              return new ArrayBufferCtor(stagingBuffer.buffer, 0, length);
            }
            function WebGLCmdFuncCopyBuffersToTexture(device, buffers, gpuTexture, regions) {
              const {
                gl,
                stateCache
              } = device;
              const glTexUnit = stateCache.glTexUnits[stateCache.texUnit];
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
                    for (let i = 0; i < regions.length; i++) {
                      const region = regions[i];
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
                      } else if (gpuTexture.glInternalFmt !== WebGLEXT.COMPRESSED_RGB_ETC1_WEBGL && !device.extensions.noCompressedTexSubImage2D) {
                        gl.compressedTexSubImage2D(WebGLConstants.TEXTURE_2D, mipLevel, offset.x, offset.y, destWidth, destHeight, gpuTexture.glFormat, pixels);
                      } else {
                        gl.compressedTexImage2D(WebGLConstants.TEXTURE_2D, mipLevel, gpuTexture.glInternalFmt, destWidth, destHeight, 0, pixels);
                      }
                    }
                    break;
                  }
                case WebGLConstants.TEXTURE_CUBE_MAP:
                  {
                    for (let i = 0; i < regions.length; i++) {
                      const region = regions[i];
                      const mipLevel = region.texSubres.mipLevel;
                      const regionTexOffset = region.texOffset;
                      const regionTexExtent = region.texExtent;
                      const regionTexSubres = region.texSubres;
                      const regionTexExtentWidth = regionTexExtent.width;
                      const regionTexExtentHeight = regionTexExtent.height;
                      const blockSizeWidth = blockSize.width;
                      const blockSizeHeight = blockSize.height;
                      offset.x = regionTexOffset.x === 0 ? 0 : alignTo(regionTexOffset.x, blockSizeWidth);
                      offset.y = regionTexOffset.y === 0 ? 0 : alignTo(regionTexOffset.y, blockSizeHeight);
                      extent.width = regionTexExtentWidth < blockSizeWidth ? regionTexExtentWidth : alignTo(regionTexExtentWidth, blockSizeWidth);
                      extent.height = regionTexExtentHeight < blockSizeHeight ? regionTexExtentWidth : alignTo(regionTexExtentHeight, blockSizeHeight);
                      stride.width = region.buffStride > 0 ? region.buffStride : extent.width;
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
                        } else if (gpuTexture.glInternalFmt !== WebGLEXT.COMPRESSED_RGB_ETC1_WEBGL && !device.extensions.noCompressedTexSubImage2D) {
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
            function WebGLCmdFuncCopyTextureToBuffers(device, gpuTexture, buffers, regions) {
              const {
                gl
              } = device;
              const cache = device.stateCache;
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
            function WebGLCmdFuncBlitTexture(device, srcTexture, dstTexture, regions, filter) {
              device.blitManager.draw(srcTexture, dstTexture, regions, filter);
            }

            function createInt32Array(capacity) {
              return new Int32Array(capacity);
            }
            class WebGLIndirectDrawInfos {
              constructor() {
                this.drawCount = 0;
                this.drawByIndex = false;
                this.instancedDraw = false;
                this._capacity = 4;
                this.counts = createInt32Array(this._capacity);
                this.offsets = createInt32Array(this._capacity);
                this.instances = createInt32Array(this._capacity);
                this.byteOffsets = createInt32Array(this._capacity);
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
                const counts = createInt32Array(this._capacity);
                const offsets = createInt32Array(this._capacity);
                const instances = createInt32Array(this._capacity);
                this.byteOffsets = createInt32Array(this._capacity);
                counts.set(this.counts);
                offsets.set(this.offsets);
                instances.set(this.instances);
                this.counts = counts;
                this.offsets = offsets;
                this.instances = instances;
              }
            }
            class IWebGLBlitManager {
              constructor() {
                this._gpuShader = null;
                this._gpuDescriptorSetLayout = null;
                this._gpuPipelineLayout = null;
                this._gpuPipelineState = null;
                this._gpuVertexBuffer = null;
                this._gpuInputAssembler = null;
                this._gpuPointSampler = null;
                this._gpuLinearSampler = null;
                this._gpuDescriptorSet = null;
                this._gpuUniformBuffer = null;
                this._drawInfo = null;
                this._glFramebuffer = null;
                this._uniformBuffer = null;
                const device = WebGLDeviceManager.instance;
                const samplerOffset = device.bindingMappingInfo.maxBlockCounts[0];
                this._gpuShader = {
                  name: 'Blit Pass',
                  blocks: [new UniformBlock(0, 0, `BlitParams`, [new Uniform(`tilingOffsetSrc`, Type.FLOAT4, 1), new Uniform(`tilingOffsetDst`, Type.FLOAT4, 1)], 1)],
                  samplerTextures: [new UniformSamplerTexture(0, samplerOffset, 'textureSrc', Type.SAMPLER2D, 1)],
                  subpassInputs: [],
                  gpuStages: [{
                    type: ShaderStageFlagBit.VERTEX,
                    source: `
precision mediump float;
attribute vec2 a_position;
attribute vec2 a_texCoord;
uniform vec4 tilingOffsetSrc;
uniform vec4 tilingOffsetDst;
varying vec2 v_texCoord;
void main() {
    v_texCoord = a_texCoord * tilingOffsetSrc.xy + tilingOffsetSrc.zw;
    gl_Position = vec4((a_position + 1.0) * tilingOffsetDst.xy - 1.0 + tilingOffsetDst.zw * 2.0, 0, 1);
}`,
                    glShader: null
                  }, {
                    type: ShaderStageFlagBit.FRAGMENT,
                    source: `
precision mediump float;
uniform sampler2D textureSrc;
varying vec2 v_texCoord;
void main() {
    gl_FragColor = texture2D(textureSrc, v_texCoord);
}`,
                    glShader: null
                  }],
                  glProgram: null,
                  glInputs: [],
                  glUniforms: [],
                  glBlocks: [],
                  glSamplerTextures: []
                };
                WebGLCmdFuncCreateShader(WebGLDeviceManager.instance, this._gpuShader);
                this._gpuDescriptorSetLayout = {
                  bindings: [new DescriptorSetLayoutBinding(0, DescriptorType.UNIFORM_BUFFER, 1, ShaderStageFlagBit.VERTEX), new DescriptorSetLayoutBinding(samplerOffset, DescriptorType.SAMPLER_TEXTURE, 1, ShaderStageFlagBit.FRAGMENT)],
                  dynamicBindings: [],
                  descriptorIndices: [],
                  descriptorCount: samplerOffset + 1
                };
                for (let i = 0; i < samplerOffset; i++) {
                  this._gpuDescriptorSetLayout.descriptorIndices[i] = 0;
                }
                this._gpuDescriptorSetLayout.descriptorIndices.push(1);
                this._gpuPipelineLayout = {
                  gpuSetLayouts: [this._gpuDescriptorSetLayout],
                  dynamicOffsetCount: 0,
                  dynamicOffsetOffsets: [0],
                  dynamicOffsetIndices: [[]]
                };
                this._gpuPipelineState = {
                  glPrimitive: WebGLConstants.TRIANGLE_STRIP,
                  gpuShader: this._gpuShader,
                  gpuPipelineLayout: this._gpuPipelineLayout,
                  rs: null,
                  dss: new DepthStencilState(false, false),
                  bs: null,
                  dynamicStates: [],
                  gpuRenderPass: null
                };
                this._gpuVertexBuffer = {
                  usage: BufferUsageBit.VERTEX,
                  memUsage: MemoryUsageBit.DEVICE,
                  size: 16 * Float32Array.BYTES_PER_ELEMENT,
                  stride: 4 * Float32Array.BYTES_PER_ELEMENT,
                  buffer: null,
                  vf32: null,
                  indirects: new WebGLIndirectDrawInfos(),
                  glTarget: 0,
                  glBuffer: null
                };
                WebGLCmdFuncCreateBuffer(WebGLDeviceManager.instance, this._gpuVertexBuffer);
                WebGLDeviceManager.instance.memoryStatus.bufferSize += this._gpuVertexBuffer.size;
                const data = new Float32Array([-1, -1, 0.0, 0.0, 1.0, -1, 1.0, 0.0, -1, 1.0, 0.0, 1.0, 1.0, 1.0, 1.0, 1.0]);
                WebGLCmdFuncUpdateBuffer(WebGLDeviceManager.instance, this._gpuVertexBuffer, data, 0, data.length);
                this._gpuInputAssembler = {
                  attributes: [new Attribute(`a_position`, Format.RG32F), new Attribute(`a_texCoord`, Format.RG32F)],
                  gpuVertexBuffers: [this._gpuVertexBuffer],
                  gpuIndexBuffer: null,
                  gpuIndirectBuffer: null,
                  glAttribs: [],
                  glIndexType: 0,
                  glVAOs: new Map()
                };
                WebGLCmdFuncCreateInputAssember(WebGLDeviceManager.instance, this._gpuInputAssembler);
                this._gpuPointSampler = {
                  glMinFilter: 0x2600,
                  glMagFilter: 0x2600,
                  glWrapS: 0x2901,
                  glWrapT: 0x2901,
                  glWrapR: 0x2901
                };
                this._gpuLinearSampler = {
                  glMinFilter: 0x2601,
                  glMagFilter: 0x2601,
                  glWrapS: 0x2901,
                  glWrapT: 0x2901,
                  glWrapR: 0x2901
                };
                this._uniformBuffer = new Float32Array(8);
                this._gpuUniformBuffer = {
                  usage: BufferUsageBit.UNIFORM,
                  memUsage: MemoryUsageBit.DEVICE,
                  size: 8 * Float32Array.BYTES_PER_ELEMENT,
                  stride: 8 * Float32Array.BYTES_PER_ELEMENT,
                  buffer: this._uniformBuffer,
                  vf32: null,
                  indirects: new WebGLIndirectDrawInfos(),
                  glTarget: 0,
                  glBuffer: null
                };
                WebGLCmdFuncCreateBuffer(WebGLDeviceManager.instance, this._gpuUniformBuffer);
                WebGLDeviceManager.instance.memoryStatus.bufferSize += this._gpuUniformBuffer.size;
                this._gpuDescriptorSet = {
                  gpuDescriptors: [{
                    type: DescriptorType.UNIFORM_BUFFER,
                    gpuBuffer: this._gpuUniformBuffer,
                    gpuTexture: null,
                    gpuSampler: null
                  }, {
                    type: DescriptorType.SAMPLER_TEXTURE,
                    gpuBuffer: null,
                    gpuTexture: null,
                    gpuSampler: null
                  }],
                  descriptorIndices: this._gpuDescriptorSetLayout.descriptorIndices
                };
                this._drawInfo = new DrawInfo(4, 0, 0, 0, 0, 0, 0);
                this._glFramebuffer = WebGLDeviceManager.instance.gl.createFramebuffer();
              }
              destroy() {
                if (this._glFramebuffer) {
                  WebGLDeviceManager.instance.gl.deleteFramebuffer(this._glFramebuffer);
                  this._glFramebuffer = null;
                }
                if (this._gpuVertexBuffer) {
                  WebGLDeviceManager.instance.memoryStatus.bufferSize -= this._gpuVertexBuffer.size;
                  WebGLCmdFuncDestroyBuffer(WebGLDeviceManager.instance, this._gpuVertexBuffer);
                }
                if (this._gpuUniformBuffer) {
                  WebGLDeviceManager.instance.memoryStatus.bufferSize -= this._gpuUniformBuffer.size;
                  WebGLCmdFuncDestroyBuffer(WebGLDeviceManager.instance, this._gpuUniformBuffer);
                }
                if (this._gpuShader) {
                  WebGLCmdFuncDestroyShader(WebGLDeviceManager.instance, this._gpuShader);
                }
                if (this._gpuInputAssembler) {
                  WebGLCmdFuncDestroyInputAssembler(WebGLDeviceManager.instance, this._gpuInputAssembler);
                }
              }
              draw(gpuTextureSrc, gpuTextureDst, regions, filter) {
                const device = WebGLDeviceManager.instance;
                const {
                  gl
                } = device;
                const stateCache = device.stateCache;
                const origFramebuffer = stateCache.glFramebuffer;
                gl.viewport(0, 0, gpuTextureDst.width, gpuTextureDst.height);
                gl.scissor(0, 0, gpuTextureDst.width, gpuTextureDst.height);
                if (!this._uniformBuffer || !this._gpuUniformBuffer || !this._gpuPipelineState || !this._gpuInputAssembler || !this._gpuDescriptorSet || !this._drawInfo) {
                  return;
                }
                const descriptor = this._gpuDescriptorSet.gpuDescriptors[1];
                descriptor.gpuTexture = gpuTextureSrc;
                descriptor.gpuSampler = filter === Filter.POINT ? this._gpuPointSampler : this._gpuLinearSampler;
                const formatInfo = FormatInfos[gpuTextureDst.format];
                let attachment = WebGLConstants.COLOR_ATTACHMENT0;
                if (formatInfo.hasStencil) {
                  attachment = WebGLConstants.DEPTH_STENCIL_ATTACHMENT;
                } else if (formatInfo.hasDepth) {
                  attachment = WebGLConstants.DEPTH_ATTACHMENT;
                }
                const regionIndices = regions.map((_, i) => i);
                regionIndices.sort((a, b) => regions[a].srcSubres.mipLevel - regions[b].srcSubres.mipLevel);
                if (stateCache.glFramebuffer !== this._glFramebuffer) {
                  gl.bindFramebuffer(WebGLConstants.FRAMEBUFFER, this._glFramebuffer);
                  stateCache.glFramebuffer = this._glFramebuffer;
                }
                let mipLevel = regions[0].dstSubres.mipLevel;
                if (gpuTextureDst.glTexture) {
                  gl.framebufferTexture2D(WebGLConstants.FRAMEBUFFER, attachment, gpuTextureDst.glTarget, gpuTextureDst.glTexture, mipLevel);
                } else {
                  gl.framebufferRenderbuffer(WebGLConstants.FRAMEBUFFER, attachment, WebGLConstants.RENDERBUFFER, gpuTextureDst.glRenderbuffer);
                }
                for (let i = 0; i < regionIndices.length; ++i) {
                  const region = regions[regionIndices[i]];
                  if (gpuTextureSrc.glTexture && mipLevel !== region.srcSubres.mipLevel) {
                    mipLevel = region.srcSubres.mipLevel;
                    gl.framebufferTexture2D(WebGLConstants.FRAMEBUFFER, attachment, gpuTextureDst.glTarget, gpuTextureDst.glTexture, mipLevel);
                  }
                  const srcWidth = gpuTextureSrc.width;
                  const srcHeight = gpuTextureSrc.height;
                  const dstWidth = gpuTextureDst.width;
                  const dstHeight = gpuTextureDst.height;
                  this._uniformBuffer[0] = region.srcExtent.width / srcWidth;
                  this._uniformBuffer[1] = region.srcExtent.height / srcHeight;
                  this._uniformBuffer[2] = region.srcOffset.x / srcWidth;
                  this._uniformBuffer[3] = region.srcOffset.y / srcHeight;
                  this._uniformBuffer[4] = region.dstExtent.width / dstWidth;
                  this._uniformBuffer[5] = region.dstExtent.height / dstHeight;
                  this._uniformBuffer[6] = region.dstOffset.x / dstWidth;
                  this._uniformBuffer[7] = region.dstOffset.y / dstHeight;
                  WebGLCmdFuncUpdateBuffer(device, this._gpuUniformBuffer, this._uniformBuffer, 0, this._uniformBuffer.length * Float32Array.BYTES_PER_ELEMENT);
                  WebGLCmdFuncBindStates(device, this._gpuPipelineState, this._gpuInputAssembler, [this._gpuDescriptorSet], [], null);
                  WebGLCmdFuncDraw(device, this._drawInfo);
                }
                if (stateCache.glFramebuffer !== origFramebuffer) {
                  gl.bindFramebuffer(WebGLConstants.FRAMEBUFFER, origFramebuffer);
                  stateCache.glFramebuffer = origFramebuffer;
                }
                const origViewport = stateCache.viewport;
                gl.viewport(origViewport.left, origViewport.top, origViewport.width, origViewport.height);
                const origScissor = stateCache.scissorRect;
                gl.scissor(origScissor.x, origScissor.y, origScissor.width, origScissor.height);
              }
            }

            class WebGLBuffer extends Buffer {
              get gpuBuffer() {
                return this._gpuBuffer;
              }
              get gpuBufferView() {
                return this._gpuBufferView;
              }
              constructor() {
                super();
                this._gpuBuffer = null;
                this._gpuBufferView = null;
                this._uniformBuffer = null;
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
                  this._gpuBufferView = {
                    gpuBuffer: buffer.gpuBuffer,
                    offset: info.offset,
                    range: info.range
                  };
                } else {
                  this._usage = info.usage;
                  this._memUsage = info.memUsage;
                  this._size = info.size;
                  this._stride = Math.max(info.stride || this._size, 1);
                  this._count = this._size / this._stride;
                  this._flags = info.flags;
                  if (this._usage & BufferUsageBit.UNIFORM && this._size > 0) {
                    this._uniformBuffer = new Uint8Array(this._size);
                  }
                  this._gpuBuffer = {
                    usage: this._usage,
                    memUsage: this._memUsage,
                    size: this._size,
                    stride: this._stride,
                    buffer: null,
                    vf32: null,
                    indirects: new WebGLIndirectDrawInfos(),
                    glTarget: 0,
                    glBuffer: null
                  };
                  if (this._usage & BufferUsageBit.UNIFORM) {
                    this._gpuBuffer.buffer = this._uniformBuffer;
                  }
                  WebGLCmdFuncCreateBuffer(WebGLDeviceManager.instance, this._gpuBuffer);
                  WebGLDeviceManager.instance.memoryStatus.bufferSize += this._size;
                }
              }
              destroy() {
                if (this._gpuBuffer) {
                  WebGLCmdFuncDestroyBuffer(WebGLDeviceManager.instance, this._gpuBuffer);
                  WebGLDeviceManager.instance.memoryStatus.bufferSize -= this._size;
                  this._gpuBuffer = null;
                }
                if (this._gpuBufferView) {
                  this._gpuBufferView = null;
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
                if (this._uniformBuffer) {
                  this._uniformBuffer = new Uint8Array(size);
                }
                if (this._gpuBuffer) {
                  if (this._uniformBuffer) {
                    this._gpuBuffer.buffer = this._uniformBuffer;
                  }
                  this._gpuBuffer.size = size;
                  if (size > 0) {
                    WebGLCmdFuncResizeBuffer(WebGLDeviceManager.instance, this._gpuBuffer);
                    WebGLDeviceManager.instance.memoryStatus.bufferSize -= oldSize;
                    WebGLDeviceManager.instance.memoryStatus.bufferSize += size;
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
                WebGLCmdFuncUpdateBuffer(WebGLDeviceManager.instance, this._gpuBuffer, buffer, 0, buffSize);
              }
            }

            class WebGLCommandBuffer extends CommandBuffer {
              constructor() {
                super();
                this._isInRenderPass = false;
                this._curGPUPipelineState = null;
                this._curGPUInputAssembler = null;
                this._curGPUDescriptorSets = [];
                this._curDynamicOffsets = Array(8).fill(0);
                this._curDynamicStates = new DynamicStates();
                this._isStateInvalied = false;
              }
              initialize(info) {
                this._type = info.type;
                this._queue = info.queue;
                const setCount = WebGLDeviceManager.instance.bindingMappings.blockOffsets.length;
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
                if (this._isStateInvalied) {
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
                  this._isStateInvalied = true;
                }
              }
              bindDescriptorSet(set, descriptorSet, dynamicOffsets) {
                const gpuDescriptorSet = descriptorSet.gpuDescriptorSet;
                if (gpuDescriptorSet !== this._curGPUDescriptorSets[set]) {
                  this._curGPUDescriptorSets[set] = gpuDescriptorSet;
                  this._isStateInvalied = true;
                }
                if (dynamicOffsets) {
                  var _this$_curGPUPipeline;
                  const gpuPipelineLayout = (_this$_curGPUPipeline = this._curGPUPipelineState) == null ? undefined : _this$_curGPUPipeline.gpuPipelineLayout;
                  if (gpuPipelineLayout) {
                    const offsets = this._curDynamicOffsets;
                    const idx = gpuPipelineLayout.dynamicOffsetOffsets[set];
                    for (let i = 0; i < dynamicOffsets.length; i++) offsets[idx + i] = dynamicOffsets[i];
                    this._isStateInvalied = true;
                  }
                }
              }
              bindInputAssembler(inputAssembler) {
                const gpuInputAssembler = inputAssembler.getGpuInputAssembler();
                this._curGPUInputAssembler = gpuInputAssembler;
                this._isStateInvalied = true;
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
                  this._isStateInvalied = true;
                }
              }
              setScissor(scissor) {
                const cache = this._curDynamicStates.scissor;
                if (cache.x !== scissor.x || cache.y !== scissor.y || cache.width !== scissor.width || cache.height !== scissor.height) {
                  cache.x = scissor.x;
                  cache.y = scissor.y;
                  cache.width = scissor.width;
                  cache.height = scissor.height;
                  this._isStateInvalied = true;
                }
              }
              setLineWidth(lineWidth) {
                if (this._curDynamicStates.lineWidth !== lineWidth) {
                  this._curDynamicStates.lineWidth = lineWidth;
                  this._isStateInvalied = true;
                }
              }
              setDepthBias(depthBiasConstantFactor, depthBiasClamp, depthBiasSlopeFactor) {
                const cache = this._curDynamicStates;
                if (cache.depthBiasConstant !== depthBiasConstantFactor || cache.depthBiasClamp !== depthBiasClamp || cache.depthBiasSlope !== depthBiasSlopeFactor) {
                  cache.depthBiasConstant = depthBiasConstantFactor;
                  cache.depthBiasClamp = depthBiasClamp;
                  cache.depthBiasSlope = depthBiasSlopeFactor;
                  this._isStateInvalied = true;
                }
              }
              setBlendConstants(blendConstants) {
                const cache = this._curDynamicStates.blendConstant;
                if (cache.x !== blendConstants.x || cache.y !== blendConstants.y || cache.z !== blendConstants.z || cache.w !== blendConstants.w) {
                  cache.copy(blendConstants);
                  this._isStateInvalied = true;
                }
              }
              setDepthBound(minDepthBounds, maxDepthBounds) {
                const cache = this._curDynamicStates;
                if (cache.depthMinBounds !== minDepthBounds || cache.depthMaxBounds !== maxDepthBounds) {
                  cache.depthMinBounds = minDepthBounds;
                  cache.depthMaxBounds = maxDepthBounds;
                  this._isStateInvalied = true;
                }
              }
              setStencilWriteMask(face, writeMask) {
                const front = this._curDynamicStates.stencilStatesFront;
                const back = this._curDynamicStates.stencilStatesBack;
                if (face & StencilFace.FRONT) {
                  if (front.writeMask !== writeMask) {
                    front.writeMask = writeMask;
                    this._isStateInvalied = true;
                  }
                }
                if (face & StencilFace.BACK) {
                  if (back.writeMask !== writeMask) {
                    back.writeMask = writeMask;
                    this._isStateInvalied = true;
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
                    this._isStateInvalied = true;
                  }
                }
                if (face & StencilFace.BACK) {
                  if (back.compareMask !== compareMask || back.reference !== reference) {
                    back.reference = reference;
                    back.compareMask = compareMask;
                    this._isStateInvalied = true;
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
              }
              blitTexture(srcTexture, dstTexture, regions, filter) {
                errorID(16401);
              }
            }

            class WebGLFramebuffer extends Framebuffer {
              getGpuFramebuffer() {
                return this._gpuFramebuffer;
              }
              constructor() {
                super();
                this._gpuFramebuffer = null;
                this._gpuColorTextures = [];
                this._gpuDepthStencilTexture = undefined;
              }
              get needRebuild() {
                const gpuFramebuffer = this._gpuFramebuffer;
                if (gpuFramebuffer) {
                  var _gpuFramebuffer$gpuDe;
                  for (let i = 0; i < gpuFramebuffer.gpuColorTextures.length; i++) {
                    if (gpuFramebuffer.gpuColorTextures[i].glTexture !== this._gpuColorTextures[i]) {
                      return true;
                    }
                  }
                  if (((_gpuFramebuffer$gpuDe = gpuFramebuffer.gpuDepthStencilTexture) == null ? undefined : _gpuFramebuffer$gpuDe.glTexture) !== this._gpuDepthStencilTexture) {
                    return true;
                  }
                }
                return false;
              }
              initialize(info) {
                var _this$_gpuFramebuffer;
                this._renderPass = info.renderPass;
                this._colorTextures = info.colorTextures || [];
                const depthStencilTexture = this._depthStencilTexture = info.depthStencilTexture || null;
                let lodLevel = 0;
                const gpuColorTextures = [];
                for (let i = 0; i < info.colorTextures.length; ++i) {
                  const colorTexture = info.colorTextures[i];
                  if (colorTexture) {
                    gpuColorTextures.push(colorTexture.gpuTexture);
                    lodLevel = colorTexture.lodLevel;
                  }
                }
                let gpuDepthStencilTexture = null;
                if (depthStencilTexture) {
                  gpuDepthStencilTexture = depthStencilTexture.gpuTexture;
                  lodLevel = depthStencilTexture.lodLevel;
                }
                let width = Number.MAX_SAFE_INTEGER;
                let height = Number.MAX_SAFE_INTEGER;
                this._gpuFramebuffer = {
                  gpuRenderPass: info.renderPass.gpuRenderPass,
                  gpuColorTextures,
                  gpuDepthStencilTexture,
                  glFramebuffer: null,
                  isOffscreen: true,
                  get width() {
                    if (this.gpuColorTextures.length > 0) {
                      return this.gpuColorTextures[0].width;
                    } else if (this.gpuDepthStencilTexture) {
                      return this.gpuDepthStencilTexture.width;
                    }
                    return width;
                  },
                  set width(val) {
                    width = val;
                  },
                  get height() {
                    if (this.gpuColorTextures.length > 0) {
                      return this.gpuColorTextures[0].height;
                    } else if (this.gpuDepthStencilTexture) {
                      return this.gpuDepthStencilTexture.height;
                    }
                    return height;
                  },
                  set height(val) {
                    height = val;
                  },
                  lodLevel
                };
                WebGLCmdFuncCreateFramebuffer(WebGLDeviceManager.instance, this._gpuFramebuffer);
                this._gpuFramebuffer.gpuColorTextures.forEach(tex => this._gpuColorTextures.push(tex.glTexture));
                this._gpuDepthStencilTexture = (_this$_gpuFramebuffer = this._gpuFramebuffer.gpuDepthStencilTexture) == null ? undefined : _this$_gpuFramebuffer.glTexture;
                this._width = this._gpuFramebuffer.width;
                this._height = this._gpuFramebuffer.height;
              }
              destroy() {
                if (this._gpuFramebuffer) {
                  WebGLCmdFuncDestroyFramebuffer(WebGLDeviceManager.instance, this._gpuFramebuffer);
                  this._gpuFramebuffer = null;
                  this._gpuColorTextures.length = 0;
                  this._gpuDepthStencilTexture = null;
                }
              }
            }

            class WebGLInputAssembler extends InputAssembler {
              getGpuInputAssembler() {
                return this._gpuInputAssembler;
              }
              constructor() {
                super();
                this._gpuInputAssembler = null;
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
                  if (vb.gpuBuffer) {
                    gpuVertexBuffers[i] = vb.gpuBuffer;
                  }
                }
                let gpuIndexBuffer = null;
                let glIndexType = 0;
                if (info.indexBuffer) {
                  gpuIndexBuffer = info.indexBuffer.gpuBuffer;
                  if (gpuIndexBuffer) {
                    switch (gpuIndexBuffer.stride) {
                      case 1:
                        glIndexType = 0x1401;
                        break;
                      case 2:
                        glIndexType = 0x1403;
                        break;
                      case 4:
                        glIndexType = 0x1405;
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
                  gpuIndirectBuffer = info.indirectBuffer.gpuBuffer;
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
                WebGLCmdFuncCreateInputAssember(WebGLDeviceManager.instance, this._gpuInputAssembler);
              }
              destroy() {
                const device = WebGLDeviceManager.instance;
                if (this._gpuInputAssembler && device.extensions.useVAO) {
                  WebGLCmdFuncDestroyInputAssembler(device, this._gpuInputAssembler);
                }
                this._gpuInputAssembler = null;
              }
            }

            class WebGLDescriptorSetLayout extends DescriptorSetLayout {
              get gpuDescriptorSetLayout() {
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

            class WebGLPipelineLayout extends PipelineLayout {
              get gpuPipelineLayout() {
                return this._gpuPipelineLayout;
              }
              constructor() {
                super();
                this._gpuPipelineLayout = null;
              }
              initialize(info) {
                Array.prototype.push.apply(this._setLayouts, info.setLayouts);
                const dynamicOffsetIndices = [];
                const gpuSetLayouts = [];
                let dynamicOffsetCount = 0;
                const dynamicOffsetOffsets = [];
                for (let i = 0; i < this._setLayouts.length; i++) {
                  const setLayout = this._setLayouts[i];
                  const dynamicBindings = setLayout.gpuDescriptorSetLayout.dynamicBindings;
                  const indices = Array(setLayout.bindingIndices.length).fill(-1);
                  for (let j = 0; j < dynamicBindings.length; j++) {
                    const binding = dynamicBindings[j];
                    if (indices[binding] < 0) indices[binding] = dynamicOffsetCount + j;
                  }
                  gpuSetLayouts.push(setLayout.gpuDescriptorSetLayout);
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

            const WebGLPrimitives = [0x0000, 0x0001, 0x0003, 0x0002, 0x0000, 0x0000, 0x0000, 0x0004, 0x0005, 0x0006, 0x0000, 0x0000, 0x0000, 0x0000];
            class WebGLPipelineState extends PipelineState {
              get gpuPipelineState() {
                return this._gpuPipelineState;
              }
              constructor() {
                super();
                this._gpuPipelineState = null;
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
                  gpuPipelineLayout: info.pipelineLayout.gpuPipelineLayout,
                  rs: info.rasterizerState,
                  dss: info.depthStencilState,
                  bs: info.blendState,
                  gpuRenderPass: info.renderPass.gpuRenderPass,
                  dynamicStates
                };
              }
              destroy() {
                this._gpuPipelineState = null;
              }
            }

            class WebGLPrimaryCommandBuffer extends WebGLCommandBuffer {
              beginRenderPass(renderPass, framebuffer, renderArea, clearColors, clearDepth, clearStencil) {
                WebGLCmdFuncBeginRenderPass(WebGLDeviceManager.instance, renderPass.gpuRenderPass, framebuffer.getGpuFramebuffer(), renderArea, clearColors, clearDepth, clearStencil);
                this._isInRenderPass = true;
              }
              draw(infoOrAssembler) {
                if (this._isInRenderPass) {
                  if (this._isStateInvalied) {
                    this.bindStates();
                  }
                  const info = 'drawInfo' in infoOrAssembler ? infoOrAssembler.drawInfo : infoOrAssembler;
                  WebGLCmdFuncDraw(WebGLDeviceManager.instance, info);
                  ++this._numDrawCalls;
                  this._numInstances += info.instanceCount;
                  const indexCount = info.indexCount || info.vertexCount;
                  if (this._curGPUPipelineState) {
                    const glPrimitive = this._curGPUPipelineState.glPrimitive;
                    switch (glPrimitive) {
                      case WebGLConstants.TRIANGLES:
                        {
                          this._numTris += indexCount / 3 * Math.max(info.instanceCount, 1);
                          break;
                        }
                      case WebGLConstants.TRIANGLE_STRIP:
                      case WebGLConstants.TRIANGLE_FAN:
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
                  stateCache: cache,
                  gl
                } = WebGLDeviceManager.instance;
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
                  stateCache: cache,
                  gl
                } = WebGLDeviceManager.instance;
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
                  const gpuBuffer = buffer.gpuBuffer;
                  if (gpuBuffer) {
                    let buffSize;
                    if (size !== undefined) {
                      buffSize = size;
                    } else if (buffer.usage & BufferUsageBit.INDIRECT) {
                      buffSize = 0;
                    } else {
                      buffSize = data.byteLength;
                    }
                    WebGLCmdFuncUpdateBuffer(WebGLDeviceManager.instance, gpuBuffer, data, 0, buffSize);
                  }
                } else {
                  errorID(16329);
                }
              }
              copyBuffersToTexture(buffers, texture, regions) {
                if (!this._isInRenderPass) {
                  const gpuTexture = texture.gpuTexture;
                  if (gpuTexture) {
                    WebGLCmdFuncCopyBuffersToTexture(WebGLDeviceManager.instance, buffers, gpuTexture, regions);
                  }
                } else {
                  errorID(16330);
                }
              }
              execute(cmdBuffs, count) {
                errorID(16402);
              }
              bindStates() {
                WebGLCmdFuncBindStates(WebGLDeviceManager.instance, this._curGPUPipelineState, this._curGPUInputAssembler, this._curGPUDescriptorSets, this._curDynamicOffsets, this._curDynamicStates);
                this._isStateInvalied = false;
              }
              blitTexture(srcTexture, dstTexture, regions, filter) {
                const gpuTextureSrc = srcTexture.gpuTexture;
                const gpuTextureDst = dstTexture.gpuTexture;
                WebGLCmdFuncBlitTexture(WebGLDeviceManager.instance, gpuTextureSrc, gpuTextureDst, regions, filter);
              }
            }

            class WebGLQueue extends Queue {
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
                const len = cmdBuffs.length;
                for (let i = 0; i < len; i++) {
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

            class WebGLRenderPass extends RenderPass {
              get gpuRenderPass() {
                return this._gpuRenderPass;
              }
              constructor() {
                super();
                this._gpuRenderPass = null;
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

            const WebGLWraps = [0x2901, 0x8370, 0x812F, 0x812F];
            class WebGLSampler extends Sampler {
              get gpuSampler() {
                return this._gpuSampler;
              }
              constructor(info, hash) {
                super(info, hash);
                this._gpuSampler = null;
                let glMinFilter = 0;
                let glMagFilter = 0;
                const minFilter = this._info.minFilter;
                const magFilter = this._info.magFilter;
                const mipFilter = this._info.mipFilter;
                if (minFilter === Filter.LINEAR || minFilter === Filter.ANISOTROPIC) {
                  if (mipFilter === Filter.LINEAR || mipFilter === Filter.ANISOTROPIC) {
                    glMinFilter = WebGLConstants.LINEAR_MIPMAP_LINEAR;
                  } else if (mipFilter === Filter.POINT) {
                    glMinFilter = WebGLConstants.LINEAR_MIPMAP_NEAREST;
                  } else {
                    glMinFilter = WebGLConstants.LINEAR;
                  }
                } else if (mipFilter === Filter.LINEAR || mipFilter === Filter.ANISOTROPIC) {
                  glMinFilter = WebGLConstants.NEAREST_MIPMAP_LINEAR;
                } else if (mipFilter === Filter.POINT) {
                  glMinFilter = WebGLConstants.NEAREST_MIPMAP_NEAREST;
                } else {
                  glMinFilter = WebGLConstants.NEAREST;
                }
                if (magFilter === Filter.LINEAR || magFilter === Filter.ANISOTROPIC) {
                  glMagFilter = WebGLConstants.LINEAR;
                } else {
                  glMagFilter = WebGLConstants.NEAREST;
                }
                const glWrapS = WebGLWraps[this._info.addressU];
                const glWrapT = WebGLWraps[this._info.addressV];
                const glWrapR = WebGLWraps[this._info.addressW];
                this._gpuSampler = {
                  glMinFilter,
                  glMagFilter,
                  glWrapS,
                  glWrapT,
                  glWrapR
                };
              }
            }

            class WebGLShader extends Shader {
              get gpuShader() {
                if (this._gpuShader.glProgram === null) {
                  WebGLCmdFuncCreateShader(WebGLDeviceManager.instance, this._gpuShader);
                }
                return this._gpuShader;
              }
              constructor() {
                super();
                this._gpuShader = null;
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
                  WebGLCmdFuncDestroyShader(WebGLDeviceManager.instance, this._gpuShader);
                  this._gpuShader = null;
                }
              }
            }

            class WebGLStateCache {
              constructor() {
                this.glArrayBuffer = null;
                this.glElementArrayBuffer = null;
                this.glVAO = null;
                this.texUnit = 0;
                this.glTexUnits = [];
                this.glRenderbuffer = null;
                this.glFramebuffer = null;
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
              initialize(texUnit, vertexAttributes) {
                for (let i = 0; i < texUnit; ++i) {
                  const glTexUnit = {
                    glTexture: null
                  };
                  this.glTexUnits.push(glTexUnit);
                }
                this.glEnabledAttribLocs.length = vertexAttributes;
                this.glEnabledAttribLocs.fill(false);
                this.glCurrentAttribLocs.length = vertexAttributes;
                this.glCurrentAttribLocs.fill(false);
              }
            }

            class WebGLTexture extends Texture {
              get gpuTexture() {
                return this._gpuTexture;
              }
              get lodLevel() {
                return this._lodLevel;
              }
              constructor() {
                super();
                this._gpuTexture = null;
                this._lodLevel = 0;
              }
              initialize(info, isSwapchainTexture) {
                const self = this;
                const {
                  instance
                } = WebGLDeviceManager;
                let texInfo = info;
                const viewInfo = info;
                if ('texture' in info) {
                  texInfo = viewInfo.texture.info;
                  self._isTextureView = true;
                }
                const thisTextureInfo = self._info;
                thisTextureInfo.copy(texInfo);
                const thisViewInfo = self._viewInfo;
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
                    WebGLCmdFuncCreateTexture(instance, self._gpuTexture);
                    instance.memoryStatus.textureSize += self._size;
                  }
                  thisViewInfo.texture = self;
                  thisViewInfo.type = info.type;
                  thisViewInfo.format = info.format;
                  thisViewInfo.baseLevel = 0;
                  thisViewInfo.levelCount = info.levelCount;
                  thisViewInfo.baseLayer = 0;
                  thisViewInfo.layerCount = info.layerCount;
                } else {
                  thisViewInfo.copy(viewInfo);
                  self._lodLevel = viewInfo.baseLevel;
                  self._gpuTexture = viewInfo.texture._gpuTexture;
                }
              }
              destroy() {
                const self = this;
                const {
                  instance
                } = WebGLDeviceManager;
                if (!self._isTextureView && self._gpuTexture) {
                  WebGLCmdFuncDestroyTexture(instance, self._gpuTexture);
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
                } = WebGLDeviceManager;
                const thisTextureInfo = self._info;
                if (thisTextureInfo.width === width && thisTextureInfo.height === height) {
                  return;
                }
                if (thisTextureInfo.levelCount === WebGLTexture.getLevelCount(thisTextureInfo.width, thisTextureInfo.height)) {
                  thisTextureInfo.levelCount = WebGLTexture.getLevelCount(width, height);
                } else if (thisTextureInfo.levelCount > 1) {
                  thisTextureInfo.levelCount = Math.min(thisTextureInfo.levelCount, WebGLTexture.getLevelCount(width, height));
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
                    WebGLCmdFuncResizeTexture(instance, thisGpuTexture);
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
              gl.disable(WebGLConstants.POLYGON_OFFSET_FILL);
              gl.polygonOffset(0.0, 0.0);
              gl.enable(WebGLConstants.DEPTH_TEST);
              gl.depthMask(true);
              gl.depthFunc(WebGLConstants.LESS);
              gl.depthRange(0.0, 1.0);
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
                EXT_blend_minmax: getExtension(gl, 'EXT_blend_minmax'),
                EXT_frag_depth: getExtension(gl, 'EXT_frag_depth'),
                EXT_shader_texture_lod: getExtension(gl, 'EXT_shader_texture_lod'),
                EXT_sRGB: getExtension(gl, 'EXT_sRGB'),
                OES_vertex_array_object: getExtension(gl, 'OES_vertex_array_object'),
                EXT_color_buffer_half_float: getExtension(gl, 'EXT_color_buffer_half_float'),
                WEBGL_color_buffer_float: getExtension(gl, 'WEBGL_color_buffer_float'),
                WEBGL_compressed_texture_etc1: getExtension(gl, 'WEBGL_compressed_texture_etc1'),
                WEBGL_compressed_texture_etc: getExtension(gl, 'WEBGL_compressed_texture_etc'),
                WEBGL_compressed_texture_pvrtc: getExtension(gl, 'WEBGL_compressed_texture_pvrtc'),
                WEBGL_compressed_texture_s3tc: getExtension(gl, 'WEBGL_compressed_texture_s3tc'),
                WEBGL_compressed_texture_s3tc_srgb: getExtension(gl, 'WEBGL_compressed_texture_s3tc_srgb'),
                WEBGL_debug_shaders: getExtension(gl, 'WEBGL_debug_shaders'),
                WEBGL_draw_buffers: getExtension(gl, 'WEBGL_draw_buffers'),
                WEBGL_lose_context: getExtension(gl, 'WEBGL_lose_context'),
                WEBGL_depth_texture: getExtension(gl, 'WEBGL_depth_texture'),
                OES_texture_half_float: getExtension(gl, 'OES_texture_half_float'),
                OES_texture_half_float_linear: getExtension(gl, 'OES_texture_half_float_linear'),
                OES_texture_float: getExtension(gl, 'OES_texture_float'),
                OES_texture_float_linear: getExtension(gl, 'OES_texture_float_linear'),
                OES_standard_derivatives: getExtension(gl, 'OES_standard_derivatives'),
                OES_element_index_uint: getExtension(gl, 'OES_element_index_uint'),
                ANGLE_instanced_arrays: getExtension(gl, 'ANGLE_instanced_arrays'),
                WEBGL_debug_renderer_info: getExtension(gl, 'WEBGL_debug_renderer_info'),
                WEBGL_multi_draw: null,
                WEBGL_compressed_texture_astc: null,
                destroyShadersImmediately: true,
                noCompressedTexSubImage2D: false,
                isLocationActive: glLoc => !!glLoc,
                useVAO: false
              };
              {
                if (systemInfo.os !== OS.IOS || systemInfo.osMainVersion !== 14 || !systemInfo.isBrowser) {
                  res.WEBGL_compressed_texture_astc = getExtension(gl, 'WEBGL_compressed_texture_astc');
                }
                if (systemInfo.os !== OS.ANDROID && systemInfo.os !== OS.IOS) {
                  res.WEBGL_multi_draw = getExtension(gl, 'WEBGL_multi_draw');
                }
                if (systemInfo.browserType === BrowserType.UC) {
                  res.ANGLE_instanced_arrays = null;
                }
                if (systemInfo.os === OS.IOS && systemInfo.osMainVersion <= 10 || (WECHAT_MINI_PROGRAM)) {
                  res.destroyShadersImmediately = false;
                }
              }
              if (res.OES_vertex_array_object) {
                res.useVAO = true;
              }
              return res;
            }
            function getContext(canvas) {
              let context = null;
              try {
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
                context = canvas.getContext('webgl', webGLCtxAttribs);
              } catch (err) {
                return null;
              }
              return context;
            }
            class WebGLSwapchain extends Swapchain {
              get extensions() {
                return this._extensions;
              }
              get blitManager() {
                return this._blitManager;
              }
              constructor() {
                super();
                this.stateCache = new WebGLStateCache();
                this.nullTex2D = null;
                this.nullTexCube = null;
                this._canvas = null;
                this._webGLContextLostHandler = null;
                this._extensions = null;
                this._blitManager = null;
              }
              initialize(info) {
                const self = this;
                self._canvas = info.windowHandle;
                self._webGLContextLostHandler = self._onWebGLContextLost.bind(self);
                self._canvas.addEventListener(eventWebGLContextLost, self._webGLContextLostHandler);
                const {
                  instance
                } = WebGLDeviceManager;
                const {
                  gl,
                  capabilities
                } = instance;
                self.stateCache.initialize(capabilities.maxTextureUnits, capabilities.maxVertexAttributes);
                self._extensions = getExtensions(gl);
                initStates(gl);
                const colorFmt = Format.RGBA8;
                let depthStencilFmt = Format.DEPTH_STENCIL;
                let depthBits = gl.getParameter(WebGLConstants.DEPTH_BITS);
                const stencilBits = gl.getParameter(WebGLConstants.STENCIL_BITS);
                if (depthBits && stencilBits) depthStencilFmt = Format.DEPTH_STENCIL;else if (depthBits) depthStencilFmt = Format.DEPTH;
                self._colorTexture = new WebGLTexture();
                self._colorTexture.initAsSwapchainTexture({
                  swapchain: self,
                  format: colorFmt,
                  width: info.width,
                  height: info.height
                });
                self._depthStencilTexture = new WebGLTexture();
                self._depthStencilTexture.initAsSwapchainTexture({
                  swapchain: self,
                  format: depthStencilFmt,
                  width: info.width,
                  height: info.height
                });
                self.nullTex2D = instance.createTexture(new TextureInfo(TextureType.TEX2D, TextureUsageBit.SAMPLED, Format.RGBA8, 2, 2, TextureFlagBit.GEN_MIPMAP));
                self.nullTexCube = instance.createTexture(new TextureInfo(TextureType.CUBE, TextureUsageBit.SAMPLED, Format.RGBA8, 2, 2, TextureFlagBit.GEN_MIPMAP, 6));
                const nullTexRegion = new BufferTextureCopy();
                nullTexRegion.texExtent.width = 2;
                nullTexRegion.texExtent.height = 2;
                const nullTexBuff = new Uint8Array(self.nullTex2D.size);
                nullTexBuff.fill(0);
                instance.copyBuffersToTexture([nullTexBuff], self.nullTex2D, [nullTexRegion]);
                nullTexRegion.texSubres.layerCount = 6;
                instance.copyBuffersToTexture([nullTexBuff, nullTexBuff, nullTexBuff, nullTexBuff, nullTexBuff, nullTexBuff], self.nullTexCube, [nullTexRegion]);
                self._blitManager = new IWebGLBlitManager();
              }
              destroy() {
                const self = this;
                if (self._canvas && self._webGLContextLostHandler) {
                  self._canvas.removeEventListener(eventWebGLContextLost, self._webGLContextLostHandler);
                  self._webGLContextLostHandler = null;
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
            function setFormatFeatureBitwiseOr(formatFeatures, indexArray, feature) {
              for (let i = 0; i < indexArray.length; ++i) {
                formatFeatures[indexArray[i]] |= feature;
              }
            }
            function setTextureExclusive(textureExclusive, indexArray, isExclusive) {
              for (let i = 0; i < indexArray.length; ++i) {
                textureExclusive[indexArray[i]] = isExclusive;
              }
            }
            class WebGLDevice extends Device {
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
              get stateCache() {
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
                WebGLDeviceManager.setInstance(this);
                this._gfxAPI = API.WEBGL;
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
                  errorID(16333);
                  return false;
                }
                this._queue = this.createQueue(new QueueInfo(QueueType.GRAPHICS));
                this._cmdBuff = this.createCommandBuffer(new CommandBufferInfo(this._queue));
                const glGetParameter = gl.getParameter.bind(gl);
                const caps = this._caps;
                caps.maxVertexAttributes = glGetParameter(WebGLConstants.MAX_VERTEX_ATTRIBS);
                caps.maxVertexUniformVectors = glGetParameter(WebGLConstants.MAX_VERTEX_UNIFORM_VECTORS);
                caps.maxFragmentUniformVectors = glGetParameter(WebGLConstants.MAX_FRAGMENT_UNIFORM_VECTORS);
                caps.maxTextureUnits = glGetParameter(WebGLConstants.MAX_TEXTURE_IMAGE_UNITS);
                caps.maxVertexTextureUnits = glGetParameter(WebGLConstants.MAX_VERTEX_TEXTURE_IMAGE_UNITS);
                caps.maxTextureSize = glGetParameter(WebGLConstants.MAX_TEXTURE_SIZE);
                caps.maxCubeMapTextureSize = glGetParameter(WebGLConstants.MAX_CUBE_MAP_TEXTURE_SIZE);
                caps.maxArrayTextureLayers = 0;
                caps.max3DTextureSize = 0;
                caps.maxUniformBufferBindings = 16;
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
                if (exts.EXT_blend_minmax) {
                  features[Feature.BLEND_MINMAX] = true;
                }
                if (exts.OES_element_index_uint) {
                  features[Feature.ELEMENT_INDEX_UINT] = true;
                }
                if (exts.ANGLE_instanced_arrays) {
                  features[Feature.INSTANCED_ARRAYS] = true;
                }
                if (exts.WEBGL_draw_buffers) {
                  features[Feature.MULTIPLE_RENDER_TARGETS] = true;
                }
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
                debug('WebGL device initialized.');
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
                formatFeatures.fill(FormatFeatureBit.NONE);
                const textureExclusive = this._textureExclusive;
                textureExclusive.fill(true);
                const tempFeature = FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.SAMPLED_TEXTURE | FormatFeatureBit.LINEAR_FILTER;
                setFormatFeature(formatFeatures, [Format.RGB8, Format.R5G6B5, Format.RGBA8, Format.RGBA4, Format.RGB5A1], tempFeature);
                setFormatFeature(formatFeatures, [Format.DEPTH, Format.DEPTH_STENCIL], FormatFeatureBit.RENDER_TARGET);
                setTextureExclusive(textureExclusive, [Format.R5G6B5, Format.RGBA4, Format.RGB5A1, Format.DEPTH, Format.DEPTH_STENCIL], false);
                setFormatFeatureBitwiseOr(formatFeatures, [Format.R8I, Format.RG8I, Format.RGB8I, Format.RGBA8I, Format.R8UI, Format.RG8UI, Format.RGB8UI, Format.RGBA8UI, Format.R8I, Format.RG8I, Format.RGB8I, Format.RGBA8I, Format.R8UI, Format.RG8UI, Format.RGB8UI, Format.RGBA8UI, Format.R32F, Format.RG32F, Format.RGB32F, Format.RGBA32F], FormatFeatureBit.VERTEX_ATTRIBUTE);
                if (exts.EXT_sRGB) {
                  formatFeatures[Format.SRGB8] = tempFeature;
                  formatFeatures[Format.SRGB8_A8] = tempFeature;
                  textureExclusive[Format.SRGB8_A8] = false;
                }
                if (exts.WEBGL_depth_texture) {
                  formatFeatures[Format.DEPTH] |= tempFeature;
                  formatFeatures[Format.DEPTH_STENCIL] |= tempFeature;
                }
                if (exts.WEBGL_color_buffer_float) {
                  formatFeatures[Format.RGB32F] |= FormatFeatureBit.RENDER_TARGET;
                  formatFeatures[Format.RGBA32F] |= FormatFeatureBit.RENDER_TARGET;
                  textureExclusive[Format.RGB32F] = false;
                  textureExclusive[Format.RGBA32F] = false;
                }
                if (exts.EXT_color_buffer_half_float) {
                  formatFeatures[Format.RGB16F] |= FormatFeatureBit.RENDER_TARGET;
                  formatFeatures[Format.RGBA16F] |= FormatFeatureBit.RENDER_TARGET;
                  textureExclusive[Format.RGB16F] = false;
                  textureExclusive[Format.RGBA16F] = false;
                }
                if (exts.OES_texture_float) {
                  formatFeatures[Format.RGB32F] |= FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.SAMPLED_TEXTURE;
                  formatFeatures[Format.RGBA32F] |= FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.SAMPLED_TEXTURE;
                }
                if (exts.OES_texture_half_float) {
                  formatFeatures[Format.RGB16F] |= FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.SAMPLED_TEXTURE;
                  formatFeatures[Format.RGBA16F] |= FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.SAMPLED_TEXTURE;
                }
                if (exts.OES_texture_float_linear) {
                  formatFeatures[Format.RGB32F] |= FormatFeatureBit.LINEAR_FILTER;
                  formatFeatures[Format.RGBA32F] |= FormatFeatureBit.LINEAR_FILTER;
                }
                if (exts.OES_texture_half_float_linear) {
                  formatFeatures[Format.RGB16F] |= FormatFeatureBit.LINEAR_FILTER;
                  formatFeatures[Format.RGBA16F] |= FormatFeatureBit.LINEAR_FILTER;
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
                  setFormatFeatureBitwiseOr(formatFeatures, [Format.PVRTC_RGB2, Format.PVRTC_RGBA2, Format.PVRTC_RGB4, Format.PVRTC_RGBA4], compressedFeature);
                }
                if (exts.WEBGL_compressed_texture_astc) {
                  setFormatFeatureBitwiseOr(formatFeatures, [Format.ASTC_RGBA_4X4, Format.ASTC_RGBA_5X4, Format.ASTC_RGBA_5X5, Format.ASTC_RGBA_6X5, Format.ASTC_RGBA_6X6, Format.ASTC_RGBA_8X5, Format.ASTC_RGBA_8X6, Format.ASTC_RGBA_8X8, Format.ASTC_RGBA_10X5, Format.ASTC_RGBA_10X6, Format.ASTC_RGBA_10X8, Format.ASTC_RGBA_10X10, Format.ASTC_RGBA_12X10, Format.ASTC_RGBA_12X12, Format.ASTC_SRGBA_4X4, Format.ASTC_SRGBA_5X4, Format.ASTC_SRGBA_5X5, Format.ASTC_SRGBA_6X5, Format.ASTC_SRGBA_6X6, Format.ASTC_SRGBA_8X5, Format.ASTC_SRGBA_8X6, Format.ASTC_SRGBA_8X8, Format.ASTC_SRGBA_10X5, Format.ASTC_SRGBA_10X6, Format.ASTC_SRGBA_10X8, Format.ASTC_SRGBA_10X10, Format.ASTC_SRGBA_12X10, Format.ASTC_SRGBA_12X12], compressedFeature);
                }
              }
              createCommandBuffer(info) {
                const Ctor = info.type === CommandBufferType.PRIMARY ? WebGLPrimaryCommandBuffer : WebGLCommandBuffer;
                const cmdBuff = new Ctor();
                cmdBuff.initialize(info);
                return cmdBuff;
              }
              createSwapchain(info) {
                const swapchain = new WebGLSwapchain();
                this._swapchain = swapchain;
                swapchain.initialize(info);
                return swapchain;
              }
              createBuffer(info) {
                const buffer = new WebGLBuffer();
                buffer.initialize(info);
                return buffer;
              }
              createTexture(info) {
                const texture = new WebGLTexture();
                texture.initialize(info);
                return texture;
              }
              createDescriptorSet(info) {
                const descriptorSet = new WebGLDescriptorSet();
                descriptorSet.initialize(info);
                return descriptorSet;
              }
              createShader(info) {
                const shader = new WebGLShader();
                shader.initialize(info);
                return shader;
              }
              createInputAssembler(info) {
                const inputAssembler = new WebGLInputAssembler();
                inputAssembler.initialize(info);
                return inputAssembler;
              }
              createRenderPass(info) {
                const renderPass = new WebGLRenderPass();
                renderPass.initialize(info);
                return renderPass;
              }
              createFramebuffer(info) {
                const framebuffer = new WebGLFramebuffer();
                framebuffer.initialize(info);
                return framebuffer;
              }
              createDescriptorSetLayout(info) {
                const descriptorSetLayout = new WebGLDescriptorSetLayout();
                descriptorSetLayout.initialize(info);
                return descriptorSetLayout;
              }
              createPipelineLayout(info) {
                const pipelineLayout = new WebGLPipelineLayout();
                pipelineLayout.initialize(info);
                return pipelineLayout;
              }
              createPipelineState(info) {
                const pipelineState = new WebGLPipelineState();
                pipelineState.initialize(info);
                return pipelineState;
              }
              createQueue(info) {
                const queue = new WebGLQueue();
                queue.initialize(info);
                return queue;
              }
              getSampler(info) {
                const hash = Sampler.computeHash(info);
                if (!this._samplers.has(hash)) {
                  this._samplers.set(hash, new WebGLSampler(info, hash));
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
                WebGLCmdFuncCopyBuffersToTexture(this, buffers, texture.gpuTexture, regions);
              }
              copyTextureToBuffers(texture, buffers, regions) {
                WebGLCmdFuncCopyTextureToBuffers(this, texture.gpuTexture, buffers, regions);
              }
              copyTexImagesToTexture(texImages, texture, regions) {
                WebGLCmdFuncCopyTexImagesToTexture(this, texImages, texture.gpuTexture, regions);
              }
            } exports("WebGLDevice", WebGLDevice);

            legacyCC.WebGLDevice = WebGLDevice;

        })
    };
}));
