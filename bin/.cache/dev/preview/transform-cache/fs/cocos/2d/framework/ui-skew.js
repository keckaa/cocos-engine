System.register("q-bundled:///fs/cocos/2d/framework/ui-skew.js", ["../../../../virtual/internal%253Aconstants.js", "../../core/data/decorators/index.js", "../../scene-graph/component.js", "../../core/index.js", "../../scene-graph/index.js", "../../scene-graph/node.js"], function (_export, _context) {
  "use strict";

  var JSB, ccclass, disallowMultiple, displayOrder, executeInEditMode, menu, serializable, type, Component, CCBoolean, cclegacy, v2, Vec2, NodeEventType, TransformBit, TRANSFORM_ON, Node, _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _class, _class2, _initializer, _initializer2, tempVec2, SkewType, UISkew;
  function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
  function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
  function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }
  function _inheritsLoose(subClass, superClass) { subClass.prototype = Object.create(superClass.prototype); subClass.prototype.constructor = subClass; _setPrototypeOf(subClass, superClass); }
  function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }
  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }
  function _applyDecoratedInitializer(target, property, decorators, initializer) {
    return decorators.slice().reverse().reduce(function (decoratedInitializer, decorator) {
      return decorator(target, property, decoratedInitializer) || decoratedInitializer;
    }, initializer);
  }
  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }
  return {
    setters: [function (_virtualInternal253AconstantsJs) {
      JSB = _virtualInternal253AconstantsJs.JSB;
    }, function (_coreDataDecoratorsIndexJs) {
      ccclass = _coreDataDecoratorsIndexJs.ccclass;
      disallowMultiple = _coreDataDecoratorsIndexJs.disallowMultiple;
      displayOrder = _coreDataDecoratorsIndexJs.displayOrder;
      executeInEditMode = _coreDataDecoratorsIndexJs.executeInEditMode;
      menu = _coreDataDecoratorsIndexJs.menu;
      serializable = _coreDataDecoratorsIndexJs.serializable;
      type = _coreDataDecoratorsIndexJs.type;
    }, function (_sceneGraphComponentJs) {
      Component = _sceneGraphComponentJs.Component;
    }, function (_coreIndexJs) {
      CCBoolean = _coreIndexJs.CCBoolean;
      cclegacy = _coreIndexJs.cclegacy;
      v2 = _coreIndexJs.v2;
      Vec2 = _coreIndexJs.Vec2;
    }, function (_sceneGraphIndexJs) {
      NodeEventType = _sceneGraphIndexJs.NodeEventType;
      TransformBit = _sceneGraphIndexJs.TransformBit;
    }, function (_sceneGraphNodeJs) {
      TRANSFORM_ON = _sceneGraphNodeJs.TRANSFORM_ON;
      Node = _sceneGraphNodeJs.Node;
    }],
    execute: function () {
      tempVec2 = v2();
      (function (SkewType) {
        SkewType[SkewType["NONE"] = 0] = "NONE";
        SkewType[SkewType["STANDARD"] = 1] = "STANDARD";
        SkewType[SkewType["ROTATIONAL"] = 2] = "ROTATIONAL";
      })(SkewType || (SkewType = {}));
      _export("UISkew", UISkew = (_dec = ccclass('cc.UISkew'), _dec2 = menu('UI/UISkew'), _dec3 = displayOrder(0), _dec4 = type(CCBoolean), _dec5 = displayOrder(1), _dec6 = type(Vec2), _dec(_class = _dec2(_class = disallowMultiple(_class = executeInEditMode(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(UISkew, _Component);
        function UISkew() {
          var _this;
          _this = _Component.call(this) || this;
          _this._skew = _initializer && _initializer();
          _this._rotational = _initializer2 && _initializer2();
          // FIXME(cjh): I added this property instead of `Component.enabled` since I found that
          // When in UISkew.onDisable callback, `this.enabled` may still be true.
          _this._skewEnabled = false;
          return _this;
        }

        /**
         * @engineInternal
         * @mangle
         */
        var _proto = UISkew.prototype;
        _proto.isSkewEnabled = function isSkewEnabled() {
          return this._skewEnabled;
        };
        _proto.__preload = function __preload() {
          this.node._uiProps._uiSkewComp = this;
          if (JSB) {
            this.node._setSkew(this._skew);
          }
        };
        _proto.onEnable = function onEnable() {
          this._skewEnabled = true;
          Node._incSkewCompCount();
          this._syncNative(true);
          this._updateNodeTransformFlags();
        };
        _proto.onDisable = function onDisable() {
          this._skewEnabled = false;
          Node._decSkewCompCount();
          this._syncNative(false);
          this._updateNodeTransformFlags();
        };
        _proto.onDestroy = function onDestroy() {
          this._skewEnabled = false;
          this._syncNative(false);
          this.node._uiProps._uiSkewComp = null;
          this._updateNodeTransformFlags();
        };
        _proto._syncNative = function _syncNative(enabled) {
          if (JSB) {
            var node = this.node;
            if (enabled) {
              node._skewType = this._rotational ? SkewType.ROTATIONAL : SkewType.STANDARD;
            } else {
              node._skewType = SkewType.NONE;
            }
          }
        }

        /**
         * @en Gets the skew on x axis. Unit is degree.
         * @zh 获取 X 轴斜切角度。
         */;
        _proto.setSkew = function setSkew(xOrVec2, y) {
          var v = this._skew;
          if (typeof xOrVec2 === 'number') {
            tempVec2.set(xOrVec2, y);
          } else {
            Vec2.copy(tempVec2, xOrVec2);
          }
          if (Vec2.equals(v, tempVec2)) return;
          v.set(tempVec2);
          if (JSB) {
            this.node._setSkew(v);
          }
          if (this._skewEnabled) {
            this._updateNodeTransformFlags();
          }
        }

        /**
         * @en Copies and returns the skew value of the node.
         * @zh 拷贝节点斜切角度值并返回。
         * @returns @en The skew value of the node. @zh 节点斜切角度。
         */;
        _proto.getSkew = function getSkew(out) {
          if (!out) out = new Vec2();
          return out.set(this._skew);
        };
        _proto._updateNodeTransformFlags = function _updateNodeTransformFlags() {
          var node = this.node;
          node.invalidateChildren(TransformBit.SKEW);
          if (node._eventMask & TRANSFORM_ON) {
            node.emit(NodeEventType.TRANSFORM_CHANGED, TransformBit.SKEW);
          }
        };
        _createClass(UISkew, [{
          key: "rotational",
          get: function get() {
            return this._rotational;
          },
          set: function set(value) {
            this._rotational = value;
            if (this._skewEnabled) {
              this._updateNodeTransformFlags();
            }
          }
        }, {
          key: "x",
          get: function get() {
            return this._skew.x;
          }

          /**
           * @en Sets the skew on x axis. Unit is degree.
           * @zh 设置 X 轴斜切角度。
           */,
          set: function set(v) {
            this._skew.x = v;
            if (JSB) {
              this.node._setSkewX(v);
            }
            if (this._skewEnabled) {
              this._updateNodeTransformFlags();
            }
          }

          /**
           * @en Gets the skew on y axis. Unit is degree.
           * @zh 获取 Y 轴斜切角度。
           */
        }, {
          key: "y",
          get: function get() {
            return this._skew.y;
          }

          /**
           * @en Sets the skew on y axis. Unit is degree.
           * @zh 设置 Y 轴斜切角度。
           */,
          set: function set(v) {
            this._skew.y = v;
            if (JSB) {
              this.node._setSkewY(v);
            }
            if (this._skewEnabled) {
              this._updateNodeTransformFlags();
            }
          }

          /**
           * @en Gets the skew value of the node. Unit is degree.
           * @zh 获取节点斜切角度。
           */
        }, {
          key: "skew",
          get: function get() {
            return this._skew;
          }

          /**
           * @en Sets the skew value of the node. Unit is degree.
           * @zh 设置节点斜切角度。
           */,
          set: function set(value) {
            this.setSkew(value);
          }

          /**
           * @en Sets the skew value of the node by Vec2.
           * @zh 设置节点斜切角度。
           * @param @en value The skew value in Vec2. @zh 斜切角度值。
           */
        }]);
        return UISkew;
      }(Component), (_initializer = _applyDecoratedInitializer(_class2.prototype, "_skew", [serializable], function () {
        return v2();
      }), _initializer2 = _applyDecoratedInitializer(_class2.prototype, "_rotational", [serializable], function () {
        return false;
      }), _applyDecoratedDescriptor(_class2.prototype, "rotational", [_dec3, _dec4], Object.getOwnPropertyDescriptor(_class2.prototype, "rotational"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "skew", [_dec5, _dec6], Object.getOwnPropertyDescriptor(_class2.prototype, "skew"), _class2.prototype)), _class2)) || _class) || _class) || _class) || _class));
      cclegacy.UISkew = UISkew;
    }
  };
});