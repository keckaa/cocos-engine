System.register("q-bundled:///fs/cocos/gfx/webgpu/define.js", ["../base/define.js"], function (_export, _context) {
  "use strict";

  var BufferFlagBit, BufferInfo, BufferUsageBit, MemoryUsageBit, WebGPUDeviceManager, webGPU, DefaultResources, DescUpdateFrequency;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
  function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); } /*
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
  function hashCombine(hash, currHash) {
    return currHash ^= (hash >>> 0) + 0x9e3779b9 + (currHash << 6) + (currHash >> 2);
  }
  function hashCombineNum(val, currHash) {
    var hash = 5381;
    return hashCombine(hash * 33 ^ val, currHash);
  }
  function hashCombineStr(str, currHash) {
    // DJB2 HASH
    var hash = 5381;
    var strLength = str.length;
    for (var i = 0; i < strLength; i++) {
      hash = hash * 33 ^ str.charCodeAt(i);
    }
    return hashCombine(hash, currHash);
  }
  function overrideClass(wasm) {
    if ('compileGLSL' in wasm) {
      webGPU.glslang = wasm;
    } else if ('convertSpirV2WGSL' in wasm) {
      webGPU.twgsl = wasm;
    }
  }
  function overrideWebGPUDefine(wasm) {
    overrideClass(wasm);
  }
  function isBound(binds, compares) {
    return binds.length === compares.length && binds.every(function (bind) {
      return compares.includes(bind);
    });
  }
  function copyNumbersToTarget(source, target, start, count) {
    // Check that the source array is out of range
    if (start + count > source.length) {
      throw new Error('Source array is out of bounds');
    }
    // Check whether the target array is out of range
    if (start + count > target.length) {
      target.length = start + count;
    }
    var sliceToCopy = source.slice(start, start + count);
    target.splice.apply(target, [start, count].concat(sliceToCopy));
  }
  _export({
    hashCombineNum: hashCombineNum,
    hashCombineStr: hashCombineStr,
    overrideWebGPUDefine: overrideWebGPUDefine,
    isBound: isBound,
    copyNumbersToTarget: copyNumbersToTarget,
    DescUpdateFrequency: void 0
  });
  return {
    setters: [function (_baseDefineJs) {
      BufferFlagBit = _baseDefineJs.BufferFlagBit;
      BufferInfo = _baseDefineJs.BufferInfo;
      BufferUsageBit = _baseDefineJs.BufferUsageBit;
      MemoryUsageBit = _baseDefineJs.MemoryUsageBit;
    }],
    execute: function () {
      _export("WebGPUDeviceManager", WebGPUDeviceManager = /*#__PURE__*/function () {
        function WebGPUDeviceManager() {}
        WebGPUDeviceManager.setInstance = function setInstance(instance) {
          WebGPUDeviceManager._instance = instance;
        };
        _createClass(WebGPUDeviceManager, null, [{
          key: "instance",
          get: function get() {
            return WebGPUDeviceManager._instance;
          }
        }]);
        return WebGPUDeviceManager;
      }());
      WebGPUDeviceManager._instance = null;
      _export("webGPU", webGPU = {
        glslang: undefined,
        twgsl: undefined
      });
      _export("DefaultResources", DefaultResources = /*#__PURE__*/function () {
        function DefaultResources() {
          // hash, targetResource
          this.buffersDescLayout = new Map();
          this.texturesDescLayout = new Map();
          this.samplersDescLayout = new Map();
          this.buffer = void 0;
          this.storageBuffers = [];
          this.texture = void 0;
          this.cubeTexture = void 0;
          this.sampler = void 0;
          this.setLayout = void 0;
          this.descSet = void 0;
        }
        var _proto = DefaultResources.prototype;
        _proto.getStorageBuffer = function getStorageBuffer(idx) {
          if (this.storageBuffers[idx]) {
            return this.storageBuffers[idx];
          }
          var bufferInfo = new BufferInfo(BufferUsageBit.STORAGE, MemoryUsageBit.DEVICE, 16, 16,
          // in bytes
          BufferFlagBit.NONE);
          var defaultBuff = WebGPUDeviceManager.instance.createBuffer(bufferInfo);
          this.storageBuffers[idx] = defaultBuff;
          return defaultBuff;
        };
        return DefaultResources;
      }());
      (function (DescUpdateFrequency) {
        DescUpdateFrequency[DescUpdateFrequency["LOW"] = 0] = "LOW";
        DescUpdateFrequency[DescUpdateFrequency["NORMAL"] = 1] = "NORMAL";
      })(DescUpdateFrequency || _export("DescUpdateFrequency", DescUpdateFrequency = {}));
    }
  };
});