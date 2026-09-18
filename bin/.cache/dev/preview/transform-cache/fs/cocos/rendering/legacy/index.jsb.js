System.register("q-bundled:///fs/cocos/rendering/legacy/index.jsb.js", ["../../../../virtual/internal%253Aconstants.js", "../../core/global-exports.js", "../../core/index.js", "../../native-binding/decorators.js", "../../core/data/class-decorator.js", "../../asset/assets/render-texture.js"], function (_export, _context) {
  "use strict";

  var OPEN_HARMONY, legacyCC, ccenum, CCString, decors, ccclass, serializable, editable, type, RenderTexture, _dec, _dec2, _class, _class2, _initializer, _initializer2, _dec3, _dec4, _class4, _initializer3, _initializer4, _initializer5, ForwardPipeline, ForwardFlow, ShadowFlow, ForwardStage, ShadowStage, DeferredPipeline, MainFlow, LightingStage, PostProcessStage, GbufferStage, BloomStage, ReflectionProbeFlow, ReflectionProbeStage, RenderPipeline, RenderFlow, RenderStage, forwardPipelineProto, oldForwardOnLoaded, forwardFlowProto, shadowFlowProto, forwardStageProto, shadowStageProto, deferredPipelineProto, oldDeferredOnLoaded, mainFlowProto, gbufferStageProto, lightingStageProto, bloomStageProto, postProcessStageProto, reflectionProbeFlowProto, reflectionProbeStage, RenderTextureConfig, RenderQueueSortMode, RenderQueueDesc, proxyArrayAttribute, Material;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
  function _applyDecoratedInitializer(target, property, decorators, initializer) {
    return decorators.slice().reverse().reduce(function (decoratedInitializer, decorator) {
      return decorator(target, property, decoratedInitializer) || decoratedInitializer;
    }, initializer);
  }
  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }
  function createDefaultPipeline() {
    var rppl = new ForwardPipeline();
    if (!window.oh) {
      rppl.initialize({
        flows: []
      });
    }
    return rppl;
  }
  function proxyArrayAttributeImpl(proto, attr) {
    var proxyTarget = "_" + attr + "_target";
    var arrayProxy = function arrayProxy(self, targetArrayAttr) {
      return new Proxy(self[targetArrayAttr], {
        get: function get(targetArray, prop, receiver) {
          return Reflect.get(targetArray, prop, receiver);
        },
        set: function set(targetArray, prop, receiver) {
          var ret = Reflect.set(targetArray, prop, receiver);
          self[targetArrayAttr] = targetArray;
          return ret;
        }
      });
    };
    Object.defineProperty(proto, attr, {
      configurable: true,
      enumerable: true,
      get: function get() {
        this[proxyTarget] || (this[proxyTarget] = []);
        return arrayProxy(this, proxyTarget);
      },
      set: function set(v) {
        this[proxyTarget] = v;
      }
    });
  }
  _export({
    createDefaultPipeline: createDefaultPipeline,
    RenderQueueSortMode: void 0
  });
  return {
    setters: [function (_virtualInternal253AconstantsJs) {
      OPEN_HARMONY = _virtualInternal253AconstantsJs.OPEN_HARMONY;
    }, function (_coreGlobalExportsJs) {
      legacyCC = _coreGlobalExportsJs.legacyCC;
    }, function (_coreIndexJs) {
      ccenum = _coreIndexJs.ccenum;
      CCString = _coreIndexJs.CCString;
    }, function (_nativeBindingDecoratorsJs) {
      decors = _nativeBindingDecoratorsJs;
    }, function (_coreDataClassDecoratorJs) {
      ccclass = _coreDataClassDecoratorJs.ccclass;
      serializable = _coreDataClassDecoratorJs.serializable;
      editable = _coreDataClassDecoratorJs.editable;
      type = _coreDataClassDecoratorJs.type;
    }, function (_assetAssetsRenderTextureJs) {
      RenderTexture = _assetAssetsRenderTextureJs.RenderTexture;
    }],
    execute: function () {
      _export("ForwardPipeline", ForwardPipeline = nr.ForwardPipeline);
      _export("ForwardFlow", ForwardFlow = nr.ForwardFlow);
      _export("ShadowFlow", ShadowFlow = nr.ShadowFlow);
      _export("ForwardStage", ForwardStage = nr.ForwardStage);
      _export("ShadowStage", ShadowStage = nr.ShadowStage);
      _export("DeferredPipeline", DeferredPipeline = nr.DeferredPipeline);
      _export("MainFlow", MainFlow = nr.MainFlow);
      _export("LightingStage", LightingStage = nr.LightingStage);
      _export("PostProcessStage", PostProcessStage = nr.PostProcessStage);
      _export("GbufferStage", GbufferStage = nr.GbufferStage);
      _export("BloomStage", BloomStage = nr.BloomStage);
      _export("ReflectionProbeFlow", ReflectionProbeFlow = nr.ReflectionProbeFlow);
      _export("ReflectionProbeStage", ReflectionProbeStage = nr.ReflectionProbeStage);
      _export("RenderPipeline", RenderPipeline = nr.RenderPipeline);
      _export("RenderFlow", RenderFlow = nr.RenderFlow);
      _export("RenderStage", RenderStage = nr.RenderStage);
      legacyCC.RenderFlow = RenderFlow;
      legacyCC.RenderStage = RenderStage;
      legacyCC.RenderPipeline = RenderPipeline;
      // ForwardPipeline
      // TODO: we mark it as type of any, because here we have many dynamic injected property @dumganhar
      forwardPipelineProto = ForwardPipeline.prototype;
      forwardPipelineProto._ctor = function () {
        this._tag = 0;
        this._flows = [];
      };
      forwardPipelineProto.init = function () {
        for (var i = 0; i < this._flows.length; i++) {
          this._flows[i].init(this);
        }
        var info = {
          tag: this._tag,
          flows: this._flows
        };
        this.initialize(info);
      };
      oldForwardOnLoaded = forwardPipelineProto.onLoaded; // hook to invoke init after deserialization
      forwardPipelineProto.onLoaded = function () {
        if (oldForwardOnLoaded) oldForwardOnLoaded.call(this);
        for (var i = 0; i < this._flows.length; i++) {
          this._flows[i].init(this);
        }
        var info = {
          tag: this._tag,
          flows: this._flows
        };
        this.initialize(info);
      };

      // TODO: we mark it as type of any, because here we have many dynamic injected property @dumganhar
      forwardFlowProto = ForwardFlow.prototype;
      forwardFlowProto._ctor = function () {
        this._name = 0;
        this._priority = 0;
        this._tag = 0;
        this._stages = [];
      };
      forwardFlowProto.init = function (pipeline) {
        for (var i = 0; i < this._stages.length; i++) {
          this._stages[i].init(pipeline);
        }
        var info = {
          name: this._name,
          priority: this._priority,
          tag: this._tag,
          stages: this._stages
        };
        this.initialize(info);
      };

      // TODO: we mark it as type of any, because here we have many dynamic injected property @dumganhar
      shadowFlowProto = ShadowFlow.prototype;
      shadowFlowProto._ctor = function () {
        this._name = 0;
        this._priority = 0;
        this._tag = 0;
        this._stages = [];
      };
      shadowFlowProto.init = function (pipeline) {
        for (var i = 0; i < this._stages.length; i++) {
          this._stages[i].init(pipeline);
        }
        var info = {
          name: this._name,
          priority: this._priority,
          tag: this._tag,
          stages: this._stages
        };
        this.initialize(info);
      };

      // TODO: we mark it as type of any, because here we have many dynamic injected property @dumganhar
      forwardStageProto = ForwardStage.prototype;
      forwardStageProto._ctor = function () {
        this._name = 0;
        this._priority = 0;
        this._tag = 0;
        this.renderQueues = [];
      };
      forwardStageProto.init = function (pipeline) {
        var queues = [];
        for (var i = 0; i < this.renderQueues.length; i++) {
          // @ts-ignore
          queues.push(this.renderQueues[i].init());
        }
        var info = {
          name: this._name,
          priority: this._priority,
          tag: this._tag,
          renderQueues: queues
        };
        this.initialize(info);
      };

      // TODO: we mark it as type of any, because here we have many dynamic injected property @dumganhar
      shadowStageProto = ShadowStage.prototype;
      shadowStageProto._ctor = function () {
        this._name = 0;
        this._priority = 0;
        this._tag = 0;
      };
      shadowStageProto.init = function (pipeline) {
        var info = {
          name: this._name,
          priority: this._priority,
          tag: this._tag,
          renderQueues: []
        };
        this.initialize(info);
      };

      // TODO: we mark it as type of any, because here we have many dynamic injected property @dumganhar
      deferredPipelineProto = DeferredPipeline.prototype;
      deferredPipelineProto._ctor = function () {
        this._tag = 0;
        this._flows = [];
        this.renderTextures = [];
        this.materials = [];
      };
      oldDeferredOnLoaded = deferredPipelineProto.onLoaded; // hook to invoke init after deserialization
      deferredPipelineProto.onLoaded = function () {
        if (oldDeferredOnLoaded) oldDeferredOnLoaded.call(this);
        for (var i = 0; i < this._flows.length; i++) {
          this._flows[i].init(this);
        }
        var info = {
          tag: this._tag,
          flows: this._flows
        };
        this.initialize(info);
      };

      // TODO: we mark it as type of any, because here we have many dynamic injected property @dumganhar
      mainFlowProto = MainFlow.prototype;
      mainFlowProto._ctor = function () {
        this._name = 0;
        this._priority = 0;
        this._tag = 0;
        this._stages = [];
      };
      mainFlowProto.init = function (pipeline) {
        for (var i = 0; i < this._stages.length; i++) {
          this._stages[i].init(pipeline);
        }
        var info = {
          name: this._name,
          priority: this._priority,
          tag: this._tag,
          stages: this._stages
        };
        this.initialize(info);
      };

      // TODO: we mark it as type of any, because here we have many dynamic injected property @dumganhar
      gbufferStageProto = GbufferStage.prototype;
      gbufferStageProto._ctor = function () {
        this._name = 0;
        this._priority = 0;
        this._tag = 0;
        this.renderQueues = [];
      };
      gbufferStageProto.init = function (pipeline) {
        var queues = [];
        for (var i = 0; i < this.renderQueues.length; i++) {
          // @ts-ignore
          queues.push(this.renderQueues[i].init());
        }
        var info = {
          name: this._name,
          priority: this._priority,
          tag: this._tag,
          renderQueues: queues
        };
        this.initialize(info);
      };

      // TODO: we mark it as type of any, because here we have many dynamic injected property @dumganhar
      lightingStageProto = LightingStage.prototype;
      lightingStageProto._ctor = function () {
        this._name = 0;
        this._priority = 0;
        this._tag = 0;
        this.renderQueues = [];
        this._deferredMaterial = null;
      };
      lightingStageProto.init = function (pipeline) {
        var queues = [];
        for (var i = 0; i < this.renderQueues.length; i++) {
          // @ts-ignore
          queues.push(this.renderQueues[i].init());
        }
        pipeline.pipelineSceneData.deferredLightingMaterial = this._deferredMaterial;
        var info = {
          name: this._name,
          priority: this._priority,
          tag: this._tag,
          renderQueues: queues
        };
        this.initialize(info);
      };

      // TODO: we mark it as type of any, because here we have many dynamic injected property @dumganhar
      bloomStageProto = BloomStage.prototype;
      bloomStageProto._ctor = function () {
        this._name = 0;
        this._priority = 0;
        this._tag = 0;
        this.renderQueues = [];
        this._bloomMaterial = null;
      };
      bloomStageProto.init = function (pipeline) {
        var queues = [];
        for (var i = 0; i < this.renderQueues.length; i++) {
          // @ts-ignore
          queues.push(this.renderQueues[i].init());
        }
        pipeline.pipelineSceneData.bloomMaterial = this._bloomMaterial;
        var info = {
          name: this._name,
          priority: this._priority,
          tag: this._tag,
          renderQueues: queues
        };
        this.initialize(info);
      };

      // TODO: we mark it as type of any, because here we have many dynamic injected property @dumganhar
      postProcessStageProto = PostProcessStage.prototype;
      postProcessStageProto._ctor = function () {
        this._name = 0;
        this._priority = 0;
        this._tag = 0;
        this.renderQueues = [];
        this._postProcessMaterial = null;
      };
      postProcessStageProto.init = function (pipeline) {
        var queues = [];
        for (var i = 0; i < this.renderQueues.length; i++) {
          // @ts-ignore
          queues.push(this.renderQueues[i].init());
        }
        pipeline.pipelineSceneData.postProcessMaterial = this._postProcessMaterial;
        var info = {
          name: this._name,
          priority: this._priority,
          tag: this._tag,
          renderQueues: queues
        };
        this.initialize(info);
      };

      // TODO: we mark it as type of any, because here we have many dynamic injected property @dumganhar
      reflectionProbeFlowProto = ReflectionProbeFlow.prototype;
      reflectionProbeFlowProto._ctor = function () {
        this._name = 0;
        this._priority = 0;
        this._tag = 0;
        this._stages = [];
      };
      reflectionProbeFlowProto.init = function (pipeline) {
        for (var i = 0; i < this._stages.length; i++) {
          this._stages[i].init(pipeline);
        }
        var info = {
          name: this._name,
          priority: this._priority,
          tag: this._tag,
          stages: this._stages
        };
        this.initialize(info);
      };

      // TODO: we mark it as type of any, because here we have many dynamic injected property @dumganhar
      reflectionProbeStage = ReflectionProbeStage.prototype;
      reflectionProbeStage._ctor = function () {
        this._name = 0;
        this._priority = 0;
        this._tag = 0;
        this.renderQueues = [];
      };
      reflectionProbeStage.init = function (pipeline) {
        var queues = [];
        for (var i = 0; i < this.renderQueues.length; i++) {
          // @ts-ignore
          queues.push(this.renderQueues[i].init());
        }
        var info = {
          name: this._name,
          priority: this._priority,
          tag: this._tag,
          renderQueues: queues
        };
        this.initialize(info);
      };
      RenderTextureConfig = (_dec = ccclass('RenderTextureConfig'), _dec2 = type(RenderTexture), _dec(_class = (_class2 = function RenderTextureConfig() {
        this.name = _initializer && _initializer();
        this.texture = _initializer2 && _initializer2();
      }, (_initializer = _applyDecoratedInitializer(_class2.prototype, "name", [serializable, editable], function () {
        return '';
      }), _initializer2 = _applyDecoratedInitializer(_class2.prototype, "texture", [_dec2], function () {
        return null;
      })), _class2)) || _class);
      (function (RenderQueueSortMode) {
        RenderQueueSortMode[RenderQueueSortMode["FRONT_TO_BACK"] = 0] = "FRONT_TO_BACK";
        RenderQueueSortMode[RenderQueueSortMode["BACK_TO_FRONT"] = 1] = "BACK_TO_FRONT";
      })(RenderQueueSortMode || _export("RenderQueueSortMode", RenderQueueSortMode = {}));
      ccenum(RenderQueueSortMode);
      _export("RenderQueueDesc", RenderQueueDesc = (_dec3 = type(RenderQueueSortMode), _dec4 = type([CCString]), (_class4 = /*#__PURE__*/function () {
        function RenderQueueDesc() {
          /**
          * @en Whether the render queue is a transparent queue
          * @zh 当前队列是否是半透明队列
          */
          this.isTransparent = _initializer3 && _initializer3();
          /**
           * @en The sort mode of the render queue
           * @zh 渲染队列的排序模式
           */
          this.sortMode = _initializer4 && _initializer4();
          /**
          * @en The stages using this queue
          * @zh 使用当前渲染队列的阶段列表
          */
          this.stages = _initializer5 && _initializer5();
          this.stages = [];
        }
        var _proto = RenderQueueDesc.prototype;
        _proto.init = function init() {
          return new nr.RenderQueueDesc(this.isTransparent, this.sortMode, this.stages);
        };
        return RenderQueueDesc;
      }(), (_initializer3 = _applyDecoratedInitializer(_class4.prototype, "isTransparent", [serializable, editable], function () {
        return false;
      }), _initializer4 = _applyDecoratedInitializer(_class4.prototype, "sortMode", [_dec3], function () {
        return RenderQueueSortMode.FRONT_TO_BACK;
      }), _initializer5 = _applyDecoratedInitializer(_class4.prototype, "stages", [_dec4], function () {
        return [];
      })), _class4)));
      proxyArrayAttribute = proxyArrayAttributeImpl;
      if (!OPEN_HARMONY) {
        // WORKAROUND: the proxy array getLength crashed on OH platform
        proxyArrayAttribute(RenderFlow.prototype, '_stages');
        proxyArrayAttribute(RenderPipeline.prototype, '_flows');
      }

      //-------------------- register types -------------------- 
      Material = jsb.Material;
      decors.patch_GbufferStage({
        GbufferStage: GbufferStage,
        RenderQueueDesc: RenderQueueDesc
      });
      decors.patch_LightingStage({
        LightingStage: LightingStage,
        RenderQueueDesc: RenderQueueDesc,
        Material: Material
      });
      decors.patch_BloomStage({
        BloomStage: BloomStage,
        Material: Material
      });
      decors.patch_PostProcessStage({
        PostProcessStage: PostProcessStage,
        Material: Material,
        RenderQueueDesc: RenderQueueDesc
      });
      decors.patch_ForwardStage({
        ForwardStage: ForwardStage,
        RenderQueueDesc: RenderQueueDesc
      });
      decors.patch_ShadowStage({
        ShadowStage: ShadowStage
      });
      decors.patch_ReflectionProbeStage({
        ReflectionProbeStage: ReflectionProbeStage
      });
      decors.patch_MainFlow({
        MainFlow: MainFlow
      });
      decors.patch_ForwardFlow({
        ForwardFlow: ForwardFlow
      });
      decors.patch_ShadowFlow({
        ShadowFlow: ShadowFlow
      });
      decors.patch_ReflectionProbeFlow({
        ReflectionProbeFlow: ReflectionProbeFlow
      });
      decors.patch_ForwardPipeline({
        ForwardPipeline: ForwardPipeline,
        RenderTextureConfig: RenderTextureConfig
      });
      decors.patch_DeferredPipeline({
        DeferredPipeline: DeferredPipeline,
        RenderTextureConfig: RenderTextureConfig
      });
      decors.patch_RenderQueueDesc({
        RenderQueueDesc: RenderQueueDesc,
        RenderQueueSortMode: RenderQueueSortMode,
        CCString: CCString
      });
      decors.patch_RenderStage({
        RenderStage: RenderStage
      });
      decors.patch_RenderFlow({
        RenderFlow: RenderFlow,
        RenderStage: RenderStage
      });
      decors.patch_cc_RenderPipeline({
        RenderPipeline: RenderPipeline,
        RenderFlow: RenderFlow
      });
    }
  };
});