System.register("q-bundled:///fs/pal/input/native/mouse-input.js", ["pal/screen-adapter", "pal/system-info", "../../../cocos/input/types/index.js", "../../../cocos/core/event/index.js", "../../../cocos/core/math/index.js", "../../../cocos/input/types/event-enum.js", "../../system-info/enum-type/index.js"], function (_export, _context) {
  "use strict";

  var screenAdapter, systemInfo, EventMouse, EventTarget, Vec2, InputEventType, OS, MouseEventElement, MouseEventCache, MouseInputSource;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); } /*
                                                                                                                                                                                                                                                                                                                                                                                             Copyright (c) 2022-2023 Xiamen Yaji Software Co., Ltd.
                                                                                                                                                                                                                                                                                                                                                                                            
                                                                                                                                                                                                                                                                                                                                                                                             https://www.cocos.com/
                                                                                                                                                                                                                                                                                                                                                                                            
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
                                                                                                                                                                                                                                                                                                                                                                                            */
  _export("MouseInputSource", void 0);
  return {
    setters: [function (_palScreenAdapter) {
      screenAdapter = _palScreenAdapter.screenAdapter;
    }, function (_palSystemInfo) {
      systemInfo = _palSystemInfo.systemInfo;
    }, function (_cocosInputTypesIndexJs) {
      EventMouse = _cocosInputTypesIndexJs.EventMouse;
    }, function (_cocosCoreEventIndexJs) {
      EventTarget = _cocosCoreEventIndexJs.EventTarget;
    }, function (_cocosCoreMathIndexJs) {
      Vec2 = _cocosCoreMathIndexJs.Vec2;
    }, function (_cocosInputTypesEventEnumJs) {
      InputEventType = _cocosInputTypesEventEnumJs.InputEventType;
    }, function (_systemInfoEnumTypeIndexJs) {
      OS = _systemInfoEnumTypeIndexJs.OS;
    }],
    execute: function () {
      MouseEventElement = class MouseEventElement {
        constructor() {
          this.type = null;
          this.mouseEvent = {
            x: 0,
            y: 0,
            xDelta: 0,
            yDelta: 0,
            button: 0,
            windowId: 0,
            wheelDeltaX: 0,
            wheelDeltaY: 0
          };
        }
      };
      MouseEventCache = class MouseEventCache {
        constructor() {
          this._events = [];
          this._length = 0;
        }
        push(eventType, mouseEvent) {
          const events = this._events;
          const index = this._length;
          if (index >= events.length) {
            events.push(new MouseEventElement());
          }
          const e = events[index];
          e.type = eventType;
          const cachedEvent = e.mouseEvent;
          if (mouseEvent) {
            Object.assign(cachedEvent, mouseEvent);
          } else {
            cachedEvent.x = cachedEvent.y = cachedEvent.xDelta = cachedEvent.yDelta = 0;
            cachedEvent.button = cachedEvent.windowId = cachedEvent.wheelDeltaX = cachedEvent.wheelDeltaY = 0;
          }
          ++this._length;
        }
        clear() {
          this._length = 0;
        }
        forEach(cb) {
          for (let i = 0, len = this._length; i < len; ++i) {
            cb(this._events[i]);
          }
        }
      };
      _export("MouseInputSource", MouseInputSource = class MouseInputSource {
        constructor() {
          this._eventTarget = new EventTarget();
          this._preMousePos = new Vec2();
          this._isPressed = false;
          this._windowManager = void 0;
          this._pointLocked = false;
          this._cache = new MouseEventCache();
          this._handleMouseDown = void 0;
          this._handleMouseMove = void 0;
          this._handleMouseUp = void 0;
          this._handleWindowLeave = void 0;
          this._handleWindowEnter = void 0;
          this._handleMouseWheel = void 0;
          this._handleMouseDown = this._createEventCacheCallback(InputEventType.MOUSE_DOWN);
          this._handleMouseMove = this._createEventCacheCallback(InputEventType.MOUSE_MOVE);
          this._handleMouseUp = this._createEventCacheCallback(InputEventType.MOUSE_UP);
          this._handleWindowLeave = this._createEventCacheCallback(InputEventType.MOUSE_LEAVE);
          this._handleWindowEnter = this._createEventCacheCallback(InputEventType.MOUSE_ENTER);
          this._handleMouseWheel = this._createEventCacheCallback(InputEventType.MOUSE_WHEEL);
          this._registerEvent();
          this._windowManager = jsb.ISystemWindowManager.getInstance();
        }
        dispatchMouseDownEvent(nativeMouseEvent) {
          this._handleMouseDown(nativeMouseEvent);
        }
        dispatchMouseMoveEvent(nativeMouseEvent) {
          this._handleMouseMove(nativeMouseEvent);
        }
        dispatchMouseUpEvent(nativeMouseEvent) {
          this._handleMouseUp(nativeMouseEvent);
        }
        dispatchScrollEvent(nativeMouseEvent) {
          this._handleMouseWheel(nativeMouseEvent);
        }
        _getLocation(event) {
          const window = this._windowManager.getWindow(event.windowId);
          const windowSize = window.getViewSize();
          const dpr = screenAdapter.devicePixelRatio;
          const x = event.x * dpr;
          const y = windowSize.height - event.y * dpr;
          return new Vec2(x, y);
        }
        _registerEvent() {
          jsb.onMouseDown = this._handleMouseDown;
          jsb.onMouseMove = this._handleMouseMove;
          jsb.onMouseUp = this._handleMouseUp;
          jsb.onMouseWheel = this._handleMouseWheel;
          jsb.onPointerlockChange = value => {
            this._pointLocked = value;
          };

          // Treat window leave/enter events as mouse events as web.
          jsb.onWindowLeave = this._handleWindowLeave;
          jsb.onWindowEnter = this._handleWindowEnter;
        }
        _createEventCacheCallback(eventType) {
          return mouseEvent => {
            this._cache.push(eventType, mouseEvent);
          };
        }
        dispatchEventsInCache() {
          const cache = this._cache;
          cache.forEach(e => {
            switch (e.type) {
              case InputEventType.MOUSE_LEAVE:
                this._dispatchWindowLeave();
                break;
              case InputEventType.MOUSE_ENTER:
                this._dispatchWindowEnter();
                break;
              case InputEventType.MOUSE_WHEEL:
                this._dispatchMouseWheel(e.mouseEvent);
                break;
              default:
                this._dispatchEvent(e.type, e.mouseEvent);
                break;
            }
          });
          cache.clear();
        }
        _dispatchEvent(eventType, mouseEvent) {
          const location = this._getLocation(mouseEvent);
          let button = mouseEvent.button;
          switch (eventType) {
            case InputEventType.MOUSE_DOWN:
              this._isPressed = true;
              break;
            case InputEventType.MOUSE_UP:
              this._isPressed = false;
              break;
            case InputEventType.MOUSE_MOVE:
              if (!this._isPressed) {
                button = EventMouse.BUTTON_MISSING;
              }
              break;
            default:
              break;
          }
          const eventMouse = new EventMouse(eventType, false, this._preMousePos, mouseEvent.windowId);
          eventMouse.setLocation(location.x, location.y);
          eventMouse.setButton(button);
          const dpr = screenAdapter.devicePixelRatio;
          eventMouse.movementX = typeof mouseEvent.xDelta === 'undefined' ? 0 : mouseEvent.xDelta * dpr;
          eventMouse.movementY = typeof mouseEvent.yDelta === 'undefined' ? 0 : mouseEvent.yDelta * dpr;
          // update previous mouse position.
          this._preMousePos.set(location.x, location.y);
          this._eventTarget.emit(eventType, eventMouse);
        }
        _dispatchMouseWheel(mouseEvent) {
          const eventType = InputEventType.MOUSE_WHEEL;
          const location = this._getLocation(mouseEvent);
          const button = mouseEvent.button;
          const eventMouse = new EventMouse(eventType, false, this._preMousePos, mouseEvent.windowId);
          eventMouse.setLocation(location.x, location.y);
          eventMouse.setButton(button);
          eventMouse.movementX = location.x - this._preMousePos.x;
          eventMouse.movementY = this._preMousePos.y - location.y;
          let matchStandardFactor = 0;
          if (systemInfo.os === OS.OPENHARMONY) {
            matchStandardFactor = 5;
            eventMouse.setScrollData(mouseEvent.wheelDeltaX, mouseEvent.wheelDeltaY * matchStandardFactor);
          } else {
            matchStandardFactor = 120;
            eventMouse.setScrollData(mouseEvent.wheelDeltaX * matchStandardFactor, mouseEvent.wheelDeltaY * matchStandardFactor);
          }
          // update previous mouse position.
          this._preMousePos.set(location.x, location.y);
          this._eventTarget.emit(eventType, eventMouse);
        }
        on(eventType, callback, target) {
          this._eventTarget.on(eventType, callback, target);
        }

        // Should include window id if supporting multiple windows.
        _dispatchWindowLeave() {
          const eventType = InputEventType.MOUSE_LEAVE;
          const eventMouse = new EventMouse(eventType, false);
          this._eventTarget.emit(eventType, eventMouse);
        }
        _dispatchWindowEnter() {
          const eventType = InputEventType.MOUSE_ENTER;
          const eventMouse = new EventMouse(eventType, false);
          this._eventTarget.emit(eventType, eventMouse);
        }
      });
    }
  };
});