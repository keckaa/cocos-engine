System.register("q-bundled:///fs/cocos/gfx/webgpu/webgpu-device.js", ["../base/device.js", "../base/states/sampler.js", "./webgpu-descriptor-set.js", "./webgpu-buffer.js", "./webgpu-command-buffer.js", "./webgpu-framebuffer.js", "./webgpu-input-assembler.js", "./webgpu-descriptor-set-layout.js", "./webgpu-pipeline-layout.js", "./webgpu-pipeline-state.js", "./webgpu-queue.js", "./webgpu-render-pass.js", "./webgpu-sampler.js", "./webgpu-shader.js", "./webgpu-state-cache.js", "./webgpu-texture.js", "./define.js", "../base/define.js", "./webgpu-command-allocator.js", "../base/states/general-barrier.js", "../base/states/texture-barrier.js", "../base/states/buffer-barrier.js", "./webgpu-swapchain.js", "../../core/index.js", "./webgpu-commands.js", "./instantiated.js"], function (_export, _context) {
  "use strict";

  var Device, Sampler, WebGPUDescriptorSet, WebGPUBuffer, WebGPUCommandBuffer, WebGPUFramebuffer, WebGPUInputAssembler, WebGPUDescriptorSetLayout, WebGPUPipelineLayout, WebGPUPipelineState, WebGPUQueue, WebGPURenderPass, WebGPUSampler, WebGPUShader, WebGPUStateCache, WebGPUTexture, DefaultResources, hashCombineNum, hashCombineStr, webGPU, WebGPUDeviceManager, Format, QueueType, Feature, DescriptorSetInfo, BufferInfo, CommandBufferInfo, QueueInfo, SamplerInfo, DescriptorSetLayoutInfo, TextureInfo, API, FormatFeatureBit, TextureType, TextureUsageBit, TextureFlagBit, SampleCount, BufferUsageBit, MemoryUsageBit, BufferFlagBit, DescriptorSetLayoutBinding, DescriptorType, ShaderStageFlagBit, WebGPUCommandAllocator, GeneralBarrier, TextureBarrier, BufferBarrier, WebGPUSwapchain, debug, warn, WebGPUCmdFuncCopyBuffersToTexture, WebGPUCmdFuncCopyTexImagesToTexture, WebGPUCmdFuncCopyTextureToBuffer, WGPUFormatToGFXFormat, waitForWebGPUWasmInstantiation, loadWebGPUPromise, WebGPUDevice;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function () { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function (t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == typeof h && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function (t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator.return && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(typeof e + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function (e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function () { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function (e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function (t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function (t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function (t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, catch: function (t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function (e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
  function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
  function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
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
  function loadWebGPUWasmModule() {
    if (loadWebGPUPromise) return loadWebGPUPromise;
    loadWebGPUPromise = Promise.resolve().then(function () {
      return waitForWebGPUWasmInstantiation();
    });
    return loadWebGPUPromise;
  }
  _export("loadWebGPUWasmModule", loadWebGPUWasmModule);
  return {
    setters: [function (_baseDeviceJs) {
      Device = _baseDeviceJs.Device;
    }, function (_baseStatesSamplerJs) {
      Sampler = _baseStatesSamplerJs.Sampler;
    }, function (_webgpuDescriptorSetJs) {
      WebGPUDescriptorSet = _webgpuDescriptorSetJs.WebGPUDescriptorSet;
    }, function (_webgpuBufferJs) {
      WebGPUBuffer = _webgpuBufferJs.WebGPUBuffer;
    }, function (_webgpuCommandBufferJs) {
      WebGPUCommandBuffer = _webgpuCommandBufferJs.WebGPUCommandBuffer;
    }, function (_webgpuFramebufferJs) {
      WebGPUFramebuffer = _webgpuFramebufferJs.WebGPUFramebuffer;
    }, function (_webgpuInputAssemblerJs) {
      WebGPUInputAssembler = _webgpuInputAssemblerJs.WebGPUInputAssembler;
    }, function (_webgpuDescriptorSetLayoutJs) {
      WebGPUDescriptorSetLayout = _webgpuDescriptorSetLayoutJs.WebGPUDescriptorSetLayout;
    }, function (_webgpuPipelineLayoutJs) {
      WebGPUPipelineLayout = _webgpuPipelineLayoutJs.WebGPUPipelineLayout;
    }, function (_webgpuPipelineStateJs) {
      WebGPUPipelineState = _webgpuPipelineStateJs.WebGPUPipelineState;
    }, function (_webgpuQueueJs) {
      WebGPUQueue = _webgpuQueueJs.WebGPUQueue;
    }, function (_webgpuRenderPassJs) {
      WebGPURenderPass = _webgpuRenderPassJs.WebGPURenderPass;
    }, function (_webgpuSamplerJs) {
      WebGPUSampler = _webgpuSamplerJs.WebGPUSampler;
    }, function (_webgpuShaderJs) {
      WebGPUShader = _webgpuShaderJs.WebGPUShader;
    }, function (_webgpuStateCacheJs) {
      WebGPUStateCache = _webgpuStateCacheJs.WebGPUStateCache;
    }, function (_webgpuTextureJs) {
      WebGPUTexture = _webgpuTextureJs.WebGPUTexture;
    }, function (_defineJs) {
      DefaultResources = _defineJs.DefaultResources;
      hashCombineNum = _defineJs.hashCombineNum;
      hashCombineStr = _defineJs.hashCombineStr;
      webGPU = _defineJs.webGPU;
      WebGPUDeviceManager = _defineJs.WebGPUDeviceManager;
    }, function (_baseDefineJs) {
      Format = _baseDefineJs.Format;
      QueueType = _baseDefineJs.QueueType;
      Feature = _baseDefineJs.Feature;
      DescriptorSetInfo = _baseDefineJs.DescriptorSetInfo;
      BufferInfo = _baseDefineJs.BufferInfo;
      CommandBufferInfo = _baseDefineJs.CommandBufferInfo;
      QueueInfo = _baseDefineJs.QueueInfo;
      SamplerInfo = _baseDefineJs.SamplerInfo;
      DescriptorSetLayoutInfo = _baseDefineJs.DescriptorSetLayoutInfo;
      TextureInfo = _baseDefineJs.TextureInfo;
      API = _baseDefineJs.API;
      FormatFeatureBit = _baseDefineJs.FormatFeatureBit;
      TextureType = _baseDefineJs.TextureType;
      TextureUsageBit = _baseDefineJs.TextureUsageBit;
      TextureFlagBit = _baseDefineJs.TextureFlagBit;
      SampleCount = _baseDefineJs.SampleCount;
      BufferUsageBit = _baseDefineJs.BufferUsageBit;
      MemoryUsageBit = _baseDefineJs.MemoryUsageBit;
      BufferFlagBit = _baseDefineJs.BufferFlagBit;
      DescriptorSetLayoutBinding = _baseDefineJs.DescriptorSetLayoutBinding;
      DescriptorType = _baseDefineJs.DescriptorType;
      ShaderStageFlagBit = _baseDefineJs.ShaderStageFlagBit;
    }, function (_webgpuCommandAllocatorJs) {
      WebGPUCommandAllocator = _webgpuCommandAllocatorJs.WebGPUCommandAllocator;
    }, function (_baseStatesGeneralBarrierJs) {
      GeneralBarrier = _baseStatesGeneralBarrierJs.GeneralBarrier;
    }, function (_baseStatesTextureBarrierJs) {
      TextureBarrier = _baseStatesTextureBarrierJs.TextureBarrier;
    }, function (_baseStatesBufferBarrierJs) {
      BufferBarrier = _baseStatesBufferBarrierJs.BufferBarrier;
    }, function (_webgpuSwapchainJs) {
      WebGPUSwapchain = _webgpuSwapchainJs.WebGPUSwapchain;
    }, function (_coreIndexJs) {
      debug = _coreIndexJs.debug;
      warn = _coreIndexJs.warn;
    }, function (_webgpuCommandsJs) {
      WebGPUCmdFuncCopyBuffersToTexture = _webgpuCommandsJs.WebGPUCmdFuncCopyBuffersToTexture;
      WebGPUCmdFuncCopyTexImagesToTexture = _webgpuCommandsJs.WebGPUCmdFuncCopyTexImagesToTexture;
      WebGPUCmdFuncCopyTextureToBuffer = _webgpuCommandsJs.WebGPUCmdFuncCopyTextureToBuffer;
      WGPUFormatToGFXFormat = _webgpuCommandsJs.WGPUFormatToGFXFormat;
    }, function (_instantiatedJs) {
      waitForWebGPUWasmInstantiation = _instantiatedJs.waitForWebGPUWasmInstantiation;
    }],
    execute: function () {
      _export("WebGPUDevice", WebGPUDevice = /*#__PURE__*/function (_Device) {
        _inheritsLoose(WebGPUDevice, _Device);
        function WebGPUDevice() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Device.call.apply(_Device, [this].concat(args)) || this;
          _this.stateCache = new WebGPUStateCache();
          _this.cmdAllocator = new WebGPUCommandAllocator();
          _this.nullTex2D = null;
          _this.nullTexCube = null;
          _this.defaultResource = new DefaultResources();
          _this._adapter = null;
          _this._device = null;
          _this._context = null;
          _this._swapchain = null;
          _this._glslang = void 0;
          _this._twgsl = void 0;
          _this._bindingMappings = null;
          _this._multiDrawIndirect = false;
          _this._gpuConfig = null;
          _this._textureExclusive = new Array(Format.COUNT);
          return _this;
        }
        var _proto = WebGPUDevice.prototype;
        _proto.createSwapchain = function createSwapchain(info) {
          var swapchain = new WebGPUSwapchain();
          this._swapchain = swapchain;
          swapchain.initialize(info);
          return swapchain;
        };
        _proto.getSampler = function getSampler(info) {
          var hash = Sampler.computeHash(info);
          if (!this._samplers.has(hash)) {
            this._samplers.set(hash, new WebGPUSampler(info, hash));
          }
          return this._samplers.get(hash);
        };
        _proto.getSwapchains = function getSwapchains() {
          return [this._swapchain];
        };
        _proto.getGeneralBarrier = function getGeneralBarrier(info) {
          var hash = GeneralBarrier.computeHash(info);
          if (!this._generalBarrierss.has(hash)) {
            this._generalBarrierss.set(hash, new GeneralBarrier(info, hash));
          }
          return this._generalBarrierss.get(hash);
        };
        _proto.getTextureBarrier = function getTextureBarrier(info) {
          var hash = TextureBarrier.computeHash(info);
          if (!this._textureBarriers.has(hash)) {
            this._textureBarriers.set(hash, new TextureBarrier(info, hash));
          }
          return this._textureBarriers.get(hash);
        };
        _proto.getBufferBarrier = function getBufferBarrier(info) {
          var hash = BufferBarrier.computeHash(info);
          if (!this._bufferBarriers.has(hash)) {
            this._bufferBarriers.set(hash, new BufferBarrier(info, hash));
          }
          return this._bufferBarriers.get(hash);
        };
        _proto.copyTextureToBuffers = /*#__PURE__*/function () {
          var _copyTextureToBuffers = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(texture, buffers, regions) {
            return _regeneratorRuntime().wrap(function _callee$(_context2) {
              while (1) switch (_context2.prev = _context2.next) {
                case 0:
                  _context2.next = 2;
                  return WebGPUCmdFuncCopyTextureToBuffer(this, texture.gpuTexture, buffers, regions);
                case 2:
                case "end":
                  return _context2.stop();
              }
            }, _callee, this);
          }));
          function copyTextureToBuffers(_x, _x2, _x3) {
            return _copyTextureToBuffers.apply(this, arguments);
          }
          return copyTextureToBuffers;
        }();
        _proto.flushCommands = function flushCommands(cmdBuffs) {
          // noop
        };
        _proto.initialize = /*#__PURE__*/function () {
          var _initialize = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2(info) {
            return _regeneratorRuntime().wrap(function _callee2$(_context3) {
              while (1) switch (_context3.prev = _context3.next) {
                case 0:
                  WebGPUDeviceManager.setInstance(this);
                  return _context3.abrupt("return", this.initDevice(info));
                case 2:
                case "end":
                  return _context3.stop();
              }
            }, _callee2, this);
          }));
          function initialize(_x4) {
            return _initialize.apply(this, arguments);
          }
          return initialize;
        }();
        _proto.initFormatFeatures = function initFormatFeatures(exts) {
          this._formatFeatures.fill(FormatFeatureBit.NONE);
          this._textureExclusive.fill(true);
          var tempFeature = FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.SAMPLED_TEXTURE | FormatFeatureBit.STORAGE_TEXTURE | FormatFeatureBit.LINEAR_FILTER | FormatFeatureBit.VERTEX_ATTRIBUTE;
          this._formatFeatures[Format.R8] = tempFeature;
          this._formatFeatures[Format.RG8] = tempFeature;
          this._formatFeatures[Format.RGB8] = tempFeature;
          this._formatFeatures[Format.RGBA8] = tempFeature;
          tempFeature = FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.SAMPLED_TEXTURE | FormatFeatureBit.STORAGE_TEXTURE | FormatFeatureBit.LINEAR_FILTER;
          this._formatFeatures[Format.R8SN] = tempFeature;
          this._formatFeatures[Format.RG8SN] = tempFeature;
          this._formatFeatures[Format.RGB8SN] = tempFeature;
          this._formatFeatures[Format.RGBA8SN] = tempFeature;
          this._formatFeatures[Format.R5G6B5] = tempFeature;
          this._formatFeatures[Format.RGBA4] = tempFeature;
          this._formatFeatures[Format.RGB5A1] = tempFeature;
          this._formatFeatures[Format.RGB10A2] = tempFeature;
          this._formatFeatures[Format.SRGB8] = tempFeature;
          this._formatFeatures[Format.SRGB8_A8] = tempFeature;
          this._formatFeatures[Format.R11G11B10F] = tempFeature;
          this._formatFeatures[Format.RGB9E5] = tempFeature;
          this._formatFeatures[Format.DEPTH] = tempFeature;
          this._formatFeatures[Format.DEPTH_STENCIL] = tempFeature;
          this._formatFeatures[Format.RGB10A2UI] = FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.STORAGE_TEXTURE | FormatFeatureBit.SAMPLED_TEXTURE | FormatFeatureBit.LINEAR_FILTER;
          tempFeature = FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.SAMPLED_TEXTURE | FormatFeatureBit.STORAGE_TEXTURE | FormatFeatureBit.VERTEX_ATTRIBUTE;
          this._formatFeatures[Format.R16F] = tempFeature;
          this._formatFeatures[Format.RG16F] = tempFeature;
          this._formatFeatures[Format.RGB16F] = tempFeature;
          this._formatFeatures[Format.RGBA16F] = tempFeature;
          tempFeature = FormatFeatureBit.STORAGE_TEXTURE | FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.SAMPLED_TEXTURE | FormatFeatureBit.VERTEX_ATTRIBUTE;
          this._formatFeatures[Format.R32F] = tempFeature;
          this._formatFeatures[Format.RG32F] = tempFeature;
          this._formatFeatures[Format.RGB32F] = tempFeature;
          this._formatFeatures[Format.RGBA32F] = tempFeature;
          this._formatFeatures[Format.RGB10A2UI] = FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.STORAGE_TEXTURE | FormatFeatureBit.SAMPLED_TEXTURE | FormatFeatureBit.LINEAR_FILTER;
          tempFeature = FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.STORAGE_TEXTURE | FormatFeatureBit.SAMPLED_TEXTURE | FormatFeatureBit.LINEAR_FILTER | FormatFeatureBit.VERTEX_ATTRIBUTE;
          this._formatFeatures[Format.R8I] = tempFeature;
          this._formatFeatures[Format.R8UI] = tempFeature;
          this._formatFeatures[Format.R16I] = tempFeature;
          this._formatFeatures[Format.R16UI] = tempFeature;
          this._formatFeatures[Format.R32I] = tempFeature;
          this._formatFeatures[Format.R32UI] = tempFeature;
          this._formatFeatures[Format.RG8I] = tempFeature;
          this._formatFeatures[Format.RG8UI] = tempFeature;
          this._formatFeatures[Format.RG16I] = tempFeature;
          this._formatFeatures[Format.RG16UI] = tempFeature;
          this._formatFeatures[Format.RG32I] = tempFeature;
          this._formatFeatures[Format.RG32UI] = tempFeature;
          this._formatFeatures[Format.RGB8I] = tempFeature;
          this._formatFeatures[Format.RGB8UI] = tempFeature;
          this._formatFeatures[Format.RGB16I] = tempFeature;
          this._formatFeatures[Format.RGB16UI] = tempFeature;
          this._formatFeatures[Format.RGB32I] = tempFeature;
          this._formatFeatures[Format.RGB32UI] = tempFeature;
          this._formatFeatures[Format.RGBA8I] = tempFeature;
          this._formatFeatures[Format.RGBA8UI] = tempFeature;
          this._formatFeatures[Format.RGBA16I] = tempFeature;
          this._formatFeatures[Format.RGBA16UI] = tempFeature;
          this._formatFeatures[Format.RGBA32I] = tempFeature;
          this._formatFeatures[Format.RGBA32UI] = tempFeature;
          this._textureExclusive[Format.R8] = false;
          this._textureExclusive[Format.RG8] = false;
          this._textureExclusive[Format.RGB8] = false;
          this._textureExclusive[Format.R5G6B5] = false;
          this._textureExclusive[Format.RGBA4] = false;
          this._textureExclusive[Format.RGB5A1] = false;
          this._textureExclusive[Format.RGBA8] = false;
          this._textureExclusive[Format.RGB10A2] = false;
          this._textureExclusive[Format.RGB10A2UI] = false;
          this._textureExclusive[Format.SRGB8_A8] = false;
          this._textureExclusive[Format.R8I] = false;
          this._textureExclusive[Format.R8UI] = false;
          this._textureExclusive[Format.R16I] = false;
          this._textureExclusive[Format.R16UI] = false;
          this._textureExclusive[Format.R32I] = false;
          this._textureExclusive[Format.R32UI] = false;
          this._textureExclusive[Format.RG8I] = false;
          this._textureExclusive[Format.RG8UI] = false;
          this._textureExclusive[Format.RG16I] = false;
          this._textureExclusive[Format.RG16UI] = false;
          this._textureExclusive[Format.RG32I] = false;
          this._textureExclusive[Format.RG32UI] = false;
          this._textureExclusive[Format.RGBA8I] = false;
          this._textureExclusive[Format.RGBA8UI] = false;
          this._textureExclusive[Format.RGBA16I] = false;
          this._textureExclusive[Format.RGBA16UI] = false;
          this._textureExclusive[Format.RGBA32I] = false;
          this._textureExclusive[Format.RGBA32UI] = false;
          this._textureExclusive[Format.DEPTH] = false;
          this._textureExclusive[Format.DEPTH_STENCIL] = false;
          if (exts.has('float32-filterable')) {
            this._formatFeatures[Format.R32F] |= FormatFeatureBit.RENDER_TARGET;
            this._formatFeatures[Format.RG32F] |= FormatFeatureBit.RENDER_TARGET;
            this._formatFeatures[Format.RGBA32F] |= FormatFeatureBit.RENDER_TARGET;
            this._textureExclusive[Format.R32F] = false;
            this._textureExclusive[Format.RG32F] = false;
            this._textureExclusive[Format.RGBA32F] = false;
            this._formatFeatures[Format.RGB32F] |= FormatFeatureBit.LINEAR_FILTER;
            this._formatFeatures[Format.RGBA32F] |= FormatFeatureBit.LINEAR_FILTER;
            this._formatFeatures[Format.R32F] |= FormatFeatureBit.LINEAR_FILTER;
            this._formatFeatures[Format.RG32F] |= FormatFeatureBit.LINEAR_FILTER;
          }
          if (exts.has('shader-f16')) {
            this._textureExclusive[Format.R16F] = false;
            this._textureExclusive[Format.RG16F] = false;
            this._textureExclusive[Format.RGBA16F] = false;
            this._formatFeatures[Format.RGB16F] |= FormatFeatureBit.LINEAR_FILTER;
            this._formatFeatures[Format.RGBA16F] |= FormatFeatureBit.LINEAR_FILTER;
            this._formatFeatures[Format.R16F] |= FormatFeatureBit.LINEAR_FILTER;
            this._formatFeatures[Format.RG16F] |= FormatFeatureBit.LINEAR_FILTER;
          }
          var compressedFeature = FormatFeatureBit.SAMPLED_TEXTURE | FormatFeatureBit.LINEAR_FILTER;
          if (exts.has('texture-compression-etc2')) {
            this._formatFeatures[Format.ETC2_RGB8] = compressedFeature;
            this._formatFeatures[Format.ETC2_RGBA8] = compressedFeature;
            this._formatFeatures[Format.ETC2_SRGB8] = compressedFeature;
            this._formatFeatures[Format.ETC2_SRGB8_A8] = compressedFeature;
            this._formatFeatures[Format.ETC2_RGB8_A1] = compressedFeature;
            this._formatFeatures[Format.ETC2_SRGB8_A1] = compressedFeature;
          }
          if (exts.has('texture-compression-bc')) {
            this._formatFeatures[Format.BC1] = compressedFeature;
            this._formatFeatures[Format.BC1_ALPHA] = compressedFeature;
            this._formatFeatures[Format.BC1_SRGB] = compressedFeature;
            this._formatFeatures[Format.BC1_SRGB_ALPHA] = compressedFeature;
            this._formatFeatures[Format.BC2] = compressedFeature;
            this._formatFeatures[Format.BC2_SRGB] = compressedFeature;
            this._formatFeatures[Format.BC3] = compressedFeature;
            this._formatFeatures[Format.BC3_SRGB] = compressedFeature;
          }
          if (exts.has('texture-compression-astc')) {
            this._formatFeatures[Format.ASTC_RGBA_4X4] = compressedFeature;
            this._formatFeatures[Format.ASTC_RGBA_5X4] = compressedFeature;
            this._formatFeatures[Format.ASTC_RGBA_5X5] = compressedFeature;
            this._formatFeatures[Format.ASTC_RGBA_6X5] = compressedFeature;
            this._formatFeatures[Format.ASTC_RGBA_6X6] = compressedFeature;
            this._formatFeatures[Format.ASTC_RGBA_8X5] = compressedFeature;
            this._formatFeatures[Format.ASTC_RGBA_8X6] = compressedFeature;
            this._formatFeatures[Format.ASTC_RGBA_8X8] = compressedFeature;
            this._formatFeatures[Format.ASTC_RGBA_10X5] = compressedFeature;
            this._formatFeatures[Format.ASTC_RGBA_10X6] = compressedFeature;
            this._formatFeatures[Format.ASTC_RGBA_10X8] = compressedFeature;
            this._formatFeatures[Format.ASTC_RGBA_10X10] = compressedFeature;
            this._formatFeatures[Format.ASTC_RGBA_12X10] = compressedFeature;
            this._formatFeatures[Format.ASTC_RGBA_12X12] = compressedFeature;
            this._formatFeatures[Format.ASTC_SRGBA_4X4] = compressedFeature;
            this._formatFeatures[Format.ASTC_SRGBA_5X4] = compressedFeature;
            this._formatFeatures[Format.ASTC_SRGBA_5X5] = compressedFeature;
            this._formatFeatures[Format.ASTC_SRGBA_6X5] = compressedFeature;
            this._formatFeatures[Format.ASTC_SRGBA_6X6] = compressedFeature;
            this._formatFeatures[Format.ASTC_SRGBA_8X5] = compressedFeature;
            this._formatFeatures[Format.ASTC_SRGBA_8X6] = compressedFeature;
            this._formatFeatures[Format.ASTC_SRGBA_8X8] = compressedFeature;
            this._formatFeatures[Format.ASTC_SRGBA_10X5] = compressedFeature;
            this._formatFeatures[Format.ASTC_SRGBA_10X6] = compressedFeature;
            this._formatFeatures[Format.ASTC_SRGBA_10X8] = compressedFeature;
            this._formatFeatures[Format.ASTC_SRGBA_10X10] = compressedFeature;
            this._formatFeatures[Format.ASTC_SRGBA_12X10] = compressedFeature;
            this._formatFeatures[Format.ASTC_SRGBA_12X12] = compressedFeature;
          }
        };
        _proto.getDefaultDescResources = function getDefaultDescResources(entry, resourceInfo) {
          var currHash = hashCombineNum(entry.visibility, 0);
          var defaultRes = this.defaultResource;
          if (entry.buffer) {
            currHash = hashCombineStr(entry.buffer.type, currHash);
            if (entry.buffer.hasDynamicOffset) currHash = hashCombineNum(entry.buffer.hasDynamicOffset ? 1 : 0, currHash);
            if (entry.buffer.minBindingSize !== undefined) currHash = hashCombineNum(entry.buffer.minBindingSize, currHash);
            if (defaultRes.buffersDescLayout.has(currHash)) {
              return defaultRes.buffersDescLayout.get(currHash);
            }
            resourceInfo = resourceInfo;
            var bufferInfo = new BufferInfo();
            bufferInfo.usage = resourceInfo.usage;
            bufferInfo.size = bufferInfo.stride = 16;
            bufferInfo.memUsage = resourceInfo.memUsage;
            bufferInfo.flags = resourceInfo.flags;
            defaultRes.buffersDescLayout.set(currHash, this.createBuffer(bufferInfo));
            return defaultRes.buffersDescLayout.get(currHash);
          } else if (entry.texture) {
            resourceInfo = resourceInfo;
            currHash = hashCombineStr(entry.texture.sampleType, currHash);
            currHash = hashCombineStr(entry.texture.viewDimension, currHash);
            currHash = hashCombineNum(entry.texture.multisampled ? 1 : 0, currHash);
            currHash = hashCombineNum(resourceInfo.mipLevel, currHash);
            currHash = hashCombineNum(resourceInfo.arrayLayer, currHash);
            if (defaultRes.texturesDescLayout.has(currHash)) {
              return defaultRes.texturesDescLayout.get(currHash);
            }
            var texInfo = new TextureInfo(resourceInfo.type, resourceInfo.usage, resourceInfo.format, Math.pow(2, resourceInfo.mipLevel - 1), Math.pow(2, resourceInfo.mipLevel - 1), resourceInfo.flags, resourceInfo.arrayLayer, resourceInfo.mipLevel, resourceInfo.samples, 1);
            defaultRes.texturesDescLayout.set(currHash, this.createTexture(texInfo));
            return defaultRes.texturesDescLayout.get(currHash);
          } else if (entry.sampler) {
            resourceInfo = resourceInfo;
            currHash = hashCombineStr(entry.sampler.type, currHash);
            if (defaultRes.samplersDescLayout.has(currHash)) {
              return defaultRes.samplersDescLayout.get(currHash);
            }
            var samplerInfo = new SamplerInfo();
            samplerInfo.minFilter = resourceInfo.minFilter;
            samplerInfo.magFilter = resourceInfo.magFilter;
            samplerInfo.mipFilter = resourceInfo.mipFilter;
            samplerInfo.addressU = resourceInfo.addressU;
            samplerInfo.addressV = resourceInfo.addressV;
            samplerInfo.addressW = resourceInfo.addressW;
            defaultRes.samplersDescLayout.set(currHash, this.getSampler(samplerInfo));
            return defaultRes.samplersDescLayout.get(currHash);
          }
          return undefined;
        };
        _proto._createDefaultDescSet = function _createDefaultDescSet() {
          var defaultResource = this.defaultResource;
          // default set layout
          var layoutInfo = new DescriptorSetLayoutInfo();
          var layoutBinding = new DescriptorSetLayoutBinding();
          layoutBinding.binding = 0;
          layoutBinding.count = 1;
          layoutBinding.descriptorType = DescriptorType.UNIFORM_BUFFER;
          layoutBinding.stageFlags = ShaderStageFlagBit.VERTEX;
          layoutInfo.bindings.push(layoutBinding);
          defaultResource.setLayout = this.createDescriptorSetLayout(layoutInfo);
          // default set
          var descInfo = new DescriptorSetInfo();
          descInfo.layout = defaultResource.setLayout;
          defaultResource.descSet = this.createDescriptorSet(descInfo);
          defaultResource.descSet.bindBuffer(0, defaultResource.buffer);
          defaultResource.descSet.update();
        };
        _proto.initDevice = /*#__PURE__*/function () {
          var _initDevice = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee3(info) {
            var _this$_adapter;
            var gpu, maxVertAttrs, maxSampledTexPerShaderStage, submitFeatures, mapping, blockOffsets, samplerTextureOffsets, firstSet, mappingIdxSize, i, curSet, prevSet, _i, _curSet, canvas, device, adapterInfo, description, limits, features, texInfo, defaultDescTexResc, cubeTexInfo, defaultDescCubeTexResc, bufferInfo, defaultDescBuffResc, samplerInfo, defaultDescSmplResc, defaultResource, compressedFormat;
            return _regeneratorRuntime().wrap(function _callee3$(_context4) {
              while (1) switch (_context4.prev = _context4.next) {
                case 0:
                  gpu = navigator.gpu;
                  _context4.next = 3;
                  return gpu === null || gpu === void 0 ? void 0 : gpu.requestAdapter();
                case 3:
                  this._adapter = _context4.sent;
                  maxVertAttrs = this._adapter.limits.maxVertexAttributes;
                  maxSampledTexPerShaderStage = this._adapter.limits.maxSampledTexturesPerShaderStage;
                  submitFeatures = [];
                  if (this._adapter.features.has('float32-filterable')) {
                    submitFeatures.push('float32-filterable');
                  } else {
                    warn('Filterable 32-bit float textures support is not available');
                  }
                  _context4.next = 10;
                  return (_this$_adapter = this._adapter) === null || _this$_adapter === void 0 ? void 0 : _this$_adapter.requestDevice({
                    requiredLimits: {
                      // Must be changed, default support for 16 is not enough
                      maxVertexAttributes: maxVertAttrs,
                      maxSampledTexturesPerShaderStage: maxSampledTexPerShaderStage
                    },
                    requiredFeatures: submitFeatures
                  });
                case 10:
                  this._device = _context4.sent;
                  _context4.next = 13;
                  return loadWebGPUWasmModule();
                case 13:
                  this._glslang = webGPU.glslang;
                  this._twgsl = webGPU.twgsl;
                  this._gfxAPI = API.WEBGPU;
                  this._swapchainFormat = WGPUFormatToGFXFormat(navigator.gpu.getPreferredCanvasFormat());
                  mapping = this._bindingMappingInfo = info.bindingMappingInfo;
                  blockOffsets = [];
                  samplerTextureOffsets = [];
                  firstSet = mapping.setIndices[0];
                  blockOffsets[firstSet] = 0;
                  samplerTextureOffsets[firstSet] = 0;
                  mappingIdxSize = mapping.setIndices.length;
                  for (i = 1; i < mappingIdxSize; ++i) {
                    curSet = mapping.setIndices[i];
                    prevSet = mapping.setIndices[i - 1]; // accumulate the per set offset according to the specified capacity
                    blockOffsets[curSet] = mapping.maxBlockCounts[prevSet] + blockOffsets[prevSet];
                    samplerTextureOffsets[curSet] = mapping.maxSamplerTextureCounts[prevSet] + samplerTextureOffsets[prevSet];
                  }
                  for (_i = 0; _i < mappingIdxSize; ++_i) {
                    _curSet = mapping.setIndices[_i]; // textures always come after UBOs
                    samplerTextureOffsets[_curSet] -= mapping.maxBlockCounts[_curSet];
                  }
                  this._bindingMappings = {
                    blockOffsets: blockOffsets,
                    samplerTextureOffsets: samplerTextureOffsets,
                    flexibleSet: mapping.setIndices[mappingIdxSize - 1]
                  };
                  canvas = Device.canvas;
                  this._context = canvas.getContext('webgpu');
                  device = this._device;
                  adapterInfo = this._adapter.info;
                  this._vendor = adapterInfo.vendor;
                  this._renderer = adapterInfo.device;
                  description = adapterInfo.description;
                  limits = this._adapter.limits;
                  this._caps.clipSpaceMinZ = 0.0;
                  this._caps.screenSpaceSignY = -1.0;
                  this._caps.uboOffsetAlignment = 256;
                  this._caps.maxUniformBufferBindings = 12;
                  this._caps.maxVertexAttributes = limits.maxVertexAttributes;
                  this._caps.maxUniformBufferBindings = limits.maxUniformBufferBindingSize;
                  this._caps.maxTextureSize = limits.maxTextureDimension2D;
                  this._caps.maxArrayTextureLayers = limits.maxTextureArrayLayers;
                  this._caps.max3DTextureSize = limits.maxTextureDimension3D;
                  this._caps.uboOffsetAlignment = limits.minUniformBufferOffsetAlignment;
                  features = this._adapter.features; // FIXME: require by query
                  this._multiDrawIndirect = false;
                  this._features.fill(false);
                  this._features[Feature.ELEMENT_INDEX_UINT] = true;
                  this._features[Feature.INSTANCED_ARRAYS] = true;
                  this._features[Feature.MULTIPLE_RENDER_TARGETS] = true;
                  this.initFormatFeatures(features);
                  this._queue = this.createQueue(new QueueInfo(QueueType.GRAPHICS));
                  this._cmdBuff = this.createCommandBuffer(new CommandBufferInfo(this._queue));
                  texInfo = new TextureInfo(TextureType.TEX2D, TextureUsageBit.STORAGE | TextureUsageBit.SAMPLED | TextureUsageBit.TRANSFER_DST, Format.RGBA8, 16, 16, TextureFlagBit.NONE, 1, 1, SampleCount.X1, 1);
                  defaultDescTexResc = this.createTexture(texInfo);
                  cubeTexInfo = new TextureInfo(TextureType.CUBE, TextureUsageBit.STORAGE | TextureUsageBit.SAMPLED | TextureUsageBit.TRANSFER_DST, Format.RGBA8, 16, 16, TextureFlagBit.NONE, 6);
                  defaultDescCubeTexResc = this.createTexture(cubeTexInfo);
                  bufferInfo = new BufferInfo(BufferUsageBit.UNIFORM, MemoryUsageBit.DEVICE, 16, 16,
                  // in bytes
                  BufferFlagBit.NONE);
                  defaultDescBuffResc = this.createBuffer(bufferInfo);
                  samplerInfo = new SamplerInfo();
                  defaultDescSmplResc = this.getSampler(samplerInfo);
                  defaultResource = this.defaultResource;
                  defaultResource.buffer = defaultDescBuffResc;
                  defaultResource.texture = defaultDescTexResc;
                  defaultResource.sampler = defaultDescSmplResc;
                  defaultResource.cubeTexture = defaultDescCubeTexResc;
                  this._createDefaultDescSet();
                  compressedFormat = '';
                  if (this.getFormatFeatures(Format.ETC_RGB8)) {
                    compressedFormat += 'etc1 ';
                  }
                  if (this.getFormatFeatures(Format.ETC2_RGB8)) {
                    compressedFormat += 'etc2 ';
                  }
                  if (this.getFormatFeatures(Format.BC1)) {
                    compressedFormat += 'dxt ';
                  }
                  if (this.getFormatFeatures(Format.PVRTC_RGB2)) {
                    compressedFormat += 'pvrtc ';
                  }
                  if (this.getFormatFeatures(Format.ASTC_RGBA_4X4)) {
                    compressedFormat += 'astc ';
                  }
                  debug('WebGPU device initialized.');
                  debug("RENDERER: " + this._renderer);
                  debug("VENDOR: " + this._vendor);
                  debug("DESCRIPTION: " + description);
                  debug("COMPRESSED_FORMAT: " + compressedFormat);
                  return _context4.abrupt("return", Promise.resolve(true));
                case 80:
                case "end":
                  return _context4.stop();
              }
            }, _callee3, this);
          }));
          function initDevice(_x5) {
            return _initDevice.apply(this, arguments);
          }
          return initDevice;
        }();
        _proto.destroy = function destroy() {
          if (this._queue) {
            this._queue.destroy();
            this._queue = null;
          }
          if (this._cmdBuff) {
            this._cmdBuff.destroy();
            this._cmdBuff = null;
          }
          var it = this._samplers.values();
          var res = it.next();
          while (!res.done) {
            res.value.destroy();
            res = it.next();
          }
          this._swapchain = null;
        };
        _proto.resize = function resize(width, height) {
          // noop
        };
        _proto.acquire = function acquire() {
          // noop
        };
        _proto.present = function present() {
          var queue = this._queue;
          this._numDrawCalls = queue.numDrawCalls;
          this._numInstances = queue.numInstances;
          this._numTris = queue.numTris;
          queue.clear();
        };
        _proto.createCommandBuffer = function createCommandBuffer(info) {
          var cmdBuff = new WebGPUCommandBuffer();
          if (cmdBuff.initialize(info)) {
            return cmdBuff;
          }
          return null;
        };
        _proto.createBuffer = function createBuffer(info) {
          var buffer = new WebGPUBuffer();
          buffer.initialize(info);
          return buffer;
        };
        _proto.createTexture = function createTexture(info) {
          var texture = new WebGPUTexture();
          texture.initialize(info);
          return texture;
        };
        _proto.createDescriptorSet = function createDescriptorSet(info) {
          var descriptorSet = new WebGPUDescriptorSet();
          descriptorSet.initialize(info);
          return descriptorSet;
        };
        _proto.createShader = function createShader(info) {
          var shader = new WebGPUShader();
          shader.initialize(info);
          return shader;
        };
        _proto.createInputAssembler = function createInputAssembler(info) {
          var inputAssembler = new WebGPUInputAssembler();
          inputAssembler.initialize(info);
          return inputAssembler;
        };
        _proto.createRenderPass = function createRenderPass(info) {
          var renderPass = new WebGPURenderPass();
          renderPass.initialize(info);
          return renderPass;
        };
        _proto.createFramebuffer = function createFramebuffer(info) {
          var framebuffer = new WebGPUFramebuffer();
          framebuffer.initialize(info);
          return framebuffer;
        };
        _proto.createDescriptorSetLayout = function createDescriptorSetLayout(info) {
          var descriptorSetLayout = new WebGPUDescriptorSetLayout();
          descriptorSetLayout.initialize(info);
          return descriptorSetLayout;
        };
        _proto.createPipelineLayout = function createPipelineLayout(info) {
          var pipelineLayout = new WebGPUPipelineLayout();
          if (pipelineLayout.initialize(info)) {
            return pipelineLayout;
          }
          return null;
        };
        _proto.createPipelineState = function createPipelineState(info) {
          var pipelineState = new WebGPUPipelineState();
          pipelineState.initialize(info);
          return pipelineState;
        };
        _proto.createQueue = function createQueue(info) {
          var queue = new WebGPUQueue();
          if (queue.initialize(info)) {
            return queue;
          }
          return null;
        };
        _proto.copyBuffersToTexture = function copyBuffersToTexture(buffers, texture, regions) {
          WebGPUCmdFuncCopyBuffersToTexture(this, buffers, texture.gpuTexture, regions);
        };
        _proto.copyTexImagesToTexture = function copyTexImagesToTexture(texImages, texture, regions) {
          WebGPUCmdFuncCopyTexImagesToTexture(this, texImages, texture.gpuTexture, regions);
        };
        _proto.copyFramebufferToBuffer = function copyFramebufferToBuffer(srcFramebuffer, dstBuffer, regions) {
          // noop
        };
        _proto.blitFramebuffer = function blitFramebuffer(src, dst, srcRect, dstRect, filter) {
          // noop
        };
        _createClass(WebGPUDevice, [{
          key: "isPremultipliedAlpha",
          get: function get() {
            if (!this._gpuConfig) {
              return false;
            }
            return this._gpuConfig.alphaMode === 'premultiplied';
          }
        }, {
          key: "multiDrawIndirectSupport",
          get: function get() {
            return this._multiDrawIndirect;
          }
        }, {
          key: "bindingMappings",
          get: function get() {
            return this._bindingMappings;
          }
        }, {
          key: "context",
          get: function get() {
            return this._context;
          }
        }, {
          key: "gpuConfig",
          get: function get() {
            return this._gpuConfig;
          },
          set: function set(config) {
            this._gpuConfig = config;
          }
        }, {
          key: "floatFilterable",
          get: function get() {
            return this._adapter.features.has('float32-filterable');
          }
        }, {
          key: "nativeDevice",
          get: function get() {
            return this._device;
          }

          // eslint-disable-next-line @typescript-eslint/explicit-function-return-type
        }, {
          key: "glslang",
          get: function get() {
            // eslint-disable-next-line @typescript-eslint/no-unsafe-return
            return this._glslang;
          }

          // eslint-disable-next-line @typescript-eslint/explicit-function-return-type
        }, {
          key: "twgsl",
          get: function get() {
            // eslint-disable-next-line @typescript-eslint/no-unsafe-return
            return this._twgsl;
          }
        }]);
        return WebGPUDevice;
      }(Device));
    }
  };
});