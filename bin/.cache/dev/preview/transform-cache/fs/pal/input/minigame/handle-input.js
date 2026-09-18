System.register("q-bundled:///fs/pal/input/minigame/handle-input.js", ["../../../cocos/core/event/index.js", "../input-source.js", "../../../cocos/core/math/index.js"], function (_export, _context) {
  "use strict";

  var EventTarget, InputSourceButton, InputSourceStick, InputSourcePosition, InputSourceOrientation, InputSourceTouch, Vec3, Quat, HandleInputDevice;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
  function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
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
    setters: [function (_cocosCoreEventIndexJs) {
      EventTarget = _cocosCoreEventIndexJs.EventTarget;
    }, function (_inputSourceJs) {
      InputSourceButton = _inputSourceJs.InputSourceButton;
      InputSourceStick = _inputSourceJs.InputSourceStick;
      InputSourcePosition = _inputSourceJs.InputSourcePosition;
      InputSourceOrientation = _inputSourceJs.InputSourceOrientation;
      InputSourceTouch = _inputSourceJs.InputSourceTouch;
    }, function (_cocosCoreMathIndexJs) {
      Vec3 = _cocosCoreMathIndexJs.Vec3;
      Quat = _cocosCoreMathIndexJs.Quat;
    }],
    execute: function () {
      _export("HandleInputDevice", HandleInputDevice = /*#__PURE__*/function () {
        function HandleInputDevice() {
          this._eventTarget = new EventTarget();
          this._initInputSource();
        }

        /**
         * @engineInternal
         */
        var _proto = HandleInputDevice.prototype;
        _proto._on = function _on(eventType, callback, target) {
          this._eventTarget.on(eventType, callback, target);
        };
        _proto._initInputSource = function _initInputSource() {
          var self = this;
          self._buttonNorth = new InputSourceButton();
          self._buttonNorth.getValue = function () {
            return 0;
          };
          self._buttonEast = new InputSourceButton();
          self._buttonEast.getValue = function () {
            return 0;
          };
          self._buttonWest = new InputSourceButton();
          self._buttonWest.getValue = function () {
            return 0;
          };
          self._buttonSouth = new InputSourceButton();
          self._buttonSouth.getValue = function () {
            return 0;
          };
          self._buttonTriggerLeft = new InputSourceButton();
          self._buttonTriggerLeft.getValue = function () {
            return 0;
          };
          self._buttonTriggerRight = new InputSourceButton();
          self._buttonTriggerRight.getValue = function () {
            return 0;
          };
          self._triggerLeft = new InputSourceButton();
          self._triggerLeft.getValue = function () {
            return 0;
          };
          self._triggerRight = new InputSourceButton();
          self._triggerRight.getValue = function () {
            return 0;
          };
          self._gripLeft = new InputSourceButton();
          self._gripLeft.getValue = function () {
            return 0;
          };
          self._gripRight = new InputSourceButton();
          self._gripRight.getValue = function () {
            return 0;
          };
          self._buttonLeftStick = new InputSourceButton();
          self._buttonLeftStick.getValue = function () {
            return 0;
          };
          var leftStickUp = new InputSourceButton();
          leftStickUp.getValue = function () {
            return 0;
          };
          var leftStickDown = new InputSourceButton();
          leftStickDown.getValue = function () {
            return 0;
          };
          var leftStickLeft = new InputSourceButton();
          leftStickLeft.getValue = function () {
            return 0;
          };
          var leftStickRight = new InputSourceButton();
          leftStickRight.getValue = function () {
            return 0;
          };
          self._leftStick = new InputSourceStick({
            up: leftStickUp,
            down: leftStickDown,
            left: leftStickLeft,
            right: leftStickRight
          });
          self._buttonRightStick = new InputSourceButton();
          self._buttonRightStick.getValue = function () {
            return 0;
          };
          var rightStickUp = new InputSourceButton();
          rightStickUp.getValue = function () {
            return 0;
          };
          var rightStickDown = new InputSourceButton();
          rightStickDown.getValue = function () {
            return 0;
          };
          var rightStickLeft = new InputSourceButton();
          rightStickLeft.getValue = function () {
            return 0;
          };
          var rightStickRight = new InputSourceButton();
          rightStickRight.getValue = function () {
            return 0;
          };
          self._rightStick = new InputSourceStick({
            up: rightStickUp,
            down: rightStickDown,
            left: rightStickLeft,
            right: rightStickRight
          });
          self._buttonOptions = new InputSourceButton();
          self._buttonOptions.getValue = function () {
            return 0;
          };
          self._buttonStart = new InputSourceButton();
          self._buttonStart.getValue = function () {
            return 0;
          };
          self._handLeftPosition = new InputSourcePosition();
          self._handLeftPosition.getValue = function () {
            return Vec3.ZERO;
          };
          self._handLeftOrientation = new InputSourceOrientation();
          self._handLeftOrientation.getValue = function () {
            return Quat.IDENTITY;
          };
          self._handRightPosition = new InputSourcePosition();
          self._handRightPosition.getValue = function () {
            return Vec3.ZERO;
          };
          self._handRightOrientation = new InputSourceOrientation();
          self._handRightOrientation.getValue = function () {
            return Quat.IDENTITY;
          };
          self._aimLeftPosition = new InputSourcePosition();
          self._aimLeftPosition.getValue = function () {
            return Vec3.ZERO;
          };
          self._aimLeftOrientation = new InputSourceOrientation();
          self._aimLeftOrientation.getValue = function () {
            return Quat.IDENTITY;
          };
          self._aimRightPosition = new InputSourcePosition();
          self._aimRightPosition.getValue = function () {
            return Vec3.ZERO;
          };
          self._aimRightOrientation = new InputSourceOrientation();
          self._aimRightOrientation.getValue = function () {
            return Quat.IDENTITY;
          };
          self._touchButtonA = new InputSourceTouch();
          self._touchButtonA.getValue = function () {
            return 0;
          };
          self._touchButtonB = new InputSourceTouch();
          self._touchButtonB.getValue = function () {
            return 0;
          };
          self._touchButtonX = new InputSourceTouch();
          self._touchButtonX.getValue = function () {
            return 0;
          };
          self._touchButtonY = new InputSourceTouch();
          self._touchButtonY.getValue = function () {
            return 0;
          };
          self._touchButtonTriggerLeft = new InputSourceTouch();
          self._touchButtonTriggerLeft.getValue = function () {
            return 0;
          };
          self._touchButtonTriggerRight = new InputSourceTouch();
          self._touchButtonTriggerRight.getValue = function () {
            return 0;
          };
          self._touchButtonThumbStickLeft = new InputSourceTouch();
          self._touchButtonThumbStickLeft.getValue = function () {
            return 0;
          };
          self._touchButtonThumbStickRight = new InputSourceTouch();
          self._touchButtonThumbStickRight.getValue = function () {
            return 0;
          };
        };
        _createClass(HandleInputDevice, [{
          key: "buttonNorth",
          get: function get() {
            return this._buttonNorth;
          }
        }, {
          key: "buttonEast",
          get: function get() {
            return this._buttonEast;
          }
        }, {
          key: "buttonWest",
          get: function get() {
            return this._buttonWest;
          }
        }, {
          key: "buttonSouth",
          get: function get() {
            return this._buttonSouth;
          }
        }, {
          key: "buttonTriggerLeft",
          get: function get() {
            return this._buttonTriggerLeft;
          }
        }, {
          key: "buttonTriggerRight",
          get: function get() {
            return this._buttonTriggerRight;
          }
        }, {
          key: "triggerLeft",
          get: function get() {
            return this._triggerLeft;
          }
        }, {
          key: "triggerRight",
          get: function get() {
            return this._triggerRight;
          }
        }, {
          key: "gripLeft",
          get: function get() {
            return this._gripLeft;
          }
        }, {
          key: "gripRight",
          get: function get() {
            return this._gripRight;
          }
        }, {
          key: "leftStick",
          get: function get() {
            return this._leftStick;
          }
        }, {
          key: "rightStick",
          get: function get() {
            return this._rightStick;
          }
        }, {
          key: "buttonLeftStick",
          get: function get() {
            return this._buttonLeftStick;
          }
        }, {
          key: "buttonRightStick",
          get: function get() {
            return this._buttonRightStick;
          }
        }, {
          key: "buttonOptions",
          get: function get() {
            return this._buttonOptions;
          }
        }, {
          key: "buttonStart",
          get: function get() {
            return this._buttonStart;
          }
        }, {
          key: "handLeftPosition",
          get: function get() {
            return this._handLeftPosition;
          }
        }, {
          key: "handLeftOrientation",
          get: function get() {
            return this._handLeftOrientation;
          }
        }, {
          key: "handRightPosition",
          get: function get() {
            return this._handRightPosition;
          }
        }, {
          key: "handRightOrientation",
          get: function get() {
            return this._handRightOrientation;
          }
        }, {
          key: "aimLeftPosition",
          get: function get() {
            return this._aimLeftPosition;
          }
        }, {
          key: "aimLeftOrientation",
          get: function get() {
            return this._aimLeftOrientation;
          }
        }, {
          key: "aimRightPosition",
          get: function get() {
            return this._aimRightPosition;
          }
        }, {
          key: "aimRightOrientation",
          get: function get() {
            return this._aimRightOrientation;
          }
        }, {
          key: "touchButtonA",
          get: function get() {
            return this._touchButtonA;
          }
        }, {
          key: "touchButtonB",
          get: function get() {
            return this._touchButtonB;
          }
        }, {
          key: "touchButtonX",
          get: function get() {
            return this._touchButtonX;
          }
        }, {
          key: "touchButtonY",
          get: function get() {
            return this._touchButtonY;
          }
        }, {
          key: "touchButtonTriggerLeft",
          get: function get() {
            return this._touchButtonTriggerLeft;
          }
        }, {
          key: "touchButtonTriggerRight",
          get: function get() {
            return this._touchButtonTriggerRight;
          }
        }, {
          key: "touchButtonThumbStickLeft",
          get: function get() {
            return this._touchButtonThumbStickLeft;
          }
        }, {
          key: "touchButtonThumbStickRight",
          get: function get() {
            return this._touchButtonThumbStickRight;
          }
        }]);
        return HandleInputDevice;
      }());
    }
  };
});