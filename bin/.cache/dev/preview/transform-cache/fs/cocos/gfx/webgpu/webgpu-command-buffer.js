System.register("q-bundled:///fs/cocos/gfx/webgpu/webgpu-command-buffer.js", ["../base/command-buffer.js", "../base/define.js", "./webgpu-commands.js", "../../core/math/bits.js", "./define.js", "../../core/index.js"], function (_export, _context) {
  "use strict";

  var CommandBuffer, BufferUsageBit, CommandBufferType, DrawInfo, Viewport, DescriptorSetInfo, Format, clearRect, WebGPUCmd, WebGPUCmdCopyBufferToTexture, WebGPUCmdPackage, WebGPUCmdUpdateBuffer, INT_MAX, WebGPUDeviceManager, error, errorID, currPipelineState, descriptorSets, groupSets, renderAreas, samples, WebGPUCommandBuffer;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
  function _createForOfIteratorHelperLoose(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (it) return (it = it.call(o)).next.bind(it); if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; return function () { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
  function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
  function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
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
    setters: [function (_baseCommandBufferJs) {
      CommandBuffer = _baseCommandBufferJs.CommandBuffer;
    }, function (_baseDefineJs) {
      BufferUsageBit = _baseDefineJs.BufferUsageBit;
      CommandBufferType = _baseDefineJs.CommandBufferType;
      DrawInfo = _baseDefineJs.DrawInfo;
      Viewport = _baseDefineJs.Viewport;
      DescriptorSetInfo = _baseDefineJs.DescriptorSetInfo;
      Format = _baseDefineJs.Format;
    }, function (_webgpuCommandsJs) {
      clearRect = _webgpuCommandsJs.clearRect;
      WebGPUCmd = _webgpuCommandsJs.WebGPUCmd;
      WebGPUCmdCopyBufferToTexture = _webgpuCommandsJs.WebGPUCmdCopyBufferToTexture;
      WebGPUCmdPackage = _webgpuCommandsJs.WebGPUCmdPackage;
      WebGPUCmdUpdateBuffer = _webgpuCommandsJs.WebGPUCmdUpdateBuffer;
    }, function (_coreMathBitsJs) {
      INT_MAX = _coreMathBitsJs.INT_MAX;
    }, function (_defineJs) {
      WebGPUDeviceManager = _defineJs.WebGPUDeviceManager;
    }, function (_coreIndexJs) {
      error = _coreIndexJs.error;
      errorID = _coreIndexJs.errorID;
    }],
    execute: function () {
      currPipelineState = null;
      descriptorSets = [];
      groupSets = [0, 1, 2];
      renderAreas = [];
      samples = 1;
      _export("WebGPUCommandBuffer", WebGPUCommandBuffer = /*#__PURE__*/function (_CommandBuffer) {
        _inheritsLoose(WebGPUCommandBuffer, _CommandBuffer);
        function WebGPUCommandBuffer() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _CommandBuffer.call.apply(_CommandBuffer, [this].concat(args)) || this;
          _this.cmdPackage = new WebGPUCmdPackage();
          _this._webGPUAllocator = null;
          _this._isInRenderPass = false;
          _this._curGPUPipelineState = null;
          _this._curWebGPUPipelineState = null;
          _this._curGPUDescriptorSets = [];
          _this._curGPUInputAssembler = null;
          _this._curDynamicOffsets = [];
          _this._curViewport = null;
          _this._curScissor = null;
          _this._curLineWidth = null;
          _this._curDepthBias = null;
          _this._curBlendConstants = [];
          _this._curDepthBounds = null;
          _this._curStencilWriteMask = null;
          _this._curStencilCompareMask = null;
          _this._isStateValid = false;
          _this._globalDescriptors = [];
          _this._nativeCommandBuffer = null;
          _this._encoder = undefined;
          _this._descSetDirtyIndex = INT_MAX;
          _this._nativePassDesc = null;
          _this._wgpuRenderPass = void 0;
          _this._renderPassFuncQueue = [];
          return _this;
        }
        var _proto = WebGPUCommandBuffer.prototype;
        _proto.pipelineBarrier = function pipelineBarrier(barrier, bufferBarriers, buffers, textureBarriers, textures) {
          throw new Error('Method not implemented.');
        };
        _proto.blitTexture = function blitTexture(srcTexture, dstTexture, regions, filter) {
          // The blit operation for MSAA is moved to the rendering phase of the render pass to perform the resolve operation.
          if (srcTexture.samples > 1) {
            return;
          }
          var device = WebGPUDeviceManager.instance;
          var gpuDevice = device.nativeDevice;
          var encoder = gpuDevice.createCommandEncoder();
          var actualSrcTexture = srcTexture.getTextureHandle();
          for (var _iterator = _createForOfIteratorHelperLoose(regions), _step; !(_step = _iterator()).done;) {
            var region = _step.value;
            encoder.copyTextureToTexture({
              texture: actualSrcTexture,
              origin: {
                x: region.srcOffset.x,
                y: region.srcOffset.y,
                z: region.srcSubres.baseArrayLayer
              }
            }, {
              texture: dstTexture.getTextureHandle(),
              origin: {
                x: region.dstOffset.x,
                y: region.dstOffset.y,
                z: region.dstSubres.baseArrayLayer
              }
            }, {
              width: region.dstExtent.width,
              height: region.dstExtent.height,
              depthOrArrayLayers: region.dstExtent.depth
            });
          }
          var commandBuffer = encoder.finish();
          gpuDevice.queue.submit([commandBuffer]);
        };
        _proto.initialize = function initialize(info) {
          this._type = info.type;
          this._queue = info.queue;
          var device = WebGPUDeviceManager.instance;
          this._webGPUAllocator = device.cmdAllocator;
          this._encoder = {};
          var setCount = device.bindingMappings.blockOffsets.length;
          for (var i = 0; i < setCount; i++) {
            this._curGPUDescriptorSets.push(null);
            this._curDynamicOffsets.push([]);
          }
          return true;
        };
        _proto.destroy = function destroy() {
          if (this._webGPUAllocator) {
            this._webGPUAllocator.clearCmds(this.cmdPackage);
            this._webGPUAllocator = null;
          }
        };
        _proto.begin = function begin(renderPass, subpass, frameBuffer) {
          this._webGPUAllocator.clearCmds(this.cmdPackage);
          renderAreas.length = 0;
          this._curGPUPipelineState = null;
          this._curGPUInputAssembler = null;
          this._curGPUDescriptorSets.length = 0;
          var dynamicOffsetSize = this._curDynamicOffsets.length;
          for (var i = 0; i < dynamicOffsetSize; i++) {
            this._curDynamicOffsets[i].length = 0;
          }
          this._curViewport = null;
          this._curScissor = null;
          this._curLineWidth = null;
          this._curDepthBias = null;
          this._curBlendConstants.length = 0;
          this._curDepthBounds = null;
          this._curStencilWriteMask = null;
          this._curStencilCompareMask = null;
          this._numDrawCalls = 0;
          this._numInstances = 0;
          this._numTris = 0;
        };
        _proto.end = function end() {
          this._isStateValid = false;
          this._isInRenderPass = false;
        };
        _proto.beginRenderPass = function beginRenderPass(renderPass, framebuffer, renderArea, clearColors, clearDepth, clearStencil) {
          var _this$_wgpuRenderPass;
          var device = WebGPUDeviceManager.instance;
          var gpuDevice = device;
          this._wgpuRenderPass = renderPass;
          var nativePassDesc = this._nativePassDesc = this._wgpuRenderPass.gpuRenderPass.nativeRenderPass;
          var originalRP = this._wgpuRenderPass.gpuRenderPass.originalRP;
          var gpuFramebuffer = framebuffer.gpuFramebuffer;
          renderAreas.push(renderArea);
          var needPartialClear = false;
          samples = 1;
          var renderingFullScreen = gpuFramebuffer.gpuColorTextures.every(function (val) {
            if (renderArea.x !== 0 || renderArea.y !== 0 || renderArea.width !== val.width || renderArea.height !== val.height) {
              return false;
            }
            return true;
          });
          var swapchain = gpuDevice.getSwapchains()[0];
          var clearColorSize = clearColors.length;
          for (var i = 0; i < clearColorSize; i++) {
            var colorTex = swapchain.colorGPUTextureView;
            var currGPUTex = void 0;
            if (gpuFramebuffer.isOffscreen) {
              currGPUTex = gpuFramebuffer.gpuColorTextures[i];
              colorTex = currGPUTex.getTextureView();
            }
            colorTex.label = gpuFramebuffer.isOffscreen ? 'offscreen' : 'swapchain';
            if (!renderingFullScreen) {
              needPartialClear = originalRP.colorAttachments[i].loadOp === 'clear';
              if (renderAreas.length > 1) {
                nativePassDesc.colorAttachments[i].loadOp = 'load';
              }
            }
            nativePassDesc.colorAttachments[i].view = colorTex;
            if (currGPUTex && currGPUTex.resolveTex) {
              samples = currGPUTex.samples;
              nativePassDesc.colorAttachments[i].resolveTarget = currGPUTex.resolveTex.gpuTexture.createView();
            }
            nativePassDesc.colorAttachments[i].clearValue = [clearColors[i].x, clearColors[i].y, clearColors[i].z, clearColors[i].w];
          }
          if (((_this$_wgpuRenderPass = this._wgpuRenderPass.depthStencilAttachment) === null || _this$_wgpuRenderPass === void 0 ? void 0 : _this$_wgpuRenderPass.format) !== Format.UNKNOWN) {
            var _gpuFramebuffer$gpuDe;
            var tex = (_gpuFramebuffer$gpuDe = gpuFramebuffer.gpuDepthStencilTexture) === null || _gpuFramebuffer$gpuDe === void 0 ? void 0 : _gpuFramebuffer$gpuDe.gpuTexture;
            var depthTex = tex ? tex.createView() : swapchain.gpuDepthStencilTextureView;
            var depthStencilAttachment = nativePassDesc.depthStencilAttachment;
            depthStencilAttachment.view = depthTex;
            depthStencilAttachment.depthClearValue = clearDepth;
            depthStencilAttachment.stencilClearValue = clearStencil;
          }
          renderArea.x = Math.floor(renderArea.x);
          renderArea.y = Math.floor(renderArea.y);
          renderArea.width = Math.floor(renderArea.width);
          renderArea.height = Math.floor(renderArea.height);
          var vpfunc = function vpfunc(passEncoder) {
            passEncoder.setViewport(renderArea.x, renderArea.y, renderArea.width, renderArea.height, 0.0, 1.0);
          };
          var srfunc = function srfunc(passEncoder) {
            passEncoder.setScissorRect(renderArea.x, renderArea.y, renderArea.width, renderArea.height);
          };
          this._renderPassFuncQueue.push(vpfunc);
          this._renderPassFuncQueue.push(srfunc);
          if (!renderingFullScreen && needPartialClear) {
            var idx = 0;
            gpuFramebuffer.gpuColorTextures.forEach(function (tex) {
              clearRect(device, tex, renderArea, clearColors[idx]);
              idx++;
            });
          }
          this._isInRenderPass = true;
        };
        _proto.endRenderPass = function endRenderPass() {
          var device = WebGPUDeviceManager.instance;
          var nativeDevice = device.nativeDevice;
          var cmdEncoder = nativeDevice.createCommandEncoder();
          var passEncoder = cmdEncoder.beginRenderPass(this._nativePassDesc);
          this._renderPassFuncQueue.forEach(function (cb) {
            cb(passEncoder);
          });
          passEncoder.end();
          nativeDevice === null || nativeDevice === void 0 ? void 0 : nativeDevice.queue.submit([cmdEncoder.finish()]);
          var idx = 0;
          for (var _iterator2 = _createForOfIteratorHelperLoose(this._nativePassDesc.colorAttachments), _step2; !(_step2 = _iterator2()).done;) {
            var attachment = _step2.value;
            attachment.loadOp = this._wgpuRenderPass.gpuRenderPass.originalRP.colorAttachments[idx].loadOp;
            idx++;
          }
          this._isInRenderPass = false;
          this._isStateValid = false;
          this._renderPassFuncQueue.length = 0;
        };
        _proto.bindPipelineState = function bindPipelineState(pipelineState) {
          var webgpuPipelineState = pipelineState;
          var gpuPipelineState = webgpuPipelineState.gpuPipelineState;
          if (gpuPipelineState !== this._curGPUPipelineState) {
            this._curWebGPUPipelineState = webgpuPipelineState;
            this._curGPUPipelineState = gpuPipelineState;
            currPipelineState = webgpuPipelineState;
            this._isStateValid = true;
          }
        };
        _proto.bindDescriptorSet = function bindDescriptorSet(set, descriptorSet, dynamicOffsets) {
          var gpuDescriptorSets = descriptorSet.gpuDescriptorSet;
          if (gpuDescriptorSets !== this._curGPUDescriptorSets[set]) {
            this._curGPUDescriptorSets[set] = gpuDescriptorSets;
            descriptorSets[set] = descriptorSet;
            this._isStateValid = true;
          }
          if (dynamicOffsets && dynamicOffsets.length) {
            var offsets = this._curDynamicOffsets[set];
            var dynamicOffsetSize = dynamicOffsets.length;
            for (var i = 0; i < dynamicOffsetSize; i++) offsets[i] = dynamicOffsets[i];
            offsets.length = dynamicOffsetSize;
            this._isStateValid = true;
          }
        };
        _proto.bindInputAssembler = function bindInputAssembler(inputAssembler) {
          var gpuInputAssembler = inputAssembler.gpuInputAssembler;
          this._curGPUInputAssembler = gpuInputAssembler;
          this._isStateValid = true;
        };
        _proto.setViewport = function setViewport(viewport) {
          viewport.left = Math.floor(viewport.left);
          viewport.top = Math.floor(viewport.top);
          viewport.width = Math.floor(viewport.width);
          viewport.height = Math.floor(viewport.height);
          viewport.minDepth = Math.floor(viewport.minDepth);
          viewport.maxDepth = Math.floor(viewport.maxDepth);
          this._curViewport = new Viewport(viewport.left, viewport.top, viewport.width, viewport.height, viewport.minDepth, viewport.maxDepth);
          var vpfunc = function vpfunc(passEncoder) {
            passEncoder.setViewport(viewport.left, viewport.top, viewport.width, viewport.height, viewport.minDepth, viewport.maxDepth);
          };
          this._renderPassFuncQueue.push(vpfunc);
          this._isStateValid = true;
        };
        _proto.setScissor = function setScissor(scissor) {
          scissor.x = Math.floor(scissor.x);
          scissor.y = Math.floor(scissor.y);
          scissor.width = Math.floor(scissor.width);
          scissor.height = Math.floor(scissor.height);
          var srfunc = function srfunc(passEncoder) {
            passEncoder.setScissorRect(scissor.x, scissor.y, scissor.width, scissor.height);
          };
          this._renderPassFuncQueue.push(srfunc);
          this._isStateValid = true;
        };
        _proto.setLineWidth = function setLineWidth(lineWidth) {
          error('line width not supproted by webGPU');
        };
        _proto.setDepthBias = function setDepthBias(depthBiasConstantFactor, depthBiasClamp, depthBiasSlopeFactor) {
          if (!this._curDepthBias) {
            this._curDepthBias = {
              constantFactor: depthBiasConstantFactor,
              clamp: depthBiasClamp,
              slopeFactor: depthBiasSlopeFactor
            };
            this._isStateValid = true;
          } else if (this._curDepthBias.constantFactor !== depthBiasConstantFactor || this._curDepthBias.clamp !== depthBiasClamp || this._curDepthBias.slopeFactor !== depthBiasSlopeFactor) {
            this._curDepthBias.constantFactor = depthBiasConstantFactor;
            this._curDepthBias.clamp = depthBiasClamp;
            this._curDepthBias.slopeFactor = depthBiasSlopeFactor;
            this._isStateValid = true;
          }
        };
        _proto.setBlendConstants = function setBlendConstants(blendConstants) {
          if (this._curBlendConstants[0] !== blendConstants.x || this._curBlendConstants[1] !== blendConstants.y || this._curBlendConstants[2] !== blendConstants.z || this._curBlendConstants[3] !== blendConstants.w) {
            this._curBlendConstants.length = 0;
            Array.prototype.push.apply(this._curBlendConstants, [blendConstants.x, blendConstants.y, blendConstants.z, blendConstants.w]);
            this._isStateValid = true;
          }
        };
        _proto.setDepthBound = function setDepthBound(minDepthBounds, maxDepthBounds) {
          if (!this._curDepthBounds) {
            this._curDepthBounds = {
              minBounds: minDepthBounds,
              maxBounds: maxDepthBounds
            };
            this._isStateValid = true;
          } else if (this._curDepthBounds.minBounds !== minDepthBounds || this._curDepthBounds.maxBounds !== maxDepthBounds) {
            this._curDepthBounds = {
              minBounds: minDepthBounds,
              maxBounds: maxDepthBounds
            };
            this._isStateValid = true;
          }
        };
        _proto.setStencilWriteMask = function setStencilWriteMask(face, writeMask) {
          if (!this._curStencilWriteMask) {
            this._curStencilWriteMask = {
              face: face,
              writeMask: writeMask
            };
            this._isStateValid = true;
          } else if (this._curStencilWriteMask.face !== face || this._curStencilWriteMask.writeMask !== writeMask) {
            this._curStencilWriteMask.face = face;
            this._curStencilWriteMask.writeMask = writeMask;
            this._isStateValid = true;
          }
        };
        _proto.setStencilCompareMask = function setStencilCompareMask(face, reference, compareMask) {
          if (!this._curStencilCompareMask) {
            this._curStencilCompareMask = {
              face: face,
              reference: reference,
              compareMask: compareMask
            };
            this._isStateValid = true;
          } else if (this._curStencilCompareMask.face !== face || this._curStencilCompareMask.reference !== reference || this._curStencilCompareMask.compareMask !== compareMask) {
            this._curStencilCompareMask.face = face;
            this._curStencilCompareMask.reference = reference;
            this._curStencilCompareMask.compareMask = compareMask;
            this._isStateValid = true;
          }
        };
        _proto.draw = function draw(inputAssembler) {
          var device = WebGPUDeviceManager.instance;
          if (this._type === CommandBufferType.PRIMARY && !this._isInRenderPass) {
            errorID(16328);
            return;
          }
          if (this._isStateValid) {
            this.bindStates();
          }
          var ia = inputAssembler;
          var iaData = ia.gpuInputAssembler;
          var nativeDevice = device;
          if (ia.indirectBuffer) {
            var indirectBuffer = iaData.gpuIndirectBuffer;
            if (nativeDevice.multiDrawIndirectSupport) {
              // not support yet
            } else {
              var _iaData$gpuIndirectBu;
              var drawInfoCount = (_iaData$gpuIndirectBu = iaData.gpuIndirectBuffer) === null || _iaData$gpuIndirectBu === void 0 ? void 0 : _iaData$gpuIndirectBu.indirects.length;
              if (indirectBuffer.drawIndirectByIndex) {
                var drawFunc = function drawFunc(passEncoder) {
                  var drawInfoSize = Object.keys(DrawInfo).length;
                  for (var i = 0; i < drawInfoCount; i++) {
                    passEncoder === null || passEncoder === void 0 ? void 0 : passEncoder.drawIndexedIndirect(indirectBuffer.gpuBuffer, indirectBuffer.gpuOffset + i * drawInfoSize);
                  }
                };
                this._renderPassFuncQueue.push(drawFunc);
              } else {
                // FIXME: draw IndexedIndirect and Indirect by different buffer
                var _drawFunc = function _drawFunc(passEncoder) {
                  var drawInfoSize = Object.keys(DrawInfo).length;
                  for (var i = 0; i < drawInfoCount; i++) {
                    passEncoder === null || passEncoder === void 0 ? void 0 : passEncoder.drawIndirect(indirectBuffer.gpuBuffer, indirectBuffer.gpuOffset + i * drawInfoSize);
                  }
                };
                this._renderPassFuncQueue.push(_drawFunc);
              }
            }
          } else {
            var instanceCount = inputAssembler.instanceCount > 0 ? inputAssembler.instanceCount : 1;
            var drawByIndex = inputAssembler.indexBuffer && ia.indexCount > 0;
            if (drawByIndex) {
              var _drawFunc2 = function _drawFunc2(passEncoder) {
                var instanceCount = Math.max(ia.instanceCount, 1);
                passEncoder === null || passEncoder === void 0 ? void 0 : passEncoder.drawIndexed(ia.indexCount, instanceCount, ia.firstIndex, ia.firstVertex, ia.firstInstance);
              };
              this._renderPassFuncQueue.push(_drawFunc2);
            } else {
              var _drawFunc3 = function _drawFunc3(passEncoder) {
                var instanceCount = Math.max(ia.instanceCount, 1);
                passEncoder === null || passEncoder === void 0 ? void 0 : passEncoder.draw(ia.vertexCount, instanceCount, ia.firstVertex, ia.firstInstance);
              };
              this._renderPassFuncQueue.push(_drawFunc3);
            }
          }
          ++this._numDrawCalls;
          this._numInstances += inputAssembler.instanceCount;
          var indexCount = inputAssembler.indexCount || inputAssembler.vertexCount;
          if (this._curGPUPipelineState) {
            var gpuPrimitive = this._curGPUPipelineState.gpuPrimitive;
            switch (gpuPrimitive) {
              case 'triangle-strip':
                this._numTris += (indexCount - 2) * Math.max(inputAssembler.instanceCount, 1);
                break;
              case 'triangle-list':
                {
                  this._numTris += indexCount / 3 * Math.max(inputAssembler.instanceCount, 1);
                  break;
                }
              default:
                break;
            }
          }
        };
        _proto.updateBuffer = function updateBuffer(buffer, data, offset, size) {
          if (this._type === CommandBufferType.PRIMARY && this._isInRenderPass) {
            errorID(16329);
            return;
          }
          var gpuBuffer = buffer.gpuBuffer;
          if (!gpuBuffer) {
            return;
          }
          var cmd = this._webGPUAllocator.updateBufferCmdPool.alloc(WebGPUCmdUpdateBuffer);
          var buffSize = 0;
          var buff = null;

          // TODO: Have to copy to staging buffer first to make this work for the execution is deferred.
          // But since we are using specialized primary command buffers in WebGL backends, we leave it as is for now
          if (buffer.usage & BufferUsageBit.INDIRECT) {
            buff = data;
          } else {
            if (size !== undefined) {
              buffSize = size;
            } else {
              buffSize = data.byteLength;
            }
            buff = data;
          }
          var device = WebGPUDeviceManager.instance;
          var nativeDevice = device.nativeDevice;
          nativeDevice === null || nativeDevice === void 0 ? void 0 : nativeDevice.queue.writeBuffer(gpuBuffer.gpuBuffer, gpuBuffer.gpuOffset, buff);
        };
        _proto.copyBuffersToTexture = function copyBuffersToTexture(buffers, texture, regions) {
          if (this._type === CommandBufferType.PRIMARY && this._isInRenderPass) {
            errorID(16330);
            return;
          }
          var gpuTexture = texture.gpuTexture;
          if (!gpuTexture) {
            return;
          }
          var cmd = this._webGPUAllocator.copyBufferToTextureCmdPool.alloc(WebGPUCmdCopyBufferToTexture);
          cmd.gpuTexture = gpuTexture;
          cmd.regions = regions;
          cmd.buffers = buffers;
          this.cmdPackage.copyBufferToTextureCmds.push(cmd);
          this.cmdPackage.cmds.push(WebGPUCmd.COPY_BUFFER_TO_TEXTURE);
        };
        _proto.execute = function execute(cmdBuffs, count) {
          for (var i = 0; i < count; ++i) {
            var WebGPUCmdBuff = cmdBuffs[i];
            var cmdPackage = WebGPUCmdBuff.cmdPackage;
            var rpLength = cmdPackage.beginRenderPassCmds.length;
            for (var c = 0; c < rpLength; ++c) {
              var cmd = cmdPackage.beginRenderPassCmds.array[c];
              ++cmd.refCount;
              this.cmdPackage.beginRenderPassCmds.push(cmd);
            }
            var bindStatesCmds = cmdPackage.bindStatesCmds;
            var stateCmdCount = bindStatesCmds.length;
            for (var _c = 0; _c < stateCmdCount; ++_c) {
              var _cmd = bindStatesCmds.array[_c];
              ++_cmd.refCount;
              this.cmdPackage.bindStatesCmds.push(_cmd);
            }
            var drawCmds = cmdPackage.drawCmds;
            var drawCmdCount = drawCmds.length;
            for (var _c2 = 0; _c2 < drawCmdCount; ++_c2) {
              var _cmd2 = drawCmds.array[_c2];
              ++_cmd2.refCount;
              this.cmdPackage.drawCmds.push(_cmd2);
            }
            var updateBufferCmdCount = cmdPackage.updateBufferCmds.length;
            for (var _c3 = 0; _c3 < updateBufferCmdCount; ++_c3) {
              var _cmd3 = cmdPackage.updateBufferCmds.array[_c3];
              ++_cmd3.refCount;
              this.cmdPackage.updateBufferCmds.push(_cmd3);
            }
            var copyBufferTexCmdCount = cmdPackage.copyBufferToTextureCmds.length;
            for (var _c4 = 0; _c4 < copyBufferTexCmdCount; ++_c4) {
              var _cmd4 = cmdPackage.copyBufferToTextureCmds.array[_c4];
              ++_cmd4.refCount;
              this.cmdPackage.copyBufferToTextureCmds.push(_cmd4);
            }
            this.cmdPackage.cmds.concat(cmdPackage.cmds.array);
            this._numDrawCalls += WebGPUCmdBuff._numDrawCalls;
            this._numInstances += WebGPUCmdBuff._numInstances;
            this._numTris += WebGPUCmdBuff._numTris;
          }
        };
        _proto.bindStates = function bindStates() {
          var _currPipelineState,
            _this$_curGPUPipeline,
            _this2 = this;
          if (!this._curGPUPipelineState) {
            return;
          }
          var gpuPipelineLayout = this._curGPUPipelineState.gpuPipelineLayout;
          var wgpuPipLayout = (_currPipelineState = currPipelineState) === null || _currPipelineState === void 0 ? void 0 : _currPipelineState.pipelineLayout;
          var device = WebGPUDeviceManager.instance;
          for (var i = 0; i < groupSets.length; i++) {
            var currSetIdx = groupSets[i];
            var currDesc = descriptorSets[currSetIdx];
            if (currDesc && currDesc.gpuDescriptorSet) {
              currDesc.prepare();
            } else {
              var currLayout = wgpuPipLayout.setLayouts[currSetIdx];
              var currLayoutInfo = new DescriptorSetInfo(currLayout);
              var newDescSet = device.createDescriptorSet(currLayoutInfo);
              descriptorSets[currSetIdx] = newDescSet;
              newDescSet.prepare(true);
            }
          }
          var gpuIA = this._curGPUInputAssembler;
          // only 4x MSAA is supported
          gpuIA.samples = samples > 1 ? 4 : 1;
          this._curWebGPUPipelineState.prepare(gpuIA);
          // ----------------------------wgpu pipline state-----------------------------
          var wgpuPipeline = this._curGPUPipelineState.nativePipeline;
          var pplFunc = function pplFunc(passEncoder) {
            passEncoder.setPipeline(wgpuPipeline);
          };
          this._renderPassFuncQueue.push(pplFunc);
          if ((_this$_curGPUPipeline = this._curGPUPipelineState.pipelineState) !== null && _this$_curGPUPipeline !== void 0 && _this$_curGPUPipeline.depthStencil) {
            var stencilRef = this._curGPUPipelineState.stencilRef;
            var stencilRefFunc = function stencilRefFunc(passEncoder) {
              passEncoder.setStencilReference(stencilRef);
            };
            this._renderPassFuncQueue.push(stencilRefFunc);
          }
          var currGPUDescSize = groupSets.length;
          var wgpuBindGroups = new Array(currGPUDescSize);
          var wgpuDynOffsets = new Array(currGPUDescSize);
          for (var _i = 0; _i < currGPUDescSize; _i++) {
            var _currSetIdx = groupSets[_i];
            var descObj = descriptorSets[_currSetIdx];
            var curGpuDesc = descObj.gpuDescriptorSet;
            wgpuBindGroups[_currSetIdx] = curGpuDesc.bindGroup;
            wgpuDynOffsets[_currSetIdx] = [].concat(this._curDynamicOffsets[_currSetIdx]);
            if (!descObj.dynamicOffsetCount) {
              wgpuDynOffsets[_currSetIdx] = [];
            } else if (descObj && descObj.dynamicOffsetCount !== wgpuDynOffsets[_currSetIdx].length) {
              wgpuDynOffsets[_currSetIdx].length = descObj.dynamicOffsetCount;
              for (var j = 0; j < descObj.dynamicOffsetCount; j++) {
                var currOffset = wgpuDynOffsets[_currSetIdx][j];
                if (!currOffset) {
                  wgpuDynOffsets[_currSetIdx][j] = 0;
                } else {
                  var currBind = descObj.dynamicOffsets[j];
                  var bindObj = descObj.gpuDescriptorSet.gpuDescriptors[currBind];
                  if (bindObj && bindObj.gpuBuffer && currOffset > bindObj.gpuBuffer.gpuBuffer.size) {
                    wgpuDynOffsets[_currSetIdx][j] = 0;
                  }
                }
              }
            }
          }
          var bgfunc = function bgfunc(passEncoder) {
            var gpuBindGroupSize = wgpuBindGroups.length;
            for (var _i2 = 0; _i2 < gpuBindGroupSize; _i2++) {
              var currBindGroup = wgpuBindGroups[_i2];
              if (!currBindGroup) {
                currBindGroup = device.defaultResource.descSet.gpuDescriptorSet.bindGroup;
              }
              // FIXME: this is a special sentence that 2 in 3 parameters I'm not certain.
              passEncoder.setBindGroup(_i2, currBindGroup, wgpuDynOffsets[_i2]);
            }
          };
          this._renderPassFuncQueue.push(bgfunc);

          // ---------------------------- wgpu input assembly  -----------------------------
          var ia = gpuIA;
          var wgpuVertexBuffers = new Array(ia.gpuVertexBuffers.length);
          var gpuVertBuffSize = ia.gpuVertexBuffers.length;
          for (var _i3 = 0; _i3 < gpuVertBuffSize; _i3++) {
            wgpuVertexBuffers[_i3] = {
              slot: _i3,
              buffer: ia.gpuVertexBuffers[_i3].gpuBuffer,
              offset: ia.gpuVertexBuffers[_i3].gpuOffset
            };
          }
          var vbFunc = function vbFunc(passEncoder) {
            var vertBuffSize = wgpuVertexBuffers.length;
            for (var _i4 = 0; _i4 < vertBuffSize; _i4++) {
              passEncoder.setVertexBuffer(wgpuVertexBuffers[_i4].slot, wgpuVertexBuffers[_i4].buffer, wgpuVertexBuffers[_i4].offset);
            }
          };
          this._renderPassFuncQueue.push(vbFunc);
          if (ia.gpuIndexBuffer) {
            var wgpuIndexBuffer = {
              indexType: ia.gpuIndexType,
              buffer: ia.gpuIndexBuffer.gpuBuffer,
              offset: ia.gpuIndexBuffer.gpuOffset,
              size: ia.gpuIndexBuffer.size
            };
            var ibFunc = function ibFunc(passEncoder) {
              passEncoder.setIndexBuffer(wgpuIndexBuffer.buffer, wgpuIndexBuffer.indexType, wgpuIndexBuffer.offset, wgpuIndexBuffer.size);
            };
            this._renderPassFuncQueue.push(ibFunc);
          }
          var bcFunc = function bcFunc(passEncoder) {
            passEncoder.setBlendConstant([_this2._curBlendConstants[0], _this2._curBlendConstants[1], _this2._curBlendConstants[2], _this2._curBlendConstants[3]]);
          };
          if (this._curBlendConstants.length) this._renderPassFuncQueue.push(bcFunc);
          this._isStateValid = false;
        };
        return WebGPUCommandBuffer;
      }(CommandBuffer));
    }
  };
});