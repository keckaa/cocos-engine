System.register("q-bundled:///fs/cocos/tween/actions/action-instant.js", ["./action.js", "../../misc/renderer.js"], function (_export, _context) {
  "use strict";

  var FiniteTimeAction, Renderer, ActionInstant, Show, Hide, ToggleVisibility, RemoveSelf, CallFunc;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
  function _inheritsLoose(subClass, superClass) { subClass.prototype = Object.create(superClass.prototype); subClass.prototype.constructor = subClass; _setPrototypeOf(subClass, superClass); }
  function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); } /*
                                                                                                                                                                                                            Copyright (c) 2008-2010 Ricardo Quesada
                                                                                                                                                                                                            Copyright (c) 2011-2012 cocos2d-x.org
                                                                                                                                                                                                            Copyright (c) 2013-2016 Chukong Technologies Inc.
                                                                                                                                                                                                            Copyright (c) 2017-2023 Xiamen Yaji Software Co., Ltd.
                                                                                                                                                                                                           
                                                                                                                                                                                                            http://www.cocos2d-x.org
                                                                                                                                                                                                           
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
  /**
   * @en Show the Node.
   * @zh 立即显示。
   * @method show
   * @return {Show}
   * @example
   * // example
   * var showAction = show();
   */
  function show() {
    return new Show();
  }

  /*
   * Hide the node.
   * @class Hide
   * @extends ActionInstant
   */

  /**
   * @en Hide the node.
   * @zh 立即隐藏。
   * @method hide
   * @return {Hide}
   * @example
   * // example
   * var hideAction = hide();
   */
  function hide() {
    return new Hide();
  }

  /*
   * Toggles the visibility of a node.
   * @class ToggleVisibility
   * @extends ActionInstant
   */

  /**
   * @en Toggles the visibility of a node.
   * @zh 显隐状态切换。
   * @method toggleVisibility
   * @return {ToggleVisibility}
   * @example
   * // example
   * var toggleVisibilityAction = toggleVisibility();
   */
  function toggleVisibility() {
    return new ToggleVisibility();
  }

  /*
   * Delete self in the next frame.
   * @class RemoveSelf
   * @extends ActionInstant
   * @param {Boolean} [isNeedCleanUp=true]
   *
   * @example
   * // example
   * var removeSelfAction = new RemoveSelf(false);
   */

  /**
   * @en Create a RemoveSelf object with a flag indicate whether the target should be cleaned up while removing.
   * @zh 从父节点移除自身。
   * @method removeSelf
   * @param {Boolean} [isNeedCleanUp = true]
   * @return {RemoveSelf}
   *
   * @example
   * // example
   * var removeSelfAction = removeSelf();
   */
  function removeSelf(isNeedCleanUp) {
    return new RemoveSelf(isNeedCleanUp);
  }
  /**
   * @en Creates the action with the callback.
   * @zh 执行回调函数。
   * @method callFunc
   * @param {function} selector
   * @param {object} [selectorTarget=null]
   * @param {*} [data=null] - data for function, it accepts all data types.
   * @return {ActionInstant}
   * @example
   * // example
   * // CallFunc without data
   * var finish = callFunc(this.removeSprite, this);
   *
   * // CallFunc with data
   * var finish = callFunc(this.removeFromParentAndCleanup, this._grossini,  true);
   */
  function callFunc(selector, selectorTarget, data) {
    return new CallFunc(selector, selectorTarget, data);
  }
  _export({
    show: show,
    hide: hide,
    toggleVisibility: toggleVisibility,
    removeSelf: removeSelf,
    callFunc: callFunc
  });
  return {
    setters: [function (_actionJs) {
      FiniteTimeAction = _actionJs.FiniteTimeAction;
    }, function (_miscRendererJs) {
      Renderer = _miscRendererJs.Renderer;
    }],
    execute: function () {
      /**
       * @en Instant actions are immediate actions. They don't have a duration like the ActionInterval actions.
       * @zh 即时动作，这种动作立即就会执行，继承自 FiniteTimeAction。
       * @class ActionInstant
       * @extends FiniteTimeAction
       */
      _export("ActionInstant", ActionInstant = /*#__PURE__*/function (_FiniteTimeAction) {
        _inheritsLoose(ActionInstant, _FiniteTimeAction);
        function ActionInstant() {
          return _FiniteTimeAction.apply(this, arguments) || this;
        }
        var _proto = ActionInstant.prototype;
        _proto.isDone = function isDone() {
          return true;
        };
        _proto.step = function step(_dt) {
          this.update(1);
        };
        _proto.update = function update(_dt) {
          // nothing
        }

        /**
         * returns a reversed action. <br />
         * For example: <br />
         * - The action is x coordinates of 0 move to 100. <br />
         * - The reversed action will be x of 100 move to 0.
         * @returns {Action}
         */;
        _proto.reverse = function reverse() {
          return this.clone();
        };
        _proto.isUnknownDuration = function isUnknownDuration() {
          return false;
        };
        return ActionInstant;
      }(FiniteTimeAction));
      /*
       * Show the node.
       * @class Show
       * @extends ActionInstant
       */
      _export("Show", Show = /*#__PURE__*/function (_ActionInstant) {
        _inheritsLoose(Show, _ActionInstant);
        function Show() {
          return _ActionInstant.apply(this, arguments) || this;
        }
        var _proto2 = Show.prototype;
        _proto2.update = function update(_dt) {
          var target = this._getWorkerTarget();
          if (!target) return;
          var _renderComps = target.getComponentsInChildren(Renderer);
          for (var i = 0; i < _renderComps.length; ++i) {
            var render = _renderComps[i];
            render.enabled = true;
          }
        };
        _proto2.reverse = function reverse() {
          return new Hide();
        };
        _proto2.clone = function clone() {
          var action = new Show();
          action._id = this._id;
          return action;
        };
        _proto2.toString = function toString() {
          return '<Show>';
        };
        return Show;
      }(ActionInstant));
      _export("Hide", Hide = /*#__PURE__*/function (_ActionInstant2) {
        _inheritsLoose(Hide, _ActionInstant2);
        function Hide() {
          return _ActionInstant2.apply(this, arguments) || this;
        }
        var _proto3 = Hide.prototype;
        _proto3.update = function update(_dt) {
          var target = this._getWorkerTarget();
          if (!target) return;
          var _renderComps = target.getComponentsInChildren(Renderer);
          for (var i = 0; i < _renderComps.length; ++i) {
            var render = _renderComps[i];
            render.enabled = false;
          }
        };
        _proto3.reverse = function reverse() {
          return new Show();
        };
        _proto3.clone = function clone() {
          var action = new Hide();
          action._id = this._id;
          return action;
        };
        _proto3.toString = function toString() {
          return '<Hide>';
        };
        return Hide;
      }(ActionInstant));
      _export("ToggleVisibility", ToggleVisibility = /*#__PURE__*/function (_ActionInstant3) {
        _inheritsLoose(ToggleVisibility, _ActionInstant3);
        function ToggleVisibility() {
          return _ActionInstant3.apply(this, arguments) || this;
        }
        var _proto4 = ToggleVisibility.prototype;
        _proto4.update = function update(_dt) {
          var target = this._getWorkerTarget();
          if (!target) return;
          var _renderComps = target.getComponentsInChildren(Renderer);
          for (var i = 0; i < _renderComps.length; ++i) {
            var render = _renderComps[i];
            render.enabled = !render.enabled;
          }
        };
        _proto4.reverse = function reverse() {
          return new ToggleVisibility();
        };
        _proto4.clone = function clone() {
          var action = new ToggleVisibility();
          action._id = this._id;
          return action;
        };
        _proto4.toString = function toString() {
          return '<ToggleVisibility>';
        };
        return ToggleVisibility;
      }(ActionInstant));
      _export("RemoveSelf", RemoveSelf = /*#__PURE__*/function (_ActionInstant4) {
        _inheritsLoose(RemoveSelf, _ActionInstant4);
        function RemoveSelf(isNeedCleanUp) {
          var _this;
          _this = _ActionInstant4.call(this) || this;
          _this._isNeedCleanUp = true;
          if (isNeedCleanUp !== undefined) _this.init(isNeedCleanUp);
          return _this;
        }
        var _proto5 = RemoveSelf.prototype;
        _proto5.update = function update(_dt) {
          var target = this._getWorkerTarget();
          if (!target) return;
          target.removeFromParent();
          if (this._isNeedCleanUp) {
            target.destroy();
          }
        };
        _proto5.init = function init(isNeedCleanUp) {
          this._isNeedCleanUp = isNeedCleanUp;
          return true;
        };
        _proto5.reverse = function reverse() {
          return new RemoveSelf(this._isNeedCleanUp);
        };
        _proto5.clone = function clone() {
          var action = new RemoveSelf(this._isNeedCleanUp);
          action._id = this._id;
          return action;
        };
        _proto5.toString = function toString() {
          return '<RemoveSelf>';
        };
        return RemoveSelf;
      }(ActionInstant));
      /*
       * Calls a 'callback'.
       * @class CallFunc
       * @extends ActionInstant
       * @param {function} selector
       * @param {object} [selectorTarget=null]
       * @param {*} [data=null] data for function, it accepts all data types.
       * @example
       * // example
       * // CallFunc without data
       * var finish = new CallFunc(this.removeSprite, this);
       *
       * // CallFunc with data
       * var finish = new CallFunc(this.removeFromParentAndCleanup, this,  true);
       */
      _export("CallFunc", CallFunc = /*#__PURE__*/function (_ActionInstant5) {
        _inheritsLoose(CallFunc, _ActionInstant5);
        /*
         * Constructor function, override it to extend the construction behavior, remember to call "super()". <br />
         * Creates a CallFunc action with the callback.
         * @param callback The callback function
         * @param callbackThis The this object for callback
         * @param data The custom data passed to the callback function, it accepts all data types.
         */
        function CallFunc(selector, callbackThis, data) {
          var _this2;
          _this2 = _ActionInstant5.call(this) || this;
          _this2._callbackThis = undefined;
          _this2._callback = undefined;
          _this2._data = undefined;
          _this2.initWithFunction(selector, callbackThis, data);
          return _this2;
        }

        /*
         * Initializes the action with a function or function and its target
         * @param callback The callback function
         * @param callbackThis The this object for callback
         * @param data The custom data passed to the callback function, it accepts all data types.
         * @return This function always returns true.
         */
        var _proto6 = CallFunc.prototype;
        _proto6.initWithFunction = function initWithFunction(callback, callbackThis, data) {
          if (callback) {
            this._callback = callback;
          }
          if (callbackThis) {
            this._callbackThis = callbackThis;
          }
          if (data !== undefined) {
            this._data = data;
          }
          return true;
        }

        /*
         * execute the function.
         */;
        _proto6.execute = function execute() {
          if (this._callback) {
            var _target = this._getWorkerTarget();
            this._callback.call(this._callbackThis, _target, this._data);
          }
        };
        _proto6.update = function update(_dt) {
          this.execute();
        }

        /*
         * Get selectorTarget.
         * @mangle
         */;
        _proto6.getTargetCallback = function getTargetCallback() {
          return this._callbackThis;
        }

        /*
         * Set selectorTarget.
         * @mangle
         */;
        _proto6.setTargetCallback = function setTargetCallback(sel) {
          if (sel !== this._callbackThis) {
            this._callbackThis = sel;
          }
        };
        _proto6.clone = function clone() {
          var action = new CallFunc();
          action._id = this._id;
          if (this._callback) action.initWithFunction(this._callback, this._callbackThis, this._data);
          return action;
        };
        _proto6.toString = function toString() {
          return "<CallFunc>";
        };
        return CallFunc;
      }(ActionInstant));
    }
  };
});