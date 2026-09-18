System.register("q-bundled:///fs/cocos/gfx/webgl/webgl-swapchain.js", ["../../../../virtual/internal%253Aconstants.js", "pal/system-info", "./webgl-state-cache.js", "./webgl-texture.js", "../base/define.js", "../base/swapchain.js", "./webgl-define.js", "../../../pal/system-info/enum-type/index.js", "./webgl-gpu-objects.js", "../gl-constants.js", "../../core/platform/macro.js", "../../core/platform/debug.js"], function (_export, _context) {
  "use strict";

  var ALIPAY, RUNTIME_BASED, BYTEDANCE, WECHAT, HUAWEI, EDITOR, TAOBAO, TAOBAO_MINIGAME, WECHAT_MINI_PROGRAM, systemInfo, WebGLStateCache, WebGLTexture, Format, TextureInfo, TextureFlagBit, TextureType, TextureUsageBit, BufferTextureCopy, Swapchain, WebGLDeviceManager, BrowserType, OS, IWebGLBlitManager, WebGLConstants, macro, debug, warn, warnID, eventWebGLContextLost, WebGLSwapchain;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
  function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
  function _inheritsLoose(subClass, superClass) { subClass.prototype = Object.create(superClass.prototype); subClass.prototype.constructor = subClass; _setPrototypeOf(subClass, superClass); }
  function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); } /*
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
  function initStates(gl) {
    gl.activeTexture(WebGLConstants.TEXTURE0);
    gl.pixelStorei(WebGLConstants.PACK_ALIGNMENT, 1);
    gl.pixelStorei(WebGLConstants.UNPACK_ALIGNMENT, 1);
    gl.pixelStorei(WebGLConstants.UNPACK_FLIP_Y_WEBGL, false);
    gl.bindFramebuffer(WebGLConstants.FRAMEBUFFER, null);

    // rasterizer state
    gl.enable(WebGLConstants.SCISSOR_TEST);
    gl.enable(WebGLConstants.CULL_FACE);
    gl.cullFace(WebGLConstants.BACK);
    gl.frontFace(WebGLConstants.CCW);
    gl.disable(WebGLConstants.POLYGON_OFFSET_FILL);
    gl.polygonOffset(0.0, 0.0);

    // depth stencil state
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

    // blend state
    gl.disable(WebGLConstants.SAMPLE_ALPHA_TO_COVERAGE);
    gl.disable(WebGLConstants.BLEND);
    gl.blendEquationSeparate(WebGLConstants.FUNC_ADD, WebGLConstants.FUNC_ADD);
    gl.blendFuncSeparate(WebGLConstants.ONE, WebGLConstants.ZERO, WebGLConstants.ONE, WebGLConstants.ZERO);
    gl.colorMask(true, true, true, true);
    gl.blendColor(0.0, 0.0, 0.0, 0.0);
  }
  function getExtension(gl, ext) {
    var prefixes = ['', 'WEBKIT_', 'MOZ_'];
    for (var i = 0; i < prefixes.length; ++i) {
      var _ext = gl.getExtension(prefixes[i] + ext);
      if (_ext) {
        return _ext;
      }
    }
    return null;
  }
  function getExtensions(gl) {
    var res = {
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
      isLocationActive: function isLocationActive(glLoc) {
        return !!glLoc;
      },
      useVAO: false
    };

    // platform-specific extension hacks
    // eslint-disable-next-line no-lone-blocks
    {
      // iOS 14 browsers crash on getExtension('WEBGL_compressed_texture_astc')
      if (systemInfo.os !== OS.IOS || systemInfo.osMainVersion !== 14 || !systemInfo.isBrowser) {
        res.WEBGL_compressed_texture_astc = getExtension(gl, 'WEBGL_compressed_texture_astc');
      }

      // Mobile implementation seems to have performance issues
      if (systemInfo.os !== OS.ANDROID && systemInfo.os !== OS.IOS) {
        res.WEBGL_multi_draw = getExtension(gl, 'WEBGL_multi_draw');
      }

      // UC browser instancing implementation doesn't work
      if (systemInfo.browserType === BrowserType.UC) {
        res.ANGLE_instanced_arrays = null;
      }

      // bytedance ios depth texture implementation doesn't work
      if (BYTEDANCE && systemInfo.os === OS.IOS) {
        res.WEBGL_depth_texture = null;
      }
      if (RUNTIME_BASED) {
        // VAO implementations doesn't work well on some runtime platforms
        if (HUAWEI) {
          res.OES_vertex_array_object = null;
        }
      }

      // some earlier version of iOS and android wechat implement gl.detachShader incorrectly
      if (systemInfo.os === OS.IOS && systemInfo.osMainVersion <= 10 || (WECHAT || WECHAT_MINI_PROGRAM) && systemInfo.os === OS.ANDROID) {
        res.destroyShadersImmediately = false;
      }

      // getUniformLocation has always been problematic because the
      // paradigm differs from GLES, and many platforms get it wrong [eyerolling]
      if (WECHAT || WECHAT_MINI_PROGRAM) {
        // wEcHaT just returns { id: -1 } for inactive names
        res.isLocationActive = function (glLoc) {
          return !!glLoc && glLoc.id !== -1;
        };
      }
      if (ALIPAY) {
        // aLiPaY just returns the location number directly on actual devices, and WebGLUniformLocation objects in simulators
        res.isLocationActive = function (glLoc) {
          return !!glLoc && glLoc !== -1 || glLoc === 0;
        };
      }

      // compressedTexSubImage2D too
      if (WECHAT || WECHAT_MINI_PROGRAM) {
        res.noCompressedTexSubImage2D = true;
      }

      // HACK: on Taobao Android, some devices can't query texture float extension correctly, especially Huawei devices
      // the query interface returns null.
      if ((TAOBAO || TAOBAO_MINIGAME) && systemInfo.os === OS.ANDROID) {
        res.OES_texture_half_float = {
          HALF_FLOAT_OES: 36193
        };
        res.OES_texture_half_float_linear = {};
        res.OES_texture_float = {};
        res.OES_texture_float_linear = {};
      }
    }
    if (res.OES_vertex_array_object) {
      res.useVAO = true;
    }
    return res;
  }
  function getContext(canvas) {
    var context = null;
    try {
      var webGLCtxAttribs = {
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

  /** @mangle */
  _export({
    getExtensions: getExtensions,
    getContext: getContext
  });
  return {
    setters: [function (_virtualInternal253AconstantsJs) {
      ALIPAY = _virtualInternal253AconstantsJs.ALIPAY;
      RUNTIME_BASED = _virtualInternal253AconstantsJs.RUNTIME_BASED;
      BYTEDANCE = _virtualInternal253AconstantsJs.BYTEDANCE;
      WECHAT = _virtualInternal253AconstantsJs.WECHAT;
      HUAWEI = _virtualInternal253AconstantsJs.HUAWEI;
      EDITOR = _virtualInternal253AconstantsJs.EDITOR;
      TAOBAO = _virtualInternal253AconstantsJs.TAOBAO;
      TAOBAO_MINIGAME = _virtualInternal253AconstantsJs.TAOBAO_MINIGAME;
      WECHAT_MINI_PROGRAM = _virtualInternal253AconstantsJs.WECHAT_MINI_PROGRAM;
    }, function (_palSystemInfo) {
      systemInfo = _palSystemInfo.systemInfo;
    }, function (_webglStateCacheJs) {
      WebGLStateCache = _webglStateCacheJs.WebGLStateCache;
    }, function (_webglTextureJs) {
      WebGLTexture = _webglTextureJs.WebGLTexture;
    }, function (_baseDefineJs) {
      Format = _baseDefineJs.Format;
      TextureInfo = _baseDefineJs.TextureInfo;
      TextureFlagBit = _baseDefineJs.TextureFlagBit;
      TextureType = _baseDefineJs.TextureType;
      TextureUsageBit = _baseDefineJs.TextureUsageBit;
      BufferTextureCopy = _baseDefineJs.BufferTextureCopy;
    }, function (_baseSwapchainJs) {
      Swapchain = _baseSwapchainJs.Swapchain;
    }, function (_webglDefineJs) {
      WebGLDeviceManager = _webglDefineJs.WebGLDeviceManager;
    }, function (_palSystemInfoEnumTypeIndexJs) {
      BrowserType = _palSystemInfoEnumTypeIndexJs.BrowserType;
      OS = _palSystemInfoEnumTypeIndexJs.OS;
    }, function (_webglGpuObjectsJs) {
      IWebGLBlitManager = _webglGpuObjectsJs.IWebGLBlitManager;
    }, function (_glConstantsJs) {
      WebGLConstants = _glConstantsJs.WebGLConstants;
    }, function (_corePlatformMacroJs) {
      macro = _corePlatformMacroJs.macro;
    }, function (_corePlatformDebugJs) {
      debug = _corePlatformDebugJs.debug;
      warn = _corePlatformDebugJs.warn;
      warnID = _corePlatformDebugJs.warnID;
    }],
    execute: function () {
      eventWebGLContextLost = 'webglcontextlost';
      _export("WebGLSwapchain", WebGLSwapchain = /*#__PURE__*/function (_Swapchain) {
        _inheritsLoose(WebGLSwapchain, _Swapchain);
        function WebGLSwapchain() {
          var _this;
          _this = _Swapchain.call(this) || this;
          _this.stateCache = new WebGLStateCache();
          _this.nullTex2D = null;
          _this.nullTexCube = null;
          _this._canvas = null;
          _this._webGLContextLostHandler = null;
          _this._extensions = null;
          _this._blitManager = null;
          return _this;
        }
        var _proto = WebGLSwapchain.prototype;
        _proto.initialize = function initialize(info) {
          var self = this;
          self._canvas = info.windowHandle;
          self._webGLContextLostHandler = self._onWebGLContextLost.bind(self);
          self._canvas.addEventListener(eventWebGLContextLost, self._webGLContextLostHandler);
          var instance = WebGLDeviceManager.instance;
          var gl = instance.gl,
            capabilities = instance.capabilities;
          self.stateCache.initialize(capabilities.maxTextureUnits, capabilities.maxVertexAttributes);
          self._extensions = getExtensions(gl);

          // init states
          initStates(gl);
          var colorFmt = Format.RGBA8;
          var depthStencilFmt = Format.DEPTH_STENCIL;
          var depthBits = gl.getParameter(WebGLConstants.DEPTH_BITS);
          var stencilBits = gl.getParameter(WebGLConstants.STENCIL_BITS);
          if (ALIPAY) {
            depthBits = 24;
          }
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

          // create default null texture
          self.nullTex2D = instance.createTexture(new TextureInfo(TextureType.TEX2D, TextureUsageBit.SAMPLED, Format.RGBA8, 2, 2, TextureFlagBit.GEN_MIPMAP));
          self.nullTexCube = instance.createTexture(new TextureInfo(TextureType.CUBE, TextureUsageBit.SAMPLED, Format.RGBA8, 2, 2, TextureFlagBit.GEN_MIPMAP, 6));
          var nullTexRegion = new BufferTextureCopy();
          nullTexRegion.texExtent.width = 2;
          nullTexRegion.texExtent.height = 2;
          var nullTexBuff = new Uint8Array(self.nullTex2D.size);
          nullTexBuff.fill(0);
          instance.copyBuffersToTexture([nullTexBuff], self.nullTex2D, [nullTexRegion]);
          nullTexRegion.texSubres.layerCount = 6;
          instance.copyBuffersToTexture([nullTexBuff, nullTexBuff, nullTexBuff, nullTexBuff, nullTexBuff, nullTexBuff], self.nullTexCube, [nullTexRegion]);
          self._blitManager = new IWebGLBlitManager();
        };
        _proto.destroy = function destroy() {
          var self = this;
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
        };
        _proto.resize = function resize(width, height, surfaceTransform) {
          var self = this;
          if (self._colorTexture.width !== width || self._colorTexture.height !== height) {
            debug("Resizing swapchain: " + width + "x" + height);
            self._canvas.width = width;
            self._canvas.height = height;
            self._colorTexture.resize(width, height);
            self._depthStencilTexture.resize(width, height);
          }
        };
        _proto._onWebGLContextLost = function _onWebGLContextLost(event) {
          warnID(11000);
          warn(event);
          // 2020.9.3: `preventDefault` is not available on some platforms
          // event.preventDefault();
        };
        _createClass(WebGLSwapchain, [{
          key: "extensions",
          get: function get() {
            return this._extensions;
          }
        }, {
          key: "blitManager",
          get: function get() {
            return this._blitManager;
          }
        }]);
        return WebGLSwapchain;
      }(Swapchain));
    }
  };
});