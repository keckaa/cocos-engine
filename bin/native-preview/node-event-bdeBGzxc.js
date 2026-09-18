System.register(['./index-DuJlV67f.js', './global-exports-h5aS7I8G.js', './system-info-DPlhJ1GK.js', './asset.jsb-BaKWAoNp.js'], (function (exports) {
  'use strict';
  var ccclass, applyDecoratedInitializer, serializable, type, cclegacy, legacyCC, CCObjectFlags, value, CCObject, getClassName, assertID, IDGenerator, Asset;
  return {
    setters: [function (module) {
      ccclass = module.c;
      applyDecoratedInitializer = module.a;
      serializable = module.s;
      type = module.t;
    }, function (module) {
      cclegacy = module.c;
      legacyCC = module.l;
    }, function (module) {
      CCObjectFlags = module.c;
      value = module.v;
      CCObject = module.I;
      getClassName = module.J;
      assertID = module.K;
      IDGenerator = module.L;
    }, function (module) {
      Asset = module.A;
    }],
    execute: (function () {

      exports({
        _: _applyDecoratedDescriptor,
        a: _initializerDefineProperty
      });

      function _initializerDefineProperty(target, property, descriptor, context) {
        if (!descriptor) return;
        Object.defineProperty(target, property, {
          enumerable: descriptor.enumerable,
          configurable: descriptor.configurable,
          writable: descriptor.writable,
          value: descriptor.initializer ? descriptor.initializer.call(context) : undefined
        });
      }
      function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) {
        var desc = {};
        Object.keys(descriptor).forEach(function (key) {
          desc[key] = descriptor[key];
        });
        desc.enumerable = !!desc.enumerable;
        desc.configurable = !!desc.configurable;
        if ('value' in desc || desc.initializer) {
          desc.writable = true;
        }
        desc = decorators.slice().reverse().reduce(function (desc, decorator) {
          return decorator(target, property, desc) || desc;
        }, desc);
        if (context && desc.initializer !== undefined) {
          desc.value = desc.initializer ? desc.initializer.call(context) : undefined;
          desc.initializer = undefined;
        }
        if (desc.initializer === undefined) {
          Object.defineProperty(target, property, desc);
          desc = null;
        }
        return desc;
      }

      var _dec$2, _class$2, _dec2$1, _class2$2, _dec3, _class3$1;
      let Script = exports("S", (_dec$2 = ccclass('cc.Script'), _dec$2(_class$2 = class Script extends Asset {
        constructor(name) {
          super(name);
        }
      }) || _class$2));
      cclegacy._Script = Script;
      let JavaScript = exports("J", (_dec2$1 = ccclass('cc.JavaScript'), _dec2$1(_class2$2 = class JavaScript extends Script {
        constructor(name) {
          super(name);
        }
      }) || _class2$2));
      cclegacy._JavaScript = JavaScript;
      let TypeScript = exports("T", (_dec3 = ccclass('cc.TypeScript'), _dec3(_class3$1 = class TypeScript extends Script {
        constructor(name) {
          super(name);
        }
      }) || _class3$1));
      cclegacy._TypeScript = TypeScript;

      var _dec$1, _class$1, _class2$1, _initializer$1, _initializer2$1, _initializer3$1, _initializer4, _initializer5;
      let EventHandler = exports("E", (_dec$1 = ccclass('cc.ClickEvent'), _dec$1(_class$1 = (_class2$1 = class EventHandler {
        constructor() {
          this.target = _initializer$1 && _initializer$1();
          this.component = _initializer2$1 && _initializer2$1();
          this._componentId = _initializer3$1 && _initializer3$1();
          this.handler = _initializer4 && _initializer4();
          this.customEventData = _initializer5 && _initializer5();
        }
        get _componentName() {
          this._genCompIdIfNeeded();
          return this._compId2Name(this._componentId);
        }
        set _componentName(value) {
          this._componentId = this._compName2Id(value);
        }
        static emitEvents(events, ...args) {
          for (let i = 0, l = events.length; i < l; i++) {
            const event = events[i];
            if (!(event instanceof EventHandler)) {
              continue;
            }
            event.emit(args);
          }
        }
        emit(params) {
          const target = this.target;
          if (!legacyCC.isValid(target)) {
            return;
          }
          this._genCompIdIfNeeded();
          const compType = legacyCC.js.getClassById(this._componentId);
          const comp = target.getComponent(compType);
          if (!legacyCC.isValid(comp)) {
            return;
          }
          const handler = comp[this.handler];
          if (typeof handler !== 'function') {
            return;
          }
          if (this.customEventData != null && this.customEventData !== '') {
            params = params.slice();
            params.push(this.customEventData);
          }
          handler.apply(comp, params);
        }
        _compName2Id(compName) {
          const comp = legacyCC.js.getClassByName(compName);
          return legacyCC.js.getClassId(comp);
        }
        _compId2Name(compId) {
          const comp = legacyCC.js.getClassById(compId);
          return legacyCC.js.getClassName(comp);
        }
        _genCompIdIfNeeded() {
          if (!this._componentId) {
            this._componentName = this.component;
            this.component = '';
          }
        }
      }, (_initializer$1 = applyDecoratedInitializer(_class2$1.prototype, "target", [serializable], function () {
        return null;
      }), _initializer2$1 = applyDecoratedInitializer(_class2$1.prototype, "component", [serializable], function () {
        return '';
      }), _initializer3$1 = applyDecoratedInitializer(_class2$1.prototype, "_componentId", [serializable], function () {
        return '';
      }), _initializer4 = applyDecoratedInitializer(_class2$1.prototype, "handler", [serializable], function () {
        return '';
      }), _initializer5 = applyDecoratedInitializer(_class2$1.prototype, "customEventData", [serializable], function () {
        return '';
      })), _class2$1)) || _class$1));

      var _dec, _dec2, _class, _class2, _initializer, _initializer2, _initializer3, _class3;
      const idGenerator = new IDGenerator('Comp');
      const IsOnLoadCalled = CCObjectFlags.IsOnLoadCalled;
      const NullNode = null;
      let Component = exports("C", (_dec = ccclass('cc.Component'), _dec2 = type(Script), _dec(_class = (_class2 = (_class3 = class Component extends CCObject {
        constructor() {
          super();
          this.node = _initializer && _initializer();
          this._enabled = _initializer2 && _initializer2();
          this.__prefab = _initializer3 && _initializer3();
          this._sceneGetter = null;
          this._id = idGenerator.getNewId();
        }
        get name() {
          if (this._name) {
            return this._name;
          }
          let className = getClassName(this);
          const trimLeft = className.lastIndexOf('.');
          if (trimLeft >= 0) {
            className = className.slice(trimLeft + 1);
          }
          if (this.node) {
            return `${this.node.name}<${className}>`;
          } else {
            return className;
          }
        }
        set name(value) {
          this._name = value;
        }
        get uuid() {
          return this._id;
        }
        get __scriptAsset() {
          return null;
        }
        get enabled() {
          return this._enabled;
        }
        set enabled(value) {
          if (this._enabled !== value) {
            this._enabled = value;
            if (this.node.activeInHierarchy) {
              const compScheduler = legacyCC.director._compScheduler;
              if (value) {
                compScheduler.enableComp(this);
              } else {
                compScheduler.disableComp(this);
              }
            }
          }
        }
        get enabledInHierarchy() {
          return this._enabled && this.node && this.node.activeInHierarchy;
        }
        get _isOnLoadCalled() {
          return this._objFlags & IsOnLoadCalled;
        }
        _getRenderScene() {
          if (this._sceneGetter) {
            return this._sceneGetter();
          }
          return this.node.scene.renderScene;
        }
        addComponent(typeOrClassName) {
          return this.node.addComponent(typeOrClassName);
        }
        getComponent(typeOrClassName) {
          return this.node.getComponent(typeOrClassName);
        }
        getComponents(typeOrClassName) {
          return this.node.getComponents(typeOrClassName);
        }
        getComponentInChildren(typeOrClassName) {
          return this.node.getComponentInChildren(typeOrClassName);
        }
        getComponentsInChildren(typeOrClassName) {
          return this.node.getComponentsInChildren(typeOrClassName);
        }
        destroy() {
          if (super.destroy()) {
            if (this._enabled && this.node.activeInHierarchy) {
              legacyCC.director._compScheduler.disableComp(this);
            }
            return true;
          }
          return false;
        }
        _onPreDestroy() {
          this.unscheduleAllCallbacks();
          legacyCC.director._nodeActivator.destroyComp(this);
          this.node._removeComponent(this);
        }
        _instantiate(cloned) {
          if (!cloned) {
            cloned = legacyCC.instantiate._clone(this, this);
          }
          if (cloned) {
            cloned.node = NullNode;
          }
          return cloned;
        }
        schedule(callback, interval = 0, repeat = legacyCC.macro.REPEAT_FOREVER, delay = 0) {
          assertID(Boolean(callback), 1619);
          interval = interval || 0;
          assertID(interval >= 0, 1620);
          repeat = Number.isNaN(repeat) ? legacyCC.macro.REPEAT_FOREVER : repeat;
          delay = delay || 0;
          const scheduler = legacyCC.director.getScheduler();
          const paused = scheduler.isTargetPaused(this);
          scheduler.schedule(callback, this, interval, repeat, delay, paused);
        }
        scheduleOnce(callback, delay = 0) {
          this.schedule(callback, 0, 0, delay);
        }
        unschedule(callback_fn) {
          if (!callback_fn) {
            return;
          }
          legacyCC.director.getScheduler().unschedule(callback_fn, this);
        }
        unscheduleAllCallbacks() {
          legacyCC.director.getScheduler().unscheduleAllForTarget(this);
        }
        get internalUpdate() {
          return this.update;
        }
        get internalLateUpdate() {
          return this.lateUpdate;
        }
        get internalPreload() {
          return this.__preload;
        }
        get internalOnLoad() {
          return this.onLoad;
        }
        get internalStart() {
          return this.start;
        }
        get internalOnEnable() {
          return this.onEnable;
        }
        get internalOnDisable() {
          return this.onDisable;
        }
        get internalOnDestroy() {
          return this.onDestroy;
        }
      }, _class3.EventHandler = EventHandler, _class3._executionOrder = 0, _class3._requireComponent = null, _class3.system = null, _class3), (_applyDecoratedDescriptor(_class2.prototype, "__scriptAsset", [_dec2], Object.getOwnPropertyDescriptor(_class2.prototype, "__scriptAsset"), _class2.prototype), _initializer = applyDecoratedInitializer(_class2.prototype, "node", [serializable], function () {
        return NullNode;
      }), _initializer2 = applyDecoratedInitializer(_class2.prototype, "_enabled", [serializable], function () {
        return true;
      }), _initializer3 = applyDecoratedInitializer(_class2.prototype, "__prefab", [serializable], function () {
        return null;
      })), _class2)) || _class));
      value(Component, '_registerEditorProps', (cls, props) => {
        let reqComp = props.requireComponent;
        if (reqComp) {
          if (Array.isArray(reqComp)) {
            reqComp = reqComp.filter(Boolean);
          }
          cls._requireComponent = reqComp;
        }
        const order = props.executionOrder;
        if (order && typeof order === 'number') {
          cls._executionOrder = order;
        }
      });
      legacyCC.Component = Component;

      let NodeEventType; exports("N", NodeEventType);
      (function (NodeEventType) {
        NodeEventType["TOUCH_START"] = "touch-start";
        NodeEventType["TOUCH_MOVE"] = "touch-move";
        NodeEventType["TOUCH_END"] = "touch-end";
        NodeEventType["TOUCH_CANCEL"] = "touch-cancel";
        NodeEventType["MOUSE_DOWN"] = "mouse-down";
        NodeEventType["MOUSE_MOVE"] = "mouse-move";
        NodeEventType["MOUSE_UP"] = "mouse-up";
        NodeEventType["MOUSE_WHEEL"] = "mouse-wheel";
        NodeEventType["MOUSE_ENTER"] = "mouse-enter";
        NodeEventType["MOUSE_LEAVE"] = "mouse-leave";
        NodeEventType["KEY_DOWN"] = "keydown";
        NodeEventType["KEY_UP"] = "keyup";
        NodeEventType["DEVICEMOTION"] = "devicemotion";
        NodeEventType["TRANSFORM_CHANGED"] = "transform-changed";
        NodeEventType["MOBILITY_CHANGED"] = "mobility-changed";
        NodeEventType["SCENE_CHANGED_FOR_PERSISTS"] = "scene-changed-for-persists";
        NodeEventType["SIZE_CHANGED"] = "size-changed";
        NodeEventType["ANCHOR_CHANGED"] = "anchor-changed";
        NodeEventType["COLOR_CHANGED"] = "color-changed";
        NodeEventType["CHILD_ADDED"] = "child-added";
        NodeEventType["CHILD_REMOVED"] = "child-removed";
        NodeEventType["PARENT_CHANGED"] = "parent-changed";
        NodeEventType["NODE_DESTROYED"] = "node-destroyed";
        NodeEventType["LAYER_CHANGED"] = "layer-changed";
        NodeEventType["SIBLING_ORDER_CHANGED"] = "sibling-order-changed";
        NodeEventType["CHILDREN_ORDER_CHANGED"] = "sibling-order-changed";
        NodeEventType["ACTIVE_IN_HIERARCHY_CHANGED"] = "active-in-hierarchy-changed";
        NodeEventType["COMPONENT_ADDED"] = "component-added";
        NodeEventType["COMPONENT_REMOVED"] = "component-removed";
        NodeEventType["LIGHT_PROBE_CHANGED"] = "light-probe-changed";
        NodeEventType["LIGHT_PROBE_BAKING_CHANGED"] = "light-probe-baking-changed";
        NodeEventType["ACTIVE_CHANGED"] = "active-changed";
      })(NodeEventType || (exports("N", NodeEventType = {})));

    })
  };
}));
