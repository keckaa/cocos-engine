System.register("q-bundled:///fs/pal/input/native/touch-input.js", ["pal/screen-adapter", "../../../cocos/core/math/index.js", "../../../cocos/core/event/index.js", "../../../cocos/input/types/index.js", "../touch-manager.js", "../../../cocos/input/types/event-enum.js"], function (_export, _context) {
  "use strict";

  var screenAdapter, Vec2, EventTarget, EventTouch, touchManager, InputEventType, TouchEventElement, TouchEventCache, TouchInputSource;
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
    }, function (_cocosCoreMathIndexJs) {
      Vec2 = _cocosCoreMathIndexJs.Vec2;
    }, function (_cocosCoreEventIndexJs) {
      EventTarget = _cocosCoreEventIndexJs.EventTarget;
    }, function (_cocosInputTypesIndexJs) {
      EventTouch = _cocosInputTypesIndexJs.EventTouch;
    }, function (_touchManagerJs) {
      touchManager = _touchManagerJs.touchManager;
    }, function (_cocosInputTypesEventEnumJs) {
      InputEventType = _cocosInputTypesEventEnumJs.InputEventType;
    }],
    execute: function () {
      TouchEventElement = function TouchEventElement() {
        this.type = null;
        this.changedTouches = [];
        this.windowId = 0;
      };
      TouchEventCache = /*#__PURE__*/function () {
        function TouchEventCache() {
          this._events = [];
          this._length = 0;
        }
        var _proto = TouchEventCache.prototype;
        _proto.push = function push(eventType, changedTouches, windowId) {
          var events = this._events;
          var index = this._length;
          if (index >= events.length) {
            events.push(new TouchEventElement());
          }
          var e = events[index];
          var cachedTouches = e.changedTouches;
          e.type = eventType;
          cachedTouches.length = changedTouches.length;
          e.windowId = windowId;
          for (var i = 0, len = changedTouches.length; i < len; ++i) {
            var src = changedTouches[i];
            var dst = cachedTouches[i];
            if (!dst) {
              cachedTouches[i] = dst = {};
            }
            Object.assign(dst, src);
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
        return TouchEventCache;
      }();
      _export("TouchInputSource", TouchInputSource = /*#__PURE__*/function () {
        function TouchInputSource() {
          this._eventTarget = new EventTarget();
          this._windowManager = void 0;
          this._cache = new TouchEventCache();
          this._registerEvent();
          this._windowManager = jsb.ISystemWindowManager.getInstance();
        }
        var _proto2 = TouchInputSource.prototype;
        _proto2._registerEvent = function _registerEvent() {
          jsb.onTouchStart = this._createEventCacheCallback(InputEventType.TOUCH_START);
          jsb.onTouchMove = this._createEventCacheCallback(InputEventType.TOUCH_MOVE);
          jsb.onTouchEnd = this._createEventCacheCallback(InputEventType.TOUCH_END);
          jsb.onTouchCancel = this._createEventCacheCallback(InputEventType.TOUCH_CANCEL);
        };
        _proto2._createEventCacheCallback = function _createEventCacheCallback(eventType) {
          var _this = this;
          return function (changedTouches, windowId) {
            _this._cache.push(eventType, changedTouches, windowId);
          };
        };
        _proto2.dispatchEventsInCache = function dispatchEventsInCache() {
          var _this2 = this;
          var cache = this._cache;
          cache.forEach(function (e) {
            _this2._dispatchEvent(e.type, e.changedTouches, e.windowId);
          });
          cache.clear();
        };
        _proto2._dispatchEvent = function _dispatchEvent(eventType, changedTouches, windowId) {
          var handleTouches = [];
          var length = changedTouches.length;
          var windowSize = this._windowManager.getWindow(windowId).getViewSize();
          for (var i = 0; i < length; ++i) {
            var changedTouch = changedTouches[i];
            var touchID = changedTouch.identifier;
            if (touchID === null) {
              continue;
            }
            var location = this._getLocation(changedTouch, windowSize);
            var touch = touchManager.getOrCreateTouch(touchID, location.x, location.y);
            if (!touch) {
              continue;
            }
            if (eventType === InputEventType.TOUCH_END || eventType === InputEventType.TOUCH_CANCEL) {
              touchManager.releaseTouch(touchID);
            }
            handleTouches.push(touch);
          }
          if (handleTouches.length > 0) {
            var eventTouch = new EventTouch(handleTouches, false, eventType, touchManager.getAllTouches());
            eventTouch.windowId = windowId;
            this._eventTarget.emit(eventType, eventTouch);
          }
        };
        _proto2._getLocation = function _getLocation(touch, windowSize) {
          var dpr = screenAdapter.devicePixelRatio;
          var x = touch.clientX * dpr;
          var y = windowSize.height - touch.clientY * dpr;
          return new Vec2(x, y);
        };
        _proto2.on = function on(eventType, callback, target) {
          this._eventTarget.on(eventType, callback, target);
        };
        return TouchInputSource;
      }());
    }
  };
});