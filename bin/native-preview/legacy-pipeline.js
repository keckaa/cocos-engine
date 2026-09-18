System.register(['./global-exports-h5aS7I8G.js', './index-DuJlV67f.js', './decorators-slbsje9p.js', './system-info-DPlhJ1GK.js', './render-texture.jsb-BSaEQkqH.js', './asset-enum-TZuqglRl.js', './index.jsb-D91V585t.js', './device-DYzS-TSw.js', './pipeline-sub-state.jsb-BJuV4LAv.js', './asset.jsb-BaKWAoNp.js'], (function (exports) {
    'use strict';
    var legacyCC, ccclass, type, applyDecoratedInitializer, serializable, patch_GbufferStage, patch_LightingStage, patch_BloomStage, patch_PostProcessStage, patch_ForwardStage, patch_ShadowStage, patch_ReflectionProbeStage, patch_MainFlow, patch_ForwardFlow, patch_ShadowFlow, patch_ReflectionProbeFlow, patch_ForwardPipeline, patch_DeferredPipeline, patch_RenderQueueDesc, patch_RenderStage, patch_RenderFlow, patch_cc_RenderPipeline, ccenum, CCString, RenderTexture;
    return {
        setters: [function (module) {
            legacyCC = module.l;
        }, function (module) {
            ccclass = module.c;
            type = module.t;
            applyDecoratedInitializer = module.a;
            serializable = module.s;
        }, function (module) {
            patch_GbufferStage = module.d;
            patch_LightingStage = module.e;
            patch_BloomStage = module.f;
            patch_PostProcessStage = module.g;
            patch_ForwardStage = module.h;
            patch_ShadowStage = module.i;
            patch_ReflectionProbeStage = module.j;
            patch_MainFlow = module.k;
            patch_ForwardFlow = module.l;
            patch_ShadowFlow = module.m;
            patch_ReflectionProbeFlow = module.n;
            patch_ForwardPipeline = module.o;
            patch_DeferredPipeline = module.q;
            patch_RenderQueueDesc = module.r;
            patch_RenderStage = module.s;
            patch_RenderFlow = module.t;
            patch_cc_RenderPipeline = module.u;
        }, function (module) {
            ccenum = module.q;
            CCString = module.b;
        }, function (module) {
            RenderTexture = module.R;
        }, null, null, null, null, null],
        execute: (function () {

            exports("createDefaultPipeline", createDefaultPipeline);

            var _dec, _dec2, _class, _class2, _initializer, _initializer2, _dec3, _dec4, _class4, _initializer3, _initializer4, _initializer5;
            function createDefaultPipeline() {
              const rppl = new ForwardPipeline();
              if (!window.oh) {
                rppl.initialize({
                  flows: []
                });
              }
              return rppl;
            }
            const ForwardPipeline = exports("ForwardPipeline", nr.ForwardPipeline);
            const ForwardFlow = exports("ForwardFlow", nr.ForwardFlow);
            const ShadowFlow = exports("ShadowFlow", nr.ShadowFlow);
            const ForwardStage = exports("ForwardStage", nr.ForwardStage);
            const ShadowStage = exports("ShadowStage", nr.ShadowStage);
            const DeferredPipeline = exports("DeferredPipeline", nr.DeferredPipeline);
            const MainFlow = exports("MainFlow", nr.MainFlow);
            const LightingStage = exports("LightingStage", nr.LightingStage);
            const PostProcessStage = exports("PostProcessStage", nr.PostProcessStage);
            const GbufferStage = exports("GbufferStage", nr.GbufferStage);
            const BloomStage = exports("BloomStage", nr.BloomStage);
            const ReflectionProbeFlow = exports("ReflectionProbeFlow", nr.ReflectionProbeFlow);
            const ReflectionProbeStage = exports("ReflectionProbeStage", nr.ReflectionProbeStage);
            const RenderPipeline = exports("RenderPipeline", nr.RenderPipeline);
            const RenderFlow = exports("RenderFlow", nr.RenderFlow);
            const RenderStage = exports("RenderStage", nr.RenderStage);
            legacyCC.RenderFlow = RenderFlow;
            legacyCC.RenderStage = RenderStage;
            legacyCC.RenderPipeline = RenderPipeline;
            const forwardPipelineProto = ForwardPipeline.prototype;
            forwardPipelineProto._ctor = function () {
              this._tag = 0;
              this._flows = [];
            };
            forwardPipelineProto.init = function () {
              for (let i = 0; i < this._flows.length; i++) {
                this._flows[i].init(this);
              }
              const info = {
                tag: this._tag,
                flows: this._flows
              };
              this.initialize(info);
            };
            const oldForwardOnLoaded = forwardPipelineProto.onLoaded;
            forwardPipelineProto.onLoaded = function () {
              if (oldForwardOnLoaded) oldForwardOnLoaded.call(this);
              for (let i = 0; i < this._flows.length; i++) {
                this._flows[i].init(this);
              }
              const info = {
                tag: this._tag,
                flows: this._flows
              };
              this.initialize(info);
            };
            const forwardFlowProto = ForwardFlow.prototype;
            forwardFlowProto._ctor = function () {
              this._name = 0;
              this._priority = 0;
              this._tag = 0;
              this._stages = [];
            };
            forwardFlowProto.init = function (pipeline) {
              for (let i = 0; i < this._stages.length; i++) {
                this._stages[i].init(pipeline);
              }
              const info = {
                name: this._name,
                priority: this._priority,
                tag: this._tag,
                stages: this._stages
              };
              this.initialize(info);
            };
            const shadowFlowProto = ShadowFlow.prototype;
            shadowFlowProto._ctor = function () {
              this._name = 0;
              this._priority = 0;
              this._tag = 0;
              this._stages = [];
            };
            shadowFlowProto.init = function (pipeline) {
              for (let i = 0; i < this._stages.length; i++) {
                this._stages[i].init(pipeline);
              }
              const info = {
                name: this._name,
                priority: this._priority,
                tag: this._tag,
                stages: this._stages
              };
              this.initialize(info);
            };
            const forwardStageProto = ForwardStage.prototype;
            forwardStageProto._ctor = function () {
              this._name = 0;
              this._priority = 0;
              this._tag = 0;
              this.renderQueues = [];
            };
            forwardStageProto.init = function (pipeline) {
              const queues = [];
              for (let i = 0; i < this.renderQueues.length; i++) {
                queues.push(this.renderQueues[i].init());
              }
              const info = {
                name: this._name,
                priority: this._priority,
                tag: this._tag,
                renderQueues: queues
              };
              this.initialize(info);
            };
            const shadowStageProto = ShadowStage.prototype;
            shadowStageProto._ctor = function () {
              this._name = 0;
              this._priority = 0;
              this._tag = 0;
            };
            shadowStageProto.init = function (pipeline) {
              const info = {
                name: this._name,
                priority: this._priority,
                tag: this._tag,
                renderQueues: []
              };
              this.initialize(info);
            };
            const deferredPipelineProto = DeferredPipeline.prototype;
            deferredPipelineProto._ctor = function () {
              this._tag = 0;
              this._flows = [];
              this.renderTextures = [];
              this.materials = [];
            };
            const oldDeferredOnLoaded = deferredPipelineProto.onLoaded;
            deferredPipelineProto.onLoaded = function () {
              if (oldDeferredOnLoaded) oldDeferredOnLoaded.call(this);
              for (let i = 0; i < this._flows.length; i++) {
                this._flows[i].init(this);
              }
              let info = {
                tag: this._tag,
                flows: this._flows
              };
              this.initialize(info);
            };
            const mainFlowProto = MainFlow.prototype;
            mainFlowProto._ctor = function () {
              this._name = 0;
              this._priority = 0;
              this._tag = 0;
              this._stages = [];
            };
            mainFlowProto.init = function (pipeline) {
              for (let i = 0; i < this._stages.length; i++) {
                this._stages[i].init(pipeline);
              }
              const info = {
                name: this._name,
                priority: this._priority,
                tag: this._tag,
                stages: this._stages
              };
              this.initialize(info);
            };
            const gbufferStageProto = GbufferStage.prototype;
            gbufferStageProto._ctor = function () {
              this._name = 0;
              this._priority = 0;
              this._tag = 0;
              this.renderQueues = [];
            };
            gbufferStageProto.init = function (pipeline) {
              const queues = [];
              for (let i = 0; i < this.renderQueues.length; i++) {
                queues.push(this.renderQueues[i].init());
              }
              const info = {
                name: this._name,
                priority: this._priority,
                tag: this._tag,
                renderQueues: queues
              };
              this.initialize(info);
            };
            const lightingStageProto = LightingStage.prototype;
            lightingStageProto._ctor = function () {
              this._name = 0;
              this._priority = 0;
              this._tag = 0;
              this.renderQueues = [];
              this._deferredMaterial = null;
            };
            lightingStageProto.init = function (pipeline) {
              const queues = [];
              for (let i = 0; i < this.renderQueues.length; i++) {
                queues.push(this.renderQueues[i].init());
              }
              pipeline.pipelineSceneData.deferredLightingMaterial = this._deferredMaterial;
              const info = {
                name: this._name,
                priority: this._priority,
                tag: this._tag,
                renderQueues: queues
              };
              this.initialize(info);
            };
            const bloomStageProto = BloomStage.prototype;
            bloomStageProto._ctor = function () {
              this._name = 0;
              this._priority = 0;
              this._tag = 0;
              this.renderQueues = [];
              this._bloomMaterial = null;
            };
            bloomStageProto.init = function (pipeline) {
              const queues = [];
              for (let i = 0; i < this.renderQueues.length; i++) {
                queues.push(this.renderQueues[i].init());
              }
              pipeline.pipelineSceneData.bloomMaterial = this._bloomMaterial;
              const info = {
                name: this._name,
                priority: this._priority,
                tag: this._tag,
                renderQueues: queues
              };
              this.initialize(info);
            };
            const postProcessStageProto = PostProcessStage.prototype;
            postProcessStageProto._ctor = function () {
              this._name = 0;
              this._priority = 0;
              this._tag = 0;
              this.renderQueues = [];
              this._postProcessMaterial = null;
            };
            postProcessStageProto.init = function (pipeline) {
              const queues = [];
              for (let i = 0; i < this.renderQueues.length; i++) {
                queues.push(this.renderQueues[i].init());
              }
              pipeline.pipelineSceneData.postProcessMaterial = this._postProcessMaterial;
              const info = {
                name: this._name,
                priority: this._priority,
                tag: this._tag,
                renderQueues: queues
              };
              this.initialize(info);
            };
            const reflectionProbeFlowProto = ReflectionProbeFlow.prototype;
            reflectionProbeFlowProto._ctor = function () {
              this._name = 0;
              this._priority = 0;
              this._tag = 0;
              this._stages = [];
            };
            reflectionProbeFlowProto.init = function (pipeline) {
              for (let i = 0; i < this._stages.length; i++) {
                this._stages[i].init(pipeline);
              }
              const info = {
                name: this._name,
                priority: this._priority,
                tag: this._tag,
                stages: this._stages
              };
              this.initialize(info);
            };
            const reflectionProbeStage = ReflectionProbeStage.prototype;
            reflectionProbeStage._ctor = function () {
              this._name = 0;
              this._priority = 0;
              this._tag = 0;
              this.renderQueues = [];
            };
            reflectionProbeStage.init = function (pipeline) {
              const queues = [];
              for (let i = 0; i < this.renderQueues.length; i++) {
                queues.push(this.renderQueues[i].init());
              }
              const info = {
                name: this._name,
                priority: this._priority,
                tag: this._tag,
                renderQueues: queues
              };
              this.initialize(info);
            };
            let RenderTextureConfig = (_dec = ccclass('RenderTextureConfig'), _dec2 = type(RenderTexture), _dec(_class = (_class2 = class RenderTextureConfig {
              constructor() {
                this.name = _initializer && _initializer();
                this.texture = _initializer2 && _initializer2();
              }
            }, (_initializer = applyDecoratedInitializer(_class2.prototype, "name", [serializable], function () {
              return '';
            }), _initializer2 = applyDecoratedInitializer(_class2.prototype, "texture", [_dec2], function () {
              return null;
            })), _class2)) || _class);
            let RenderQueueSortMode; exports("RenderQueueSortMode", RenderQueueSortMode);
            (function (RenderQueueSortMode) {
              RenderQueueSortMode[RenderQueueSortMode["FRONT_TO_BACK"] = 0] = "FRONT_TO_BACK";
              RenderQueueSortMode[RenderQueueSortMode["BACK_TO_FRONT"] = 1] = "BACK_TO_FRONT";
            })(RenderQueueSortMode || (exports("RenderQueueSortMode", RenderQueueSortMode = {})));
            ccenum(RenderQueueSortMode);
            let RenderQueueDesc = exports("RenderQueueDesc", (_dec3 = type(RenderQueueSortMode), _dec4 = type([CCString]), (_class4 = class RenderQueueDesc {
              constructor() {
                this.isTransparent = _initializer3 && _initializer3();
                this.sortMode = _initializer4 && _initializer4();
                this.stages = _initializer5 && _initializer5();
                this.stages = [];
              }
              init() {
                return new nr.RenderQueueDesc(this.isTransparent, this.sortMode, this.stages);
              }
            }, (_initializer3 = applyDecoratedInitializer(_class4.prototype, "isTransparent", [serializable], function () {
              return false;
            }), _initializer4 = applyDecoratedInitializer(_class4.prototype, "sortMode", [_dec3], function () {
              return RenderQueueSortMode.FRONT_TO_BACK;
            }), _initializer5 = applyDecoratedInitializer(_class4.prototype, "stages", [_dec4], function () {
              return [];
            })), _class4)));
            function proxyArrayAttributeImpl(proto, attr) {
              const proxyTarget = `_${attr}_target`;
              let arrayProxy = (self, targetArrayAttr) => {
                return new Proxy(self[targetArrayAttr], {
                  get(targetArray, prop, receiver) {
                    return Reflect.get(targetArray, prop, receiver);
                  },
                  set(targetArray, prop, receiver) {
                    const ret = Reflect.set(targetArray, prop, receiver);
                    self[targetArrayAttr] = targetArray;
                    return ret;
                  }
                });
              };
              Object.defineProperty(proto, attr, {
                configurable: true,
                enumerable: true,
                get: function () {
                  this[proxyTarget] || (this[proxyTarget] = []);
                  return arrayProxy(this, proxyTarget);
                },
                set: function (v) {
                  this[proxyTarget] = v;
                }
              });
            }
            let proxyArrayAttribute = proxyArrayAttributeImpl;
            {
              proxyArrayAttribute(RenderFlow.prototype, '_stages');
              proxyArrayAttribute(RenderPipeline.prototype, '_flows');
            }
            const Material = jsb.Material;
            patch_GbufferStage({
              GbufferStage,
              RenderQueueDesc
            });
            patch_LightingStage({
              LightingStage,
              RenderQueueDesc,
              Material
            });
            patch_BloomStage({
              BloomStage,
              Material
            });
            patch_PostProcessStage({
              PostProcessStage,
              Material,
              RenderQueueDesc
            });
            patch_ForwardStage({
              ForwardStage,
              RenderQueueDesc
            });
            patch_ShadowStage({
              ShadowStage
            });
            patch_ReflectionProbeStage({
              ReflectionProbeStage
            });
            patch_MainFlow({
              MainFlow
            });
            patch_ForwardFlow({
              ForwardFlow
            });
            patch_ShadowFlow({
              ShadowFlow
            });
            patch_ReflectionProbeFlow({
              ReflectionProbeFlow
            });
            patch_ForwardPipeline({
              ForwardPipeline,
              RenderTextureConfig
            });
            patch_DeferredPipeline({
              DeferredPipeline,
              RenderTextureConfig
            });
            patch_RenderQueueDesc({
              RenderQueueDesc,
              RenderQueueSortMode,
              CCString
            });
            patch_RenderStage({
              RenderStage
            });
            patch_RenderFlow({
              RenderFlow,
              RenderStage
            });
            patch_cc_RenderPipeline({
              RenderPipeline,
              RenderFlow
            });

            var legacy_rendering = /*#__PURE__*/Object.freeze({
                __proto__: null,
                BloomStage: BloomStage,
                DeferredPipeline: DeferredPipeline,
                ForwardFlow: ForwardFlow,
                ForwardPipeline: ForwardPipeline,
                ForwardStage: ForwardStage,
                GbufferStage: GbufferStage,
                LightingStage: LightingStage,
                MainFlow: MainFlow,
                PostProcessStage: PostProcessStage,
                ReflectionProbeFlow: ReflectionProbeFlow,
                ReflectionProbeStage: ReflectionProbeStage,
                RenderFlow: RenderFlow,
                RenderPipeline: RenderPipeline,
                RenderQueueDesc: RenderQueueDesc,
                get RenderQueueSortMode () { return RenderQueueSortMode; },
                RenderStage: RenderStage,
                ShadowFlow: ShadowFlow,
                ShadowStage: ShadowStage,
                createDefaultPipeline: createDefaultPipeline
            });

            legacyCC.legacy_rendering = legacy_rendering;

        })
    };
}));
