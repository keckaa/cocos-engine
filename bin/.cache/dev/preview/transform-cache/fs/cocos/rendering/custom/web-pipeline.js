System.register("q-bundled:///fs/cocos/rendering/custom/web-pipeline.js", ["pal/system-info", "../../../../virtual/internal%253Aconstants.js", "../../gfx/index.js", "../../core/index.js", "./types.js", "./render-graph.js", "./pipeline.js", "../pipeline-scene-data.js", "../../render-scene/scene/index.js", "../../render-scene/scene/light.js", "./layout-graph.js", "./executor.js", "../define.js", "../../../pal/system-info/enum-type/index.js", "./compiler.js", "../../asset/assets/index.js", "../pipeline-funcs.js", "../debug-view.js", "./define.js", "./layout-graph-utils.js", "../../core/global-exports.js", "./web-pipeline-types.js"], function (_export, _context) {
  "use strict";

  var systemInfo, DEBUG, EDITOR, Feature, Format, FormatFeatureBit, ClearFlagBit, deviceManager, Viewport, API, SamplerInfo, Filter, Address, LoadOp, StoreOp, TextureType, ResolveMode, SampleCount, Color, ComparisonFunc, Vec4, macro, cclegacy, RecyclePool, assert, ResolveFlags, AccessType, AttachmentType, LightingMode, QueueHint, RenderCommonObjectPool, ResolvePair, ResourceDimension, ResourceFlags, ResourceResidency, SceneFlags, UpdateFrequency, ComputePass, RasterPass, RasterSubpass, RenderData, RenderGraph, RenderGraphValue, RenderQueue, RenderSwapchain, ResourceDesc, ResourceGraph, ResourceGraphValue, ResourceStates, ResourceTraits, SceneData, PersistentBuffer, RenderGraphObjectPool, CullingFlags, ManagedResource, ManagedBuffer, BlitType, PipelineType, PipelineCapabilities, PipelineSceneData, PCFType, ProbeType, LightType, LayoutGraphData, Executor, getDefaultShadowTexture, supportsR32FloatTexture, supportsRGBA16HalfFloatTexture, UBOSkinning, OS, Compiler, Material, decideProfilerCamera, DebugViewCompositeType, buildReflectionProbePass, genHashValue, resetPassMGState, createGfxDescriptorSetsAndPipelines, legacyCC, WebSetter, setCameraUBOValues, setShadowUBOLightView, setShadowUBOView, setTextureUBOView, _uboVec, _samplerPointInfo, PipelinePool, pipelinePool, renderGraphPool, emptyMaterial, emptyRenderData, WebSceneBuilder, WebRenderQueueBuilder, WebRenderSubpassBuilder, WebRenderPassBuilder, WebComputeQueueBuilder, WebComputePassBuilder, WebMovePassBuilder, WebCopyPassBuilder, WebPipeline;
  function _createForOfIteratorHelperLoose(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (it) return (it = it.call(o)).next.bind(it); if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; return function () { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
  function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
  function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
  function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
  function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
  function _inheritsLoose(subClass, superClass) { subClass.prototype = Object.create(superClass.prototype); subClass.prototype.constructor = subClass; _setPrototypeOf(subClass, superClass); }
  function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); } /****************************************************************************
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
                                                                                                                                                                                                            ****************************************************************************/ /* eslint-disable max-len */
  function setComputeConstants(setter, layoutName) {
    var director = cclegacy.director;
    var root = director.root;
    var pipeline = root.pipeline;
    // setter.addConstant('CCConst', layoutName);
  }

  function getTextureType(dimension, arraySize) {
    switch (dimension) {
      case ResourceDimension.TEXTURE1D:
        return arraySize > 1 ? TextureType.TEX1D_ARRAY : TextureType.TEX1D;
      case ResourceDimension.TEXTURE2D:
        return arraySize > 1 ? TextureType.TEX2D_ARRAY : TextureType.TEX2D;
      case ResourceDimension.TEXTURE3D:
        return TextureType.TEX3D;
      case ResourceDimension.BUFFER:
        return TextureType.TEX2D;
      default:
        break;
    }
    return TextureType.TEX2D;
  }
  function getResourceDimension(type) {
    switch (type) {
      case TextureType.TEX1D:
      case TextureType.TEX1D_ARRAY:
        return ResourceDimension.TEXTURE1D;
      case TextureType.TEX2D:
      case TextureType.TEX2D_ARRAY:
      case TextureType.CUBE:
        return ResourceDimension.TEXTURE2D;
      case TextureType.TEX3D:
        return ResourceDimension.TEXTURE3D;
      default:
        break;
    }
    return ResourceDimension.TEXTURE2D;
  }
  function isManaged(residency) {
    return residency === ResourceResidency.MANAGED || residency === ResourceResidency.MEMORYLESS;
  }
  return {
    setters: [function (_palSystemInfo) {
      systemInfo = _palSystemInfo.systemInfo;
    }, function (_virtualInternal253AconstantsJs) {
      DEBUG = _virtualInternal253AconstantsJs.DEBUG;
      EDITOR = _virtualInternal253AconstantsJs.EDITOR;
    }, function (_gfxIndexJs) {
      Feature = _gfxIndexJs.Feature;
      Format = _gfxIndexJs.Format;
      FormatFeatureBit = _gfxIndexJs.FormatFeatureBit;
      ClearFlagBit = _gfxIndexJs.ClearFlagBit;
      deviceManager = _gfxIndexJs.deviceManager;
      Viewport = _gfxIndexJs.Viewport;
      API = _gfxIndexJs.API;
      SamplerInfo = _gfxIndexJs.SamplerInfo;
      Filter = _gfxIndexJs.Filter;
      Address = _gfxIndexJs.Address;
      LoadOp = _gfxIndexJs.LoadOp;
      StoreOp = _gfxIndexJs.StoreOp;
      TextureType = _gfxIndexJs.TextureType;
      ResolveMode = _gfxIndexJs.ResolveMode;
      SampleCount = _gfxIndexJs.SampleCount;
      Color = _gfxIndexJs.Color;
      ComparisonFunc = _gfxIndexJs.ComparisonFunc;
    }, function (_coreIndexJs) {
      Vec4 = _coreIndexJs.Vec4;
      macro = _coreIndexJs.macro;
      cclegacy = _coreIndexJs.cclegacy;
      RecyclePool = _coreIndexJs.RecyclePool;
      assert = _coreIndexJs.assert;
    }, function (_typesJs) {
      ResolveFlags = _typesJs.ResolveFlags;
      AccessType = _typesJs.AccessType;
      AttachmentType = _typesJs.AttachmentType;
      LightingMode = _typesJs.LightingMode;
      QueueHint = _typesJs.QueueHint;
      RenderCommonObjectPool = _typesJs.RenderCommonObjectPool;
      ResolvePair = _typesJs.ResolvePair;
      ResourceDimension = _typesJs.ResourceDimension;
      ResourceFlags = _typesJs.ResourceFlags;
      ResourceResidency = _typesJs.ResourceResidency;
      SceneFlags = _typesJs.SceneFlags;
      UpdateFrequency = _typesJs.UpdateFrequency;
    }, function (_renderGraphJs) {
      ComputePass = _renderGraphJs.ComputePass;
      RasterPass = _renderGraphJs.RasterPass;
      RasterSubpass = _renderGraphJs.RasterSubpass;
      RenderData = _renderGraphJs.RenderData;
      RenderGraph = _renderGraphJs.RenderGraph;
      RenderGraphValue = _renderGraphJs.RenderGraphValue;
      RenderQueue = _renderGraphJs.RenderQueue;
      RenderSwapchain = _renderGraphJs.RenderSwapchain;
      ResourceDesc = _renderGraphJs.ResourceDesc;
      ResourceGraph = _renderGraphJs.ResourceGraph;
      ResourceGraphValue = _renderGraphJs.ResourceGraphValue;
      ResourceStates = _renderGraphJs.ResourceStates;
      ResourceTraits = _renderGraphJs.ResourceTraits;
      SceneData = _renderGraphJs.SceneData;
      PersistentBuffer = _renderGraphJs.PersistentBuffer;
      RenderGraphObjectPool = _renderGraphJs.RenderGraphObjectPool;
      CullingFlags = _renderGraphJs.CullingFlags;
      ManagedResource = _renderGraphJs.ManagedResource;
      ManagedBuffer = _renderGraphJs.ManagedBuffer;
      BlitType = _renderGraphJs.BlitType;
    }, function (_pipelineJs) {
      PipelineType = _pipelineJs.PipelineType;
      PipelineCapabilities = _pipelineJs.PipelineCapabilities;
    }, function (_pipelineSceneDataJs) {
      PipelineSceneData = _pipelineSceneDataJs.PipelineSceneData;
    }, function (_renderSceneSceneIndexJs) {
      PCFType = _renderSceneSceneIndexJs.PCFType;
      ProbeType = _renderSceneSceneIndexJs.ProbeType;
    }, function (_renderSceneSceneLightJs) {
      LightType = _renderSceneSceneLightJs.LightType;
    }, function (_layoutGraphJs) {
      LayoutGraphData = _layoutGraphJs.LayoutGraphData;
    }, function (_executorJs) {
      Executor = _executorJs.Executor;
    }, function (_defineJs) {
      getDefaultShadowTexture = _defineJs.getDefaultShadowTexture;
      supportsR32FloatTexture = _defineJs.supportsR32FloatTexture;
      supportsRGBA16HalfFloatTexture = _defineJs.supportsRGBA16HalfFloatTexture;
      UBOSkinning = _defineJs.UBOSkinning;
    }, function (_palSystemInfoEnumTypeIndexJs) {
      OS = _palSystemInfoEnumTypeIndexJs.OS;
    }, function (_compilerJs) {
      Compiler = _compilerJs.Compiler;
    }, function (_assetAssetsIndexJs) {
      Material = _assetAssetsIndexJs.Material;
    }, function (_pipelineFuncsJs) {
      decideProfilerCamera = _pipelineFuncsJs.decideProfilerCamera;
    }, function (_debugViewJs) {
      DebugViewCompositeType = _debugViewJs.DebugViewCompositeType;
    }, function (_defineJs2) {
      buildReflectionProbePass = _defineJs2.buildReflectionProbePass;
      genHashValue = _defineJs2.genHashValue;
      resetPassMGState = _defineJs2.resetPassMGState;
    }, function (_layoutGraphUtilsJs) {
      createGfxDescriptorSetsAndPipelines = _layoutGraphUtilsJs.createGfxDescriptorSetsAndPipelines;
    }, function (_coreGlobalExportsJs) {
      legacyCC = _coreGlobalExportsJs.legacyCC;
    }, function (_webPipelineTypesJs) {
      WebSetter = _webPipelineTypesJs.WebSetter;
      setCameraUBOValues = _webPipelineTypesJs.setCameraUBOValues;
      setShadowUBOLightView = _webPipelineTypesJs.setShadowUBOLightView;
      setShadowUBOView = _webPipelineTypesJs.setShadowUBOView;
      setTextureUBOView = _webPipelineTypesJs.setTextureUBOView;
    }],
    execute: function () {
      _uboVec = new Vec4();
      _samplerPointInfo = new SamplerInfo(Filter.POINT, Filter.POINT, Filter.NONE, Address.CLAMP, Address.CLAMP, Address.CLAMP);
      PipelinePool = /*#__PURE__*/function () {
        function PipelinePool() {
          var _this = this;
          this.renderData = new RenderData();
          this.layoutGraph = new LayoutGraphData();
          this.rg = new RenderGraph();
          this.vertId = -1;
          this.sceneData = new SceneData();
          this.resourceGraph = new ResourceGraph();
          this.computePass = new ComputePass();
          this.rasterPass = new RasterPass();
          this.rasterSubpass = new RasterSubpass();
          this.renderQueue = new RenderQueue();
          this.resolvePair = new RecyclePool(function () {
            return new ResolvePair();
          }, 16);
          this.sceneBuilder = new RecyclePool(function () {
            return new WebSceneBuilder(_this.renderData, _this.layoutGraph, _this.rg, _this.vertId, _this.sceneData);
          }, 16);
          this.renderPassBuilder = new RecyclePool(function () {
            return new WebRenderPassBuilder(_this.renderData, _this.rg, _this.layoutGraph, _this.resourceGraph, _this.vertId, _this.rasterPass, _this.getPipelineSceneData());
          }, 16);
          this.computeQueueBuilder = new RecyclePool(function () {
            return new WebComputeQueueBuilder(_this.renderData, _this.rg, _this.layoutGraph, _this.vertId, _this.renderQueue, _this.getPipelineSceneData());
          }, 16);
          this.renderQueueBuilder = new RecyclePool(function () {
            return new WebRenderQueueBuilder(_this.renderData, _this.rg, _this.layoutGraph, _this.vertId, _this.renderQueue, _this.getPipelineSceneData());
          }, 16);
          this.renderSubpassBuilder = new RecyclePool(function () {
            return new WebRenderSubpassBuilder(_this.renderData, _this.rg, _this.layoutGraph, _this.vertId, _this.rasterSubpass, _this.getPipelineSceneData());
          }, 16);
          this.computePassBuilder = new RecyclePool(function () {
            return new WebComputePassBuilder(_this.renderData, _this.rg, _this.layoutGraph, _this.resourceGraph, _this.vertId, _this.computePass, _this.getPipelineSceneData());
          }, 16);
          this.samplerInfo = new RecyclePool(function () {
            return new SamplerInfo();
          }, 16);
          this.color = new RecyclePool(function () {
            return new Color();
          }, 16);
          this.renderCommonObjectPool = new RenderCommonObjectPool();
          this.renderGraphPool = new RenderGraphObjectPool(this.renderCommonObjectPool);
          this.viewport = new RecyclePool(function () {
            return new Viewport();
          }, 16);
        }
        var _proto = PipelinePool.prototype;
        _proto.getPipelineSceneData = function getPipelineSceneData() {
          return legacyCC.director.root.pipeline.pipelineSceneData;
        };
        _proto.createColor = function createColor(x, y, z, w) {
          if (x === void 0) {
            x = 0;
          }
          if (y === void 0) {
            y = 0;
          }
          if (z === void 0) {
            z = 0;
          }
          if (w === void 0) {
            w = 0;
          }
          var color = this.color.add();
          color.set(x, y, z, w);
          return color;
        };
        _proto.createSamplerInfo = function createSamplerInfo(minFilter, magFilter, mipFilter, addressU, addressV, addressW, maxAnisotropy, cmpFunc) {
          if (minFilter === void 0) {
            minFilter = Filter.LINEAR;
          }
          if (magFilter === void 0) {
            magFilter = Filter.LINEAR;
          }
          if (mipFilter === void 0) {
            mipFilter = Filter.NONE;
          }
          if (addressU === void 0) {
            addressU = Address.WRAP;
          }
          if (addressV === void 0) {
            addressV = Address.WRAP;
          }
          if (addressW === void 0) {
            addressW = Address.WRAP;
          }
          if (maxAnisotropy === void 0) {
            maxAnisotropy = 0;
          }
          if (cmpFunc === void 0) {
            cmpFunc = ComparisonFunc.ALWAYS;
          }
          var samplerInfo = this.samplerInfo.add();
          samplerInfo.minFilter = minFilter;
          samplerInfo.magFilter = magFilter;
          samplerInfo.mipFilter = mipFilter;
          samplerInfo.addressU = addressU;
          samplerInfo.addressV = addressV;
          samplerInfo.addressW = addressW;
          samplerInfo.maxAnisotropy = maxAnisotropy;
          samplerInfo.cmpFunc = cmpFunc;
          return samplerInfo;
        };
        _proto.reset = function reset() {
          this.sceneBuilder.reset();
          this.renderPassBuilder.reset();
          this.computePassBuilder.reset();
          this.computeQueueBuilder.reset();
          this.renderCommonObjectPool.reset();
          this.renderGraphPool.reset();
          this.viewport.reset();
          this.resolvePair.reset();
          this.samplerInfo.reset();
          this.color.reset();
          this.renderQueueBuilder.reset();
          this.renderSubpassBuilder.reset();
        };
        return PipelinePool;
      }();
      emptyMaterial = new Material();
      emptyRenderData = new RenderData();
      _export("WebSceneBuilder", WebSceneBuilder = /*#__PURE__*/function (_WebSetter) {
        _inheritsLoose(WebSceneBuilder, _WebSetter);
        function WebSceneBuilder(data, layoutGraph, rg, sceneId, scene) {
          var _this2;
          _this2 = _WebSetter.call(this, data, layoutGraph) || this;
          _this2._renderGraph = void 0;
          _this2._scene = void 0;
          _this2._renderGraph = rg;
          _this2._scene = scene;
          _this2._vertID = sceneId;
          return _this2;
        }
        var _proto2 = WebSceneBuilder.prototype;
        _proto2.update = function update(data, layoutGraph, rg, sceneId, scene) {
          this._data = data;
          this._lg = layoutGraph;
          this._renderGraph = rg;
          this._scene = scene;
          this._vertID = sceneId;
        };
        _proto2.useLightFrustum = function useLightFrustum(light, csmLevel, optCamera) {
          if (csmLevel === void 0) {
            csmLevel = 0;
          }
          if (optCamera === void 0) {
            optCamera = undefined;
          }
          this._scene.light.light = light;
          this._scene.light.level = csmLevel;
          this._scene.light.culledByLight = true;
          if (optCamera) {
            this._scene.camera = optCamera;
          }
          if (this._scene.flags & SceneFlags.NON_BUILTIN) {
            return;
          }
          var queueId = this._renderGraph.getParent(this._vertID);
          var passId = this._renderGraph.getParent(queueId);
          var layoutName = this._renderGraph.getLayout(passId);
          setShadowUBOLightView(this, this._scene.camera, light, csmLevel, layoutName);
        };
        return WebSceneBuilder;
      }(WebSetter));
      _export("WebRenderQueueBuilder", WebRenderQueueBuilder = /*#__PURE__*/function (_WebSetter2) {
        _inheritsLoose(WebRenderQueueBuilder, _WebSetter2);
        function WebRenderQueueBuilder(data, renderGraph, layoutGraph, vertID, queue, pipeline) {
          var _this3;
          _this3 = _WebSetter2.call(this, data, layoutGraph) || this;
          _this3._renderGraph = void 0;
          _this3._queue = void 0;
          _this3._pipeline = void 0;
          _this3._renderGraph = renderGraph;
          _this3._vertID = vertID;
          _this3._queue = queue;
          _this3._pipeline = pipeline;
          return _this3;
        }
        var _proto3 = WebRenderQueueBuilder.prototype;
        _proto3.update = function update(data, renderGraph, layoutGraph, vertID, queue, pipeline) {
          this._data = data;
          this._lg = layoutGraph;
          this._renderGraph = renderGraph;
          this._vertID = vertID;
          this._queue = queue;
          this._pipeline = pipeline;
        };
        _proto3.setArrayBuffer = function setArrayBuffer(name, arrayBuffer) {
          throw new Error('Method not implemented.');
        };
        _proto3.addSceneOfCamera = function addSceneOfCamera(camera, light, sceneFlags, name) {
          if (sceneFlags === void 0) {
            sceneFlags = SceneFlags.NONE;
          }
          if (name === void 0) {
            name = 'Camera';
          }
          var lightTarget = light.light;
          this.addScene(camera, sceneFlags, lightTarget);
        };
        _proto3.addScene = function addScene(camera, sceneFlags, light, scene) {
          if (sceneFlags === void 0) {
            sceneFlags = SceneFlags.NONE;
          }
          if (light === void 0) {
            light = null;
          }
          if (scene === void 0) {
            scene = undefined;
          }
          var sceneData = renderGraphPool.createSceneData(scene || camera.scene, camera, sceneFlags, light && !(sceneFlags & SceneFlags.SHADOW_CASTER) ? CullingFlags.CAMERA_FRUSTUM | CullingFlags.LIGHT_BOUNDS : CullingFlags.CAMERA_FRUSTUM, light);
          var renderData = renderGraphPool.createRenderData();
          var sceneId = this._renderGraph.addVertex(RenderGraphValue.Scene, sceneData, 'Scene', '', renderData, !DEBUG, this._vertID);
          if (!(sceneFlags & SceneFlags.NON_BUILTIN)) {
            var layoutName = this.getParentLayout();
            setCameraUBOValues(this, camera, this._pipeline, scene || camera.scene, layoutName);
            if (light && light.type !== LightType.DIRECTIONAL) setShadowUBOLightView(this, camera, light, 0, layoutName);else if (!(sceneFlags & SceneFlags.SHADOW_CASTER)) setShadowUBOView(this, camera, layoutName);
          }
          var passOrSubpassId = this._renderGraph.getParent(this._vertID);
          if (sceneFlags & SceneFlags.UI) {
            var queueId = this._renderGraph.addVertex(RenderGraphValue.Queue, this._queue, 'UI Queue', 'default', this._data, !DEBUG, passOrSubpassId);
            this._renderGraph.addVertex(RenderGraphValue.Blit, renderGraphPool.createBlit(emptyMaterial, this._renderGraph.N, SceneFlags.NONE, camera, BlitType.DRAW_2D), 'UI', '', emptyRenderData, !DEBUG, queueId);
          }
          if (sceneFlags & SceneFlags.PROFILER) {
            this.addProfiler(camera);
          }
          var sceneBuilder = pipelinePool.sceneBuilder.add();
          sceneBuilder.update(renderData, this._lg, this._renderGraph, sceneId, sceneData);
          return sceneBuilder;
        };
        _proto3.addFullscreenQuad = function addFullscreenQuad(material, passID, sceneFlags, name) {
          if (sceneFlags === void 0) {
            sceneFlags = SceneFlags.NONE;
          }
          if (name === void 0) {
            name = 'Quad';
          }
          this._renderGraph.addVertex(RenderGraphValue.Blit, renderGraphPool.createBlit(material, passID, sceneFlags, null), name, '', renderGraphPool.createRenderData(), !DEBUG, this._vertID);
          var layoutName = this.getParentLayout();
          var scene = cclegacy.director.getScene();
          setCameraUBOValues(this, null, this._pipeline, scene ? scene.renderScene : null, layoutName);
          if (sceneFlags & SceneFlags.SHADOW_CASTER) {
            // setShadowUBOLightView(this, light.light!, light.level);
          } else {
            setShadowUBOView(this, null, layoutName);
          }
        };
        _proto3.addCameraQuad = function addCameraQuad(camera, material, passID, sceneFlags) {
          if (sceneFlags === void 0) {
            sceneFlags = SceneFlags.NONE;
          }
          this._renderGraph.addVertex(RenderGraphValue.Blit, renderGraphPool.createBlit(material, passID, sceneFlags, camera), 'CameraQuad', '', renderGraphPool.createRenderData(), !DEBUG, this._vertID);
          var layoutName = this.getParentLayout();
          var scene = cclegacy.director.getScene();
          setCameraUBOValues(this, camera, this._pipeline, camera.scene || (scene ? scene.renderScene : null), layoutName);
          if (sceneFlags & SceneFlags.SHADOW_CASTER) {
            // setShadowUBOLightView(this, light.light!, light.level);
          } else {
            setShadowUBOView(this, camera, layoutName);
          }
        };
        _proto3.addDraw3D = function addDraw3D(camera, models, sceneFlags) {
          if (sceneFlags === void 0) {
            sceneFlags = SceneFlags.NON_BUILTIN;
          }
          var blit = renderGraphPool.createBlit(emptyMaterial, this._renderGraph.N, SceneFlags.NONE, camera, BlitType.DRAW_3D);
          for (var _iterator = _createForOfIteratorHelperLoose(models), _step; !(_step = _iterator()).done;) {
            var model = _step.value;
            blit.models.push(model);
          }
          this._renderGraph.addVertex(RenderGraphValue.Blit, blit, 'Draw3D', '', renderGraphPool.createRenderData(), !DEBUG, this._vertID);
          if (!(sceneFlags & SceneFlags.NON_BUILTIN)) {
            var layoutName = this.getParentLayout();
            setCameraUBOValues(this, camera, this._pipeline, camera.scene, layoutName);
            if (!(sceneFlags & SceneFlags.SHADOW_CASTER)) setShadowUBOView(this, camera, layoutName);
          }
        };
        _proto3.addDraw2D = function addDraw2D(camera) {
          var layoutName = this.getParentLayout();
          setCameraUBOValues(this, camera, this._pipeline, camera.scene, layoutName);
          this._renderGraph.addVertex(RenderGraphValue.Blit, renderGraphPool.createBlit(emptyMaterial, this._renderGraph.N, SceneFlags.NONE, camera, BlitType.DRAW_2D), 'Draw2D', '', emptyRenderData, !DEBUG, this._vertID);
        };
        _proto3.addProfiler = function addProfiler(camera) {
          var passOrSubpassId = this._renderGraph.getParent(this._vertID);
          var queueId = this._renderGraph.addVertex(RenderGraphValue.Queue, this._queue, 'UI Queue', 'default', this._data, !DEBUG, passOrSubpassId);
          var blitID = this._renderGraph.addVertex(RenderGraphValue.Blit, renderGraphPool.createBlit(emptyMaterial, this._renderGraph.N, SceneFlags.NONE, camera, BlitType.DRAW_PROFILE), 'Profiler', '', emptyRenderData, !DEBUG, queueId);
          var data = this._renderGraph.getData(blitID);
          WebSetter.setMat4(this._lg, data, 'cc_matProj', camera.matProj);
        };
        _proto3.clearRenderTarget = function clearRenderTarget(name, color) {
          if (color === void 0) {
            color = new Color();
          }
          var clearView = renderGraphPool.createClearView(name, ClearFlagBit.COLOR);
          clearView.clearColor.copy(color);
          this._renderGraph.addVertex(RenderGraphValue.Clear, [clearView], 'ClearRenderTarget', '', renderGraphPool.createRenderData(), !DEBUG, this._vertID);
        };
        _proto3.setViewport = function setViewport(viewport) {
          var currViewport = pipelinePool.viewport.add();
          this._queue.viewport = currViewport.copy(viewport);
        };
        _proto3.addCustomCommand = function addCustomCommand(customBehavior) {
          throw new Error('Method not implemented.');
        };
        _createClass(WebRenderQueueBuilder, [{
          key: "name",
          get: function get() {
            return this._renderGraph.getName(this._vertID);
          },
          set: function set(name) {
            this._renderGraph.setName(this._vertID, name);
          }
        }]);
        return WebRenderQueueBuilder;
      }(WebSetter));
      _export("WebRenderSubpassBuilder", WebRenderSubpassBuilder = /*#__PURE__*/function (_WebSetter3) {
        _inheritsLoose(WebRenderSubpassBuilder, _WebSetter3);
        function WebRenderSubpassBuilder(data, renderGraph, layoutGraph, vertID, subpass, pipeline) {
          var _this4;
          _this4 = _WebSetter3.call(this, data, layoutGraph) || this;
          _this4._renderGraph = void 0;
          _this4._layoutID = void 0;
          _this4._subpass = void 0;
          _this4._pipeline = void 0;
          _this4._renderGraph = renderGraph;
          _this4._vertID = vertID;
          _this4._subpass = subpass;
          _this4._pipeline = pipeline;
          var layoutName = _this4._renderGraph.getLayout(_this4._vertID);
          _this4._layoutID = layoutGraph.locateChild(layoutGraph.N, layoutName);
          return _this4;
        }
        var _proto4 = WebRenderSubpassBuilder.prototype;
        _proto4.update = function update(data, renderGraph, layoutGraph, vertID, subpass, pipeline) {
          this._data = data;
          this._lg = layoutGraph;
          this._renderGraph = renderGraph;
          this._vertID = vertID;
          this._subpass = subpass;
          this._pipeline = pipeline;
          var layoutName = this._renderGraph.getLayout(this._vertID);
          this._layoutID = layoutGraph.locateChild(layoutGraph.N, layoutName);
        };
        _proto4.addRenderTarget = function addRenderTarget(name, accessType, slotName, loadOp, storeOp, color) {
          throw new Error('Method not implemented.');
        };
        _proto4.setCustomShaderStages = function setCustomShaderStages(name, stageFlags) {
          throw new Error('Method not implemented.');
        };
        _proto4.setArrayBuffer = function setArrayBuffer(name, arrayBuffer) {
          throw new Error('Method not implemented.');
        };
        _proto4.addDepthStencil = function addDepthStencil(name, accessType, depthSlotName, stencilSlotName, loadOp, storeOp, depth, stencil, clearFlag) {
          if (depthSlotName === void 0) {
            depthSlotName = '';
          }
          if (stencilSlotName === void 0) {
            stencilSlotName = '';
          }
          if (loadOp === void 0) {
            loadOp = LoadOp.CLEAR;
          }
          if (storeOp === void 0) {
            storeOp = StoreOp.STORE;
          }
          if (depth === void 0) {
            depth = 1;
          }
          if (stencil === void 0) {
            stencil = 0;
          }
          if (clearFlag === void 0) {
            clearFlag = ClearFlagBit.DEPTH_STENCIL;
          }
          throw new Error('Method not implemented.');
        };
        _proto4.addTexture = function addTexture(name, slotName, sampler) {
          if (sampler === void 0) {
            sampler = null;
          }
          throw new Error('Method not implemented.');
        };
        _proto4.addStorageBuffer = function addStorageBuffer(name, accessType, slotName) {
          throw new Error('Method not implemented.');
        };
        _proto4.addStorageImage = function addStorageImage(name, accessType, slotName) {
          throw new Error('Method not implemented.');
        };
        _proto4.setViewport = function setViewport(viewport) {
          throw new Error('Method not implemented.');
        };
        _proto4.addQueue = function addQueue(hint, layoutName, passName) {
          if (hint === void 0) {
            hint = QueueHint.RENDER_OPAQUE;
          }
          if (layoutName === void 0) {
            layoutName = 'default';
          }
          if (passName === void 0) {
            passName = '';
          }
          var layoutId = this._lg.locateChild(this._layoutID, layoutName);
          var queue = renderGraphPool.createRenderQueue(hint, layoutId);
          var data = renderGraphPool.createRenderData();
          var queueID = this._renderGraph.addVertex(RenderGraphValue.Queue, queue, '', layoutName, data, !DEBUG, this._vertID);
          var queueBuilder = pipelinePool.renderQueueBuilder.add();
          queueBuilder.update(data, this._renderGraph, this._lg, queueID, queue, this._pipeline);
          return queueBuilder;
        };
        _createClass(WebRenderSubpassBuilder, [{
          key: "name",
          get: function get() {
            return this._renderGraph.getName(this._vertID);
          },
          set: function set(name) {
            this._renderGraph.setName(this._vertID, name);
          }
        }, {
          key: "showStatistics",
          get: function get() {
            return this._subpass.showStatistics;
          },
          set: function set(enable) {
            this._subpass.showStatistics = enable;
          }
        }, {
          key: "subpassID",
          get: function get() {
            return this._vertID;
          }
        }, {
          key: "subpassLayoutID",
          get: function get() {
            return this._layoutID;
          }
        }]);
        return WebRenderSubpassBuilder;
      }(WebSetter));
      _export("WebRenderPassBuilder", WebRenderPassBuilder = /*#__PURE__*/function (_WebSetter4) {
        _inheritsLoose(WebRenderPassBuilder, _WebSetter4);
        function WebRenderPassBuilder(data, renderGraph, layoutGraph, resourceGraph, vertID, pass, pipeline) {
          var _this5;
          _this5 = _WebSetter4.call(this, data, layoutGraph) || this;
          _this5._renderGraph = void 0;
          _this5._layoutID = void 0;
          _this5._subpassID = void 0;
          _this5._pass = void 0;
          _this5._pipeline = void 0;
          _this5._resourceGraph = void 0;
          _this5._renderGraph = renderGraph;
          _this5._resourceGraph = resourceGraph;
          _this5._vertID = vertID;
          _this5._subpassID = -1;
          _this5._pass = pass;
          _this5._pipeline = pipeline;
          var layoutName = _this5._renderGraph.getLayout(_this5._vertID);
          _this5._layoutID = layoutGraph.locateChild(layoutGraph.N, layoutName);
          return _this5;
        }
        var _proto5 = WebRenderPassBuilder.prototype;
        _proto5.update = function update(data, renderGraph, layoutGraph, resourceGraph, vertID, pass, pipeline) {
          this._renderGraph = renderGraph;
          this._lg = layoutGraph;
          this._resourceGraph = resourceGraph;
          this._vertID = vertID;
          this._pass = pass;
          this._pipeline = pipeline;
          this._data = data;
          var layoutName = this._renderGraph.getLayout(this._vertID);
          this._layoutID = layoutGraph.locateChild(layoutGraph.N, layoutName);
        };
        _proto5.setCustomShaderStages = function setCustomShaderStages(name, stageFlags) {
          throw new Error('Method not implemented.');
        };
        _proto5.setArrayBuffer = function setArrayBuffer(name, arrayBuffer) {
          throw new Error('Method not implemented.');
        };
        _proto5.setVersion = function setVersion(name, version) {
          this._pass.versionName = name;
          this._pass.version = version;
        };
        _proto5.addRenderTarget = function addRenderTarget(name, loadOp, storeOp, clearColor) {
          if (loadOp === void 0) {
            loadOp = LoadOp.CLEAR;
          }
          if (storeOp === void 0) {
            storeOp = StoreOp.STORE;
          }
          if (clearColor === void 0) {
            clearColor = new Color();
          }
          var clearFlag = ClearFlagBit.COLOR;
          if (loadOp === LoadOp.LOAD) {
            clearFlag = ClearFlagBit.NONE;
          }
          var view = renderGraphPool.createRasterView('', AccessType.WRITE, AttachmentType.RENDER_TARGET, loadOp, storeOp, clearFlag);
          view.clearColor.copy(clearColor);
          this._pass.rasterViews.set(name, view);
        };
        _proto5.addDepthStencil = function addDepthStencil(name, loadOp, storeOp, depth, stencil, clearFlag) {
          if (loadOp === void 0) {
            loadOp = LoadOp.CLEAR;
          }
          if (storeOp === void 0) {
            storeOp = StoreOp.STORE;
          }
          if (depth === void 0) {
            depth = 1;
          }
          if (stencil === void 0) {
            stencil = 0;
          }
          if (clearFlag === void 0) {
            clearFlag = ClearFlagBit.DEPTH_STENCIL;
          }
          var view = renderGraphPool.createRasterView('', AccessType.WRITE, AttachmentType.DEPTH_STENCIL, loadOp, storeOp, clearFlag);
          view.clearColor.set(depth, stencil, 0, 0);
          this._pass.rasterViews.set(name, view);
        };
        _proto5.resolveRenderTarget = function resolveRenderTarget(source, target) {
          assert(this._subpassID !== -1);
          var nodeId = this._vertID;
          var rasterPass = this._renderGraph.object(nodeId);
          var subpass = this._renderGraph.object(this._subpassID);
          var subpassData = rasterPass.subpassGraph.getSubpass(subpass.subpassID);
          var resolve = pipelinePool.resolvePair.add();
          resolve.reset(source, target, ResolveFlags.COLOR, ResolveMode.AVERAGE, ResolveMode.NONE);
          subpass.resolvePairs.push(resolve);
          subpassData.resolvePairs.push(resolve);
        };
        _proto5.resolveDepthStencil = function resolveDepthStencil(source, target, depthMode, stencilMode) {
          assert(this._subpassID !== -1);
          var subpass = this._renderGraph.object(this._subpassID);
          var flags = ResolveFlags.NONE;
          if (depthMode !== ResolveMode.NONE) {
            flags |= ResolveFlags.DEPTH;
          }
          if (stencilMode !== ResolveMode.NONE) {
            flags |= ResolveFlags.STENCIL;
          }
          var pass = this._renderGraph.object(this._vertID);
          var subpassData = pass.subpassGraph.getSubpass(subpass.subpassID);
          var resolve = pipelinePool.resolvePair.add();
          resolve.reset(source, target, flags, depthMode, stencilMode);
          subpass.resolvePairs.push(resolve);
          subpassData.resolvePairs.push(resolve);
        };
        _proto5._addComputeResource = function _addComputeResource(name, accessType, slotName) {
          var view = renderGraphPool.createComputeView(slotName);
          view.accessType = accessType;
          if (this._pass.computeViews.has(name)) {
            var _this$_pass$computeVi;
            (_this$_pass$computeVi = this._pass.computeViews.get(name)) === null || _this$_pass$computeVi === void 0 ? void 0 : _this$_pass$computeVi.push(view);
          } else {
            this._pass.computeViews.set(name, [view]);
          }
        };
        _proto5.addTexture = function addTexture(name, slotName, sampler) {
          if (sampler === void 0) {
            sampler = null;
          }
          this._addComputeResource(name, AccessType.READ, slotName);
          if (sampler) {
            var descriptorID = this._lg.attributeIndex.get(slotName);
            this._data.samplers.set(descriptorID, sampler);
          }
        };
        _proto5.addStorageBuffer = function addStorageBuffer(name, accessType, slotName) {
          this._addComputeResource(name, accessType, slotName);
        };
        _proto5.addStorageImage = function addStorageImage(name, accessType, slotName) {
          this._addComputeResource(name, accessType, slotName);
        };
        _proto5.addRenderSubpass = function addRenderSubpass(layoutName) {
          if (layoutName === void 0) {
            layoutName = '';
          }
          var name = 'Raster';
          var subpassID = this._pass.subpassGraph.nv();
          this._pass.subpassGraph.addVertex(name, renderGraphPool.createSubpass());
          var subpass = renderGraphPool.createRasterSubpass(subpassID, 1, 0);
          var data = renderGraphPool.createRenderData();
          var vertID = this._renderGraph.addVertex(RenderGraphValue.RasterSubpass, subpass, name, layoutName, data, !DEBUG);
          this._subpassID = vertID;
          var result = pipelinePool.renderSubpassBuilder.add();
          result.update(data, this._renderGraph, this._lg, vertID, subpass, this._pipeline);
          return result;
        };
        _proto5.addQueue = function addQueue(hint, layoutName, passName) {
          if (hint === void 0) {
            hint = QueueHint.RENDER_OPAQUE;
          }
          if (layoutName === void 0) {
            layoutName = 'default';
          }
          if (passName === void 0) {
            passName = '';
          }
          var layoutId = this._lg.locateChild(this._layoutID, layoutName);
          var queue = renderGraphPool.createRenderQueue(hint, layoutId);
          var data = renderGraphPool.createRenderData();
          var queueID = this._renderGraph.addVertex(RenderGraphValue.Queue, queue, '', layoutName, data, !DEBUG, this._vertID);
          var result = pipelinePool.renderQueueBuilder.add();
          result.update(data, this._renderGraph, this._lg, queueID, queue, this._pipeline);
          return result;
        };
        _proto5.addFullscreenQuad = function addFullscreenQuad(material, passID, sceneFlags, name) {
          if (sceneFlags === void 0) {
            sceneFlags = SceneFlags.NONE;
          }
          if (name === void 0) {
            name = 'FullscreenQuad';
          }
          var queue = renderGraphPool.createRenderQueue(QueueHint.RENDER_TRANSPARENT);
          var queueId = this._renderGraph.addVertex(RenderGraphValue.Queue, queue, 'Queue', '', renderGraphPool.createRenderData(), !DEBUG, this._vertID);
          this._renderGraph.addVertex(RenderGraphValue.Blit, renderGraphPool.createBlit(material, passID, sceneFlags, null), name, '', renderGraphPool.createRenderData(), !DEBUG, queueId);
        };
        _proto5.addCameraQuad = function addCameraQuad(camera, material, passID, sceneFlags, name) {
          if (name === void 0) {
            name = 'CameraQuad';
          }
          var queue = renderGraphPool.createRenderQueue(QueueHint.RENDER_TRANSPARENT);
          var queueId = this._renderGraph.addVertex(RenderGraphValue.Queue, queue, 'Queue', '', renderGraphPool.createRenderData(), !DEBUG, this._vertID);
          this._renderGraph.addVertex(RenderGraphValue.Blit, renderGraphPool.createBlit(material, passID, sceneFlags, camera), name, '', renderGraphPool.createRenderData(), !DEBUG, queueId);
        };
        _proto5.setViewport = function setViewport(viewport) {
          this._pass.viewport.copy(viewport);
        };
        _createClass(WebRenderPassBuilder, [{
          key: "name",
          get: function get() {
            return this._renderGraph.getName(this._vertID);
          },
          set: function set(name) {
            this._renderGraph.setName(this._vertID, name);
          }
        }, {
          key: "passID",
          get: function get() {
            return this._vertID;
          }
        }, {
          key: "passLayoutID",
          get: function get() {
            return this._layoutID;
          }
        }, {
          key: "showStatistics",
          get: function get() {
            return this._pass.showStatistics;
          },
          set: function set(enable) {
            this._pass.showStatistics = enable;
          }
        }]);
        return WebRenderPassBuilder;
      }(WebSetter));
      _export("WebComputeQueueBuilder", WebComputeQueueBuilder = /*#__PURE__*/function (_WebSetter5) {
        _inheritsLoose(WebComputeQueueBuilder, _WebSetter5);
        function WebComputeQueueBuilder(data, renderGraph, layoutGraph, vertID, queue, pipeline) {
          var _this6;
          _this6 = _WebSetter5.call(this, data, layoutGraph) || this;
          _this6._renderGraph = void 0;
          _this6._queue = void 0;
          _this6._pipeline = void 0;
          _this6._renderGraph = renderGraph;
          _this6._vertID = vertID;
          _this6._queue = queue;
          _this6._pipeline = pipeline;
          return _this6;
        }
        var _proto6 = WebComputeQueueBuilder.prototype;
        _proto6.update = function update(data, renderGraph, layoutGraph, vertID, queue, pipeline) {
          this._data = data;
          this._lg = layoutGraph;
          this._renderGraph = renderGraph;
          this._vertID = vertID;
          this._queue = queue;
          this._pipeline = pipeline;
        };
        _proto6.setArrayBuffer = function setArrayBuffer(name, arrayBuffer) {
          throw new Error('Method not implemented.');
        };
        _proto6.addDispatch = function addDispatch(threadGroupCountX, threadGroupCountY, threadGroupCountZ, material, passID, name) {
          if (material === void 0) {
            material = null;
          }
          if (passID === void 0) {
            passID = 0;
          }
          if (name === void 0) {
            name = 'Dispatch';
          }
          this._renderGraph.addVertex(RenderGraphValue.Dispatch, renderGraphPool.createDispatch(material, passID, threadGroupCountX, threadGroupCountY, threadGroupCountZ), name, '', renderGraphPool.createRenderData(), !DEBUG, this._vertID);
        };
        _createClass(WebComputeQueueBuilder, [{
          key: "name",
          get: function get() {
            return this._renderGraph.getName(this._vertID);
          },
          set: function set(name) {
            this._renderGraph.setName(this._vertID, name);
          }
        }]);
        return WebComputeQueueBuilder;
      }(WebSetter));
      _export("WebComputePassBuilder", WebComputePassBuilder = /*#__PURE__*/function (_WebSetter6) {
        _inheritsLoose(WebComputePassBuilder, _WebSetter6);
        function WebComputePassBuilder(data, renderGraph, layoutGraph, resourceGraph, vertID, pass, pipeline) {
          var _this7;
          _this7 = _WebSetter6.call(this, data, layoutGraph) || this;
          _this7._renderGraph = void 0;
          _this7._resourceGraph = void 0;
          _this7._layoutID = void 0;
          _this7._pass = void 0;
          _this7._pipeline = void 0;
          _this7._renderGraph = renderGraph;
          _this7._resourceGraph = resourceGraph;
          _this7._vertID = vertID;
          _this7._pass = pass;
          _this7._pipeline = pipeline;
          var layoutName = _this7._renderGraph.getLayout(_this7._vertID);
          _this7._layoutID = layoutGraph.locateChild(layoutGraph.N, layoutName);
          return _this7;
        }
        var _proto7 = WebComputePassBuilder.prototype;
        _proto7.update = function update(data, renderGraph, layoutGraph, resourceGraph, vertID, pass, pipeline) {
          this._data = data;
          this._renderGraph = renderGraph;
          this._lg = layoutGraph;
          this._resourceGraph = resourceGraph;
          this._vertID = vertID;
          this._pass = pass;
          this._pipeline = pipeline;
          var layoutName = this._renderGraph.getLayout(this._vertID);
          this._layoutID = layoutGraph.locateChild(layoutGraph.N, layoutName);
        };
        _proto7.setCustomShaderStages = function setCustomShaderStages(name, stageFlags) {
          throw new Error('Method not implemented.');
        };
        _proto7.setArrayBuffer = function setArrayBuffer(name, arrayBuffer) {
          throw new Error('Method not implemented.');
        };
        _proto7.addTexture = function addTexture(name, slotName, sampler) {
          if (sampler === void 0) {
            sampler = null;
          }
          throw new Error('Method not implemented.');
        };
        _proto7.addStorageBuffer = function addStorageBuffer(name, accessType, slotName) {
          this._addComputeResource(name, accessType, slotName);
        };
        _proto7.addStorageImage = function addStorageImage(name, accessType, slotName) {
          this._addComputeResource(name, accessType, slotName);
        };
        _proto7.addMaterialTexture = function addMaterialTexture(resourceName, flags) {
          throw new Error('Method not implemented.');
        };
        _proto7.addQueue = function addQueue(layoutName, passName) {
          if (layoutName === void 0) {
            layoutName = 'default';
          }
          if (passName === void 0) {
            passName = '';
          }
          var layoutId = this._lg.locateChild(this._layoutID, layoutName);
          var queue = renderGraphPool.createRenderQueue(QueueHint.RENDER_OPAQUE, layoutId);
          var data = renderGraphPool.createRenderData();
          var queueID = this._renderGraph.addVertex(RenderGraphValue.Queue, queue, '', layoutName, data, !DEBUG, this._vertID);
          var computeQueueBuilder = pipelinePool.computeQueueBuilder.add();
          computeQueueBuilder.update(data, this._renderGraph, this._lg, queueID, queue, this._pipeline);
          return computeQueueBuilder;
        };
        _proto7._addComputeResource = function _addComputeResource(name, accessType, slotName) {
          var view = renderGraphPool.createComputeView(slotName);
          view.accessType = accessType;
          if (this._pass.computeViews.has(name)) {
            var _this$_pass$computeVi2;
            (_this$_pass$computeVi2 = this._pass.computeViews.get(name)) === null || _this$_pass$computeVi2 === void 0 ? void 0 : _this$_pass$computeVi2.push(view);
          } else {
            this._pass.computeViews.set(name, [view]);
          }
        };
        _createClass(WebComputePassBuilder, [{
          key: "name",
          get: function get() {
            return this._renderGraph.getName(this._vertID);
          },
          set: function set(name) {
            this._renderGraph.setName(this._vertID, name);
          }
        }]);
        return WebComputePassBuilder;
      }(WebSetter));
      _export("WebMovePassBuilder", WebMovePassBuilder = /*#__PURE__*/function () {
        function WebMovePassBuilder(renderGraph, vertID, pass) {
          this._renderGraph = void 0;
          this._vertID = void 0;
          this._pass = void 0;
          this._renderGraph = renderGraph;
          this._vertID = vertID;
          this._pass = pass;
        }
        var _proto8 = WebMovePassBuilder.prototype;
        _proto8.setCustomBehavior = function setCustomBehavior(name) {
          throw new Error('Method not implemented.');
        };
        _proto8.addPair = function addPair(pair) {
          this._pass.movePairs.push(pair);
        };
        _createClass(WebMovePassBuilder, [{
          key: "name",
          get: function get() {
            return this._renderGraph.getName(this._vertID);
          },
          set: function set(name) {
            this._renderGraph.setName(this._vertID, name);
          }
        }]);
        return WebMovePassBuilder;
      }());
      _export("WebCopyPassBuilder", WebCopyPassBuilder = /*#__PURE__*/function () {
        function WebCopyPassBuilder(renderGraph, vertID, pass) {
          this._renderGraph = void 0;
          this._vertID = void 0;
          this._pass = void 0;
          this._renderGraph = renderGraph;
          this._vertID = vertID;
          this._pass = pass;
        }
        var _proto9 = WebCopyPassBuilder.prototype;
        _proto9.addPair = function addPair(pair) {
          throw new Error('Method not implemented.');
        };
        _proto9.setCustomBehavior = function setCustomBehavior(name) {
          throw new Error('Method not implemented.');
        };
        _createClass(WebCopyPassBuilder, [{
          key: "name",
          get: function get() {
            return this._renderGraph.getName(this._vertID);
          },
          set: function set(name) {
            this._renderGraph.setName(this._vertID, name);
          }
        }]);
        return WebCopyPassBuilder;
      }());
      _export("WebPipeline", WebPipeline = /*#__PURE__*/function (_WebSetter7) {
        _inheritsLoose(WebPipeline, _WebSetter7);
        function WebPipeline(layoutGraph) {
          var _this8;
          _this8 = _WebSetter7.call(this, new RenderData(), layoutGraph) || this;
          _this8.globalDSManager = void 0;
          _this8.descriptorSetLayout = void 0;
          _this8.descriptorSet = void 0;
          _this8._width = 0;
          _this8._height = 0;
          _this8._usesDeferredPipeline = false;
          _this8._copyPassMat = new Material();
          _this8._device = void 0;
          _this8._defaultSampler = void 0;
          _this8._profilerDescriptorSet = null;
          _this8._macros = {};
          _this8._pipelineSceneData = new PipelineSceneData();
          _this8._constantMacros = '';
          _this8._lightingMode = LightingMode.DEFAULT;
          _this8._profiler = null;
          _this8._cameras = [];
          _this8._resourceUses = [];
          _this8._resourceGraph = new ResourceGraph();
          _this8._renderGraph = null;
          _this8._compiler = null;
          _this8._executor = null;
          _this8._customPipelineName = '';
          _this8._globalDescSetData = void 0;
          _this8._combineSignY = 0;
          _this8._renderGraph = new RenderGraph();
          _this8._data = _this8._renderGraph.globalRenderData;
          return _this8;
        }
        var _proto10 = WebPipeline.prototype;
        _proto10.addCustomBuffer = function addCustomBuffer(name, info, type) {
          throw new Error('Method not implemented.');
        };
        _proto10.addCustomTexture = function addCustomTexture(name, info, type) {
          throw new Error('Method not implemented.');
        };
        _proto10.tryAddRenderWindowDepthStencil = function tryAddRenderWindowDepthStencil(width, height, depthStencilName, swapchain) {
          if (!depthStencilName) {
            return;
          }
          if (swapchain) {
            this.addDepthStencilImpl(depthStencilName, swapchain.depthStencilTexture.format, width, height, ResourceResidency.BACKBUFFER, swapchain);
          } else {
            this.addDepthStencilImpl(depthStencilName, Format.DEPTH_STENCIL, width, height, ResourceResidency.MANAGED);
          }
        };
        _proto10.addRenderWindow = function addRenderWindow(name, format, width, height, renderWindow, depthStencilName) {
          var resID = this._resourceGraph.find(name);
          if (resID !== 0xFFFFFFFF) {
            this.updateRenderWindow(name, renderWindow, depthStencilName);
            return resID;
          }
          this.tryAddRenderWindowDepthStencil(width, height, depthStencilName, renderWindow.swapchain);

          // Objects need to be held for a long time, so there is no need to use pool management
          var desc = new ResourceDesc();
          desc.dimension = ResourceDimension.TEXTURE2D;
          desc.width = width;
          desc.height = height;
          desc.depthOrArraySize = 1;
          desc.mipLevels = 1;
          desc.format = renderWindow.framebuffer.colorTextures[0].format;
          desc.flags = ResourceFlags.COLOR_ATTACHMENT;
          if (!renderWindow.swapchain) {
            desc.sampleCount = renderWindow.framebuffer.colorTextures[0].info.samples;
            return this._resourceGraph.addVertex(ResourceGraphValue.Framebuffer, renderWindow.framebuffer, name, desc, new ResourceTraits(ResourceResidency.EXTERNAL), new ResourceStates(), new SamplerInfo());
          } else {
            return this._resourceGraph.addVertex(ResourceGraphValue.Swapchain, new RenderSwapchain(renderWindow.swapchain), name, desc, new ResourceTraits(ResourceResidency.BACKBUFFER), new ResourceStates(), new SamplerInfo());
          }
        };
        _proto10.updateRenderWindow = function updateRenderWindow(name, renderWindow, depthStencilName) {
          var resId = this.resourceGraph.vertex(name);
          var desc = this.resourceGraph.getDesc(resId);
          desc.width = renderWindow.width;
          desc.height = renderWindow.height;
          var currFbo = this.resourceGraph.object(resId);
          if (currFbo !== renderWindow.framebuffer) {
            this.resourceGraph.x[resId].j = renderWindow.framebuffer;
          }
          this.tryAddRenderWindowDepthStencil(renderWindow.width, renderWindow.height, depthStencilName, renderWindow.swapchain);
        };
        _proto10.updateStorageBuffer = function updateStorageBuffer(name, size, format) {
          if (format === void 0) {
            format = Format.UNKNOWN;
          }
          var resId = this.resourceGraph.vertex(name);
          var desc = this.resourceGraph.getDesc(resId);
          desc.width = size;
          if (format !== Format.UNKNOWN) {
            desc.format = format;
          }
        };
        _proto10.updateRenderTarget = function updateRenderTarget(name, width, height, format) {
          if (format === void 0) {
            format = Format.UNKNOWN;
          }
          var resId = this.resourceGraph.vertex(name);
          var desc = this.resourceGraph.getDesc(resId);
          desc.width = width;
          desc.height = height;
          if (format !== Format.UNKNOWN) desc.format = format;
        };
        _proto10.updateDepthStencil = function updateDepthStencil(name, width, height, format) {
          if (format === void 0) {
            format = Format.UNKNOWN;
          }
          var resId = this.resourceGraph.find(name);
          if (resId === 0xFFFFFFFF) {
            return;
          }
          this.updateDepthStencilImpl(resId, width, height, format);
        };
        _proto10.updateStorageTexture = function updateStorageTexture(name, width, height, format) {
          if (format === void 0) {
            format = Format.UNKNOWN;
          }
          var resId = this.resourceGraph.vertex(name);
          var desc = this.resourceGraph.getDesc(resId);
          desc.width = width;
          desc.height = height;
          if (format !== Format.UNKNOWN) {
            desc.format = format;
          }
        };
        _proto10.updateShadingRateTexture = function updateShadingRateTexture(name, width, height) {
          var resId = this.resourceGraph.vertex(name);
          var desc = this.resourceGraph.getDesc(resId);
          desc.width = width;
          desc.height = height;
        };
        _proto10.addBuffer = function addBuffer(name, size, flags, residency) {
          var resID = this._resourceGraph.find(name);
          if (resID !== 0xFFFFFFFF) {
            this.updateBuffer(name, size);
            return resID;
          }
          var desc = new ResourceDesc();
          desc.dimension = ResourceDimension.BUFFER;
          desc.width = size;
          desc.flags = flags;
          return this._resourceGraph.addVertex(ResourceGraphValue.Managed, new ManagedResource(), name, desc, new ResourceTraits(residency), new ResourceStates(), new SamplerInfo(Filter.LINEAR, Filter.LINEAR, Filter.NONE, Address.CLAMP, Address.CLAMP, Address.CLAMP));
        };
        _proto10.updateBuffer = function updateBuffer(name, size) {
          this.updateResource(name, Format.UNKNOWN, size, 0, 0, 0, 0, SampleCount.X1);
        };
        _proto10.addExternalTexture = function addExternalTexture(name, texture, flags) {
          throw new Error('Method not implemented.');
        };
        _proto10.updateExternalTexture = function updateExternalTexture(name, texture) {
          throw new Error('Method not implemented.');
        };
        _proto10.addTexture = function addTexture(name, textureType, format, width, height, depth, arraySize, mipLevels, sampleCount, flags, residency) {
          var resID = this._resourceGraph.find(name);
          if (resID !== 0xFFFFFFFF) {
            this.updateTexture(name, format, width, height, depth, arraySize, mipLevels, sampleCount);
            return resID;
          }
          var desc = new ResourceDesc();
          desc.dimension = getResourceDimension(textureType);
          desc.width = width;
          desc.height = height;
          desc.depthOrArraySize = desc.dimension === ResourceDimension.TEXTURE3D ? depth : arraySize;
          desc.mipLevels = mipLevels;
          desc.format = format;
          desc.sampleCount = sampleCount;
          desc.flags = flags;
          desc.viewType = textureType;
          return this._resourceGraph.addVertex(ResourceGraphValue.Managed, new ManagedResource(), name, desc, new ResourceTraits(residency), new ResourceStates(), new SamplerInfo(Filter.LINEAR, Filter.LINEAR, Filter.NONE, Address.CLAMP, Address.CLAMP, Address.CLAMP));
        };
        _proto10.updateTexture = function updateTexture(name, format, width, height, depth, arraySize, mipLevels, sampleCount) {
          this.updateResource(name, format, width, height, depth, arraySize, mipLevels, sampleCount);
        };
        _proto10.addResource = function addResource(name, dimension, format, width, height, depth, arraySize, mipLevels, sampleCount, flags, residency) {
          var resID = this._resourceGraph.find(name);
          if (resID !== 0xFFFFFFFF) {
            this.updateResource(name, format, width, height, depth, arraySize, mipLevels, sampleCount);
            return resID;
          }
          if (dimension === ResourceDimension.BUFFER) {
            return this.addBuffer(name, width, flags, residency);
          } else {
            return this.addTexture(name, getTextureType(dimension, arraySize), format, width, height, depth, arraySize, mipLevels, sampleCount, flags, residency);
          }
        };
        _proto10.updateResource = function updateResource(name, format, width, height, depth, arraySize, mipLevels, sampleCount) {
          var resId = this.resourceGraph.vertex(name);
          var desc = this.resourceGraph.getDesc(resId);
          desc.width = width;
          desc.height = height;
          desc.depthOrArraySize = desc.dimension === ResourceDimension.TEXTURE3D ? depth : arraySize;
          desc.mipLevels = mipLevels;
          if (format !== Format.UNKNOWN) {
            desc.format = format;
          }
          desc.sampleCount = sampleCount;
        };
        _proto10.containsResource = function containsResource(name) {
          return this._resourceGraph.contains(name);
        };
        _proto10.addResolvePass = function addResolvePass(resolvePairs) {
          // TODO: implement resolve pass
          throw new Error('Method not implemented.');
        };
        _proto10.addComputePass = function addComputePass(passName) {
          var name = 'Compute';
          var pass = renderGraphPool.createComputePass();
          var data = renderGraphPool.createRenderData();
          var vertID = this._renderGraph.addVertex(RenderGraphValue.Compute, pass, name, passName, data, !DEBUG);
          var result = pipelinePool.computePassBuilder.add();
          result.update(data, this._renderGraph, this._lg, this._resourceGraph, vertID, pass, this._pipelineSceneData);
          setComputeConstants(result, passName);
          return result;
        };
        _proto10.addUploadPass = function addUploadPass(uploadPairs) {
          var name = 'UploadPass';
          var pass = renderGraphPool.createCopyPass();
          for (var _iterator2 = _createForOfIteratorHelperLoose(uploadPairs), _step2; !(_step2 = _iterator2()).done;) {
            var up = _step2.value;
            pass.uploadPairs.push(up);
          }
          var vertID = this._renderGraph.addVertex(RenderGraphValue.Copy, pass, name, '', renderGraphPool.createRenderData(), !DEBUG);
          // const result = new WebCopyPassBuilder(this._renderGraph!, vertID, pass);
        };
        _proto10.addCopyPass = function addCopyPass(copyPairs) {
          for (var _iterator3 = _createForOfIteratorHelperLoose(copyPairs), _step3; !(_step3 = _iterator3()).done;) {
            var pair = _step3.value;
            var targetName = pair.target;
            var tarVerId = this.resourceGraph.find(targetName);
            var resDesc = this.resourceGraph.getDesc(tarVerId);
            var currRaster = this.addRenderPass(resDesc.width, resDesc.height, 'copy-pass');
            currRaster.addRenderTarget(targetName, LoadOp.CLEAR, StoreOp.STORE, pipelinePool.createColor());
            currRaster.setFloat('flip', this.getCombineSignY());
            currRaster.addTexture(pair.source, 'outputResultMap');
            currRaster.addQueue(QueueHint.NONE).addFullscreenQuad(this._copyPassMat, 0, SceneFlags.NONE);
          }
        }
        // ------------------------------------------------------
        // Setter interface
        // ------------------------------------------------------
        ;
        // ------------------------------------------------------
        // Setter interface end
        // ------------------------------------------------------
        _proto10._generateConstantMacros = function _generateConstantMacros(clusterEnabled) {
          var str = '';
          str += "#define CC_DEVICE_SUPPORT_FLOAT_TEXTURE " + (this._device.getFormatFeatures(Format.RGBA32F) & (FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.SAMPLED_TEXTURE) ? 1 : 0) + "\n";
          // str += `#define CC_ENABLE_CLUSTERED_LIGHT_CULLING ${clusterEnabled ? 1 : 0}\n`; // defined in material
          str += "#define CC_DEVICE_MAX_VERTEX_UNIFORM_VECTORS " + this._device.capabilities.maxVertexUniformVectors + "\n";
          str += "#define CC_DEVICE_MAX_FRAGMENT_UNIFORM_VECTORS " + this._device.capabilities.maxFragmentUniformVectors + "\n";
          str += "#define CC_DEVICE_CAN_BENEFIT_FROM_INPUT_ATTACHMENT " + (this._device.hasFeature(Feature.INPUT_ATTACHMENT_BENEFIT) ? 1 : 0) + "\n";
          str += "#define CC_PLATFORM_ANDROID_AND_WEBGL " + (systemInfo.os === OS.ANDROID && systemInfo.isBrowser ? 1 : 0) + "\n";
          str += "#define CC_ENABLE_WEBGL_HIGHP_STRUCT_VALUES " + (macro.ENABLE_WEBGL_HIGHP_STRUCT_VALUES ? 1 : 0) + "\n";
          var jointUniformCapacity = UBOSkinning.JOINT_UNIFORM_CAPACITY;
          str += "#define CC_JOINT_UNIFORM_CAPACITY " + jointUniformCapacity + "\n";
          this._constantMacros = str;
          this._lg.constantMacros = this._constantMacros;
        };
        _proto10.setCustomPipelineName = function setCustomPipelineName(name) {
          this._customPipelineName = name;
          if (this._customPipelineName === 'Deferred') {
            this._usesDeferredPipeline = true;
          }
        };
        _proto10.getGlobalDescriptorSetData = function getGlobalDescriptorSetData() {
          var stageId = this.layoutGraph.locateChild(this.layoutGraph.N, 'default');
          var layout = this.layoutGraph.getLayout(stageId);
          var layoutData = layout.getSet(UpdateFrequency.PER_PASS);
          return layoutData;
        };
        _proto10._initCombineSignY = function _initCombineSignY() {
          var device = this._device;
          this._combineSignY = device.capabilities.screenSpaceSignY * 0.5 + 0.5 << 1 | device.capabilities.clipSpaceSignY * 0.5 + 0.5;
        };
        _proto10.getCombineSignY = function getCombineSignY() {
          return this._combineSignY;
        };
        _proto10._compileMaterial = function _compileMaterial() {
          this._copyPassMat.initialize({
            effectName: 'pipeline/copy-pass'
          });
          for (var i = 0; i < this._copyPassMat.passes.length; ++i) {
            this._copyPassMat.passes[i].tryCompile();
          }
        };
        _proto10.activate = function activate(swapchain) {
          this._device = deviceManager.gfxDevice;
          pipelinePool = new PipelinePool();
          renderGraphPool = pipelinePool.renderGraphPool;
          createGfxDescriptorSetsAndPipelines(this._device, this._lg);
          this._compileMaterial();
          this.setMacroBool('CC_USE_HDR', this._pipelineSceneData.isHDR);
          this.setMacroBool('CC_USE_FLOAT_OUTPUT', macro.ENABLE_FLOAT_OUTPUT && supportsRGBA16HalfFloatTexture(this._device));
          this._generateConstantMacros(false);
          this._pipelineSceneData.activate(this._device);
          this._initCombineSignY();
          var isFloat = supportsR32FloatTexture(this._device) ? 0 : 1;
          this.setMacroInt('CC_SHADOWMAP_FORMAT', isFloat);
          // 0: SHADOWMAP_LINER_DEPTH_OFF, 1: SHADOWMAP_LINER_DEPTH_ON.
          var isLinear = this._device.gfxAPI === API.WEBGL ? 1 : 0;
          this.setMacroInt('CC_SHADOWMAP_USE_LINEAR_DEPTH', isLinear);
          var director = cclegacy.director;
          var root = director.root;
          this._defaultSampler = root.device.getSampler(_samplerPointInfo);
          // 0: UNIFORM_VECTORS_LESS_EQUAL_64, 1: UNIFORM_VECTORS_GREATER_EQUAL_125.
          this.pipelineSceneData.csmSupported = this.device.capabilities.maxFragmentUniformVectors >= WebPipeline.CSM_UNIFORM_VECTORS + WebPipeline.GLOBAL_UNIFORM_VECTORS;
          this.setMacroBool('CC_SUPPORT_CASCADED_SHADOW_MAP', this.pipelineSceneData.csmSupported);

          // 0: CC_SHADOW_NONE, 1: CC_SHADOW_PLANAR, 2: CC_SHADOW_MAP
          this.setMacroInt('CC_SHADOW_TYPE', 0);

          // 0: PCFType.HARD, 1: PCFType.SOFT, 2: PCFType.SOFT_2X, 3: PCFType.SOFT_4X
          this.setMacroInt('CC_DIR_SHADOW_PCF_TYPE', PCFType.HARD);

          // 0: CC_DIR_LIGHT_SHADOW_NONE, 1: CC_DIR_LIGHT_SHADOW_UNIFORM, 2: CC_DIR_LIGHT_SHADOW_CASCADED, 3: CC_DIR_LIGHT_SHADOW_VARIANCE
          this.setMacroInt('CC_DIR_LIGHT_SHADOW_TYPE', 0);

          // 0: CC_CASCADED_LAYERS_TRANSITION_OFF, 1: CC_CASCADED_LAYERS_TRANSITION_ON
          this.setMacroBool('CC_CASCADED_LAYERS_TRANSITION', false);

          // enable the deferred pipeline
          if (this.usesDeferredPipeline) {
            this.setMacroInt('CC_PIPELINE_TYPE', 1);
          }
          return true;
        };
        _proto10.destroy = function destroy() {
          var _this$_pipelineSceneD;
          (_this$_pipelineSceneD = this._pipelineSceneData) === null || _this$_pipelineSceneD === void 0 ? void 0 : _this$_pipelineSceneD.destroy();
          return true;
        };
        _proto10.getMacroString = function getMacroString(name) {
          var str = this._macros[name];
          if (str === undefined) {
            return '';
          }
          return str;
        };
        _proto10.getMacroInt = function getMacroInt(name) {
          var value = this._macros[name];
          if (value === undefined) {
            return 0;
          }
          return value;
        };
        _proto10.getMacroBool = function getMacroBool(name) {
          var value = this._macros[name];
          if (value === undefined) {
            return false;
          }
          return value;
        };
        _proto10.getSamplerInfo = function getSamplerInfo(name) {
          if (this.containsResource(name)) {
            var verId = this._resourceGraph.vertex(name);
            return this._resourceGraph.getSampler(verId);
          }
          return null;
        };
        _proto10.setMacroString = function setMacroString(name, value) {
          this._macros[name] = value;
        };
        _proto10.setMacroInt = function setMacroInt(name, value) {
          this._macros[name] = value;
        };
        _proto10.setMacroBool = function setMacroBool(name, value) {
          this._macros[name] = value;
        };
        _proto10.onGlobalPipelineStateChanged = function onGlobalPipelineStateChanged() {
          var builder = cclegacy.rendering.getCustomPipeline(macro.CUSTOM_PIPELINE_NAME);
          if (builder) {
            if (typeof builder.onGlobalPipelineStateChanged === 'function') {
              builder.onGlobalPipelineStateChanged();
            }
            cclegacy.rendering.forceResizeAllWindows();
          }
        };
        _proto10.beginSetup = function beginSetup() {
          if (!this._renderGraph) {
            this._renderGraph = new RenderGraph();
            this._data = this._renderGraph.globalRenderData;
          }
          pipelinePool.reset();
        };
        _proto10.endSetup = function endSetup() {
          this.compile();
        };
        _proto10.addStorageBuffer = function addStorageBuffer(name, format, size, residency) {
          if (residency === void 0) {
            residency = ResourceResidency.MANAGED;
          }
          var resID = this._resourceGraph.find(name);
          if (resID !== 0xFFFFFFFF) {
            this.updateStorageBuffer(name, size, format);
            return resID;
          }
          var desc = new ResourceDesc();
          desc.dimension = ResourceDimension.BUFFER;
          desc.width = size;
          desc.height = 1;
          desc.depthOrArraySize = 1;
          desc.mipLevels = 1;
          desc.format = format;
          desc.flags = ResourceFlags.STORAGE;
          if (residency === ResourceResidency.PERSISTENT) {
            return this._resourceGraph.addVertex(ResourceGraphValue.PersistentBuffer, new PersistentBuffer(), name, desc, new ResourceTraits(ResourceResidency.PERSISTENT), new ResourceStates(), new SamplerInfo());
          }
          return this._resourceGraph.addVertex(ResourceGraphValue.ManagedBuffer, new ManagedBuffer(), name, desc, new ResourceTraits(residency), new ResourceStates(), new SamplerInfo());
        };
        _proto10.addRenderTarget = function addRenderTarget(name, format, width, height, residency) {
          if (residency === void 0) {
            residency = ResourceResidency.MANAGED;
          }
          var resID = this._resourceGraph.find(name);
          if (resID !== 0xFFFFFFFF) {
            this.updateRenderTarget(name, width, height, format);
            return resID;
          }
          var desc = new ResourceDesc();
          desc.dimension = ResourceDimension.TEXTURE2D;
          desc.width = width;
          desc.height = height;
          desc.depthOrArraySize = 1;
          desc.mipLevels = 1;
          desc.format = format;
          desc.sampleCount = SampleCount.X1;
          desc.flags = ResourceFlags.COLOR_ATTACHMENT | ResourceFlags.SAMPLED;
          return this._resourceGraph.addVertex(ResourceGraphValue.Managed, new ManagedResource(), name, desc, new ResourceTraits(residency), new ResourceStates(), new SamplerInfo(Filter.LINEAR, Filter.LINEAR, Filter.NONE, Address.CLAMP, Address.CLAMP, Address.CLAMP));
        };
        _proto10.updateDepthStencilImpl = function updateDepthStencilImpl(resId, width, height, format, swapchain) {
          var desc = this.resourceGraph.getDesc(resId);
          desc.width = width;
          desc.height = height;
          if (swapchain) {
            var sc = this.resourceGraph.j(resId);
            sc.swapchain = swapchain;
            desc.format = sc.swapchain.depthStencilTexture.format;
          } else if (format !== Format.UNKNOWN) {
            desc.format = format;
          }
        };
        _proto10.addDepthStencilImpl = function addDepthStencilImpl(name, format, width, height, residency, swapchain) {
          var resID = this._resourceGraph.find(name);
          if (resID !== 0xFFFFFFFF) {
            this.updateDepthStencilImpl(resID, width, height, format, swapchain);
            return resID;
          }
          var desc = new ResourceDesc();
          desc.dimension = ResourceDimension.TEXTURE2D;
          desc.width = width;
          desc.height = height;
          desc.depthOrArraySize = 1;
          desc.mipLevels = 1;
          desc.format = format;
          desc.sampleCount = SampleCount.X1;
          desc.flags = ResourceFlags.DEPTH_STENCIL_ATTACHMENT | ResourceFlags.SAMPLED;
          if (swapchain) {
            return this._resourceGraph.addVertex(ResourceGraphValue.Swapchain, new RenderSwapchain(swapchain, true), name, desc, new ResourceTraits(residency), new ResourceStates(), new SamplerInfo(Filter.POINT, Filter.POINT, Filter.NONE));
          } else {
            return this._resourceGraph.addVertex(ResourceGraphValue.Managed, new ManagedResource(), name, desc, new ResourceTraits(residency), new ResourceStates(), new SamplerInfo(Filter.POINT, Filter.POINT, Filter.NONE));
          }
        };
        _proto10.addDepthStencil = function addDepthStencil(name, format, width, height, residency) {
          if (residency === void 0) {
            residency = ResourceResidency.MANAGED;
          }
          return this.addDepthStencilImpl(name, format, width, height, residency);
        };
        _proto10.addStorageTexture = function addStorageTexture(name, format, width, height, residency) {
          if (residency === void 0) {
            residency = ResourceResidency.MANAGED;
          }
          var resID = this._resourceGraph.find(name);
          if (resID !== 0xFFFFFFFF) {
            this.updateStorageTexture(name, width, height, format);
            return resID;
          }
          var desc = new ResourceDesc();
          desc.dimension = ResourceDimension.TEXTURE2D;
          desc.width = width;
          desc.height = height;
          desc.depthOrArraySize = 1;
          desc.mipLevels = 1;
          desc.format = format;
          desc.flags = ResourceFlags.STORAGE | ResourceFlags.SAMPLED;
          return this._resourceGraph.addVertex(ResourceGraphValue.Managed, new ManagedResource(), name, desc, new ResourceTraits(residency), new ResourceStates(), new SamplerInfo(Filter.POINT, Filter.POINT, Filter.NONE));
        };
        _proto10.addShadingRateTexture = function addShadingRateTexture(name, width, height, residency) {
          if (residency === void 0) {
            residency = ResourceResidency.MANAGED;
          }
          var resID = this._resourceGraph.find(name);
          if (resID !== 0xFFFFFFFF) {
            this.addShadingRateTexture(name, width, height);
            return resID;
          }
          var desc = new ResourceDesc();
          desc.dimension = ResourceDimension.TEXTURE2D;
          desc.width = width;
          desc.height = height;
          desc.depthOrArraySize = 1;
          desc.mipLevels = 1;
          desc.format = Format.R8UI;
          desc.flags = ResourceFlags.SHADING_RATE | ResourceFlags.STORAGE | ResourceFlags.SAMPLED;
          return this._resourceGraph.addVertex(ResourceGraphValue.Managed, new ManagedResource(), name, desc, new ResourceTraits(residency), new ResourceStates(), new SamplerInfo(Filter.LINEAR, Filter.LINEAR, Filter.NONE, Address.CLAMP, Address.CLAMP, Address.CLAMP));
        };
        _proto10.beginFrame = function beginFrame() {
          var director = cclegacy.director;
          director.buildRenderPipeline();
        };
        _proto10.update = function update(camera) {
          // noop
        };
        _proto10.endFrame = function endFrame() {
          var _this$renderGraph;
          (_this$renderGraph = this.renderGraph) === null || _this$renderGraph === void 0 ? void 0 : _this$renderGraph.clear();
        };
        _proto10.compile = function compile() {
          if (!this._renderGraph) {
            throw new Error('RenderGraph cannot be built without being created');
          }
          resetPassMGState();
          if (DEBUG) {
            if (!this._compiler) {
              this._compiler = new Compiler(this, this._renderGraph, this._resourceGraph, this._lg);
            }
            this._compiler.compile(this._renderGraph);
          } else {
            this._renderGraph.x.forEach(function (vert) {
              if (vert.t === RenderGraphValue.RasterPass) {
                genHashValue(vert.j);
              }
            });
          }
        };
        _proto10.execute = function execute() {
          if (!this._renderGraph) {
            throw new Error('Cannot run without creating rendergraph');
          }
          if (!this._executor) {
            this._executor = new Executor(this, this._device, this._resourceGraph, this.layoutGraph, this.width, this.height);
          }
          this._executor.resize(this.width, this.height);
          this._executor.execute(this._renderGraph);
        };
        _proto10._applySize = function _applySize(cameras) {
          var _this9 = this;
          var newWidth = this._width;
          var newHeight = this._height;
          cameras.forEach(function (camera) {
            var window = camera.window;
            newWidth = Math.max(window.width, newWidth);
            newHeight = Math.max(window.height, newHeight);
            if (!_this9._cameras.includes(camera)) {
              _this9._cameras.push(camera);
            }
          });
          if (newWidth !== this._width || newHeight !== this._height) {
            this._width = newWidth;
            this._height = newHeight;
          }
        };
        _proto10.render = function render(cameras) {
          if (cameras.length === 0) {
            return;
          }
          this._applySize(cameras);
          decideProfilerCamera(cameras);
          // build graph
          this.beginFrame();
          this.execute();
          this.endFrame();
        };
        _proto10.addBuiltinReflectionProbePass = function addBuiltinReflectionProbePass(camera) {
          var reflectionProbeManager = cclegacy.internal.reflectionProbeManager;
          if (!reflectionProbeManager) return;
          var probes = reflectionProbeManager.getProbes();
          if (probes.length === 0) return;
          for (var i = 0; i < probes.length; i++) {
            var probe = probes[i];
            if (probe.needRender) {
              if (probes[i].probeType === ProbeType.PLANAR) {
                buildReflectionProbePass(camera, this, probe, probe.realtimePlanarTexture.window, 0);
              } else if (EDITOR) {
                for (var faceIdx = 0; faceIdx < probe.bakedCubeTextures.length; faceIdx++) {
                  probe.updateCameraDir(faceIdx);
                  // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
                  buildReflectionProbePass(camera, this, probe, probe.bakedCubeTextures[faceIdx].window, faceIdx);
                }
                probe.needRender = false;
              }
            }
          }
        };
        _proto10.addRenderPassImpl = function addRenderPassImpl(width, height, layoutName, count, quality) {
          if (count === void 0) {
            count = 1;
          }
          if (quality === void 0) {
            quality = 0;
          }
          var name = 'Raster';
          var pass = renderGraphPool.createRasterPass();
          pass.viewport.width = width;
          pass.viewport.height = height;
          pass.count = count;
          pass.quality = quality;
          var data = renderGraphPool.createRenderData();
          var vertID = this._renderGraph.addVertex(RenderGraphValue.RasterPass, pass, name, layoutName, data, !DEBUG);
          var result = pipelinePool.renderPassBuilder.add();
          result.update(data, this._renderGraph, this._lg, this._resourceGraph, vertID, pass, this._pipelineSceneData);
          this._updateRasterPassConstants(result, width, height, layoutName);
          setTextureUBOView(result, this._pipelineSceneData);
          return result;
        };
        _proto10.addRenderPass = function addRenderPass(width, height, layoutName) {
          if (layoutName === void 0) {
            layoutName = 'default';
          }
          return this.addRenderPassImpl(width, height, layoutName);
        };
        _proto10.addMultisampleRenderPass = function addMultisampleRenderPass(width, height, count, quality, layoutName) {
          if (layoutName === void 0) {
            layoutName = 'default';
          }
          var rasterPassBuilder = this.addRenderPassImpl(width, height, layoutName, count, quality);
          rasterPassBuilder.addRenderSubpass();
          return rasterPassBuilder;
        };
        _proto10.getDescriptorSetLayout = function getDescriptorSetLayout(shaderName, freq) {
          var lg = this._lg;
          var phaseID = lg.shaderLayoutIndex.get(shaderName);
          var pplLayout = lg.getLayout(phaseID);
          var setLayout = pplLayout.getSet(freq);
          return setLayout.descriptorSetLayout;
        };
        _proto10._updateRasterPassConstants = function _updateRasterPassConstants(setter, width, height, layoutName) {
          if (layoutName === void 0) {
            layoutName = 'default';
          }
          var director = cclegacy.director;
          var root = director.root;
          var shadingWidth = width;
          var shadingHeight = height;
          var pipeline = root.pipeline;
          var layoutGraph = pipeline.layoutGraph;
          // Global
          _uboVec.set(root.cumulativeTime, root.frameTime, director.getTotalFrames());
          setter.setVec4('cc_time', _uboVec);
          _uboVec.set(shadingWidth, shadingHeight, 1.0 / shadingWidth, 1.0 / shadingHeight);
          setter.setVec4('cc_screenSize', _uboVec);
          _uboVec.set(shadingWidth, shadingHeight, 1.0 / shadingWidth, 1.0 / shadingHeight);
          setter.setVec4('cc_nativeSize', _uboVec);
          var debugView = root.debugView;
          _uboVec.set(0.0, 0.0, 0.0, 0.0);
          if (debugView) {
            var debugPackVec = [debugView.singleMode, 0.0, 0.0, 0.0];
            for (var i = DebugViewCompositeType.DIRECT_DIFFUSE; i < DebugViewCompositeType.MAX_BIT_COUNT; i++) {
              var idx = i >> 3;
              var bit = i % 8;
              debugPackVec[idx + 1] += (debugView.isCompositeModeEnabled(i) ? 1.0 : 0.0) * Math.pow(10.0, bit);
            }
            debugPackVec[3] += (debugView.lightingWithAlbedo ? 1.0 : 0.0) * Math.pow(10.0, 6.0);
            debugPackVec[3] += (debugView.csmLayerColoration ? 1.0 : 0.0) * Math.pow(10.0, 7.0);
            _uboVec.set(debugPackVec[0], debugPackVec[1], debugPackVec[2], debugPackVec[3]);
          }
          setter.setVec4('cc_debug_view_mode', _uboVec);
        };
        _createClass(WebPipeline, [{
          key: "type",
          get: function get() {
            return PipelineType.BASIC;
          }
        }, {
          key: "capabilities",
          get: function get() {
            return new PipelineCapabilities();
          }
        }, {
          key: "enableCpuLightCulling",
          get: function get() {
            if (!this._executor) {
              return true;
            }
            return this._executor._context.culling.enableLightCulling;
          },
          set: function set(enable) {
            if (!this._executor) {
              return;
            }
            this._executor._context.culling.enableLightCulling = enable;
          }
        }, {
          key: "name",
          get: function get() {
            return 'WebPipeline';
          }
        }, {
          key: "globalDescriptorSetData",
          get: function get() {
            return this._globalDescSetData;
          }
        }, {
          key: "defaultSampler",
          get: function get() {
            return this._defaultSampler;
          }
        }, {
          key: "defaultShadowTexture",
          get: function get() {
            return getDefaultShadowTexture(this.device);
          }
        }, {
          key: "device",
          get: function get() {
            return this._device;
          }
        }, {
          key: "lightingMode",
          get: function get() {
            // eslint-disable-next-line @typescript-eslint/no-unsafe-return
            return this._lightingMode;
          },
          set: function set(mode) {
            this._lightingMode = mode;
          }
        }, {
          key: "usesDeferredPipeline",
          get: function get() {
            return this._usesDeferredPipeline;
          }
        }, {
          key: "macros",
          get: function get() {
            return this._macros;
          }
        }, {
          key: "profilerDescriptorSet",
          get: function get() {
            return this._profilerDescriptorSet;
          }
          // public get globalDescriptorSet (): DescriptorSet {
          //     return this._globalDescriptorSet!;
          // }
          // public get globalDescriptorSetInfo (): DescriptorSetInfo {
          //     return this._globalDescriptorSetInfo!;
          // }
        }, {
          key: "commandBuffers",
          get: function get() {
            return [this._device.commandBuffer];
          }
        }, {
          key: "pipelineSceneData",
          get: function get() {
            return this._pipelineSceneData;
          }
        }, {
          key: "constantMacros",
          get: function get() {
            return this._constantMacros;
          }
        }, {
          key: "profiler",
          get: function get() {
            return this._profiler;
          },
          set: function set(profiler) {
            this._profiler = profiler;
          }
        }, {
          key: "geometryRenderer",
          get: function get() {
            throw new Error('Method not implemented.');
          }
        }, {
          key: "shadingScale",
          get: function get() {
            return this._pipelineSceneData.shadingScale;
          },
          set: function set(scale) {
            this._pipelineSceneData.shadingScale = scale;
          }
        }, {
          key: "width",
          get: function get() {
            return this._width;
          }
        }, {
          key: "height",
          get: function get() {
            return this._height;
          }
        }, {
          key: "renderGraph",
          get: function get() {
            return this._renderGraph;
          }
        }, {
          key: "resourceGraph",
          get: function get() {
            return this._resourceGraph;
          }
        }, {
          key: "layoutGraph",
          get: function get() {
            return this._lg;
          }
        }, {
          key: "resourceUses",
          get: function get() {
            return this._resourceUses;
          }
        }]);
        return WebPipeline;
      }(WebSetter));
      WebPipeline.MAX_BLOOM_FILTER_PASS_NUM = 6;
      // csm uniform used vectors count
      WebPipeline.CSM_UNIFORM_VECTORS = 61;
      // all global uniform used vectors count
      WebPipeline.GLOBAL_UNIFORM_VECTORS = 64;
    }
  };
});