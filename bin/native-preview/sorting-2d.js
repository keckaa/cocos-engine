System.register(['./sorting-layers-CC2tE0Mf.js', './node-event-bdeBGzxc.js', './index-DuJlV67f.js', './global-exports-h5aS7I8G.js', './system-info-DPlhJ1GK.js', './ui-renderer-Cz5uOuyO.js', './batcher-2d-BVtbW9RS.js', './director-C7LA2CyA.js', './scene-asset.jsb-DPwy4RPu.js', './decorators-slbsje9p.js', './asset.jsb-BaKWAoNp.js', './prefab-CPcDRscV.js', './layers-YjzJ_euR.js', './touch-DooqNo90.js', './asset-enum-TZuqglRl.js', './index.jsb-D91V585t.js', './device-DYzS-TSw.js', './pipeline-sub-state.jsb-BJuV4LAv.js', './find-DruSecV1.js', './builtin-res-mgr.jsb-DI_DxWAn.js', './deprecated-DBFjT-9T.js', './index.jsb-D7uXUWox.js', './define-BElxFVlb.js', './rendering-sub-mesh.jsb-DBGdHOi2.js', './render-texture.jsb-BSaEQkqH.js', './murmurhash2_gc-CyPc09FF.js', './renderer-D6GBU838.js', './deprecated-DSPG3jOD.js', './cached-array-YfLDnUmz.js'], (function (exports) {
    'use strict';
    var SortingLayers, _applyDecoratedDescriptor, Component, ccclass, type, disallowMultiple, applyDecoratedInitializer, requireComponent, clamp, serializable, warnID, UIRenderer, _setSorting2DCount;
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
            requireComponent = module.r;
            clamp = module.b;
            serializable = module.s;
        }, null, function (module) {
            warnID = module.w;
        }, function (module) {
            UIRenderer = module.U;
        }, function (module) {
            _setSorting2DCount = module._;
        }, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
        execute: (function () {

            var _dec, _dec2, _dec3, _class, _class2, _initializer, _initializer2;
            const MAX_INT16 = (1 << 15) - 1;
            const MIN_INT16 = -1 << 15;
            let sorting2DCount = 0;
            let Sorting2D = exports("Sorting2D", (_dec = ccclass('cc.Sorting2D'), _dec2 = requireComponent(UIRenderer), _dec3 = type(SortingLayers.Enum), _dec(_class = disallowMultiple(_class = _dec2(_class = (_class2 = class Sorting2D extends Component {
              constructor() {
                super();
                this._isSorting2DEnabled = false;
                this._sortingLayer = _initializer && _initializer();
                this._sortingOrder = _initializer2 && _initializer2();
                this._uiRenderer = null;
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
                this._uiRenderer = this.getComponent(UIRenderer);
                if (!this._uiRenderer) {
                  warnID(16300, this.node.name);
                }
              }
              onEnable() {
                this._isSorting2DEnabled = true;
                this._updateSortingPriority();
                ++sorting2DCount;
                _setSorting2DCount(sorting2DCount);
              }
              onDisable() {
                this._isSorting2DEnabled = false;
                this._updateSortingPriority();
                --sorting2DCount;
                _setSorting2DCount(sorting2DCount);
              }
              _updateSortingPriority() {
                const uiRenderer = this._uiRenderer;
                if (uiRenderer && uiRenderer.isValid) {
                  if (this._isSorting2DEnabled) {
                    const sortingLayerValue = SortingLayers.getLayerIndex(this._sortingLayer);
                    const sortingPriority = SortingLayers.getSortingPriority(sortingLayerValue, this._sortingOrder);
                    uiRenderer.priority = sortingPriority;
                  } else {
                    uiRenderer.priority = SortingLayers.getDefaultPriority();
                  }
                }
              }
            }, (_applyDecoratedDescriptor(_class2.prototype, "sortingLayer", [_dec3], Object.getOwnPropertyDescriptor(_class2.prototype, "sortingLayer"), _class2.prototype), _initializer = applyDecoratedInitializer(_class2.prototype, "_sortingLayer", [serializable], function () {
              return SortingLayers.Enum.default;
            }), _initializer2 = applyDecoratedInitializer(_class2.prototype, "_sortingOrder", [serializable], function () {
              return 0;
            })), _class2)) || _class) || _class) || _class));

        })
    };
}));
