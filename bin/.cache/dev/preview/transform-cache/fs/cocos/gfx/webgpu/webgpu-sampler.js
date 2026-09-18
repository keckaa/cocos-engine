System.register("q-bundled:///fs/cocos/gfx/webgpu/webgpu-sampler.js", ["../base/states/sampler.js", "./webgpu-commands.js", "./define.js"], function (_export, _context) {
  "use strict";

  var Sampler, WebGPUCmdFuncCreateSampler, WebGPUCmdFuncDestroySampler, WebGPUDeviceManager, samplerCaches, WebGPUSampler;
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
    setters: [function (_baseStatesSamplerJs) {
      Sampler = _baseStatesSamplerJs.Sampler;
    }, function (_webgpuCommandsJs) {
      WebGPUCmdFuncCreateSampler = _webgpuCommandsJs.WebGPUCmdFuncCreateSampler;
      WebGPUCmdFuncDestroySampler = _webgpuCommandsJs.WebGPUCmdFuncDestroySampler;
    }, function (_defineJs) {
      WebGPUDeviceManager = _defineJs.WebGPUDeviceManager;
    }],
    execute: function () {
      samplerCaches = new Map();
      _export("WebGPUSampler", WebGPUSampler = /*#__PURE__*/function (_Sampler) {
        _inheritsLoose(WebGPUSampler, _Sampler);
        var _proto = WebGPUSampler.prototype;
        _proto.resetChange = function resetChange() {
          this._hasChange = false;
        };
        function WebGPUSampler(info, hash) {
          var _this;
          _this = _Sampler.call(this, info, hash) || this;
          _this._gpuSampler = null;
          _this._hasChange = false;
          _this._gpuSampler = {
            gpuSampler: null,
            compare: info.cmpFunc,
            minFilter: info.minFilter,
            magFilter: info.magFilter,
            mipFilter: info.mipFilter,
            addressU: info.addressU,
            addressV: info.addressV,
            addressW: info.addressW,
            maxAnisotropy: info.maxAnisotropy,
            mipLevel: 1,
            gpuMinFilter: 'linear',
            gpuMagFilter: 'linear',
            gpuMipFilter: 'linear',
            gpuWrapS: 'clamp-to-edge',
            gpuWrapT: 'clamp-to-edge',
            gpuWrapR: 'clamp-to-edge'
          };
          return _this;
        }
        _proto._computeSamplerKey = function _computeSamplerKey(info) {
          var hash = info.minFilter;
          hash |= info.magFilter << 2;
          hash |= info.mipFilter << 4;
          hash |= info.addressU << 6;
          hash |= info.addressV << 8;
          hash |= info.addressW << 10;
          hash |= info.maxAnisotropy << 12;
          hash |= info.compare << 16;
          hash |= info.mipLevel << 18;
          return hash;
        };
        _proto.createGPUSampler = function createGPUSampler(mipLevel) {
          if (mipLevel === void 0) {
            mipLevel = 1;
          }
          if (!this._gpuSampler) {
            return null;
          }
          this._gpuSampler.mipLevel = mipLevel;
          var currKey = this._computeSamplerKey(this._gpuSampler);
          var currGPUSampler = samplerCaches.get(currKey);
          if (currGPUSampler) return currGPUSampler;
          var device = WebGPUDeviceManager.instance;
          this._hasChange = true;
          WebGPUCmdFuncCreateSampler(device, this._gpuSampler);
          currGPUSampler = this._gpuSampler.gpuSampler;
          samplerCaches.set(currKey, currGPUSampler);
          return currGPUSampler;
        };
        _proto.destroy = function destroy() {
          if (!this._gpuSampler) {
            return;
          }
          this._hasChange = true;
          var device = WebGPUDeviceManager.instance;
          WebGPUCmdFuncDestroySampler(device, this._gpuSampler);
          this._gpuSampler = null;
        };
        _createClass(WebGPUSampler, [{
          key: "gpuSampler",
          get: function get() {
            return this._gpuSampler;
          }
        }, {
          key: "samplerInfo",
          get: function get() {
            return this._info;
          }
        }, {
          key: "hasChange",
          get: function get() {
            return this._hasChange;
          }
        }]);
        return WebGPUSampler;
      }(Sampler));
    }
  };
});