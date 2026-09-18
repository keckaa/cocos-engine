System.register("q-bundled:///fs/cocos/gfx/webgl2/webgl2-commands.js", ["pal/system-info", "../base/define.js", "./webgl2-define.js", "../../core/platform/debug.js", "../gl-constants.js", "../../core/global-exports.js", "../../../pal/system-info/enum-type/index.js"], function (_export, _context) {
  "use strict";

  var systemInfo, BufferUsageBit, ColorMask, CullMode, DynamicStateFlagBit, Filter, Format, TextureType, Type, FormatInfos, FormatSize, LoadOp, MemoryUsageBit, SampleCount, ShaderStageFlagBit, TextureFlagBit, UniformSamplerTexture, alignTo, Extent, formatAlignment, getTypedArrayConstructor, Offset, WebGL2EXT, error, errorID, assertID, debugID, warnID, WebGLConstants, cclegacy, OS, WebGLWraps, _f32v4, max, min, WebGLCmpFuncs, WebGLStencilOps, WebGLBlendOps, WebGLBlendFactors, gfxStateCache, stagingBuffer;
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
  function CmpF32NotEuqal(a, b) {
    var c = a - b;
    return c > 0.000001 || c < -0.000001;
  }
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
  function WebGL2CmdFuncCreateBuffer(device, gpuBuffer) {
    var gl = device.gl;
    var cache = device.getStateCache();
    var glUsage = gpuBuffer.memUsage & MemoryUsageBit.HOST ? WebGLConstants.DYNAMIC_DRAW : WebGLConstants.STATIC_DRAW;
    if (gpuBuffer.usage & BufferUsageBit.VERTEX) {
      gpuBuffer.glTarget = WebGLConstants.ARRAY_BUFFER;
      var glBuffer = gl.createBuffer();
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
      var _glBuffer = gl.createBuffer();
      if (_glBuffer) {
        gpuBuffer.glBuffer = _glBuffer;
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
      var _glBuffer2 = gl.createBuffer();
      if (_glBuffer2 && gpuBuffer.size > 0) {
        gpuBuffer.glBuffer = _glBuffer2;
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
    var gl = device.gl;
    var cache = device.getStateCache();
    var useVAO = device.extensions.useVAO;
    if (gpuBuffer.glBuffer) {
      // Firefox 75+ implicitly unbind whatever buffer there was on the slot sometimes
      // can be reproduced in the static batching scene at https://github.com/cocos-creator/test-cases-3d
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
        default:
      }
      gl.deleteBuffer(gpuBuffer.glBuffer);
      gpuBuffer.glBuffer = null;
    }
  }
  function WebGL2CmdFuncResizeBuffer(device, gpuBuffer) {
    var gl = device.gl;
    var cache = device.getStateCache();
    var glUsage = gpuBuffer.memUsage & MemoryUsageBit.HOST ? WebGLConstants.DYNAMIC_DRAW : WebGLConstants.STATIC_DRAW;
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
      var drawInfos = buffer.drawInfos;
      for (var i = 0; i < drawInfos.length; ++i) {
        gpuBuffer.indirects.setDrawInfo(offset + i, drawInfos[i]);
      }
    } else {
      var buff = buffer;
      var gl = device.gl;
      var cache = device.getStateCache();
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
            break;
          }
        case WebGLConstants.UNIFORM_BUFFER:
          {
            if (cache.glUniformBuffer !== gpuBuffer.glBuffer) {
              gl.bindBuffer(WebGLConstants.UNIFORM_BUFFER, gpuBuffer.glBuffer);
              cache.glUniformBuffer = gpuBuffer.glBuffer;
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
    var gl = device.gl;
    var cache = device.getStateCache();
    var capabilities = device.capabilities;
    gpuTexture.glInternalFmt = GFXFormatToWebGLInternalFormat(gpuTexture.format, gl);
    gpuTexture.glFormat = GFXFormatToWebGLFormat(gpuTexture.format, gl);
    gpuTexture.glType = GFXFormatToWebGLType(gpuTexture.format, gl);
    var w = gpuTexture.width;
    var h = gpuTexture.height;
    var d = gpuTexture.depth;
    var l = gpuTexture.arrayLayer;
    switch (gpuTexture.type) {
      case TextureType.TEX2D:
        {
          gpuTexture.glTarget = WebGLConstants.TEXTURE_2D;
          var maxSize = max(w, h);
          if (maxSize > capabilities.maxTextureSize) {
            errorID(9100, maxSize, capabilities.maxTextureSize);
          }
          if (gpuTexture.samples === SampleCount.X1) {
            gpuTexture.glTexture = gl.createTexture();
            if (gpuTexture.size > 0) {
              var glTexUnit = cache.glTexUnits[cache.texUnit];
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
          var _maxSize = max(w, h);
          if (_maxSize > capabilities.maxTextureSize) {
            errorID(9100, _maxSize, capabilities.maxTextureSize);
          }
          if (l > capabilities.maxArrayTextureLayers) {
            errorID(9100, l, capabilities.maxArrayTextureLayers);
          }
          gpuTexture.glTexture = gl.createTexture();
          if (gpuTexture.size > 0) {
            var _glTexUnit = cache.glTexUnits[cache.texUnit];
            if (_glTexUnit.glTexture !== gpuTexture.glTexture) {
              gl.bindTexture(WebGLConstants.TEXTURE_2D_ARRAY, gpuTexture.glTexture);
              _glTexUnit.glTexture = gpuTexture.glTexture;
            }
            if (FormatInfos[gpuTexture.format].isCompressed) {
              for (var _i = 0; _i < gpuTexture.mipLevel; ++_i) {
                var _imgSize = FormatSize(gpuTexture.format, w, h, l);
                var _view = new Uint8Array(_imgSize);
                gl.compressedTexImage3D(WebGLConstants.TEXTURE_2D_ARRAY, _i, gpuTexture.glInternalFmt, w, h, l, 0, _view);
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
          var _maxSize2 = max(max(w, h), d);
          if (_maxSize2 > capabilities.max3DTextureSize) {
            errorID(9100, _maxSize2, capabilities.max3DTextureSize);
          }
          gpuTexture.glTexture = gl.createTexture();
          if (gpuTexture.size > 0) {
            var _glTexUnit2 = cache.glTexUnits[cache.texUnit];
            if (_glTexUnit2.glTexture !== gpuTexture.glTexture) {
              gl.bindTexture(WebGLConstants.TEXTURE_3D, gpuTexture.glTexture);
              _glTexUnit2.glTexture = gpuTexture.glTexture;
            }
            if (FormatInfos[gpuTexture.format].isCompressed) {
              for (var _i2 = 0; _i2 < gpuTexture.mipLevel; ++_i2) {
                var _imgSize2 = FormatSize(gpuTexture.format, w, h, d);
                var _view2 = new Uint8Array(_imgSize2);
                gl.compressedTexImage3D(WebGLConstants.TEXTURE_3D, _i2, gpuTexture.glInternalFmt, w, h, d, 0, _view2);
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
          var _maxSize3 = max(w, h);
          if (_maxSize3 > capabilities.maxCubeMapTextureSize) {
            errorID(9100, _maxSize3, capabilities.maxTextureSize);
          }
          gpuTexture.glTexture = gl.createTexture();
          if (gpuTexture.size > 0) {
            var _glTexUnit3 = cache.glTexUnits[cache.texUnit];
            if (_glTexUnit3.glTexture !== gpuTexture.glTexture) {
              gl.bindTexture(WebGLConstants.TEXTURE_CUBE_MAP, gpuTexture.glTexture);
              _glTexUnit3.glTexture = gpuTexture.glTexture;
            }
            if (FormatInfos[gpuTexture.format].isCompressed) {
              for (var _i3 = 0; _i3 < gpuTexture.mipLevel; ++_i3) {
                var _imgSize3 = FormatSize(gpuTexture.format, w, h, 1);
                var _view3 = new Uint8Array(_imgSize3);
                for (var f = 0; f < 6; ++f) {
                  gl.compressedTexImage2D(WebGLConstants.TEXTURE_CUBE_MAP_POSITIVE_X + f, _i3, gpuTexture.glInternalFmt, w, h, 0, _view3);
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
    var gl = device.gl;
    var cache = device.getStateCache();
    if (gpuTexture.glTexture) {
      var glTexUnits = cache.glTexUnits;
      var texUnit = cache.texUnit;
      gl.deleteTexture(gpuTexture.glTexture);
      for (var i = 0; i < glTexUnits.length; ++i) {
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
      var glRenderbuffer = cache.glRenderbuffer;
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
    var gl = device.gl;
    var cache = device.getStateCache();
    var capabilities = device.capabilities;
    var w = gpuTexture.width;
    var h = gpuTexture.height;
    var d = gpuTexture.depth;
    var l = gpuTexture.arrayLayer;
    switch (gpuTexture.type) {
      case TextureType.TEX2D:
        {
          gpuTexture.glTarget = WebGLConstants.TEXTURE_2D;
          var maxSize = max(w, h);
          if (maxSize > capabilities.maxTextureSize) {
            errorID(9100, maxSize, capabilities.maxTextureSize);
          }
          if (gpuTexture.samples === SampleCount.X1) {
            var glTexUnit = cache.glTexUnits[cache.texUnit];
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
              // immutable by default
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
          var _maxSize4 = max(w, h);
          if (_maxSize4 > capabilities.maxTextureSize) {
            errorID(9100, _maxSize4, capabilities.maxTextureSize);
          }
          if (l > capabilities.maxArrayTextureLayers) {
            errorID(9100, l, capabilities.maxArrayTextureLayers);
          }
          gpuTexture.glTexture = gl.createTexture();
          if (gpuTexture.size > 0) {
            var _glTexUnit4 = cache.glTexUnits[cache.texUnit];
            if (_glTexUnit4.glTexture !== gpuTexture.glTexture) {
              gl.bindTexture(WebGLConstants.TEXTURE_2D_ARRAY, gpuTexture.glTexture);
              _glTexUnit4.glTexture = gpuTexture.glTexture;
            }
            if (FormatInfos[gpuTexture.format].isCompressed) {
              for (var _i4 = 0; _i4 < gpuTexture.mipLevel; ++_i4) {
                var _imgSize4 = FormatSize(gpuTexture.format, w, h, l);
                var _view4 = new Uint8Array(_imgSize4);
                gl.compressedTexImage3D(WebGLConstants.TEXTURE_2D_ARRAY, _i4, gpuTexture.glInternalFmt, w, h, l, 0, _view4);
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
          var _maxSize5 = max(max(w, h), d);
          if (_maxSize5 > capabilities.max3DTextureSize) {
            errorID(9100, _maxSize5, capabilities.max3DTextureSize);
          }
          gpuTexture.glTexture = gl.createTexture();
          if (gpuTexture.size > 0) {
            var _glTexUnit5 = cache.glTexUnits[cache.texUnit];
            if (_glTexUnit5.glTexture !== gpuTexture.glTexture) {
              gl.bindTexture(WebGLConstants.TEXTURE_3D, gpuTexture.glTexture);
              _glTexUnit5.glTexture = gpuTexture.glTexture;
            }
            if (FormatInfos[gpuTexture.format].isCompressed) {
              for (var _i5 = 0; _i5 < gpuTexture.mipLevel; ++_i5) {
                var _imgSize5 = FormatSize(gpuTexture.format, w, h, d);
                var _view5 = new Uint8Array(_imgSize5);
                gl.compressedTexImage3D(WebGLConstants.TEXTURE_3D, _i5, gpuTexture.glInternalFmt, w, h, d, 0, _view5);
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
          var _maxSize6 = max(w, h);
          if (_maxSize6 > capabilities.maxCubeMapTextureSize) {
            errorID(9100, _maxSize6, capabilities.maxTextureSize);
          }
          var _glTexUnit6 = cache.glTexUnits[cache.texUnit];
          if (_glTexUnit6.glTexture !== gpuTexture.glTexture) {
            gl.bindTexture(WebGLConstants.TEXTURE_CUBE_MAP, gpuTexture.glTexture);
            _glTexUnit6.glTexture = gpuTexture.glTexture;
          }
          if (FormatInfos[gpuTexture.format].isCompressed) {
            for (var f = 0; f < 6; ++f) {
              w = gpuTexture.width;
              h = gpuTexture.height;
              for (var _i6 = 0; _i6 < gpuTexture.mipLevel; ++_i6) {
                var _imgSize6 = FormatSize(gpuTexture.format, w, h, 1);
                var _view6 = new Uint8Array(_imgSize6);
                gl.compressedTexImage2D(WebGLConstants.TEXTURE_CUBE_MAP_POSITIVE_X + f, _i6, gpuTexture.glInternalFmt, w, h, 0, _view6);
                w = max(1, w >> 1);
                h = max(1, h >> 1);
              }
            }
          } else {
            // immutable by default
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
    var gl = device.gl;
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
    var gl = device.gl;
    var it = gpuSampler.glSamplers.values();
    var res = it.next();
    while (!res.done) {
      gl.deleteSampler(res.value);
      var glSamplerUnits = device.getStateCache().glSamplerUnits;
      for (var i = 0; i < glSamplerUnits.length; ++i) {
        if (glSamplerUnits[i] === res.value) {
          gl.bindSampler(i, null);
          glSamplerUnits[i] = null;
        }
      }
    }
    gpuSampler.glSamplers.clear();
  }
  function WebGL2CmdFuncCreateFramebuffer(device, gpuFramebuffer) {
    var cache = device.getStateCache();
    for (var i = 0; i < gpuFramebuffer.gpuColorViews.length; ++i) {
      var tex = gpuFramebuffer.gpuColorViews[i].gpuTexture;
      if (tex.isSwapchainTexture) {
        gpuFramebuffer.isOffscreen = false;
        return;
      }
    }
    var gl = device.gl;
    var attachments = [];
    var glFramebuffer = gl.createFramebuffer();
    if (glFramebuffer) {
      gpuFramebuffer.glFramebuffer = glFramebuffer;
      if (cache.glFramebuffer !== gpuFramebuffer.glFramebuffer) {
        gl.bindFramebuffer(WebGLConstants.FRAMEBUFFER, gpuFramebuffer.glFramebuffer);
      }
      for (var _i7 = 0; _i7 < gpuFramebuffer.gpuColorViews.length; ++_i7) {
        var colorTextureView = gpuFramebuffer.gpuColorViews[_i7];
        var colorTexture = colorTextureView.gpuTexture;
        if (colorTexture) {
          if (colorTexture.glTexture) {
            gl.framebufferTexture2D(WebGLConstants.FRAMEBUFFER, WebGLConstants.COLOR_ATTACHMENT0 + _i7, colorTexture.glTarget, colorTexture.glTexture, colorTextureView.baseLevel);
          } else {
            gl.framebufferRenderbuffer(WebGLConstants.FRAMEBUFFER, WebGLConstants.COLOR_ATTACHMENT0 + _i7, WebGLConstants.RENDERBUFFER, colorTexture.glRenderbuffer);
          }
          attachments.push(WebGLConstants.COLOR_ATTACHMENT0 + _i7);
          gpuFramebuffer.width = min(gpuFramebuffer.width, colorTexture.width >> colorTextureView.baseLevel);
          gpuFramebuffer.height = min(gpuFramebuffer.height, colorTexture.height >> colorTextureView.baseLevel);
        }
      }
      var dstView = gpuFramebuffer.gpuDepthStencilView;
      if (dstView) {
        var dst = dstView.gpuTexture;
        var glAttachment = FormatInfos[dst.format].hasStencil ? WebGLConstants.DEPTH_STENCIL_ATTACHMENT : WebGLConstants.DEPTH_ATTACHMENT;
        if (dst.glTexture) {
          gl.framebufferTexture2D(WebGLConstants.FRAMEBUFFER, glAttachment, dst.glTarget, dst.glTexture, gpuFramebuffer.gpuDepthStencilView.baseLevel);
        } else {
          gl.framebufferRenderbuffer(WebGLConstants.FRAMEBUFFER, glAttachment, WebGLConstants.RENDERBUFFER, dst.glRenderbuffer);
        }
        gpuFramebuffer.width = min(gpuFramebuffer.width, dst.width >> dstView.baseLevel);
        gpuFramebuffer.height = min(gpuFramebuffer.height, dst.height >> dstView.baseLevel);
      }
      gl.drawBuffers(attachments);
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
      if (cache.glFramebuffer !== gpuFramebuffer.glFramebuffer) {
        gl.bindFramebuffer(WebGLConstants.FRAMEBUFFER, cache.glFramebuffer);
      }
    }
  }
  function WebGL2CmdFuncDestroyFramebuffer(device, gpuFramebuffer) {
    var gl = device.gl;
    var cache = device.getStateCache();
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
    var gl = device.gl;
    var cache = device.getStateCache();
    var capabilities = device.capabilities;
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
          gl.shaderSource(gpuStage.glShader, "#version 300 es\n" + gpuStage.source);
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
    var enableEffectImport = !!(cclegacy.rendering && cclegacy.rendering.enableEffectImport);

    // link program
    for (var _k = 0; _k < gpuShader.gpuStages.length; _k++) {
      var gpuStage = gpuShader.gpuStages[_k];
      gl.attachShader(gpuShader.glProgram, gpuStage.glShader);
    }
    gl.linkProgram(gpuShader.glProgram);

    // detach & delete immediately
    for (var _k2 = 0; _k2 < gpuShader.gpuStages.length; _k2++) {
      var _gpuStage = gpuShader.gpuStages[_k2];
      if (_gpuStage.glShader) {
        gl.detachShader(gpuShader.glProgram, _gpuStage.glShader);
        gl.deleteShader(_gpuStage.glShader);
        _gpuStage.glShader = null;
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
        var varName = void 0;
        var nameOffset = attribInfo.name.indexOf('[');
        if (nameOffset !== -1) {
          varName = attribInfo.name.substring(0, nameOffset);
        } else {
          varName = attribInfo.name;
        }
        var glLoc = gl.getAttribLocation(gpuShader.glProgram, varName);
        var type = WebGLTypeToGFXType(attribInfo.type, gl);
        var stride = WebGLGetTypeSize(attribInfo.type, gl);
        gpuShader.glInputs[i] = {
          name: varName,
          type: type,
          stride: stride,
          count: attribInfo.size,
          size: stride * attribInfo.size,
          glType: attribInfo.type,
          glLoc: glLoc
        };
      }
    }

    // create uniform blocks
    var activeBlockCount = gl.getProgramParameter(gpuShader.glProgram, WebGLConstants.ACTIVE_UNIFORM_BLOCKS);
    var blockName;
    var blockIdx;
    var blockSize;
    var block;
    if (activeBlockCount) {
      gpuShader.glBlocks = new Array(activeBlockCount);
      for (var b = 0; b < activeBlockCount; ++b) {
        blockName = gl.getActiveUniformBlockName(gpuShader.glProgram, b);
        var _nameOffset = blockName.indexOf('[');
        if (_nameOffset !== -1) {
          blockName = blockName.substring(0, _nameOffset);
        }

        // blockIdx = gl.getUniformBlockIndex(gpuShader.glProgram, blockName);
        block = null;
        for (var _k3 = 0; _k3 < gpuShader.blocks.length; _k3++) {
          if (gpuShader.blocks[_k3].name === blockName) {
            block = gpuShader.blocks[_k3];
            break;
          }
        }
        if (!block) {
          errorID(16404, blockName);
        } else {
          // blockIdx = gl.getUniformBlockIndex(gpuShader.glProgram, blockName);
          blockIdx = b;
          blockSize = gl.getActiveUniformBlockParameter(gpuShader.glProgram, blockIdx, WebGLConstants.UNIFORM_BLOCK_DATA_SIZE);
          var glBinding = enableEffectImport ? block.flattened : block.binding + (device.bindingMappings.blockOffsets[block.set] || 0);
          gl.uniformBlockBinding(gpuShader.glProgram, blockIdx, glBinding);
          gpuShader.glBlocks[b] = {
            set: block.set,
            binding: block.binding,
            idx: blockIdx,
            name: blockName,
            size: blockSize,
            glBinding: glBinding
          };
        }
      }
    }

    // WebGL doesn't support Framebuffer Fetch
    for (var _i8 = 0; _i8 < gpuShader.subpassInputs.length; ++_i8) {
      var subpassInput = gpuShader.subpassInputs[_i8];
      gpuShader.samplerTextures.push(new UniformSamplerTexture(subpassInput.set, subpassInput.binding, subpassInput.name, Type.SAMPLER2D, subpassInput.count));
    }

    // create uniform sampler textures
    if (gpuShader.samplerTextures.length > 0) {
      gpuShader.glSamplerTextures = new Array(gpuShader.samplerTextures.length);
      for (var _i9 = 0; _i9 < gpuShader.samplerTextures.length; ++_i9) {
        var sampler = gpuShader.samplerTextures[_i9];
        gpuShader.glSamplerTextures[_i9] = {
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

    // texture unit index mapping optimization
    var glActiveSamplers = [];
    var glActiveSamplerLocations = [];
    var texUnitCacheMap = cache.texUnitCacheMap;
    if (!enableEffectImport) {
      var flexibleSetBaseOffset = 0;
      for (var _i10 = 0; _i10 < gpuShader.blocks.length; ++_i10) {
        if (gpuShader.blocks[_i10].set === device.bindingMappings.flexibleSet) {
          flexibleSetBaseOffset++;
        }
      }
      var arrayOffset = 0;
      for (var _i11 = 0; _i11 < gpuShader.samplerTextures.length; ++_i11) {
        var _sampler = gpuShader.samplerTextures[_i11];
        var _glLoc = gl.getUniformLocation(gpuShader.glProgram, _sampler.name);
        // wEcHAT just returns { id: -1 } for non-existing names /eyerolling
        if (_glLoc && _glLoc.id !== -1) {
          glActiveSamplers.push(gpuShader.glSamplerTextures[_i11]);
          glActiveSamplerLocations.push(_glLoc);
        }
        if (texUnitCacheMap[_sampler.name] === undefined) {
          var binding = _sampler.binding + device.bindingMappings.samplerTextureOffsets[_sampler.set] + arrayOffset;
          if (_sampler.set === device.bindingMappings.flexibleSet) {
            binding -= flexibleSetBaseOffset;
          }
          texUnitCacheMap[_sampler.name] = binding % capabilities.maxTextureUnits;
          arrayOffset += _sampler.count - 1;
        }
      }
    } else {
      for (var _i12 = 0; _i12 < gpuShader.samplerTextures.length; ++_i12) {
        var _sampler2 = gpuShader.samplerTextures[_i12];
        var _glLoc2 = gl.getUniformLocation(gpuShader.glProgram, _sampler2.name);
        // wEcHAT just returns { id: -1 } for non-existing names /eyerolling
        if (_glLoc2 && _glLoc2.id !== -1) {
          glActiveSamplers.push(gpuShader.glSamplerTextures[_i12]);
          glActiveSamplerLocations.push(_glLoc2);
        }
        if (texUnitCacheMap[_sampler2.name] === undefined) {
          texUnitCacheMap[_sampler2.name] = _sampler2.flattened % capabilities.maxTextureUnits;
        }
      }
    }
    if (glActiveSamplers.length) {
      var usedTexUnits = [];
      // try to reuse existing mappings first
      for (var _i13 = 0; _i13 < glActiveSamplers.length; ++_i13) {
        var glSampler = glActiveSamplers[_i13];
        var cachedUnit = texUnitCacheMap[glSampler.name];
        if (cachedUnit !== undefined) {
          glSampler.glLoc = glActiveSamplerLocations[_i13];
          for (var t = 0; t < glSampler.count; ++t) {
            while (usedTexUnits[cachedUnit]) {
              cachedUnit = (cachedUnit + 1) % capabilities.maxTextureUnits;
            }
            glSampler.units.push(cachedUnit);
            usedTexUnits[cachedUnit] = true;
          }
        }
      }
      // fill in the rest sequencially
      var unitIdx = 0;
      for (var _i14 = 0; _i14 < glActiveSamplers.length; ++_i14) {
        var _glSampler = glActiveSamplers[_i14];
        if (!_glSampler.glLoc) {
          _glSampler.glLoc = glActiveSamplerLocations[_i14];
          while (usedTexUnits[unitIdx]) {
            unitIdx++;
          }
          for (var _t = 0; _t < _glSampler.count; ++_t) {
            while (usedTexUnits[unitIdx]) {
              unitIdx = (unitIdx + 1) % capabilities.maxTextureUnits;
            }
            if (texUnitCacheMap[_glSampler.name] === undefined) {
              texUnitCacheMap[_glSampler.name] = unitIdx;
            }
            _glSampler.units.push(unitIdx);
            usedTexUnits[unitIdx] = true;
          }
        }
      }
      if (cache.glProgram !== gpuShader.glProgram) {
        gl.useProgram(gpuShader.glProgram);
      }
      for (var _k4 = 0; _k4 < glActiveSamplers.length; _k4++) {
        var _glSampler2 = glActiveSamplers[_k4];
        _glSampler2.glUnits = new Int32Array(_glSampler2.units);
        gl.uniform1iv(_glSampler2.glLoc, _glSampler2.glUnits);
      }
      if (cache.glProgram !== gpuShader.glProgram) {
        gl.useProgram(cache.glProgram);
      }
    }
    gpuShader.glSamplerTextures = glActiveSamplers;
  }
  function WebGL2CmdFuncDestroyShader(device, gpuShader) {
    var gl = device.gl;
    var cache = device.getStateCache();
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
    var gl = device.gl;
    gpuInputAssembler.glAttribs = new Array(gpuInputAssembler.attributes.length);
    var offsets = [0, 0, 0, 0, 0, 0, 0, 0];
    for (var i = 0; i < gpuInputAssembler.attributes.length; ++i) {
      var attrib = gpuInputAssembler.attributes[i];
      var stream = attrib.stream !== undefined ? attrib.stream : 0;
      // if (stream < gpuInputAssembler.gpuVertexBuffers.length) {

      var gpuBuffer = gpuInputAssembler.gpuVertexBuffers[stream];
      var glType = GFXFormatToWebGLType(attrib.format, gl);
      var size = FormatInfos[attrib.format].size;
      gpuInputAssembler.glAttribs[i] = {
        name: attrib.name,
        glBuffer: gpuBuffer.glBuffer,
        glType: glType,
        size: size,
        count: FormatInfos[attrib.format].count,
        stride: gpuBuffer.stride,
        componentCount: WebGLGetComponentCount(glType, gl),
        isNormalized: attrib.isNormalized !== undefined ? attrib.isNormalized : false,
        isInstanced: attrib.isInstanced !== undefined ? attrib.isInstanced : false,
        offset: offsets[stream]
      };
      offsets[stream] += size;
    }
  }
  function WebGL2CmdFuncDestroyInputAssembler(device, gpuInputAssembler) {
    var gl = device.gl;
    var cache = device.getStateCache();
    var it = gpuInputAssembler.glVAOs.values();
    var res = it.next();
    var glVAO = cache.glVAO;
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

  /** @mangle */

  function WebGL2CmdFuncBeginRenderPass(device, gpuRenderPass, gpuFramebuffer, renderArea, clearColors, clearDepth, clearStencil) {
    var gl = device.gl;
    var cache = device.getStateCache();
    var clears = 0;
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
      for (var j = 0; j < clearColors.length; ++j) {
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

                // We-chat mini-game, glClearBufferfv get INVALID_ENUM. MRT may not be supported. use clearColor instead.
                if (gpuRenderPass.colorAttachments.length === 1) {
                  var clearColor = clearColors[0];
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
                // invalidate the framebuffer
                gfxStateCache.invalidateAttachments.push(WebGLConstants.COLOR_ATTACHMENT0 + j);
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
                if (!cache.dss.depthWrite) {
                  gl.depthMask(true);
                }
                gl.clearDepth(clearDepth);
                clears |= WebGLConstants.DEPTH_BUFFER_BIT;
                break;
              }
            case LoadOp.DISCARD:
              {
                // invalidate the framebuffer
                gfxStateCache.invalidateAttachments.push(WebGLConstants.DEPTH_ATTACHMENT);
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
                  // invalidate the framebuffer
                  gfxStateCache.invalidateAttachments.push(WebGLConstants.STENCIL_ATTACHMENT);
                  break;
                }
              default:
            }
          }
        }
      } // if (curGPURenderPass.depthStencilAttachment)

      if (gpuFramebuffer.glFramebuffer && gfxStateCache.invalidateAttachments.length) {
        gl.invalidateFramebuffer(WebGLConstants.FRAMEBUFFER, gfxStateCache.invalidateAttachments);
      }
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
    } // if (gpuFramebuffer)
  }

  function WebGL2CmdFuncBindStates(device, gpuPipelineState, gpuInputAssembler, gpuDescriptorSets, dynamicOffsets, dynamicStates) {
    var gl = device.gl;
    var capabilities = device.capabilities;
    var cache = device.getStateCache();
    var cacheRs = cache.rs;
    var cacheDss = cache.dss;
    var cacheBs = cache.bs;
    var cacheBlendColor = cacheBs.blendColor;
    var gpuShader = gpuPipelineState && gpuPipelineState.gpuShader;
    var isShaderChanged = false;

    // bind pipeline
    if (gpuPipelineState && gfxStateCache.gpuPipelineState !== gpuPipelineState) {
      gfxStateCache.gpuPipelineState = gpuPipelineState;
      gfxStateCache.glPrimitive = gpuPipelineState.glPrimitive;
      if (gpuShader) {
        var glProgram = gpuShader.glProgram;
        if (cache.glProgram !== glProgram) {
          gl.useProgram(glProgram);
          cache.glProgram = glProgram;
          isShaderChanged = true;
        }
      }

      // rasterizer state
      var rs = gpuPipelineState.rs;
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
            default:
          }
          cacheRs.cullMode = rs.cullMode;
        }
        var isFrontFaceCCW = rs.isFrontFaceCCW; // boolean XOR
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
      } // rasterizater state

      // depth-stencil state
      var dss = gpuPipelineState.dss;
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

        // front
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

        // back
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
      } // depth-stencil state

      // blend state
      var bs = gpuPipelineState.bs;
      if (bs) {
        if (cacheBs.isA2C !== bs.isA2C) {
          if (bs.isA2C) {
            gl.enable(WebGLConstants.SAMPLE_ALPHA_TO_COVERAGE);
          } else {
            gl.disable(WebGLConstants.SAMPLE_ALPHA_TO_COVERAGE);
          }
          cacheBs.isA2C = bs.isA2C;
        }
        var blendColor = bs.blendColor;
        if (cacheBlendColor.x !== blendColor.x || cacheBlendColor.y !== blendColor.y || cacheBlendColor.z !== blendColor.z || cacheBlendColor.w !== blendColor.w) {
          gl.blendColor(blendColor.x, blendColor.y, blendColor.z, blendColor.w);
          cacheBlendColor.x = blendColor.x;
          cacheBlendColor.y = blendColor.y;
          cacheBlendColor.z = blendColor.z;
          cacheBlendColor.w = blendColor.w;
        }
        var target0 = bs.targets[0];
        var target0Cache = cache.bs.targets[0];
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
        var descriptorIndex = gpuDescriptorSet && gpuDescriptorSet.descriptorIndices[glBlock.binding];
        var gpuDescriptor = descriptorIndex >= 0 && gpuDescriptorSet.gpuDescriptors[descriptorIndex];
        if (!gpuDescriptor || !gpuDescriptor.gpuBuffer) {
          // error(`Buffer binding '${glBlock.name}' at set ${glBlock.set} binding ${glBlock.binding} is not bounded`);
          continue;
        }
        var dynamicOffsetIndexSet = dynamicOffsetIndices[glBlock.set];
        var dynamicOffsetIndex = dynamicOffsetIndexSet && dynamicOffsetIndexSet[glBlock.binding];
        var offset = gpuDescriptor.gpuBuffer.glOffset;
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
      var samplerLen = gpuShader.glSamplerTextures.length;
      for (var i = 0; i < samplerLen; i++) {
        var glSampler = gpuShader.glSamplerTextures[i];
        var _gpuDescriptorSet = gpuDescriptorSets[glSampler.set];
        var _descriptorIndex = _gpuDescriptorSet && _gpuDescriptorSet.descriptorIndices[glSampler.binding];
        var _gpuDescriptor = _descriptorIndex >= 0 && _gpuDescriptorSet.gpuDescriptors[_descriptorIndex];
        for (var l = 0; l < glSampler.units.length; l++) {
          var texUnit = glSampler.units[l];
          var glTexUnit = cache.glTexUnits[texUnit];
          if (!_gpuDescriptor || !_gpuDescriptor.gpuTextureView || !_gpuDescriptor.gpuTextureView.gpuTexture || !_gpuDescriptor.gpuSampler) {
            // error(`Sampler binding '${glSampler.name}' at set ${glSampler.set} binding ${glSampler.binding} index ${l} is not bounded`);
            continue;
          }
          var gpuTextureView = _gpuDescriptor.gpuTextureView;
          var gpuTexture = gpuTextureView.gpuTexture;
          var minLod = gpuTextureView.baseLevel;
          var maxLod = minLod + gpuTextureView.levelCount;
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
            var _gpuDescriptor2 = _gpuDescriptor,
              gpuSampler = _gpuDescriptor2.gpuSampler; // get sampler with different mipmap levels
            var _glSampler3 = gpuSampler.getGLSampler(device, minLod, maxLod);
            if (cache.glSamplerUnits[texUnit] !== _glSampler3) {
              gl.bindSampler(texUnit, _glSampler3);
              cache.glSamplerUnits[texUnit] = _glSampler3;
            }
          }
          _gpuDescriptor = _gpuDescriptorSet.gpuDescriptors[++_descriptorIndex];
        }
      }
    } // bind descriptor sets

    // bind vertex/index buffer
    if (gpuInputAssembler && gpuShader && (isShaderChanged || gfxStateCache.gpuInputAssembler !== gpuInputAssembler)) {
      gfxStateCache.gpuInputAssembler = gpuInputAssembler;
      if (device.extensions.useVAO) {
        // check vao
        var glVAO = gpuInputAssembler.glVAOs.get(gpuShader.glProgram);
        if (!glVAO) {
          glVAO = gl.createVertexArray();
          gpuInputAssembler.glVAOs.set(gpuShader.glProgram, glVAO);
          gl.bindVertexArray(glVAO);
          gl.bindBuffer(WebGLConstants.ARRAY_BUFFER, null);
          gl.bindBuffer(WebGLConstants.ELEMENT_ARRAY_BUFFER, null);
          cache.glArrayBuffer = null;
          cache.glElementArrayBuffer = null;
          var glAttrib;
          for (var _j = 0; _j < gpuShader.glInputs.length; _j++) {
            var glInput = gpuShader.glInputs[_j];
            glAttrib = null;
            for (var k = 0; k < gpuInputAssembler.glAttribs.length; k++) {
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
                gl.vertexAttribDivisor(glLoc, glAttrib.isInstanced ? 1 : 0);
              }
            }
          }
          var gpuBuffer = gpuInputAssembler.gpuIndexBuffer;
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
        for (var a = 0; a < capabilities.maxVertexAttributes; ++a) {
          cache.glCurrentAttribLocs[a] = false;
        }
        for (var _j2 = 0; _j2 < gpuShader.glInputs.length; _j2++) {
          var _glInput = gpuShader.glInputs[_j2];
          var _glAttrib = null;
          for (var _k5 = 0; _k5 < gpuInputAssembler.glAttribs.length; _k5++) {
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
              var _glLoc3 = _glInput.glLoc + _c;
              var _attribOffset = _glAttrib.offset + _glAttrib.size * _c;
              if (!cache.glEnabledAttribLocs[_glLoc3] && _glLoc3 >= 0) {
                gl.enableVertexAttribArray(_glLoc3);
                cache.glEnabledAttribLocs[_glLoc3] = true;
              }
              cache.glCurrentAttribLocs[_glLoc3] = true;
              gl.vertexAttribPointer(_glLoc3, _glAttrib.count, _glAttrib.glType, _glAttrib.isNormalized, _glAttrib.stride, _attribOffset);
              gl.vertexAttribDivisor(_glLoc3, _glAttrib.isInstanced ? 1 : 0);
            }
          }
        } // for

        var _gpuBuffer = gpuInputAssembler.gpuIndexBuffer;
        if (_gpuBuffer) {
          if (cache.glElementArrayBuffer !== _gpuBuffer.glBuffer) {
            gl.bindBuffer(WebGLConstants.ELEMENT_ARRAY_BUFFER, _gpuBuffer.glBuffer);
            cache.glElementArrayBuffer = _gpuBuffer.glBuffer;
          }
        }
        for (var _a = 0; _a < capabilities.maxVertexAttributes; ++_a) {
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
      for (var _k6 = 0; _k6 < dsLen; _k6++) {
        var dynamicState = gpuPipelineState.dynamicStates[_k6];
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
              var blendConstant = dynamicStates.blendConstant;
              if (cacheBlendColor.x !== blendConstant.x || cacheBlendColor.y !== blendConstant.y || cacheBlendColor.z !== blendConstant.z || cacheBlendColor.w !== blendConstant.w) {
                gl.blendColor(blendConstant.x, blendConstant.y, blendConstant.z, blendConstant.w);
                cacheBlendColor.copy(blendConstant);
              }
              break;
            }
          case DynamicStateFlagBit.STENCIL_WRITE_MASK:
            {
              var front = dynamicStates.stencilStatesFront;
              var back = dynamicStates.stencilStatesBack;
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
              var _front = dynamicStates.stencilStatesFront;
              var _back = dynamicStates.stencilStatesBack;
              if (cacheDss.stencilRefFront !== _front.reference || cacheDss.stencilReadMaskFront !== _front.compareMask) {
                gl.stencilFuncSeparate(WebGLConstants.FRONT, WebGLCmpFuncs[cacheDss.stencilFuncFront], _front.reference, _front.compareMask);
                cacheDss.stencilRefFront = _front.reference;
                cacheDss.stencilReadMaskFront = _front.compareMask;
              }
              if (cacheDss.stencilRefBack !== _back.reference || cacheDss.stencilReadMaskBack !== _back.compareMask) {
                gl.stencilFuncSeparate(WebGLConstants.BACK, WebGLCmpFuncs[cacheDss.stencilFuncBack], _back.reference, _back.compareMask);
                cacheDss.stencilRefBack = _back.reference;
                cacheDss.stencilReadMaskBack = _back.compareMask;
              }
              break;
            }
          default:
        } // switch
      } // for
    } // update dynamic states
  }

  function WebGL2CmdFuncDraw(device, drawInfo) {
    var gl = device.gl;
    var gpuInputAssembler = gfxStateCache.gpuInputAssembler,
      glPrimitive = gfxStateCache.glPrimitive;
    var md = device.extensions.WEBGL_multi_draw;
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
            for (var _j3 = 0; _j3 < indirects.drawCount; _j3++) {
              if (indirects.instances[_j3]) {
                gl.drawElementsInstanced(glPrimitive, indirects.counts[_j3], gpuInputAssembler.glIndexType, indirects.byteOffsets[_j3], indirects.instances[_j3]);
              } else {
                gl.drawElements(glPrimitive, indirects.counts[_j3], gpuInputAssembler.glIndexType, indirects.byteOffsets[_j3]);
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
          for (var _j4 = 0; _j4 < indirects.drawCount; _j4++) {
            if (indirects.instances[_j4]) {
              gl.drawArraysInstanced(glPrimitive, indirects.offsets[_j4], indirects.counts[_j4], indirects.instances[_j4]);
            } else {
              gl.drawArrays(glPrimitive, indirects.offsets[_j4], indirects.counts[_j4]);
            }
          }
        }
      } else if (drawInfo.instanceCount) {
        if (indexBuffer) {
          if (drawInfo.indexCount > 0) {
            var offset = drawInfo.firstIndex * indexBuffer.stride;
            gl.drawElementsInstanced(glPrimitive, drawInfo.indexCount, gpuInputAssembler.glIndexType, offset, drawInfo.instanceCount);
          }
        } else if (drawInfo.vertexCount > 0) {
          gl.drawArraysInstanced(glPrimitive, drawInfo.firstVertex, drawInfo.vertexCount, drawInfo.instanceCount);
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
  function toUseTexImage2D(texImages, regions) {
    if (texImages.length > 1 || regions.length > 1) return false;
    var isVideoElement = texImages[0] instanceof HTMLVideoElement;
    if (isVideoElement) {
      var videoElement = texImages[0];
      var isSameSize = regions[0].texOffset.x === 0 && regions[0].texOffset.y === 0 && regions[0].texExtent.width === videoElement.videoWidth && regions[0].texExtent.height === videoElement.videoHeight;
      return isSameSize;
    }
    return false;
  }
  function WebGL2CmdFuncCopyTexImagesToTexture(device, texImages, gpuTexture, regions) {
    var gl = device.gl;
    var cache = device.getStateCache();
    var glTexUnit = cache.glTexUnits[cache.texUnit];
    if (glTexUnit.glTexture !== gpuTexture.glTexture) {
      gl.bindTexture(gpuTexture.glTarget, gpuTexture.glTexture);
      glTexUnit.glTexture = gpuTexture.glTexture;
    }
    var n = 0;
    var f = 0;
    switch (gpuTexture.glTarget) {
      case WebGLConstants.TEXTURE_2D:
        {
          if (gpuTexture.flags & TextureFlagBit.MUTABLE_STORAGE || toUseTexImage2D(texImages, regions)) {
            gl.texImage2D(WebGLConstants.TEXTURE_2D, regions[0].texSubres.mipLevel, gpuTexture.glInternalFmt, regions[0].texExtent.width, regions[0].texExtent.height, 0, gpuTexture.glFormat, gpuTexture.glType, texImages[0]);
          } else {
            for (var k = 0; k < regions.length; k++) {
              var region = regions[k];
              gl.texSubImage2D(WebGLConstants.TEXTURE_2D, region.texSubres.mipLevel, region.texOffset.x, region.texOffset.y, gpuTexture.glFormat, gpuTexture.glType, texImages[n++]);
            }
          }
          break;
        }
      case WebGLConstants.TEXTURE_CUBE_MAP:
        {
          for (var _k7 = 0; _k7 < regions.length; _k7++) {
            var _region = regions[_k7];
            var regionTexSubres = _region.texSubres;
            var regionTexOffset = _region.texOffset;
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
    if (gpuTexture.flags & TextureFlagBit.GEN_MIPMAP) {
      gl.generateMipmap(gpuTexture.glTarget);
    }
  }
  function pixelBufferPick(buffer, format, offset, stride, extent) {
    var blockHeight = formatAlignment(format).height;
    var bufferSize = FormatSize(format, extent.width, extent.height, extent.depth);
    var rowStrideSize = FormatSize(format, stride.width, 1, 1);
    var sliceStrideSize = FormatSize(format, stride.width, stride.height, 1);
    var destRowSize = FormatSize(format, extent.width, 1, 1);
    var ArrayBufferCtor = getTypedArrayConstructor(FormatInfos[format]);
    if (stagingBuffer.byteLength < bufferSize) {
      stagingBuffer = new Uint8Array(bufferSize);
    }
    var destOffset = 0;
    var bufferOffset = offset;
    for (var i = 0; i < extent.depth; i++) {
      bufferOffset = offset + sliceStrideSize * i;
      for (var j = 0; j < extent.height; j += blockHeight) {
        stagingBuffer.subarray(destOffset, destOffset + destRowSize).set(new Uint8Array(buffer.buffer, buffer.byteOffset + bufferOffset, destRowSize));
        destOffset += destRowSize;
        bufferOffset += rowStrideSize;
      }
    }
    var length = bufferSize / ArrayBufferCtor.BYTES_PER_ELEMENT;
    assertID(Number.isInteger(length), 9101);
    return new ArrayBufferCtor(stagingBuffer.buffer, 0, length);
  }
  function WebGL2CmdFuncCopyBuffersToTexture(device, buffers, gpuTexture, regions) {
    var gl = device.gl;
    var cache = device.getStateCache();
    var glTexUnit = cache.glTexUnits[cache.texUnit];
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
          for (var k = 0; k < regions.length; k++) {
            var region = regions[k];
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
            } else if (gpuTexture.glInternalFmt !== WebGL2EXT.COMPRESSED_RGB_ETC1_WEBGL) {
              gl.compressedTexSubImage2D(WebGLConstants.TEXTURE_2D, mipLevel, offset.x, offset.y, destWidth, destHeight, gpuTexture.glFormat, pixels);
            } else {
              // WEBGL_compressed_texture_etc1
              gl.compressedTexImage2D(WebGLConstants.TEXTURE_2D, mipLevel, gpuTexture.glInternalFmt, destWidth, destHeight, 0, pixels);
            }
          }
          break;
        }
      case WebGLConstants.TEXTURE_2D_ARRAY:
        {
          for (var _k8 = 0; _k8 < regions.length; _k8++) {
            var _region2 = regions[_k8];
            var _mipLevel = _region2.texSubres.mipLevel;
            var _regionTexOffset = _region2.texOffset;
            var _regionTexExtent = _region2.texExtent;
            var _regionTexExtentWidth = _regionTexExtent.width;
            var _regionTexExtentHeight = _regionTexExtent.height;
            var _blockSizeWidth = blockSize.width;
            var _blockSizeHeight = blockSize.height;
            var _regionBuffStride = _region2.buffStride;
            var regionTexSubres = _region2.texSubres;
            offset.x = _regionTexOffset.x === 0 ? 0 : alignTo(_regionTexOffset.x, _blockSizeWidth);
            offset.y = _regionTexOffset.y === 0 ? 0 : alignTo(_regionTexOffset.y, _blockSizeHeight);
            extent.width = _regionTexExtentWidth < _blockSizeWidth ? _regionTexExtentWidth : alignTo(_regionTexExtentWidth, _blockSizeWidth);
            extent.height = _regionTexExtentHeight < _blockSizeHeight ? _regionTexExtentWidth : alignTo(_regionTexExtentHeight, _blockSizeHeight);
            extent.depth = 1;
            stride.width = _regionBuffStride > 0 ? _regionBuffStride : extent.width;
            stride.height = _region2.buffTexHeight > 0 ? _region2.buffTexHeight : extent.height;
            var _destWidth = _regionTexExtentWidth + offset.x === gpuTexture.width >> _mipLevel ? _regionTexExtentWidth : extent.width;
            var _destHeight = _regionTexExtentHeight + offset.y === gpuTexture.height >> _mipLevel ? _regionTexExtentHeight : extent.height;
            var fcount = regionTexSubres.baseArrayLayer + regionTexSubres.layerCount;
            for (f = regionTexSubres.baseArrayLayer; f < fcount; ++f) {
              offset.z = f;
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
                gl.texSubImage3D(WebGLConstants.TEXTURE_2D_ARRAY, _mipLevel, offset.x, offset.y, offset.z, _destWidth, _destHeight, extent.depth, gpuTexture.glFormat, gpuTexture.glType, _pixels);
              } else if (gpuTexture.glInternalFmt !== WebGL2EXT.COMPRESSED_RGB_ETC1_WEBGL) {
                gl.compressedTexSubImage3D(WebGLConstants.TEXTURE_2D_ARRAY, _mipLevel, offset.x, offset.y, offset.z, _destWidth, _destHeight, extent.depth, gpuTexture.glFormat, _pixels);
              } else {
                // WEBGL_compressed_texture_etc1
                gl.compressedTexImage3D(WebGLConstants.TEXTURE_2D_ARRAY, _mipLevel, gpuTexture.glInternalFmt, _destWidth, _destHeight, extent.depth, 0, _pixels);
              }
            }
          }
          break;
        }
      case WebGLConstants.TEXTURE_3D:
        {
          for (var _k9 = 0; _k9 < regions.length; _k9++) {
            var _region3 = regions[_k9];
            var _mipLevel2 = _region3.texSubres.mipLevel;
            var _regionTexOffset2 = _region3.texOffset;
            var _regionTexExtent2 = _region3.texExtent;
            var _regionTexExtentWidth2 = _regionTexExtent2.width;
            var _regionTexExtentHeight2 = _regionTexExtent2.height;
            var _blockSizeWidth2 = blockSize.width;
            var _blockSizeHeight2 = blockSize.height;
            var _regionBuffStride2 = _region3.buffStride;
            offset.x = _regionTexOffset2.x === 0 ? 0 : alignTo(_regionTexOffset2.x, _blockSizeWidth2);
            offset.y = _regionTexOffset2.y === 0 ? 0 : alignTo(_regionTexOffset2.y, _blockSizeHeight2);
            offset.z = _regionTexOffset2.z;
            extent.width = _regionTexExtentWidth2 < _blockSizeWidth2 ? _regionTexExtentWidth2 : alignTo(_regionTexExtentWidth2, _blockSizeWidth2);
            extent.height = _regionTexExtentHeight2 < _blockSizeHeight2 ? _regionTexExtentWidth2 : alignTo(_regionTexExtentHeight2, _blockSizeHeight2);
            extent.depth = _regionTexExtent2.depth;
            stride.width = _regionBuffStride2 > 0 ? _regionBuffStride2 : extent.width;
            stride.height = _region3.buffTexHeight > 0 ? _region3.buffTexHeight : extent.height;
            var _destWidth2 = _regionTexExtentWidth2 + offset.x === gpuTexture.width >> _mipLevel2 ? _regionTexExtentWidth2 : extent.width;
            var _destHeight2 = _regionTexExtentHeight2 + offset.y === gpuTexture.height >> _mipLevel2 ? _regionTexExtentHeight2 : extent.height;
            var _pixels2 = void 0;
            var _buffer2 = buffers[n++];
            if (stride.width === extent.width && stride.height === extent.height) {
              var _length2 = FormatSize(gpuTexture.format, _destWidth2, _destHeight2, extent.depth) / ArrayBufferCtor.BYTES_PER_ELEMENT;
              assertID(Number.isInteger(_length2), 9101);
              _pixels2 = new ArrayBufferCtor(_buffer2.buffer, _buffer2.byteOffset + _region3.buffOffset, _length2);
            } else {
              _pixels2 = pixelBufferPick(_buffer2, gpuTexture.format, _region3.buffOffset, stride, extent);
            }
            if (!isCompressed) {
              gl.texSubImage3D(WebGLConstants.TEXTURE_2D_ARRAY, _mipLevel2, offset.x, offset.y, offset.z, _destWidth2, _destHeight2, extent.depth, gpuTexture.glFormat, gpuTexture.glType, _pixels2);
            } else if (gpuTexture.glInternalFmt !== WebGL2EXT.COMPRESSED_RGB_ETC1_WEBGL) {
              gl.compressedTexSubImage3D(WebGLConstants.TEXTURE_2D_ARRAY, _mipLevel2, offset.x, offset.y, offset.z, _destWidth2, _destHeight2, extent.depth, gpuTexture.glFormat, _pixels2);
            } else {
              // WEBGL_compressed_texture_etc1
              gl.compressedTexImage3D(WebGLConstants.TEXTURE_2D_ARRAY, _mipLevel2, gpuTexture.glInternalFmt, _destWidth2, _destHeight2, extent.depth, 0, _pixels2);
            }
          }
          break;
        }
      case WebGLConstants.TEXTURE_CUBE_MAP:
        {
          for (var _k10 = 0; _k10 < regions.length; _k10++) {
            var _region4 = regions[_k10];
            var _mipLevel3 = _region4.texSubres.mipLevel;
            var _regionTexOffset3 = _region4.texOffset;
            var _regionTexExtent3 = _region4.texExtent;
            var _regionTexExtentWidth3 = _regionTexExtent3.width;
            var _regionTexExtentHeight3 = _regionTexExtent3.height;
            var _blockSizeWidth3 = blockSize.width;
            var _blockSizeHeight3 = blockSize.height;
            var _regionBuffStride3 = _region4.buffStride;
            var _regionTexSubres = _region4.texSubres;
            offset.x = _regionTexOffset3.x === 0 ? 0 : alignTo(_regionTexOffset3.x, _blockSizeWidth3);
            offset.y = _regionTexOffset3.y === 0 ? 0 : alignTo(_regionTexOffset3.y, _blockSizeHeight3);
            extent.width = _regionTexExtentWidth3 < _blockSizeWidth3 ? _regionTexExtentWidth3 : alignTo(_regionTexExtentWidth3, _blockSizeWidth3);
            extent.height = _regionTexExtentHeight3 < _blockSizeHeight3 ? _regionTexExtentWidth3 : alignTo(_regionTexExtentHeight3, _blockSizeHeight3);
            stride.width = _regionBuffStride3 > 0 ? _regionBuffStride3 : extent.width;
            stride.height = _region4.buffTexHeight > 0 ? _region4.buffTexHeight : extent.height;
            var _destWidth3 = _regionTexExtentWidth3 + offset.x === gpuTexture.width >> _mipLevel3 ? _regionTexExtentWidth3 : extent.width;
            var _destHeight3 = _regionTexExtentHeight3 + offset.y === gpuTexture.height >> _mipLevel3 ? _regionTexExtentHeight3 : extent.height;
            var _fcount = _regionTexSubres.baseArrayLayer + _regionTexSubres.layerCount;
            for (f = _regionTexSubres.baseArrayLayer; f < _fcount; ++f) {
              var _pixels3 = void 0;
              var _buffer3 = buffers[n++];
              if (stride.width === extent.width && stride.height === extent.height) {
                var _length3 = FormatSize(gpuTexture.format, _destWidth3, _destHeight3, 1) / ArrayBufferCtor.BYTES_PER_ELEMENT;
                assertID(Number.isInteger(_length3), 9101);
                _pixels3 = new ArrayBufferCtor(_buffer3.buffer, _buffer3.byteOffset + _region4.buffOffset, _length3);
              } else {
                _pixels3 = pixelBufferPick(_buffer3, gpuTexture.format, _region4.buffOffset, stride, extent);
              }
              if (!isCompressed) {
                gl.texSubImage2D(WebGLConstants.TEXTURE_CUBE_MAP_POSITIVE_X + f, _mipLevel3, offset.x, offset.y, _destWidth3, _destHeight3, gpuTexture.glFormat, gpuTexture.glType, _pixels3);
              } else if (gpuTexture.glInternalFmt !== WebGL2EXT.COMPRESSED_RGB_ETC1_WEBGL) {
                gl.compressedTexSubImage2D(WebGLConstants.TEXTURE_CUBE_MAP_POSITIVE_X + f, _mipLevel3, offset.x, offset.y, _destWidth3, _destHeight3, gpuTexture.glFormat, _pixels3);
              } else {
                // WEBGL_compressed_texture_etc1
                gl.compressedTexImage2D(WebGLConstants.TEXTURE_CUBE_MAP_POSITIVE_X + f, _mipLevel3, gpuTexture.glInternalFmt, _destWidth3, _destHeight3, 0, _pixels3);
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
    var gl = device.gl;
    var cache = device.getStateCache();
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
  function WebGL2CmdFuncBlitFramebuffer(device, src, dst, srcRect, dstRect, filter) {
    var gl = device.gl;
    var cache = device.getStateCache();
    if (cache.glReadFramebuffer !== src.glFramebuffer) {
      gl.bindFramebuffer(WebGLConstants.READ_FRAMEBUFFER, src.glFramebuffer);
      cache.glReadFramebuffer = src.glFramebuffer;
    }
    var rebindFBO = dst.glFramebuffer !== cache.glFramebuffer;
    if (rebindFBO) {
      gl.bindFramebuffer(WebGLConstants.DRAW_FRAMEBUFFER, dst.glFramebuffer);
    }
    var mask = 0;
    if (src.gpuColorViews.length > 0) {
      mask |= WebGLConstants.COLOR_BUFFER_BIT;
    }
    if (src.gpuDepthStencilView) {
      mask |= WebGLConstants.DEPTH_BUFFER_BIT;
      if (FormatInfos[src.gpuDepthStencilView.gpuTexture.format].hasStencil) {
        mask |= WebGLConstants.STENCIL_BUFFER_BIT;
      }
    }
    var glFilter = filter === Filter.LINEAR || filter === Filter.ANISOTROPIC ? WebGLConstants.LINEAR : WebGLConstants.NEAREST;
    gl.blitFramebuffer(srcRect.x, srcRect.y, srcRect.x + srcRect.width, srcRect.y + srcRect.height, dstRect.x, dstRect.y, dstRect.x + dstRect.width, dstRect.y + dstRect.height, mask, glFilter);
    if (rebindFBO) {
      gl.bindFramebuffer(WebGLConstants.FRAMEBUFFER, cache.glFramebuffer);
    }
  }
  function bindDrawFramebuffer(gl, framebuffer, cache) {
    gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, framebuffer);
    cache.glFramebuffer = framebuffer;
  }
  function WebGL2CmdFuncBlitTexture(device, src, dst, regions, filter) {
    var gl = device.gl;
    var cache = device.getStateCache();
    var blitManager = device.blitManager;
    if (!blitManager) {
      return;
    }

    // logic different from native, because framebuffer-map is not implemented in webgl2
    var glFilter = filter === Filter.LINEAR || filter === Filter.ANISOTROPIC ? WebGLConstants.LINEAR : WebGLConstants.NEAREST;
    var srcFramebuffer = blitManager.srcFramebuffer;
    var dstFramebuffer = blitManager.dstFramebuffer;
    var origReadFBO = cache.glReadFramebuffer;
    var origDrawFBO = cache.glFramebuffer;
    var srcMip = regions[0].srcSubres.mipLevel;
    var dstMip = regions[0].dstSubres.mipLevel;
    var blitInfo = function blitInfo(formatInfo) {
      var mask = 0;
      var attachment = WebGLConstants.COLOR_ATTACHMENT0;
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
        mask: mask,
        attachment: attachment
      };
    };
    var regionIndices = regions.map(function (_, i) {
      return i;
    });
    regionIndices.sort(function (a, b) {
      return regions[a].srcSubres.mipLevel - regions[b].srcSubres.mipLevel;
    });
    var _blitInfo = blitInfo(FormatInfos[src.format]),
      srcMask = _blitInfo.mask,
      srcAttachment = _blitInfo.attachment;
    var _blitInfo2 = blitInfo(FormatInfos[dst.format]),
      dstMask = _blitInfo2.mask,
      dstAttachment = _blitInfo2.attachment;
    if (cache.glReadFramebuffer !== srcFramebuffer) {
      gl.bindFramebuffer(WebGLConstants.READ_FRAMEBUFFER, srcFramebuffer);
      cache.glReadFramebuffer = srcFramebuffer;
    }
    if (src.glTexture) {
      gl.framebufferTexture2D(WebGLConstants.READ_FRAMEBUFFER, srcAttachment, src.glTarget, src.glTexture, srcMip);
    } else {
      gl.framebufferRenderbuffer(WebGLConstants.READ_FRAMEBUFFER, srcAttachment, WebGLConstants.RENDERBUFFER, src.glRenderbuffer);
    }
    var status = gl.checkFramebufferStatus(gl.READ_FRAMEBUFFER);
    if (status !== gl.FRAMEBUFFER_COMPLETE) {
      warnID(16318);
    }
    var isSwapchain = dst.isSwapchainTexture;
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
    for (var i = 0; i < regionIndices.length; i++) {
      var region = regions[regionIndices[i]];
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

    // restore fbo state
    if (cache.glReadFramebuffer !== origReadFBO) {
      gl.bindFramebuffer(WebGLConstants.READ_FRAMEBUFFER, origReadFBO);
      cache.glReadFramebuffer = origReadFBO;
    }
    if (cache.glFramebuffer !== origDrawFBO) {
      gl.bindFramebuffer(WebGLConstants.DRAW_FRAMEBUFFER, origDrawFBO);
      cache.glFramebuffer = origDrawFBO;
    }
  }
  _export({
    GFXFormatToWebGLType: GFXFormatToWebGLType,
    GFXFormatToWebGLInternalFormat: GFXFormatToWebGLInternalFormat,
    GFXFormatToWebGLFormat: GFXFormatToWebGLFormat,
    WebGL2CmdFuncCreateBuffer: WebGL2CmdFuncCreateBuffer,
    WebGL2CmdFuncDestroyBuffer: WebGL2CmdFuncDestroyBuffer,
    WebGL2CmdFuncResizeBuffer: WebGL2CmdFuncResizeBuffer,
    WebGL2CmdFuncUpdateBuffer: WebGL2CmdFuncUpdateBuffer,
    WebGL2CmdFuncCreateTexture: WebGL2CmdFuncCreateTexture,
    WebGL2CmdFuncDestroyTexture: WebGL2CmdFuncDestroyTexture,
    WebGL2CmdFuncResizeTexture: WebGL2CmdFuncResizeTexture,
    WebGL2CmdFuncPrepareSamplerInfo: WebGL2CmdFuncPrepareSamplerInfo,
    WebGL2CmdFuncDestroySampler: WebGL2CmdFuncDestroySampler,
    WebGL2CmdFuncCreateFramebuffer: WebGL2CmdFuncCreateFramebuffer,
    WebGL2CmdFuncDestroyFramebuffer: WebGL2CmdFuncDestroyFramebuffer,
    WebGL2CmdFuncCreateShader: WebGL2CmdFuncCreateShader,
    WebGL2CmdFuncDestroyShader: WebGL2CmdFuncDestroyShader,
    WebGL2CmdFuncCreateInputAssember: WebGL2CmdFuncCreateInputAssember,
    WebGL2CmdFuncDestroyInputAssembler: WebGL2CmdFuncDestroyInputAssembler,
    WebGL2CmdFuncBeginRenderPass: WebGL2CmdFuncBeginRenderPass,
    WebGL2CmdFuncBindStates: WebGL2CmdFuncBindStates,
    WebGL2CmdFuncDraw: WebGL2CmdFuncDraw,
    WebGL2CmdFuncCopyTexImagesToTexture: WebGL2CmdFuncCopyTexImagesToTexture,
    WebGL2CmdFuncCopyBuffersToTexture: WebGL2CmdFuncCopyBuffersToTexture,
    WebGL2CmdFuncCopyTextureToBuffers: WebGL2CmdFuncCopyTextureToBuffers,
    WebGL2CmdFuncBlitFramebuffer: WebGL2CmdFuncBlitFramebuffer,
    WebGL2CmdFuncBlitTexture: WebGL2CmdFuncBlitTexture
  });
  return {
    setters: [function (_palSystemInfo) {
      systemInfo = _palSystemInfo.systemInfo;
    }, function (_baseDefineJs) {
      BufferUsageBit = _baseDefineJs.BufferUsageBit;
      ColorMask = _baseDefineJs.ColorMask;
      CullMode = _baseDefineJs.CullMode;
      DynamicStateFlagBit = _baseDefineJs.DynamicStateFlagBit;
      Filter = _baseDefineJs.Filter;
      Format = _baseDefineJs.Format;
      TextureType = _baseDefineJs.TextureType;
      Type = _baseDefineJs.Type;
      FormatInfos = _baseDefineJs.FormatInfos;
      FormatSize = _baseDefineJs.FormatSize;
      LoadOp = _baseDefineJs.LoadOp;
      MemoryUsageBit = _baseDefineJs.MemoryUsageBit;
      SampleCount = _baseDefineJs.SampleCount;
      ShaderStageFlagBit = _baseDefineJs.ShaderStageFlagBit;
      TextureFlagBit = _baseDefineJs.TextureFlagBit;
      UniformSamplerTexture = _baseDefineJs.UniformSamplerTexture;
      alignTo = _baseDefineJs.alignTo;
      Extent = _baseDefineJs.Extent;
      formatAlignment = _baseDefineJs.formatAlignment;
      getTypedArrayConstructor = _baseDefineJs.getTypedArrayConstructor;
      Offset = _baseDefineJs.Offset;
    }, function (_webgl2DefineJs) {
      WebGL2EXT = _webgl2DefineJs.WebGL2EXT;
    }, function (_corePlatformDebugJs) {
      error = _corePlatformDebugJs.error;
      errorID = _corePlatformDebugJs.errorID;
      assertID = _corePlatformDebugJs.assertID;
      debugID = _corePlatformDebugJs.debugID;
      warnID = _corePlatformDebugJs.warnID;
    }, function (_glConstantsJs) {
      WebGLConstants = _glConstantsJs.WebGLConstants;
    }, function (_coreGlobalExportsJs) {
      cclegacy = _coreGlobalExportsJs.cclegacy;
    }, function (_palSystemInfoEnumTypeIndexJs) {
      OS = _palSystemInfoEnumTypeIndexJs.OS;
    }],
    execute: function () {
      WebGLWraps = [WebGLConstants.REPEAT, WebGLConstants.MIRRORED_REPEAT, WebGLConstants.CLAMP_TO_EDGE, WebGLConstants.CLAMP_TO_EDGE];
      _f32v4 = new Float32Array(4);
      max = Math.max;
      min = Math.min;
      WebGLCmpFuncs = [WebGLConstants.NEVER, WebGLConstants.LESS, WebGLConstants.EQUAL, WebGLConstants.LEQUAL, WebGLConstants.GREATER, WebGLConstants.NOTEQUAL, WebGLConstants.GEQUAL, WebGLConstants.ALWAYS];
      WebGLStencilOps = [WebGLConstants.ZERO, WebGLConstants.KEEP, WebGLConstants.REPLACE, WebGLConstants.INCR, WebGLConstants.DECR, WebGLConstants.INVERT, WebGLConstants.INCR_WRAP, WebGLConstants.DECR_WRAP];
      WebGLBlendOps = [WebGLConstants.FUNC_ADD, WebGLConstants.FUNC_SUBTRACT, WebGLConstants.FUNC_REVERSE_SUBTRACT, WebGLConstants.MIN, WebGLConstants.MAX];
      WebGLBlendFactors = [WebGLConstants.ZERO, WebGLConstants.ONE, WebGLConstants.SRC_ALPHA, WebGLConstants.DST_ALPHA, WebGLConstants.ONE_MINUS_SRC_ALPHA, WebGLConstants.ONE_MINUS_DST_ALPHA, WebGLConstants.SRC_COLOR, WebGLConstants.DST_COLOR, WebGLConstants.ONE_MINUS_SRC_COLOR, WebGLConstants.ONE_MINUS_DST_COLOR, WebGLConstants.SRC_ALPHA_SATURATE, WebGLConstants.CONSTANT_COLOR, WebGLConstants.ONE_MINUS_CONSTANT_COLOR, WebGLConstants.CONSTANT_ALPHA, WebGLConstants.ONE_MINUS_CONSTANT_ALPHA];
      /** @mangle */
      gfxStateCache = {
        gpuPipelineState: null,
        gpuInputAssembler: null,
        glPrimitive: 0,
        invalidateAttachments: []
      };
      stagingBuffer = new Uint8Array(1);
    }
  };
});