System.register(['./global-exports-h5aS7I8G.js'], (function (exports) {
    'use strict';
    return {
        setters: [null],
        execute: (function () {

            exports({
                am: FormatSize,
                an: FormatSurfaceSize,
                ar: GetTypeSize,
                au: IsPowerOf2,
                b4: alignTo,
                b5: formatAlignment,
                g: getTypedArrayConstructor
            });

            class GarbageCollectionManager {
              constructor() {
                this._finalizationRegistry = null;
                this._gcObjects = new WeakMap();
              }
              registerGCObject(gcObject) {
                {
                  return gcObject;
                }
              }
              init() {}
              finalizationRegistryCallback(token) {
                return;
              }
              destroy() {}
            }
            const garbageCollectionManager = exports("Y", new GarbageCollectionManager());

            class GCObject {
              constructor() {
                return garbageCollectionManager.registerGCObject(this);
              }
              destroy() {}
            } exports("b6", GCObject);

            const deepCopy = (target, source, Ctor) => {
              for (let i = 0; i < source.length; ++i) {
                if (target.length <= i) target.push(new Ctor());
                target[i].copy(source[i]);
              }
              target.length = source.length;
            };
            let ObjectType; exports("ay", ObjectType);
            (function (ObjectType) {
              ObjectType[ObjectType["UNKNOWN"] = 0] = "UNKNOWN";
              ObjectType[ObjectType["SWAPCHAIN"] = 1] = "SWAPCHAIN";
              ObjectType[ObjectType["BUFFER"] = 2] = "BUFFER";
              ObjectType[ObjectType["TEXTURE"] = 3] = "TEXTURE";
              ObjectType[ObjectType["RENDER_PASS"] = 4] = "RENDER_PASS";
              ObjectType[ObjectType["FRAMEBUFFER"] = 5] = "FRAMEBUFFER";
              ObjectType[ObjectType["SAMPLER"] = 6] = "SAMPLER";
              ObjectType[ObjectType["SHADER"] = 7] = "SHADER";
              ObjectType[ObjectType["DESCRIPTOR_SET_LAYOUT"] = 8] = "DESCRIPTOR_SET_LAYOUT";
              ObjectType[ObjectType["PIPELINE_LAYOUT"] = 9] = "PIPELINE_LAYOUT";
              ObjectType[ObjectType["PIPELINE_STATE"] = 10] = "PIPELINE_STATE";
              ObjectType[ObjectType["DESCRIPTOR_SET"] = 11] = "DESCRIPTOR_SET";
              ObjectType[ObjectType["INPUT_ASSEMBLER"] = 12] = "INPUT_ASSEMBLER";
              ObjectType[ObjectType["COMMAND_BUFFER"] = 13] = "COMMAND_BUFFER";
              ObjectType[ObjectType["QUEUE"] = 14] = "QUEUE";
              ObjectType[ObjectType["QUERY_POOL"] = 15] = "QUERY_POOL";
              ObjectType[ObjectType["GLOBAL_BARRIER"] = 16] = "GLOBAL_BARRIER";
              ObjectType[ObjectType["TEXTURE_BARRIER"] = 17] = "TEXTURE_BARRIER";
              ObjectType[ObjectType["BUFFER_BARRIER"] = 18] = "BUFFER_BARRIER";
              ObjectType[ObjectType["COUNT"] = 19] = "COUNT";
            })(ObjectType || (exports("ay", ObjectType = {})));
            let Status; exports("aN", Status);
            (function (Status) {
              Status[Status["UNREADY"] = 0] = "UNREADY";
              Status[Status["FAILED"] = 1] = "FAILED";
              Status[Status["SUCCESS"] = 2] = "SUCCESS";
            })(Status || (exports("aN", Status = {})));
            let API; exports("w", API);
            (function (API) {
              API[API["UNKNOWN"] = 0] = "UNKNOWN";
              API[API["GLES2"] = 1] = "GLES2";
              API[API["GLES3"] = 2] = "GLES3";
              API[API["METAL"] = 3] = "METAL";
              API[API["VULKAN"] = 4] = "VULKAN";
              API[API["NVN"] = 5] = "NVN";
              API[API["WEBGL"] = 6] = "WEBGL";
              API[API["WEBGL2"] = 7] = "WEBGL2";
              API[API["WEBGPU"] = 8] = "WEBGPU";
            })(API || (exports("w", API = {})));
            let SurfaceTransform; exports("aS", SurfaceTransform);
            (function (SurfaceTransform) {
              SurfaceTransform[SurfaceTransform["IDENTITY"] = 0] = "IDENTITY";
              SurfaceTransform[SurfaceTransform["ROTATE_90"] = 1] = "ROTATE_90";
              SurfaceTransform[SurfaceTransform["ROTATE_180"] = 2] = "ROTATE_180";
              SurfaceTransform[SurfaceTransform["ROTATE_270"] = 3] = "ROTATE_270";
            })(SurfaceTransform || (exports("aS", SurfaceTransform = {})));
            let Feature; exports("ak", Feature);
            (function (Feature) {
              Feature[Feature["ELEMENT_INDEX_UINT"] = 0] = "ELEMENT_INDEX_UINT";
              Feature[Feature["INSTANCED_ARRAYS"] = 1] = "INSTANCED_ARRAYS";
              Feature[Feature["MULTIPLE_RENDER_TARGETS"] = 2] = "MULTIPLE_RENDER_TARGETS";
              Feature[Feature["BLEND_MINMAX"] = 3] = "BLEND_MINMAX";
              Feature[Feature["COMPUTE_SHADER"] = 4] = "COMPUTE_SHADER";
              Feature[Feature["INPUT_ATTACHMENT_BENEFIT"] = 5] = "INPUT_ATTACHMENT_BENEFIT";
              Feature[Feature["SUBPASS_COLOR_INPUT"] = 6] = "SUBPASS_COLOR_INPUT";
              Feature[Feature["SUBPASS_DEPTH_STENCIL_INPUT"] = 7] = "SUBPASS_DEPTH_STENCIL_INPUT";
              Feature[Feature["RASTERIZATION_ORDER_NOCOHERENT"] = 8] = "RASTERIZATION_ORDER_NOCOHERENT";
              Feature[Feature["MULTI_SAMPLE_RESOLVE_DEPTH_STENCIL"] = 9] = "MULTI_SAMPLE_RESOLVE_DEPTH_STENCIL";
              Feature[Feature["COUNT"] = 10] = "COUNT";
            })(Feature || (exports("ak", Feature = {})));
            let Format; exports("F", Format);
            (function (Format) {
              Format[Format["UNKNOWN"] = 0] = "UNKNOWN";
              Format[Format["A8"] = 1] = "A8";
              Format[Format["L8"] = 2] = "L8";
              Format[Format["LA8"] = 3] = "LA8";
              Format[Format["R8"] = 4] = "R8";
              Format[Format["R8SN"] = 5] = "R8SN";
              Format[Format["R8UI"] = 6] = "R8UI";
              Format[Format["R8I"] = 7] = "R8I";
              Format[Format["R16F"] = 8] = "R16F";
              Format[Format["R16UI"] = 9] = "R16UI";
              Format[Format["R16I"] = 10] = "R16I";
              Format[Format["R32F"] = 11] = "R32F";
              Format[Format["R32UI"] = 12] = "R32UI";
              Format[Format["R32I"] = 13] = "R32I";
              Format[Format["RG8"] = 14] = "RG8";
              Format[Format["RG8SN"] = 15] = "RG8SN";
              Format[Format["RG8UI"] = 16] = "RG8UI";
              Format[Format["RG8I"] = 17] = "RG8I";
              Format[Format["RG16F"] = 18] = "RG16F";
              Format[Format["RG16UI"] = 19] = "RG16UI";
              Format[Format["RG16I"] = 20] = "RG16I";
              Format[Format["RG32F"] = 21] = "RG32F";
              Format[Format["RG32UI"] = 22] = "RG32UI";
              Format[Format["RG32I"] = 23] = "RG32I";
              Format[Format["RGB8"] = 24] = "RGB8";
              Format[Format["SRGB8"] = 25] = "SRGB8";
              Format[Format["RGB8SN"] = 26] = "RGB8SN";
              Format[Format["RGB8UI"] = 27] = "RGB8UI";
              Format[Format["RGB8I"] = 28] = "RGB8I";
              Format[Format["RGB16F"] = 29] = "RGB16F";
              Format[Format["RGB16UI"] = 30] = "RGB16UI";
              Format[Format["RGB16I"] = 31] = "RGB16I";
              Format[Format["RGB32F"] = 32] = "RGB32F";
              Format[Format["RGB32UI"] = 33] = "RGB32UI";
              Format[Format["RGB32I"] = 34] = "RGB32I";
              Format[Format["RGBA8"] = 35] = "RGBA8";
              Format[Format["BGRA8"] = 36] = "BGRA8";
              Format[Format["SRGB8_A8"] = 37] = "SRGB8_A8";
              Format[Format["RGBA8SN"] = 38] = "RGBA8SN";
              Format[Format["RGBA8UI"] = 39] = "RGBA8UI";
              Format[Format["RGBA8I"] = 40] = "RGBA8I";
              Format[Format["RGBA16F"] = 41] = "RGBA16F";
              Format[Format["RGBA16UI"] = 42] = "RGBA16UI";
              Format[Format["RGBA16I"] = 43] = "RGBA16I";
              Format[Format["RGBA32F"] = 44] = "RGBA32F";
              Format[Format["RGBA32UI"] = 45] = "RGBA32UI";
              Format[Format["RGBA32I"] = 46] = "RGBA32I";
              Format[Format["R5G6B5"] = 47] = "R5G6B5";
              Format[Format["R11G11B10F"] = 48] = "R11G11B10F";
              Format[Format["RGB5A1"] = 49] = "RGB5A1";
              Format[Format["RGBA4"] = 50] = "RGBA4";
              Format[Format["RGB10A2"] = 51] = "RGB10A2";
              Format[Format["RGB10A2UI"] = 52] = "RGB10A2UI";
              Format[Format["RGB9E5"] = 53] = "RGB9E5";
              Format[Format["DEPTH"] = 54] = "DEPTH";
              Format[Format["DEPTH_STENCIL"] = 55] = "DEPTH_STENCIL";
              Format[Format["BC1"] = 56] = "BC1";
              Format[Format["BC1_ALPHA"] = 57] = "BC1_ALPHA";
              Format[Format["BC1_SRGB"] = 58] = "BC1_SRGB";
              Format[Format["BC1_SRGB_ALPHA"] = 59] = "BC1_SRGB_ALPHA";
              Format[Format["BC2"] = 60] = "BC2";
              Format[Format["BC2_SRGB"] = 61] = "BC2_SRGB";
              Format[Format["BC3"] = 62] = "BC3";
              Format[Format["BC3_SRGB"] = 63] = "BC3_SRGB";
              Format[Format["BC4"] = 64] = "BC4";
              Format[Format["BC4_SNORM"] = 65] = "BC4_SNORM";
              Format[Format["BC5"] = 66] = "BC5";
              Format[Format["BC5_SNORM"] = 67] = "BC5_SNORM";
              Format[Format["BC6H_UF16"] = 68] = "BC6H_UF16";
              Format[Format["BC6H_SF16"] = 69] = "BC6H_SF16";
              Format[Format["BC7"] = 70] = "BC7";
              Format[Format["BC7_SRGB"] = 71] = "BC7_SRGB";
              Format[Format["ETC_RGB8"] = 72] = "ETC_RGB8";
              Format[Format["ETC2_RGB8"] = 73] = "ETC2_RGB8";
              Format[Format["ETC2_SRGB8"] = 74] = "ETC2_SRGB8";
              Format[Format["ETC2_RGB8_A1"] = 75] = "ETC2_RGB8_A1";
              Format[Format["ETC2_SRGB8_A1"] = 76] = "ETC2_SRGB8_A1";
              Format[Format["ETC2_RGBA8"] = 77] = "ETC2_RGBA8";
              Format[Format["ETC2_SRGB8_A8"] = 78] = "ETC2_SRGB8_A8";
              Format[Format["EAC_R11"] = 79] = "EAC_R11";
              Format[Format["EAC_R11SN"] = 80] = "EAC_R11SN";
              Format[Format["EAC_RG11"] = 81] = "EAC_RG11";
              Format[Format["EAC_RG11SN"] = 82] = "EAC_RG11SN";
              Format[Format["PVRTC_RGB2"] = 83] = "PVRTC_RGB2";
              Format[Format["PVRTC_RGBA2"] = 84] = "PVRTC_RGBA2";
              Format[Format["PVRTC_RGB4"] = 85] = "PVRTC_RGB4";
              Format[Format["PVRTC_RGBA4"] = 86] = "PVRTC_RGBA4";
              Format[Format["PVRTC2_2BPP"] = 87] = "PVRTC2_2BPP";
              Format[Format["PVRTC2_4BPP"] = 88] = "PVRTC2_4BPP";
              Format[Format["ASTC_RGBA_4X4"] = 89] = "ASTC_RGBA_4X4";
              Format[Format["ASTC_RGBA_5X4"] = 90] = "ASTC_RGBA_5X4";
              Format[Format["ASTC_RGBA_5X5"] = 91] = "ASTC_RGBA_5X5";
              Format[Format["ASTC_RGBA_6X5"] = 92] = "ASTC_RGBA_6X5";
              Format[Format["ASTC_RGBA_6X6"] = 93] = "ASTC_RGBA_6X6";
              Format[Format["ASTC_RGBA_8X5"] = 94] = "ASTC_RGBA_8X5";
              Format[Format["ASTC_RGBA_8X6"] = 95] = "ASTC_RGBA_8X6";
              Format[Format["ASTC_RGBA_8X8"] = 96] = "ASTC_RGBA_8X8";
              Format[Format["ASTC_RGBA_10X5"] = 97] = "ASTC_RGBA_10X5";
              Format[Format["ASTC_RGBA_10X6"] = 98] = "ASTC_RGBA_10X6";
              Format[Format["ASTC_RGBA_10X8"] = 99] = "ASTC_RGBA_10X8";
              Format[Format["ASTC_RGBA_10X10"] = 100] = "ASTC_RGBA_10X10";
              Format[Format["ASTC_RGBA_12X10"] = 101] = "ASTC_RGBA_12X10";
              Format[Format["ASTC_RGBA_12X12"] = 102] = "ASTC_RGBA_12X12";
              Format[Format["ASTC_SRGBA_4X4"] = 103] = "ASTC_SRGBA_4X4";
              Format[Format["ASTC_SRGBA_5X4"] = 104] = "ASTC_SRGBA_5X4";
              Format[Format["ASTC_SRGBA_5X5"] = 105] = "ASTC_SRGBA_5X5";
              Format[Format["ASTC_SRGBA_6X5"] = 106] = "ASTC_SRGBA_6X5";
              Format[Format["ASTC_SRGBA_6X6"] = 107] = "ASTC_SRGBA_6X6";
              Format[Format["ASTC_SRGBA_8X5"] = 108] = "ASTC_SRGBA_8X5";
              Format[Format["ASTC_SRGBA_8X6"] = 109] = "ASTC_SRGBA_8X6";
              Format[Format["ASTC_SRGBA_8X8"] = 110] = "ASTC_SRGBA_8X8";
              Format[Format["ASTC_SRGBA_10X5"] = 111] = "ASTC_SRGBA_10X5";
              Format[Format["ASTC_SRGBA_10X6"] = 112] = "ASTC_SRGBA_10X6";
              Format[Format["ASTC_SRGBA_10X8"] = 113] = "ASTC_SRGBA_10X8";
              Format[Format["ASTC_SRGBA_10X10"] = 114] = "ASTC_SRGBA_10X10";
              Format[Format["ASTC_SRGBA_12X10"] = 115] = "ASTC_SRGBA_12X10";
              Format[Format["ASTC_SRGBA_12X12"] = 116] = "ASTC_SRGBA_12X12";
              Format[Format["COUNT"] = 117] = "COUNT";
            })(Format || (exports("F", Format = {})));
            let FormatType; exports("l", FormatType);
            (function (FormatType) {
              FormatType[FormatType["NONE"] = 0] = "NONE";
              FormatType[FormatType["UNORM"] = 1] = "UNORM";
              FormatType[FormatType["SNORM"] = 2] = "SNORM";
              FormatType[FormatType["UINT"] = 3] = "UINT";
              FormatType[FormatType["INT"] = 4] = "INT";
              FormatType[FormatType["UFLOAT"] = 5] = "UFLOAT";
              FormatType[FormatType["FLOAT"] = 6] = "FLOAT";
            })(FormatType || (exports("l", FormatType = {})));
            let SampleType; exports("aJ", SampleType);
            (function (SampleType) {
              SampleType[SampleType["FLOAT"] = 0] = "FLOAT";
              SampleType[SampleType["UNFILTERABLE_FLOAT"] = 1] = "UNFILTERABLE_FLOAT";
              SampleType[SampleType["SINT"] = 2] = "SINT";
              SampleType[SampleType["UINT"] = 3] = "UINT";
            })(SampleType || (exports("aJ", SampleType = {})));
            let Type; exports("q", Type);
            (function (Type) {
              Type[Type["UNKNOWN"] = 0] = "UNKNOWN";
              Type[Type["BOOL"] = 1] = "BOOL";
              Type[Type["BOOL2"] = 2] = "BOOL2";
              Type[Type["BOOL3"] = 3] = "BOOL3";
              Type[Type["BOOL4"] = 4] = "BOOL4";
              Type[Type["INT"] = 5] = "INT";
              Type[Type["INT2"] = 6] = "INT2";
              Type[Type["INT3"] = 7] = "INT3";
              Type[Type["INT4"] = 8] = "INT4";
              Type[Type["UINT"] = 9] = "UINT";
              Type[Type["UINT2"] = 10] = "UINT2";
              Type[Type["UINT3"] = 11] = "UINT3";
              Type[Type["UINT4"] = 12] = "UINT4";
              Type[Type["FLOAT"] = 13] = "FLOAT";
              Type[Type["FLOAT2"] = 14] = "FLOAT2";
              Type[Type["FLOAT3"] = 15] = "FLOAT3";
              Type[Type["FLOAT4"] = 16] = "FLOAT4";
              Type[Type["MAT2"] = 17] = "MAT2";
              Type[Type["MAT2X3"] = 18] = "MAT2X3";
              Type[Type["MAT2X4"] = 19] = "MAT2X4";
              Type[Type["MAT3X2"] = 20] = "MAT3X2";
              Type[Type["MAT3"] = 21] = "MAT3";
              Type[Type["MAT3X4"] = 22] = "MAT3X4";
              Type[Type["MAT4X2"] = 23] = "MAT4X2";
              Type[Type["MAT4X3"] = 24] = "MAT4X3";
              Type[Type["MAT4"] = 25] = "MAT4";
              Type[Type["SAMPLER1D"] = 26] = "SAMPLER1D";
              Type[Type["SAMPLER1D_ARRAY"] = 27] = "SAMPLER1D_ARRAY";
              Type[Type["SAMPLER2D"] = 28] = "SAMPLER2D";
              Type[Type["SAMPLER2D_ARRAY"] = 29] = "SAMPLER2D_ARRAY";
              Type[Type["SAMPLER3D"] = 30] = "SAMPLER3D";
              Type[Type["SAMPLER_CUBE"] = 31] = "SAMPLER_CUBE";
              Type[Type["SAMPLER"] = 32] = "SAMPLER";
              Type[Type["TEXTURE1D"] = 33] = "TEXTURE1D";
              Type[Type["TEXTURE1D_ARRAY"] = 34] = "TEXTURE1D_ARRAY";
              Type[Type["TEXTURE2D"] = 35] = "TEXTURE2D";
              Type[Type["TEXTURE2D_ARRAY"] = 36] = "TEXTURE2D_ARRAY";
              Type[Type["TEXTURE3D"] = 37] = "TEXTURE3D";
              Type[Type["TEXTURE_CUBE"] = 38] = "TEXTURE_CUBE";
              Type[Type["IMAGE1D"] = 39] = "IMAGE1D";
              Type[Type["IMAGE1D_ARRAY"] = 40] = "IMAGE1D_ARRAY";
              Type[Type["IMAGE2D"] = 41] = "IMAGE2D";
              Type[Type["IMAGE2D_ARRAY"] = 42] = "IMAGE2D_ARRAY";
              Type[Type["IMAGE3D"] = 43] = "IMAGE3D";
              Type[Type["IMAGE_CUBE"] = 44] = "IMAGE_CUBE";
              Type[Type["SUBPASS_INPUT"] = 45] = "SUBPASS_INPUT";
              Type[Type["COUNT"] = 46] = "COUNT";
            })(Type || (exports("q", Type = {})));
            let BufferUsageBit; exports("L", BufferUsageBit);
            (function (BufferUsageBit) {
              BufferUsageBit[BufferUsageBit["NONE"] = 0] = "NONE";
              BufferUsageBit[BufferUsageBit["TRANSFER_SRC"] = 1] = "TRANSFER_SRC";
              BufferUsageBit[BufferUsageBit["TRANSFER_DST"] = 2] = "TRANSFER_DST";
              BufferUsageBit[BufferUsageBit["INDEX"] = 4] = "INDEX";
              BufferUsageBit[BufferUsageBit["VERTEX"] = 8] = "VERTEX";
              BufferUsageBit[BufferUsageBit["UNIFORM"] = 16] = "UNIFORM";
              BufferUsageBit[BufferUsageBit["STORAGE"] = 32] = "STORAGE";
              BufferUsageBit[BufferUsageBit["INDIRECT"] = 64] = "INDIRECT";
            })(BufferUsageBit || (exports("L", BufferUsageBit = {})));
            let BufferFlagBit; exports("a0", BufferFlagBit);
            (function (BufferFlagBit) {
              BufferFlagBit[BufferFlagBit["NONE"] = 0] = "NONE";
              BufferFlagBit[BufferFlagBit["ENABLE_STAGING_WRITE"] = 1] = "ENABLE_STAGING_WRITE";
            })(BufferFlagBit || (exports("a0", BufferFlagBit = {})));
            let MemoryAccessBit; exports("M", MemoryAccessBit);
            (function (MemoryAccessBit) {
              MemoryAccessBit[MemoryAccessBit["NONE"] = 0] = "NONE";
              MemoryAccessBit[MemoryAccessBit["READ_ONLY"] = 1] = "READ_ONLY";
              MemoryAccessBit[MemoryAccessBit["WRITE_ONLY"] = 2] = "WRITE_ONLY";
              MemoryAccessBit[MemoryAccessBit["READ_WRITE"] = 3] = "READ_WRITE";
            })(MemoryAccessBit || (exports("M", MemoryAccessBit = {})));
            let MemoryUsageBit; exports("N", MemoryUsageBit);
            (function (MemoryUsageBit) {
              MemoryUsageBit[MemoryUsageBit["NONE"] = 0] = "NONE";
              MemoryUsageBit[MemoryUsageBit["DEVICE"] = 1] = "DEVICE";
              MemoryUsageBit[MemoryUsageBit["HOST"] = 2] = "HOST";
            })(MemoryUsageBit || (exports("N", MemoryUsageBit = {})));
            let TextureType; exports("b", TextureType);
            (function (TextureType) {
              TextureType[TextureType["TEX1D"] = 0] = "TEX1D";
              TextureType[TextureType["TEX2D"] = 1] = "TEX2D";
              TextureType[TextureType["TEX3D"] = 2] = "TEX3D";
              TextureType[TextureType["CUBE"] = 3] = "CUBE";
              TextureType[TextureType["TEX1D_ARRAY"] = 4] = "TEX1D_ARRAY";
              TextureType[TextureType["TEX2D_ARRAY"] = 5] = "TEX2D_ARRAY";
            })(TextureType || (exports("b", TextureType = {})));
            let ViewDimension; exports("V", ViewDimension);
            (function (ViewDimension) {
              ViewDimension[ViewDimension["UNKNOWN"] = 0] = "UNKNOWN";
              ViewDimension[ViewDimension["BUFFER"] = 1] = "BUFFER";
              ViewDimension[ViewDimension["TEX1D"] = 2] = "TEX1D";
              ViewDimension[ViewDimension["TEX1D_ARRAY"] = 3] = "TEX1D_ARRAY";
              ViewDimension[ViewDimension["TEX2D"] = 4] = "TEX2D";
              ViewDimension[ViewDimension["TEX2D_ARRAY"] = 5] = "TEX2D_ARRAY";
              ViewDimension[ViewDimension["TEX2DMS"] = 6] = "TEX2DMS";
              ViewDimension[ViewDimension["TEX2DMS_ARRAY"] = 7] = "TEX2DMS_ARRAY";
              ViewDimension[ViewDimension["TEX3D"] = 8] = "TEX3D";
              ViewDimension[ViewDimension["TEXCUBE"] = 9] = "TEXCUBE";
              ViewDimension[ViewDimension["TEXCUBE_ARRAY"] = 10] = "TEXCUBE_ARRAY";
              ViewDimension[ViewDimension["RAYTRACING_ACCELERATION_STRUCTURE"] = 11] = "RAYTRACING_ACCELERATION_STRUCTURE";
            })(ViewDimension || (exports("V", ViewDimension = {})));
            let TextureUsageBit; exports("c", TextureUsageBit);
            (function (TextureUsageBit) {
              TextureUsageBit[TextureUsageBit["NONE"] = 0] = "NONE";
              TextureUsageBit[TextureUsageBit["TRANSFER_SRC"] = 1] = "TRANSFER_SRC";
              TextureUsageBit[TextureUsageBit["TRANSFER_DST"] = 2] = "TRANSFER_DST";
              TextureUsageBit[TextureUsageBit["SAMPLED"] = 4] = "SAMPLED";
              TextureUsageBit[TextureUsageBit["STORAGE"] = 8] = "STORAGE";
              TextureUsageBit[TextureUsageBit["COLOR_ATTACHMENT"] = 16] = "COLOR_ATTACHMENT";
              TextureUsageBit[TextureUsageBit["DEPTH_STENCIL_ATTACHMENT"] = 32] = "DEPTH_STENCIL_ATTACHMENT";
              TextureUsageBit[TextureUsageBit["INPUT_ATTACHMENT"] = 64] = "INPUT_ATTACHMENT";
              TextureUsageBit[TextureUsageBit["SHADING_RATE"] = 128] = "SHADING_RATE";
            })(TextureUsageBit || (exports("c", TextureUsageBit = {})));
            let TextureFlagBit; exports("u", TextureFlagBit);
            (function (TextureFlagBit) {
              TextureFlagBit[TextureFlagBit["NONE"] = 0] = "NONE";
              TextureFlagBit[TextureFlagBit["GEN_MIPMAP"] = 1] = "GEN_MIPMAP";
              TextureFlagBit[TextureFlagBit["GENERAL_LAYOUT"] = 2] = "GENERAL_LAYOUT";
              TextureFlagBit[TextureFlagBit["EXTERNAL_OES"] = 4] = "EXTERNAL_OES";
              TextureFlagBit[TextureFlagBit["EXTERNAL_NORMAL"] = 8] = "EXTERNAL_NORMAL";
              TextureFlagBit[TextureFlagBit["LAZILY_ALLOCATED"] = 16] = "LAZILY_ALLOCATED";
              TextureFlagBit[TextureFlagBit["MUTABLE_VIEW_FORMAT"] = 64] = "MUTABLE_VIEW_FORMAT";
              TextureFlagBit[TextureFlagBit["MUTABLE_STORAGE"] = 128] = "MUTABLE_STORAGE";
            })(TextureFlagBit || (exports("u", TextureFlagBit = {})));
            let FormatFeatureBit; exports("t", FormatFeatureBit);
            (function (FormatFeatureBit) {
              FormatFeatureBit[FormatFeatureBit["NONE"] = 0] = "NONE";
              FormatFeatureBit[FormatFeatureBit["RENDER_TARGET"] = 1] = "RENDER_TARGET";
              FormatFeatureBit[FormatFeatureBit["SAMPLED_TEXTURE"] = 2] = "SAMPLED_TEXTURE";
              FormatFeatureBit[FormatFeatureBit["LINEAR_FILTER"] = 4] = "LINEAR_FILTER";
              FormatFeatureBit[FormatFeatureBit["STORAGE_TEXTURE"] = 8] = "STORAGE_TEXTURE";
              FormatFeatureBit[FormatFeatureBit["VERTEX_ATTRIBUTE"] = 16] = "VERTEX_ATTRIBUTE";
              FormatFeatureBit[FormatFeatureBit["SHADING_RATE"] = 32] = "SHADING_RATE";
            })(FormatFeatureBit || (exports("t", FormatFeatureBit = {})));
            let SampleCount; exports("v", SampleCount);
            (function (SampleCount) {
              SampleCount[SampleCount["X1"] = 1] = "X1";
              SampleCount[SampleCount["X2"] = 2] = "X2";
              SampleCount[SampleCount["X4"] = 4] = "X4";
              SampleCount[SampleCount["X8"] = 8] = "X8";
              SampleCount[SampleCount["X16"] = 16] = "X16";
              SampleCount[SampleCount["X32"] = 32] = "X32";
              SampleCount[SampleCount["X64"] = 64] = "X64";
            })(SampleCount || (exports("v", SampleCount = {})));
            let VsyncMode; exports("b3", VsyncMode);
            (function (VsyncMode) {
              VsyncMode[VsyncMode["OFF"] = 0] = "OFF";
              VsyncMode[VsyncMode["ON"] = 1] = "ON";
              VsyncMode[VsyncMode["RELAXED"] = 2] = "RELAXED";
              VsyncMode[VsyncMode["MAILBOX"] = 3] = "MAILBOX";
              VsyncMode[VsyncMode["HALF"] = 4] = "HALF";
            })(VsyncMode || (exports("b3", VsyncMode = {})));
            let Filter; exports("k", Filter);
            (function (Filter) {
              Filter[Filter["NONE"] = 0] = "NONE";
              Filter[Filter["POINT"] = 1] = "POINT";
              Filter[Filter["LINEAR"] = 2] = "LINEAR";
              Filter[Filter["ANISOTROPIC"] = 3] = "ANISOTROPIC";
            })(Filter || (exports("k", Filter = {})));
            let Address; exports("A", Address);
            (function (Address) {
              Address[Address["WRAP"] = 0] = "WRAP";
              Address[Address["MIRROR"] = 1] = "MIRROR";
              Address[Address["CLAMP"] = 2] = "CLAMP";
              Address[Address["BORDER"] = 3] = "BORDER";
            })(Address || (exports("A", Address = {})));
            let ComparisonFunc; exports("d", ComparisonFunc);
            (function (ComparisonFunc) {
              ComparisonFunc[ComparisonFunc["NEVER"] = 0] = "NEVER";
              ComparisonFunc[ComparisonFunc["LESS"] = 1] = "LESS";
              ComparisonFunc[ComparisonFunc["EQUAL"] = 2] = "EQUAL";
              ComparisonFunc[ComparisonFunc["LESS_EQUAL"] = 3] = "LESS_EQUAL";
              ComparisonFunc[ComparisonFunc["GREATER"] = 4] = "GREATER";
              ComparisonFunc[ComparisonFunc["NOT_EQUAL"] = 5] = "NOT_EQUAL";
              ComparisonFunc[ComparisonFunc["GREATER_EQUAL"] = 6] = "GREATER_EQUAL";
              ComparisonFunc[ComparisonFunc["ALWAYS"] = 7] = "ALWAYS";
            })(ComparisonFunc || (exports("d", ComparisonFunc = {})));
            let StencilOp; exports("e", StencilOp);
            (function (StencilOp) {
              StencilOp[StencilOp["ZERO"] = 0] = "ZERO";
              StencilOp[StencilOp["KEEP"] = 1] = "KEEP";
              StencilOp[StencilOp["REPLACE"] = 2] = "REPLACE";
              StencilOp[StencilOp["INCR"] = 3] = "INCR";
              StencilOp[StencilOp["DECR"] = 4] = "DECR";
              StencilOp[StencilOp["INVERT"] = 5] = "INVERT";
              StencilOp[StencilOp["INCR_WRAP"] = 6] = "INCR_WRAP";
              StencilOp[StencilOp["DECR_WRAP"] = 7] = "DECR_WRAP";
            })(StencilOp || (exports("e", StencilOp = {})));
            let BlendFactor; exports("f", BlendFactor);
            (function (BlendFactor) {
              BlendFactor[BlendFactor["ZERO"] = 0] = "ZERO";
              BlendFactor[BlendFactor["ONE"] = 1] = "ONE";
              BlendFactor[BlendFactor["SRC_ALPHA"] = 2] = "SRC_ALPHA";
              BlendFactor[BlendFactor["DST_ALPHA"] = 3] = "DST_ALPHA";
              BlendFactor[BlendFactor["ONE_MINUS_SRC_ALPHA"] = 4] = "ONE_MINUS_SRC_ALPHA";
              BlendFactor[BlendFactor["ONE_MINUS_DST_ALPHA"] = 5] = "ONE_MINUS_DST_ALPHA";
              BlendFactor[BlendFactor["SRC_COLOR"] = 6] = "SRC_COLOR";
              BlendFactor[BlendFactor["DST_COLOR"] = 7] = "DST_COLOR";
              BlendFactor[BlendFactor["ONE_MINUS_SRC_COLOR"] = 8] = "ONE_MINUS_SRC_COLOR";
              BlendFactor[BlendFactor["ONE_MINUS_DST_COLOR"] = 9] = "ONE_MINUS_DST_COLOR";
              BlendFactor[BlendFactor["SRC_ALPHA_SATURATE"] = 10] = "SRC_ALPHA_SATURATE";
              BlendFactor[BlendFactor["CONSTANT_COLOR"] = 11] = "CONSTANT_COLOR";
              BlendFactor[BlendFactor["ONE_MINUS_CONSTANT_COLOR"] = 12] = "ONE_MINUS_CONSTANT_COLOR";
              BlendFactor[BlendFactor["CONSTANT_ALPHA"] = 13] = "CONSTANT_ALPHA";
              BlendFactor[BlendFactor["ONE_MINUS_CONSTANT_ALPHA"] = 14] = "ONE_MINUS_CONSTANT_ALPHA";
            })(BlendFactor || (exports("f", BlendFactor = {})));
            let BlendOp; exports("h", BlendOp);
            (function (BlendOp) {
              BlendOp[BlendOp["ADD"] = 0] = "ADD";
              BlendOp[BlendOp["SUB"] = 1] = "SUB";
              BlendOp[BlendOp["REV_SUB"] = 2] = "REV_SUB";
              BlendOp[BlendOp["MIN"] = 3] = "MIN";
              BlendOp[BlendOp["MAX"] = 4] = "MAX";
            })(BlendOp || (exports("h", BlendOp = {})));
            let ColorMask; exports("i", ColorMask);
            (function (ColorMask) {
              ColorMask[ColorMask["NONE"] = 0] = "NONE";
              ColorMask[ColorMask["R"] = 1] = "R";
              ColorMask[ColorMask["G"] = 2] = "G";
              ColorMask[ColorMask["B"] = 4] = "B";
              ColorMask[ColorMask["A"] = 8] = "A";
              ColorMask[ColorMask["ALL"] = 15] = "ALL";
            })(ColorMask || (exports("i", ColorMask = {})));
            let ShaderStageFlagBit; exports("o", ShaderStageFlagBit);
            (function (ShaderStageFlagBit) {
              ShaderStageFlagBit[ShaderStageFlagBit["NONE"] = 0] = "NONE";
              ShaderStageFlagBit[ShaderStageFlagBit["VERTEX"] = 1] = "VERTEX";
              ShaderStageFlagBit[ShaderStageFlagBit["CONTROL"] = 2] = "CONTROL";
              ShaderStageFlagBit[ShaderStageFlagBit["EVALUATION"] = 4] = "EVALUATION";
              ShaderStageFlagBit[ShaderStageFlagBit["GEOMETRY"] = 8] = "GEOMETRY";
              ShaderStageFlagBit[ShaderStageFlagBit["FRAGMENT"] = 16] = "FRAGMENT";
              ShaderStageFlagBit[ShaderStageFlagBit["COMPUTE"] = 32] = "COMPUTE";
              ShaderStageFlagBit[ShaderStageFlagBit["ALL"] = 63] = "ALL";
            })(ShaderStageFlagBit || (exports("o", ShaderStageFlagBit = {})));
            let LoadOp; exports("av", LoadOp);
            (function (LoadOp) {
              LoadOp[LoadOp["LOAD"] = 0] = "LOAD";
              LoadOp[LoadOp["CLEAR"] = 1] = "CLEAR";
              LoadOp[LoadOp["DISCARD"] = 2] = "DISCARD";
            })(LoadOp || (exports("av", LoadOp = {})));
            let StoreOp; exports("aP", StoreOp);
            (function (StoreOp) {
              StoreOp[StoreOp["STORE"] = 0] = "STORE";
              StoreOp[StoreOp["DISCARD"] = 1] = "DISCARD";
            })(StoreOp || (exports("aP", StoreOp = {})));
            let AccessFlagBit; exports("Z", AccessFlagBit);
            (function (AccessFlagBit) {
              AccessFlagBit[AccessFlagBit["NONE"] = 0] = "NONE";
              AccessFlagBit[AccessFlagBit["INDIRECT_BUFFER"] = 1] = "INDIRECT_BUFFER";
              AccessFlagBit[AccessFlagBit["INDEX_BUFFER"] = 2] = "INDEX_BUFFER";
              AccessFlagBit[AccessFlagBit["VERTEX_BUFFER"] = 4] = "VERTEX_BUFFER";
              AccessFlagBit[AccessFlagBit["VERTEX_SHADER_READ_UNIFORM_BUFFER"] = 8] = "VERTEX_SHADER_READ_UNIFORM_BUFFER";
              AccessFlagBit[AccessFlagBit["VERTEX_SHADER_READ_TEXTURE"] = 16] = "VERTEX_SHADER_READ_TEXTURE";
              AccessFlagBit[AccessFlagBit["VERTEX_SHADER_READ_OTHER"] = 32] = "VERTEX_SHADER_READ_OTHER";
              AccessFlagBit[AccessFlagBit["FRAGMENT_SHADER_READ_UNIFORM_BUFFER"] = 64] = "FRAGMENT_SHADER_READ_UNIFORM_BUFFER";
              AccessFlagBit[AccessFlagBit["FRAGMENT_SHADER_READ_TEXTURE"] = 128] = "FRAGMENT_SHADER_READ_TEXTURE";
              AccessFlagBit[AccessFlagBit["FRAGMENT_SHADER_READ_COLOR_INPUT_ATTACHMENT"] = 256] = "FRAGMENT_SHADER_READ_COLOR_INPUT_ATTACHMENT";
              AccessFlagBit[AccessFlagBit["FRAGMENT_SHADER_READ_DEPTH_STENCIL_INPUT_ATTACHMENT"] = 512] = "FRAGMENT_SHADER_READ_DEPTH_STENCIL_INPUT_ATTACHMENT";
              AccessFlagBit[AccessFlagBit["FRAGMENT_SHADER_READ_OTHER"] = 1024] = "FRAGMENT_SHADER_READ_OTHER";
              AccessFlagBit[AccessFlagBit["COLOR_ATTACHMENT_READ"] = 2048] = "COLOR_ATTACHMENT_READ";
              AccessFlagBit[AccessFlagBit["DEPTH_STENCIL_ATTACHMENT_READ"] = 4096] = "DEPTH_STENCIL_ATTACHMENT_READ";
              AccessFlagBit[AccessFlagBit["COMPUTE_SHADER_READ_UNIFORM_BUFFER"] = 8192] = "COMPUTE_SHADER_READ_UNIFORM_BUFFER";
              AccessFlagBit[AccessFlagBit["COMPUTE_SHADER_READ_TEXTURE"] = 16384] = "COMPUTE_SHADER_READ_TEXTURE";
              AccessFlagBit[AccessFlagBit["COMPUTE_SHADER_READ_OTHER"] = 32768] = "COMPUTE_SHADER_READ_OTHER";
              AccessFlagBit[AccessFlagBit["TRANSFER_READ"] = 65536] = "TRANSFER_READ";
              AccessFlagBit[AccessFlagBit["HOST_READ"] = 131072] = "HOST_READ";
              AccessFlagBit[AccessFlagBit["PRESENT"] = 262144] = "PRESENT";
              AccessFlagBit[AccessFlagBit["VERTEX_SHADER_WRITE"] = 524288] = "VERTEX_SHADER_WRITE";
              AccessFlagBit[AccessFlagBit["FRAGMENT_SHADER_WRITE"] = 1048576] = "FRAGMENT_SHADER_WRITE";
              AccessFlagBit[AccessFlagBit["COLOR_ATTACHMENT_WRITE"] = 2097152] = "COLOR_ATTACHMENT_WRITE";
              AccessFlagBit[AccessFlagBit["DEPTH_STENCIL_ATTACHMENT_WRITE"] = 4194304] = "DEPTH_STENCIL_ATTACHMENT_WRITE";
              AccessFlagBit[AccessFlagBit["COMPUTE_SHADER_WRITE"] = 8388608] = "COMPUTE_SHADER_WRITE";
              AccessFlagBit[AccessFlagBit["TRANSFER_WRITE"] = 16777216] = "TRANSFER_WRITE";
              AccessFlagBit[AccessFlagBit["HOST_PREINITIALIZED"] = 33554432] = "HOST_PREINITIALIZED";
              AccessFlagBit[AccessFlagBit["HOST_WRITE"] = 67108864] = "HOST_WRITE";
              AccessFlagBit[AccessFlagBit["SHADING_RATE"] = 134217728] = "SHADING_RATE";
            })(AccessFlagBit || (exports("Z", AccessFlagBit = {})));
            let ResolveMode; exports("R", ResolveMode);
            (function (ResolveMode) {
              ResolveMode[ResolveMode["NONE"] = 0] = "NONE";
              ResolveMode[ResolveMode["SAMPLE_ZERO"] = 1] = "SAMPLE_ZERO";
              ResolveMode[ResolveMode["AVERAGE"] = 2] = "AVERAGE";
              ResolveMode[ResolveMode["MIN"] = 3] = "MIN";
              ResolveMode[ResolveMode["MAX"] = 4] = "MAX";
            })(ResolveMode || (exports("R", ResolveMode = {})));
            let PipelineBindPoint; exports("aB", PipelineBindPoint);
            (function (PipelineBindPoint) {
              PipelineBindPoint[PipelineBindPoint["GRAPHICS"] = 0] = "GRAPHICS";
              PipelineBindPoint[PipelineBindPoint["COMPUTE"] = 1] = "COMPUTE";
              PipelineBindPoint[PipelineBindPoint["RAY_TRACING"] = 2] = "RAY_TRACING";
            })(PipelineBindPoint || (exports("aB", PipelineBindPoint = {})));
            let PrimitiveMode; exports("y", PrimitiveMode);
            (function (PrimitiveMode) {
              PrimitiveMode[PrimitiveMode["POINT_LIST"] = 0] = "POINT_LIST";
              PrimitiveMode[PrimitiveMode["LINE_LIST"] = 1] = "LINE_LIST";
              PrimitiveMode[PrimitiveMode["LINE_STRIP"] = 2] = "LINE_STRIP";
              PrimitiveMode[PrimitiveMode["LINE_LOOP"] = 3] = "LINE_LOOP";
              PrimitiveMode[PrimitiveMode["LINE_LIST_ADJACENCY"] = 4] = "LINE_LIST_ADJACENCY";
              PrimitiveMode[PrimitiveMode["LINE_STRIP_ADJACENCY"] = 5] = "LINE_STRIP_ADJACENCY";
              PrimitiveMode[PrimitiveMode["ISO_LINE_LIST"] = 6] = "ISO_LINE_LIST";
              PrimitiveMode[PrimitiveMode["TRIANGLE_LIST"] = 7] = "TRIANGLE_LIST";
              PrimitiveMode[PrimitiveMode["TRIANGLE_STRIP"] = 8] = "TRIANGLE_STRIP";
              PrimitiveMode[PrimitiveMode["TRIANGLE_FAN"] = 9] = "TRIANGLE_FAN";
              PrimitiveMode[PrimitiveMode["TRIANGLE_LIST_ADJACENCY"] = 10] = "TRIANGLE_LIST_ADJACENCY";
              PrimitiveMode[PrimitiveMode["TRIANGLE_STRIP_ADJACENCY"] = 11] = "TRIANGLE_STRIP_ADJACENCY";
              PrimitiveMode[PrimitiveMode["TRIANGLE_PATCH_ADJACENCY"] = 12] = "TRIANGLE_PATCH_ADJACENCY";
              PrimitiveMode[PrimitiveMode["QUAD_PATCH_LIST"] = 13] = "QUAD_PATCH_LIST";
            })(PrimitiveMode || (exports("y", PrimitiveMode = {})));
            let PolygonMode; exports("P", PolygonMode);
            (function (PolygonMode) {
              PolygonMode[PolygonMode["FILL"] = 0] = "FILL";
              PolygonMode[PolygonMode["POINT"] = 1] = "POINT";
              PolygonMode[PolygonMode["LINE"] = 2] = "LINE";
            })(PolygonMode || (exports("P", PolygonMode = {})));
            let ShadeModel; exports("S", ShadeModel);
            (function (ShadeModel) {
              ShadeModel[ShadeModel["GOURAND"] = 0] = "GOURAND";
              ShadeModel[ShadeModel["FLAT"] = 1] = "FLAT";
            })(ShadeModel || (exports("S", ShadeModel = {})));
            let CullMode; exports("C", CullMode);
            (function (CullMode) {
              CullMode[CullMode["NONE"] = 0] = "NONE";
              CullMode[CullMode["FRONT"] = 1] = "FRONT";
              CullMode[CullMode["BACK"] = 2] = "BACK";
            })(CullMode || (exports("C", CullMode = {})));
            let DynamicStateFlagBit; exports("ag", DynamicStateFlagBit);
            (function (DynamicStateFlagBit) {
              DynamicStateFlagBit[DynamicStateFlagBit["NONE"] = 0] = "NONE";
              DynamicStateFlagBit[DynamicStateFlagBit["LINE_WIDTH"] = 1] = "LINE_WIDTH";
              DynamicStateFlagBit[DynamicStateFlagBit["DEPTH_BIAS"] = 2] = "DEPTH_BIAS";
              DynamicStateFlagBit[DynamicStateFlagBit["BLEND_CONSTANTS"] = 4] = "BLEND_CONSTANTS";
              DynamicStateFlagBit[DynamicStateFlagBit["DEPTH_BOUNDS"] = 8] = "DEPTH_BOUNDS";
              DynamicStateFlagBit[DynamicStateFlagBit["STENCIL_WRITE_MASK"] = 16] = "STENCIL_WRITE_MASK";
              DynamicStateFlagBit[DynamicStateFlagBit["STENCIL_COMPARE_MASK"] = 32] = "STENCIL_COMPARE_MASK";
            })(DynamicStateFlagBit || (exports("ag", DynamicStateFlagBit = {})));
            let StencilFace; exports("aO", StencilFace);
            (function (StencilFace) {
              StencilFace[StencilFace["FRONT"] = 1] = "FRONT";
              StencilFace[StencilFace["BACK"] = 2] = "BACK";
              StencilFace[StencilFace["ALL"] = 3] = "ALL";
            })(StencilFace || (exports("aO", StencilFace = {})));
            let DescriptorType; exports("n", DescriptorType);
            (function (DescriptorType) {
              DescriptorType[DescriptorType["UNKNOWN"] = 0] = "UNKNOWN";
              DescriptorType[DescriptorType["UNIFORM_BUFFER"] = 1] = "UNIFORM_BUFFER";
              DescriptorType[DescriptorType["DYNAMIC_UNIFORM_BUFFER"] = 2] = "DYNAMIC_UNIFORM_BUFFER";
              DescriptorType[DescriptorType["STORAGE_BUFFER"] = 4] = "STORAGE_BUFFER";
              DescriptorType[DescriptorType["DYNAMIC_STORAGE_BUFFER"] = 8] = "DYNAMIC_STORAGE_BUFFER";
              DescriptorType[DescriptorType["SAMPLER_TEXTURE"] = 16] = "SAMPLER_TEXTURE";
              DescriptorType[DescriptorType["SAMPLER"] = 32] = "SAMPLER";
              DescriptorType[DescriptorType["TEXTURE"] = 64] = "TEXTURE";
              DescriptorType[DescriptorType["STORAGE_IMAGE"] = 128] = "STORAGE_IMAGE";
              DescriptorType[DescriptorType["INPUT_ATTACHMENT"] = 256] = "INPUT_ATTACHMENT";
            })(DescriptorType || (exports("n", DescriptorType = {})));
            let QueueType; exports("aG", QueueType);
            (function (QueueType) {
              QueueType[QueueType["GRAPHICS"] = 0] = "GRAPHICS";
              QueueType[QueueType["COMPUTE"] = 1] = "COMPUTE";
              QueueType[QueueType["TRANSFER"] = 2] = "TRANSFER";
            })(QueueType || (exports("aG", QueueType = {})));
            let QueryType; exports("aE", QueryType);
            (function (QueryType) {
              QueryType[QueryType["OCCLUSION"] = 0] = "OCCLUSION";
              QueryType[QueryType["PIPELINE_STATISTICS"] = 1] = "PIPELINE_STATISTICS";
              QueryType[QueryType["TIMESTAMP"] = 2] = "TIMESTAMP";
            })(QueryType || (exports("aE", QueryType = {})));
            let CommandBufferType; exports("a4", CommandBufferType);
            (function (CommandBufferType) {
              CommandBufferType[CommandBufferType["PRIMARY"] = 0] = "PRIMARY";
              CommandBufferType[CommandBufferType["SECONDARY"] = 1] = "SECONDARY";
            })(CommandBufferType || (exports("a4", CommandBufferType = {})));
            let ClearFlagBit; exports("m", ClearFlagBit);
            (function (ClearFlagBit) {
              ClearFlagBit[ClearFlagBit["NONE"] = 0] = "NONE";
              ClearFlagBit[ClearFlagBit["COLOR"] = 1] = "COLOR";
              ClearFlagBit[ClearFlagBit["DEPTH"] = 2] = "DEPTH";
              ClearFlagBit[ClearFlagBit["STENCIL"] = 4] = "STENCIL";
              ClearFlagBit[ClearFlagBit["DEPTH_STENCIL"] = 6] = "DEPTH_STENCIL";
              ClearFlagBit[ClearFlagBit["ALL"] = 7] = "ALL";
            })(ClearFlagBit || (exports("m", ClearFlagBit = {})));
            let BarrierType; exports("_", BarrierType);
            (function (BarrierType) {
              BarrierType[BarrierType["FULL"] = 0] = "FULL";
              BarrierType[BarrierType["SPLIT_BEGIN"] = 1] = "SPLIT_BEGIN";
              BarrierType[BarrierType["SPLIT_END"] = 2] = "SPLIT_END";
            })(BarrierType || (exports("_", BarrierType = {})));
            let PassType; exports("aA", PassType);
            (function (PassType) {
              PassType[PassType["RASTER"] = 0] = "RASTER";
              PassType[PassType["COMPUTE"] = 1] = "COMPUTE";
              PassType[PassType["COPY"] = 2] = "COPY";
              PassType[PassType["MOVE"] = 3] = "MOVE";
              PassType[PassType["RAYTRACE"] = 4] = "RAYTRACE";
              PassType[PassType["PRESENT"] = 5] = "PRESENT";
            })(PassType || (exports("aA", PassType = {})));
            class Size {
              constructor(x = 0, y = 0, z = 0) {
                this.x = x;
                this.y = y;
                this.z = z;
              }
              copy(info) {
                this.x = info.x;
                this.y = info.y;
                this.z = info.z;
                return this;
              }
            } exports("aM", Size);
            class DeviceCaps {
              constructor(maxVertexAttributes = 0, maxVertexUniformVectors = 0, maxFragmentUniformVectors = 0, maxTextureUnits = 0, maxImageUnits = 0, maxVertexTextureUnits = 0, maxColorRenderTargets = 0, maxShaderStorageBufferBindings = 0, maxShaderStorageBlockSize = 0, maxUniformBufferBindings = 0, maxUniformBlockSize = 0, maxTextureSize = 0, maxCubeMapTextureSize = 0, maxArrayTextureLayers = 0, max3DTextureSize = 0, uboOffsetAlignment = 1, maxComputeSharedMemorySize = 0, maxComputeWorkGroupInvocations = 0, maxComputeWorkGroupSize = new Size(), maxComputeWorkGroupCount = new Size(), supportQuery = false, supportVariableRateShading = false, supportSubPassShading = false, clipSpaceMinZ = -1, screenSpaceSignY = 1, clipSpaceSignY = 1) {
                this.maxVertexAttributes = maxVertexAttributes;
                this.maxVertexUniformVectors = maxVertexUniformVectors;
                this.maxFragmentUniformVectors = maxFragmentUniformVectors;
                this.maxTextureUnits = maxTextureUnits;
                this.maxImageUnits = maxImageUnits;
                this.maxVertexTextureUnits = maxVertexTextureUnits;
                this.maxColorRenderTargets = maxColorRenderTargets;
                this.maxShaderStorageBufferBindings = maxShaderStorageBufferBindings;
                this.maxShaderStorageBlockSize = maxShaderStorageBlockSize;
                this.maxUniformBufferBindings = maxUniformBufferBindings;
                this.maxUniformBlockSize = maxUniformBlockSize;
                this.maxTextureSize = maxTextureSize;
                this.maxCubeMapTextureSize = maxCubeMapTextureSize;
                this.maxArrayTextureLayers = maxArrayTextureLayers;
                this.max3DTextureSize = max3DTextureSize;
                this.uboOffsetAlignment = uboOffsetAlignment;
                this.maxComputeSharedMemorySize = maxComputeSharedMemorySize;
                this.maxComputeWorkGroupInvocations = maxComputeWorkGroupInvocations;
                this.maxComputeWorkGroupSize = maxComputeWorkGroupSize;
                this.maxComputeWorkGroupCount = maxComputeWorkGroupCount;
                this.supportQuery = supportQuery;
                this.supportVariableRateShading = supportVariableRateShading;
                this.supportSubPassShading = supportSubPassShading;
                this.clipSpaceMinZ = clipSpaceMinZ;
                this.screenSpaceSignY = screenSpaceSignY;
                this.clipSpaceSignY = clipSpaceSignY;
              }
              copy(info) {
                this.maxVertexAttributes = info.maxVertexAttributes;
                this.maxVertexUniformVectors = info.maxVertexUniformVectors;
                this.maxFragmentUniformVectors = info.maxFragmentUniformVectors;
                this.maxTextureUnits = info.maxTextureUnits;
                this.maxImageUnits = info.maxImageUnits;
                this.maxVertexTextureUnits = info.maxVertexTextureUnits;
                this.maxColorRenderTargets = info.maxColorRenderTargets;
                this.maxShaderStorageBufferBindings = info.maxShaderStorageBufferBindings;
                this.maxShaderStorageBlockSize = info.maxShaderStorageBlockSize;
                this.maxUniformBufferBindings = info.maxUniformBufferBindings;
                this.maxUniformBlockSize = info.maxUniformBlockSize;
                this.maxTextureSize = info.maxTextureSize;
                this.maxCubeMapTextureSize = info.maxCubeMapTextureSize;
                this.maxArrayTextureLayers = info.maxArrayTextureLayers;
                this.max3DTextureSize = info.max3DTextureSize;
                this.uboOffsetAlignment = info.uboOffsetAlignment;
                this.maxComputeSharedMemorySize = info.maxComputeSharedMemorySize;
                this.maxComputeWorkGroupInvocations = info.maxComputeWorkGroupInvocations;
                this.maxComputeWorkGroupSize.copy(info.maxComputeWorkGroupSize);
                this.maxComputeWorkGroupCount.copy(info.maxComputeWorkGroupCount);
                this.supportQuery = info.supportQuery;
                this.supportVariableRateShading = info.supportVariableRateShading;
                this.supportSubPassShading = info.supportSubPassShading;
                this.clipSpaceMinZ = info.clipSpaceMinZ;
                this.screenSpaceSignY = info.screenSpaceSignY;
                this.clipSpaceSignY = info.clipSpaceSignY;
                return this;
              }
            } exports("ac", DeviceCaps);
            class DeviceOptions {
              constructor(enableBarrierDeduce = true) {
                this.enableBarrierDeduce = enableBarrierDeduce;
              }
              copy(info) {
                this.enableBarrierDeduce = info.enableBarrierDeduce;
                return this;
              }
            } exports("ad", DeviceOptions);
            class Offset {
              constructor(x = 0, y = 0, z = 0) {
                this.x = x;
                this.y = y;
                this.z = z;
              }
              copy(info) {
                this.x = info.x;
                this.y = info.y;
                this.z = info.z;
                return this;
              }
            } exports("az", Offset);
            class Rect {
              constructor(x = 0, y = 0, width = 0, height = 0) {
                this.x = x;
                this.y = y;
                this.width = width;
                this.height = height;
              }
              copy(info) {
                this.x = info.x;
                this.y = info.y;
                this.width = info.width;
                this.height = info.height;
                return this;
              }
            } exports("W", Rect);
            class Extent {
              constructor(width = 0, height = 0, depth = 1) {
                this.width = width;
                this.height = height;
                this.depth = depth;
              }
              copy(info) {
                this.width = info.width;
                this.height = info.height;
                this.depth = info.depth;
                return this;
              }
            } exports("aj", Extent);
            class TextureSubresLayers {
              constructor(mipLevel = 0, baseArrayLayer = 0, layerCount = 1) {
                this.mipLevel = mipLevel;
                this.baseArrayLayer = baseArrayLayer;
                this.layerCount = layerCount;
              }
              copy(info) {
                this.mipLevel = info.mipLevel;
                this.baseArrayLayer = info.baseArrayLayer;
                this.layerCount = info.layerCount;
                return this;
              }
            } exports("aW", TextureSubresLayers);
            class TextureSubresRange {
              constructor(baseMipLevel = 0, levelCount = 1, baseArrayLayer = 0, layerCount = 1) {
                this.baseMipLevel = baseMipLevel;
                this.levelCount = levelCount;
                this.baseArrayLayer = baseArrayLayer;
                this.layerCount = layerCount;
              }
              copy(info) {
                this.baseMipLevel = info.baseMipLevel;
                this.levelCount = info.levelCount;
                this.baseArrayLayer = info.baseArrayLayer;
                this.layerCount = info.layerCount;
                return this;
              }
            } exports("aX", TextureSubresRange);
            class TextureCopy {
              constructor(srcSubres = new TextureSubresLayers(), srcOffset = new Offset(), dstSubres = new TextureSubresLayers(), dstOffset = new Offset(), extent = new Extent()) {
                this.srcSubres = srcSubres;
                this.srcOffset = srcOffset;
                this.dstSubres = dstSubres;
                this.dstOffset = dstOffset;
                this.extent = extent;
              }
              copy(info) {
                this.srcSubres.copy(info.srcSubres);
                this.srcOffset.copy(info.srcOffset);
                this.dstSubres.copy(info.dstSubres);
                this.dstOffset.copy(info.dstOffset);
                this.extent.copy(info.extent);
                return this;
              }
            } exports("aV", TextureCopy);
            class TextureBlit {
              constructor(srcSubres = new TextureSubresLayers(), srcOffset = new Offset(), srcExtent = new Extent(), dstSubres = new TextureSubresLayers(), dstOffset = new Offset(), dstExtent = new Extent()) {
                this.srcSubres = srcSubres;
                this.srcOffset = srcOffset;
                this.srcExtent = srcExtent;
                this.dstSubres = dstSubres;
                this.dstOffset = dstOffset;
                this.dstExtent = dstExtent;
              }
              copy(info) {
                this.srcSubres.copy(info.srcSubres);
                this.srcOffset.copy(info.srcOffset);
                this.srcExtent.copy(info.srcExtent);
                this.dstSubres.copy(info.dstSubres);
                this.dstOffset.copy(info.dstOffset);
                this.dstExtent.copy(info.dstExtent);
                return this;
              }
            } exports("aU", TextureBlit);
            class BufferTextureCopy {
              constructor(buffOffset = 0, buffStride = 0, buffTexHeight = 0, texOffset = new Offset(), texExtent = new Extent(), texSubres = new TextureSubresLayers()) {
                this.buffOffset = buffOffset;
                this.buffStride = buffStride;
                this.buffTexHeight = buffTexHeight;
                this.texOffset = texOffset;
                this.texExtent = texExtent;
                this.texSubres = texSubres;
              }
              copy(info) {
                this.buffOffset = info.buffOffset;
                this.buffStride = info.buffStride;
                this.buffTexHeight = info.buffTexHeight;
                this.texOffset.copy(info.texOffset);
                this.texExtent.copy(info.texExtent);
                this.texSubres.copy(info.texSubres);
                return this;
              }
            } exports("B", BufferTextureCopy);
            class Viewport {
              constructor(left = 0, top = 0, width = 0, height = 0, minDepth = 0, maxDepth = 1) {
                this.left = left;
                this.top = top;
                this.width = width;
                this.height = height;
                this.minDepth = minDepth;
                this.maxDepth = maxDepth;
              }
              copy(info) {
                this.left = info.left;
                this.top = info.top;
                this.width = info.width;
                this.height = info.height;
                this.minDepth = info.minDepth;
                this.maxDepth = info.maxDepth;
                return this;
              }
              reset() {
                this.left = 0;
                this.top = 0;
                this.width = 0;
                this.height = 0;
                this.minDepth = 0;
                this.maxDepth = 1;
              }
            } exports("b2", Viewport);
            class Color {
              constructor(x = 0, y = 0, z = 0, w = 0) {
                this.x = x;
                this.y = y;
                this.z = z;
                this.w = w;
              }
              copy(info) {
                this.x = info.x;
                this.y = info.y;
                this.z = info.z;
                this.w = info.w;
                return this;
              }
              set(x, y, z, w) {
                this.x = x;
                this.y = y;
                this.z = z;
                this.w = w;
                return this;
              }
              reset() {
                this.x = 0;
                this.y = 0;
                this.z = 0;
                this.w = 0;
              }
            } exports("j", Color);
            class MarkerInfo {
              constructor(name = '', color = new Color()) {
                this.name = name;
                this.color = color;
              }
              copy(info) {
                this.name = info.name;
                this.color.copy(info.color);
                return this;
              }
            } exports("aw", MarkerInfo);
            class BindingMappingInfo {
              constructor(maxBlockCounts = [0], maxSamplerTextureCounts = [0], maxSamplerCounts = [0], maxTextureCounts = [0], maxBufferCounts = [0], maxImageCounts = [0], maxSubpassInputCounts = [0], setIndices = [0]) {
                this.maxBlockCounts = maxBlockCounts;
                this.maxSamplerTextureCounts = maxSamplerTextureCounts;
                this.maxSamplerCounts = maxSamplerCounts;
                this.maxTextureCounts = maxTextureCounts;
                this.maxBufferCounts = maxBufferCounts;
                this.maxImageCounts = maxImageCounts;
                this.maxSubpassInputCounts = maxSubpassInputCounts;
                this.setIndices = setIndices;
              }
              copy(info) {
                this.maxBlockCounts = info.maxBlockCounts.slice();
                this.maxSamplerTextureCounts = info.maxSamplerTextureCounts.slice();
                this.maxSamplerCounts = info.maxSamplerCounts.slice();
                this.maxTextureCounts = info.maxTextureCounts.slice();
                this.maxBufferCounts = info.maxBufferCounts.slice();
                this.maxImageCounts = info.maxImageCounts.slice();
                this.maxSubpassInputCounts = info.maxSubpassInputCounts.slice();
                this.setIndices = info.setIndices.slice();
                return this;
              }
            } exports("s", BindingMappingInfo);
            class SwapchainInfo {
              constructor(windowId = 0, windowHandle = null, vsyncMode = VsyncMode.ON, width = 0, height = 0) {
                this.windowId = windowId;
                this.windowHandle = windowHandle;
                this.vsyncMode = vsyncMode;
                this.width = width;
                this.height = height;
              }
              copy(info) {
                this.windowId = info.windowId;
                this.windowHandle = info.windowHandle;
                this.vsyncMode = info.vsyncMode;
                this.width = info.width;
                this.height = info.height;
                return this;
              }
            } exports("z", SwapchainInfo);
            class DeviceInfo {
              constructor(bindingMappingInfo = new BindingMappingInfo()) {
                this.bindingMappingInfo = bindingMappingInfo;
              }
              copy(info) {
                this.bindingMappingInfo.copy(info.bindingMappingInfo);
                return this;
              }
            } exports("E", DeviceInfo);
            class BufferInfo {
              constructor(usage = BufferUsageBit.NONE, memUsage = MemoryUsageBit.NONE, size = 0, stride = 1, flags = BufferFlagBit.NONE) {
                this.usage = usage;
                this.memUsage = memUsage;
                this.size = size;
                this.stride = stride;
                this.flags = flags;
              }
              copy(info) {
                this.usage = info.usage;
                this.memUsage = info.memUsage;
                this.size = info.size;
                this.stride = info.stride;
                this.flags = info.flags;
                return this;
              }
            } exports("K", BufferInfo);
            class BufferViewInfo {
              constructor(buffer = null, offset = 0, range = 0) {
                this.buffer = buffer;
                this.offset = offset;
                this.range = range;
              }
              copy(info) {
                this.buffer = info.buffer;
                this.offset = info.offset;
                this.range = info.range;
                return this;
              }
            } exports("a1", BufferViewInfo);
            class DrawInfo {
              constructor(vertexCount = 0, firstVertex = 0, indexCount = 0, firstIndex = 0, vertexOffset = 0, instanceCount = 0, firstInstance = 0) {
                this.vertexCount = vertexCount;
                this.firstVertex = firstVertex;
                this.indexCount = indexCount;
                this.firstIndex = firstIndex;
                this.vertexOffset = vertexOffset;
                this.instanceCount = instanceCount;
                this.firstInstance = firstInstance;
              }
              copy(info) {
                this.vertexCount = info.vertexCount;
                this.firstVertex = info.firstVertex;
                this.indexCount = info.indexCount;
                this.firstIndex = info.firstIndex;
                this.vertexOffset = info.vertexOffset;
                this.instanceCount = info.instanceCount;
                this.firstInstance = info.firstInstance;
                return this;
              }
            } exports("af", DrawInfo);
            class DispatchInfo {
              constructor(groupCountX = 0, groupCountY = 0, groupCountZ = 0, indirectBuffer = null, indirectOffset = 0) {
                this.groupCountX = groupCountX;
                this.groupCountY = groupCountY;
                this.groupCountZ = groupCountZ;
                this.indirectBuffer = indirectBuffer;
                this.indirectOffset = indirectOffset;
              }
              copy(info) {
                this.groupCountX = info.groupCountX;
                this.groupCountY = info.groupCountY;
                this.groupCountZ = info.groupCountZ;
                this.indirectBuffer = info.indirectBuffer;
                this.indirectOffset = info.indirectOffset;
                return this;
              }
            } exports("ae", DispatchInfo);
            class IndirectBuffer {
              constructor(drawInfos = []) {
                this.drawInfos = drawInfos;
              }
              copy(info) {
                deepCopy(this.drawInfos, info.drawInfos, DrawInfo);
                return this;
              }
            } exports("as", IndirectBuffer);
            class TextureInfo {
              constructor(type = TextureType.TEX2D, usage = TextureUsageBit.NONE, format = Format.UNKNOWN, width = 0, height = 0, flags = TextureFlagBit.NONE, layerCount = 1, levelCount = 1, samples = SampleCount.X1, depth = 1, externalRes = 0) {
                this.type = type;
                this.usage = usage;
                this.format = format;
                this.width = width;
                this.height = height;
                this.flags = flags;
                this.layerCount = layerCount;
                this.levelCount = levelCount;
                this.samples = samples;
                this.depth = depth;
                this.externalRes = externalRes;
              }
              copy(info) {
                this.type = info.type;
                this.usage = info.usage;
                this.format = info.format;
                this.width = info.width;
                this.height = info.height;
                this.flags = info.flags;
                this.layerCount = info.layerCount;
                this.levelCount = info.levelCount;
                this.samples = info.samples;
                this.depth = info.depth;
                this.externalRes = info.externalRes;
                return this;
              }
            } exports("T", TextureInfo);
            class TextureViewInfo {
              constructor(texture = null, type = TextureType.TEX2D, format = Format.UNKNOWN, baseLevel = 0, levelCount = 1, baseLayer = 0, layerCount = 1, basePlane = 0, planeCount = 1) {
                this.texture = texture;
                this.type = type;
                this.format = format;
                this.baseLevel = baseLevel;
                this.levelCount = levelCount;
                this.baseLayer = baseLayer;
                this.layerCount = layerCount;
                this.basePlane = basePlane;
                this.planeCount = planeCount;
              }
              copy(info) {
                this.texture = info.texture;
                this.type = info.type;
                this.format = info.format;
                this.baseLevel = info.baseLevel;
                this.levelCount = info.levelCount;
                this.baseLayer = info.baseLayer;
                this.layerCount = info.layerCount;
                this.basePlane = info.basePlane;
                this.planeCount = info.planeCount;
                return this;
              }
            } exports("aY", TextureViewInfo);
            class SamplerInfo {
              constructor(minFilter = Filter.LINEAR, magFilter = Filter.LINEAR, mipFilter = Filter.NONE, addressU = Address.WRAP, addressV = Address.WRAP, addressW = Address.WRAP, maxAnisotropy = 0, cmpFunc = ComparisonFunc.ALWAYS) {
                this.minFilter = minFilter;
                this.magFilter = magFilter;
                this.mipFilter = mipFilter;
                this.addressU = addressU;
                this.addressV = addressV;
                this.addressW = addressW;
                this.maxAnisotropy = maxAnisotropy;
                this.cmpFunc = cmpFunc;
              }
              copy(info) {
                this.minFilter = info.minFilter;
                this.magFilter = info.magFilter;
                this.mipFilter = info.mipFilter;
                this.addressU = info.addressU;
                this.addressV = info.addressV;
                this.addressW = info.addressW;
                this.maxAnisotropy = info.maxAnisotropy;
                this.cmpFunc = info.cmpFunc;
                return this;
              }
            } exports("Q", SamplerInfo);
            class Uniform {
              constructor(name = '', type = Type.UNKNOWN, count = 0) {
                this.name = name;
                this.type = type;
                this.count = count;
              }
              copy(info) {
                this.name = info.name;
                this.type = info.type;
                this.count = info.count;
                return this;
              }
            } exports("p", Uniform);
            class UniformBlock {
              constructor(set = 0, binding = 0, name = '', members = [], count = 0, flattened = 0) {
                this.set = set;
                this.binding = binding;
                this.name = name;
                this.members = members;
                this.count = count;
                this.flattened = flattened;
              }
              copy(info) {
                this.set = info.set;
                this.binding = info.binding;
                this.name = info.name;
                deepCopy(this.members, info.members, Uniform);
                this.count = info.count;
                this.flattened = info.flattened;
                return this;
              }
            } exports("U", UniformBlock);
            class UniformSamplerTexture {
              constructor(set = 0, binding = 0, name = '', type = Type.UNKNOWN, count = 0, flattened = 0) {
                this.set = set;
                this.binding = binding;
                this.name = name;
                this.type = type;
                this.count = count;
                this.flattened = flattened;
              }
              copy(info) {
                this.set = info.set;
                this.binding = info.binding;
                this.name = info.name;
                this.type = info.type;
                this.count = info.count;
                this.flattened = info.flattened;
                return this;
              }
            } exports("r", UniformSamplerTexture);
            class UniformSampler {
              constructor(set = 0, binding = 0, name = '', count = 0, flattened = 0) {
                this.set = set;
                this.binding = binding;
                this.name = name;
                this.count = count;
                this.flattened = flattened;
              }
              copy(info) {
                this.set = info.set;
                this.binding = info.binding;
                this.name = info.name;
                this.count = info.count;
                this.flattened = info.flattened;
                return this;
              }
            } exports("a_", UniformSampler);
            class UniformTexture {
              constructor(set = 0, binding = 0, name = '', type = Type.UNKNOWN, count = 0, flattened = 0) {
                this.set = set;
                this.binding = binding;
                this.name = name;
                this.type = type;
                this.count = count;
                this.flattened = flattened;
              }
              copy(info) {
                this.set = info.set;
                this.binding = info.binding;
                this.name = info.name;
                this.type = info.type;
                this.count = info.count;
                this.flattened = info.flattened;
                return this;
              }
            } exports("b1", UniformTexture);
            class UniformStorageImage {
              constructor(set = 0, binding = 0, name = '', type = Type.UNKNOWN, count = 0, memoryAccess = MemoryAccessBit.READ_WRITE, flattened = 0) {
                this.set = set;
                this.binding = binding;
                this.name = name;
                this.type = type;
                this.count = count;
                this.memoryAccess = memoryAccess;
                this.flattened = flattened;
              }
              copy(info) {
                this.set = info.set;
                this.binding = info.binding;
                this.name = info.name;
                this.type = info.type;
                this.count = info.count;
                this.memoryAccess = info.memoryAccess;
                this.flattened = info.flattened;
                return this;
              }
            } exports("b0", UniformStorageImage);
            class UniformStorageBuffer {
              constructor(set = 0, binding = 0, name = '', count = 0, memoryAccess = MemoryAccessBit.READ_WRITE, flattened = 0) {
                this.set = set;
                this.binding = binding;
                this.name = name;
                this.count = count;
                this.memoryAccess = memoryAccess;
                this.flattened = flattened;
              }
              copy(info) {
                this.set = info.set;
                this.binding = info.binding;
                this.name = info.name;
                this.count = info.count;
                this.memoryAccess = info.memoryAccess;
                this.flattened = info.flattened;
                return this;
              }
            } exports("a$", UniformStorageBuffer);
            class UniformInputAttachment {
              constructor(set = 0, binding = 0, name = '', count = 0, flattened = 0) {
                this.set = set;
                this.binding = binding;
                this.name = name;
                this.count = count;
                this.flattened = flattened;
              }
              copy(info) {
                this.set = info.set;
                this.binding = info.binding;
                this.name = info.name;
                this.count = info.count;
                this.flattened = info.flattened;
                return this;
              }
            } exports("aZ", UniformInputAttachment);
            class ShaderStage {
              constructor(stage = ShaderStageFlagBit.NONE, source = '') {
                this.stage = stage;
                this.source = source;
              }
              copy(info) {
                this.stage = info.stage;
                this.source = info.source;
                return this;
              }
            } exports("aL", ShaderStage);
            class Attribute {
              constructor(name = '', format = Format.UNKNOWN, isNormalized = false, stream = 0, isInstanced = false, location = 0) {
                this.name = name;
                this.format = format;
                this.isNormalized = isNormalized;
                this.stream = stream;
                this.isInstanced = isInstanced;
                this.location = location;
              }
              copy(info) {
                this.name = info.name;
                this.format = info.format;
                this.isNormalized = info.isNormalized;
                this.stream = info.stream;
                this.isInstanced = info.isInstanced;
                this.location = info.location;
                return this;
              }
            } exports("J", Attribute);
            class ShaderInfo {
              constructor(name = '', stages = [], attributes = [], blocks = [], buffers = [], samplerTextures = [], samplers = [], textures = [], images = [], subpassInputs = [], hash = 0xFFFFFFFF) {
                this.name = name;
                this.stages = stages;
                this.attributes = attributes;
                this.blocks = blocks;
                this.buffers = buffers;
                this.samplerTextures = samplerTextures;
                this.samplers = samplers;
                this.textures = textures;
                this.images = images;
                this.subpassInputs = subpassInputs;
                this.hash = hash;
              }
              copy(info) {
                this.name = info.name;
                deepCopy(this.stages, info.stages, ShaderStage);
                deepCopy(this.attributes, info.attributes, Attribute);
                deepCopy(this.blocks, info.blocks, UniformBlock);
                deepCopy(this.buffers, info.buffers, UniformStorageBuffer);
                deepCopy(this.samplerTextures, info.samplerTextures, UniformSamplerTexture);
                deepCopy(this.samplers, info.samplers, UniformSampler);
                deepCopy(this.textures, info.textures, UniformTexture);
                deepCopy(this.images, info.images, UniformStorageImage);
                deepCopy(this.subpassInputs, info.subpassInputs, UniformInputAttachment);
                this.hash = info.hash;
                return this;
              }
            } exports("aK", ShaderInfo);
            class InputAssemblerInfo {
              constructor(attributes = [], vertexBuffers = [], indexBuffer = null, indirectBuffer = null) {
                this.attributes = attributes;
                this.vertexBuffers = vertexBuffers;
                this.indexBuffer = indexBuffer;
                this.indirectBuffer = indirectBuffer;
              }
              copy(info) {
                deepCopy(this.attributes, info.attributes, Attribute);
                this.vertexBuffers = info.vertexBuffers.slice();
                this.indexBuffer = info.indexBuffer;
                this.indirectBuffer = info.indirectBuffer;
                return this;
              }
            } exports("X", InputAssemblerInfo);
            class ColorAttachment {
              constructor(format = Format.UNKNOWN, sampleCount = SampleCount.X1, loadOp = LoadOp.CLEAR, storeOp = StoreOp.STORE, barrier = null) {
                this.format = format;
                this.sampleCount = sampleCount;
                this.loadOp = loadOp;
                this.storeOp = storeOp;
                this.barrier = barrier;
              }
              copy(info) {
                this.format = info.format;
                this.sampleCount = info.sampleCount;
                this.loadOp = info.loadOp;
                this.storeOp = info.storeOp;
                this.barrier = info.barrier;
                return this;
              }
            } exports("a2", ColorAttachment);
            class DepthStencilAttachment {
              constructor(format = Format.UNKNOWN, sampleCount = SampleCount.X1, depthLoadOp = LoadOp.CLEAR, depthStoreOp = StoreOp.STORE, stencilLoadOp = LoadOp.CLEAR, stencilStoreOp = StoreOp.STORE, barrier = null) {
                this.format = format;
                this.sampleCount = sampleCount;
                this.depthLoadOp = depthLoadOp;
                this.depthStoreOp = depthStoreOp;
                this.stencilLoadOp = stencilLoadOp;
                this.stencilStoreOp = stencilStoreOp;
                this.barrier = barrier;
              }
              copy(info) {
                this.format = info.format;
                this.sampleCount = info.sampleCount;
                this.depthLoadOp = info.depthLoadOp;
                this.depthStoreOp = info.depthStoreOp;
                this.stencilLoadOp = info.stencilLoadOp;
                this.stencilStoreOp = info.stencilStoreOp;
                this.barrier = info.barrier;
                return this;
              }
            } exports("aa", DepthStencilAttachment);
            class SubpassInfo {
              constructor(inputs = [], colors = [], resolves = [], preserves = [], depthStencil = -1, depthStencilResolve = -1, shadingRate = -1, depthResolveMode = ResolveMode.NONE, stencilResolveMode = ResolveMode.NONE) {
                this.inputs = inputs;
                this.colors = colors;
                this.resolves = resolves;
                this.preserves = preserves;
                this.depthStencil = depthStencil;
                this.depthStencilResolve = depthStencilResolve;
                this.shadingRate = shadingRate;
                this.depthResolveMode = depthResolveMode;
                this.stencilResolveMode = stencilResolveMode;
              }
              copy(info) {
                this.inputs = info.inputs.slice();
                this.colors = info.colors.slice();
                this.resolves = info.resolves.slice();
                this.preserves = info.preserves.slice();
                this.depthStencil = info.depthStencil;
                this.depthStencilResolve = info.depthStencilResolve;
                this.shadingRate = info.shadingRate;
                this.depthResolveMode = info.depthResolveMode;
                this.stencilResolveMode = info.stencilResolveMode;
                return this;
              }
            } exports("aR", SubpassInfo);
            class SubpassDependency {
              constructor(srcSubpass = 0, dstSubpass = 0, generalBarrier = null, prevAccesses = AccessFlagBit.NONE, nextAccesses = AccessFlagBit.NONE) {
                this.srcSubpass = srcSubpass;
                this.dstSubpass = dstSubpass;
                this.generalBarrier = generalBarrier;
                this.prevAccesses = prevAccesses;
                this.nextAccesses = nextAccesses;
              }
              copy(info) {
                this.srcSubpass = info.srcSubpass;
                this.dstSubpass = info.dstSubpass;
                this.generalBarrier = info.generalBarrier;
                this.prevAccesses = info.prevAccesses;
                this.nextAccesses = info.nextAccesses;
                return this;
              }
            } exports("aQ", SubpassDependency);
            class RenderPassInfo {
              constructor(colorAttachments = [], depthStencilAttachment = new DepthStencilAttachment(), depthStencilResolveAttachment = new DepthStencilAttachment(), subpasses = [], dependencies = []) {
                this.colorAttachments = colorAttachments;
                this.depthStencilAttachment = depthStencilAttachment;
                this.depthStencilResolveAttachment = depthStencilResolveAttachment;
                this.subpasses = subpasses;
                this.dependencies = dependencies;
              }
              copy(info) {
                deepCopy(this.colorAttachments, info.colorAttachments, ColorAttachment);
                this.depthStencilAttachment.copy(info.depthStencilAttachment);
                this.depthStencilResolveAttachment.copy(info.depthStencilResolveAttachment);
                deepCopy(this.subpasses, info.subpasses, SubpassInfo);
                deepCopy(this.dependencies, info.dependencies, SubpassDependency);
                return this;
              }
            } exports("aH", RenderPassInfo);
            class ResourceRange {
              constructor(width = 0, height = 0, depthOrArraySize = 0, firstSlice = 0, numSlices = 0, mipLevel = 0, levelCount = 0, basePlane = 0, planeCount = 0) {
                this.width = width;
                this.height = height;
                this.depthOrArraySize = depthOrArraySize;
                this.firstSlice = firstSlice;
                this.numSlices = numSlices;
                this.mipLevel = mipLevel;
                this.levelCount = levelCount;
                this.basePlane = basePlane;
                this.planeCount = planeCount;
              }
              copy(info) {
                this.width = info.width;
                this.height = info.height;
                this.depthOrArraySize = info.depthOrArraySize;
                this.firstSlice = info.firstSlice;
                this.numSlices = info.numSlices;
                this.mipLevel = info.mipLevel;
                this.levelCount = info.levelCount;
                this.basePlane = info.basePlane;
                this.planeCount = info.planeCount;
                return this;
              }
            } exports("aI", ResourceRange);
            class GeneralBarrierInfo {
              constructor(prevAccesses = AccessFlagBit.NONE, nextAccesses = AccessFlagBit.NONE, type = BarrierType.FULL) {
                this.prevAccesses = prevAccesses;
                this.nextAccesses = nextAccesses;
                this.type = type;
              }
              copy(info) {
                this.prevAccesses = info.prevAccesses;
                this.nextAccesses = info.nextAccesses;
                this.type = info.type;
                return this;
              }
            } exports("aq", GeneralBarrierInfo);
            class TextureBarrierInfo {
              constructor(prevAccesses = AccessFlagBit.NONE, nextAccesses = AccessFlagBit.NONE, type = BarrierType.FULL, range = new ResourceRange(), discardContents = false, srcQueue = null, dstQueue = null) {
                this.prevAccesses = prevAccesses;
                this.nextAccesses = nextAccesses;
                this.type = type;
                this.range = range;
                this.discardContents = discardContents;
                this.srcQueue = srcQueue;
                this.dstQueue = dstQueue;
              }
              copy(info) {
                this.prevAccesses = info.prevAccesses;
                this.nextAccesses = info.nextAccesses;
                this.type = info.type;
                this.range.copy(info.range);
                this.discardContents = info.discardContents;
                this.srcQueue = info.srcQueue;
                this.dstQueue = info.dstQueue;
                return this;
              }
            } exports("aT", TextureBarrierInfo);
            class BufferBarrierInfo {
              constructor(prevAccesses = AccessFlagBit.NONE, nextAccesses = AccessFlagBit.NONE, type = BarrierType.FULL, offset = 0, size = 0, discardContents = false, srcQueue = null, dstQueue = null) {
                this.prevAccesses = prevAccesses;
                this.nextAccesses = nextAccesses;
                this.type = type;
                this.offset = offset;
                this.size = size;
                this.discardContents = discardContents;
                this.srcQueue = srcQueue;
                this.dstQueue = dstQueue;
              }
              copy(info) {
                this.prevAccesses = info.prevAccesses;
                this.nextAccesses = info.nextAccesses;
                this.type = info.type;
                this.offset = info.offset;
                this.size = info.size;
                this.discardContents = info.discardContents;
                this.srcQueue = info.srcQueue;
                this.dstQueue = info.dstQueue;
                return this;
              }
            } exports("$", BufferBarrierInfo);
            class FramebufferInfo {
              constructor(renderPass = null, colorTextures = [], depthStencilTexture = null, depthStencilResolveTexture = null) {
                this.renderPass = renderPass;
                this.colorTextures = colorTextures;
                this.depthStencilTexture = depthStencilTexture;
                this.depthStencilResolveTexture = depthStencilResolveTexture;
              }
              copy(info) {
                this.renderPass = info.renderPass;
                this.colorTextures = info.colorTextures.slice();
                this.depthStencilTexture = info.depthStencilTexture;
                this.depthStencilResolveTexture = info.depthStencilResolveTexture;
                return this;
              }
            } exports("ao", FramebufferInfo);
            class DescriptorSetLayoutBinding {
              constructor(binding = -1, descriptorType = DescriptorType.UNKNOWN, count = 0, stageFlags = ShaderStageFlagBit.NONE, access = MemoryAccessBit.READ_ONLY, viewDimension = ViewDimension.UNKNOWN, sampleType = SampleType.FLOAT, format = Format.UNKNOWN, immutableSamplers = []) {
                this.binding = binding;
                this.descriptorType = descriptorType;
                this.count = count;
                this.stageFlags = stageFlags;
                this.access = access;
                this.viewDimension = viewDimension;
                this.sampleType = sampleType;
                this.format = format;
                this.immutableSamplers = immutableSamplers;
              }
              copy(info) {
                this.binding = info.binding;
                this.descriptorType = info.descriptorType;
                this.count = info.count;
                this.stageFlags = info.stageFlags;
                this.access = info.access;
                this.viewDimension = info.viewDimension;
                this.sampleType = info.sampleType;
                this.format = info.format;
                this.immutableSamplers = info.immutableSamplers.slice();
                return this;
              }
            } exports("D", DescriptorSetLayoutBinding);
            class DescriptorSetLayoutInfo {
              constructor(bindings = []) {
                this.bindings = bindings;
              }
              copy(info) {
                deepCopy(this.bindings, info.bindings, DescriptorSetLayoutBinding);
                return this;
              }
            } exports("ab", DescriptorSetLayoutInfo);
            class DescriptorSetInfo {
              constructor(layout = null) {
                this.layout = layout;
              }
              copy(info) {
                this.layout = info.layout;
                return this;
              }
            } exports("O", DescriptorSetInfo);
            class PipelineLayoutInfo {
              constructor(setLayouts = []) {
                this.setLayouts = setLayouts;
              }
              copy(info) {
                this.setLayouts = info.setLayouts.slice();
                return this;
              }
            } exports("aC", PipelineLayoutInfo);
            class InputState {
              constructor(attributes = []) {
                this.attributes = attributes;
              }
              copy(info) {
                deepCopy(this.attributes, info.attributes, Attribute);
                return this;
              }
            } exports("at", InputState);
            class CommandBufferInfo {
              constructor(queue = null, type = CommandBufferType.PRIMARY) {
                this.queue = queue;
                this.type = type;
              }
              copy(info) {
                this.queue = info.queue;
                this.type = info.type;
                return this;
              }
            } exports("a3", CommandBufferInfo);
            class QueueInfo {
              constructor(type = QueueType.GRAPHICS) {
                this.type = type;
              }
              copy(info) {
                this.type = info.type;
                return this;
              }
            } exports("aF", QueueInfo);
            class QueryPoolInfo {
              constructor(type = QueryType.OCCLUSION, maxQueryObjects = 32767, forceWait = true) {
                this.type = type;
                this.maxQueryObjects = maxQueryObjects;
                this.forceWait = forceWait;
              }
              copy(info) {
                this.type = info.type;
                this.maxQueryObjects = info.maxQueryObjects;
                this.forceWait = info.forceWait;
                return this;
              }
            } exports("aD", QueryPoolInfo);
            class FormatInfo {
              constructor(name = '', size = 0, count = 0, type = FormatType.NONE, hasAlpha = false, hasDepth = false, hasStencil = false, isCompressed = false) {
                this.name = name;
                this.size = size;
                this.count = count;
                this.type = type;
                this.hasAlpha = hasAlpha;
                this.hasDepth = hasDepth;
                this.hasStencil = hasStencil;
                this.isCompressed = isCompressed;
              }
              copy(info) {
                this.name = info.name;
                this.size = info.size;
                this.count = info.count;
                this.type = info.type;
                this.hasAlpha = info.hasAlpha;
                this.hasDepth = info.hasDepth;
                this.hasStencil = info.hasStencil;
                this.isCompressed = info.isCompressed;
                return this;
              }
            } exports("al", FormatInfo);
            class MemoryStatus {
              constructor(bufferSize = 0, textureSize = 0) {
                this.bufferSize = bufferSize;
                this.textureSize = textureSize;
              }
              copy(info) {
                this.bufferSize = info.bufferSize;
                this.textureSize = info.textureSize;
                return this;
              }
            } exports("ax", MemoryStatus);
            class DynamicStencilStates {
              constructor(writeMask = 0, compareMask = 0, reference = 0) {
                this.writeMask = writeMask;
                this.compareMask = compareMask;
                this.reference = reference;
              }
              copy(info) {
                this.writeMask = info.writeMask;
                this.compareMask = info.compareMask;
                this.reference = info.reference;
                return this;
              }
            } exports("ai", DynamicStencilStates);
            class DynamicStates {
              constructor(viewport = new Viewport(), scissor = new Rect(), blendConstant = new Color(), lineWidth = 1, depthBiasConstant = 0, depthBiasClamp = 0, depthBiasSlope = 0, depthMinBounds = 0, depthMaxBounds = 0, stencilStatesFront = new DynamicStencilStates(), stencilStatesBack = new DynamicStencilStates()) {
                this.viewport = viewport;
                this.scissor = scissor;
                this.blendConstant = blendConstant;
                this.lineWidth = lineWidth;
                this.depthBiasConstant = depthBiasConstant;
                this.depthBiasClamp = depthBiasClamp;
                this.depthBiasSlope = depthBiasSlope;
                this.depthMinBounds = depthMinBounds;
                this.depthMaxBounds = depthMaxBounds;
                this.stencilStatesFront = stencilStatesFront;
                this.stencilStatesBack = stencilStatesBack;
              }
              copy(info) {
                this.viewport.copy(info.viewport);
                this.scissor.copy(info.scissor);
                this.blendConstant.copy(info.blendConstant);
                this.lineWidth = info.lineWidth;
                this.depthBiasConstant = info.depthBiasConstant;
                this.depthBiasClamp = info.depthBiasClamp;
                this.depthBiasSlope = info.depthBiasSlope;
                this.depthMinBounds = info.depthMinBounds;
                this.depthMaxBounds = info.depthMaxBounds;
                this.stencilStatesFront.copy(info.stencilStatesFront);
                this.stencilStatesBack.copy(info.stencilStatesBack);
                return this;
              }
            } exports("ah", DynamicStates);
            class GFXObject extends GCObject {
              get objectType() {
                return this._objectType;
              }
              get objectID() {
                return this._objectID;
              }
              get typedID() {
                return this._typedID;
              }
              constructor(objectType) {
                super();
                this._objectType = ObjectType.UNKNOWN;
                this._objectID = 0;
                this._typedID = 0;
                this._objectType = objectType;
                this._objectID = GFXObject._idTable[ObjectType.UNKNOWN]++;
                this._typedID = GFXObject._idTable[objectType]++;
              }
            } exports("ap", GFXObject);
            GFXObject._idTable = Array(ObjectType.COUNT).fill(1 << 16);
            let AttributeName; exports("x", AttributeName);
            (function (AttributeName) {
              AttributeName["ATTR_POSITION"] = "a_position";
              AttributeName["ATTR_NORMAL"] = "a_normal";
              AttributeName["ATTR_TANGENT"] = "a_tangent";
              AttributeName["ATTR_BITANGENT"] = "a_bitangent";
              AttributeName["ATTR_WEIGHTS"] = "a_weights";
              AttributeName["ATTR_JOINTS"] = "a_joints";
              AttributeName["ATTR_COLOR"] = "a_color";
              AttributeName["ATTR_COLOR1"] = "a_color1";
              AttributeName["ATTR_COLOR2"] = "a_color2";
              AttributeName["ATTR_TEX_COORD"] = "a_texCoord";
              AttributeName["ATTR_TEX_COORD1"] = "a_texCoord1";
              AttributeName["ATTR_TEX_COORD2"] = "a_texCoord2";
              AttributeName["ATTR_TEX_COORD3"] = "a_texCoord3";
              AttributeName["ATTR_TEX_COORD4"] = "a_texCoord4";
              AttributeName["ATTR_TEX_COORD5"] = "a_texCoord5";
              AttributeName["ATTR_TEX_COORD6"] = "a_texCoord6";
              AttributeName["ATTR_TEX_COORD7"] = "a_texCoord7";
              AttributeName["ATTR_TEX_COORD8"] = "a_texCoord8";
              AttributeName["ATTR_BATCH_ID"] = "a_batch_id";
              AttributeName["ATTR_BATCH_UV"] = "a_batch_uv";
            })(AttributeName || (exports("x", AttributeName = {})));
            function createFormatInfo(name, size, count, type, hasAlpha, hasDepth, hasStencil, isCompressed) {
              return new FormatInfo(name, size, count, type, hasAlpha, hasDepth, hasStencil, isCompressed);
            }
            function createFormatInfo_ASTC_SRGBA(nameSuffix) {
              return new FormatInfo(`ASTC_SRGBA_${nameSuffix}`, 1, 4, FormatType.UNORM, true, false, false, true);
            }
            function createFormatInfo_ASTC_RGBA(nameSuffix) {
              return new FormatInfo(`ASTC_RGBA_${nameSuffix}`, 1, 4, FormatType.UNORM, true, false, false, true);
            }
            const FormatInfos = exports("a", Object.freeze([createFormatInfo('UNKNOWN'), createFormatInfo('A8', 1, 1, FormatType.UNORM, true), createFormatInfo('L8', 1, 1, FormatType.UNORM), createFormatInfo('LA8', 1, 2, FormatType.UNORM, true), createFormatInfo('R8', 1, 1, FormatType.UNORM), createFormatInfo('R8SN', 1, 1, FormatType.SNORM), createFormatInfo('R8UI', 1, 1, FormatType.UINT), createFormatInfo('R8I', 1, 1, FormatType.INT), createFormatInfo('R16F', 2, 1, FormatType.FLOAT), createFormatInfo('R16UI', 2, 1, FormatType.UINT), createFormatInfo('R16I', 2, 1, FormatType.INT), createFormatInfo('R32F', 4, 1, FormatType.FLOAT), createFormatInfo('R32UI', 4, 1, FormatType.UINT), createFormatInfo('R32I', 4, 1, FormatType.INT), createFormatInfo('RG8', 2, 2, FormatType.UNORM), createFormatInfo('RG8SN', 2, 2, FormatType.SNORM), createFormatInfo('RG8UI', 2, 2, FormatType.UINT), createFormatInfo('RG8I', 2, 2, FormatType.INT), createFormatInfo('RG16F', 4, 2, FormatType.FLOAT), createFormatInfo('RG16UI', 4, 2, FormatType.UINT), createFormatInfo('RG16I', 4, 2, FormatType.INT), createFormatInfo('RG32F', 8, 2, FormatType.FLOAT), createFormatInfo('RG32UI', 8, 2, FormatType.UINT), createFormatInfo('RG32I', 8, 2, FormatType.INT), createFormatInfo('RGB8', 3, 3, FormatType.UNORM), createFormatInfo('SRGB8', 3, 3, FormatType.UNORM), createFormatInfo('RGB8SN', 3, 3, FormatType.SNORM), createFormatInfo('RGB8UI', 3, 3, FormatType.UINT), createFormatInfo('RGB8I', 3, 3, FormatType.INT), createFormatInfo('RGB16F', 6, 3, FormatType.FLOAT), createFormatInfo('RGB16UI', 6, 3, FormatType.UINT), createFormatInfo('RGB16I', 6, 3, FormatType.INT), createFormatInfo('RGB32F', 12, 3, FormatType.FLOAT), createFormatInfo('RGB32UI', 12, 3, FormatType.UINT), createFormatInfo('RGB32I', 12, 3, FormatType.INT), createFormatInfo('RGBA8', 4, 4, FormatType.UNORM, true), createFormatInfo('BGRA8', 4, 4, FormatType.UNORM, true), createFormatInfo('SRGB8_A8', 4, 4, FormatType.UNORM, true), createFormatInfo('RGBA8SN', 4, 4, FormatType.SNORM, true), createFormatInfo('RGBA8UI', 4, 4, FormatType.UINT, true), createFormatInfo('RGBA8I', 4, 4, FormatType.INT, true), createFormatInfo('RGBA16F', 8, 4, FormatType.FLOAT, true), createFormatInfo('RGBA16UI', 8, 4, FormatType.UINT, true), createFormatInfo('RGBA16I', 8, 4, FormatType.INT, true), createFormatInfo('RGBA32F', 16, 4, FormatType.FLOAT, true), createFormatInfo('RGBA32UI', 16, 4, FormatType.UINT, true), createFormatInfo('RGBA32I', 16, 4, FormatType.INT, true), createFormatInfo('R5G6B5', 2, 3, FormatType.UNORM), createFormatInfo('R11G11B10F', 4, 3, FormatType.FLOAT), createFormatInfo('RGB5A1', 2, 4, FormatType.UNORM, true), createFormatInfo('RGBA4', 2, 4, FormatType.UNORM, true), createFormatInfo('RGB10A2', 2, 4, FormatType.UNORM, true), createFormatInfo('RGB10A2UI', 2, 4, FormatType.UINT, true), createFormatInfo('RGB9E5', 2, 4, FormatType.FLOAT, true), createFormatInfo('DEPTH', 4, 1, FormatType.FLOAT, false, true), createFormatInfo('DEPTH_STENCIL', 5, 2, FormatType.FLOAT, false, true, true), createFormatInfo('BC1', 1, 3, FormatType.UNORM, false, false, false, true), createFormatInfo('BC1_ALPHA', 1, 4, FormatType.UNORM, true, false, false, true), createFormatInfo('BC1_SRGB', 1, 3, FormatType.UNORM, false, false, false, true), createFormatInfo('BC1_SRGB_ALPHA', 1, 4, FormatType.UNORM, true, false, false, true), createFormatInfo('BC2', 1, 4, FormatType.UNORM, true, false, false, true), createFormatInfo('BC2_SRGB', 1, 4, FormatType.UNORM, true, false, false, true), createFormatInfo('BC3', 1, 4, FormatType.UNORM, true, false, false, true), createFormatInfo('BC3_SRGB', 1, 4, FormatType.UNORM, true, false, false, true), createFormatInfo('BC4', 1, 1, FormatType.UNORM, false, false, false, true), createFormatInfo('BC4_SNORM', 1, 1, FormatType.SNORM, false, false, false, true), createFormatInfo('BC5', 1, 2, FormatType.UNORM, false, false, false, true), createFormatInfo('BC5_SNORM', 1, 2, FormatType.SNORM, false, false, false, true), createFormatInfo('BC6H_UF16', 1, 3, FormatType.UFLOAT, false, false, false, true), createFormatInfo('BC6H_SF16', 1, 3, FormatType.FLOAT, false, false, false, true), createFormatInfo('BC7', 1, 4, FormatType.UNORM, true, false, false, true), createFormatInfo('BC7_SRGB', 1, 4, FormatType.UNORM, true, false, false, true), createFormatInfo('ETC_RGB8', 1, 3, FormatType.UNORM, false, false, false, true), createFormatInfo('ETC2_RGB8', 1, 3, FormatType.UNORM, false, false, false, true), createFormatInfo('ETC2_SRGB8', 1, 3, FormatType.UNORM, false, false, false, true), createFormatInfo('ETC2_RGB8_A1', 1, 4, FormatType.UNORM, true, false, false, true), createFormatInfo('ETC2_SRGB8_A1', 1, 4, FormatType.UNORM, true, false, false, true), createFormatInfo('ETC2_RGBA8', 2, 4, FormatType.UNORM, true, false, false, true), createFormatInfo('ETC2_SRGB8_A8', 2, 4, FormatType.UNORM, true, false, false, true), createFormatInfo('EAC_R11', 1, 1, FormatType.UNORM, false, false, false, true), createFormatInfo('EAC_R11SN', 1, 1, FormatType.SNORM, false, false, false, true), createFormatInfo('EAC_RG11', 2, 2, FormatType.UNORM, false, false, false, true), createFormatInfo('EAC_RG11SN', 2, 2, FormatType.SNORM, false, false, false, true), createFormatInfo('PVRTC_RGB2', 2, 3, FormatType.UNORM, false, false, false, true), createFormatInfo('PVRTC_RGBA2', 2, 4, FormatType.UNORM, true, false, false, true), createFormatInfo('PVRTC_RGB4', 2, 3, FormatType.UNORM, false, false, false, true), createFormatInfo('PVRTC_RGBA4', 2, 4, FormatType.UNORM, true, false, false, true), createFormatInfo('PVRTC2_2BPP', 2, 4, FormatType.UNORM, true, false, false, true), createFormatInfo('PVRTC2_4BPP', 2, 4, FormatType.UNORM, true, false, false, true), createFormatInfo_ASTC_RGBA('4x4'), createFormatInfo_ASTC_RGBA('5x4'), createFormatInfo_ASTC_RGBA('5x5'), createFormatInfo_ASTC_RGBA('6x5'), createFormatInfo_ASTC_RGBA('6x6'), createFormatInfo_ASTC_RGBA('8x5'), createFormatInfo_ASTC_RGBA('8x6'), createFormatInfo_ASTC_RGBA('8x8'), createFormatInfo_ASTC_RGBA('10x5'), createFormatInfo_ASTC_RGBA('10x6'), createFormatInfo_ASTC_RGBA('10x8'), createFormatInfo_ASTC_RGBA('10x10'), createFormatInfo_ASTC_RGBA('12x10'), createFormatInfo_ASTC_RGBA('12x12'), createFormatInfo_ASTC_SRGBA('4x4'), createFormatInfo_ASTC_SRGBA('5x4'), createFormatInfo_ASTC_SRGBA('5x5'), createFormatInfo_ASTC_SRGBA('6x5'), createFormatInfo_ASTC_SRGBA('6x6'), createFormatInfo_ASTC_SRGBA('8x5'), createFormatInfo_ASTC_SRGBA('8x6'), createFormatInfo_ASTC_SRGBA('8x8'), createFormatInfo_ASTC_SRGBA('10x5'), createFormatInfo_ASTC_SRGBA('10x6'), createFormatInfo_ASTC_SRGBA('10x8'), createFormatInfo_ASTC_SRGBA('10x10'), createFormatInfo_ASTC_SRGBA('12x10'), createFormatInfo_ASTC_SRGBA('12x12')]));
            const DESCRIPTOR_BUFFER_TYPE = exports("a5", DescriptorType.UNIFORM_BUFFER | DescriptorType.DYNAMIC_UNIFORM_BUFFER | DescriptorType.STORAGE_BUFFER | DescriptorType.DYNAMIC_STORAGE_BUFFER);
            const DESCRIPTOR_SAMPLER_TYPE = exports("a7", DescriptorType.SAMPLER_TEXTURE | DescriptorType.SAMPLER | DescriptorType.TEXTURE | DescriptorType.STORAGE_IMAGE | DescriptorType.INPUT_ATTACHMENT);
            const DESCRIPTOR_DYNAMIC_TYPE = exports("a6", DescriptorType.DYNAMIC_STORAGE_BUFFER | DescriptorType.DYNAMIC_UNIFORM_BUFFER);
            const DESCRIPTOR_STORAGE_BUFFER_TYPE = exports("a8", DescriptorType.STORAGE_BUFFER | DescriptorType.DYNAMIC_STORAGE_BUFFER);
            const DRAW_INFO_SIZE = exports("a9", 28);
            function IsPowerOf2(x) {
              return x > 0 && (x & x - 1) === 0;
            }
            const ceil = Math.ceil;
            function FormatSize(format, width, height, depth) {
              if (!FormatInfos[format].isCompressed) {
                return width * height * depth * FormatInfos[format].size;
              } else {
                switch (format) {
                  case Format.BC1:
                  case Format.BC1_ALPHA:
                  case Format.BC1_SRGB:
                  case Format.BC1_SRGB_ALPHA:
                    return ceil(width / 4) * ceil(height / 4) * 8 * depth;
                  case Format.BC2:
                  case Format.BC2_SRGB:
                  case Format.BC3:
                  case Format.BC3_SRGB:
                  case Format.BC4:
                  case Format.BC4_SNORM:
                  case Format.BC6H_SF16:
                  case Format.BC6H_UF16:
                  case Format.BC7:
                  case Format.BC7_SRGB:
                    return ceil(width / 4) * ceil(height / 4) * 16 * depth;
                  case Format.BC5:
                  case Format.BC5_SNORM:
                    return ceil(width / 4) * ceil(height / 4) * 32 * depth;
                  case Format.ETC_RGB8:
                  case Format.ETC2_RGB8:
                  case Format.ETC2_SRGB8:
                  case Format.ETC2_RGB8_A1:
                  case Format.EAC_R11:
                  case Format.EAC_R11SN:
                    return ceil(width / 4) * ceil(height / 4) * 8 * depth;
                  case Format.ETC2_RGBA8:
                  case Format.ETC2_SRGB8_A1:
                  case Format.EAC_RG11:
                  case Format.EAC_RG11SN:
                    return ceil(width / 4) * ceil(height / 4) * 16 * depth;
                  case Format.PVRTC_RGB2:
                  case Format.PVRTC_RGBA2:
                  case Format.PVRTC2_2BPP:
                    return ceil(width / 8) * ceil(height / 4) * 8 * depth;
                  case Format.PVRTC_RGB4:
                  case Format.PVRTC_RGBA4:
                  case Format.PVRTC2_4BPP:
                    return ceil(width / 4) * ceil(height / 4) * 8 * depth;
                  case Format.ASTC_RGBA_4X4:
                  case Format.ASTC_SRGBA_4X4:
                    return ceil(width / 4) * ceil(height / 4) * 16 * depth;
                  case Format.ASTC_RGBA_5X4:
                  case Format.ASTC_SRGBA_5X4:
                    return ceil(width / 5) * ceil(height / 4) * 16 * depth;
                  case Format.ASTC_RGBA_5X5:
                  case Format.ASTC_SRGBA_5X5:
                    return ceil(width / 5) * ceil(height / 5) * 16 * depth;
                  case Format.ASTC_RGBA_6X5:
                  case Format.ASTC_SRGBA_6X5:
                    return ceil(width / 6) * ceil(height / 5) * 16 * depth;
                  case Format.ASTC_RGBA_6X6:
                  case Format.ASTC_SRGBA_6X6:
                    return ceil(width / 6) * ceil(height / 6) * 16 * depth;
                  case Format.ASTC_RGBA_8X5:
                  case Format.ASTC_SRGBA_8X5:
                    return ceil(width / 8) * ceil(height / 5) * 16 * depth;
                  case Format.ASTC_RGBA_8X6:
                  case Format.ASTC_SRGBA_8X6:
                    return ceil(width / 8) * ceil(height / 6) * 16 * depth;
                  case Format.ASTC_RGBA_8X8:
                  case Format.ASTC_SRGBA_8X8:
                    return ceil(width / 8) * ceil(height / 8) * 16 * depth;
                  case Format.ASTC_RGBA_10X5:
                  case Format.ASTC_SRGBA_10X5:
                    return ceil(width / 10) * ceil(height / 5) * 16 * depth;
                  case Format.ASTC_RGBA_10X6:
                  case Format.ASTC_SRGBA_10X6:
                    return ceil(width / 10) * ceil(height / 6) * 16 * depth;
                  case Format.ASTC_RGBA_10X8:
                  case Format.ASTC_SRGBA_10X8:
                    return ceil(width / 10) * ceil(height / 8) * 16 * depth;
                  case Format.ASTC_RGBA_10X10:
                  case Format.ASTC_SRGBA_10X10:
                    return ceil(width / 10) * ceil(height / 10) * 16 * depth;
                  case Format.ASTC_RGBA_12X10:
                  case Format.ASTC_SRGBA_12X10:
                    return ceil(width / 12) * ceil(height / 10) * 16 * depth;
                  case Format.ASTC_RGBA_12X12:
                  case Format.ASTC_SRGBA_12X12:
                    return ceil(width / 12) * ceil(height / 12) * 16 * depth;
                  default:
                    {
                      return 0;
                    }
                }
              }
            }
            function FormatSurfaceSize(format, width, height, depth, mips) {
              let size = 0;
              for (let i = 0; i < mips; ++i) {
                size += FormatSize(format, width, height, depth);
                width = Math.max(width >> 1, 1);
                height = Math.max(height >> 1, 1);
              }
              return size;
            }
            const _type2size = [0, 4, 8, 12, 16, 4, 8, 12, 16, 4, 8, 12, 16, 4, 8, 12, 16, 16, 24, 32, 24, 36, 48, 32, 48, 64, 4, 4, 4, 4, 4, 4];
            function GetTypeSize(type) {
              return _type2size[type] || 0;
            }
            function getTypedArrayConstructor(info) {
              if (info.isCompressed) {
                return Uint8Array;
              }
              const stride = info.size / info.count;
              switch (info.type) {
                case FormatType.UNORM:
                case FormatType.UINT:
                  {
                    switch (stride) {
                      case 1:
                        return Uint8Array;
                      case 2:
                        return Uint16Array;
                      case 4:
                        return Uint32Array;
                      default:
                        return Uint8Array;
                    }
                  }
                case FormatType.SNORM:
                case FormatType.INT:
                  {
                    switch (stride) {
                      case 1:
                        return Int8Array;
                      case 2:
                        return Int16Array;
                      case 4:
                        return Int32Array;
                      default:
                        return Int8Array;
                    }
                  }
                case FormatType.FLOAT:
                  {
                    switch (stride) {
                      case 2:
                        return Uint16Array;
                      case 4:
                        return Float32Array;
                      default:
                        return Float32Array;
                    }
                  }
              }
              return Float32Array;
            }
            function formatAlignment(format) {
              switch (format) {
                case Format.BC1:
                case Format.BC1_ALPHA:
                case Format.BC1_SRGB:
                case Format.BC1_SRGB_ALPHA:
                case Format.BC2:
                case Format.BC2_SRGB:
                case Format.BC3:
                case Format.BC3_SRGB:
                case Format.BC4:
                case Format.BC4_SNORM:
                case Format.BC6H_SF16:
                case Format.BC6H_UF16:
                case Format.BC7:
                case Format.BC7_SRGB:
                case Format.BC5:
                case Format.BC5_SNORM:
                case Format.ETC_RGB8:
                case Format.ETC2_RGB8:
                case Format.ETC2_SRGB8:
                case Format.ETC2_RGB8_A1:
                case Format.EAC_R11:
                case Format.EAC_R11SN:
                case Format.ETC2_RGBA8:
                case Format.ETC2_SRGB8_A1:
                case Format.EAC_RG11:
                case Format.EAC_RG11SN:
                  return {
                    width: 4,
                    height: 4
                  };
                case Format.PVRTC_RGB2:
                case Format.PVRTC_RGBA2:
                case Format.PVRTC2_2BPP:
                  return {
                    width: 8,
                    height: 4
                  };
                case Format.PVRTC_RGB4:
                case Format.PVRTC_RGBA4:
                case Format.PVRTC2_4BPP:
                  return {
                    width: 4,
                    height: 4
                  };
                case Format.ASTC_RGBA_4X4:
                case Format.ASTC_SRGBA_4X4:
                  return {
                    width: 4,
                    height: 4
                  };
                case Format.ASTC_RGBA_5X4:
                case Format.ASTC_SRGBA_5X4:
                  return {
                    width: 5,
                    height: 4
                  };
                case Format.ASTC_RGBA_5X5:
                case Format.ASTC_SRGBA_5X5:
                  return {
                    width: 5,
                    height: 5
                  };
                case Format.ASTC_RGBA_6X5:
                case Format.ASTC_SRGBA_6X5:
                  return {
                    width: 6,
                    height: 5
                  };
                case Format.ASTC_RGBA_6X6:
                case Format.ASTC_SRGBA_6X6:
                  return {
                    width: 6,
                    height: 6
                  };
                case Format.ASTC_RGBA_8X5:
                case Format.ASTC_SRGBA_8X5:
                  return {
                    width: 8,
                    height: 5
                  };
                case Format.ASTC_RGBA_8X6:
                case Format.ASTC_SRGBA_8X6:
                  return {
                    width: 8,
                    height: 6
                  };
                case Format.ASTC_RGBA_8X8:
                case Format.ASTC_SRGBA_8X8:
                  return {
                    width: 8,
                    height: 8
                  };
                case Format.ASTC_RGBA_10X5:
                case Format.ASTC_SRGBA_10X5:
                  return {
                    width: 10,
                    height: 5
                  };
                case Format.ASTC_RGBA_10X6:
                case Format.ASTC_SRGBA_10X6:
                  return {
                    width: 10,
                    height: 6
                  };
                case Format.ASTC_RGBA_10X8:
                case Format.ASTC_SRGBA_10X8:
                  return {
                    width: 10,
                    height: 8
                  };
                case Format.ASTC_RGBA_10X10:
                case Format.ASTC_SRGBA_10X10:
                  return {
                    width: 10,
                    height: 10
                  };
                case Format.ASTC_RGBA_12X10:
                case Format.ASTC_SRGBA_12X10:
                  return {
                    width: 12,
                    height: 10
                  };
                case Format.ASTC_RGBA_12X12:
                case Format.ASTC_SRGBA_12X12:
                  return {
                    width: 12,
                    height: 12
                  };
                default:
                  return {
                    width: 1,
                    height: 1
                  };
              }
            }
            function alignTo(size, alignment) {
              return ceil(size / alignment) * alignment;
            }

            var defines = /*#__PURE__*/Object.freeze({
                __proto__: null,
                get API () { return API; },
                get AccessFlagBit () { return AccessFlagBit; },
                get Address () { return Address; },
                Attribute: Attribute,
                get AttributeName () { return AttributeName; },
                get BarrierType () { return BarrierType; },
                BindingMappingInfo: BindingMappingInfo,
                get BlendFactor () { return BlendFactor; },
                get BlendOp () { return BlendOp; },
                BufferBarrierInfo: BufferBarrierInfo,
                get BufferFlagBit () { return BufferFlagBit; },
                BufferInfo: BufferInfo,
                BufferTextureCopy: BufferTextureCopy,
                get BufferUsageBit () { return BufferUsageBit; },
                BufferViewInfo: BufferViewInfo,
                get ClearFlagBit () { return ClearFlagBit; },
                Color: Color,
                ColorAttachment: ColorAttachment,
                get ColorMask () { return ColorMask; },
                CommandBufferInfo: CommandBufferInfo,
                get CommandBufferType () { return CommandBufferType; },
                get ComparisonFunc () { return ComparisonFunc; },
                get CullMode () { return CullMode; },
                DESCRIPTOR_BUFFER_TYPE: DESCRIPTOR_BUFFER_TYPE,
                DESCRIPTOR_DYNAMIC_TYPE: DESCRIPTOR_DYNAMIC_TYPE,
                DESCRIPTOR_SAMPLER_TYPE: DESCRIPTOR_SAMPLER_TYPE,
                DESCRIPTOR_STORAGE_BUFFER_TYPE: DESCRIPTOR_STORAGE_BUFFER_TYPE,
                DRAW_INFO_SIZE: DRAW_INFO_SIZE,
                DepthStencilAttachment: DepthStencilAttachment,
                DescriptorSetInfo: DescriptorSetInfo,
                DescriptorSetLayoutBinding: DescriptorSetLayoutBinding,
                DescriptorSetLayoutInfo: DescriptorSetLayoutInfo,
                get DescriptorType () { return DescriptorType; },
                DeviceCaps: DeviceCaps,
                DeviceInfo: DeviceInfo,
                DeviceOptions: DeviceOptions,
                DispatchInfo: DispatchInfo,
                DrawInfo: DrawInfo,
                get DynamicStateFlagBit () { return DynamicStateFlagBit; },
                DynamicStates: DynamicStates,
                DynamicStencilStates: DynamicStencilStates,
                Extent: Extent,
                get Feature () { return Feature; },
                get Filter () { return Filter; },
                get Format () { return Format; },
                get FormatFeatureBit () { return FormatFeatureBit; },
                FormatInfo: FormatInfo,
                FormatInfos: FormatInfos,
                FormatSize: FormatSize,
                FormatSurfaceSize: FormatSurfaceSize,
                get FormatType () { return FormatType; },
                FramebufferInfo: FramebufferInfo,
                GFXObject: GFXObject,
                GeneralBarrierInfo: GeneralBarrierInfo,
                GetTypeSize: GetTypeSize,
                IndirectBuffer: IndirectBuffer,
                InputAssemblerInfo: InputAssemblerInfo,
                InputState: InputState,
                IsPowerOf2: IsPowerOf2,
                get LoadOp () { return LoadOp; },
                MarkerInfo: MarkerInfo,
                get MemoryAccessBit () { return MemoryAccessBit; },
                MemoryStatus: MemoryStatus,
                get MemoryUsageBit () { return MemoryUsageBit; },
                get ObjectType () { return ObjectType; },
                Offset: Offset,
                get PassType () { return PassType; },
                get PipelineBindPoint () { return PipelineBindPoint; },
                PipelineLayoutInfo: PipelineLayoutInfo,
                get PolygonMode () { return PolygonMode; },
                get PrimitiveMode () { return PrimitiveMode; },
                QueryPoolInfo: QueryPoolInfo,
                get QueryType () { return QueryType; },
                QueueInfo: QueueInfo,
                get QueueType () { return QueueType; },
                Rect: Rect,
                RenderPassInfo: RenderPassInfo,
                get ResolveMode () { return ResolveMode; },
                ResourceRange: ResourceRange,
                get SampleCount () { return SampleCount; },
                get SampleType () { return SampleType; },
                SamplerInfo: SamplerInfo,
                get ShadeModel () { return ShadeModel; },
                ShaderInfo: ShaderInfo,
                ShaderStage: ShaderStage,
                get ShaderStageFlagBit () { return ShaderStageFlagBit; },
                Size: Size,
                get Status () { return Status; },
                get StencilFace () { return StencilFace; },
                get StencilOp () { return StencilOp; },
                get StoreOp () { return StoreOp; },
                SubpassDependency: SubpassDependency,
                SubpassInfo: SubpassInfo,
                get SurfaceTransform () { return SurfaceTransform; },
                SwapchainInfo: SwapchainInfo,
                TextureBarrierInfo: TextureBarrierInfo,
                TextureBlit: TextureBlit,
                TextureCopy: TextureCopy,
                get TextureFlagBit () { return TextureFlagBit; },
                TextureInfo: TextureInfo,
                TextureSubresLayers: TextureSubresLayers,
                TextureSubresRange: TextureSubresRange,
                get TextureType () { return TextureType; },
                get TextureUsageBit () { return TextureUsageBit; },
                TextureViewInfo: TextureViewInfo,
                get Type () { return Type; },
                Uniform: Uniform,
                UniformBlock: UniformBlock,
                UniformInputAttachment: UniformInputAttachment,
                UniformSampler: UniformSampler,
                UniformSamplerTexture: UniformSamplerTexture,
                UniformStorageBuffer: UniformStorageBuffer,
                UniformStorageImage: UniformStorageImage,
                UniformTexture: UniformTexture,
                get ViewDimension () { return ViewDimension; },
                Viewport: Viewport,
                get VsyncMode () { return VsyncMode; },
                alignTo: alignTo,
                formatAlignment: formatAlignment,
                getTypedArrayConstructor: getTypedArrayConstructor
            });
            exports("H", defines);

            const PipelineState = exports("b7", gfx.PipelineState);
            const PipelineStateInfo = exports("I", gfx.PipelineStateInfo);

            class Device {
              constructor() {
                this._gfxAPI = API.UNKNOWN;
                this._renderer = '';
                this._vendor = '';
                this._features = new Array(Feature.COUNT);
                this._formatFeatures = new Array(Format.COUNT);
                this._queue = null;
                this._cmdBuff = null;
                this._numDrawCalls = 0;
                this._numInstances = 0;
                this._numTris = 0;
                this._memoryStatus = new MemoryStatus();
                this._caps = new DeviceCaps();
                this._bindingMappingInfo = new BindingMappingInfo();
                this._samplers = new Map();
                this._generalBarrierss = new Map();
                this._textureBarriers = new Map();
                this._bufferBarriers = new Map();
                this._swapchainFormat = Format.RGBA8;
              }
              get gfxAPI() {
                return this._gfxAPI;
              }
              get queue() {
                return this._queue;
              }
              get commandBuffer() {
                return this._cmdBuff;
              }
              get swapchainFormat() {
                return this._swapchainFormat;
              }
              get renderer() {
                return this._renderer;
              }
              get vendor() {
                return this._vendor;
              }
              get numDrawCalls() {
                return this._numDrawCalls;
              }
              get numInstances() {
                return this._numInstances;
              }
              get numTris() {
                return this._numTris;
              }
              get memoryStatus() {
                return this._memoryStatus;
              }
              get capabilities() {
                return this._caps;
              }
              get bindingMappingInfo() {
                return this._bindingMappingInfo;
              }
              hasFeature(feature) {
                return this._features[feature];
              }
              getFormatFeatures(format) {
                return this._formatFeatures[format];
              }
              enableAutoBarrier(en) {}
              getMaxSampleCount(format, usage, flags) {
                return SampleCount.X1;
              }
            } exports("G", Device);
            Device.canvas = undefined;

        })
    };
}));
