System.register("q-bundled:///fs/pal/input/minigame/handle-input.js", ["../../../cocos/core/event/index.js", "../input-source.js", "../../../cocos/core/math/index.js"], function (_export, _context) {
  "use strict";

  var EventTarget, InputSourceButton, InputSourceStick, InputSourcePosition, InputSourceOrientation, InputSourceTouch, Vec3, Quat, HandleInputDevice;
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
  _export("HandleInputDevice", void 0);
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
      _export("HandleInputDevice", HandleInputDevice = class HandleInputDevice {
        get buttonNorth() {
          return this._buttonNorth;
        }
        get buttonEast() {
          return this._buttonEast;
        }
        get buttonWest() {
          return this._buttonWest;
        }
        get buttonSouth() {
          return this._buttonSouth;
        }
        get buttonTriggerLeft() {
          return this._buttonTriggerLeft;
        }
        get buttonTriggerRight() {
          return this._buttonTriggerRight;
        }
        get triggerLeft() {
          return this._triggerLeft;
        }
        get triggerRight() {
          return this._triggerRight;
        }
        get gripLeft() {
          return this._gripLeft;
        }
        get gripRight() {
          return this._gripRight;
        }
        get leftStick() {
          return this._leftStick;
        }
        get rightStick() {
          return this._rightStick;
        }
        get buttonLeftStick() {
          return this._buttonLeftStick;
        }
        get buttonRightStick() {
          return this._buttonRightStick;
        }
        get buttonOptions() {
          return this._buttonOptions;
        }
        get buttonStart() {
          return this._buttonStart;
        }
        get handLeftPosition() {
          return this._handLeftPosition;
        }
        get handLeftOrientation() {
          return this._handLeftOrientation;
        }
        get handRightPosition() {
          return this._handRightPosition;
        }
        get handRightOrientation() {
          return this._handRightOrientation;
        }
        get aimLeftPosition() {
          return this._aimLeftPosition;
        }
        get aimLeftOrientation() {
          return this._aimLeftOrientation;
        }
        get aimRightPosition() {
          return this._aimRightPosition;
        }
        get aimRightOrientation() {
          return this._aimRightOrientation;
        }
        get touchButtonA() {
          return this._touchButtonA;
        }
        get touchButtonB() {
          return this._touchButtonB;
        }
        get touchButtonX() {
          return this._touchButtonX;
        }
        get touchButtonY() {
          return this._touchButtonY;
        }
        get touchButtonTriggerLeft() {
          return this._touchButtonTriggerLeft;
        }
        get touchButtonTriggerRight() {
          return this._touchButtonTriggerRight;
        }
        get touchButtonThumbStickLeft() {
          return this._touchButtonThumbStickLeft;
        }
        get touchButtonThumbStickRight() {
          return this._touchButtonThumbStickRight;
        }
        constructor() {
          this._eventTarget = new EventTarget();
          this._initInputSource();
        }

        /**
         * @engineInternal
         */
        _on(eventType, callback, target) {
          this._eventTarget.on(eventType, callback, target);
        }
        _initInputSource() {
          const self = this;
          self._buttonNorth = new InputSourceButton();
          self._buttonNorth.getValue = () => 0;
          self._buttonEast = new InputSourceButton();
          self._buttonEast.getValue = () => 0;
          self._buttonWest = new InputSourceButton();
          self._buttonWest.getValue = () => 0;
          self._buttonSouth = new InputSourceButton();
          self._buttonSouth.getValue = () => 0;
          self._buttonTriggerLeft = new InputSourceButton();
          self._buttonTriggerLeft.getValue = () => 0;
          self._buttonTriggerRight = new InputSourceButton();
          self._buttonTriggerRight.getValue = () => 0;
          self._triggerLeft = new InputSourceButton();
          self._triggerLeft.getValue = () => 0;
          self._triggerRight = new InputSourceButton();
          self._triggerRight.getValue = () => 0;
          self._gripLeft = new InputSourceButton();
          self._gripLeft.getValue = () => 0;
          self._gripRight = new InputSourceButton();
          self._gripRight.getValue = () => 0;
          self._buttonLeftStick = new InputSourceButton();
          self._buttonLeftStick.getValue = () => 0;
          const leftStickUp = new InputSourceButton();
          leftStickUp.getValue = () => 0;
          const leftStickDown = new InputSourceButton();
          leftStickDown.getValue = () => 0;
          const leftStickLeft = new InputSourceButton();
          leftStickLeft.getValue = () => 0;
          const leftStickRight = new InputSourceButton();
          leftStickRight.getValue = () => 0;
          self._leftStick = new InputSourceStick({
            up: leftStickUp,
            down: leftStickDown,
            left: leftStickLeft,
            right: leftStickRight
          });
          self._buttonRightStick = new InputSourceButton();
          self._buttonRightStick.getValue = () => 0;
          const rightStickUp = new InputSourceButton();
          rightStickUp.getValue = () => 0;
          const rightStickDown = new InputSourceButton();
          rightStickDown.getValue = () => 0;
          const rightStickLeft = new InputSourceButton();
          rightStickLeft.getValue = () => 0;
          const rightStickRight = new InputSourceButton();
          rightStickRight.getValue = () => 0;
          self._rightStick = new InputSourceStick({
            up: rightStickUp,
            down: rightStickDown,
            left: rightStickLeft,
            right: rightStickRight
          });
          self._buttonOptions = new InputSourceButton();
          self._buttonOptions.getValue = () => 0;
          self._buttonStart = new InputSourceButton();
          self._buttonStart.getValue = () => 0;
          self._handLeftPosition = new InputSourcePosition();
          self._handLeftPosition.getValue = () => Vec3.ZERO;
          self._handLeftOrientation = new InputSourceOrientation();
          self._handLeftOrientation.getValue = () => Quat.IDENTITY;
          self._handRightPosition = new InputSourcePosition();
          self._handRightPosition.getValue = () => Vec3.ZERO;
          self._handRightOrientation = new InputSourceOrientation();
          self._handRightOrientation.getValue = () => Quat.IDENTITY;
          self._aimLeftPosition = new InputSourcePosition();
          self._aimLeftPosition.getValue = () => Vec3.ZERO;
          self._aimLeftOrientation = new InputSourceOrientation();
          self._aimLeftOrientation.getValue = () => Quat.IDENTITY;
          self._aimRightPosition = new InputSourcePosition();
          self._aimRightPosition.getValue = () => Vec3.ZERO;
          self._aimRightOrientation = new InputSourceOrientation();
          self._aimRightOrientation.getValue = () => Quat.IDENTITY;
          self._touchButtonA = new InputSourceTouch();
          self._touchButtonA.getValue = () => 0;
          self._touchButtonB = new InputSourceTouch();
          self._touchButtonB.getValue = () => 0;
          self._touchButtonX = new InputSourceTouch();
          self._touchButtonX.getValue = () => 0;
          self._touchButtonY = new InputSourceTouch();
          self._touchButtonY.getValue = () => 0;
          self._touchButtonTriggerLeft = new InputSourceTouch();
          self._touchButtonTriggerLeft.getValue = () => 0;
          self._touchButtonTriggerRight = new InputSourceTouch();
          self._touchButtonTriggerRight.getValue = () => 0;
          self._touchButtonThumbStickLeft = new InputSourceTouch();
          self._touchButtonThumbStickLeft.getValue = () => 0;
          self._touchButtonThumbStickRight = new InputSourceTouch();
          self._touchButtonThumbStickRight.getValue = () => 0;
        }
      });
    }
  };
});