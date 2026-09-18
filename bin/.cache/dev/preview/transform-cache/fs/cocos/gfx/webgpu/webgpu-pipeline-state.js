System.register("q-bundled:///fs/cocos/gfx/webgpu/webgpu-pipeline-state.js", ["../base/pipeline-state.js", "../base/define.js", "./webgpu-commands.js", "./define.js"], function (_export, _context) {
  "use strict";

  var PipelineState, BlendOp, CullMode, Format, FormatInfos, PrimitiveMode, ShaderStageFlagBit, GFXFormatToWGPUFormat, WebGPUBlendFactors, WebGPUBlendOps, WebGPUCompereFunc, WebGPUStencilOp, GFXFormatToWGPUVertexFormat, WebGPUBlendMask, WebGPUDeviceManager, WebPUPrimitives, WebGPUPipelineState;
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
    setters: [function (_basePipelineStateJs) {
      PipelineState = _basePipelineStateJs.PipelineState;
    }, function (_baseDefineJs) {
      BlendOp = _baseDefineJs.BlendOp;
      CullMode = _baseDefineJs.CullMode;
      Format = _baseDefineJs.Format;
      FormatInfos = _baseDefineJs.FormatInfos;
      PrimitiveMode = _baseDefineJs.PrimitiveMode;
      ShaderStageFlagBit = _baseDefineJs.ShaderStageFlagBit;
    }, function (_webgpuCommandsJs) {
      GFXFormatToWGPUFormat = _webgpuCommandsJs.GFXFormatToWGPUFormat;
      WebGPUBlendFactors = _webgpuCommandsJs.WebGPUBlendFactors;
      WebGPUBlendOps = _webgpuCommandsJs.WebGPUBlendOps;
      WebGPUCompereFunc = _webgpuCommandsJs.WebGPUCompereFunc;
      WebGPUStencilOp = _webgpuCommandsJs.WebGPUStencilOp;
      GFXFormatToWGPUVertexFormat = _webgpuCommandsJs.GFXFormatToWGPUVertexFormat;
      WebGPUBlendMask = _webgpuCommandsJs.WebGPUBlendMask;
    }, function (_defineJs) {
      WebGPUDeviceManager = _defineJs.WebGPUDeviceManager;
    }],
    execute: function () {
      WebPUPrimitives = ['point-list', 'line-list', 'line-strip', 'line-strip',
      // no line_loop in webgpu
      'line-list', 'line-strip', 'line-list', 'triangle-list', 'triangle-strip', 'triangle-strip', 'triangle-list', 'triangle-strip', 'triangle-strip', 'triangle-strip' // no quad
      ];
      _export("WebGPUPipelineState", WebGPUPipelineState = /*#__PURE__*/function (_PipelineState) {
        _inheritsLoose(WebGPUPipelineState, _PipelineState);
        function WebGPUPipelineState() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _PipelineState.call.apply(_PipelineState, [this].concat(args)) || this;
          _this._gpuPipelineState = null;
          _this._locations = new Map();
          return _this;
        }
        var _proto = WebGPUPipelineState.prototype;
        _proto.initialize = function initialize(info) {
          var _this$_renderPass$dep;
          this._primitive = info.primitive;
          this._shader = info.shader;
          this._pipelineLayout = info.pipelineLayout;
          this._rs = info.rasterizerState;
          this._dss = info.depthStencilState;
          this._bs = info.blendState;
          this._is = info.inputState;
          this._renderPass = info.renderPass;
          this._dynamicStates = info.dynamicStates;
          var dynamicStates = [];
          for (var i = 0; i < 31; i++) {
            if (this._dynamicStates & 1 << i) {
              dynamicStates.push(1 << i);
            }
          }

          // colorstates
          var colorAttachments = this._renderPass.colorAttachments;
          var colorDescs = [];
          var colAttachmentSize = colorAttachments.length;
          var pipelineLayoutObj = info.pipelineLayout;
          for (var _i = 0; _i < colAttachmentSize; _i++) {
            var colDesc = {
              format: GFXFormatToWGPUFormat(colorAttachments[_i].format),
              writeMask: WebGPUBlendMask(this._bs.targets[_i].blendColorMask)
            };
            if (this._bs.targets[_i].blend) {
              colDesc.blend = {
                color: {
                  dstFactor: WebGPUBlendFactors[this._bs.targets[_i].blendDst],
                  operation: WebGPUBlendOps[this._bs.targets[_i].blendEq === BlendOp.MAX ? BlendOp.ADD : this._bs.targets[_i].blendEq],
                  srcFactor: WebGPUBlendFactors[this._bs.targets[_i].blendSrc]
                },
                alpha: {
                  dstFactor: WebGPUBlendFactors[this._bs.targets[_i].blendDstAlpha],
                  operation: WebGPUBlendOps[this._bs.targets[_i].blendAlphaEq === BlendOp.MAX ? BlendOp.ADD : this._bs.targets[_i].blendAlphaEq],
                  srcFactor: WebGPUBlendFactors[this._bs.targets[_i].blendSrcAlpha]
                }
              };
            }
            colorDescs.push(colDesc);
          }
          var vertexStage;
          var fragmentStage;
          var shaderStages = this._shader.gpuShader.gpuStages;
          var stageSize = shaderStages.length;
          for (var _i2 = 0; _i2 < stageSize; _i2++) {
            if (shaderStages[_i2].type === ShaderStageFlagBit.VERTEX) {
              vertexStage = shaderStages[_i2].gpuShader;
            }
            if (shaderStages[_i2].type === ShaderStageFlagBit.FRAGMENT) {
              fragmentStage = shaderStages[_i2].gpuShader;
            }
          }
          var gpuShader = info.shader;
          var shaderAttrs = gpuShader.attributes;
          var attrsSize = shaderAttrs.length;
          for (var _i3 = 0; _i3 < attrsSize; _i3++) {
            this._locations.set(shaderAttrs[_i3].name, shaderAttrs[_i3].location);
          }
          var stripTopology = info.primitive === PrimitiveMode.LINE_STRIP || info.primitive === PrimitiveMode.TRIANGLE_STRIP;
          var renderPplDesc = {
            layout: pipelineLayoutObj.gpuPipelineLayout.nativePipelineLayout,
            vertex: {
              module: vertexStage.module,
              entryPoint: 'main',
              buffers: []
            },
            primitive: {
              topology: WebPUPrimitives[info.primitive],
              frontFace: this._rs.isFrontFaceCCW ? 'ccw' : 'cw',
              cullMode: this._rs.cullMode === CullMode.NONE ? 'none' : this._rs.cullMode === CullMode.FRONT ? 'front' : 'back'
            },
            fragment: {
              module: fragmentStage.module,
              entryPoint: 'main',
              targets: colorDescs
            }
          };
          if (stripTopology) renderPplDesc.primitive.stripIndexFormat = 'uint16';

          // depthstencil states
          var stencilRef = 0;
          if (((_this$_renderPass$dep = this._renderPass.depthStencilAttachment) === null || _this$_renderPass$dep === void 0 ? void 0 : _this$_renderPass$dep.format) !== Format.UNKNOWN) {
            var dssDesc = {};
            dssDesc.format = GFXFormatToWGPUFormat(this._renderPass.depthStencilAttachment.format);
            dssDesc.depthWriteEnabled = this._dss.depthWrite;
            dssDesc.depthCompare = this._dss.depthTest ? WebGPUCompereFunc[this._dss.depthFunc] : 'always';
            var stencilReadMask = 0;
            var stencilWriteMask = 0;
            if (this._dss.stencilTestFront) {
              dssDesc.stencilFront = {
                compare: WebGPUCompereFunc[this._dss.stencilFuncFront],
                depthFailOp: WebGPUStencilOp[this._dss.stencilZFailOpFront],
                passOp: WebGPUStencilOp[this._dss.stencilPassOpFront],
                failOp: WebGPUStencilOp[this._dss.stencilFailOpFront]
              };
              stencilReadMask |= this._dss.stencilReadMaskFront;
              stencilWriteMask |= this._dss.stencilWriteMaskFront;
              stencilRef |= this._dss.stencilRefFront;
            }
            if (this._dss.stencilTestBack) {
              dssDesc.stencilBack = {
                compare: WebGPUCompereFunc[this._dss.stencilFuncBack],
                depthFailOp: WebGPUStencilOp[this._dss.stencilZFailOpBack],
                passOp: WebGPUStencilOp[this._dss.stencilPassOpBack],
                failOp: WebGPUStencilOp[this._dss.stencilFailOpBack]
              };
              stencilReadMask |= this._dss.stencilReadMaskBack;
              stencilWriteMask |= this._dss.stencilWriteMaskBack;
              stencilRef |= this._dss.stencilRefBack;
            }
            dssDesc.stencilReadMask = stencilReadMask;
            dssDesc.stencilWriteMask = stencilWriteMask;
            dssDesc.depthBias = this._rs.depthBias;
            dssDesc.depthBiasSlopeScale = this._rs.depthBiasSlop;
            dssDesc.depthBiasClamp = this._rs.depthBiasClamp;
            renderPplDesc.depthStencil = dssDesc;
          }
          this._gpuPipelineState = {
            gpuPrimitive: WebPUPrimitives[info.primitive],
            gpuShader: gpuShader.gpuShader,
            gpuPipelineLayout: pipelineLayoutObj.gpuPipelineLayout,
            rs: info.rasterizerState,
            dss: info.depthStencilState,
            stencilRef: stencilRef,
            bs: info.blendState,
            gpuRenderPass: info.renderPass.gpuRenderPass,
            dynamicStates: dynamicStates,
            pipelineState: renderPplDesc,
            nativePipeline: undefined
          };
        };
        _proto._getShaderLocation = function _getShaderLocation(name) {
          return this._locations.get(name);
        };
        _proto.updatePipelineLayout = function updatePipelineLayout() {
          if (this._gpuPipelineState && this._gpuPipelineState.pipelineState) {
            this._gpuPipelineState.pipelineState.layout = this._pipelineLayout.gpuPipelineLayout.nativePipelineLayout;
          }
        };
        _proto.prepare = function prepare(ia, forceUpdate) {
          if (forceUpdate === void 0) {
            forceUpdate = false;
          }
          if (this._gpuPipelineState.nativePipeline && !forceUpdate) {
            return;
          }
          var gpuShader = this.shader;
          var shaderAttrs = gpuShader.attributes;
          var pipelineState = this._gpuPipelineState.pipelineState;
          var vertexAttrs = [];
          var emptyPushAttr = [];
          var streamCount = ia.gpuVertexBuffers.length;
          for (var i = 0; i < streamCount; i++) {
            var currBufferLayout = {
              arrayStride: 0,
              attributes: []
            };
            var currAttrs = [];
            var shaderAttrSize = shaderAttrs.length;
            for (var j = 0; j < shaderAttrSize; j++) {
              var shaderAttr = shaderAttrs[j];
              var hasAttr = false;
              var gpuAttrSize = ia.gpuAttribs.length;
              for (var k = 0; k < gpuAttrSize; k++) {
                var gpuAttr = ia.gpuAttribs[k];
                var attr = ia.attributes[k];
                if (attr.name === shaderAttr.name) {
                  hasAttr = true;
                  var loc = shaderAttr.location;
                  if (attr.stream === i) {
                    currBufferLayout.arrayStride = gpuAttr.stride;
                    currBufferLayout.stepMode = attr.isInstanced ? 'instance' : 'vertex';
                    var attrLayout = {
                      format: GFXFormatToWGPUVertexFormat(attr.format),
                      offset: gpuAttr.offset,
                      shaderLocation: loc
                    };
                    currAttrs.push(attrLayout);
                  }
                  break;
                }
              }
              var format = shaderAttr.format;
              if (!hasAttr && !emptyPushAttr.includes(shaderAttr.name) && FormatInfos[format].size <= ia.gpuVertexBuffers[i].stride) {
                emptyPushAttr.push(shaderAttr.name);
                var _attrLayout = {
                  format: GFXFormatToWGPUVertexFormat(format),
                  offset: 0,
                  shaderLocation: shaderAttr.location
                };
                currAttrs.push(_attrLayout);
              }
            }
            if (currAttrs.length) {
              currBufferLayout.attributes = currAttrs;
              vertexAttrs.push(currBufferLayout);
            }
          }
          pipelineState.vertex.buffers = vertexAttrs;
          pipelineState.multisample = {
            count: ia.samples
          };
          var webgpuDevice = WebGPUDeviceManager.instance;
          var nativeDevice = webgpuDevice.nativeDevice;
          var nativePipeline = nativeDevice === null || nativeDevice === void 0 ? void 0 : nativeDevice.createRenderPipeline(pipelineState);
          this._gpuPipelineState.nativePipeline = nativePipeline;
        };
        _proto.destroy = function destroy() {
          this._gpuPipelineState = null;
        };
        _createClass(WebGPUPipelineState, [{
          key: "gpuPipelineState",
          get: function get() {
            return this._gpuPipelineState;
          }
        }]);
        return WebGPUPipelineState;
      }(PipelineState));
    }
  };
});