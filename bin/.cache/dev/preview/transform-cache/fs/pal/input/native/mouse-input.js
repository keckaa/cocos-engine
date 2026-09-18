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
      MouseEventElement = function MouseEventElement() {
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
      };
      MouseEventCache = /*#__PURE__*/function () {
        function MouseEventCache() {
          this._events = [];
          this._length = 0;
        }
        var _proto = MouseEventCache.prototype;
        _proto.push = function push(eventType, mouseEvent) {
          var events = this._events;
          var index = this._length;
          if (index >= events.length) {
            events.push(new MouseEventElement());
          }
          var e = events[index];
          e.type = eventType;
          var cachedEvent = e.mouseEvent;
          if (mouseEvent) {
            Object.assign(cachedEvent, mouseEvent);
          } else {
            cachedEvent.x = cachedEvent.y = cachedEvent.xDelta = cachedEvent.yDelta = 0;
            cachedEvent.button = cachedEvent.windowId = cachedEvent.wheelDeltaX = cachedEvent.wheelDeltaY = 0;
          }
          ++this._length;
        };
        _proto.clear = function clear() {
          this._length = 0;
        };
        _proto.forEach = function forEach(cb) {
          for (var i = 0, len = this._length; i < len; ++i) {
            cb(this._events[i]);
          }
        };
        return MouseEventCache;
      }();
      _export("MouseInputSource", MouseInputSource = /*#__PURE__*/function () {
        function MouseInputSource() {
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
        var _proto2 = MouseInputSource.prototype;
        _proto2.dispatchMouseDownEvent = function dispatchMouseDownEvent(nativeMouseEvent) {
          this._handleMouseDown(nativeMouseEvent);
        };
        _proto2.dispatchMouseMoveEvent = function dispatchMouseMoveEvent(nativeMouseEvent) {
          this._handleMouseMove(nativeMouseEvent);
        };
        _proto2.dispatchMouseUpEvent = function dispatchMouseUpEvent(nativeMouseEvent) {
          this._handleMouseUp(nativeMouseEvent);
        };
        _proto2.dispatchScrollEvent = function dispatchScrollEvent(nativeMouseEvent) {
          this._handleMouseWheel(nativeMouseEvent);
        };
        _proto2._getLocation = function _getLocation(event) {
          var window = this._windowManager.getWindow(event.windowId);
          var windowSize = window.getViewSize();
          var dpr = screenAdapter.devicePixelRatio;
          var x = event.x * dpr;
          var y = windowSize.height - event.y * dpr;
          return new Vec2(x, y);
        };
        _proto2._registerEvent = function _registerEvent() {
          var _this = this;
          jsb.onMouseDown = this._handleMouseDown;
          jsb.onMouseMove = this._handleMouseMove;
          jsb.onMouseUp = this._handleMouseUp;
          jsb.onMouseWheel = this._handleMouseWheel;
          jsb.onPointerlockChange = function (value) {
            _this._pointLocked = value;
          };

          // Treat window leave/enter events as mouse events as web.
          jsb.onWindowLeave = this._handleWindowLeave;
          jsb.onWindowEnter = this._handleWindowEnter;
        };
        _proto2._createEventCacheCallback = function _createEventCacheCallback(eventType) {
          var _this2 = this;
          return function (mouseEvent) {
            _this2._cache.push(eventType, mouseEvent);
          };
        };
        _proto2.dispatchEventsInCache = function dispatchEventsInCache() {
          var _this3 = this;
          var cache = this._cache;
          cache.forEach(function (e) {
            switch (e.type) {
              case InputEventType.MOUSE_LEAVE:
                _this3._dispatchWindowLeave();
                break;
              case InputEventType.MOUSE_ENTER:
                _this3._dispatchWindowEnter();
                break;
              case InputEventType.MOUSE_WHEEL:
                _this3._dispatchMouseWheel(e.mouseEvent);
                break;
              default:
                _this3._dispatchEvent(e.type, e.mouseEvent);
                break;
            }
          });
          cache.clear();
        };
        _proto2._dispatchEvent = function _dispatchEvent(eventType, mouseEvent) {
          var location = this._getLocation(mouseEvent);
          var button = mouseEvent.button;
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
          var eventMouse = new EventMouse(eventType, false, this._preMousePos, mouseEvent.windowId);
          eventMouse.setLocation(location.x, location.y);
          eventMouse.setButton(button);
          var dpr = screenAdapter.devicePixelRatio;
          eventMouse.movementX = typeof mouseEvent.xDelta === 'undefined' ? 0 : mouseEvent.xDelta * dpr;
          eventMouse.movementY = typeof mouseEvent.yDelta === 'undefined' ? 0 : mouseEvent.yDelta * dpr;
          // update previous mouse position.
          this._preMousePos.set(location.x, location.y);
          this._eventTarget.emit(eventType, eventMouse);
        };
        _proto2._dispatchMouseWheel = function _dispatchMouseWheel(mouseEvent) {
          var eventType = InputEventType.MOUSE_WHEEL;
          var location = this._getLocation(mouseEvent);
          var button = mouseEvent.button;
          var eventMouse = new EventMouse(eventType, false, this._preMousePos, mouseEvent.windowId);
          eventMouse.setLocation(location.x, location.y);
          eventMouse.setButton(button);
          eventMouse.movementX = location.x - this._preMousePos.x;
          eventMouse.movementY = this._preMousePos.y - location.y;
          var matchStandardFactor = 0;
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
        };
        _proto2.on = function on(eventType, callback, target) {
          this._eventTarget.on(eventType, callback, target);
        }

        // Should include window id if supporting multiple windows.
        ;
        _proto2._dispatchWindowLeave = function _dispatchWindowLeave() {
          var eventType = InputEventType.MOUSE_LEAVE;
          var eventMouse = new EventMouse(eventType, false);
          this._eventTarget.emit(eventType, eventMouse);
        };
        _proto2._dispatchWindowEnter = function _dispatchWindowEnter() {
          var eventType = InputEventType.MOUSE_ENTER;
          var eventMouse = new EventMouse(eventType, false);
          this._eventTarget.emit(eventType, eventMouse);
        };
        return MouseInputSource;
      }());
    }
  };
});