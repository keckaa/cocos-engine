System.register(['./sorting-layers-CC2tE0Mf.js', './node-event-bdeBGzxc.js', './index-DuJlV67f.js', './global-exports-h5aS7I8G.js', './system-info-DPlhJ1GK.js', './director-C7LA2CyA.js', './scene-asset.jsb-DPwy4RPu.js', './decorators-slbsje9p.js', './asset.jsb-BaKWAoNp.js', './prefab-CPcDRscV.js', './layers-YjzJ_euR.js', './touch-DooqNo90.js', './asset-enum-TZuqglRl.js', './index.jsb-D91V585t.js', './device-DYzS-TSw.js', './pipeline-sub-state.jsb-BJuV4LAv.js', './find-DruSecV1.js', './builtin-res-mgr.jsb-DI_DxWAn.js', './deprecated-DBFjT-9T.js', './index.jsb-D7uXUWox.js', './define-BElxFVlb.js'], (function (exports) {
    'use strict';
    var SortingLayers, _applyDecoratedDescriptor, Component, ccclass, type, disallowMultiple, applyDecoratedInitializer, clamp, serializable, warnID;
    return {
        setters: [function (module) {
            SortingLayers = module.S;
            exports("SortingLayers", module.S);
        }, function (module) {
            _applyDecoratedDescriptor = module._;
            Component = module.C;
        }, function (module) {
            ccclass = module.c;
            type = module.t;
            disallowMultiple = module.d;
            applyDecoratedInitializer = module.a;
            clamp = module.b;
            serializable = module.s;
        }, null, function (module) {
            warnID = module.w;
        }, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
        execute: (function () {

            var _dec, _dec2, _class, _class2, _initializer, _initializer2;
            const MAX_INT16 = (1 << 15) - 1;
            const MIN_INT16 = -1 << 15;
            let Sorting = exports("Sorting", (_dec = ccclass('cc.Sorting'), _dec2 = type(SortingLayers.Enum), _dec(_class = disallowMultiple(_class = (_class2 = class Sorting extends Component {
              constructor() {
                super();
                this._sortingLayer = _initializer && _initializer();
                this._sortingOrder = _initializer2 && _initializer2();
                this._modelRenderer = null;
              }
              get sortingLayer() {
                return this._sortingLayer;
              }
              set sortingLayer(val) {
                if (val === this._sortingLayer || !SortingLayers.isLayerValid(val)) return;
                this._sortingLayer = val;
                this._updateSortingPriority();
              }
              get sortingOrder() {
                return this._sortingOrder;
              }
              set sortingOrder(val) {
                if (val === this._sortingOrder) return;
                this._sortingOrder = clamp(val, MIN_INT16, MAX_INT16);
                this._updateSortingPriority();
              }
              __preload() {
                this._modelRenderer = this.getComponent('cc.ModelRenderer');
                if (!this._modelRenderer) {
                  warnID(16301, this.node.name);
                }
                this._updateSortingPriority();
              }
              _updateSortingPriority() {
                const sortingLayerValue = SortingLayers.getLayerIndex(this._sortingLayer);
                const sortingPriority = SortingLayers.getSortingPriority(sortingLayerValue, this._sortingOrder);
                if (this._modelRenderer && this._modelRenderer.isValid) {
                  this._modelRenderer.priority = sortingPriority;
                }
              }
            }, (_applyDecoratedDescriptor(_class2.prototype, "sortingLayer", [_dec2], Object.getOwnPropertyDescriptor(_class2.prototype, "sortingLayer"), _class2.prototype), _initializer = applyDecoratedInitializer(_class2.prototype, "_sortingLayer", [serializable], function () {
              return SortingLayers.Enum.default;
            }), _initializer2 = applyDecoratedInitializer(_class2.prototype, "_sortingOrder", [serializable], function () {
              return 0;
            })), _class2)) || _class) || _class));

        })
    };
}));
