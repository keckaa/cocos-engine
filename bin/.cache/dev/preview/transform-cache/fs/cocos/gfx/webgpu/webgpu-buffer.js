System.register("q-bundled:///fs/cocos/gfx/webgpu/webgpu-buffer.js", ["../../core/platform/debug.js", "../base/buffer.js", "../base/define.js", "./define.js", "./webgpu-commands.js"], function (_export, _context) {
  "use strict";

  var warnID, Buffer, BufferUsageBit, IndirectBuffer, WebGPUDeviceManager, WebGPUCmdFuncCreateBuffer, WebGPUCmdFuncDestroyBuffer, WebGPUCmdFuncResizeBuffer, WebGPUCmdFuncUpdateBuffer, WebGPUBuffer;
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
    setters: [function (_corePlatformDebugJs) {
      warnID = _corePlatformDebugJs.warnID;
    }, function (_baseBufferJs) {
      Buffer = _baseBufferJs.Buffer;
    }, function (_baseDefineJs) {
      BufferUsageBit = _baseDefineJs.BufferUsageBit;
      IndirectBuffer = _baseDefineJs.IndirectBuffer;
    }, function (_defineJs) {
      WebGPUDeviceManager = _defineJs.WebGPUDeviceManager;
    }, function (_webgpuCommandsJs) {
      WebGPUCmdFuncCreateBuffer = _webgpuCommandsJs.WebGPUCmdFuncCreateBuffer;
      WebGPUCmdFuncDestroyBuffer = _webgpuCommandsJs.WebGPUCmdFuncDestroyBuffer;
      WebGPUCmdFuncResizeBuffer = _webgpuCommandsJs.WebGPUCmdFuncResizeBuffer;
      WebGPUCmdFuncUpdateBuffer = _webgpuCommandsJs.WebGPUCmdFuncUpdateBuffer;
    }],
    execute: function () {
      _export("WebGPUBuffer", WebGPUBuffer = /*#__PURE__*/function (_Buffer) {
        _inheritsLoose(WebGPUBuffer, _Buffer);
        function WebGPUBuffer() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Buffer.call.apply(_Buffer, [this].concat(args)) || this;
          _this._gpuBuffer = null;
          _this._indirectBuffer = null;
          _this._hasChange = false;
          return _this;
        }
        var _proto = WebGPUBuffer.prototype;
        _proto.resetChange = function resetChange() {
          this._hasChange = false;
        };
        _proto.initialize = function initialize(info) {
          if ('buffer' in info) {
            // buffer view
            // validate: webGPU buffer offset must be 256 bytes aligned
            // which can be guaranteed by WebGPUDevice::uboOffsetAligned
            this._isBufferView = true;
            var buffer = info.buffer;
            this._usage = buffer.usage;
            this._memUsage = buffer.memUsage;
            this._size = this._stride = Math.ceil(info.range / 4.0) * 4;
            this._count = 1;
            this._flags = buffer.flags;
            this._gpuBuffer = {
              usage: this._usage,
              memUsage: this._memUsage,
              size: this._size,
              stride: this._stride,
              buffer: null,
              indirects: buffer.gpuBuffer.indirects,
              gpuTarget: buffer.gpuBuffer.gpuTarget,
              gpuBuffer: buffer.gpuBuffer.gpuBuffer,
              gpuOffset: info.offset,
              flags: this._flags,
              drawIndirectByIndex: false
            };
          } else {
            // native buffer
            this._usage = info.usage;
            this._memUsage = info.memUsage;
            this._size = Math.ceil(info.size / 4.0) * 4;
            this._stride = Math.max(info.stride || this._size, 1);
            this._count = this._size / this._stride;
            this._flags = info.flags;
            if (this._usage & BufferUsageBit.INDIRECT) {
              this._indirectBuffer = new IndirectBuffer();
            }
            this._gpuBuffer = {
              usage: this._usage,
              memUsage: this._memUsage,
              size: this._size,
              stride: this._stride,
              buffer: null,
              indirects: [],
              gpuTarget: 0,
              flags: this._flags,
              gpuBuffer: null,
              gpuOffset: 0,
              drawIndirectByIndex: false
            };
            if (info.usage & BufferUsageBit.INDIRECT) {
              this._gpuBuffer.indirects = this._indirectBuffer.drawInfos;
            }
            var device = WebGPUDeviceManager.instance;
            WebGPUCmdFuncCreateBuffer(device, this._gpuBuffer);
            device.memoryStatus.bufferSize += this._size;
          }
        };
        _proto.destroy = function destroy() {
          if (this._gpuBuffer) {
            if (!this._isBufferView) {
              var device = WebGPUDeviceManager.instance;
              WebGPUCmdFuncDestroyBuffer(device, this._gpuBuffer);
              device.memoryStatus.bufferSize -= this._size;
            }
            this._hasChange = true;
            this._gpuBuffer = null;
          }
        };
        _proto.resize = function resize(size) {
          if (this._isBufferView) {
            warnID(16379);
            return;
          }
          var oldSize = this._size;
          if (oldSize === size) {
            return;
          }
          this._size = size;
          this._count = this._size / this._stride;
          this._hasChange = true;
          if (this._gpuBuffer) {
            this._gpuBuffer.size = this._size;
            if (this._size > 0) {
              var device = WebGPUDeviceManager.instance;
              WebGPUCmdFuncResizeBuffer(device, this._gpuBuffer);
              device.memoryStatus.bufferSize -= oldSize;
              device.memoryStatus.bufferSize += this._size;
            }
          }
        };
        _proto.update = function update(buffer, size) {
          if (this._isBufferView) {
            warnID(16380);
            return;
          }
          var buffSize;
          if (size !== undefined) {
            buffSize = size;
          } else if (this._usage & BufferUsageBit.INDIRECT) {
            buffSize = 0;
          } else {
            buffSize = buffer.byteLength;
          }
          // Make sure buffSize is a multiple of 4
          buffSize = Math.ceil(buffSize / 4.0) * 4;
          if (this.size < buffSize) {
            this.resize(buffSize);
          }
          this._hasChange = true;
          var device = WebGPUDeviceManager.instance;
          WebGPUCmdFuncUpdateBuffer(device, this._gpuBuffer, buffer, 0, buffSize);
        };
        _createClass(WebGPUBuffer, [{
          key: "gpuBuffer",
          get: function get() {
            return this._gpuBuffer;
          }
        }, {
          key: "hasChange",
          get: function get() {
            return this._hasChange;
          }
        }]);
        return WebGPUBuffer;
      }(Buffer));
    }
  };
});