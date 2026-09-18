System.register("q-bundled:///fs/pal/input/minigame/gamepad-input.js", ["../../../cocos/core/event/event-target.js", "../input-source.js", "../../../cocos/core/index.js"], function (_export, _context) {
  "use strict";

  var EventTarget, InputSourceButton, InputSourceDpad, InputSourceOrientation, InputSourcePosition, InputSourceStick, Quat, Vec3, GamepadInputDevice;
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
  _export("GamepadInputDevice", void 0);
  return {
    setters: [function (_cocosCoreEventEventTargetJs) {
      EventTarget = _cocosCoreEventEventTargetJs.EventTarget;
    }, function (_inputSourceJs) {
      InputSourceButton = _inputSourceJs.InputSourceButton;
      InputSourceDpad = _inputSourceJs.InputSourceDpad;
      InputSourceOrientation = _inputSourceJs.InputSourceOrientation;
      InputSourcePosition = _inputSourceJs.InputSourcePosition;
      InputSourceStick = _inputSourceJs.InputSourceStick;
    }, function (_cocosCoreIndexJs) {
      Quat = _cocosCoreIndexJs.Quat;
      Vec3 = _cocosCoreIndexJs.Vec3;
    }],
    execute: function () {
      _export("GamepadInputDevice", GamepadInputDevice = class GamepadInputDevice {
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
        get buttonL1() {
          return this._buttonL1;
        }
        get buttonL2() {
          return this._buttonL2;
        }
        get buttonL3() {
          return this._buttonL3;
        }
        get buttonR1() {
          return this._buttonR1;
        }
        get buttonR2() {
          return this._buttonR2;
        }
        get buttonR3() {
          return this._buttonR3;
        }
        // public get buttonTouchPad () { return this._buttonTouchPad; }
        // public get buttonHome () { return this._buttonHome; }
        get buttonShare() {
          return this._buttonShare;
        }
        get buttonOptions() {
          return this._buttonOptions;
        }
        get dpad() {
          return this._dpad;
        }
        get leftStick() {
          return this._leftStick;
        }
        get rightStick() {
          return this._rightStick;
        }
        get buttonStart() {
          return this._buttonStart;
        }
        get gripLeft() {
          return this._gripLeft;
        }
        get gripRight() {
          return this._gripRight;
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
        get deviceId() {
          return this._deviceId;
        }
        get connected() {
          return this._connected;
        }
        constructor(deviceId) {
          this._deviceId = -1;
          this._connected = false;
          this._deviceId = deviceId;
          this._initInputSource();
        }

        /**
         * @engineInternal
         */
        static _init() {
          // not supported
        }

        /**
         * @engineInternal
         */
        static _on(eventType, cb, target) {
          GamepadInputDevice._eventTarget.on(eventType, cb, target);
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
          self._buttonL1 = new InputSourceButton();
          self._buttonL1.getValue = () => 0;
          self._buttonL2 = new InputSourceButton();
          self._buttonL2.getValue = () => 0;
          self._buttonL3 = new InputSourceButton();
          self._buttonL3.getValue = () => 0;
          self._buttonR1 = new InputSourceButton();
          self._buttonR1.getValue = () => 0;
          self._buttonR2 = new InputSourceButton();
          self._buttonR2.getValue = () => 0;
          self._buttonR3 = new InputSourceButton();
          self._buttonR3.getValue = () => 0;

          // self._buttonTouchPad = new InputSourceButton();
          // self._buttonTouchPad.getValue = () => 0;
          // self._buttonHome = new InputSourceButton();
          // self._buttonHome.getValue = () => 0;

          self._buttonShare = new InputSourceButton();
          self._buttonShare.getValue = () => 0;
          self._buttonOptions = new InputSourceButton();
          self._buttonOptions.getValue = () => 0;
          const dpadUp = new InputSourceButton();
          dpadUp.getValue = () => 0;
          const dpadDown = new InputSourceButton();
          dpadDown.getValue = () => 0;
          const dpadLeft = new InputSourceButton();
          dpadLeft.getValue = () => 0;
          const dpadRight = new InputSourceButton();
          dpadRight.getValue = () => 0;
          self._dpad = new InputSourceDpad({
            up: dpadUp,
            down: dpadDown,
            left: dpadLeft,
            right: dpadRight
          });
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
          self._buttonStart = new InputSourceButton();
          self._buttonStart.getValue = () => 0;
          self._gripLeft = new InputSourceButton();
          self._gripLeft.getValue = () => 0;
          self._gripRight = new InputSourceButton();
          self._gripRight.getValue = () => 0;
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
        }
      });
      GamepadInputDevice.all = [];
      GamepadInputDevice.xr = null;
      GamepadInputDevice._eventTarget = new EventTarget();
    }
  };
});