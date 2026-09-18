System.register("q-bundled:///fs/cocos/input/input.js", ["../../../virtual/internal%253Aconstants.js", "pal/input", "../../pal/input/touch-manager.js", "../core/index.js", "./types/index.js", "./types/event-enum.js"], function (_export, _context) {
  "use strict";

  var EDITOR_NOT_IN_PREVIEW, HTML5, NATIVE, AccelerometerInputSource, GamepadInputDevice, HMDInputDevice, HandheldInputDevice, HandleInputDevice, KeyboardInputSource, MouseInputSource, TouchInputSource, touchManager, EventTarget, sys, EventTouch, InputEventType, _pointerEventTypeMap, EventDispatcherPriority, InputEventDispatcher, pointerEventTypeMap, dispatchImmediately, Input, input;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
  _export("EventDispatcherPriority", void 0);
  return {
    setters: [function (_virtualInternal253AconstantsJs) {
      EDITOR_NOT_IN_PREVIEW = _virtualInternal253AconstantsJs.EDITOR_NOT_IN_PREVIEW;
      HTML5 = _virtualInternal253AconstantsJs.HTML5;
      NATIVE = _virtualInternal253AconstantsJs.NATIVE;
    }, function (_palInput) {
      AccelerometerInputSource = _palInput.AccelerometerInputSource;
      GamepadInputDevice = _palInput.GamepadInputDevice;
      HMDInputDevice = _palInput.HMDInputDevice;
      HandheldInputDevice = _palInput.HandheldInputDevice;
      HandleInputDevice = _palInput.HandleInputDevice;
      KeyboardInputSource = _palInput.KeyboardInputSource;
      MouseInputSource = _palInput.MouseInputSource;
      TouchInputSource = _palInput.TouchInputSource;
    }, function (_palInputTouchManagerJs) {
      touchManager = _palInputTouchManagerJs.touchManager;
    }, function (_coreIndexJs) {
      EventTarget = _coreIndexJs.EventTarget;
      sys = _coreIndexJs.sys;
    }, function (_typesIndexJs) {
      EventTouch = _typesIndexJs.EventTouch;
    }, function (_typesEventEnumJs) {
      InputEventType = _typesEventEnumJs.InputEventType;
    }],
    execute: function () {
      (function (EventDispatcherPriority) {
        EventDispatcherPriority[EventDispatcherPriority["GLOBAL"] = 0] = "GLOBAL";
        EventDispatcherPriority[EventDispatcherPriority["UI"] = 1] = "UI";
      })(EventDispatcherPriority || _export("EventDispatcherPriority", EventDispatcherPriority = {}));
      InputEventDispatcher = /*#__PURE__*/function () {
        function InputEventDispatcher(inputEventTarget) {
          this.priority = EventDispatcherPriority.GLOBAL;
          this._inputEventTarget = inputEventTarget;
        }
        var _proto = InputEventDispatcher.prototype;
        _proto.onThrowException = function onThrowException() {
          // empty
        };
        _proto.dispatchEvent = function dispatchEvent(event) {
          this._inputEventTarget.emit(event.type, event);
          return true;
        };
        return InputEventDispatcher;
      }();
      pointerEventTypeMap = (_pointerEventTypeMap = {}, _pointerEventTypeMap[InputEventType.MOUSE_DOWN] = InputEventType.TOUCH_START, _pointerEventTypeMap[InputEventType.MOUSE_MOVE] = InputEventType.TOUCH_MOVE, _pointerEventTypeMap[InputEventType.MOUSE_UP] = InputEventType.TOUCH_END, _pointerEventTypeMap);
      /**
       * @en Dispatch input event immediately.
       * The input events are collocted to be dispatched in each main loop by default.
       * If you need to recieve the input event immediately, please set this to true.
       * NOTE: if set this to true, the input events are dispatched between each tick, the input event can't be optimized by engine.
       *
       * @zh 立即派发输入事件。
       * 输入事件默认会被收集到每一帧主循环里派发，如果你需要立即接收到输入事件，请把该属性设为 true。
       * 注意：如果设置为 true，则输入事件可能会在帧间触发，这样的输入事件是没办法被引擎优化的。
       */
      dispatchImmediately = !NATIVE;
      /**
       * @en
       * This Input class manages all events of input. include: touch, mouse, accelerometer, gamepad, handle, hmd and keyboard.
       * You can get the `Input` instance with `input`.
       *
       * @zh
       * 该输入类管理所有的输入事件，包括：触摸、鼠标、加速计、游戏手柄、6DOF手柄、头戴显示器 和 键盘。
       * 你可以通过 `input` 获取到 `Input` 的实例。
       *
       * @example
       * ```
       * input.on(InputEventType.DEVICEMOTION, this.onDeviceMotionEvent, this);
       * input.off(InputEventType.DEVICEMOTION, this.onDeviceMotionEvent, this);
       * ```
       */
      _export("Input", Input = /*#__PURE__*/function () {
        function Input() {
          this._eventTarget = new EventTarget();
          this._touchInput = new TouchInputSource();
          this._mouseInput = new MouseInputSource();
          this._keyboardInput = new KeyboardInputSource();
          this._accelerometerInput = new AccelerometerInputSource();
          this._eventKeyboardList = [];
          this._eventAccelerationList = [];
          this._eventGamepadList = [];
          this._eventHandleList = [];
          this._eventHMDList = [];
          this._eventHandheldList = [];
          this._needSimulateTouchMoveEvent = false;
          this._eventDispatcherList = [];
          if (HTML5 || NATIVE) {
            this._handleInput = new HandleInputDevice();
            this._hmdInput = new HMDInputDevice();
            this._handheldInput = new HandheldInputDevice();
          }
          this._registerEvent();
          this._inputEventDispatcher = new InputEventDispatcher(this._eventTarget);
          this._registerEventDispatcher(this._inputEventDispatcher);
          if (HTML5 || NATIVE) {
            GamepadInputDevice._init();
          }
        }

        /**
         * This should be a private method, but it's exposed for Editor Only.
         */
        var _proto2 = Input.prototype;
        _proto2._dispatchMouseDownEvent = function _dispatchMouseDownEvent(nativeMouseEvent) {
          var _this$_mouseInput$dis, _this$_mouseInput;
          (_this$_mouseInput$dis = (_this$_mouseInput = this._mouseInput).dispatchMouseDownEvent) === null || _this$_mouseInput$dis === void 0 ? void 0 : _this$_mouseInput$dis.call(_this$_mouseInput, nativeMouseEvent);
        }
        /**
         * This should be a private method, but it's exposed for Editor Only.
         */;
        _proto2._dispatchMouseMoveEvent = function _dispatchMouseMoveEvent(nativeMouseEvent) {
          var _this$_mouseInput$dis2, _this$_mouseInput2;
          (_this$_mouseInput$dis2 = (_this$_mouseInput2 = this._mouseInput).dispatchMouseMoveEvent) === null || _this$_mouseInput$dis2 === void 0 ? void 0 : _this$_mouseInput$dis2.call(_this$_mouseInput2, nativeMouseEvent);
        }
        /**
         * This should be a private method, but it's exposed for Editor Only.
         */;
        _proto2._dispatchMouseUpEvent = function _dispatchMouseUpEvent(nativeMouseEvent) {
          var _this$_mouseInput$dis3, _this$_mouseInput3;
          (_this$_mouseInput$dis3 = (_this$_mouseInput3 = this._mouseInput).dispatchMouseUpEvent) === null || _this$_mouseInput$dis3 === void 0 ? void 0 : _this$_mouseInput$dis3.call(_this$_mouseInput3, nativeMouseEvent);
        }
        /**
         * This should be a private method, but it's exposed for Editor Only.
         */;
        _proto2._dispatchMouseScrollEvent = function _dispatchMouseScrollEvent(nativeMouseEvent) {
          var _this$_mouseInput$dis4, _this$_mouseInput4;
          (_this$_mouseInput$dis4 = (_this$_mouseInput4 = this._mouseInput).dispatchScrollEvent) === null || _this$_mouseInput$dis4 === void 0 ? void 0 : _this$_mouseInput$dis4.call(_this$_mouseInput4, nativeMouseEvent);
        }

        /**
         * This should be a private method, but it's exposed for Editor Only.
         */;
        _proto2._dispatchKeyboardDownEvent = function _dispatchKeyboardDownEvent(nativeKeyboardEvent) {
          var _this$_keyboardInput$, _this$_keyboardInput;
          (_this$_keyboardInput$ = (_this$_keyboardInput = this._keyboardInput).dispatchKeyboardDownEvent) === null || _this$_keyboardInput$ === void 0 ? void 0 : _this$_keyboardInput$.call(_this$_keyboardInput, nativeKeyboardEvent);
        }
        /**
         * This should be a private method, but it's exposed for Editor Only.
         */;
        _proto2._dispatchKeyboardUpEvent = function _dispatchKeyboardUpEvent(nativeKeyboardEvent) {
          var _this$_keyboardInput$2, _this$_keyboardInput2;
          (_this$_keyboardInput$2 = (_this$_keyboardInput2 = this._keyboardInput).dispatchKeyboardUpEvent) === null || _this$_keyboardInput$2 === void 0 ? void 0 : _this$_keyboardInput$2.call(_this$_keyboardInput2, nativeKeyboardEvent);
        }

        /**
         * @en
         * Register a callback of a specific input event type.
         * @zh
         * 注册特定的输入事件回调。
         *
         * @param eventType - The event type
         * @param callback - The event listener's callback
         * @param target - The event listener's target and callee
         */;
        _proto2.on = function on(eventType, callback, target) {
          this._eventTarget.on(eventType, callback, target);
          return callback;
        }

        /**
         * @en
         * Register a callback of a specific input event type once.
         * @zh
         * 注册单次的输入事件回调。
         *
         * @param eventType - The event type
         * @param callback - The event listener's callback
         * @param target - The event listener's target and callee
         */;
        _proto2.once = function once(eventType, callback, target) {
          this._eventTarget.once(eventType, callback, target);
          return callback;
        }

        /**
         * @en
         * Unregister a callback of a specific input event type.
         * @zh
         * 取消注册特定的输入事件回调。
         *
         * @param eventType - The event type
         * @param callback - The event listener's callback
         * @param target - The event listener's target and callee
         */;
        _proto2.off = function off(eventType, callback, target) {
          if (EDITOR_NOT_IN_PREVIEW) {
            return;
          }
          this._eventTarget.off(eventType, callback, target);
        }

        /**
         * @en
         * Get touch object by touch ID.
         * @zh
         * 通过 touch ID 获取 touch对象。
         */;
        _proto2.getTouch = function getTouch(touchID) {
          return touchManager.getTouch(touchID);
        }

        /**
         * @en
         * Get all the current touches objects as array.
         * @zh
         * 获取当前 所有touch对象 的数组。
         */;
        _proto2.getAllTouches = function getAllTouches() {
          return touchManager.getAllTouches();
        }

        /**
         * @en
         * Get the number of touches.
         * @zh
         * 获取当前 touch 对象的数量。
         */;
        _proto2.getTouchCount = function getTouchCount() {
          return touchManager.getTouchCount();
        }

        /**
         * @en
         * Sets whether to enable the accelerometer event listener or not.
         *
         * @zh
         * 是否启用加速度计事件。
         */;
        _proto2.setAccelerometerEnabled = function setAccelerometerEnabled(isEnable) {
          if (EDITOR_NOT_IN_PREVIEW) {
            return;
          }
          if (isEnable) {
            this._accelerometerInput.start();
          } else {
            this._accelerometerInput.stop();
          }
        }

        /**
         * @en
         * Sets the accelerometer interval value.
         *
         * @zh
         * 设置加速度计间隔值。
         */;
        _proto2.setAccelerometerInterval = function setAccelerometerInterval(intervalInMileSeconds) {
          if (EDITOR_NOT_IN_PREVIEW) {
            return;
          }
          this._accelerometerInput.setInterval(intervalInMileSeconds);
        };
        _proto2._simulateEventTouch = function _simulateEventTouch(eventMouse) {
          var eventType = pointerEventTypeMap[eventMouse.type];
          var touchID = 0;
          var touch = touchManager.getOrCreateTouch(touchID, eventMouse.getLocationX(), eventMouse.getLocationY());
          if (!touch) {
            return;
          }
          var changedTouches = [touch];
          var eventTouch = new EventTouch(changedTouches, false, eventType, eventType === InputEventType.TOUCH_END ? [] : changedTouches);
          eventTouch.windowId = eventMouse.windowId;
          if (eventType === InputEventType.TOUCH_END) {
            touchManager.releaseTouch(touchID);
          }
          this._dispatchEventTouch(eventTouch);
        }

        /**
         * @engineInternal
         */;
        _proto2._registerEventDispatcher = function _registerEventDispatcher(eventDispatcher) {
          this._eventDispatcherList.push(eventDispatcher);
          this._eventDispatcherList.sort(function (a, b) {
            return b.priority - a.priority;
          });
        };
        _proto2._emitEvent = function _emitEvent(event) {
          var length = this._eventDispatcherList.length;
          for (var i = 0; i < length; ++i) {
            var dispatcher = this._eventDispatcherList[i];
            try {
              if (!dispatcher.dispatchEvent(event)) {
                break;
              }
            } catch (e) {
              this._clearEvents();
              dispatcher.onThrowException();
              throw e;
            }
          }
        };
        _proto2._registerEvent = function _registerEvent() {
          var self = this;
          var touchInput = self._touchInput;
          var mouseInput = self._mouseInput;
          var keyboardInput = self._keyboardInput;
          var handleInput = self._handleInput;
          if (sys.hasFeature(sys.Feature.INPUT_TOUCH)) {
            touchInput.on(InputEventType.TOUCH_START, function (event) {
              self._dispatchEventTouch(event);
            });
            touchInput.on(InputEventType.TOUCH_MOVE, function (event) {
              self._dispatchEventTouch(event);
            });
            touchInput.on(InputEventType.TOUCH_END, function (event) {
              self._dispatchEventTouch(event);
            });
            touchInput.on(InputEventType.TOUCH_CANCEL, function (event) {
              self._dispatchEventTouch(event);
            });
          }
          if (sys.hasFeature(sys.Feature.EVENT_MOUSE)) {
            mouseInput.on(InputEventType.MOUSE_DOWN, function (event) {
              self._needSimulateTouchMoveEvent = true;
              self._simulateEventTouch(event);
              self._dispatchEventMouse(event);
            });
            mouseInput.on(InputEventType.MOUSE_MOVE, function (event) {
              if (self._needSimulateTouchMoveEvent) {
                self._simulateEventTouch(event);
              }
              self._dispatchEventMouse(event);
            });
            mouseInput.on(InputEventType.MOUSE_UP, function (event) {
              self._needSimulateTouchMoveEvent = false;
              self._simulateEventTouch(event);
              self._dispatchEventMouse(event);
            });
            mouseInput.on(InputEventType.MOUSE_WHEEL, function (event) {
              self._dispatchEventMouse(event);
            });
            mouseInput.on(InputEventType.MOUSE_LEAVE, function (event) {
              self._dispatchEventMouse(event);
            });
            mouseInput.on(InputEventType.MOUSE_ENTER, function (event) {
              self._dispatchEventMouse(event);
            });
          }
          if (sys.hasFeature(sys.Feature.EVENT_KEYBOARD)) {
            var eventKeyboardList = self._eventKeyboardList;
            keyboardInput.on(InputEventType.KEY_DOWN, function (event) {
              self._dispatchOrPushEvent(event, eventKeyboardList);
            });
            keyboardInput.on(InputEventType.KEY_PRESSING, function (event) {
              self._dispatchOrPushEvent(event, eventKeyboardList);
            });
            keyboardInput.on(InputEventType.KEY_UP, function (event) {
              self._dispatchOrPushEvent(event, eventKeyboardList);
            });
          }
          if (sys.hasFeature(sys.Feature.EVENT_ACCELEROMETER)) {
            var eventAccelerationList = self._eventAccelerationList;
            self._accelerometerInput.on(InputEventType.DEVICEMOTION, function (event) {
              self._dispatchOrPushEvent(event, eventAccelerationList);
            });
          }
          if (HTML5 || NATIVE) {
            if (sys.hasFeature(sys.Feature.EVENT_GAMEPAD)) {
              var eventGamepadList = self._eventGamepadList;
              GamepadInputDevice._on(InputEventType.GAMEPAD_CHANGE, function (event) {
                self._dispatchOrPushEvent(event, eventGamepadList);
              });
              GamepadInputDevice._on(InputEventType.GAMEPAD_INPUT, function (event) {
                self._dispatchOrPushEvent(event, eventGamepadList);
              });
              GamepadInputDevice._on(InputEventType.HANDLE_POSE_INPUT, function (event) {
                self._dispatchOrPushEvent(event, eventGamepadList);
              });
            }
            if (sys.hasFeature(sys.Feature.EVENT_HANDLE)) {
              var eventHandleList = self._eventHandleList;
              handleInput._on(InputEventType.HANDLE_INPUT, function (event) {
                self._dispatchOrPushEvent(event, eventHandleList);
              });
              handleInput._on(InputEventType.HANDLE_POSE_INPUT, function (event) {
                self._dispatchOrPushEvent(event, eventHandleList);
              });
            }
            if (sys.hasFeature(sys.Feature.EVENT_HMD)) {
              var eventHMDList = self._eventHMDList;
              self._hmdInput._on(InputEventType.HMD_POSE_INPUT, function (event) {
                self._dispatchOrPushEvent(event, eventHMDList);
              });
            }
            if (sys.hasFeature(sys.Feature.EVENT_HANDHELD)) {
              var eventHandheldList = self._eventHandheldList;
              self._handheldInput._on(InputEventType.HANDHELD_POSE_INPUT, function (event) {
                self._dispatchOrPushEvent(event, eventHandheldList);
              });
            }
          }
        }

        /**
         * @engineInternal
         */;
        _proto2._clearEvents = function _clearEvents() {
          this._eventKeyboardList.length = 0;
          this._eventAccelerationList.length = 0;
          this._eventGamepadList.length = 0;
          this._eventHandleList.length = 0;
          this._eventHMDList.length = 0;
        };
        _proto2._dispatchOrPushEvent = function _dispatchOrPushEvent(event, eventList) {
          if (dispatchImmediately) {
            this._emitEvent(event);
          } else {
            eventList.push(event);
          }
        };
        _proto2._dispatchEventMouse = function _dispatchEventMouse(event) {
          this._emitEvent(event);
        };
        _proto2._dispatchEventTouch = function _dispatchEventTouch(eventTouch) {
          var touches = eventTouch.getTouches();
          var touchesLength = touches.length;
          for (var i = 0; i < touchesLength; ++i) {
            eventTouch.touch = touches[i];
            eventTouch.propagationStopped = eventTouch.propagationImmediateStopped = false;
            this._emitEvent(eventTouch);
          }
        }

        /**
         * @engineInternal
         */;
        _proto2._frameDispatchEvents = function _frameDispatchEvents() {
          if (dispatchImmediately) return;
          var eventHMDList = this._eventHMDList;
          // TODO: culling event queue
          for (var i = 0, length = eventHMDList.length; i < length; ++i) {
            var eventHMD = eventHMDList[i];
            this._emitEvent(eventHMD);
          }
          var eventHandheldList = this._eventHandheldList;
          // TODO: culling event queue
          for (var _i = 0, _length = eventHandheldList.length; _i < _length; ++_i) {
            var eventHandheld = eventHandheldList[_i];
            this._emitEvent(eventHandheld);
          }
          this._mouseInput.dispatchEventsInCache();
          this._touchInput.dispatchEventsInCache();
          var eventKeyboardList = this._eventKeyboardList;
          // TODO: culling event queue
          for (var _i2 = 0, _length2 = eventKeyboardList.length; _i2 < _length2; ++_i2) {
            var eventKeyboard = eventKeyboardList[_i2];
            this._emitEvent(eventKeyboard);
          }
          var eventAccelerationList = this._eventAccelerationList;
          // TODO: culling event queue
          for (var _i3 = 0, _length3 = eventAccelerationList.length; _i3 < _length3; ++_i3) {
            var eventAcceleration = eventAccelerationList[_i3];
            this._emitEvent(eventAcceleration);
          }
          var eventGamepadList = this._eventGamepadList;
          // TODO: culling event queue
          for (var _i4 = 0, _length4 = eventGamepadList.length; _i4 < _length4; ++_i4) {
            var eventGamepad = eventGamepadList[_i4];
            this._emitEvent(eventGamepad);
          }
          var eventHandleList = this._eventHandleList;
          // TODO: culling event queue
          for (var _i5 = 0, _length5 = eventHandleList.length; _i5 < _length5; ++_i5) {
            var eventHandle = eventHandleList[_i5];
            this._emitEvent(eventHandle);
          }
          this._clearEvents();
        };
        return Input;
      }());
      /**
       * @en
       * The singleton of the Input class, this singleton manages all events of input. include: touch, mouse, accelerometer, gamepad, handle, hmd and keyboard.
       *
       * @zh
       * 输入类单例，该单例管理所有的输入事件，包括：触摸、鼠标、加速计、游戏手柄、6DOF手柄、头戴显示器 和 键盘。
       *
       * @example
       * ```
       * input.on(InputEventType.DEVICEMOTION, this.onDeviceMotionEvent, this);
       * input.off(InputEventType.DEVICEMOTION, this.onDeviceMotionEvent, this);
       * ```
       */
      /**
       * @en The input event type
       * @zh 输入事件类型
       */
      Input.EventType = InputEventType;
      _export("input", input = new Input());
    }
  };
});