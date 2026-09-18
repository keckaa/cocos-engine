System.register("q-bundled:///fs/cocos/gfx/webgl2/webgl2-framebuffer.js", ["../base/framebuffer.js", "./webgl2-commands.js", "./webgl2-define.js"], function (_export, _context) {
  "use strict";

  var Framebuffer, WebGL2CmdFuncCreateFramebuffer, WebGL2CmdFuncDestroyFramebuffer, WebGL2DeviceManager, WebGL2Framebuffer;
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
    setters: [function (_baseFramebufferJs) {
      Framebuffer = _baseFramebufferJs.Framebuffer;
    }, function (_webgl2CommandsJs) {
      WebGL2CmdFuncCreateFramebuffer = _webgl2CommandsJs.WebGL2CmdFuncCreateFramebuffer;
      WebGL2CmdFuncDestroyFramebuffer = _webgl2CommandsJs.WebGL2CmdFuncDestroyFramebuffer;
    }, function (_webgl2DefineJs) {
      WebGL2DeviceManager = _webgl2DefineJs.WebGL2DeviceManager;
    }],
    execute: function () {
      /** @mangle */
      _export("WebGL2Framebuffer", WebGL2Framebuffer = /*#__PURE__*/function (_Framebuffer) {
        _inheritsLoose(WebGL2Framebuffer, _Framebuffer);
        function WebGL2Framebuffer() {
          var _this;
          _this = _Framebuffer.call(this) || this;
          _this._gpuFramebuffer = null;
          _this._gpuColorViews = [];
          _this._gpuDepthStencilView = void 0;
          return _this;
        }
        var _proto = WebGL2Framebuffer.prototype;
        _proto.getGpuFramebuffer = function getGpuFramebuffer() {
          return this._gpuFramebuffer;
        };
        _proto.initialize = function initialize(info) {
          var _this2 = this,
            _this$_gpuFramebuffer;
          this._renderPass = info.renderPass;
          this._colorTextures = info.colorTextures || [];
          this._depthStencilTexture = info.depthStencilTexture || null;
          var gpuColorViews = [];
          for (var i = 0; i < info.colorTextures.length; i++) {
            var colorTexture = info.colorTextures[i];
            if (colorTexture) {
              gpuColorViews.push(colorTexture.gpuTextureView);
            }
          }
          var gpuDepthStencilView = null;
          if (info.depthStencilTexture) {
            gpuDepthStencilView = info.depthStencilTexture.gpuTextureView;
          }
          var width = Number.MAX_SAFE_INTEGER;
          var height = Number.MAX_SAFE_INTEGER;
          this._gpuFramebuffer = {
            gpuRenderPass: info.renderPass.getGpuRenderPass(),
            gpuColorViews: gpuColorViews,
            gpuDepthStencilView: gpuDepthStencilView,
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
          this._gpuFramebuffer.gpuColorViews.forEach(function (tex) {
            return _this2._gpuColorViews.push(tex.gpuTexture.glTexture);
          });
          this._gpuDepthStencilView = (_this$_gpuFramebuffer = this._gpuFramebuffer.gpuDepthStencilView) === null || _this$_gpuFramebuffer === void 0 ? void 0 : _this$_gpuFramebuffer.gpuTexture.glTexture;
          this._width = this._gpuFramebuffer.width;
          this._height = this._gpuFramebuffer.height;
        };
        _proto.destroy = function destroy() {
          if (this._gpuFramebuffer) {
            WebGL2CmdFuncDestroyFramebuffer(WebGL2DeviceManager.instance, this._gpuFramebuffer);
            this._gpuFramebuffer = null;
            this._gpuColorViews.length = 0;
            this._gpuDepthStencilView = null;
          }
        };
        _createClass(WebGL2Framebuffer, [{
          key: "needRebuild",
          get: function get() {
            var gpuFramebuffer = this.getGpuFramebuffer();
            if (gpuFramebuffer) {
              var _gpuFramebuffer$gpuDe;
              for (var i = 0; i < gpuFramebuffer.gpuColorViews.length; i++) {
                if (gpuFramebuffer.gpuColorViews[i].gpuTexture.glTexture !== this._gpuColorViews[i]) {
                  return true;
                }
              }
              if (((_gpuFramebuffer$gpuDe = gpuFramebuffer.gpuDepthStencilView) === null || _gpuFramebuffer$gpuDe === void 0 ? void 0 : _gpuFramebuffer$gpuDe.gpuTexture.glTexture) !== this._gpuDepthStencilView) {
                return true;
              }
            }
            return false;
          }
        }]);
        return WebGL2Framebuffer;
      }(Framebuffer));
    }
  };
});