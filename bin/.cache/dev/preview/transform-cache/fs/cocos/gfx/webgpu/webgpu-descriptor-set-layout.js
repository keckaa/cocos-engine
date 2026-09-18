System.register("q-bundled:///fs/cocos/gfx/webgpu/webgpu-descriptor-set-layout.js", ["../base/descriptor-set-layout.js", "./webgpu-commands.js", "../base/define.js", "./define.js"], function (_export, _context) {
  "use strict";

  var DescriptorSetLayout, createBindGroupLayoutEntry, DESCRIPTOR_DYNAMIC_TYPE, WebGPUDeviceManager, WebGPUDescriptorSetLayout;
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
    setters: [function (_baseDescriptorSetLayoutJs) {
      DescriptorSetLayout = _baseDescriptorSetLayoutJs.DescriptorSetLayout;
    }, function (_webgpuCommandsJs) {
      createBindGroupLayoutEntry = _webgpuCommandsJs.createBindGroupLayoutEntry;
    }, function (_baseDefineJs) {
      DESCRIPTOR_DYNAMIC_TYPE = _baseDefineJs.DESCRIPTOR_DYNAMIC_TYPE;
    }, function (_defineJs) {
      WebGPUDeviceManager = _defineJs.WebGPUDeviceManager;
    }],
    execute: function () {
      _export("WebGPUDescriptorSetLayout", WebGPUDescriptorSetLayout = /*#__PURE__*/function (_DescriptorSetLayout) {
        _inheritsLoose(WebGPUDescriptorSetLayout, _DescriptorSetLayout);
        function WebGPUDescriptorSetLayout() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _DescriptorSetLayout.call.apply(_DescriptorSetLayout, [this].concat(args)) || this;
          _this._gpuDescriptorSetLayout = null;
          _this._bindGrpLayoutEntries = new Map();
          _this._hasChange = false;
          _this._currBinds = [];
          _this._prepareEntries = [];
          _this.buffers = new Map();
          _this.textures = new Map();
          _this.samplers = new Map();
          _this.references = [];
          return _this;
        }
        var _proto = WebGPUDescriptorSetLayout.prototype;
        _proto.resetChanged = function resetChanged() {
          this._hasChange = false;
        };
        _proto.initialize = function initialize(info) {
          Array.prototype.push.apply(this._bindings, info.bindings);
          var gfxDevice = WebGPUDeviceManager.instance;
          // If the bindings are empty, it will cause the corresponding group to be generated as null,
          // which will trigger a warning for the corresponding set being unbound.
          if (!this._bindings.length) {
            this._bindings.push(gfxDevice.defaultResource.setLayout.bindings[0]);
          }
          var descriptorCount = 0;
          var maxBinding = -1;
          var flattenedIndices = [];
          var bindingSize = this._bindings.length;
          for (var i = 0; i < bindingSize; i++) {
            var binding = this._bindings[i];
            flattenedIndices.push(descriptorCount);
            descriptorCount += binding.count;
            if (binding.binding > maxBinding) maxBinding = binding.binding;
          }
          this._bindingIndices = Array(maxBinding + 1).fill(-1);
          var descriptorIndices = this._descriptorIndices = Array(maxBinding + 1).fill(-1);
          for (var _i = 0; _i < bindingSize; _i++) {
            var _binding = this._bindings[_i];
            this._bindingIndices[_binding.binding] = _i;
            descriptorIndices[_binding.binding] = flattenedIndices[_i];
          }
          var dynamicBindings = [];
          for (var _i2 = 0; _i2 < bindingSize; _i2++) {
            var _binding2 = this._bindings[_i2];
            if (_binding2.descriptorType & DESCRIPTOR_DYNAMIC_TYPE) {
              for (var j = 0; j < _binding2.count; j++) {
                dynamicBindings.push(_binding2.binding);
              }
            }
          }
          var bindGrpLayoutEntries = [];
          this._bindings.forEach(function (binding) {
            bindGrpLayoutEntries.push.apply(bindGrpLayoutEntries, createBindGroupLayoutEntry(binding));
          });
          var device = gfxDevice.nativeDevice;
          var groupLayout = device.createBindGroupLayout({
            entries: bindGrpLayoutEntries
          });
          this._gpuDescriptorSetLayout = {
            bindings: this._bindings,
            dynamicBindings: dynamicBindings,
            descriptorIndices: descriptorIndices,
            descriptorCount: descriptorCount,
            entries: bindGrpLayoutEntries,
            bindGroupLayout: groupLayout
          };
        };
        _proto.clear = function clear() {
          this.buffers.clear();
          this.textures.clear();
          this.samplers.clear();
          this._bindGrpLayoutEntries.clear();
        };
        _proto.destroy = function destroy() {
          this._bindings.length = 0;
          this.clear();
          this._gpuDescriptorSetLayout = null;
        };
        _createClass(WebGPUDescriptorSetLayout, [{
          key: "gpuDescriptorSetLayout",
          get: function get() {
            return this._gpuDescriptorSetLayout;
          }
        }, {
          key: "currBinds",
          get: function get() {
            return this._currBinds;
          }
        }, {
          key: "prepareEntries",
          get: function get() {
            return this._prepareEntries;
          }
        }, {
          key: "bindGrpLayoutEntries",
          get: function get() {
            return this._bindGrpLayoutEntries;
          }
        }, {
          key: "hasChanged",
          get: function get() {
            return this._hasChange;
          }
        }]);
        return WebGPUDescriptorSetLayout;
      }(DescriptorSetLayout));
    }
  };
});