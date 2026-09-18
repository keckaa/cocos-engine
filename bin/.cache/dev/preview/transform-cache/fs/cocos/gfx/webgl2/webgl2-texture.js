System.register("q-bundled:///fs/cocos/gfx/webgl2/webgl2-texture.js", ["../../core/platform/debug.js", "../base/define.js", "../base/texture.js", "./webgl2-commands.js", "./webgl2-define.js"], function (_export, _context) {
  "use strict";

  var logID, FormatSurfaceSize, TextureInfo, IsPowerOf2, FormatInfos, TextureUsageBit, Texture, WebGL2CmdFuncCreateTexture, WebGL2CmdFuncDestroyTexture, WebGL2CmdFuncResizeTexture, WebGL2DeviceManager, WebGL2Texture;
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
  return {
    setters: [function (_corePlatformDebugJs) {
      logID = _corePlatformDebugJs.logID;
    }, function (_baseDefineJs) {
      FormatSurfaceSize = _baseDefineJs.FormatSurfaceSize;
      TextureInfo = _baseDefineJs.TextureInfo;
      IsPowerOf2 = _baseDefineJs.IsPowerOf2;
      FormatInfos = _baseDefineJs.FormatInfos;
      TextureUsageBit = _baseDefineJs.TextureUsageBit;
    }, function (_baseTextureJs) {
      Texture = _baseTextureJs.Texture;
    }, function (_webgl2CommandsJs) {
      WebGL2CmdFuncCreateTexture = _webgl2CommandsJs.WebGL2CmdFuncCreateTexture;
      WebGL2CmdFuncDestroyTexture = _webgl2CommandsJs.WebGL2CmdFuncDestroyTexture;
      WebGL2CmdFuncResizeTexture = _webgl2CommandsJs.WebGL2CmdFuncResizeTexture;
    }, function (_webgl2DefineJs) {
      WebGL2DeviceManager = _webgl2DefineJs.WebGL2DeviceManager;
    }],
    execute: function () {
      /** @mangle */
      _export("WebGL2Texture", WebGL2Texture = /*#__PURE__*/function (_Texture) {
        _inheritsLoose(WebGL2Texture, _Texture);
        function WebGL2Texture() {
          var _this;
          _this = _Texture.call(this) || this;
          _this._gpuTexture = null;
          _this._gpuTextureView = null;
          return _this;
        }
        var _proto = WebGL2Texture.prototype;
        _proto.initialize = function initialize(info, isSwapchainTexture) {
          var self = this;
          var instance = WebGL2DeviceManager.instance;
          var thisTextureInfo = self._info;
          var thisViewInfo = self._viewInfo;
          var texInfo = info;
          var viewInfo = info;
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
            if (((_self$_gpuTexture = self._gpuTexture) === null || _self$_gpuTexture === void 0 ? void 0 : _self$_gpuTexture.format) !== texInfo.format) {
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
        };
        _proto.destroy = function destroy() {
          var self = this;
          var instance = WebGL2DeviceManager.instance;
          if (!self._isTextureView && self._gpuTexture) {
            WebGL2CmdFuncDestroyTexture(instance, self._gpuTexture);
            instance.memoryStatus.textureSize -= self._size;
            self._gpuTexture = null;
          }
        };
        _proto.getTextureHandle = function getTextureHandle() {
          var gpuTexture = this._gpuTexture;
          if (!gpuTexture) {
            return 0;
          }
          if (gpuTexture.glTexture) {
            return gpuTexture.glTexture;
          } else if (gpuTexture.glRenderbuffer) {
            return gpuTexture.glRenderbuffer;
          }
          return 0;
        };
        _proto.resize = function resize(width, height) {
          var self = this;
          var instance = WebGL2DeviceManager.instance;
          var thisTextureInfo = self._info;
          if (thisTextureInfo.width === width && thisTextureInfo.height === height) {
            return;
          }
          if (thisTextureInfo.levelCount === WebGL2Texture.getLevelCount(thisTextureInfo.width, thisTextureInfo.height)) {
            thisTextureInfo.levelCount = WebGL2Texture.getLevelCount(width, height);
          } else if (thisTextureInfo.levelCount > 1) {
            thisTextureInfo.levelCount = Math.min(thisTextureInfo.levelCount, WebGL2Texture.getLevelCount(width, height));
          }
          var oldSize = self._size;
          thisTextureInfo.width = width;
          thisTextureInfo.height = height;
          self._size = FormatSurfaceSize(thisTextureInfo.format, self.width, self.height, self.depth, thisTextureInfo.levelCount) * thisTextureInfo.layerCount;
          var thisGpuTexture = self._gpuTexture;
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

        // ======================= Swapchain Specific ======================= //

        /**
         * @engineInternal
         */;
        _proto.initAsSwapchainTexture = function initAsSwapchainTexture(info) {
          var texInfo = new TextureInfo();
          texInfo.format = info.format;
          texInfo.usage = FormatInfos[info.format].hasDepth ? TextureUsageBit.DEPTH_STENCIL_ATTACHMENT : TextureUsageBit.COLOR_ATTACHMENT;
          texInfo.width = info.width;
          texInfo.height = info.height;
          this.initialize(texInfo, true);
        };
        _createClass(WebGL2Texture, [{
          key: "gpuTexture",
          get: function get() {
            return this._gpuTexture;
          }
        }, {
          key: "gpuTextureView",
          get: function get() {
            return this._gpuTextureView;
          }
        }]);
        return WebGL2Texture;
      }(Texture));
    }
  };
});