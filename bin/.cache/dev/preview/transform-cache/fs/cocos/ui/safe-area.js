System.register("q-bundled:///fs/cocos/ui/safe-area.js", ["../core/data/decorators/index.js", "../../../virtual/internal%253Aconstants.js", "pal/screen-adapter", "../scene-graph/component.js", "../2d/framework/index.js", "../core/platform/index.js", "./widget.js", "./widget-manager.js", "../core/global-exports.js", "./view.js"], function (_export, _context) {
  "use strict";

  var ccclass, help, executionOrder, menu, executeInEditMode, requireComponent, serializable, visible, tooltip, EDITOR, screenAdapter, Component, UITransform, sys, Widget, widgetManager, legacyCC, view, _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _class, _class2, _initializer, SafeArea;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
  function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
  function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }
  function _inheritsLoose(subClass, superClass) { subClass.prototype = Object.create(superClass.prototype); subClass.prototype.constructor = subClass; _setPrototypeOf(subClass, superClass); }
  function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }
  function _applyDecoratedInitializer(target, property, decorators, initializer) {
    return decorators.slice().reverse().reduce(function (decoratedInitializer, decorator) {
      return decorator(target, property, decoratedInitializer) || decoratedInitializer;
    }, initializer);
  }
  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }
  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }
  return {
    setters: [function (_coreDataDecoratorsIndexJs) {
      ccclass = _coreDataDecoratorsIndexJs.ccclass;
      help = _coreDataDecoratorsIndexJs.help;
      executionOrder = _coreDataDecoratorsIndexJs.executionOrder;
      menu = _coreDataDecoratorsIndexJs.menu;
      executeInEditMode = _coreDataDecoratorsIndexJs.executeInEditMode;
      requireComponent = _coreDataDecoratorsIndexJs.requireComponent;
      serializable = _coreDataDecoratorsIndexJs.serializable;
      visible = _coreDataDecoratorsIndexJs.visible;
      tooltip = _coreDataDecoratorsIndexJs.tooltip;
    }, function (_virtualInternal253AconstantsJs) {
      EDITOR = _virtualInternal253AconstantsJs.EDITOR;
    }, function (_palScreenAdapter) {
      screenAdapter = _palScreenAdapter.screenAdapter;
    }, function (_sceneGraphComponentJs) {
      Component = _sceneGraphComponentJs.Component;
    }, function (_dFrameworkIndexJs) {
      UITransform = _dFrameworkIndexJs.UITransform;
    }, function (_corePlatformIndexJs) {
      sys = _corePlatformIndexJs.sys;
    }, function (_widgetJs) {
      Widget = _widgetJs.Widget;
    }, function (_widgetManagerJs) {
      widgetManager = _widgetManagerJs.widgetManager;
    }, function (_coreGlobalExportsJs) {
      legacyCC = _coreGlobalExportsJs.legacyCC;
    }, function (_viewJs) {
      view = _viewJs.view;
    }],
    execute: function () {
      /**
       * @en
       * This component is used to adjust the layout of current node to respect the safe area of a notched mobile device such as the iPhone X.
       * It is typically used for the top node of the UI interaction area. For specific usage,
       * refer to the official [test-cases-3d/assets/cases/ui/20.safe-area/safe-area.scene](https://github.com/cocos-creator/test-cases-3d).
       *
       * The concept of safe area is to give you a fixed inner rectangle in which you can safely display content that will be drawn on screen.
       * You are strongly discouraged from providing controls outside of this area. But your screen background could embellish edges.
       *
       * This component internally uses the API `sys.getSafeAreaRect();` to obtain the safe area of the current iOS or Android device,
       * and implements the adaptation by using the Widget component and set anchor.
       *
       * @zh
       * 该组件会将所在节点的布局适配到 iPhone X 等异形屏手机的安全区域内，通常用于 UI 交互区域的顶层节点，
       * 具体用法可参考官方范例 [test-cases-3d/assets/cases/ui/20.safe-area/safe-area.scene](https://github.com/cocos-creator/test-cases-3d)。
       *
       * 该组件内部通过 API `sys.getSafeAreaRect();` 获取到当前 iOS 或 Android 设备的安全区域，并通过 Widget 组件实现适配。
       *
       */
      _export("SafeArea", SafeArea = (_dec = ccclass('cc.SafeArea'), _dec2 = help('i18n:cc.SafeArea'), _dec3 = executionOrder(110), _dec4 = menu('UI/SafeArea'), _dec5 = requireComponent(Widget), _dec6 = visible(true), _dec7 = tooltip('i18n:safe_area.symmetric'), _dec(_class = _dec2(_class = _dec3(_class = executeInEditMode(_class = _dec4(_class = _dec5(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(SafeArea, _Component);
        function SafeArea() {
          var _this;
          _this = _Component.call(this) || this;
          _this._symmetric = _initializer && _initializer();
          return _this;
        }
        var _proto = SafeArea.prototype;
        _proto.onEnable = function onEnable() {
          this.updateArea();
          // IDEA: need to delay the callback on Native platform ?
          screenAdapter.on('window-resize', this.updateArea, this);
          screenAdapter.on('orientation-change', this.updateArea, this);
        };
        _proto.onDisable = function onDisable() {
          screenAdapter.off('window-resize', this.updateArea, this);
          screenAdapter.off('orientation-change', this.updateArea, this);
        }

        /**
         * @en Adapt to safe area.
         * @zh 立即适配安全区域。
         * @method updateArea
         * @example
         * let safeArea = this.node.addComponent(cc.SafeArea);
         * safeArea.updateArea();
         */;
        _proto.updateArea = function updateArea() {
          // TODO Remove Widget dependencies in the future
          var widget = this.node.getComponent(Widget);
          var uiTransComp = this.node.getComponent(UITransform);
          if (!widget || !uiTransComp) {
            return;
          }
          if (EDITOR) {
            widget.top = widget.bottom = widget.left = widget.right = 0;
            widget.isAlignTop = widget.isAlignBottom = widget.isAlignLeft = widget.isAlignRight = true;
            return;
          }
          // IMPORTANT: need to update alignment to get the latest position
          widget.updateAlignment();
          var lastPos = this.node.position.clone();
          var lastAnchorPoint = uiTransComp.anchorPoint.clone();
          //
          widget.isAlignTop = widget.isAlignBottom = widget.isAlignLeft = widget.isAlignRight = true;
          var visibleSize = view.getVisibleSize();
          var screenWidth = visibleSize.width;
          var screenHeight = visibleSize.height;
          var safeArea = sys.getSafeAreaRect(this._symmetric);
          widget.top = screenHeight - safeArea.y - safeArea.height;
          widget.bottom = safeArea.y;
          widget.left = safeArea.x;
          widget.right = screenWidth - safeArea.x - safeArea.width;
          widget.updateAlignment();
          // set anchor, keep the original position unchanged
          var curPos = this.node.position.clone();
          var anchorX = lastAnchorPoint.x - (curPos.x - lastPos.x) / uiTransComp.width;
          var anchorY = lastAnchorPoint.y - (curPos.y - lastPos.y) / uiTransComp.height;
          uiTransComp.setAnchorPoint(anchorX, anchorY);
          // IMPORTANT: restore to lastPos even if widget is not ALWAYS
          widgetManager.add(widget);
        };
        _createClass(SafeArea, [{
          key: "symmetric",
          get: function get() {
            return this._symmetric;
          },
          set: function set(value) {
            this._symmetric = value;
          }
        }]);
        return SafeArea;
      }(Component), (_applyDecoratedDescriptor(_class2.prototype, "symmetric", [_dec6, _dec7], Object.getOwnPropertyDescriptor(_class2.prototype, "symmetric"), _class2.prototype), _initializer = _applyDecoratedInitializer(_class2.prototype, "_symmetric", [serializable], function () {
        return true;
      })), _class2)) || _class) || _class) || _class) || _class) || _class) || _class));
      legacyCC.SafeArea = SafeArea;
    }
  };
});