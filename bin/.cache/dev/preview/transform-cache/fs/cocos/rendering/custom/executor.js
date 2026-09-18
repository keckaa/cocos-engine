System.register("q-bundled:///fs/cocos/rendering/custom/executor.js", ["../index.js", "../../core/index.js", "../../core/geometry/intersect.js", "../../core/geometry/sphere.js", "../../gfx/index.js", "../../core/global-exports.js", "../../core/math/vec3.js", "../../core/math/vec4.js", "../../render-scene/scene/shadows.js", "../define.js", "../render-types.js", "./layout-graph.js", "./render-graph.js", "./types.js", "./graph.js", "./effect.js", "./define.js", "./scene-culling.js", "./web-pipeline-types.js"], function (_export, _context) {
  "use strict";

  var getPhaseID, PipelineStateManager, cclegacy, RecyclePool, intersect, Sphere, AccessFlagBit, Attribute, BufferInfo, BufferUsageBit, BufferViewInfo, Color, ColorAttachment, DepthStencilAttachment, DescriptorSetInfo, deviceManager, DispatchInfo, Format, Framebuffer, FramebufferInfo, GeneralBarrierInfo, InputAssemblerInfo, LoadOp, MemoryUsageBit, PipelineBindPoint, PipelineStateInfo, Rect, RenderPassInfo, StoreOp, SurfaceTransform, Texture, TextureBlit, TextureInfo, TextureType, TextureUsageBit, Viewport, legacyCC, Vec3, Vec4, ShadowType, SetIndex, UBODeferredLight, UBOForwardLight, UBOLocal, UBOLocalEnum, PipelineInputAssemblerData, LayoutGraphDataValue, BlitType, RenderGraph, RenderGraphValue, RenderSwapchain, AccessType, AttachmentType, QueueHint, ResourceDimension, ResourceFlags, ResourceResidency, SceneFlags, UpdateFrequency, DefaultVisitor, depthFirstSearch, ReferenceGraphView, VectorGraphColorMap, bool, getDescriptorSetDataFromLayout, getRenderArea, rpMergeInfos, updateGlobalDescBinding, LightResource, SceneCulling, recordCommand, ResourceVisitor, context, DeviceResource, DeviceTexture, DeviceBuffer, _vec4Array, BlitDesc, DeviceComputeQueue, DeviceRenderQueue, RenderPassLayoutInfo, profilerViewport, renderPassArea, resourceVisitor, textureBlit, DeviceRenderPass, ComputePassInfo, DeviceComputePass, sceneViewport, DeviceRenderScene, ExecutorPools, vbData, quadRect, volLightAttrCount, BlitInfo, ExecutorContext, Executor, BaseRenderVisitor, PreRenderVisitor, PostRenderVisitor, RenderVisitor;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _createForOfIteratorHelperLoose(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (it) return (it = it.call(o)).next.bind(it); if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; return function () { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
  function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
  function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
  function _inheritsLoose(subClass, superClass) { subClass.prototype = Object.create(superClass.prototype); subClass.prototype.constructor = subClass; _setPrototypeOf(subClass, superClass); }
  function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }
  function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
  function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); } /****************************************************************************
                                                                                                                                                                                                                                                                                                                                                                                             Copyright (c) 2021-2023 Xiamen Yaji Software Co., Ltd.
                                                                                                                                                                                                                                                                                                                                                                                            
                                                                                                                                                                                                                                                                                                                                                                                             http://www.cocos.com
                                                                                                                                                                                                                                                                                                                                                                                            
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
                                                                                                                                                                                                                                                                                                                                                                                             ****************************************************************************/ /**
                                                                                                                                                                                                                                                                                                                                                                                                                                                                            * ========================= !DO NOT CHANGE THE FOLLOWING SECTION MANUALLY! =========================
                                                                                                                                                                                                                                                                                                                                                                                                                                                                            * The following section is auto-generated.
                                                                                                                                                                                                                                                                                                                                                                                                                                                                            * ========================= !DO NOT CHANGE THE FOLLOWING SECTION MANUALLY! =========================
                                                                                                                                                                                                                                                                                                                                                                                                                                                                            */ /* eslint-disable max-len */
  function isShadowMap(scene) {
    var pSceneData = cclegacy.director.root.pipeline.pipelineSceneData;
    return !!(pSceneData.shadows.enabled && pSceneData.shadows.type === ShadowType.ShadowMap && scene && (scene.flags & SceneFlags.SHADOW_CASTER) !== 0);
  }
  return {
    setters: [function (_indexJs) {
      getPhaseID = _indexJs.getPhaseID;
      PipelineStateManager = _indexJs.PipelineStateManager;
    }, function (_coreIndexJs) {
      cclegacy = _coreIndexJs.cclegacy;
      RecyclePool = _coreIndexJs.RecyclePool;
    }, function (_coreGeometryIntersectJs) {
      intersect = _coreGeometryIntersectJs.default;
    }, function (_coreGeometrySphereJs) {
      Sphere = _coreGeometrySphereJs.Sphere;
    }, function (_gfxIndexJs) {
      AccessFlagBit = _gfxIndexJs.AccessFlagBit;
      Attribute = _gfxIndexJs.Attribute;
      BufferInfo = _gfxIndexJs.BufferInfo;
      BufferUsageBit = _gfxIndexJs.BufferUsageBit;
      BufferViewInfo = _gfxIndexJs.BufferViewInfo;
      Color = _gfxIndexJs.Color;
      ColorAttachment = _gfxIndexJs.ColorAttachment;
      DepthStencilAttachment = _gfxIndexJs.DepthStencilAttachment;
      DescriptorSetInfo = _gfxIndexJs.DescriptorSetInfo;
      deviceManager = _gfxIndexJs.deviceManager;
      DispatchInfo = _gfxIndexJs.DispatchInfo;
      Format = _gfxIndexJs.Format;
      Framebuffer = _gfxIndexJs.Framebuffer;
      FramebufferInfo = _gfxIndexJs.FramebufferInfo;
      GeneralBarrierInfo = _gfxIndexJs.GeneralBarrierInfo;
      InputAssemblerInfo = _gfxIndexJs.InputAssemblerInfo;
      LoadOp = _gfxIndexJs.LoadOp;
      MemoryUsageBit = _gfxIndexJs.MemoryUsageBit;
      PipelineBindPoint = _gfxIndexJs.PipelineBindPoint;
      PipelineStateInfo = _gfxIndexJs.PipelineStateInfo;
      Rect = _gfxIndexJs.Rect;
      RenderPassInfo = _gfxIndexJs.RenderPassInfo;
      StoreOp = _gfxIndexJs.StoreOp;
      SurfaceTransform = _gfxIndexJs.SurfaceTransform;
      Texture = _gfxIndexJs.Texture;
      TextureBlit = _gfxIndexJs.TextureBlit;
      TextureInfo = _gfxIndexJs.TextureInfo;
      TextureType = _gfxIndexJs.TextureType;
      TextureUsageBit = _gfxIndexJs.TextureUsageBit;
      Viewport = _gfxIndexJs.Viewport;
    }, function (_coreGlobalExportsJs) {
      legacyCC = _coreGlobalExportsJs.legacyCC;
    }, function (_coreMathVec3Js) {
      Vec3 = _coreMathVec3Js.Vec3;
    }, function (_coreMathVec4Js) {
      Vec4 = _coreMathVec4Js.Vec4;
    }, function (_renderSceneSceneShadowsJs) {
      ShadowType = _renderSceneSceneShadowsJs.ShadowType;
    }, function (_defineJs) {
      SetIndex = _defineJs.SetIndex;
      UBODeferredLight = _defineJs.UBODeferredLight;
      UBOForwardLight = _defineJs.UBOForwardLight;
      UBOLocal = _defineJs.UBOLocal;
      UBOLocalEnum = _defineJs.UBOLocalEnum;
    }, function (_renderTypesJs) {
      PipelineInputAssemblerData = _renderTypesJs.PipelineInputAssemblerData;
    }, function (_layoutGraphJs) {
      LayoutGraphDataValue = _layoutGraphJs.LayoutGraphDataValue;
    }, function (_renderGraphJs) {
      BlitType = _renderGraphJs.BlitType;
      RenderGraph = _renderGraphJs.RenderGraph;
      RenderGraphValue = _renderGraphJs.RenderGraphValue;
      RenderSwapchain = _renderGraphJs.RenderSwapchain;
    }, function (_typesJs) {
      AccessType = _typesJs.AccessType;
      AttachmentType = _typesJs.AttachmentType;
      QueueHint = _typesJs.QueueHint;
      ResourceDimension = _typesJs.ResourceDimension;
      ResourceFlags = _typesJs.ResourceFlags;
      ResourceResidency = _typesJs.ResourceResidency;
      SceneFlags = _typesJs.SceneFlags;
      UpdateFrequency = _typesJs.UpdateFrequency;
    }, function (_graphJs) {
      DefaultVisitor = _graphJs.DefaultVisitor;
      depthFirstSearch = _graphJs.depthFirstSearch;
      ReferenceGraphView = _graphJs.ReferenceGraphView;
    }, function (_effectJs) {
      VectorGraphColorMap = _effectJs.VectorGraphColorMap;
    }, function (_defineJs2) {
      bool = _defineJs2.bool;
      getDescriptorSetDataFromLayout = _defineJs2.getDescriptorSetDataFromLayout;
      getRenderArea = _defineJs2.getRenderArea;
      rpMergeInfos = _defineJs2.rpMergeInfos;
      updateGlobalDescBinding = _defineJs2.updateGlobalDescBinding;
    }, function (_sceneCullingJs) {
      LightResource = _sceneCullingJs.LightResource;
      SceneCulling = _sceneCullingJs.SceneCulling;
    }, function (_webPipelineTypesJs) {
      recordCommand = _webPipelineTypesJs.recordCommand;
    }],
    execute: function () {
      ResourceVisitor = /*#__PURE__*/function () {
        function ResourceVisitor(resName) {
          if (resName === void 0) {
            resName = '';
          }
          this.name = void 0;
          this.name = resName;
          if (context) {
            var ppl = context.pipeline;
            ppl.resourceUses.push(resName);
          }
        }
        var _proto = ResourceVisitor.prototype;
        _proto.checkTexture = function checkTexture(name) {
          var dTex = context.deviceTextures.get(name);
          if (!dTex) return false;
          var _context$resourceGrap = context.resourceGraph.getDesc(context.resourceGraph.vertex(name)),
            descWidth = _context$resourceGrap.width,
            descHeight = _context$resourceGrap.height;
          var checkDimensions = function checkDimensions(actualWidth, actualHeight) {
            return actualWidth === descWidth && actualHeight === descHeight;
          };
          return dTex.texture ? checkDimensions(dTex.texture.width, dTex.texture.height) : dTex.swapchain ? checkDimensions(dTex.swapchain.width, dTex.swapchain.height) : false;
        };
        _proto.createDeviceTex = function createDeviceTex(value) {
          var dTex = context.deviceTextures.get(this.name);
          if (!dTex || !this.checkTexture(this.name)) {
            var _dTex;
            if ((_dTex = dTex) !== null && _dTex !== void 0 && _dTex.texture) {
              dTex.texture.destroy();
            }
            dTex = new DeviceTexture(this.name, value);
            context.deviceTextures.set(this.name, dTex);
          }
        };
        _proto.checkBuffer = function checkBuffer(name) {
          var dBuf = context.deviceBuffers.get(name);
          var resID = context.resourceGraph.vertex(this.name);
          var desc = context.resourceGraph.getDesc(resID);
          return dBuf.buffer.size >= desc.width;
        };
        _proto.createDeviceBuf = function createDeviceBuf(value) {
          var dBuf = context.deviceBuffers.get(this.name);
          if (!dBuf || !this.checkBuffer(this.name)) {
            var _dBuf;
            if ((_dBuf = dBuf) !== null && _dBuf !== void 0 && _dBuf.buffer) {
              dBuf.buffer.destroy();
            }
            dBuf = new DeviceBuffer(this.name, value);
            context.deviceBuffers.set(this.name, dBuf);
          }
        };
        _proto.managed = function managed(value) {
          this.createDeviceTex(value);
        };
        _proto.managedBuffer = function managedBuffer(value) {
          this.createDeviceBuf(value);
        };
        _proto.managedTexture = function managedTexture(value) {
          // noop
        };
        _proto.persistentBuffer = function persistentBuffer(value) {
          this.createDeviceBuf(value);
        };
        _proto.persistentTexture = function persistentTexture(value) {
          this.createDeviceTex(value);
        };
        _proto.framebuffer = function framebuffer(value) {
          this.createDeviceTex(value);
        };
        _proto.swapchain = function swapchain(value) {
          this.createDeviceTex(value);
        };
        _proto.formatView = function formatView(value) {
          // do nothing
        };
        _proto.subresourceView = function subresourceView(value) {
          // do nothing
        };
        _createClass(ResourceVisitor, [{
          key: "resName",
          set: function set(value) {
            this.name = value;
          }
        }]);
        return ResourceVisitor;
      }(); // Defining the recording interface
      DeviceResource = /*#__PURE__*/function () {
        function DeviceResource(name) {
          this._name = void 0;
          this._name = name;
        }
        _createClass(DeviceResource, [{
          key: "name",
          get: function get() {
            return this._name;
          }
        }]);
        return DeviceResource;
      }();
      DeviceTexture = /*#__PURE__*/function (_DeviceResource) {
        _inheritsLoose(DeviceTexture, _DeviceResource);
        function DeviceTexture(name, tex) {
          var _this;
          _this = _DeviceResource.call(this, name) || this;
          _this._texture = null;
          _this._swapchain = null;
          _this._framebuffer = null;
          _this._desc = null;
          _this._trait = null;
          var resGraph = context.resourceGraph;
          var verID = resGraph.vertex(name);
          _this._desc = resGraph.getDesc(verID);
          _this._trait = resGraph.getTraits(verID);
          if (tex instanceof Texture) {
            _this._texture = tex;
          } else if (tex instanceof Framebuffer) {
            _this._framebuffer = tex;
          } else if (tex instanceof RenderSwapchain) {
            _this._swapchain = tex.swapchain;
          } else {
            _this.createTextureFromDesc(_this._desc);
          }
          return _this;
        }
        var _proto2 = DeviceTexture.prototype;
        _proto2.createTextureFromDesc = function createTextureFromDesc(desc) {
          var type = TextureType.TEX2D;
          switch (desc.dimension) {
            case ResourceDimension.TEXTURE1D:
              type = TextureType.TEX1D;
              break;
            case ResourceDimension.TEXTURE3D:
              type = TextureType.TEX3D;
              break;
            default:
          }
          var usageFlags = [[ResourceFlags.COLOR_ATTACHMENT, TextureUsageBit.COLOR_ATTACHMENT], [ResourceFlags.DEPTH_STENCIL_ATTACHMENT, TextureUsageBit.DEPTH_STENCIL_ATTACHMENT], [ResourceFlags.INPUT_ATTACHMENT, TextureUsageBit.INPUT_ATTACHMENT], [ResourceFlags.SAMPLED, TextureUsageBit.SAMPLED], [ResourceFlags.STORAGE, TextureUsageBit.STORAGE], [ResourceFlags.TRANSFER_SRC, TextureUsageBit.TRANSFER_SRC], [ResourceFlags.TRANSFER_DST, TextureUsageBit.TRANSFER_DST]].reduce(function (acc, _ref) {
            var flag = _ref[0],
              bit = _ref[1];
            return desc.flags & flag ? acc | bit : acc;
          }, TextureUsageBit.NONE);
          var texInfo = new TextureInfo(type, usageFlags, desc.format, desc.width, desc.height);
          texInfo.samples = desc.sampleCount;
          this._texture = context.device.createTexture(texInfo);
        };
        _proto2.getGPUTexture = function getGPUTexture() {
          var gpuTex = this._texture;
          if (this.framebuffer) {
            gpuTex = this.framebuffer.colorTextures[0];
          } else if (this.swapchain) {
            gpuTex = this.swapchain.colorTexture;
          }
          return gpuTex;
        };
        _proto2.release = function release() {
          var _this$framebuffer, _this$texture;
          (_this$framebuffer = this.framebuffer) === null || _this$framebuffer === void 0 ? void 0 : _this$framebuffer.destroy();
          this._framebuffer = null;
          (_this$texture = this.texture) === null || _this$texture === void 0 ? void 0 : _this$texture.destroy();
          this._texture = null;
        };
        _createClass(DeviceTexture, [{
          key: "texture",
          get: function get() {
            return this._texture;
          }
        }, {
          key: "framebuffer",
          get: function get() {
            return this._framebuffer;
          },
          set: function set(val) {
            this._framebuffer = val;
          }
        }, {
          key: "description",
          get: function get() {
            return this._desc;
          }
        }, {
          key: "trait",
          get: function get() {
            return this._trait;
          }
        }, {
          key: "swapchain",
          get: function get() {
            return this._swapchain;
          }
        }]);
        return DeviceTexture;
      }(DeviceResource);
      DeviceBuffer = /*#__PURE__*/function (_DeviceResource2) {
        _inheritsLoose(DeviceBuffer, _DeviceResource2);
        function DeviceBuffer(name, buffer) {
          var _this2;
          _this2 = _DeviceResource2.call(this, name) || this;
          _this2._buffer = null;
          var resGraph = context.resourceGraph;
          var verID = resGraph.vertex(name);
          var desc = resGraph.getDesc(verID);
          var bufferInfo = new BufferInfo(_this2.calculateBufferUsage(desc.flags), MemoryUsageBit.DEVICE, desc.width);
          _this2._buffer = context.device.createBuffer(bufferInfo);
          return _this2;
        }
        var _proto3 = DeviceBuffer.prototype;
        _proto3.calculateBufferUsage = function calculateBufferUsage(flags) {
          var flagToUsageMap = [[ResourceFlags.INDIRECT, BufferUsageBit.INDIRECT], [ResourceFlags.UNIFORM, BufferUsageBit.UNIFORM], [ResourceFlags.STORAGE, BufferUsageBit.STORAGE], [ResourceFlags.TRANSFER_SRC, BufferUsageBit.TRANSFER_SRC], [ResourceFlags.TRANSFER_DST, BufferUsageBit.TRANSFER_DST]];
          return flagToUsageMap.reduce(function (acc, _ref2) {
            var flag = _ref2[0],
              usage = _ref2[1];
            return flags & flag ? acc | usage : acc;
          }, BufferUsageBit.NONE);
        };
        _proto3.release = function release() {
          var _this$_buffer;
          (_this$_buffer = this._buffer) === null || _this$_buffer === void 0 ? void 0 : _this$_buffer.destroy();
          this._buffer = null;
        };
        _createClass(DeviceBuffer, [{
          key: "buffer",
          get: function get() {
            return this._buffer;
          }
        }]);
        return DeviceBuffer;
      }(DeviceResource);
      _vec4Array = new Float32Array(4);
      BlitDesc = /*#__PURE__*/function () {
        function BlitDesc(blit) {
          this._isUpdate = false;
          this._isGatherLight = false;
          this._blit = void 0;
          this._screenQuad = null;
          this._stageDesc = void 0;
          // If VOLUMETRIC_LIGHTING is turned on, it needs to be assigned
          this._lightVolumeBuffer = null;
          this._lightMeterScale = 10000.0;
          this._lightBufferData = void 0;
          this._blit = blit;
        }
        /**
         * @zh
         * 创建四边形输入汇集器。
         */
        var _proto4 = BlitDesc.prototype;
        _proto4._createQuadInputAssembler = function _createQuadInputAssembler() {
          return context.blit.pipelineIAData;
        };
        _proto4.createScreenQuad = function createScreenQuad() {
          if (!this._screenQuad) {
            this._screenQuad = this._createQuadInputAssembler();
          }
        };
        _proto4._gatherVolumeLights = function _gatherVolumeLights(camera) {
          var _this3 = this;
          if (!camera.scene) return;
          var pipeline = context.pipeline;
          var cmdBuff = context.commandBuffer;
          var sphereLights = camera.scene.sphereLights;
          var spotLights = camera.scene.spotLights;
          var exposure = camera.exposure;
          var maxLights = UBODeferredLight.LIGHTS_PER_PASS;
          var elementLen = Vec4.length; // sizeof(vec4) / sizeof(float32)
          var fieldLen = elementLen * maxLights;
          var _sphere = Sphere.create(0, 0, 0, 1);
          var idx = 0;
          var processLight = function processLight(light, isSpot) {
            if (idx >= maxLights) return;
            Sphere.set(_sphere, light.position.x, light.position.y, light.position.z, light.range);
            if (intersect.sphereFrustum(_sphere, camera.frustum)) {
              // cc_lightPos
              Vec3.toArray(_vec4Array, light.position);
              _vec4Array[3] = isSpot ? 1 : 0;
              _this3._lightBufferData.set(_vec4Array, idx * elementLen + fieldLen * 0);

              // cc_lightColor
              Vec3.toArray(_vec4Array, light.color);
              if (light.useColorTemperature) {
                var tempRGB = light.colorTemperatureRGB;
                _vec4Array[0] *= tempRGB.x;
                _vec4Array[1] *= tempRGB.y;
                _vec4Array[2] *= tempRGB.z;
              }
              _vec4Array[3] = pipeline.pipelineSceneData.isHDR ? light.luminance * exposure * _this3._lightMeterScale : light.luminance;
              _this3._lightBufferData.set(_vec4Array, idx * elementLen + fieldLen * 1);

              // cc_lightSizeRangeAngle
              _vec4Array[0] = light.size;
              _vec4Array[1] = light.range;
              _vec4Array[2] = isSpot ? light.spotAngle : 0.0;
              _this3._lightBufferData.set(_vec4Array, idx * elementLen + fieldLen * 2);
              if (isSpot) {
                // cc_lightDir
                Vec3.toArray(_vec4Array, light.direction);
                _this3._lightBufferData.set(_vec4Array, idx * elementLen + fieldLen * 3);
              }
              idx++;
            }
          };
          for (var _iterator = _createForOfIteratorHelperLoose(sphereLights), _step; !(_step = _iterator()).done;) {
            var light = _step.value;
            processLight(light, false);
          }
          for (var _iterator2 = _createForOfIteratorHelperLoose(spotLights), _step2; !(_step2 = _iterator2()).done;) {
            var _light = _step2.value;
            processLight(_light, true);
          }

          // Set the count of lights in cc_lightDir[0].w
          var offset = fieldLen * 3 + 3;
          this._lightBufferData.set([idx], offset);
          cmdBuff.updateBuffer(this._lightVolumeBuffer, this._lightBufferData);
        };
        _proto4.update = function update() {
          if (this.blit.sceneFlags & SceneFlags.VOLUMETRIC_LIGHTING && this.blit.camera && !this._isGatherLight) {
            this._gatherVolumeLights(this.blit.camera);
            this._isGatherLight = true;
            this._isUpdate = false;
          }
          if (!this._isUpdate) {
            this._stageDesc.update();
            this._isUpdate = true;
          }
        };
        _proto4.reset = function reset() {
          this._isUpdate = false;
          this._isGatherLight = false;
        };
        _proto4.createStageDescriptor = function createStageDescriptor() {
          var blit = this.blit;
          var pass = blit.material.passes[blit.passID];
          var device = context.device;
          this._stageDesc = context.blit.stageDescs.get(pass) || device.createDescriptorSet(new DescriptorSetInfo(pass.localSetLayout));
          context.blit.stageDescs.set(pass, this._stageDesc);
          if (this.blit.sceneFlags & SceneFlags.VOLUMETRIC_LIGHTING) {
            this._lightVolumeBuffer = context.blit.lightVolumeBuffer;
            var deferredLitsBufView = context.blit.deferredLitsBufView;
            this._lightBufferData = context.blit.lightBufferData;
            this._lightBufferData.fill(0);
            this._stageDesc.bindBuffer(UBOForwardLight.BINDING, deferredLitsBufView);
          }
          this._stageDesc.bindBuffer(UBOLocal.BINDING, context.blit.emptyLocalUBO);
        };
        _createClass(BlitDesc, [{
          key: "screenQuad",
          get: function get() {
            return this._screenQuad;
          }
        }, {
          key: "blit",
          get: function get() {
            return this._blit;
          },
          set: function set(blit) {
            this._blit = blit;
          }
        }, {
          key: "stageDesc",
          get: function get() {
            return this._stageDesc;
          }
        }]);
        return BlitDesc;
      }();
      DeviceComputeQueue = /*#__PURE__*/function () {
        function DeviceComputeQueue() {
          this._devicePass = void 0;
          this._hint = QueueHint.NONE;
          this._phaseID = getPhaseID('default');
          this._renderPhase = null;
          this._descSetData = null;
          this._layoutID = -1;
          this._isUpdateUBO = false;
          this._isUploadInstance = false;
          this._isUploadBatched = false;
          this._queueId = -1;
        }
        var _proto5 = DeviceComputeQueue.prototype;
        _proto5.preRecord = function preRecord() {
          // nothing to do
        };
        _proto5.postRecord = function postRecord() {
          // nothing to do
        };
        _proto5.init = function init(devicePass, renderQueue, id) {
          this.reset();
          this.queueHint = renderQueue.hint;
          this.queueId = id;
          this._devicePass = devicePass;
          this._phaseID = cclegacy.rendering.getPhaseID(devicePass.passID, context.renderGraph.getLayout(id));
        };
        _proto5.reset = function reset() {
          this._isUpdateUBO = false;
          this._isUploadInstance = false;
          this._isUploadBatched = false;
        };
        _proto5.record = function record() {
          if (this._descSetData && this._descSetData.descriptorSet) {
            context.commandBuffer.bindDescriptorSet(SetIndex.COUNT, this._descSetData.descriptorSet);
          }
        };
        _createClass(DeviceComputeQueue, [{
          key: "phaseID",
          get: function get() {
            return this._phaseID;
          }
        }, {
          key: "layoutID",
          get: function get() {
            return this._layoutID;
          },
          set: function set(value) {
            this._layoutID = value;
            var layoutGraph = context.layoutGraph;
            this._renderPhase = layoutGraph.h(LayoutGraphDataValue.RenderPhase, value) ? layoutGraph.j(value) : null;
            var layout = layoutGraph.getLayout(value);
            this._descSetData = layout.getSet(UpdateFrequency.PER_PHASE);
          }
        }, {
          key: "descSetData",
          get: function get() {
            return this._descSetData;
          }
        }, {
          key: "renderPhase",
          get: function get() {
            return this._renderPhase;
          }
        }, {
          key: "queueId",
          get: function get() {
            return this._queueId;
          },
          set: function set(val) {
            this._queueId = val;
          }
        }, {
          key: "isUpdateUBO",
          get: function get() {
            return this._isUpdateUBO;
          },
          set: function set(update) {
            this._isUpdateUBO = update;
          }
        }, {
          key: "isUploadInstance",
          get: function get() {
            return this._isUploadInstance;
          },
          set: function set(value) {
            this._isUploadInstance = value;
          }
        }, {
          key: "isUploadBatched",
          get: function get() {
            return this._isUploadBatched;
          },
          set: function set(value) {
            this._isUploadBatched = value;
          }
        }, {
          key: "queueHint",
          get: function get() {
            return this._hint;
          },
          set: function set(value) {
            this._hint = value;
          }
        }, {
          key: "devicePass",
          get: function get() {
            return this._devicePass;
          }
        }]);
        return DeviceComputeQueue;
      }();
      DeviceRenderQueue = /*#__PURE__*/function () {
        function DeviceRenderQueue() {
          this._renderScenes = [];
          this._devicePass = void 0;
          this._hint = QueueHint.NONE;
          this._graphQueue = void 0;
          this._phaseID = getPhaseID('default');
          this._renderPhase = null;
          this._descSetData = null;
          this._viewport = null;
          this._scissor = null;
          this._layoutID = -1;
          this._isUpdateUBO = false;
          this._isUploadInstance = false;
          this._isUploadBatched = false;
          this._blitDesc = null;
          this._queueId = -1;
        }
        var _proto6 = DeviceRenderQueue.prototype;
        _proto6.init = function init(devicePass, renderQueue, id) {
          this.reset();
          this._graphQueue = renderQueue;
          this.queueHint = renderQueue.hint;
          var viewport = this._viewport = renderQueue.viewport;
          if (viewport) {
            this._scissor = new Rect(viewport.left, viewport.top, viewport.width, viewport.height);
          }
          this.queueId = id;
          this._devicePass = devicePass;
          this._phaseID = cclegacy.rendering.getPhaseID(devicePass.passID, context.renderGraph.getLayout(id));
        };
        _proto6.createBlitDesc = function createBlitDesc(blit) {
          if (!this._blitDesc) {
            this._blitDesc = new BlitDesc(blit);
          }
          this._blitDesc.createScreenQuad();
          this._blitDesc.createStageDescriptor();
        };
        _proto6.setScene = function setScene(sceneID, scene, blit) {
          var deviceScene = context.pools.addDeviceScene();
          deviceScene.init(this, sceneID, scene, blit);
          this._renderScenes.push(deviceScene);
          return deviceScene;
        };
        _proto6.reset = function reset() {
          var _this$_blitDesc;
          this._renderScenes.length = 0;
          this._isUpdateUBO = false;
          this._isUploadInstance = false;
          this._isUploadBatched = false;
          (_this$_blitDesc = this._blitDesc) === null || _this$_blitDesc === void 0 ? void 0 : _this$_blitDesc.reset();
        };
        _proto6.preRecord = function preRecord() {
          // nothing to do
        };
        _proto6.record = function record() {
          if (this._descSetData && this._descSetData.descriptorSet) {
            context.commandBuffer.bindDescriptorSet(SetIndex.COUNT, this._descSetData.descriptorSet);
          }
          this._renderScenes.forEach(function (scene) {
            scene.record();
          });
        };
        _proto6.postRecord = function postRecord() {
          // nothing to do
        };
        _createClass(DeviceRenderQueue, [{
          key: "phaseID",
          get: function get() {
            return this._phaseID;
          }
        }, {
          key: "layoutID",
          get: function get() {
            return this._layoutID;
          },
          set: function set(value) {
            this._layoutID = value;
            var layoutGraph = context.layoutGraph;
            this._renderPhase = layoutGraph.h(LayoutGraphDataValue.RenderPhase, value) ? layoutGraph.j(value) : null;
            var layout = layoutGraph.getLayout(value);
            this._descSetData = layout.getSet(UpdateFrequency.PER_PHASE);
          }
        }, {
          key: "descSetData",
          get: function get() {
            return this._descSetData;
          }
        }, {
          key: "renderPhase",
          get: function get() {
            return this._renderPhase;
          }
        }, {
          key: "viewport",
          get: function get() {
            return this._viewport;
          }
        }, {
          key: "scissor",
          get: function get() {
            return this._scissor;
          }
        }, {
          key: "queueId",
          get: function get() {
            return this._queueId;
          },
          set: function set(val) {
            this._queueId = val;
          }
        }, {
          key: "isUpdateUBO",
          get: function get() {
            return this._isUpdateUBO;
          },
          set: function set(update) {
            this._isUpdateUBO = update;
          }
        }, {
          key: "isUploadInstance",
          get: function get() {
            return this._isUploadInstance;
          },
          set: function set(value) {
            this._isUploadInstance = value;
          }
        }, {
          key: "isUploadBatched",
          get: function get() {
            return this._isUploadBatched;
          },
          set: function set(value) {
            this._isUploadBatched = value;
          }
        }, {
          key: "graphQueue",
          get: function get() {
            return this._graphQueue;
          }
        }, {
          key: "blitDesc",
          get: function get() {
            return this._blitDesc;
          }
        }, {
          key: "renderScenes",
          get: function get() {
            return this._renderScenes;
          }
        }, {
          key: "queueHint",
          get: function get() {
            return this._hint;
          },
          set: function set(value) {
            this._hint = value;
          }
        }, {
          key: "devicePass",
          get: function get() {
            return this._devicePass;
          }
        }]);
        return DeviceRenderQueue;
      }();
      RenderPassLayoutInfo = /*#__PURE__*/function () {
        function RenderPassLayoutInfo(layoutId, vertId, input) {
          this._layoutID = 0;
          this._vertID = -1;
          this._resID = -1;
          this._stage = null;
          this._layout = void 0;
          this._inputName = void 0;
          this._descriptorSet = null;
          this._inputName = input[0];
          this._layoutID = layoutId;
          this._vertID = vertId;
          var lg = context.layoutGraph;
          this._stage = lg.j(layoutId);
          this._layout = lg.getLayout(layoutId);
          var layoutData = this._layout.getSet(UpdateFrequency.PER_PASS);
          if (!layoutData) {
            return;
          }
          var layoutDesc = layoutData.descriptorSet;
          var deviceTex = context.deviceTextures.get(this._inputName);
          var gfxTex = deviceTex === null || deviceTex === void 0 ? void 0 : deviceTex.texture;
          var deviceBuf = context.deviceBuffers.get(this._inputName);
          var gfxBuf = deviceBuf === null || deviceBuf === void 0 ? void 0 : deviceBuf.buffer;
          if (!gfxTex && !gfxBuf) {
            throw Error("Could not find texture with resource name " + this._inputName);
          }
          this._resID = context.resourceGraph.vertex(this._inputName);
          var samplerInfo = context.resourceGraph.getSampler(this._resID);

          // bind descriptors
          for (var _iterator3 = _createForOfIteratorHelperLoose(input[1]), _step3; !(_step3 = _iterator3()).done;) {
            var descriptor = _step3.value;
            var descriptorName = descriptor.name;
            var descriptorID = lg.attributeIndex.get(descriptorName);
            if (descriptorID === undefined) {
              continue;
            }
            this.bindDescriptor(layoutDesc, descriptorID, gfxTex, gfxBuf, samplerInfo, input[1][0].accessType);
          }
        }
        var _proto7 = RenderPassLayoutInfo.prototype;
        _proto7.bindDescriptor = function bindDescriptor(layoutDesc, descriptorID, gfxTex, gfxBuf, samplerInfo, accessType) {
          var layoutData = this._layout.getSet(UpdateFrequency.PER_PASS);
          var desc = context.resourceGraph.getDesc(this._resID);
          for (var _iterator4 = _createForOfIteratorHelperLoose(layoutData.descriptorSetLayoutData.descriptorBlocks), _step4; !(_step4 = _iterator4()).done;) {
            var block = _step4.value;
            for (var i = 0; i < block.descriptors.length; ++i) {
              if (descriptorID === block.descriptors[i].descriptorID) {
                var offset = block.offset;
                if (gfxTex) {
                  layoutDesc.bindTexture(offset + i, gfxTex);
                  var renderData = context.renderGraph.getData(this._vertID);
                  var sampler = renderData.samplers.get(descriptorID) || context.device.getSampler(samplerInfo);
                  layoutDesc.bindSampler(offset + i, sampler);
                } else if (desc.flags & ResourceFlags.STORAGE) {
                  var access = accessType !== AccessType.READ ? AccessFlagBit.COMPUTE_SHADER_WRITE : AccessFlagBit.COMPUTE_SHADER_READ_OTHER;
                  layoutDesc.bindBuffer(block.offset + i, gfxBuf, 0, access);
                } else {
                  layoutDesc.bindBuffer(offset + i, gfxBuf);
                }
                if (!this._descriptorSet) {
                  this._descriptorSet = layoutDesc;
                }
                break;
              }
            }
          }
        };
        _createClass(RenderPassLayoutInfo, [{
          key: "descriptorSet",
          get: function get() {
            return this._descriptorSet;
          }
        }, {
          key: "layoutID",
          get: function get() {
            return this._layoutID;
          }
        }, {
          key: "vertID",
          get: function get() {
            return this._vertID;
          }
        }, {
          key: "stage",
          get: function get() {
            return this._stage;
          }
        }, {
          key: "layout",
          get: function get() {
            return this._layout;
          }
        }]);
        return RenderPassLayoutInfo;
      }();
      profilerViewport = new Viewport();
      renderPassArea = new Rect();
      resourceVisitor = new ResourceVisitor();
      textureBlit = new TextureBlit();
      DeviceRenderPass = /*#__PURE__*/function () {
        var _proto8 = DeviceRenderPass.prototype;
        _proto8._traversalResolves = function _traversalResolves(callback) {
          var subpassGraph = this._rasterPass.subpassGraph;
          var subpasses = subpassGraph._subpasses;
          for (var _iterator5 = _createForOfIteratorHelperLoose(subpasses), _step5; !(_step5 = _iterator5()).done;) {
            var subpass = _step5.value;
            var resolvePairs = subpass.resolvePairs;
            for (var _iterator6 = _createForOfIteratorHelperLoose(resolvePairs), _step6; !(_step6 = _iterator6()).done;) {
              var resolve = _step6.value;
              callback(resolve);
            }
          }
        };
        _proto8._getOrCreateDeviceTex = function _getOrCreateDeviceTex(resName) {
          var resTex = context.deviceTextures.get(resName);
          if (!resTex) {
            this.visitResource(resName);
            resTex = context.deviceTextures.get(resName);
          } else {
            var resGraph = context.resourceGraph;
            var resId = resGraph.vertex(resName);
            var resFbo = resGraph.object(resId);
            if (resTex.framebuffer && resFbo instanceof Framebuffer && resTex.framebuffer !== resFbo) {
              resTex.framebuffer = resFbo;
            } else if (resTex.texture) {
              var desc = resGraph.getDesc(resId);
              if (resTex.texture.width !== desc.width || resTex.texture.height !== desc.height) {
                resTex.texture.resize(desc.width, desc.height);
              }
            }
          }
          return resTex;
        };
        _proto8._applyResolve = function _applyResolve(srcName, srcTex) {
          var _this4 = this;
          if (!srcTex) {
            return;
          }
          var resolvedTexes = this._resolveTextures;
          // resolve msaa
          this._traversalResolves(function (resolvePair) {
            var resolvedTex = _this4._getOrCreateDeviceTex(resolvePair.target);
            resolvedTexes.set(resolvePair.source, resolvedTex);
          });
          var currResolved = resolvedTexes.get(srcName);
          if (currResolved) {
            var gpuTex = srcTex.gpuTexture;
            gpuTex.resolveTex = currResolved.getGPUTexture().gpuTexture;
          }
        };
        function DeviceRenderPass(rasterID, rasterPass) {
          this._renderPass = void 0;
          this._framebuffer = void 0;
          this._clearColor = [];
          this._deviceQueues = new Map();
          this._resolveTextures = new Map();
          this._clearDepth = 1;
          this._clearStencil = 0;
          this._passID = void 0;
          this._rasterID = void 0;
          this._rasterPass = void 0;
          this._layoutName = void 0;
          this._viewport = null;
          this._layout = null;
          this._idxOfRenderData = 0;
          this._rasterID = rasterID;
          this._rasterPass = rasterPass;
          var device = context.device;
          this._layoutName = context.renderGraph.getLayout(rasterID);
          this._passID = cclegacy.rendering.getPassID(this._layoutName);
          var depAtt = new DepthStencilAttachment();
          depAtt.format = Format.DEPTH_STENCIL;
          var colors = [];
          var colorTexs = [];
          var depthTex = null;
          var swapchain = null;
          var framebuffer = null;
          for (var _iterator7 = _createForOfIteratorHelperLoose(rasterPass.rasterViews), _step7; !(_step7 = _iterator7()).done;) {
            var _step7$value = _step7.value,
              resName = _step7$value[0],
              rasterV = _step7$value[1];
            var resTex = this._getOrCreateDeviceTex(resName);
            if (!swapchain) swapchain = resTex.swapchain;
            if (!framebuffer) framebuffer = resTex.framebuffer;
            var isLoadAttachment = rasterV.loadOp === LoadOp.LOAD;
            if (rasterV.attachmentType === AttachmentType.RENDER_TARGET) {
              if (!resTex.swapchain && !resTex.framebuffer) colorTexs.push(resTex.texture);
              var colAtt = new ColorAttachment();
              colAtt.format = resTex.description.format;
              colAtt.sampleCount = resTex.description.sampleCount;
              colAtt.loadOp = rasterV.loadOp;
              colAtt.storeOp = rasterV.storeOp;
              colAtt.barrier = device.getGeneralBarrier(new GeneralBarrierInfo(isLoadAttachment ? AccessFlagBit.COLOR_ATTACHMENT_WRITE : AccessFlagBit.NONE, rasterV.storeOp === StoreOp.STORE ? AccessFlagBit.COLOR_ATTACHMENT_WRITE : AccessFlagBit.NONE));
              var currCol = new Color();
              currCol.copy(rasterV.clearColor);
              this._clearColor.push(currCol);
              colors.push(colAtt);
            } else if (rasterV.attachmentType === AttachmentType.DEPTH_STENCIL) {
              depAtt.depthStoreOp = rasterV.storeOp;
              depAtt.stencilStoreOp = rasterV.storeOp;
              depAtt.depthLoadOp = rasterV.loadOp;
              depAtt.sampleCount = resTex.description.sampleCount;
              depAtt.stencilLoadOp = rasterV.loadOp;
              depAtt.barrier = device.getGeneralBarrier(new GeneralBarrierInfo(isLoadAttachment ? AccessFlagBit.DEPTH_STENCIL_ATTACHMENT_WRITE : AccessFlagBit.NONE, rasterV.storeOp === StoreOp.STORE ? AccessFlagBit.DEPTH_STENCIL_ATTACHMENT_WRITE : AccessFlagBit.NONE));
              if (!resTex.swapchain && !resTex.framebuffer) {
                depthTex = resTex.texture;
              } else if (resTex.swapchain) {
                depthTex = resTex.swapchain.depthStencilTexture;
              }
              this._clearDepth = rasterV.clearColor.x;
              this._clearStencil = rasterV.clearColor.y;
            }
            this._applyResolve(resName, resTex.texture);
          }
          if (colors.length === 0) {
            var colorAttachment = new ColorAttachment();
            colors.push(colorAttachment);
          }
          if (colorTexs.length === 0 && !swapchain && !framebuffer) {
            var currTex = device.createTexture(new TextureInfo());
            colorTexs.push(currTex);
          }
          var renderPassInfo = new RenderPassInfo();
          renderPassInfo.colorAttachments = colors;
          var depth = swapchain ? swapchain.depthStencilTexture : depthTex;
          if (depth) {
            renderPassInfo.depthStencilAttachment = depAtt;
          }
          this._renderPass = device.createRenderPass(renderPassInfo);
          this._createFramebuffer(framebuffer, swapchain ? [swapchain.colorTexture] : colorTexs, swapchain ? swapchain.depthStencilTexture : depthTex);
        }
        _proto8.addIdxOfRD = function addIdxOfRD() {
          this._idxOfRenderData++;
        };
        _proto8.visitResource = function visitResource(resName) {
          var resourceGraph = context.resourceGraph;
          var vertId = resourceGraph.vertex(resName);
          resourceVisitor.resName = resName;
          resourceGraph.visitVertex(resourceVisitor, vertId);
        };
        _proto8.addQueue = function addQueue(queue) {
          this._deviceQueues.set(queue.queueId, queue);
        };
        _proto8.preRecord = function preRecord() {
          context.passDescriptorSet = getDescriptorSetDataFromLayout(this.layoutName).descriptorSet;
        };
        _proto8._applyRenderLayout = function _applyRenderLayout(input) {
          var stageName = context.renderGraph.getLayout(this._rasterID);
          if (stageName) {
            var layoutGraph = context.layoutGraph;
            var stageId = layoutGraph.locateChild(layoutGraph.N, stageName);
            if (stageId !== 0xFFFFFFFF) {
              this._layout = new RenderPassLayoutInfo(stageId, this._rasterID, input);
            }
          }
        };
        _proto8.getGlobalDescData = function getGlobalDescData() {
          var stageId = context.layoutGraph.locateChild(context.layoutGraph.N, 'default');
          var layout = context.layoutGraph.getLayout(stageId);
          var layoutData = layout.getSet(UpdateFrequency.PER_PASS);
          return layoutData;
        };
        _proto8._applyViewport = function _applyViewport(frameTex) {
          this._viewport = null;
          var viewport = this._rasterPass.viewport;
          if (viewport.left !== 0 || viewport.top !== 0 || viewport.width !== 0 || viewport.height !== 0) {
            this._viewport = viewport;
          }
        };
        _proto8.bindGlobalDesc = function bindGlobalDesc() {
          var cmdBuff = context.commandBuffer;
          if (context.passDescriptorSet) {
            cmdBuff.bindDescriptorSet(SetIndex.GLOBAL, context.passDescriptorSet);
          }
        };
        _proto8.beginPass = function beginPass() {
          if (!this.passMergeInfo.needBeginRP) {
            this.bindGlobalDesc();
            return;
          }
          var cmdBuff = context.commandBuffer;
          var tex = this.framebuffer.colorTextures[0];
          this._applyViewport(tex);
          if (this._viewport) {
            renderPassArea.x = this._viewport.left;
            renderPassArea.y = this._viewport.top;
            renderPassArea.width = this._viewport.width;
            renderPassArea.height = this._viewport.height;
          } else {
            renderPassArea.y = renderPassArea.x = 0;
            renderPassArea.width = tex.width;
            renderPassArea.height = tex.height;
          }
          cmdBuff.beginRenderPass(this.renderPass, this.framebuffer, renderPassArea, this.clearColor, this.clearDepth, this.clearStencil);
          this.bindGlobalDesc();
        };
        _proto8.endPass = function endPass() {
          if (!this.passMergeInfo.needEndRP) return;
          var cmdBuff = context.commandBuffer;
          cmdBuff.endRenderPass();
        }
        // record common buffer
        ;
        _proto8.record = function record() {
          this.beginPass();
          for (var _iterator8 = _createForOfIteratorHelperLoose(this._deviceQueues.values()), _step8; !(_step8 = _iterator8()).done;) {
            var queue = _step8.value;
            queue.record();
          }
          this.endPass();
        };
        _proto8.postRecord = function postRecord() {};
        _proto8._processRenderLayout = function _processRenderLayout(pass) {
          for (var _iterator9 = _createForOfIteratorHelperLoose(pass.computeViews), _step9; !(_step9 = _iterator9()).done;) {
            var cv = _step9.value;
            this._applyRenderLayout(cv);
          }
          // update the layout descriptorSet
          if (this.renderLayout && this.renderLayout.descriptorSet) {
            this.renderLayout.descriptorSet.update();
          }
        };
        _proto8.processRenderLayout = function processRenderLayout() {
          this._processRenderLayout(this._rasterPass);
        };
        _proto8._createFramebuffer = function _createFramebuffer(fbo, cols, depthTex) {
          if (!fbo && !cols.length) return;
          if (this._framebuffer && fbo !== this._framebuffer) this._framebuffer.destroy();
          this._framebuffer = fbo || context.device.createFramebuffer(new FramebufferInfo(this._renderPass, cols, depthTex));
        };
        _proto8.resetResource = function resetResource(id, pass) {
          var _currFramebuffer$dept, _currFramebuffer$widt, _currFramebuffer$heig, _currFramebuffer$need;
          this._rasterID = id;
          this._rasterPass = pass;
          this._layoutName = context.renderGraph.getLayout(id);
          this._passID = cclegacy.rendering.getPassID(this._layoutName);
          this._deviceQueues.clear();
          this._idxOfRenderData = 0;
          var framebuffer = null;
          var colTextures = [];
          var currFramebuffer = this._framebuffer;
          var currFBDepthTex = (_currFramebuffer$dept = currFramebuffer === null || currFramebuffer === void 0 ? void 0 : currFramebuffer.depthStencilTexture) !== null && _currFramebuffer$dept !== void 0 ? _currFramebuffer$dept : null;
          var depTexture = currFramebuffer ? currFBDepthTex : null;
          var currentWidth = (_currFramebuffer$widt = currFramebuffer === null || currFramebuffer === void 0 ? void 0 : currFramebuffer.width) !== null && _currFramebuffer$widt !== void 0 ? _currFramebuffer$widt : 0;
          var currentHeight = (_currFramebuffer$heig = currFramebuffer === null || currFramebuffer === void 0 ? void 0 : currFramebuffer.height) !== null && _currFramebuffer$heig !== void 0 ? _currFramebuffer$heig : 0;
          var width = 0,
            height = 0;
          for (var _iterator10 = _createForOfIteratorHelperLoose(pass.rasterViews), _step10; !(_step10 = _iterator10()).done;) {
            var _step10$value = _step10.value,
              resName = _step10$value[0],
              rasterV = _step10$value[1];
            if (rasterV.attachmentType !== AttachmentType.SHADING_RATE) {
              var resDesc = context.resourceGraph.getDesc(context.resourceGraph.vertex(resName));
              width = resDesc.width;
              height = resDesc.height;
              break;
            }
          }
          // The texture inside the fbo was destroyed？
          var isInsideTexDestroy = (currFramebuffer === null || currFramebuffer === void 0 ? void 0 : currFramebuffer.colorTextures.some(function (colTex) {
            return !colTex || colTex.getTextureHandle() === 0;
          })) || currFBDepthTex && currFBDepthTex.getTextureHandle() === 0;
          var needRebuild = width !== currentWidth || height !== currentHeight || ((_currFramebuffer$need = currFramebuffer === null || currFramebuffer === void 0 ? void 0 : currFramebuffer.needRebuild) !== null && _currFramebuffer$need !== void 0 ? _currFramebuffer$need : false) || isInsideTexDestroy;
          for (var _iterator11 = _createForOfIteratorHelperLoose(pass.rasterViews), _step11; !(_step11 = _iterator11()).done;) {
            var _step11$value = _step11.value,
              _resName = _step11$value[0],
              _rasterV = _step11$value[1];
            var deviceTex = context.deviceTextures.get(_resName);
            if (!deviceTex) {
              this.visitResource(_resName);
              deviceTex = context.deviceTextures.get(_resName);
            }
            var resGraph = context.resourceGraph;
            var resId = resGraph.vertex(_resName);
            var resFbo = resGraph.object(resId);
            var _resDesc = resGraph.getDesc(resId);
            if (deviceTex.framebuffer && resFbo instanceof Framebuffer && (deviceTex.framebuffer !== resFbo || resFbo !== this._framebuffer)) {
              framebuffer = this._framebuffer = deviceTex.framebuffer = resFbo;
            } else if (deviceTex.texture && needRebuild) {
              var gfxTex = deviceTex.texture;
              gfxTex.resize(_resDesc.width, _resDesc.height);
              if (_rasterV.attachmentType === AttachmentType.RENDER_TARGET) {
                colTextures.push(gfxTex);
              } else if (_rasterV.attachmentType === AttachmentType.DEPTH_STENCIL) {
                depTexture = gfxTex;
              }
            }
            this._applyResolve(_resName, deviceTex.texture);
          }
          this._createFramebuffer(framebuffer, colTextures, depTexture);
        };
        _createClass(DeviceRenderPass, [{
          key: "passMergeInfo",
          get: function get() {
            return rpMergeInfos.get(this._rasterPass);
          }
        }, {
          key: "indexOfRD",
          get: function get() {
            return this._idxOfRenderData;
          }
        }, {
          key: "rasterID",
          get: function get() {
            return this._rasterID;
          }
        }, {
          key: "layoutName",
          get: function get() {
            return this._layoutName;
          }
        }, {
          key: "passID",
          get: function get() {
            return this._passID;
          }
        }, {
          key: "renderLayout",
          get: function get() {
            return this._layout;
          }
        }, {
          key: "renderPass",
          get: function get() {
            return this._renderPass;
          }
        }, {
          key: "framebuffer",
          get: function get() {
            return this._framebuffer;
          }
        }, {
          key: "clearColor",
          get: function get() {
            return this._clearColor;
          }
        }, {
          key: "clearDepth",
          get: function get() {
            return this._clearDepth;
          }
        }, {
          key: "clearStencil",
          get: function get() {
            return this._clearStencil;
          }
        }, {
          key: "deviceQueues",
          get: function get() {
            return this._deviceQueues;
          }
        }, {
          key: "viewport",
          get: function get() {
            return this._viewport;
          }
        }]);
        return DeviceRenderPass;
      }();
      ComputePassInfo = /*#__PURE__*/function () {
        function ComputePassInfo() {
          this._id = void 0;
          this._pass = void 0;
        }
        var _proto9 = ComputePassInfo.prototype;
        _proto9.applyInfo = function applyInfo(id, pass) {
          this._id = id;
          this._pass = pass;
        };
        _createClass(ComputePassInfo, [{
          key: "id",
          get: function get() {
            return this._id;
          }
        }, {
          key: "pass",
          get: function get() {
            return this._pass;
          }
        }]);
        return ComputePassInfo;
      }();
      DeviceComputePass = /*#__PURE__*/function () {
        function DeviceComputePass(passInfo) {
          this._deviceQueues = [];
          this._passID = void 0;
          this._layoutName = void 0;
          this._viewport = null;
          this._computeInfo = void 0;
          this._layout = null;
          this._computeInfo = passInfo;
          this._layoutName = context.renderGraph.getLayout(passInfo.id);
          this._passID = cclegacy.rendering.getPassID(this._layoutName);
          for (var _iterator12 = _createForOfIteratorHelperLoose(passInfo.pass.computeViews), _step12; !(_step12 = _iterator12()).done;) {
            var cv = _step12.value;
            var resTex = context.deviceTextures.get(cv[0]);
            if (!resTex) {
              this.visitResource(cv[0]);
              resTex = context.deviceTextures.get(cv[0]);
            }
            this._applyRenderLayout(cv);
          }
          // update the layout descriptorSet
          if (this.renderLayout && this.renderLayout.descriptorSet) {
            this.renderLayout.descriptorSet.update();
          }
        }
        var _proto10 = DeviceComputePass.prototype;
        _proto10.preRecord = function preRecord() {
          context.passDescriptorSet = getDescriptorSetDataFromLayout(this.layoutName).descriptorSet;
        };
        _proto10.postRecord = function postRecord() {
          // nothing to do
        };
        _proto10.visitResource = function visitResource(resName) {
          var resourceGraph = context.resourceGraph;
          var vertId = resourceGraph.vertex(resName);
          resourceVisitor.resName = resName;
          resourceGraph.visitVertex(resourceVisitor, vertId);
        };
        _proto10.addQueue = function addQueue(queue) {
          this._deviceQueues.push(queue);
        };
        _proto10._applyRenderLayout = function _applyRenderLayout(input) {
          var stageName = context.renderGraph.getLayout(this._computeInfo.id);
          if (stageName) {
            var layoutGraph = context.layoutGraph;
            var stageId = layoutGraph.locateChild(layoutGraph.N, stageName);
            if (stageId !== 0xFFFFFFFF) {
              this._layout = new RenderPassLayoutInfo(stageId, this._computeInfo.id, input);
            }
          }
        };
        _proto10.getGlobalDescData = function getGlobalDescData() {
          var stageId = context.layoutGraph.locateChild(context.layoutGraph.N, 'default');
          var layout = context.layoutGraph.getLayout(stageId);
          var layoutData = layout.getSet(UpdateFrequency.PER_PASS);
          return layoutData;
        }

        // record common buffer
        ;
        _proto10.record = function record() {
          var cmdBuff = context.commandBuffer;
          if (context.passDescriptorSet) {
            cmdBuff.bindDescriptorSet(SetIndex.GLOBAL, context.passDescriptorSet);
          }
          for (var _iterator13 = _createForOfIteratorHelperLoose(this._deviceQueues), _step13; !(_step13 = _iterator13()).done;) {
            var queue = _step13.value;
            queue.record();
          }
          var renderData = context.renderGraph.getData(this._computeInfo.id);
          updateGlobalDescBinding(renderData, -1, 0, context.renderGraph.getLayout(this._computeInfo.id));
        };
        _proto10.resetResource = function resetResource(id, pass) {
          this._computeInfo.applyInfo(id, pass);
          this._layoutName = context.renderGraph.getLayout(id);
          this._passID = cclegacy.rendering.getPassID(this._layoutName);
          this._deviceQueues.length = 0;
          for (var _iterator14 = _createForOfIteratorHelperLoose(this._computeInfo.pass.computeViews), _step14; !(_step14 = _iterator14()).done;) {
            var cv = _step14.value;
            this._applyRenderLayout(cv);
          }
          // update the layout descriptorSet
          if (this.renderLayout && this.renderLayout.descriptorSet) {
            this.renderLayout.descriptorSet.update();
          }
        };
        _createClass(DeviceComputePass, [{
          key: "layoutName",
          get: function get() {
            return this._layoutName;
          }
        }, {
          key: "passID",
          get: function get() {
            return this._passID;
          }
        }, {
          key: "renderLayout",
          get: function get() {
            return this._layout;
          }
        }, {
          key: "deviceQueues",
          get: function get() {
            return this._deviceQueues;
          }
        }, {
          key: "computePassInfo",
          get: function get() {
            return this._computeInfo;
          }
        }]);
        return DeviceComputePass;
      }();
      sceneViewport = new Viewport();
      DeviceRenderScene = /*#__PURE__*/function () {
        function DeviceRenderScene() {
          this._currentQueue = void 0;
          this._renderPass = void 0;
          this._scene = null;
          this._camera = null;
          this._sceneData = void 0;
          this._blit = void 0;
          this._sceneID = -1;
        }
        var _proto11 = DeviceRenderScene.prototype;
        _proto11.preRecord = function preRecord() {
          if (this._blit && this._blit.blitType === BlitType.FULLSCREEN_QUAD) {
            this._currentQueue.createBlitDesc(this._blit);
            this._currentQueue.blitDesc.update();
          }
        };
        _proto11.postRecord = function postRecord() {
          // nothing to do
        };
        _proto11.init = function init(queue, sceneID, scene, blit) {
          this._currentQueue = queue;
          this._sceneData = scene;
          this._blit = blit;
          this._sceneID = sceneID;
          this._renderPass = queue.devicePass.renderPass;
          var camera = scene && scene.camera ? scene.camera : blit && blit.camera ? blit.camera : null;
          if (camera) {
            this._scene = camera.scene;
            this._camera = camera;
          }
        };
        _proto11._record3D = function _record3D() {
          var blit = this._blit;
          var device = context.device;
          var cmdBuff = context.commandBuffer;
          for (var _iterator15 = _createForOfIteratorHelperLoose(blit.models), _step15; !(_step15 = _iterator15()).done;) {
            var model = _step15.value;
            for (var _iterator16 = _createForOfIteratorHelperLoose(model.subModels), _step16; !(_step16 = _iterator16()).done;) {
              var subModel = _step16.value;
              var inputAssembler = subModel.inputAssembler;
              var passCount = subModel.passes.length;
              for (var passId = 0; passId < passCount; ++passId) {
                var pass = subModel.passes[passId];
                var shader = subModel.shaders[passId];
                var pso = PipelineStateManager.getOrCreatePipelineState(device, pass, shader, this._renderPass, inputAssembler);
                cmdBuff.bindPipelineState(pso);
                cmdBuff.bindDescriptorSet(SetIndex.MATERIAL, pass.descriptorSet);
                cmdBuff.bindDescriptorSet(SetIndex.LOCAL, subModel.descriptorSet);
                cmdBuff.bindInputAssembler(inputAssembler);
                cmdBuff.draw(inputAssembler);
              }
            }
          }
        };
        _proto11._recordUI = function _recordUI() {
          var batches = this.camera.scene.batches;
          for (var i = 0; i < batches.length; i++) {
            var batch = batches[i];
            var visible = false;
            if (this.camera.visibility & batch.visFlags) {
              visible = true;
            }
            if (!visible) continue;
            // shaders.length always equals actual used passes.length
            var count = batch.shaders.length;
            for (var j = 0; j < count; j++) {
              var pass = batch.passes[j];
              if (pass.phaseID !== this._currentQueue.phaseID) continue;
              var shader = batch.shaders[j];
              var ia = batch.inputAssembler;
              var ds = batch.descriptorSet;
              recordCommand(context.commandBuffer, this._renderPass, pass, ds, shader, ia);
            }
          }
        };
        _proto11._showProfiler = function _showProfiler() {
          var rect = renderPassArea;
          var profiler = context.pipeline.profiler;
          if (!profiler || !profiler.enabled || !context.passShowStatistics) {
            return;
          }
          var profilerDesc = context.profilerDescriptorSet;
          var renderPass = this._renderPass;
          var cmdBuff = context.commandBuffer;
          var submodel = profiler.subModels[0];
          var pass = submodel.passes[0];
          var ia = submodel.inputAssembler;
          profilerViewport.width = rect.width;
          profilerViewport.height = rect.height;
          cmdBuff.setViewport(profilerViewport);
          cmdBuff.setScissor(rect);
          cmdBuff.bindDescriptorSet(SetIndex.GLOBAL, profilerDesc);
          recordCommand(cmdBuff, renderPass, pass, submodel.descriptorSet, submodel.shaders[0], ia);
        };
        _proto11._recordBlit = function _recordBlit() {
          if (!this.blit) {
            return;
          }
          var blit = this.blit;
          var currMat = blit.material;
          var pass = currMat.passes[blit.passID];
          pass.update();
          var shader = pass.getShaderVariant();
          var blitDesc = this._currentQueue.blitDesc;
          var screenIa = blitDesc.screenQuad.quadIA;
          recordCommand(context.commandBuffer, this._renderPass, pass, blitDesc.stageDesc, shader, screenIa);
        };
        _proto11._updateGlobal = function _updateGlobal(data, sceneId) {
          var devicePass = this._currentQueue.devicePass;
          devicePass.addIdxOfRD();
          updateGlobalDescBinding(data, sceneId, devicePass.indexOfRD, context.renderGraph.getLayout(devicePass.rasterID));
        };
        _proto11._updateRenderData = function _updateRenderData() {
          var _context$passDescript;
          if (this._currentQueue.isUpdateUBO) return;
          var devicePass = this._currentQueue.devicePass;
          var rasterId = devicePass.rasterID;
          var passRenderData = context.renderGraph.getData(rasterId);
          var sceneId = this.sceneID;
          // global
          this._updateGlobal(context.renderGraph.globalRenderData, sceneId);
          // pass
          this._updateGlobal(passRenderData, sceneId);
          // queue
          var queueId = this._currentQueue.queueId;
          var queueRenderData = context.renderGraph.getData(queueId);
          this._updateGlobal(queueRenderData, sceneId);
          // scene
          var sceneRenderData = context.renderGraph.getData(sceneId);
          if (sceneRenderData) this._updateGlobal(sceneRenderData, sceneId);
          devicePass.processRenderLayout();
          (_context$passDescript = context.passDescriptorSet) === null || _context$passDescript === void 0 ? void 0 : _context$passDescript.update();
          this._currentQueue.isUpdateUBO = true;
        };
        _proto11._applyViewport = function _applyViewport() {
          var queueViewport = this._currentQueue.viewport;
          if (queueViewport) {
            context.commandBuffer.setViewport(queueViewport);
            context.commandBuffer.setScissor(this._currentQueue.scissor);
          } else if (!this._currentQueue.devicePass.viewport) {
            var texture = this._currentQueue.devicePass.framebuffer.colorTextures[0];
            var lightInfo = this.sceneData ? this.sceneData.light : null;
            var area = isShadowMap(this.sceneData) && this.sceneData && lightInfo.light ? getRenderArea(this.camera, texture.width, texture.height, lightInfo.light, lightInfo.level) : getRenderArea(this.camera, texture.width, texture.height);
            sceneViewport.left = area.x;
            sceneViewport.top = area.y;
            sceneViewport.width = area.width;
            sceneViewport.height = area.height;
            context.commandBuffer.setViewport(sceneViewport);
            context.commandBuffer.setScissor(area);
          }
        };
        _proto11.record = function record() {
          var devicePass = this._currentQueue.devicePass;
          var sceneCulling = context.culling;
          this._updateRenderData();
          this._applyViewport();

          // Currently processing blit and camera first
          if (this.blit) {
            switch (this.blit.blitType) {
              case BlitType.FULLSCREEN_QUAD:
                this._recordBlit();
                break;
              case BlitType.DRAW_2D:
                this._recordUI();
                break;
              case BlitType.DRAW_PROFILE:
                this._showProfiler();
                break;
              case BlitType.DRAW_3D:
                this._record3D();
                break;
              default:
                break;
            }
            return;
          }
          var rqQuery = sceneCulling.renderQueueQueryIndex.get(this.sceneID);
          var rq = sceneCulling.renderQueues[rqQuery.renderQueueTarget];
          var graphSceneData = this.sceneData;
          var isProbe = bool(graphSceneData.flags & SceneFlags.REFLECTION_PROBE);
          if (isProbe) rq.probeQueue.applyMacro();
          rq.recordCommands(context.commandBuffer, this._renderPass, graphSceneData.flags);
          if (isProbe) rq.probeQueue.removeMacro();
          if (graphSceneData.flags & SceneFlags.GEOMETRY) {
            var _geometryRenderer;
            (_geometryRenderer = this.camera.geometryRenderer) === null || _geometryRenderer === void 0 ? void 0 : _geometryRenderer.render(devicePass.renderPass, context.commandBuffer, context.pipeline.pipelineSceneData);
          }
        };
        _createClass(DeviceRenderScene, [{
          key: "blit",
          get: function get() {
            return this._blit;
          }
        }, {
          key: "sceneData",
          get: function get() {
            return this._sceneData;
          }
        }, {
          key: "sceneID",
          get: function get() {
            return this._sceneID;
          }
        }, {
          key: "camera",
          get: function get() {
            return this._camera;
          }
        }]);
        return DeviceRenderScene;
      }();
      ExecutorPools = /*#__PURE__*/function () {
        function ExecutorPools() {
          this.deviceQueuePool = void 0;
          this.computeQueuePool = void 0;
          this.passPool = void 0;
          this.deviceScenePool = void 0;
          this.deviceQueuePool = new RecyclePool(function () {
            return new DeviceRenderQueue();
          }, 16);
          this.deviceScenePool = new RecyclePool(function () {
            return new DeviceRenderScene();
          }, 16);
          this.computeQueuePool = new RecyclePool(function () {
            return new DeviceComputeQueue();
          }, 16);
          this.passPool = new RecyclePool(function () {
            return {
              priority: 0,
              hash: 0,
              depth: 0,
              shaderId: 0,
              subModel: null,
              passIdx: 0
            };
          }, 64);
        }
        var _proto12 = ExecutorPools.prototype;
        _proto12.addDeviceQueue = function addDeviceQueue() {
          return this.deviceQueuePool.add();
        };
        _proto12.addComputeQueue = function addComputeQueue() {
          return this.computeQueuePool.add();
        };
        _proto12.addDeviceScene = function addDeviceScene() {
          return this.deviceScenePool.add();
        };
        _proto12.reset = function reset() {
          this.deviceQueuePool.reset();
          this.computeQueuePool.reset();
          this.deviceScenePool.reset();
        };
        return ExecutorPools;
      }();
      vbData = new Float32Array(4 * 4);
      quadRect = new Rect(); // The attribute length of the volume light
      volLightAttrCount = 5;
      BlitInfo = /*#__PURE__*/function () {
        function BlitInfo(context) {
          this._pipelineIAData = void 0;
          this._context = void 0;
          this._width = void 0;
          this._height = void 0;
          this._lightVolumeBuffer = void 0;
          this._lightBufferData = void 0;
          this._deferredLitsBufView = void 0;
          this._localUBO = void 0;
          this._stageDescs = new Map();
          this._context = context;
          this._width = context.width;
          this._height = context.height;
          this._pipelineIAData = this._createQuadInputAssembler();
          var vb = this._genQuadVertexData(SurfaceTransform.IDENTITY, new Rect(0, 0, context.width, context.height));
          this._pipelineIAData.quadVB.update(vb);
          this._createLightVolumes();
          var size = UBOLocalEnum.SIZE;
          this._localUBO = context.device.createBuffer(new BufferInfo(BufferUsageBit.UNIFORM | BufferUsageBit.TRANSFER_DST, MemoryUsageBit.DEVICE, size, size));
        }
        var _proto13 = BlitInfo.prototype;
        _proto13.resize = function resize(width, height) {
          if (width !== this._width || height !== this._height) {
            quadRect.y = quadRect.x = 0;
            quadRect.width = width;
            quadRect.height = height;
            var vb = this._genQuadVertexData(SurfaceTransform.IDENTITY, quadRect);
            this._pipelineIAData.quadVB.update(vb);
          }
        };
        _proto13._createLightVolumes = function _createLightVolumes() {
          var device = this._context.root.device;
          var totalSize = Float32Array.BYTES_PER_ELEMENT * volLightAttrCount * 4 * UBODeferredLight.LIGHTS_PER_PASS;
          totalSize = Math.ceil(totalSize / device.capabilities.uboOffsetAlignment) * device.capabilities.uboOffsetAlignment;
          this._lightVolumeBuffer = device.createBuffer(new BufferInfo(BufferUsageBit.UNIFORM | BufferUsageBit.TRANSFER_DST, MemoryUsageBit.HOST | MemoryUsageBit.DEVICE, totalSize, device.capabilities.uboOffsetAlignment));
          this._deferredLitsBufView = device.createBuffer(new BufferViewInfo(this._lightVolumeBuffer, 0, totalSize));
          this._lightBufferData = new Float32Array(totalSize / Float32Array.BYTES_PER_ELEMENT);
        };
        _proto13._genQuadVertexData = function _genQuadVertexData(surfaceTransform, renderArea) {
          var minX = renderArea.x / this._context.width;
          var maxX = (renderArea.x + renderArea.width) / this._context.width;
          var minY = renderArea.y / this._context.height;
          var maxY = (renderArea.y + renderArea.height) / this._context.height;

          // Flip the minimum maximum Y value according to the sign of the Y-axis of the screen space
          if (this._context.root.device.capabilities.screenSpaceSignY > 0) {
            var _ref3 = [maxY, minY];
            minY = _ref3[0];
            maxY = _ref3[1];
          }
          var vbData = new Float32Array(16);
          var fillVertices = function fillVertices(x1, y1, u1, v1, x2, y2, u2, v2, x3, y3, u3, v3, x4, y4, u4, v4) {
            vbData.set([x1, y1, u1, v1, x2, y2, u2, v2, x3, y3, u3, v3, x4, y4, u4, v4]);
          };
          switch (surfaceTransform) {
            case SurfaceTransform.IDENTITY:
              fillVertices(-1, -1, minX, maxY, 1, -1, maxX, maxY, -1, 1, minX, minY, 1, 1, maxX, minY);
              break;
            case SurfaceTransform.ROTATE_90:
              fillVertices(-1, -1, maxX, maxY, 1, -1, maxX, minY, -1, 1, minX, maxY, 1, 1, minX, minY);
              break;
            case SurfaceTransform.ROTATE_180:
              fillVertices(-1, -1, minX, minY, 1, -1, maxX, minY, -1, 1, minX, maxY, 1, 1, maxX, maxY);
              break;
            case SurfaceTransform.ROTATE_270:
              fillVertices(-1, -1, minX, minY, 1, -1, minX, maxY, -1, 1, maxX, minY, 1, 1, maxX, maxY);
              break;
            default:
          }
          return vbData;
        };
        _proto13._createQuadInputAssembler = function _createQuadInputAssembler() {
          // create vertex buffer
          var inputAssemblerData = new PipelineInputAssemblerData();
          var vbStride = Float32Array.BYTES_PER_ELEMENT * 4;
          var vbSize = vbStride * 4;
          var device = cclegacy.director.root.device;
          var quadVB = device.createBuffer(new BufferInfo(BufferUsageBit.VERTEX | BufferUsageBit.TRANSFER_DST, MemoryUsageBit.DEVICE | MemoryUsageBit.HOST, vbSize, vbStride));
          if (!quadVB) {
            return inputAssemblerData;
          }

          // create index buffer
          var ibStride = Uint16Array.BYTES_PER_ELEMENT;
          var ibSize = ibStride * 6;
          var quadIB = device.createBuffer(new BufferInfo(BufferUsageBit.INDEX | BufferUsageBit.TRANSFER_DST, MemoryUsageBit.DEVICE, ibSize, ibStride));
          if (!quadIB) {
            return inputAssemblerData;
          }
          var indices = new Uint16Array(6);
          indices[0] = 0;
          indices[1] = 1;
          indices[2] = 2;
          indices[3] = 1;
          indices[4] = 3;
          indices[5] = 2;
          quadIB.update(indices.buffer);

          // create input assembler

          var attributes = new Array(2);
          attributes[0] = new Attribute('a_position', Format.RG32F);
          attributes[1] = new Attribute('a_texCoord', Format.RG32F);
          var quadIA = device.createInputAssembler(new InputAssemblerInfo(attributes, [quadVB], quadIB));
          inputAssemblerData.quadIB = quadIB;
          inputAssemblerData.quadVB = quadVB;
          inputAssemblerData.quadIA = quadIA;
          return inputAssemblerData;
        };
        _createClass(BlitInfo, [{
          key: "pipelineIAData",
          get: function get() {
            return this._pipelineIAData;
          }
        }, {
          key: "deferredLitsBufView",
          get: function get() {
            return this._deferredLitsBufView;
          }
        }, {
          key: "lightVolumeBuffer",
          get: function get() {
            return this._lightVolumeBuffer;
          }
        }, {
          key: "lightBufferData",
          get: function get() {
            return this._lightBufferData;
          }
        }, {
          key: "stageDescs",
          get: function get() {
            return this._stageDescs;
          }
        }, {
          key: "emptyLocalUBO",
          get: function get() {
            return this._localUBO;
          }
        }]);
        return BlitInfo;
      }();
      ExecutorContext = /*#__PURE__*/function () {
        function ExecutorContext(pipeline, device, resourceGraph, renderGraph, layoutGraph, width, height, descriptorSet) {
          if (descriptorSet === void 0) {
            descriptorSet = null;
          }
          this.device = void 0;
          this.pipeline = void 0;
          this.commandBuffer = void 0;
          this.pipelineSceneData = void 0;
          this.resourceGraph = void 0;
          this.devicePasses = new Map();
          this.deviceTextures = new Map();
          this.deviceBuffers = new Map();
          this.layoutGraph = void 0;
          this.root = void 0;
          this.pools = void 0;
          this.culling = void 0;
          this._blit = null;
          this.lightResource = new LightResource();
          this.renderGraph = void 0;
          this.width = void 0;
          this.height = void 0;
          this.cullCamera = void 0;
          this.passDescriptorSet = void 0;
          this.profilerDescriptorSet = void 0;
          this.passShowStatistics = false;
          this.pipeline = pipeline;
          this.device = device;
          this.commandBuffer = device.commandBuffer;
          this.pipelineSceneData = pipeline.pipelineSceneData;
          this.resourceGraph = resourceGraph;
          this.renderGraph = renderGraph;
          this.root = legacyCC.director.root;
          this.layoutGraph = layoutGraph;
          this.width = width;
          this.height = height;
          this.pools = new ExecutorPools();
          this.culling = new SceneCulling();
          this.passDescriptorSet = descriptorSet;
          this.profilerDescriptorSet = getDescriptorSetDataFromLayout('default').descriptorSet;
        }
        var _proto14 = ExecutorContext.prototype;
        _proto14.reset = function reset() {
          this.culling.clear();
          this.pools.reset();
          this.cullCamera = null;
          this.lightResource.clear();
          this.passShowStatistics = false;
        };
        _proto14.resize = function resize(width, height) {
          this.width = width;
          this.height = height;
          if (this._blit) this._blit.resize(width, height);
        };
        _createClass(ExecutorContext, [{
          key: "blit",
          get: function get() {
            if (!this._blit) this._blit = new BlitInfo(this);
            return this._blit;
          }
        }]);
        return ExecutorContext;
      }();
      _export("Executor", Executor = /*#__PURE__*/function () {
        function Executor(pipeline, device, resourceGraph, layoutGraph, width, height) {
          this._context = void 0;
          this._visitor = void 0;
          context = this._context = new ExecutorContext(pipeline, device, resourceGraph, new RenderGraph(), layoutGraph, width, height);
        }
        var _proto15 = Executor.prototype;
        _proto15.resize = function resize(width, height) {
          context.resize(width, height);
        };
        _proto15._removeDeviceResource = function _removeDeviceResource() {
          var pipeline = context.pipeline;
          var resourceUses = pipeline.resourceUses;
          var deletes = [];
          var deviceTexs = context.deviceTextures;
          for (var _iterator17 = _createForOfIteratorHelperLoose(deviceTexs), _step17; !(_step17 = _iterator17()).done;) {
            var _step17$value = _step17.value,
              _name2 = _step17$value[0],
              dTex = _step17$value[1];
            var resId = context.resourceGraph.vertex(_name2);
            var trait = context.resourceGraph.getTraits(resId);
            if (!resourceUses.includes(_name2)) {
              switch (trait.residency) {
                case ResourceResidency.MANAGED:
                  deletes.push(_name2);
                  break;
                default:
              }
            }
          }
          for (var _i = 0, _deletes = deletes; _i < _deletes.length; _i++) {
            var name = _deletes[_i];
            deviceTexs.get(name).release();
            deviceTexs["delete"](name);
          }
          var deletesBuff = [];
          var deviceBuffs = context.deviceBuffers;
          for (var _iterator18 = _createForOfIteratorHelperLoose(deviceBuffs), _step18; !(_step18 = _iterator18()).done;) {
            var _step18$value = _step18.value,
              _name3 = _step18$value[0],
              dBuff = _step18$value[1];
            var _resId = context.resourceGraph.vertex(_name3);
            var _trait = context.resourceGraph.getTraits(_resId);
            if (!resourceUses.includes(_name3)) {
              switch (_trait.residency) {
                case ResourceResidency.MANAGED:
                  deletesBuff.push(_name3);
                  break;
                default:
              }
            }
          }
          for (var _i2 = 0, _deletesBuff = deletesBuff; _i2 < _deletesBuff.length; _i2++) {
            var _name = _deletesBuff[_i2];
            deviceBuffs.get(_name).release();
            deviceBuffs["delete"](_name);
          }
          resourceUses.length = 0;
        };
        _proto15.execute = function execute(rg) {
          context.renderGraph = rg;
          context.reset();
          var cmdBuff = context.commandBuffer;
          var culling = context.culling;
          culling.buildRenderQueues(rg, context.layoutGraph, context.pipelineSceneData);
          context.lightResource.buildLights(culling, context.pipelineSceneData.isHDR, context.pipelineSceneData.shadows);
          this._removeDeviceResource();
          cmdBuff.begin();
          context.lightResource.buildLightBuffer(cmdBuff);
          context.lightResource.tryUpdateRenderSceneLocalDescriptorSet(context.culling);
          culling.uploadInstancing(cmdBuff);
          if (!this._visitor) this._visitor = new RenderVisitor();
          depthFirstSearch(this._visitor.graphView, this._visitor, this._visitor.colorMap);
          cmdBuff.end();
          context.device.queue.submit([cmdBuff]);
        };
        _proto15.release = function release() {
          context.devicePasses.clear();
          for (var _iterator19 = _createForOfIteratorHelperLoose(context.deviceTextures), _step19; !(_step19 = _iterator19()).done;) {
            var _step19$value = _step19.value,
              k = _step19$value[0],
              v = _step19$value[1];
            v.release();
          }
          context.deviceTextures.clear();
          for (var _iterator20 = _createForOfIteratorHelperLoose(context.deviceBuffers), _step20; !(_step20 = _iterator20()).done;) {
            var _step20$value = _step20.value,
              _k = _step20$value[0],
              _v = _step20$value[1];
            _v.release();
          }
          context.deviceBuffers.clear();
        };
        return Executor;
      }());
      BaseRenderVisitor = /*#__PURE__*/function () {
        function BaseRenderVisitor() {
          this.queueID = 0xFFFFFFFF;
          this.sceneID = 0xFFFFFFFF;
          this.passID = 0xFFFFFFFF;
          this.dispatchID = 0xFFFFFFFF;
          this.currPass = void 0;
          this.currQueue = void 0;
          this.rg = void 0;
          this.rg = context.renderGraph;
        }
        var _proto16 = BaseRenderVisitor.prototype;
        _proto16._isRasterPass = function _isRasterPass(u) {
          return context.renderGraph.h(RenderGraphValue.RasterPass, u);
        };
        _proto16.isComputePass = function isComputePass(u) {
          return context.renderGraph.h(RenderGraphValue.Compute, u);
        };
        _proto16.isDispatch = function isDispatch(u) {
          return context.renderGraph.h(RenderGraphValue.Dispatch, u);
        };
        _proto16._isQueue = function _isQueue(u) {
          return context.renderGraph.h(RenderGraphValue.Queue, u);
        };
        _proto16._isScene = function _isScene(u) {
          return context.renderGraph.h(RenderGraphValue.Scene, u);
        };
        _proto16._isBlit = function _isBlit(u) {
          return context.renderGraph.h(RenderGraphValue.Blit, u);
        };
        _proto16.applyID = function applyID(id) {
          if (this._isRasterPass(id)) {
            this.passID = id;
          } else if (this._isQueue(id)) {
            this.queueID = id;
          } else if (this._isScene(id) || this._isBlit(id)) {
            this.sceneID = id;
          } else if (this.isComputePass(id)) {
            this.passID = id;
          } else if (this.isDispatch(id)) {
            this.dispatchID = id;
          }
        };
        return BaseRenderVisitor;
      }();
      PreRenderVisitor = /*#__PURE__*/function (_BaseRenderVisitor) {
        _inheritsLoose(PreRenderVisitor, _BaseRenderVisitor);
        function PreRenderVisitor() {
          return _BaseRenderVisitor.call(this) || this;
        }
        var _proto17 = PreRenderVisitor.prototype;
        _proto17.clear = function clear(value) {
          // do nothing
        };
        _proto17.viewport = function viewport(value) {
          // do nothing
        };
        _proto17.rasterPass = function rasterPass(pass) {
          if (!this.rg.getValid(this.passID)) return;
          var devicePasses = context.devicePasses;
          var passHash = pass.hashValue;
          this.currPass = devicePasses.get(passHash);
          if (!this.currPass) {
            this.currPass = new DeviceRenderPass(this.passID, pass);
            devicePasses.set(passHash, this.currPass);
          } else {
            this.currPass.resetResource(this.passID, pass);
          }
          this.currPass.preRecord();
        };
        _proto17.rasterSubpass = function rasterSubpass(value) {
          // do nothing
        };
        _proto17.computeSubpass = function computeSubpass(value) {
          // do nothing
        };
        _proto17.resolve = function resolve(value) {
          // do nothing
        };
        _proto17.move = function move(value) {
          // do nothing
        };
        _proto17.raytrace = function raytrace(value) {
          // do nothing
        };
        _proto17.compute = function compute(pass) {
          if (!this.rg.getValid(this.passID)) return;
          var devicePasses = context.devicePasses;
          var computeInfo = new ComputePassInfo();
          computeInfo.applyInfo(this.passID, pass);
          this.currPass = new DeviceComputePass(computeInfo);
          this.currPass.preRecord();
          this.currPass.record();
          this.currPass.postRecord();
        };
        _proto17.copy = function copy(value) {
          if (value.uploadPairs.length) {
            for (var _iterator21 = _createForOfIteratorHelperLoose(value.uploadPairs), _step21; !(_step21 = _iterator21()).done;) {
              var upload = _step21.value;
              var resBuffers = context.deviceBuffers;
              var resourceGraph = context.resourceGraph;
              var vertId = resourceGraph.vertex(upload.target);
              resourceVisitor.resName = upload.target;
              resourceGraph.visitVertex(resourceVisitor, vertId);
              var gfxBuffer = resBuffers.get(upload.target);
              context.device.commandBuffer.updateBuffer(gfxBuffer.buffer, upload.source, upload.source.byteLength);
            }
          }
        };
        _proto17.queue = function queue(value) {
          if (!this.rg.getValid(this.queueID)) return;
          var deviceQueue;
          if (this.currPass instanceof DeviceRenderPass) {
            deviceQueue = context.pools.addDeviceQueue();
            deviceQueue.init(this.currPass, value, this.queueID);
            this.currQueue = deviceQueue;
            this.currPass.addQueue(deviceQueue);
          } else {
            deviceQueue = context.pools.addComputeQueue();
            deviceQueue.init(this.currPass, value, this.queueID);
            this.currQueue = deviceQueue;
            this.currPass.addQueue(deviceQueue);
          }
          var layoutName = this.rg.getLayout(this.queueID);
          if (layoutName) {
            var layoutGraph = context.layoutGraph;
            if (this.currPass.renderLayout) {
              var layoutId = layoutGraph.locateChild(this.currPass.renderLayout.layoutID, layoutName);
              this.currQueue.layoutID = layoutId;
            }
          }
          this.currQueue.preRecord();
        };
        _proto17.scene = function scene(value) {
          if (!this.rg.getValid(this.sceneID)) return;
          var renderQueue = this.currQueue;
          var renderScene = renderQueue.setScene(this.sceneID, value);
          renderScene.preRecord();
        };
        _proto17.blit = function blit(value) {
          if (!this.rg.getValid(this.sceneID)) return;
          var renderQueue = this.currQueue;
          var renderScene = renderQueue.setScene(this.sceneID, undefined, value);
          renderScene.preRecord();
        };
        _proto17.dispatch = function dispatch(value) {
          var _value$material;
          var pso = null;
          var devicePass = this.currPass;
          var pass = (_value$material = value.material) === null || _value$material === void 0 ? void 0 : _value$material.passes[value.passID];
          pass === null || pass === void 0 ? void 0 : pass.update();
          var shader = pass === null || pass === void 0 ? void 0 : pass.getShaderVariant();
          if (pass !== null && shader !== null) {
            var psoInfo = new PipelineStateInfo(shader, pass === null || pass === void 0 ? void 0 : pass.pipelineLayout);
            psoInfo.bindPoint = PipelineBindPoint.COMPUTE;
            pso = deviceManager.gfxDevice.createPipelineState(psoInfo);
          }
          var cmdBuff = context.commandBuffer;
          if (pso) {
            cmdBuff.bindPipelineState(pso);
            var layoutStage = devicePass.renderLayout;
            var layoutDesc = layoutStage.descriptorSet;
            cmdBuff.bindDescriptorSet(SetIndex.GLOBAL, layoutDesc);
          }
          var gx = value.threadGroupCountX;
          var gy = value.threadGroupCountY;
          var gz = value.threadGroupCountZ;
          cmdBuff.dispatch(new DispatchInfo(gx, gy, gz));
        };
        return PreRenderVisitor;
      }(BaseRenderVisitor);
      PostRenderVisitor = /*#__PURE__*/function (_BaseRenderVisitor2) {
        _inheritsLoose(PostRenderVisitor, _BaseRenderVisitor2);
        function PostRenderVisitor() {
          return _BaseRenderVisitor2.call(this) || this;
        }
        var _proto18 = PostRenderVisitor.prototype;
        _proto18.clear = function clear(value) {
          // do nothing
        };
        _proto18.viewport = function viewport(value) {
          // do nothing
        };
        _proto18.rasterPass = function rasterPass(pass) {
          var devicePasses = context.devicePasses;
          var passHash = pass.hashValue;
          var currPass = devicePasses.get(passHash);
          if (!currPass) return;
          this.currPass = currPass;
          context.passShowStatistics = pass.showStatistics;
          this.currPass.record();
          this.currPass.postRecord();
        };
        _proto18.rasterSubpass = function rasterSubpass(value) {
          // do nothing
        };
        _proto18.computeSubpass = function computeSubpass(value) {
          // do nothing
        };
        _proto18.resolve = function resolve(value) {
          // do nothing
        };
        _proto18.compute = function compute(value) {
          // do nothing
        };
        _proto18.copy = function copy(value) {
          // do nothing
        };
        _proto18.move = function move(value) {
          // do nothing
        };
        _proto18.raytrace = function raytrace(value) {
          // do nothing
        };
        _proto18.queue = function queue(value) {
          // collect scene results
        };
        _proto18.scene = function scene(value) {
          // scene command list finished
        };
        _proto18.blit = function blit(value) {
          // do nothing
        };
        _proto18.dispatch = function dispatch(value) {
          // do nothing
        };
        return PostRenderVisitor;
      }(BaseRenderVisitor);
      _export("RenderVisitor", RenderVisitor = /*#__PURE__*/function (_DefaultVisitor) {
        _inheritsLoose(RenderVisitor, _DefaultVisitor);
        function RenderVisitor() {
          var _this5;
          _this5 = _DefaultVisitor.call(this) || this;
          _this5._preVisitor = void 0;
          _this5._postVisitor = void 0;
          _this5._graphView = void 0;
          _this5._colorMap = void 0;
          _this5._preVisitor = new PreRenderVisitor();
          _this5._postVisitor = new PostRenderVisitor();
          _this5._graphView = new ReferenceGraphView(context.renderGraph);
          _this5._colorMap = new VectorGraphColorMap(context.renderGraph.nv());
          return _this5;
        }
        var _proto19 = RenderVisitor.prototype;
        _proto19.discoverVertex = function discoverVertex(u, gv) {
          var g = gv.g;
          this._preVisitor.applyID(u);
          g.visitVertex(this._preVisitor, u);
        };
        _proto19.finishVertex = function finishVertex(v, gv) {
          var g = gv.g;
          g.visitVertex(this._postVisitor, v);
        };
        _createClass(RenderVisitor, [{
          key: "graphView",
          get: function get() {
            return this._graphView;
          }
        }, {
          key: "colorMap",
          get: function get() {
            return this._colorMap;
          }
        }]);
        return RenderVisitor;
      }(DefaultVisitor));
    }
  };
});