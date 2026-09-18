System.register("q-bundled:///fs/cocos/gfx/webgl/webgl-commands.js", ["../../../../virtual/internal%253Aconstants.js", "pal/system-info", "./webgl-define.js", "../base/define.js", "../gl-constants.js", "../../core/platform/debug.js", "../../core/global-exports.js", "../../../pal/system-info/enum-type/index.js"], function (_export, _context) {
  "use strict";

  var BYTEDANCE, systemInfo, WebGLEXT, BufferUsageBit, ColorMask, CullMode, Format, Rect, FormatInfos, FormatSize, LoadOp, MemoryUsageBit, ShaderStageFlagBit, UniformSamplerTexture, TextureFlagBit, TextureType, Type, DynamicStateFlagBit, Extent, getTypedArrayConstructor, formatAlignment, Offset, alignTo, WebGLConstants, assertID, debugID, error, errorID, cclegacy, OS, max, min, WebGLCmpFuncs, WebGLStencilOps, WebGLBlendOps, WebGLBlendFactors, gfxStateCache, realRenderArea, stagingBuffer;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); } /*
                                                                                                                                                                                                                                                                                                                                                                                             Copyright (c) 2020-2023 Xiamen Yaji Software Co., Ltd.
                                                                                                                                                                                                                                                                                                                                                                                            
                                                                                                                                                                                                                                                                                                                                                                                             https://www.cocos.com/
                                                                                                                                                                                                                                                                                                                                                                                            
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
                                                                                                                                                                                                                                                                                                                                                                                            */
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
  function WebGLCmdFuncCreateBuffer(device, gpuBuffer) {
    var gl = device.gl,
      stateCache = device.stateCache;
    var glUsage = gpuBuffer.memUsage & MemoryUsageBit.HOST ? WebGLConstants.DYNAMIC_DRAW : WebGLConstants.STATIC_DRAW;
    if (gpuBuffer.usage & BufferUsageBit.VERTEX) {
      gpuBuffer.glTarget = WebGLConstants.ARRAY_BUFFER;
      var glBuffer = gl.createBuffer();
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
      var _glBuffer = gl.createBuffer();
      if (_glBuffer) {
        gpuBuffer.glBuffer = _glBuffer;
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
    var gl = device.gl;
    var cache = device.stateCache;
    if (gpuBuffer.glBuffer) {
      // Firefox 75+ implicitly unbind whatever buffer there was on the slot sometimes
      // can be reproduced in the static batching scene at https://github.com/cocos-creator/test-cases-3d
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
        default:
      }
      gl.deleteBuffer(gpuBuffer.glBuffer);
      gpuBuffer.glBuffer = null;
    }
  }
  function WebGLCmdFuncResizeBuffer(device, gpuBuffer) {
    var gl = device.gl,
      stateCache = device.stateCache;
    var glUsage = gpuBuffer.memUsage & MemoryUsageBit.HOST ? WebGLConstants.DYNAMIC_DRAW : WebGLConstants.STATIC_DRAW;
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
      var drawInfos = buffer.drawInfos;
      for (var i = 0; i < drawInfos.length; ++i) {
        gpuBuffer.indirects.setDrawInfo(offset + i, drawInfos[i]);
      }
    } else {
      var buff = buffer;
      var gl = device.gl,
        stateCache = device.stateCache;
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
        // Fix performance issue on iOS.
        // TODO(zhouzhenglong): glBufferSubData is faster than glBufferData in most cases.
        // We should use multiple buffers to avoid stall (cpu write conflicts with gpu read).
        // Before that, we will use glBufferData instead of glBufferSubData.
        gl.bufferData(gpuBuffer.glTarget, buff, gl.DYNAMIC_DRAW);
      } else if (size === buff.byteLength) {
        gl.bufferSubData(gpuBuffer.glTarget, offset, buff);
      } else {
        gl.bufferSubData(gpuBuffer.glTarget, offset, buff.slice(0, size));
      }
    }
  }
  function WebGLCmdFuncCreateTexture(device, gpuTexture) {
    var gl = device.gl,
      stateCache = device.stateCache;
    gpuTexture.glFormat = gpuTexture.glInternalFmt = GFXFormatToWebGLFormat(gpuTexture.format, gl);
    gpuTexture.glType = GFXFormatToWebGLType(gpuTexture.format, gl);
    var w = gpuTexture.width;
    var h = gpuTexture.height;
    switch (gpuTexture.type) {
      case TextureType.TEX2D:
        {
          gpuTexture.glTarget = WebGLConstants.TEXTURE_2D;
          var maxSize = max(w, h);
          if (maxSize > device.capabilities.maxTextureSize) {
            errorID(9100, maxSize, device.capabilities.maxTextureSize);
          }
          // TODO: The system bug in the TikTok mini-game; once they fix it, a rollback will be necessary.
          if (!device.textureExclusive[gpuTexture.format] && (!device.extensions.WEBGL_depth_texture || BYTEDANCE) && FormatInfos[gpuTexture.format].hasDepth) {
            gpuTexture.glInternalFmt = GFXFormatToWebGLInternalFormat(gpuTexture.format, gl);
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
              var glTexUnit = stateCache.glTexUnits[stateCache.texUnit];
              if (glTexUnit.glTexture !== gpuTexture.glTexture) {
                gl.bindTexture(WebGLConstants.TEXTURE_2D, gpuTexture.glTexture);
                glTexUnit.glTexture = gpuTexture.glTexture;
              }
              if (FormatInfos[gpuTexture.format].isCompressed) {
                for (var i = 0; i < gpuTexture.mipLevel; ++i) {
                  var imgSize = FormatSize(gpuTexture.format, w, h, 1);
                  var view = new Uint8Array(imgSize);
                  gl.compressedTexImage2D(WebGLConstants.TEXTURE_2D, i, gpuTexture.glInternalFmt, w, h, 0, view);
                  w = max(1, w >> 1);
                  h = max(1, h >> 1);
                }
              } else {
                for (var _i = 0; _i < gpuTexture.mipLevel; ++_i) {
                  gl.texImage2D(WebGLConstants.TEXTURE_2D, _i, gpuTexture.glInternalFmt, w, h, 0, gpuTexture.glFormat, gpuTexture.glType, null);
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
          var _maxSize = max(w, h);
          if (_maxSize > device.capabilities.maxCubeMapTextureSize) {
            errorID(9100, _maxSize, device.capabilities.maxTextureSize);
          }
          gpuTexture.glTexture = gl.createTexture();
          if (gpuTexture.size > 0) {
            var _glTexUnit = stateCache.glTexUnits[stateCache.texUnit];
            if (_glTexUnit.glTexture !== gpuTexture.glTexture) {
              gl.bindTexture(WebGLConstants.TEXTURE_CUBE_MAP, gpuTexture.glTexture);
              _glTexUnit.glTexture = gpuTexture.glTexture;
            }
            if (FormatInfos[gpuTexture.format].isCompressed) {
              for (var f = 0; f < 6; ++f) {
                w = gpuTexture.width;
                h = gpuTexture.height;
                for (var _i2 = 0; _i2 < gpuTexture.mipLevel; ++_i2) {
                  var _imgSize = FormatSize(gpuTexture.format, w, h, 1);
                  var _view = new Uint8Array(_imgSize);
                  gl.compressedTexImage2D(WebGLConstants.TEXTURE_CUBE_MAP_POSITIVE_X + f, _i2, gpuTexture.glInternalFmt, w, h, 0, _view);
                  w = max(1, w >> 1);
                  h = max(1, h >> 1);
                }
              }
            } else {
              for (var _f = 0; _f < 6; ++_f) {
                w = gpuTexture.width;
                h = gpuTexture.height;
                for (var _i3 = 0; _i3 < gpuTexture.mipLevel; ++_i3) {
                  gl.texImage2D(WebGLConstants.TEXTURE_CUBE_MAP_POSITIVE_X + _f, _i3, gpuTexture.glInternalFmt, w, h, 0, gpuTexture.glFormat, gpuTexture.glType, null);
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
    var gl = device.gl,
      stateCache = device.stateCache;
    if (gpuTexture.glTexture) {
      var glTexUnits = stateCache.glTexUnits;
      var texUnit = stateCache.texUnit;
      gl.deleteTexture(gpuTexture.glTexture);
      for (var i = 0; i < glTexUnits.length; i++) {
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
      var glRenderbuffer = stateCache.glRenderbuffer;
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
    var gl = device.gl,
      stateCache = device.stateCache;
    var w = gpuTexture.width;
    var h = gpuTexture.height;
    switch (gpuTexture.type) {
      case TextureType.TEX2D:
        {
          gpuTexture.glTarget = WebGLConstants.TEXTURE_2D;
          var maxSize = max(w, h);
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
            var glTexUnit = stateCache.glTexUnits[stateCache.texUnit];
            if (glTexUnit.glTexture !== gpuTexture.glTexture) {
              gl.bindTexture(WebGLConstants.TEXTURE_2D, gpuTexture.glTexture);
              glTexUnit.glTexture = gpuTexture.glTexture;
            }
            if (FormatInfos[gpuTexture.format].isCompressed) {
              for (var i = 0; i < gpuTexture.mipLevel; ++i) {
                var imgSize = FormatSize(gpuTexture.format, w, h, 1);
                var view = new Uint8Array(imgSize);
                gl.compressedTexImage2D(WebGLConstants.TEXTURE_2D, i, gpuTexture.glInternalFmt, w, h, 0, view);
                w = max(1, w >> 1);
                h = max(1, h >> 1);
              }
            } else {
              for (var _i4 = 0; _i4 < gpuTexture.mipLevel; ++_i4) {
                gl.texImage2D(WebGLConstants.TEXTURE_2D, _i4, gpuTexture.glInternalFmt, w, h, 0, gpuTexture.glFormat, gpuTexture.glType, null);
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
          var _maxSize2 = max(w, h);
          if (_maxSize2 > device.capabilities.maxCubeMapTextureSize) {
            errorID(9100, _maxSize2, device.capabilities.maxTextureSize);
          }
          var _glTexUnit2 = stateCache.glTexUnits[stateCache.texUnit];
          if (_glTexUnit2.glTexture !== gpuTexture.glTexture) {
            gl.bindTexture(WebGLConstants.TEXTURE_CUBE_MAP, gpuTexture.glTexture);
            _glTexUnit2.glTexture = gpuTexture.glTexture;
          }
          if (FormatInfos[gpuTexture.format].isCompressed) {
            for (var f = 0; f < 6; ++f) {
              w = gpuTexture.width;
              h = gpuTexture.height;
              for (var _i5 = 0; _i5 < gpuTexture.mipLevel; ++_i5) {
                var _imgSize2 = FormatSize(gpuTexture.format, w, h, 1);
                var _view2 = new Uint8Array(_imgSize2);
                gl.compressedTexImage2D(WebGLConstants.TEXTURE_CUBE_MAP_POSITIVE_X + f, _i5, gpuTexture.glInternalFmt, w, h, 0, _view2);
                w = max(1, w >> 1);
                h = max(1, h >> 1);
              }
            }
          } else {
            for (var _f2 = 0; _f2 < 6; ++_f2) {
              w = gpuTexture.width;
              h = gpuTexture.height;
              for (var _i6 = 0; _i6 < gpuTexture.mipLevel; ++_i6) {
                gl.texImage2D(WebGLConstants.TEXTURE_CUBE_MAP_POSITIVE_X + _f2, _i6, gpuTexture.glInternalFmt, w, h, 0, gpuTexture.glFormat, gpuTexture.glType, null);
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
    for (var i = 0; i < gpuFramebuffer.gpuColorTextures.length; ++i) {
      var tex = gpuFramebuffer.gpuColorTextures[i];
      if (tex.isSwapchainTexture) {
        gpuFramebuffer.isOffscreen = false;
        return;
      }
    }
    var gl = device.gl,
      stateCache = device.stateCache;
    var attachments = [];
    var glFramebuffer = gl.createFramebuffer();
    if (glFramebuffer) {
      gpuFramebuffer.glFramebuffer = glFramebuffer;
      if (stateCache.glFramebuffer !== gpuFramebuffer.glFramebuffer) {
        gl.bindFramebuffer(WebGLConstants.FRAMEBUFFER, gpuFramebuffer.glFramebuffer);
      }
      for (var _i7 = 0; _i7 < gpuFramebuffer.gpuColorTextures.length; ++_i7) {
        var gpuTexture = gpuFramebuffer.gpuColorTextures[_i7];
        if (gpuTexture) {
          if (gpuTexture.glTexture) {
            gl.framebufferTexture2D(WebGLConstants.FRAMEBUFFER, WebGLConstants.COLOR_ATTACHMENT0 + _i7, gpuTexture.glTarget, gpuTexture.glTexture, 0); // level must be 0
          } else {
            gl.framebufferRenderbuffer(WebGLConstants.FRAMEBUFFER, WebGLConstants.COLOR_ATTACHMENT0 + _i7, WebGLConstants.RENDERBUFFER, gpuTexture.glRenderbuffer);
          }
          attachments.push(WebGLConstants.COLOR_ATTACHMENT0 + _i7);
          gpuFramebuffer.width = min(gpuFramebuffer.width, gpuTexture.width);
          gpuFramebuffer.height = min(gpuFramebuffer.height, gpuTexture.height);
        }
      }
      var dst = gpuFramebuffer.gpuDepthStencilTexture;
      if (dst) {
        var glAttachment = FormatInfos[dst.format].hasStencil ? WebGLConstants.DEPTH_STENCIL_ATTACHMENT : WebGLConstants.DEPTH_ATTACHMENT;
        if (dst.glTexture) {
          gl.framebufferTexture2D(WebGLConstants.FRAMEBUFFER, glAttachment, dst.glTarget, dst.glTexture, 0); // level must be 0
        } else {
          gl.framebufferRenderbuffer(WebGLConstants.FRAMEBUFFER, glAttachment, WebGLConstants.RENDERBUFFER, dst.glRenderbuffer);
        }
        gpuFramebuffer.width = min(gpuFramebuffer.width, dst.width);
        gpuFramebuffer.height = min(gpuFramebuffer.height, dst.height);
      }
      if (device.extensions.WEBGL_draw_buffers) {
        device.extensions.WEBGL_draw_buffers.drawBuffersWEBGL(attachments);
      }
      var status = gl.checkFramebufferStatus(WebGLConstants.FRAMEBUFFER);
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
          default:
        }
      }
      if (stateCache.glFramebuffer !== gpuFramebuffer.glFramebuffer) {
        gl.bindFramebuffer(WebGLConstants.FRAMEBUFFER, stateCache.glFramebuffer);
      }
    }
  }
  function WebGLCmdFuncDestroyFramebuffer(device, gpuFramebuffer) {
    var gl = device.gl,
      stateCache = device.stateCache;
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
    var gl = device.gl,
      stateCache = device.stateCache;
    var _loop = function _loop() {
        var gpuStage = gpuShader.gpuStages[k];
        var glShaderType = 0;
        var shaderTypeStr = '';
        var lineNumber = 1;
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
              return {
                v: void 0
              };
            }
        }
        var glShader = gl.createShader(glShaderType);
        if (glShader) {
          gpuStage.glShader = glShader;
          gl.shaderSource(gpuStage.glShader, gpuStage.source);
          gl.compileShader(gpuStage.glShader);
          if (!gl.getShaderParameter(gpuStage.glShader, WebGLConstants.COMPILE_STATUS)) {
            errorID(16323, shaderTypeStr, gpuShader.name);
            errorID(16324, gpuStage.source.replace(/^|\n/g, function () {
              return "\n" + lineNumber++ + " ";
            }));
            error(gl.getShaderInfoLog(gpuStage.glShader));
            for (var l = 0; l < gpuShader.gpuStages.length; l++) {
              var stage = gpuShader.gpuStages[k];
              if (stage.glShader) {
                gl.deleteShader(stage.glShader);
                stage.glShader = null;
              }
            }
            return {
              v: void 0
            };
          }
        }
      },
      _ret;
    for (var k = 0; k < gpuShader.gpuStages.length; k++) {
      _ret = _loop();
      if (_ret) return _ret.v;
    }
    var glProgram = gl.createProgram();
    if (!glProgram) {
      return;
    }
    gpuShader.glProgram = glProgram;

    // link program
    for (var _k = 0; _k < gpuShader.gpuStages.length; _k++) {
      var gpuStage = gpuShader.gpuStages[_k];
      gl.attachShader(gpuShader.glProgram, gpuStage.glShader);
    }
    gl.linkProgram(gpuShader.glProgram);

    // detach & delete immediately
    if (device.extensions.destroyShadersImmediately) {
      for (var _k2 = 0; _k2 < gpuShader.gpuStages.length; _k2++) {
        var _gpuStage = gpuShader.gpuStages[_k2];
        if (_gpuStage.glShader) {
          gl.detachShader(gpuShader.glProgram, _gpuStage.glShader);
          gl.deleteShader(_gpuStage.glShader);
          _gpuStage.glShader = null;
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

    // parse inputs
    var activeAttribCount = gl.getProgramParameter(gpuShader.glProgram, WebGLConstants.ACTIVE_ATTRIBUTES);
    gpuShader.glInputs = new Array(activeAttribCount);
    for (var i = 0; i < activeAttribCount; ++i) {
      var attribInfo = gl.getActiveAttrib(gpuShader.glProgram, i);
      if (attribInfo) {
        var attribType = attribInfo.type,
          attribName = attribInfo.name,
          attribSize = attribInfo.size;
        var varName = void 0;
        var nameOffset = attribName.indexOf('[');
        if (nameOffset !== -1) {
          varName = attribName.substring(0, nameOffset);
        } else {
          varName = attribName;
        }
        var glLoc = gl.getAttribLocation(gpuShader.glProgram, varName);
        var gfxType = WebGLTypeToGFXType(attribType, gl);
        var stride = WebGLGetTypeSize(attribType, gl);
        gpuShader.glInputs[i] = {
          binding: glLoc,
          name: varName,
          type: gfxType,
          stride: stride,
          count: attribSize,
          size: stride * attribSize,
          glType: attribType,
          glLoc: glLoc
        };
      }
    }

    // create uniform blocks
    if (gpuShader.blocks.length > 0) {
      gpuShader.glBlocks = new Array(gpuShader.blocks.length);
      for (var _i8 = 0; _i8 < gpuShader.blocks.length; ++_i8) {
        var block = gpuShader.blocks[_i8];
        var glBlock = {
          set: block.set,
          binding: block.binding,
          name: block.name,
          size: 0,
          glUniforms: new Array(block.members.length),
          glActiveUniforms: []
        };
        gpuShader.glBlocks[_i8] = glBlock;
        for (var u = 0; u < block.members.length; ++u) {
          var uniform = block.members[u];
          var glType = GFXTypeToWebGLType(uniform.type, gl);
          var _stride = WebGLGetTypeSize(glType, gl);
          var size = _stride * uniform.count;
          glBlock.glUniforms[u] = {
            binding: -1,
            name: uniform.name,
            type: uniform.type,
            stride: _stride,
            count: uniform.count,
            size: size,
            offset: 0,
            glType: glType,
            glLoc: null,
            array: null
          };
        }
      }
    }

    // WebGL doesn't support Framebuffer Fetch
    for (var _i9 = 0; _i9 < gpuShader.subpassInputs.length; ++_i9) {
      var subpassInput = gpuShader.subpassInputs[_i9];
      gpuShader.samplerTextures.push(new UniformSamplerTexture(subpassInput.set, subpassInput.binding, subpassInput.name, Type.SAMPLER2D, subpassInput.count));
    }

    // create uniform sampler textures
    if (gpuShader.samplerTextures.length > 0) {
      gpuShader.glSamplerTextures = new Array(gpuShader.samplerTextures.length);
      for (var _i10 = 0; _i10 < gpuShader.samplerTextures.length; ++_i10) {
        var sampler = gpuShader.samplerTextures[_i10];
        gpuShader.glSamplerTextures[_i10] = {
          set: sampler.set,
          binding: sampler.binding,
          name: sampler.name,
          type: sampler.type,
          count: sampler.count,
          units: [],
          glUnits: null,
          glType: GFXTypeToWebGLType(sampler.type, gl),
          glLoc: null
        };
      }
    }

    // parse uniforms
    var activeUniformCount = gl.getProgramParameter(gpuShader.glProgram, WebGLConstants.ACTIVE_UNIFORMS);
    for (var _i11 = 0; _i11 < activeUniformCount; ++_i11) {
      var uniformInfo = gl.getActiveUniform(gpuShader.glProgram, _i11);
      if (uniformInfo) {
        var isSampler = uniformInfo.type === WebGLConstants.SAMPLER_2D || uniformInfo.type === WebGLConstants.SAMPLER_CUBE;
        if (!isSampler) {
          var _glLoc = gl.getUniformLocation(gpuShader.glProgram, uniformInfo.name);
          if (device.extensions.isLocationActive(_glLoc)) {
            var _varName = void 0;
            var _nameOffset = uniformInfo.name.indexOf('[');
            if (_nameOffset !== -1) {
              _varName = uniformInfo.name.substring(0, _nameOffset);
            } else {
              _varName = uniformInfo.name;
            }

            // build uniform block mapping
            for (var j = 0; j < gpuShader.glBlocks.length; j++) {
              var _glBlock = gpuShader.glBlocks[j];
              for (var _k3 = 0; _k3 < _glBlock.glUniforms.length; _k3++) {
                var glUniform = _glBlock.glUniforms[_k3];
                if (glUniform.name === _varName) {
                  glUniform.glLoc = _glLoc;
                  glUniform.count = uniformInfo.size;
                  glUniform.size = glUniform.stride * glUniform.count;
                  glUniform.array = new (GFXTypeToTypedArrayCtor(glUniform.type))(glUniform.size / 4);
                  _glBlock.glActiveUniforms.push(glUniform);
                  break;
                }
              }
            }
          }
        }
      }
    }

    // calculate offset & size
    // WARNING: we can't handle inactive uniform arrays with wrong input sizes
    // and there is no way to detect that for now
    for (var _j = 0; _j < gpuShader.glBlocks.length; _j++) {
      var _glBlock2 = gpuShader.glBlocks[_j];
      for (var _k4 = 0; _k4 < _glBlock2.glUniforms.length; _k4++) {
        var _glUniform = _glBlock2.glUniforms[_k4];
        _glUniform.offset = _glBlock2.size / 4;
        _glBlock2.size += _glUniform.size;
      }
    }

    // texture unit index mapping optimization
    var glActiveSamplers = [];
    var glActiveSamplerLocations = [];
    var bindingMappings = device.bindingMappings,
      capabilities = device.capabilities;
    var texUnitCacheMap = device.stateCache.texUnitCacheMap;
    var maxTextureUnits = capabilities.maxTextureUnits;
    if (!(cclegacy.rendering && cclegacy.rendering.enableEffectImport)) {
      var flexibleSetBaseOffset = 0;
      for (var _i12 = 0; _i12 < gpuShader.blocks.length; ++_i12) {
        if (gpuShader.blocks[_i12].set === bindingMappings.flexibleSet) {
          flexibleSetBaseOffset++;
        }
      }
      var arrayOffset = 0;
      for (var _i13 = 0; _i13 < gpuShader.samplerTextures.length; ++_i13) {
        var _sampler = gpuShader.samplerTextures[_i13];
        var _glLoc2 = gl.getUniformLocation(gpuShader.glProgram, _sampler.name);
        if (device.extensions.isLocationActive(_glLoc2)) {
          glActiveSamplers.push(gpuShader.glSamplerTextures[_i13]);
          glActiveSamplerLocations.push(_glLoc2);
        }
        if (texUnitCacheMap[_sampler.name] === undefined) {
          var binding = _sampler.binding + bindingMappings.samplerTextureOffsets[_sampler.set] + arrayOffset;
          if (_sampler.set === bindingMappings.flexibleSet) {
            binding -= flexibleSetBaseOffset;
          }
          texUnitCacheMap[_sampler.name] = binding % maxTextureUnits;
          arrayOffset += _sampler.count - 1;
        }
      }
    } else {
      for (var _i14 = 0; _i14 < gpuShader.samplerTextures.length; ++_i14) {
        var _sampler2 = gpuShader.samplerTextures[_i14];
        var _glLoc3 = gl.getUniformLocation(gpuShader.glProgram, _sampler2.name);
        if (device.extensions.isLocationActive(_glLoc3)) {
          glActiveSamplers.push(gpuShader.glSamplerTextures[_i14]);
          glActiveSamplerLocations.push(_glLoc3);
        }
        if (texUnitCacheMap[_sampler2.name] === undefined) {
          texUnitCacheMap[_sampler2.name] = _sampler2.flattened % maxTextureUnits;
        }
      }
    }
    if (glActiveSamplers.length) {
      var usedTexUnits = [];
      // try to reuse existing mappings first
      for (var _i15 = 0; _i15 < glActiveSamplers.length; ++_i15) {
        var glSampler = glActiveSamplers[_i15];
        var cachedUnit = texUnitCacheMap[glSampler.name];
        if (cachedUnit !== undefined) {
          glSampler.glLoc = glActiveSamplerLocations[_i15];
          for (var t = 0; t < glSampler.count; ++t) {
            while (usedTexUnits[cachedUnit]) {
              cachedUnit = (cachedUnit + 1) % maxTextureUnits;
            }
            glSampler.units.push(cachedUnit);
            usedTexUnits[cachedUnit] = true;
          }
        }
      }
      // fill in the rest sequencially
      var unitIdx = 0;
      for (var _i16 = 0; _i16 < glActiveSamplers.length; ++_i16) {
        var _glSampler = glActiveSamplers[_i16];
        if (!device.extensions.isLocationActive(_glSampler.glLoc)) {
          _glSampler.glLoc = glActiveSamplerLocations[_i16];
          for (var _t = 0; _t < _glSampler.count; ++_t) {
            while (usedTexUnits[unitIdx]) {
              unitIdx = (unitIdx + 1) % maxTextureUnits;
            }
            if (texUnitCacheMap[_glSampler.name] === undefined) {
              texUnitCacheMap[_glSampler.name] = unitIdx;
            }
            _glSampler.units.push(unitIdx);
            usedTexUnits[unitIdx] = true;
          }
        }
      }
      if (stateCache.glProgram !== gpuShader.glProgram) {
        gl.useProgram(gpuShader.glProgram);
      }
      for (var _i17 = 0; _i17 < glActiveSamplers.length; _i17++) {
        var _glSampler2 = glActiveSamplers[_i17];
        _glSampler2.glUnits = new Int32Array(_glSampler2.units);
        gl.uniform1iv(_glSampler2.glLoc, _glSampler2.glUnits);
      }
      if (stateCache.glProgram !== gpuShader.glProgram) {
        gl.useProgram(stateCache.glProgram);
      }
    }

    // strip out the inactive ones
    for (var _i18 = 0; _i18 < gpuShader.glBlocks.length;) {
      if (gpuShader.glBlocks[_i18].glActiveUniforms.length) {
        _i18++;
      } else {
        gpuShader.glBlocks[_i18] = gpuShader.glBlocks[gpuShader.glBlocks.length - 1];
        gpuShader.glBlocks.length--;
      }
    }
    gpuShader.glSamplerTextures = glActiveSamplers;
  }
  function WebGLCmdFuncDestroyShader(device, gpuShader) {
    if (gpuShader.glProgram) {
      var gl = device.gl,
        stateCache = device.stateCache;
      if (!device.extensions.destroyShadersImmediately) {
        for (var k = 0; k < gpuShader.gpuStages.length; k++) {
          var gpuStage = gpuShader.gpuStages[k];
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
    var gl = device.gl;
    gpuInputAssembler.glAttribs = new Array(gpuInputAssembler.attributes.length);
    var offsets = [0, 0, 0, 0, 0, 0, 0, 0];
    for (var i = 0; i < gpuInputAssembler.attributes.length; ++i) {
      var attrib = gpuInputAssembler.attributes[i];
      var attribFormat = attrib.format,
        attribIsNormalized = attrib.isNormalized,
        attribIsInstanced = attrib.isInstanced;
      var stream = attrib.stream !== undefined ? attrib.stream : 0;
      var gpuBuffer = gpuInputAssembler.gpuVertexBuffers[stream];
      var glType = GFXFormatToWebGLType(attribFormat, gl);
      var size = FormatInfos[attribFormat].size;
      gpuInputAssembler.glAttribs[i] = {
        name: attrib.name,
        glBuffer: gpuBuffer.glBuffer,
        glType: glType,
        size: size,
        count: FormatInfos[attribFormat].count,
        stride: gpuBuffer.stride,
        componentCount: WebGLGetComponentCount(glType, gl),
        isNormalized: attribIsNormalized !== undefined ? attribIsNormalized : false,
        isInstanced: attribIsInstanced !== undefined ? attribIsInstanced : false,
        offset: offsets[stream]
      };
      offsets[stream] += size;
    }
  }
  function WebGLCmdFuncDestroyInputAssembler(device, gpuInputAssembler) {
    var stateCache = device.stateCache;
    var it = gpuInputAssembler.glVAOs.values();
    var res = it.next();
    var OES_vertex_array_object = device.extensions.OES_vertex_array_object;
    var glVAO = stateCache.glVAO;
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
  function WebGLCmdFuncBeginRenderPass(device, gpuRenderPass, gpuFramebuffer, renderArea, clearColors, clearDepth, clearStencil) {
    var gl = device.gl;
    var cache = device.stateCache;
    var clears = 0;
    if (gpuFramebuffer) {
      var lodLevel = gpuFramebuffer.lodLevel;
      realRenderArea.x = renderArea.x << lodLevel;
      realRenderArea.y = renderArea.y << lodLevel;
      realRenderArea.width = renderArea.width << lodLevel;
      realRenderArea.height = renderArea.height << lodLevel;
    }
    if (gpuFramebuffer && gpuRenderPass) {
      var curGPUFrameBuffer = gpuFramebuffer.glFramebuffer;
      var realRenderAreaX = realRenderArea.x,
        realRenderAreaY = realRenderArea.y,
        realRenderAreaWidth = realRenderArea.width,
        realRenderAreaHeight = realRenderArea.height;
      if (cache.glFramebuffer !== curGPUFrameBuffer) {
        gl.bindFramebuffer(WebGLConstants.FRAMEBUFFER, curGPUFrameBuffer);
        cache.glFramebuffer = curGPUFrameBuffer;
      }
      var cacheViewport = cache.viewport;
      if (cacheViewport.left !== realRenderAreaX || cacheViewport.top !== realRenderAreaY || cacheViewport.width !== realRenderAreaWidth || cacheViewport.height !== realRenderAreaHeight) {
        gl.viewport(realRenderAreaX, realRenderAreaY, realRenderAreaWidth, realRenderAreaHeight);
        cacheViewport.left = realRenderAreaX;
        cacheViewport.top = realRenderAreaY;
        cacheViewport.width = realRenderAreaWidth;
        cacheViewport.height = realRenderAreaHeight;
      }
      var cacheScissorRect = cache.scissorRect;
      if (cacheScissorRect.x !== realRenderAreaX || cacheScissorRect.y !== realRenderAreaY || cacheScissorRect.width !== realRenderAreaWidth || cacheScissorRect.height !== realRenderAreaHeight) {
        gl.scissor(realRenderAreaX, realRenderAreaY, realRenderAreaWidth, realRenderAreaHeight);
        cacheScissorRect.x = realRenderAreaX;
        cacheScissorRect.y = realRenderAreaY;
        cacheScissorRect.width = realRenderAreaWidth;
        cacheScissorRect.height = realRenderAreaHeight;
      }

      // const invalidateAttachments: GLenum[] = [];
      var clearCount = clearColors.length;
      if (!device.extensions.WEBGL_draw_buffers) {
        clearCount = 1;
      }
      var cacheDSS = cache.dss;
      for (var j = 0; j < clearCount; ++j) {
        var colorAttachment = gpuRenderPass.colorAttachments[j];
        if (colorAttachment.format !== Format.UNKNOWN) {
          switch (colorAttachment.loadOp) {
            case LoadOp.LOAD:
              break;
            // GL default behavior
            case LoadOp.CLEAR:
              {
                if (cache.bs.targets[0].blendColorMask !== ColorMask.ALL) {
                  gl.colorMask(true, true, true, true);
                }
                var clearColor = clearColors[0];
                gl.clearColor(clearColor.x, clearColor.y, clearColor.z, clearColor.w);
                clears |= WebGLConstants.COLOR_BUFFER_BIT;
                break;
              }
            case LoadOp.DISCARD:
              {
                // invalidate the framebuffer
                // invalidateAttachments.push(WebGLConstants.COLOR_ATTACHMENT0 + j);
                break;
              }
            default:
          }
        }
      } // if (curGPURenderPass)

      if (gpuRenderPass.depthStencilAttachment) {
        if (gpuRenderPass.depthStencilAttachment.format !== Format.UNKNOWN) {
          switch (gpuRenderPass.depthStencilAttachment.depthLoadOp) {
            case LoadOp.LOAD:
              break;
            // GL default behavior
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
                // invalidate the framebuffer
                // invalidateAttachments.push(WebGLConstants.DEPTH_ATTACHMENT);
                break;
              }
            default:
          }
          if (FormatInfos[gpuRenderPass.depthStencilAttachment.format].hasStencil) {
            switch (gpuRenderPass.depthStencilAttachment.stencilLoadOp) {
              case LoadOp.LOAD:
                break;
              // GL default behavior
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
                  // invalidate the framebuffer
                  // invalidateAttachments.push(WebGLConstants.STENCIL_ATTACHMENT);
                  break;
                }
              default:
            }
          }
        }
      } // if (gpuRenderPass.depthStencilAttachment)

      /*
      if (invalidateAttachments.length) {
          gl.invalidateFramebuffer(WebGLConstants.FRAMEBUFFER, invalidateAttachments);
      }
      */

      if (clears) {
        gl.clear(clears);
      }

      // restore states
      if (clears & WebGLConstants.COLOR_BUFFER_BIT) {
        var colorMask = cache.bs.targets[0].blendColorMask;
        if (colorMask !== ColorMask.ALL) {
          var r = (colorMask & ColorMask.R) !== ColorMask.NONE;
          var g = (colorMask & ColorMask.G) !== ColorMask.NONE;
          var b = (colorMask & ColorMask.B) !== ColorMask.NONE;
          var a = (colorMask & ColorMask.A) !== ColorMask.NONE;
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
    } // if (gpuFramebuffer)
  }

  function WebGLCmdFuncBindStates(device, gpuPipelineState, gpuInputAssembler, gpuDescriptorSets, dynamicOffsets, dynamicStates) {
    var gl = device.gl;
    var cache = device.stateCache;
    var cacheDSS = cache.dss;
    var cacheBS = cache.bs;
    var gpuShader = gpuPipelineState && gpuPipelineState.gpuShader;
    var isShaderChanged = false;
    var glWrapS;
    var glWrapT;
    var glMinFilter;

    // bind pipeline
    if (gpuPipelineState && gfxStateCache.gpuPipelineState !== gpuPipelineState) {
      gfxStateCache.gpuPipelineState = gpuPipelineState;
      gfxStateCache.glPrimitive = gpuPipelineState.glPrimitive;
      if (gpuPipelineState.gpuShader) {
        var glProgram = gpuPipelineState.gpuShader.glProgram;
        if (cache.glProgram !== glProgram) {
          gl.useProgram(glProgram);
          cache.glProgram = glProgram;
          isShaderChanged = true;
        }
      }

      // rasterizer state
      var rs = gpuPipelineState.rs;
      var cacheRS = cache.rs;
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
            default:
          }
          cacheRS.cullMode = rs.cullMode;
        }
        var isFrontFaceCCW = rs.isFrontFaceCCW;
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
      } // rasterizater state

      // depth-stencil state
      var dss = gpuPipelineState.dss;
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

        // front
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

        // back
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
      } // depth-stencil state

      // blend state
      var bs = gpuPipelineState.bs;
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
        var target0 = bs.targets[0];
        var target0Cache = cacheBS.targets[0];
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
      } // blend state
    } // bind pipeline

    // bind descriptor sets
    if (gpuPipelineState && gpuPipelineState.gpuPipelineLayout && gpuShader) {
      var blockLen = gpuShader.glBlocks.length;
      var dynamicOffsetIndices = gpuPipelineState.gpuPipelineLayout.dynamicOffsetIndices;
      for (var j = 0; j < blockLen; j++) {
        var glBlock = gpuShader.glBlocks[j];
        var gpuDescriptorSet = gpuDescriptorSets[glBlock.set];
        var descriptorIdx = gpuDescriptorSet && gpuDescriptorSet.descriptorIndices[glBlock.binding];
        var gpuDescriptor = descriptorIdx >= 0 && gpuDescriptorSet.gpuDescriptors[descriptorIdx];
        var vf32 = null;
        var offset = 0;
        if (gpuDescriptor && gpuDescriptor.gpuBuffer) {
          var gpuBuffer = gpuDescriptor.gpuBuffer;
          var dynamicOffsetIndexSet = dynamicOffsetIndices[glBlock.set];
          var dynamicOffsetIndex = dynamicOffsetIndexSet && dynamicOffsetIndexSet[glBlock.binding];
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
          // error(`Buffer binding '${glBlock.name}' at set ${glBlock.set} binding ${glBlock.binding} is not bounded`);
          continue;
        }
        var uniformLen = glBlock.glActiveUniforms.length;
        for (var l = 0; l < uniformLen; l++) {
          var glUniform = glBlock.glActiveUniforms[l];
          switch (glUniform.glType) {
            case WebGLConstants.BOOL:
            case WebGLConstants.INT:
              {
                for (var u = 0; u < glUniform.array.length; ++u) {
                  var idx = glUniform.offset + offset + u;
                  if (vf32[idx] !== glUniform.array[u]) {
                    for (var n = u, m = idx; n < glUniform.array.length; ++n, ++m) {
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
                for (var _u = 0; _u < glUniform.array.length; ++_u) {
                  var _idx = glUniform.offset + offset + _u;
                  if (vf32[_idx] !== glUniform.array[_u]) {
                    for (var _n = _u, _m = _idx; _n < glUniform.array.length; ++_n, ++_m) {
                      glUniform.array[_n] = vf32[_m];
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
                for (var _u2 = 0; _u2 < glUniform.array.length; ++_u2) {
                  var _idx2 = glUniform.offset + offset + _u2;
                  if (vf32[_idx2] !== glUniform.array[_u2]) {
                    for (var _n2 = _u2, _m2 = _idx2; _n2 < glUniform.array.length; ++_n2, ++_m2) {
                      glUniform.array[_n2] = vf32[_m2];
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
                for (var _u3 = 0; _u3 < glUniform.array.length; ++_u3) {
                  var _idx3 = glUniform.offset + offset + _u3;
                  if (vf32[_idx3] !== glUniform.array[_u3]) {
                    for (var _n3 = _u3, _m3 = _idx3; _n3 < glUniform.array.length; ++_n3, ++_m3) {
                      glUniform.array[_n3] = vf32[_m3];
                    }
                    gl.uniform4iv(glUniform.glLoc, glUniform.array);
                    break;
                  }
                }
                break;
              }
            case WebGLConstants.FLOAT:
              {
                for (var _u4 = 0; _u4 < glUniform.array.length; ++_u4) {
                  var _idx4 = glUniform.offset + offset + _u4;
                  if (vf32[_idx4] !== glUniform.array[_u4]) {
                    for (var _n4 = _u4, _m4 = _idx4; _n4 < glUniform.array.length; ++_n4, ++_m4) {
                      glUniform.array[_n4] = vf32[_m4];
                    }
                    gl.uniform1fv(glUniform.glLoc, glUniform.array);
                    break;
                  }
                }
                break;
              }
            case WebGLConstants.FLOAT_VEC2:
              {
                for (var _u5 = 0; _u5 < glUniform.array.length; ++_u5) {
                  var _idx5 = glUniform.offset + offset + _u5;
                  if (vf32[_idx5] !== glUniform.array[_u5]) {
                    for (var _n5 = _u5, _m5 = _idx5; _n5 < glUniform.array.length; ++_n5, ++_m5) {
                      glUniform.array[_n5] = vf32[_m5];
                    }
                    gl.uniform2fv(glUniform.glLoc, glUniform.array);
                    break;
                  }
                }
                break;
              }
            case WebGLConstants.FLOAT_VEC3:
              {
                for (var _u6 = 0; _u6 < glUniform.array.length; ++_u6) {
                  var _idx6 = glUniform.offset + offset + _u6;
                  if (vf32[_idx6] !== glUniform.array[_u6]) {
                    for (var _n6 = _u6, _m6 = _idx6; _n6 < glUniform.array.length; ++_n6, ++_m6) {
                      glUniform.array[_n6] = vf32[_m6];
                    }
                    gl.uniform3fv(glUniform.glLoc, glUniform.array);
                    break;
                  }
                }
                break;
              }
            case WebGLConstants.FLOAT_VEC4:
              {
                for (var _u7 = 0; _u7 < glUniform.array.length; ++_u7) {
                  var _idx7 = glUniform.offset + offset + _u7;
                  if (vf32[_idx7] !== glUniform.array[_u7]) {
                    for (var _n7 = _u7, _m7 = _idx7; _n7 < glUniform.array.length; ++_n7, ++_m7) {
                      glUniform.array[_n7] = vf32[_m7];
                    }
                    gl.uniform4fv(glUniform.glLoc, glUniform.array);
                    break;
                  }
                }
                break;
              }
            case WebGLConstants.FLOAT_MAT2:
              {
                for (var _u8 = 0; _u8 < glUniform.array.length; ++_u8) {
                  var _idx8 = glUniform.offset + offset + _u8;
                  if (vf32[_idx8] !== glUniform.array[_u8]) {
                    for (var _n8 = _u8, _m8 = _idx8; _n8 < glUniform.array.length; ++_n8, ++_m8) {
                      glUniform.array[_n8] = vf32[_m8];
                    }
                    gl.uniformMatrix2fv(glUniform.glLoc, false, glUniform.array);
                    break;
                  }
                }
                break;
              }
            case WebGLConstants.FLOAT_MAT3:
              {
                for (var _u9 = 0; _u9 < glUniform.array.length; ++_u9) {
                  var _idx9 = glUniform.offset + offset + _u9;
                  if (vf32[_idx9] !== glUniform.array[_u9]) {
                    for (var _n9 = _u9, _m9 = _idx9; _n9 < glUniform.array.length; ++_n9, ++_m9) {
                      glUniform.array[_n9] = vf32[_m9];
                    }
                    gl.uniformMatrix3fv(glUniform.glLoc, false, glUniform.array);
                    break;
                  }
                }
                break;
              }
            case WebGLConstants.FLOAT_MAT4:
              {
                for (var _u10 = 0; _u10 < glUniform.array.length; ++_u10) {
                  var _idx10 = glUniform.offset + offset + _u10;
                  if (vf32[_idx10] !== glUniform.array[_u10]) {
                    for (var _n10 = _u10, _m10 = _idx10; _n10 < glUniform.array.length; ++_n10, ++_m10) {
                      glUniform.array[_n10] = vf32[_m10];
                    }
                    gl.uniformMatrix4fv(glUniform.glLoc, false, glUniform.array);
                    break;
                  }
                }
                break;
              }
            default:
          }
        }
        continue;
      }
      var samplerLen = gpuShader.glSamplerTextures.length;
      for (var i = 0; i < samplerLen; i++) {
        var glSampler = gpuShader.glSamplerTextures[i];
        var _gpuDescriptorSet = gpuDescriptorSets[glSampler.set];
        var descriptorIndex = _gpuDescriptorSet && _gpuDescriptorSet.descriptorIndices[glSampler.binding];
        var _gpuDescriptor = descriptorIndex >= 0 && _gpuDescriptorSet.gpuDescriptors[descriptorIndex];
        var texUnitLen = glSampler.units.length;
        for (var _l = 0; _l < texUnitLen; _l++) {
          var texUnit = glSampler.units[_l];
          if (!_gpuDescriptor || !_gpuDescriptor.gpuSampler) {
            // error(`Sampler binding '${glSampler.name}' at set ${glSampler.set} binding ${glSampler.binding} index ${l} is not bounded`);
            continue;
          }
          if (_gpuDescriptor.gpuTexture && _gpuDescriptor.gpuTexture.size > 0) {
            var _gpuDescriptor2 = _gpuDescriptor,
              gpuTexture = _gpuDescriptor2.gpuTexture;
            var glTexUnit = cache.glTexUnits[texUnit];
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
            var _gpuDescriptor3 = _gpuDescriptor,
              gpuSampler = _gpuDescriptor3.gpuSampler;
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
          _gpuDescriptor = _gpuDescriptorSet.gpuDescriptors[++descriptorIndex];
        }
      }
    } // bind descriptor sets

    // bind vertex/index buffer
    if (gpuInputAssembler && gpuShader && (isShaderChanged || gfxStateCache.gpuInputAssembler !== gpuInputAssembler)) {
      gfxStateCache.gpuInputAssembler = gpuInputAssembler;
      var ia = device.extensions.ANGLE_instanced_arrays;
      if (device.extensions.useVAO) {
        var vao = device.extensions.OES_vertex_array_object;

        // check vao
        var glVAO = gpuInputAssembler.glVAOs.get(gpuShader.glProgram);
        if (!glVAO) {
          glVAO = vao.createVertexArrayOES();
          gpuInputAssembler.glVAOs.set(gpuShader.glProgram, glVAO);
          vao.bindVertexArrayOES(glVAO);
          gl.bindBuffer(WebGLConstants.ARRAY_BUFFER, null);
          gl.bindBuffer(WebGLConstants.ELEMENT_ARRAY_BUFFER, null);
          cache.glArrayBuffer = null;
          cache.glElementArrayBuffer = null;
          var glAttrib;
          var inputLen = gpuShader.glInputs.length;
          for (var _j2 = 0; _j2 < inputLen; _j2++) {
            var glInput = gpuShader.glInputs[_j2];
            glAttrib = null;
            var attribLen = gpuInputAssembler.glAttribs.length;
            for (var k = 0; k < attribLen; k++) {
              var attrib = gpuInputAssembler.glAttribs[k];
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
              for (var c = 0; c < glAttrib.componentCount; ++c) {
                var glLoc = glInput.glLoc + c;
                var attribOffset = glAttrib.offset + glAttrib.size * c;
                gl.enableVertexAttribArray(glLoc);
                cache.glCurrentAttribLocs[glLoc] = true;
                gl.vertexAttribPointer(glLoc, glAttrib.count, glAttrib.glType, glAttrib.isNormalized, glAttrib.stride, attribOffset);
                if (ia) {
                  ia.vertexAttribDivisorANGLE(glLoc, glAttrib.isInstanced ? 1 : 0);
                }
              }
            }
          }
          var _gpuBuffer = gpuInputAssembler.gpuIndexBuffer;
          if (_gpuBuffer) {
            gl.bindBuffer(WebGLConstants.ELEMENT_ARRAY_BUFFER, _gpuBuffer.glBuffer);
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
        for (var a = 0; a < device.capabilities.maxVertexAttributes; ++a) {
          cache.glCurrentAttribLocs[a] = false;
        }
        var _inputLen = gpuShader.glInputs.length;
        for (var _j3 = 0; _j3 < _inputLen; _j3++) {
          var _glInput = gpuShader.glInputs[_j3];
          var _glAttrib = null;
          var _attribLen = gpuInputAssembler.glAttribs.length;
          for (var _k5 = 0; _k5 < _attribLen; _k5++) {
            var _attrib = gpuInputAssembler.glAttribs[_k5];
            if (_attrib.name === _glInput.name) {
              _glAttrib = _attrib;
              break;
            }
          }
          if (_glAttrib) {
            if (cache.glArrayBuffer !== _glAttrib.glBuffer) {
              gl.bindBuffer(WebGLConstants.ARRAY_BUFFER, _glAttrib.glBuffer);
              cache.glArrayBuffer = _glAttrib.glBuffer;
            }
            for (var _c = 0; _c < _glAttrib.componentCount; ++_c) {
              var _glLoc4 = _glInput.glLoc + _c;
              var _attribOffset = _glAttrib.offset + _glAttrib.size * _c;
              if (!cache.glEnabledAttribLocs[_glLoc4] && _glLoc4 >= 0) {
                gl.enableVertexAttribArray(_glLoc4);
                cache.glEnabledAttribLocs[_glLoc4] = true;
              }
              cache.glCurrentAttribLocs[_glLoc4] = true;
              gl.vertexAttribPointer(_glLoc4, _glAttrib.count, _glAttrib.glType, _glAttrib.isNormalized, _glAttrib.stride, _attribOffset);
              if (ia) {
                ia.vertexAttribDivisorANGLE(_glLoc4, _glAttrib.isInstanced ? 1 : 0);
              }
            }
          }
        } // for

        var _gpuBuffer2 = gpuInputAssembler.gpuIndexBuffer;
        if (_gpuBuffer2) {
          if (cache.glElementArrayBuffer !== _gpuBuffer2.glBuffer) {
            gl.bindBuffer(WebGLConstants.ELEMENT_ARRAY_BUFFER, _gpuBuffer2.glBuffer);
            cache.glElementArrayBuffer = _gpuBuffer2.glBuffer;
          }
        }
        for (var _a = 0; _a < device.capabilities.maxVertexAttributes; ++_a) {
          if (cache.glEnabledAttribLocs[_a] !== cache.glCurrentAttribLocs[_a]) {
            gl.disableVertexAttribArray(_a);
            cache.glEnabledAttribLocs[_a] = false;
          }
        }
      }
    } // bind vertex/index buffer

    // update dynamic states
    if (gpuPipelineState && gpuPipelineState.dynamicStates.length) {
      var dsLen = gpuPipelineState.dynamicStates.length;
      for (var _j4 = 0; _j4 < dsLen; _j4++) {
        var dynamicState = gpuPipelineState.dynamicStates[_j4];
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
              var blendConstant = dynamicStates.blendConstant;
              if (cacheBS.blendColor.x !== blendConstant.x || cacheBS.blendColor.y !== blendConstant.y || cacheBS.blendColor.z !== blendConstant.z || cacheBS.blendColor.w !== blendConstant.w) {
                gl.blendColor(blendConstant.x, blendConstant.y, blendConstant.z, blendConstant.w);
                cacheBS.blendColor.copy(blendConstant);
              }
              break;
            }
          case DynamicStateFlagBit.STENCIL_WRITE_MASK:
            {
              var front = dynamicStates.stencilStatesFront;
              var back = dynamicStates.stencilStatesBack;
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
              var _front = dynamicStates.stencilStatesFront;
              var _back = dynamicStates.stencilStatesBack;
              if (cacheDSS.stencilRefFront !== _front.reference || cacheDSS.stencilReadMaskFront !== _front.compareMask) {
                gl.stencilFuncSeparate(WebGLConstants.FRONT, WebGLCmpFuncs[cacheDSS.stencilFuncFront], _front.reference, _front.compareMask);
                cacheDSS.stencilRefFront = _front.reference;
                cacheDSS.stencilReadMaskFront = _front.compareMask;
              }
              if (cacheDSS.stencilRefBack !== _back.reference || cacheDSS.stencilReadMaskBack !== _back.compareMask) {
                gl.stencilFuncSeparate(WebGLConstants.BACK, WebGLCmpFuncs[cacheDSS.stencilFuncBack], _back.reference, _back.compareMask);
                cacheDSS.stencilRefBack = _back.reference;
                cacheDSS.stencilReadMaskBack = _back.compareMask;
              }
              break;
            }
          default:
        } // switch
      } // for
    } // update dynamic states
  }

  function WebGLCmdFuncDraw(device, drawInfo) {
    var gl = device.gl;
    var _device$extensions = device.extensions,
      ia = _device$extensions.ANGLE_instanced_arrays,
      md = _device$extensions.WEBGL_multi_draw;
    var gpuInputAssembler = gfxStateCache.gpuInputAssembler,
      glPrimitive = gfxStateCache.glPrimitive;
    if (gpuInputAssembler) {
      var indexBuffer = gpuInputAssembler.gpuIndexBuffer;
      if (gpuInputAssembler.gpuIndirectBuffer) {
        var indirects = gpuInputAssembler.gpuIndirectBuffer.indirects;
        if (indirects.drawByIndex) {
          for (var j = 0; j < indirects.drawCount; j++) {
            indirects.byteOffsets[j] = indirects.offsets[j] * indexBuffer.stride;
          }
          if (md) {
            if (indirects.instancedDraw) {
              md.multiDrawElementsInstancedWEBGL(glPrimitive, indirects.counts, 0, gpuInputAssembler.glIndexType, indirects.byteOffsets, 0, indirects.instances, 0, indirects.drawCount);
            } else {
              md.multiDrawElementsWEBGL(glPrimitive, indirects.counts, 0, gpuInputAssembler.glIndexType, indirects.byteOffsets, 0, indirects.drawCount);
            }
          } else {
            for (var _j5 = 0; _j5 < indirects.drawCount; _j5++) {
              if (indirects.instances[_j5] && ia) {
                ia.drawElementsInstancedANGLE(glPrimitive, indirects.counts[_j5], gpuInputAssembler.glIndexType, indirects.byteOffsets[_j5], indirects.instances[_j5]);
              } else {
                gl.drawElements(glPrimitive, indirects.counts[_j5], gpuInputAssembler.glIndexType, indirects.byteOffsets[_j5]);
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
          for (var _j6 = 0; _j6 < indirects.drawCount; _j6++) {
            if (indirects.instances[_j6] && ia) {
              ia.drawArraysInstancedANGLE(glPrimitive, indirects.offsets[_j6], indirects.counts[_j6], indirects.instances[_j6]);
            } else {
              gl.drawArrays(glPrimitive, indirects.offsets[_j6], indirects.counts[_j6]);
            }
          }
        }
      } else if (drawInfo.instanceCount && ia) {
        if (indexBuffer) {
          if (drawInfo.indexCount > 0) {
            var offset = drawInfo.firstIndex * indexBuffer.stride;
            ia.drawElementsInstancedANGLE(glPrimitive, drawInfo.indexCount, gpuInputAssembler.glIndexType, offset, drawInfo.instanceCount);
          }
        } else if (drawInfo.vertexCount > 0) {
          ia.drawArraysInstancedANGLE(glPrimitive, drawInfo.firstVertex, drawInfo.vertexCount, drawInfo.instanceCount);
        }
      } else if (indexBuffer) {
        if (drawInfo.indexCount > 0) {
          var _offset = drawInfo.firstIndex * indexBuffer.stride;
          gl.drawElements(glPrimitive, drawInfo.indexCount, gpuInputAssembler.glIndexType, _offset);
        }
      } else if (drawInfo.vertexCount > 0) {
        gl.drawArrays(glPrimitive, drawInfo.firstVertex, drawInfo.vertexCount);
      }
    }
  }
  function WebGLCmdFuncCopyTexImagesToTexture(device, texImages, gpuTexture, regions) {
    var gl = device.gl,
      stateCache = device.stateCache;
    var glTexUnit = stateCache.glTexUnits[stateCache.texUnit];
    if (glTexUnit.glTexture !== gpuTexture.glTexture) {
      gl.bindTexture(gpuTexture.glTarget, gpuTexture.glTexture);
      glTexUnit.glTexture = gpuTexture.glTexture;
    }
    var n = 0;
    var f = 0;
    switch (gpuTexture.glTarget) {
      case WebGLConstants.TEXTURE_2D:
        {
          for (var i = 0; i < regions.length; i++) {
            var region = regions[i];
            // console.debug('Copying image to texture 2D: ' + region.texExtent.width + ' x ' + region.texExtent.height);
            gl.texSubImage2D(WebGLConstants.TEXTURE_2D, region.texSubres.mipLevel, region.texOffset.x, region.texOffset.y, gpuTexture.glFormat, gpuTexture.glType, texImages[n++]);
          }
          break;
        }
      case WebGLConstants.TEXTURE_CUBE_MAP:
        {
          for (var _i19 = 0; _i19 < regions.length; _i19++) {
            var _region = regions[_i19];
            var regionTexOffset = _region.texOffset;
            var regionTexSubres = _region.texSubres;
            // console.debug('Copying image to texture cube: ' + region.texExtent.width + ' x ' + region.texExtent.height);
            var fcount = regionTexSubres.baseArrayLayer + regionTexSubres.layerCount;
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
  function pixelBufferPick(buffer, format, offset, stride, extent) {
    var blockHeight = formatAlignment(format).height;
    var bufferSize = FormatSize(format, extent.width, extent.height, extent.depth);
    var rowStride = FormatSize(format, stride.width, 1, 1);
    var sliceStride = FormatSize(format, stride.width, stride.height, 1);
    var chunkSize = FormatSize(format, extent.width, 1, 1);
    var ArrayBufferCtor = getTypedArrayConstructor(FormatInfos[format]);
    if (stagingBuffer.byteLength < bufferSize) {
      stagingBuffer = new Uint8Array(bufferSize);
    }
    var destOffset = 0;
    var bufferOffset = offset;
    for (var i = 0; i < extent.depth; i++) {
      bufferOffset = offset + sliceStride * i;
      for (var j = 0; j < extent.height; j += blockHeight) {
        stagingBuffer.subarray(destOffset, destOffset + chunkSize).set(new Uint8Array(buffer.buffer, buffer.byteOffset + bufferOffset, chunkSize));
        destOffset += chunkSize;
        bufferOffset += rowStride;
      }
    }
    var length = bufferSize / ArrayBufferCtor.BYTES_PER_ELEMENT;
    assertID(Number.isInteger(length), 9101);
    return new ArrayBufferCtor(stagingBuffer.buffer, 0, length);
  }
  function WebGLCmdFuncCopyBuffersToTexture(device, buffers, gpuTexture, regions) {
    var gl = device.gl,
      stateCache = device.stateCache;
    var glTexUnit = stateCache.glTexUnits[stateCache.texUnit];
    if (glTexUnit.glTexture !== gpuTexture.glTexture) {
      gl.bindTexture(gpuTexture.glTarget, gpuTexture.glTexture);
      glTexUnit.glTexture = gpuTexture.glTexture;
    }
    var n = 0;
    var f = 0;
    var fmtInfo = FormatInfos[gpuTexture.format];
    var ArrayBufferCtor = getTypedArrayConstructor(fmtInfo);
    var isCompressed = fmtInfo.isCompressed;
    var blockSize = formatAlignment(gpuTexture.format);
    var extent = new Extent();
    var offset = new Offset();
    var stride = new Extent();
    switch (gpuTexture.glTarget) {
      case WebGLConstants.TEXTURE_2D:
        {
          for (var i = 0; i < regions.length; i++) {
            var region = regions[i];
            var mipLevel = region.texSubres.mipLevel;
            var regionTexOffset = region.texOffset;
            var regionTexExtent = region.texExtent;
            var regionTexExtentWidth = regionTexExtent.width;
            var regionTexExtentHeight = regionTexExtent.height;
            var blockSizeWidth = blockSize.width;
            var blockSizeHeight = blockSize.height;
            var regionBuffStride = region.buffStride;
            offset.x = regionTexOffset.x === 0 ? 0 : alignTo(regionTexOffset.x, blockSizeWidth);
            offset.y = regionTexOffset.y === 0 ? 0 : alignTo(regionTexOffset.y, blockSizeHeight);
            extent.width = regionTexExtentWidth < blockSizeWidth ? regionTexExtentWidth : alignTo(regionTexExtentWidth, blockSizeWidth);
            extent.height = regionTexExtentHeight < blockSizeHeight ? regionTexExtentWidth : alignTo(regionTexExtentHeight, blockSizeHeight);
            stride.width = regionBuffStride > 0 ? regionBuffStride : extent.width;
            stride.height = region.buffTexHeight > 0 ? region.buffTexHeight : extent.height;
            var destWidth = regionTexExtentWidth + offset.x === gpuTexture.width >> mipLevel ? regionTexExtentWidth : extent.width;
            var destHeight = regionTexExtentHeight + offset.y === gpuTexture.height >> mipLevel ? regionTexExtentHeight : extent.height;
            var pixels = void 0;
            var buffer = buffers[n++];
            if (stride.width === extent.width && stride.height === extent.height) {
              var length = FormatSize(gpuTexture.format, destWidth, destHeight, 1) / ArrayBufferCtor.BYTES_PER_ELEMENT;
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
              // WEBGL_compressed_texture_etc1
              gl.compressedTexImage2D(WebGLConstants.TEXTURE_2D, mipLevel, gpuTexture.glInternalFmt, destWidth, destHeight, 0, pixels);
            }
          }
          break;
        }
      case WebGLConstants.TEXTURE_CUBE_MAP:
        {
          for (var _i20 = 0; _i20 < regions.length; _i20++) {
            var _region2 = regions[_i20];
            var _mipLevel = _region2.texSubres.mipLevel;
            var _regionTexOffset = _region2.texOffset;
            var _regionTexExtent = _region2.texExtent;
            var regionTexSubres = _region2.texSubres;
            var _regionTexExtentWidth = _regionTexExtent.width;
            var _regionTexExtentHeight = _regionTexExtent.height;
            var _blockSizeWidth = blockSize.width;
            var _blockSizeHeight = blockSize.height;
            offset.x = _regionTexOffset.x === 0 ? 0 : alignTo(_regionTexOffset.x, _blockSizeWidth);
            offset.y = _regionTexOffset.y === 0 ? 0 : alignTo(_regionTexOffset.y, _blockSizeHeight);
            extent.width = _regionTexExtentWidth < _blockSizeWidth ? _regionTexExtentWidth : alignTo(_regionTexExtentWidth, _blockSizeWidth);
            extent.height = _regionTexExtentHeight < _blockSizeHeight ? _regionTexExtentWidth : alignTo(_regionTexExtentHeight, _blockSizeHeight);
            stride.width = _region2.buffStride > 0 ? _region2.buffStride : extent.width;
            stride.height = _region2.buffTexHeight > 0 ? _region2.buffTexHeight : extent.height;
            var _destWidth = _regionTexExtentWidth + offset.x === gpuTexture.width >> _mipLevel ? _regionTexExtentWidth : extent.width;
            var _destHeight = _regionTexExtentHeight + offset.y === gpuTexture.height >> _mipLevel ? _regionTexExtentHeight : extent.height;
            var fcount = regionTexSubres.baseArrayLayer + regionTexSubres.layerCount;
            for (f = regionTexSubres.baseArrayLayer; f < fcount; ++f) {
              var _pixels = void 0;
              var _buffer = buffers[n++];
              if (stride.width === extent.width && stride.height === extent.height) {
                var _length = FormatSize(gpuTexture.format, _destWidth, _destHeight, 1) / ArrayBufferCtor.BYTES_PER_ELEMENT;
                assertID(Number.isInteger(_length), 9101);
                _pixels = new ArrayBufferCtor(_buffer.buffer, _buffer.byteOffset + _region2.buffOffset, _length);
              } else {
                _pixels = pixelBufferPick(_buffer, gpuTexture.format, _region2.buffOffset, stride, extent);
              }
              if (!isCompressed) {
                gl.texSubImage2D(WebGLConstants.TEXTURE_CUBE_MAP_POSITIVE_X + f, _mipLevel, offset.x, offset.y, _destWidth, _destHeight, gpuTexture.glFormat, gpuTexture.glType, _pixels);
              } else if (gpuTexture.glInternalFmt !== WebGLEXT.COMPRESSED_RGB_ETC1_WEBGL && !device.extensions.noCompressedTexSubImage2D) {
                gl.compressedTexSubImage2D(WebGLConstants.TEXTURE_CUBE_MAP_POSITIVE_X + f, _mipLevel, offset.x, offset.y, _destWidth, _destHeight, gpuTexture.glFormat, _pixels);
              } else {
                // WEBGL_compressed_texture_etc1
                gl.compressedTexImage2D(WebGLConstants.TEXTURE_CUBE_MAP_POSITIVE_X + f, _mipLevel, gpuTexture.glInternalFmt, _destWidth, _destHeight, 0, _pixels);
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
    var gl = device.gl;
    var cache = device.stateCache;
    var framebuffer = gl.createFramebuffer();
    gl.bindFramebuffer(WebGLConstants.FRAMEBUFFER, framebuffer);
    var x = 0;
    var y = 0;
    var w = 1;
    var h = 1;
    switch (gpuTexture.glTarget) {
      case WebGLConstants.TEXTURE_2D:
        {
          for (var k = 0; k < regions.length; k++) {
            var region = regions[k];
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
    // logic different from native, because framebuffer map is not implemented in webgl
    device.blitManager.draw(srcTexture, dstTexture, regions, filter);
  }
  _export({
    GFXFormatToWebGLType: GFXFormatToWebGLType,
    GFXFormatToWebGLInternalFormat: GFXFormatToWebGLInternalFormat,
    GFXFormatToWebGLFormat: GFXFormatToWebGLFormat,
    WebGLCmdFuncCreateBuffer: WebGLCmdFuncCreateBuffer,
    WebGLCmdFuncDestroyBuffer: WebGLCmdFuncDestroyBuffer,
    WebGLCmdFuncResizeBuffer: WebGLCmdFuncResizeBuffer,
    WebGLCmdFuncUpdateBuffer: WebGLCmdFuncUpdateBuffer,
    WebGLCmdFuncCreateTexture: WebGLCmdFuncCreateTexture,
    WebGLCmdFuncDestroyTexture: WebGLCmdFuncDestroyTexture,
    WebGLCmdFuncResizeTexture: WebGLCmdFuncResizeTexture,
    WebGLCmdFuncCreateFramebuffer: WebGLCmdFuncCreateFramebuffer,
    WebGLCmdFuncDestroyFramebuffer: WebGLCmdFuncDestroyFramebuffer,
    WebGLCmdFuncCreateShader: WebGLCmdFuncCreateShader,
    WebGLCmdFuncDestroyShader: WebGLCmdFuncDestroyShader,
    WebGLCmdFuncCreateInputAssember: WebGLCmdFuncCreateInputAssember,
    WebGLCmdFuncDestroyInputAssembler: WebGLCmdFuncDestroyInputAssembler,
    WebGLCmdFuncBeginRenderPass: WebGLCmdFuncBeginRenderPass,
    WebGLCmdFuncBindStates: WebGLCmdFuncBindStates,
    WebGLCmdFuncDraw: WebGLCmdFuncDraw,
    WebGLCmdFuncCopyTexImagesToTexture: WebGLCmdFuncCopyTexImagesToTexture,
    WebGLCmdFuncCopyBuffersToTexture: WebGLCmdFuncCopyBuffersToTexture,
    WebGLCmdFuncCopyTextureToBuffers: WebGLCmdFuncCopyTextureToBuffers,
    WebGLCmdFuncBlitTexture: WebGLCmdFuncBlitTexture
  });
  return {
    setters: [function (_virtualInternal253AconstantsJs) {
      BYTEDANCE = _virtualInternal253AconstantsJs.BYTEDANCE;
    }, function (_palSystemInfo) {
      systemInfo = _palSystemInfo.systemInfo;
    }, function (_webglDefineJs) {
      WebGLEXT = _webglDefineJs.WebGLEXT;
    }, function (_baseDefineJs) {
      BufferUsageBit = _baseDefineJs.BufferUsageBit;
      ColorMask = _baseDefineJs.ColorMask;
      CullMode = _baseDefineJs.CullMode;
      Format = _baseDefineJs.Format;
      Rect = _baseDefineJs.Rect;
      FormatInfos = _baseDefineJs.FormatInfos;
      FormatSize = _baseDefineJs.FormatSize;
      LoadOp = _baseDefineJs.LoadOp;
      MemoryUsageBit = _baseDefineJs.MemoryUsageBit;
      ShaderStageFlagBit = _baseDefineJs.ShaderStageFlagBit;
      UniformSamplerTexture = _baseDefineJs.UniformSamplerTexture;
      TextureFlagBit = _baseDefineJs.TextureFlagBit;
      TextureType = _baseDefineJs.TextureType;
      Type = _baseDefineJs.Type;
      DynamicStateFlagBit = _baseDefineJs.DynamicStateFlagBit;
      Extent = _baseDefineJs.Extent;
      getTypedArrayConstructor = _baseDefineJs.getTypedArrayConstructor;
      formatAlignment = _baseDefineJs.formatAlignment;
      Offset = _baseDefineJs.Offset;
      alignTo = _baseDefineJs.alignTo;
    }, function (_glConstantsJs) {
      WebGLConstants = _glConstantsJs.WebGLConstants;
    }, function (_corePlatformDebugJs) {
      assertID = _corePlatformDebugJs.assertID;
      debugID = _corePlatformDebugJs.debugID;
      error = _corePlatformDebugJs.error;
      errorID = _corePlatformDebugJs.errorID;
    }, function (_coreGlobalExportsJs) {
      cclegacy = _coreGlobalExportsJs.cclegacy;
    }, function (_palSystemInfoEnumTypeIndexJs) {
      OS = _palSystemInfoEnumTypeIndexJs.OS;
    }],
    execute: function () {
      max = Math.max;
      min = Math.min;
      WebGLCmpFuncs = [WebGLConstants.NEVER, WebGLConstants.LESS, WebGLConstants.EQUAL, WebGLConstants.LEQUAL, WebGLConstants.GREATER, WebGLConstants.NOTEQUAL, WebGLConstants.GEQUAL, WebGLConstants.ALWAYS];
      WebGLStencilOps = [0x0000,
      // WebGLRenderingContext.ZERO,
      0x1E00,
      // WebGLRenderingContext.KEEP,
      0x1E01,
      // WebGLRenderingContext.REPLACE,
      0x1E02,
      // WebGLRenderingContext.INCR,
      0x1E03,
      // WebGLRenderingContext.DECR,
      0x150A,
      // WebGLRenderingContext.INVERT,
      0x8507,
      // WebGLRenderingContext.INCR_WRAP,
      0x8508 // WebGLRenderingContext.DECR_WRAP,
      ];
      WebGLBlendOps = [0x8006,
      // WebGLRenderingContext.FUNC_ADD,
      0x800A,
      // WebGLRenderingContext.FUNC_SUBTRACT,
      0x800B,
      // WebGLRenderingContext.FUNC_REVERSE_SUBTRACT,
      0x8007,
      // WebGLRenderingContext.MIN,
      0x8008 // WebGLRenderingContext.MAX,
      ];
      WebGLBlendFactors = [0x0000,
      // WebGLRenderingContext.ZERO,
      0x0001,
      // WebGLRenderingContext.ONE,
      0x0302,
      // WebGLRenderingContext.SRC_ALPHA,
      0x0304,
      // WebGLRenderingContext.DST_ALPHA,
      0x0303,
      // WebGLRenderingContext.ONE_MINUS_SRC_ALPHA,
      0x0305,
      // WebGLRenderingContext.ONE_MINUS_DST_ALPHA,
      0x0300,
      // WebGLRenderingContext.SRC_COLOR,
      0x0306,
      // WebGLRenderingContext.DST_COLOR,
      0x0301,
      // WebGLRenderingContext.ONE_MINUS_SRC_COLOR,
      0x0307,
      // WebGLRenderingContext.ONE_MINUS_DST_COLOR,
      0x0308,
      // WebGLRenderingContext.SRC_ALPHA_SATURATE,
      0x8001,
      // WebGLRenderingContext.CONSTANT_COLOR,
      0x8002,
      // WebGLRenderingContext.ONE_MINUS_CONSTANT_COLOR,
      0x8003,
      // WebGLRenderingContext.CONSTANT_ALPHA,
      0x8004 // WebGLRenderingContext.ONE_MINUS_CONSTANT_ALPHA,
      ];
      gfxStateCache = {
        gpuPipelineState: null,
        gpuInputAssembler: null,
        glPrimitive: 0
      };
      realRenderArea = new Rect();
      stagingBuffer = new Uint8Array(1);
    }
  };
});