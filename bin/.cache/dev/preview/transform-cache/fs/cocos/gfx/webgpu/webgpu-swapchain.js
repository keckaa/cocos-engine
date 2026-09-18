System.register("q-bundled:///fs/cocos/gfx/webgpu/webgpu-swapchain.js", ["../base/define.js", "../base/swapchain.js", "./webgpu-texture.js", "../../core/index.js", "./define.js", "./webgpu-commands.js", "./webgpu-gpu-objects.js"], function (_export, _context) {
  "use strict";

  var BufferTextureCopy, Format, TextureFlagBit, TextureInfo, TextureType, TextureUsageBit, Swapchain, WebGPUTexture, debug, warn, warnID, WebGPUDeviceManager, GFXFormatToWGPUFormat, IWebGPUBlitManager, WebGPUSwapchain;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
  function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
  function _inheritsLoose(subClass, superClass) { subClass.prototype = Object.create(superClass.prototype); subClass.prototype.constructor = subClass; _setPrototypeOf(subClass, superClass); }
  function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); } /*
                                                                                                                                                                                                            Copyright (c) 2024 Xiamen Yaji Software Co., Ltd.
                                                                                                                                                                                                           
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
  return {
    setters: [function (_baseDefineJs) {
      BufferTextureCopy = _baseDefineJs.BufferTextureCopy;
      Format = _baseDefineJs.Format;
      TextureFlagBit = _baseDefineJs.TextureFlagBit;
      TextureInfo = _baseDefineJs.TextureInfo;
      TextureType = _baseDefineJs.TextureType;
      TextureUsageBit = _baseDefineJs.TextureUsageBit;
    }, function (_baseSwapchainJs) {
      Swapchain = _baseSwapchainJs.Swapchain;
    }, function (_webgpuTextureJs) {
      WebGPUTexture = _webgpuTextureJs.WebGPUTexture;
    }, function (_coreIndexJs) {
      debug = _coreIndexJs.debug;
      warn = _coreIndexJs.warn;
      warnID = _coreIndexJs.warnID;
    }, function (_defineJs) {
      WebGPUDeviceManager = _defineJs.WebGPUDeviceManager;
    }, function (_webgpuCommandsJs) {
      GFXFormatToWGPUFormat = _webgpuCommandsJs.GFXFormatToWGPUFormat;
    }, function (_webgpuGpuObjectsJs) {
      IWebGPUBlitManager = _webgpuGpuObjectsJs.IWebGPUBlitManager;
    }],
    execute: function () {
      /**
       * @en GFX Swapchain implementation based on WebGPU.
       * @zh 基于 WebGPU 的 GFX 交换链实现。
       */
      _export("WebGPUSwapchain", WebGPUSwapchain = /*#__PURE__*/function (_Swapchain) {
        _inheritsLoose(WebGPUSwapchain, _Swapchain);
        function WebGPUSwapchain() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Swapchain.call.apply(_Swapchain, [this].concat(args)) || this;
          _this.nullTex2D = null;
          _this.nullTexCube = null;
          _this._canvas = null;
          _this._blitManager = null;
          _this._webGPUDeviceLostHandler = null;
          return _this;
        }
        var _proto = WebGPUSwapchain.prototype;
        _proto.initialize = function initialize(info) {
          this._canvas = info.windowHandle;
          var width = info.width,
            height = info.height;
          this._canvas.width = width;
          this._canvas.height = height;
          this._webGPUDeviceLostHandler = this._onWebGPUDeviceLost.bind(this);
          var device = WebGPUDeviceManager.instance;
          var nativeDevice = device.nativeDevice;
          nativeDevice.lost.then(this._webGPUDeviceLostHandler)["catch"](function (reasons) {
            // noop
          });
          var capabilities = device.capabilities;
          device.stateCache.initialize(capabilities.maxTextureUnits, capabilities.maxUniformBufferBindings, capabilities.maxVertexAttributes);
          this._createTexture(width, height);
          this._depthStencilTexture = this._createDepthStencilTexture(width, height);
          this.nullTex2D = device.createTexture(new TextureInfo(TextureType.TEX2D, TextureUsageBit.SAMPLED | TextureUsageBit.TRANSFER_DST, Format.RGBA8, 2, 2, TextureFlagBit.NONE));
          this.nullTexCube = device.createTexture(new TextureInfo(TextureType.CUBE, TextureUsageBit.SAMPLED | TextureUsageBit.TRANSFER_DST, Format.RGBA8, 2, 2, TextureFlagBit.NONE, 6));
          var nullTexRegion = new BufferTextureCopy();
          nullTexRegion.texExtent.width = 2;
          nullTexRegion.texExtent.height = 2;
          var nullTexBuff = new Uint8Array(this.nullTex2D.size);
          nullTexBuff.fill(0);
          device.copyBuffersToTexture([nullTexBuff], this.nullTex2D, [nullTexRegion]);
          nullTexRegion.texSubres.layerCount = 6;
          device.copyBuffersToTexture([nullTexBuff, nullTexBuff, nullTexBuff, nullTexBuff, nullTexBuff, nullTexBuff], this.nullTexCube, [nullTexRegion]);
          this._blitManager = new IWebGPUBlitManager();
        };
        _proto.resize = function resize(width, height, surfaceTransform) {
          var device = WebGPUDeviceManager.instance.nativeDevice;
          // Make sure it's valid for WebGPU
          width = Math.max(1, Math.min(width, device.limits.maxTextureDimension2D));
          height = Math.max(1, Math.min(height, device.limits.maxTextureDimension2D));
          if (this._colorTexture.width !== width || this._colorTexture.height !== height) {
            debug("Resizing swapchain: " + width + "x" + height);
            this._canvas.width = width;
            this._canvas.height = height;
            this._colorTexture.resize(width, height);
            this._depthStencilTexture.resize(width, height);
          }
        };
        _proto.destroy = function destroy() {
          if (this._canvas && this._webGPUDeviceLostHandler) {
            this._webGPUDeviceLostHandler = null;
          }
          if (this.nullTex2D) {
            this.nullTex2D.destroy();
            this.nullTex2D = null;
          }
          if (this.nullTexCube) {
            this.nullTexCube.destroy();
            this.nullTexCube = null;
          }
          if (this._blitManager) {
            this._blitManager.destroy();
            this._blitManager = null;
          }
          this._canvas = null;
        };
        _proto._createTexture = function _createTexture(width, height) {
          var device = WebGPUDeviceManager.instance;
          var gfxSwapchainFormat = device.swapchainFormat;
          var swapchainFormat = GFXFormatToWGPUFormat(gfxSwapchainFormat); // navigator.gpu.getPreferredCanvasFormat();
          if (!this._colorTexture) {
            var nativeDevice = device.nativeDevice;
            var gpuConfig = {
              device: nativeDevice,
              format: swapchainFormat,
              alphaMode: 'opaque'
            };
            device.gpuConfig = gpuConfig;
            device.context.configure(gpuConfig);
          }
          this._colorTexture = new WebGPUTexture();
          this._colorTexture.initAsSwapchainTexture({
            swapchain: this,
            format: gfxSwapchainFormat,
            width: width,
            height: height
          });
          this._colorTexture.gpuTexture.gpuTexture = device.context.getCurrentTexture();
          return this._colorTexture;
        };
        _proto._createDepthStencilTexture = function _createDepthStencilTexture(width, height) {
          var device = WebGPUDeviceManager.instance;
          var depthInfo = new TextureInfo(TextureType.TEX2D, TextureUsageBit.DEPTH_STENCIL_ATTACHMENT | TextureUsageBit.SAMPLED, Format.DEPTH_STENCIL, width, height);
          var depthTexture = device.createTexture(depthInfo);
          return depthTexture;
        };
        _proto._onWebGPUDeviceLost = function _onWebGPUDeviceLost(info) {
          warnID(11000);
          warn('webgpu device lost');
        };
        _createClass(WebGPUSwapchain, [{
          key: "blitManager",
          get: function get() {
            return this._blitManager;
          }
        }, {
          key: "colorTexture",
          get: function get() {
            this._colorTexture.gpuTexture.gpuTexture = WebGPUDeviceManager.instance.context.getCurrentTexture();
            return this._colorTexture;
          }
        }, {
          key: "colorGPUTexture",
          get: function get() {
            this._colorTexture.gpuTexture.gpuTexture = WebGPUDeviceManager.instance.context.getCurrentTexture();
            return this._colorTexture.gpuTexture.gpuTexture;
          }
        }, {
          key: "colorGPUTextureView",
          get: function get() {
            this._colorTexture.gpuTexture.gpuTexture = WebGPUDeviceManager.instance.context.getCurrentTexture();
            return this._colorTexture.gpuTexture.gpuTexture.createView();
          }
        }, {
          key: "depthStencilTexture",
          get: function get() {
            return this._depthStencilTexture;
          }
        }, {
          key: "gpuDepthStencilTexture",
          get: function get() {
            return this._depthStencilTexture.gpuTexture.gpuTexture;
          }
        }, {
          key: "gpuDepthStencilTextureView",
          get: function get() {
            return this._depthStencilTexture.gpuTexture.gpuTexture.createView();
          }
        }]);
        return WebGPUSwapchain;
      }(Swapchain));
    }
  };
});