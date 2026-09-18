System.register(['./node-event-bdeBGzxc.js', './index-DuJlV67f.js', './global-exports-h5aS7I8G.js', './system-info-DPlhJ1GK.js', './prefab-CPcDRscV.js', './layers-YjzJ_euR.js', './find-DruSecV1.js', './asset.jsb-BaKWAoNp.js', './decorators-slbsje9p.js', './touch-DooqNo90.js', './asset-enum-TZuqglRl.js', './index.jsb-D91V585t.js', './device-DYzS-TSw.js', './pipeline-sub-state.jsb-BJuV4LAv.js'], (function (exports) {
    'use strict';
    var _applyDecoratedDescriptor, Component, NodeEventType, v2, ccclass, type, disallowMultiple, applyDecoratedInitializer, Vec2, serializable, cclegacy, CCBoolean, Node, TransformBit, TRANSFORM_ON;
    return {
        setters: [function (module) {
            _applyDecoratedDescriptor = module._;
            Component = module.C;
            NodeEventType = module.N;
        }, function (module) {
            v2 = module.v;
            ccclass = module.c;
            type = module.t;
            disallowMultiple = module.d;
            applyDecoratedInitializer = module.a;
            Vec2 = module.V;
            serializable = module.s;
        }, function (module) {
            cclegacy = module.c;
        }, function (module) {
            CCBoolean = module.C;
        }, function (module) {
            Node = module.N;
            TransformBit = module.T;
            TRANSFORM_ON = module.a;
        }, null, null, null, null, null, null, null, null, null],
        execute: (function () {

            var _dec, _dec2, _dec3, _class, _class2, _initializer, _initializer2;
            const tempVec2 = v2();
            var SkewType;
            (function (SkewType) {
              SkewType[SkewType["NONE"] = 0] = "NONE";
              SkewType[SkewType["STANDARD"] = 1] = "STANDARD";
              SkewType[SkewType["ROTATIONAL"] = 2] = "ROTATIONAL";
            })(SkewType || (SkewType = {}));
            let UISkew = exports("UISkew", (_dec = ccclass('cc.UISkew'), _dec2 = type(CCBoolean), _dec3 = type(Vec2), _dec(_class = disallowMultiple(_class = (_class2 = class UISkew extends Component {
              constructor() {
                super();
                this._skew = _initializer && _initializer();
                this._rotational = _initializer2 && _initializer2();
                this._skewEnabled = false;
              }
              isSkewEnabled() {
                return this._skewEnabled;
              }
              get rotational() {
                return this._rotational;
              }
              set rotational(value) {
                this._rotational = value;
                if (this._skewEnabled) {
                  this._updateNodeTransformFlags();
                }
              }
              __preload() {
                this.node._uiProps._uiSkewComp = this;
                {
                  this.node._setSkew(this._skew);
                }
              }
              onEnable() {
                this._skewEnabled = true;
                Node._incSkewCompCount();
                this._syncNative(true);
                this._updateNodeTransformFlags();
              }
              onDisable() {
                this._skewEnabled = false;
                Node._decSkewCompCount();
                this._syncNative(false);
                this._updateNodeTransformFlags();
              }
              onDestroy() {
                this._skewEnabled = false;
                this._syncNative(false);
                this.node._uiProps._uiSkewComp = null;
                this._updateNodeTransformFlags();
              }
              _syncNative(enabled) {
                {
                  const node = this.node;
                  if (enabled) {
                    node._skewType = this._rotational ? SkewType.ROTATIONAL : SkewType.STANDARD;
                  } else {
                    node._skewType = SkewType.NONE;
                  }
                }
              }
              get x() {
                return this._skew.x;
              }
              set x(v) {
                this._skew.x = v;
                {
                  this.node._setSkewX(v);
                }
                if (this._skewEnabled) {
                  this._updateNodeTransformFlags();
                }
              }
              get y() {
                return this._skew.y;
              }
              set y(v) {
                this._skew.y = v;
                {
                  this.node._setSkewY(v);
                }
                if (this._skewEnabled) {
                  this._updateNodeTransformFlags();
                }
              }
              get skew() {
                return this._skew;
              }
              set skew(value) {
                this.setSkew(value);
              }
              setSkew(xOrVec2, y) {
                const v = this._skew;
                if (typeof xOrVec2 === 'number') {
                  tempVec2.set(xOrVec2, y);
                } else {
                  Vec2.copy(tempVec2, xOrVec2);
                }
                if (Vec2.equals(v, tempVec2)) return;
                v.set(tempVec2);
                {
                  this.node._setSkew(v);
                }
                if (this._skewEnabled) {
                  this._updateNodeTransformFlags();
                }
              }
              getSkew(out) {
                if (!out) out = new Vec2();
                return out.set(this._skew);
              }
              _updateNodeTransformFlags() {
                const node = this.node;
                node.invalidateChildren(TransformBit.SKEW);
                if (node._eventMask & TRANSFORM_ON) {
                  node.emit(NodeEventType.TRANSFORM_CHANGED, TransformBit.SKEW);
                }
              }
            }, (_initializer = applyDecoratedInitializer(_class2.prototype, "_skew", [serializable], function () {
              return v2();
            }), _initializer2 = applyDecoratedInitializer(_class2.prototype, "_rotational", [serializable], function () {
              return false;
            }), _applyDecoratedDescriptor(_class2.prototype, "rotational", [_dec2], Object.getOwnPropertyDescriptor(_class2.prototype, "rotational"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "skew", [_dec3], Object.getOwnPropertyDescriptor(_class2.prototype, "skew"), _class2.prototype)), _class2)) || _class) || _class));
            cclegacy.UISkew = UISkew;

        })
    };
}));
