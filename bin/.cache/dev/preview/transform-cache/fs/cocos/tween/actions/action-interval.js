System.register("q-bundled:///fs/cocos/tween/actions/action-interval.js", ["./action.js", "../../core/index.js", "./action-instant.js"], function (_export, _context) {
  "use strict";

  var FiniteTimeAction, macro, logID, errorID, ActionInstant, DummyAction, ActionInterval, Sequence, Repeat, RepeatForever, Spawn, DelayTime, ReverseTime, ActionCustomUpdate;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
  function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }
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
  function sequenceActionWithOneTwo(actionOne, actionTwo) {
    var sequence = new Sequence();
    sequence.initWithTwoActions(actionOne, actionTwo);
    return sequence;
  }

  /*
   * Runs actions sequentially, one after another.
   */

  /**
   * @en
   * Helper constructor to create an array of sequenceable actions
   * The created action will run actions sequentially, one after another.
   * @zh 顺序执行动作，创建的动作将按顺序依次运行。
   * @method sequence
   * @param {FiniteTimeAction|FiniteTimeAction[]} actionOrActionArray
   * @param {FiniteTimeAction} ...tempArray
   * @return {Sequence}
   * @example
   * import { sequence } from 'cc';
   *
   * // Create sequence with actions
   * const seq = sequence(act1, act2);
   *
   * // Create sequence with array
   * const seq = sequence(actArray);
   */
  // todo: It should be use new
  function sequence(actions) {
    return new Sequence(actions);
  }

  /*
   * Repeats an action a number of times.
   * To repeat an action forever use the CCRepeatForever action.
   * @class Repeat
   * @extends ActionInterval
   * @param {FiniteTimeAction} action
   * @param {Number} times
   * @example
   * import { Repeat, sequence } from 'cc';
   * const rep = new Repeat(sequence(jump2, jump1), 5);
   */

  /**
   * @en Creates a Repeat action. Times is an unsigned integer between 1 and pow(2,30)
   * @zh 重复动作，可以按一定次数重复一个动，如果想永远重复一个动作请使用 repeatForever 动作来完成。
   * @method repeat
   * @param {FiniteTimeAction} action
   * @param {Number} times
   * @return {Action}
   * @example
   * import { repeat, sequence } from 'cc';
   * const rep = repeat(sequence(jump2, jump1), 5);
   */
  function repeat(action, times) {
    return new Repeat(action, times);
  }

  /*
   * Repeats an action for ever.  <br/>
   * To repeat the an action for a limited number of times use the Repeat action. <br/>
   * @warning This action can't be Sequenceable because it is not an IntervalAction
   * @class RepeatForever
   * @extends ActionInterval
   * @param {ActionInterval} action
   * @example
   * import { sequence, RepeatForever } from 'cc';
   * const rep = new RepeatForever(sequence(jump2, jump1), 5);
   */

  /**
   * @en Create a acton which repeat forever, as it runs forever, it can't be added into `sequence` and `spawn`.
   * @zh 永远地重复一个动作，有限次数内重复一个动作请使用 repeat 动作，由于这个动作不会停止，所以不能被添加到 `sequence` 或 `spawn` 中。
   * @method repeatForever
   * @param {FiniteTimeAction} action
   * @return {ActionInterval}
   * @example
   * import { repeatForever, rotateBy } from 'cc';
   * var repeat = repeatForever(rotateBy(1.0, 360));
   */
  function repeatForever(action) {
    return new RepeatForever(action);
  }
  function spawnActionWithOneTwo(action1, action2) {
    var spawn = new Spawn();
    spawn.initWithTwoActions(action1, action2);
    return spawn;
  }

  /*
   * Spawn a new action immediately
   * @class Spawn
   * @extends ActionInterval
   */

  /**
   * @en Create a spawn action which runs several actions in parallel.
   * @zh 同步执行动作，同步执行一组动作。
   * @method spawn
   * @param {FiniteTimeAction|FiniteTimeAction[]} actionOrActionArray
   * @param {FiniteTimeAction} ...tempArray
   * @return {Spawn}
   * @example
   * import { spawn, jumpBy, rotateBy, Vec2 } from 'cc';
   * const action = spawn(jumpBy(2, new Vec2(300, 0), 50, 4), rotateBy(2, 720));
   * todo: It should be the direct use new
   */
  function spawn(actions) {
    return new Spawn(actions);
  }

  /* Delays the action a certain amount of seconds
   * @class DelayTime
   * @extends ActionInterval
   */

  /**
   * @en Delays the action a certain amount of seconds.
   * @zh 延迟指定的时间量。
   * @method delayTime
   * @param {Number} d duration in seconds
   * @return {ActionInterval}
   * @example
   * import { delayTime } from 'cc';
   * const delay = delayTime(1);
   */
  function delayTime(d) {
    return new DelayTime(d);
  }

  /**
   * <p>
   * Executes an action in reverse order, from time=duration to time=0                                     <br/>
   * @warning Use this action carefully. This action is not sequenceable.                                 <br/>
   * Use it as the default "reversed" method of your own actions, but using it outside the "reversed"      <br/>
   * scope is not recommended.
   * </p>
   * @class ReverseTime
   * @extends ActionInterval
   * @param {FiniteTimeAction} action
   * @example
   * import ReverseTime from 'cc';
   * var reverse = new ReverseTime(this);
   */

  /**
   * @en Executes an action in reverse order, from time=duration to time=0.
   * @zh 反转目标动作的时间轴。
   * @method reverseTime
   * @param {FiniteTimeAction} action
   * @return {ActionInterval}
   * @example
   * import { reverseTime } from 'cc';
   * const reverse = reverseTime(this);
   */
  function reverseTime(action) {
    return new ReverseTime(action);
  }
  _export({
    sequence: sequence,
    repeat: repeat,
    repeatForever: repeatForever,
    spawn: spawn,
    delayTime: delayTime,
    reverseTime: reverseTime
  });
  return {
    setters: [function (_actionJs) {
      FiniteTimeAction = _actionJs.FiniteTimeAction;
    }, function (_coreIndexJs) {
      macro = _coreIndexJs.macro;
      logID = _coreIndexJs.logID;
      errorID = _coreIndexJs.errorID;
    }, function (_actionInstantJs) {
      ActionInstant = _actionInstantJs.ActionInstant;
    }],
    execute: function () {
      // Extra action for making a Sequence or Spawn when only adding one action to it.
      DummyAction = /*#__PURE__*/function (_FiniteTimeAction) {
        _inheritsLoose(DummyAction, _FiniteTimeAction);
        function DummyAction() {
          return _FiniteTimeAction.apply(this, arguments) || this;
        }
        var _proto = DummyAction.prototype;
        _proto.clone = function clone() {
          return new DummyAction();
        };
        _proto.reverse = function reverse() {
          return this.clone();
        };
        _proto.update = function update(time) {
          // empty
        };
        _proto.step = function step(dt) {
          // empty
        };
        _proto.isUnknownDuration = function isUnknownDuration() {
          return false;
        };
        _proto.toString = function toString() {
          return "DummyAction";
        };
        return DummyAction;
      }(FiniteTimeAction);
      /**
       * @en
       * <p> An interval action is an action that takes place within a certain period of time. <br/>
       * It has an start time, and a finish time. The finish time is the parameter<br/>
       * duration plus the start time.</p>
       *
       * <p>These CCActionInterval actions have some interesting properties, like:<br/>
       * - They can run normally (default)  <br/>
       * - They can run reversed with the reverse method   <br/>
       * - They can run with the time altered with the Accelerate, AccelDeccel and Speed actions. </p>
       *
       * <p>For example, you can simulate a Ping Pong effect running the action normally and<br/>
       * then running it again in Reverse mode. </p>
       * @zh 时间间隔动作，这种动作在已定时间内完成，继承 FiniteTimeAction。
       * @class ActionInterval
       * @extends FiniteTimeAction
       * @param {Number} d duration in seconds
       */
      _export("ActionInterval", ActionInterval = /*#__PURE__*/function (_FiniteTimeAction2) {
        _inheritsLoose(ActionInterval, _FiniteTimeAction2);
        function ActionInterval(d) {
          var _this;
          _this = _FiniteTimeAction2.call(this) || this;
          _this.MAX_VALUE = 2;
          _this._elapsed = 0;
          _this._startTime = 0;
          _this._firstTick = false;
          _this._speed = 1;
          if (d !== undefined && !Number.isNaN(d)) {
            _this.initWithDuration(d);
          }
          return _this;
        }
        var _proto2 = ActionInterval.prototype;
        _proto2.setStartTime = function setStartTime(time) {
          time = time < 0 ? 0 : time > this._duration ? this._duration : time;
          this._startTime = time;
        }

        /*
         * How many seconds had elapsed since the actions started to run.
         * @return {Number}
         */;
        _proto2.getElapsed = function getElapsed() {
          return this._elapsed;
        }

        /*
         * Initializes the action.
         * @param {Number} d duration in seconds
         * @return {Boolean}
         */;
        _proto2.initWithDuration = function initWithDuration(d) {
          this._duration = d === 0 ? macro.FLT_EPSILON : d;
          // prevent division by 0
          // This comparison could be in step:, but it might decrease the performance
          // by 3% in heavy based action games.
          this._elapsed = 0;
          this._firstTick = true;
          return true;
        };
        _proto2.isDone = function isDone() {
          return this._elapsed >= this._duration && !this.isUnknownDuration();
        }

        /**
         * @mangle
         * @engineInternal
         */;
        _proto2._cloneDecoration = function _cloneDecoration(action) {
          action._speed = this._speed;
        };
        _proto2.step = function step(dt) {
          if (this._paused || this._speed === 0) return;
          dt *= this._speed;
          if (this._firstTick) {
            this._elapsed = this._startTime;
          } else this._elapsed += dt;

          // this.update((1 > (this._elapsed / this._duration)) ? this._elapsed / this._duration : 1);
          // this.update(Math.max(0, Math.min(1, this._elapsed / Math.max(this._duration, cc.macro.FLT_EPSILON))));
          var t = this._elapsed / (this._duration > 0.0000001192092896 ? this._duration : 0.0000001192092896);
          t = t < 1 ? t : 1;
          this.update(t > 0 ? t : 0);

          // NOTE: If the action's duration is unknown, the elapsed time should be kept at the point of the last frame,
          // because ActionUnknownDuration will be executed at each frame until its callback returns true.
          // After ActionUnknownDuration is finished, the isUnknownDuration method will return false
          // and the elapsed time will go as before.
          if (this.isUnknownDuration() && !this._firstTick) {
            if (t < 1) {
              this._elapsed -= dt;
            } else {
              this._elapsed = this._startTime + this._duration;
            }
          }
          if (this._firstTick) {
            this._firstTick = false;
            if (this._startTime > 0) {
              // _startTime only takes effect in the first tick after tween starts. So reset it to 0 after the first tick.
              this._startTime = 0;
            }
          }
        };
        _proto2.startWithTarget = function startWithTarget(target) {
          _FiniteTimeAction2.prototype.startWithTarget.call(this, target);
          this._elapsed = 0;
          this._firstTick = true;
        };
        /**
         * @en
         * Get this action speed.
         * @zh
         * 返回此动作速度
         * @return {Number}
         */
        _proto2.getSpeed = function getSpeed() {
          return this._speed;
        }

        /**
         * @en
         * Set this action speed.
         * @zh
         * 设置此动作速度
         * @param {Number} speed
         * @returns {ActionInterval}
         */;
        _proto2.setSpeed = function setSpeed(speed) {
          this._speed = speed;
        };
        _proto2.getDurationScaled = function getDurationScaled() {
          return this._duration / this._speed;
        };
        return ActionInterval;
      }(FiniteTimeAction));
      _export("Sequence", Sequence = /*#__PURE__*/function (_ActionInterval) {
        _inheritsLoose(Sequence, _ActionInterval);
        /**
         * @example
         * import { Sequence } from 'cc';
         *
         * // create sequence with actions
         * const seq = new Sequence(act1, act2);
         *
         * // create sequence with array
         * const seq = new Sequence(actArray);
         */
        function Sequence(actions) {
          var _this2;
          _this2 = _ActionInterval.call(this) || this;
          _this2._actions = [];
          _this2._split = 0;
          _this2._last = 0;
          _this2._reversed = false;
          if (!actions || actions.length === 0) {
            return _assertThisInitialized(_this2);
          }
          if (actions.length === 1) {
            actions.push(new DummyAction());
          }
          var last = actions.length - 1;
          if (last >= 0 && actions[last] == null) logID(1015);
          if (last >= 0) {
            var prev = actions[0];
            var action1;
            for (var i = 1; i < last; i++) {
              if (actions[i]) {
                action1 = prev;
                prev = sequenceActionWithOneTwo(action1, actions[i]);
              }
            }
            _this2.initWithTwoActions(prev, actions[last]);
          }
          return _this2;
        }

        /**
         * Initializes the action
         * @param actionOne the first action to run
         * @param actionTwo the second action to run
         * @return true if the action initializes properly, false otherwise.
         */
        var _proto3 = Sequence.prototype;
        _proto3.initWithTwoActions = function initWithTwoActions(actionOne, actionTwo) {
          if (!actionOne || !actionTwo) {
            errorID(1025);
            return false;
          }
          var durationOne = actionOne.getDurationScaled();
          var durationTwo = actionTwo.getDurationScaled();
          var d = durationOne + durationTwo;
          this.initWithDuration(d);
          this._actions[0] = actionOne;
          this._actions[1] = actionTwo;
          return true;
        };
        _proto3.clone = function clone() {
          var action = new Sequence();
          action._id = this._id;
          action._speed = this._speed;
          this._cloneDecoration(action);
          action.initWithTwoActions(this._actions[0].clone(), this._actions[1].clone());
          return action;
        };
        _proto3.startWithTarget = function startWithTarget(target) {
          _ActionInterval.prototype.startWithTarget.call(this, target);
          if (this._actions.length === 0) {
            return;
          }
          this._split = this._actions[0].getDurationScaled() / this._duration;
          this._last = -1;
        };
        _proto3.stop = function stop() {
          if (this._actions.length === 0) {
            return;
          }
          // Issue #1305
          if (this._last !== -1) this._actions[this._last].stop();
          _ActionInterval.prototype.stop.call(this);
        };
        _proto3.update = function update(t) {
          var locActions = this._actions;
          if (locActions.length === 0) {
            return;
          }
          var new_t = 0;
          var found = 0;
          var locSplit = this._split;
          var locLast = this._last;
          if (t < locSplit) {
            // action[0]
            new_t = locSplit !== 0 ? t / locSplit : 1;
            if (found === 0 && locLast === 1 && this._reversed) {
              var two = locActions[1];
              // Reverse mode ?
              // XXX: Bug. this case doesn't contemplate when _last==-1, found=0 and in "reverse mode"
              // since it will require a hack to know if an action is on reverse mode or not.
              // "step" should be overriden, and the "reverseMode" value propagated to inner Sequences.
              two.update(0);
              if (two.isUnknownDuration()) return;
              two.stop();
            }
          } else {
            var one = locActions[0];
            // action[1]
            found = 1;
            new_t = locSplit === 1 ? 1 : (t - locSplit) / (1 - locSplit);
            if (locLast === -1) {
              // action[0] was skipped, execute it.
              one.startWithTarget(this.target);
              one.update(1);
              if (one.isUnknownDuration()) return; // Don't stop `one` or update `two` since `one` is `unknown duration`. So just return here.
              one.stop();
            }
            if (locLast === 0) {
              // switching to action 1. stop action 0.
              one.update(1);
              if (one.isUnknownDuration()) return;
              one.stop();
            }
          }
          var actionFound = locActions[found];
          // Last action found and it is done.
          if (locLast === found && actionFound.isDone()) return;

          // Last action not found
          if (locLast !== found) actionFound.startWithTarget(this.target);
          actionFound.update(new_t > 1 ? new_t % 1 : new_t);
          this._last = found;
        };
        _proto3.reverse = function reverse() {
          var action = sequenceActionWithOneTwo(this._actions[1].reverse(), this._actions[0].reverse());
          this._cloneDecoration(action);
          action._reversed = true;
          return action;
        }

        /** @mangle */;
        _proto3.updateOwner = function updateOwner(owner) {
          if (this._actions.length < 2) {
            return;
          }
          var actionOne = this._actions[0];
          var actionTwo = this._actions[1];
          if (!actionTwo._owner) {
            actionTwo._owner = owner;
          }
          if (actionOne instanceof Sequence || actionOne instanceof Spawn) {
            actionOne.updateOwner(owner);
          } else if (!actionOne._owner) {
            // action's owner should never be changed, so only set owner when it's not set yet.
            actionOne._owner = owner;
          }
        }

        /** @mangle */;
        _proto3.findAction = function findAction(id) {
          for (var i = 0, len = this._actions.length; i < len; ++i) {
            var action = this._actions[i];
            if (action.getId() === id) {
              return action;
            }
            if (action instanceof Sequence || action instanceof Spawn) {
              action = action.findAction(id);
              if (action && action.getId() === id) {
                return action;
              }
            }
          }
          return null;
        };
        _proto3.isUnknownDuration = function isUnknownDuration() {
          if (this._actions.length === 0) return false;
          var one = this._actions[0];
          var two = this._actions[1];
          if (this._last < 1) {
            return one.isUnknownDuration();
          }
          return two.isUnknownDuration();
        };
        _proto3.toString = function toString() {
          return "<Sequence>";
        };
        return Sequence;
      }(ActionInterval));
      _export("Repeat", Repeat = /*#__PURE__*/function (_ActionInterval2) {
        _inheritsLoose(Repeat, _ActionInterval2);
        function Repeat(action, times) {
          var _this3;
          _this3 = _ActionInterval2.call(this) || this;
          _this3._times = 0;
          _this3._total = 0;
          _this3._nextDt = 0;
          _this3._actionInstant = false;
          _this3._innerAction = null;
          _this3.initWithAction(action, times);
          return _this3;
        }

        /*
         * @param {FiniteTimeAction} action
         * @param {Number} times
         * @return {Boolean}
         */
        var _proto4 = Repeat.prototype;
        _proto4.initWithAction = function initWithAction(action, times) {
          if (!action || times === undefined) {
            return false;
          }
          var duration = action.getDurationScaled() * times;
          if (this.initWithDuration(duration)) {
            this._times = times;
            this._innerAction = action;
            if (action instanceof ActionInstant) {
              this._actionInstant = true;
              this._times -= 1;
            }
            this._total = 0;
            return true;
          }
          return false;
        };
        _proto4.clone = function clone() {
          var action = new Repeat();
          action._id = this._id;
          action._speed = this._speed;
          this._cloneDecoration(action);
          if (this._innerAction) {
            action.initWithAction(this._innerAction.clone(), this._times);
          }
          return action;
        };
        _proto4.startWithTarget = function startWithTarget(target) {
          this._total = 0;
          this._nextDt = (this._innerAction ? this._innerAction.getDurationScaled() : 0) / this._duration;
          _ActionInterval2.prototype.startWithTarget.call(this, target);
          if (this._innerAction) this._innerAction.startWithTarget(target);
        };
        _proto4.stop = function stop() {
          if (this._innerAction) this._innerAction.stop();
          _ActionInterval2.prototype.stop.call(this);
        };
        _proto4.update = function update(dt) {
          var locInnerAction = this._innerAction;
          var locDuration = this._duration;
          var locTimes = this._times;
          var locNextDt = this._nextDt;
          if (!locInnerAction) {
            return;
          }
          if (dt >= locNextDt) {
            while (dt > locNextDt && this._total < locTimes) {
              locInnerAction.update(1);
              if (locInnerAction.isUnknownDuration()) return;
              this._total++;
              locInnerAction.stop();
              locInnerAction.startWithTarget(this.target);
              locNextDt += locInnerAction.getDurationScaled() / locDuration;
              this._nextDt = locNextDt > 1 ? 1 : locNextDt;
            }

            // fix for issue #1288, incorrect end value of repeat
            if (dt >= 1.0 && this._total < locTimes) {
              // fix for cocos-creator/fireball/issues/4310
              locInnerAction.update(1);
              if (locInnerAction.isUnknownDuration()) return;
              this._total++;
            }

            // don't set a instant action back or update it, it has no use because it has no duration
            if (!this._actionInstant) {
              if (this._total === locTimes) {
                locInnerAction.stop();
              } else {
                // issue #390 prevent jerk, use right update
                locInnerAction.update(dt - (locNextDt - locInnerAction.getDurationScaled() / locDuration));
              }
            }
          } else {
            locInnerAction.update(dt * locTimes % 1.0);
          }
        };
        _proto4.isDone = function isDone() {
          return this._total === this._times;
        };
        _proto4.reverse = function reverse() {
          var actionArg = this._innerAction ? this._innerAction.reverse() : undefined;
          var action = new Repeat(actionArg, this._times);
          this._cloneDecoration(action);
          return action;
        }

        /*
         * Set inner Action.
         * @param action The inner action.
         * @mangle
         */;
        _proto4.setInnerAction = function setInnerAction(action) {
          if (this._innerAction !== action) {
            this._innerAction = action;
          }
        }

        /*
         * Get inner Action.
         * @return The inner action.
         * @mangle
         */;
        _proto4.getInnerAction = function getInnerAction() {
          return this._innerAction;
        };
        _proto4.isUnknownDuration = function isUnknownDuration() {
          if (this._innerAction) {
            return this._innerAction.isUnknownDuration();
          }
          return false;
        };
        _proto4.toString = function toString() {
          return "<Repeat>";
        };
        return Repeat;
      }(ActionInterval));
      _export("RepeatForever", RepeatForever = /*#__PURE__*/function (_ActionInterval3) {
        _inheritsLoose(RepeatForever, _ActionInterval3);
        function RepeatForever(action) {
          var _this4;
          _this4 = _ActionInterval3.call(this) || this;
          _this4._innerAction = null;
          if (action) _this4.initWithAction(action);
          return _this4;
        }

        /*
         * @param {ActionInterval} action
         * @return {Boolean}
         */
        var _proto5 = RepeatForever.prototype;
        _proto5.initWithAction = function initWithAction(action) {
          if (!action) {
            errorID(1026);
            return false;
          }
          this._innerAction = action;
          this._duration = Infinity;
          return true;
        };
        _proto5.clone = function clone() {
          var action = new RepeatForever();
          action._id = this._id;
          action._speed = this._speed;
          this._cloneDecoration(action);
          if (this._innerAction) {
            action.initWithAction(this._innerAction.clone());
          }
          return action;
        };
        _proto5.startWithTarget = function startWithTarget(target) {
          _ActionInterval3.prototype.startWithTarget.call(this, target);
          if (this._innerAction) {
            this._innerAction.startWithTarget(target);
          }
        };
        _proto5.stop = function stop() {
          if (this._innerAction) this._innerAction.stop();
          _ActionInterval3.prototype.stop.call(this);
        };
        _proto5.step = function step(dt) {
          if (this._paused || this._speed === 0) return;
          var locInnerAction = this._innerAction;
          if (!locInnerAction) {
            return;
          }
          dt *= this._speed;
          locInnerAction.step(dt);
          if (locInnerAction.isDone()) {
            // var diff = locInnerAction.getElapsed() - locInnerAction.getDurationScaled();
            locInnerAction.startWithTarget(this.target);
            // to prevent jerk. issue #390 ,1247
            // this._innerAction.step(0);
            // this._innerAction.step(diff);
            locInnerAction.step(locInnerAction.getElapsed() - locInnerAction.getDurationScaled());
          }
        };
        _proto5.update = function update(_t) {
          logID(1007); // should never come here.
        };
        _proto5.isDone = function isDone() {
          return false;
        };
        _proto5.reverse = function reverse() {
          if (this._innerAction) {
            var action = new RepeatForever(this._innerAction.reverse());
            this._cloneDecoration(action);
            return action;
          }
          return this;
        }

        /*
         * Set inner action.
         * @param The inner action
         * @mangle
         */;
        _proto5.setInnerAction = function setInnerAction(action) {
          if (this._innerAction !== action) {
            this._innerAction = action;
          }
        }

        /*
         * Get inner action.
         * @return The inner action
         * @mangle
         */;
        _proto5.getInnerAction = function getInnerAction() {
          return this._innerAction;
        };
        _proto5.isUnknownDuration = function isUnknownDuration() {
          if (this._innerAction) {
            return this._innerAction.isUnknownDuration();
          }
          return false;
        };
        _proto5.toString = function toString() {
          return "<RepeatForever>";
        };
        return RepeatForever;
      }(ActionInterval));
      _export("Spawn", Spawn = /*#__PURE__*/function (_ActionInterval4) {
        _inheritsLoose(Spawn, _ActionInterval4);
        function Spawn(actions) {
          var _this5;
          _this5 = _ActionInterval4.call(this) || this;
          _this5._one = null;
          _this5._two = null;
          _this5._finished = false;
          if (!actions || actions.length === 0) {
            return _assertThisInitialized(_this5);
          }
          if (actions.length === 1) {
            actions.push(new DummyAction());
          }
          var last = actions.length - 1;
          if (last >= 0 && actions[last] == null) logID(1015);
          if (last >= 0) {
            var prev = actions[0];
            var action1;
            for (var i = 1; i < last; i++) {
              if (actions[i]) {
                action1 = prev;
                prev = spawnActionWithOneTwo(action1, actions[i]);
              }
            }
            _this5.initWithTwoActions(prev, actions[last]);
          }
          return _this5;
        }

        /* Initializes the Spawn action with the 2 actions to spawn
         * @param {FiniteTimeAction} action1 The first action
         * @param {FiniteTimeAction} action2 The second action
         * @return {Boolean} Return true if the initialization succeeds, otherwise return false.
         */
        var _proto6 = Spawn.prototype;
        _proto6.initWithTwoActions = function initWithTwoActions(action1, action2) {
          if (!action1 || !action2) {
            errorID(1027);
            return false;
          }
          var ret = false;
          var d1 = action1.getDurationScaled();
          var d2 = action2.getDurationScaled();
          if (this.initWithDuration(Math.max(d1, d2))) {
            this._one = action1;
            this._two = action2;
            if (d1 > d2) {
              this._two = sequenceActionWithOneTwo(action2, delayTime(d1 - d2));
            } else if (d1 < d2) {
              this._one = sequenceActionWithOneTwo(action1, delayTime(d2 - d1));
            }
            ret = true;
          }
          return ret;
        };
        _proto6.clone = function clone() {
          var action = new Spawn();
          action._id = this._id;
          action._speed = this._speed;
          this._cloneDecoration(action);
          if (this._one && this._two) {
            action.initWithTwoActions(this._one.clone(), this._two.clone());
          }
          return action;
        };
        _proto6.startWithTarget = function startWithTarget(target) {
          _ActionInterval4.prototype.startWithTarget.call(this, target);
          if (this._one) this._one.startWithTarget(target);
          if (this._two) this._two.startWithTarget(target);
        };
        _proto6.stop = function stop() {
          if (this._one) this._one.stop();
          if (this._two) this._two.stop();
          _ActionInterval4.prototype.stop.call(this);
        };
        _proto6.update = function update(t) {
          if (this._one) {
            if (!this._finished || this._one.isUnknownDuration()) {
              this._one.update(t);
            }
          }
          if (this._two) {
            if (!this._finished || this._two.isUnknownDuration()) {
              this._two.update(t);
            }
          }

          // FIXME(cjh): Checking whether t is 1 to indicate the spawn finished will cause issues
          // when `timeScale` is a negative value. Currently, there isn't a good way to check that in sub-actions.
          // So we suggest developer to use `Tween.reverse(...)` instead of `timeScale < 0` to implement a `reverse` effect.
          this._finished = t === 1;
        };
        _proto6.reverse = function reverse() {
          if (this._one && this._two) {
            var action = spawnActionWithOneTwo(this._one.reverse(), this._two.reverse());
            this._cloneDecoration(action);
            return action;
          }
          return this;
        }

        /**
         * @mangle
         * @engineInternal
         */;
        _proto6.updateOwner = function updateOwner(owner) {
          if (!this._one || !this._two) {
            return;
          }
          if (!this._two._owner) {
            this._two._owner = owner;
          }
          var one = this._one;
          if (one instanceof Spawn || one instanceof Sequence) {
            one.updateOwner(owner);
          } else if (!one._owner) {
            // action's owner should never be changed, so only set owner when it's not set yet.
            one._owner = owner;
          }
        }

        /**
         * @mangle
         * @engineInternal
         */;
        _proto6.findAction = function findAction(id) {
          var one = this._one;
          var two = this._two;
          var foundAction = null;
          var find = function find(action) {
            if (action.getId() === id) return action;
            if (action instanceof Sequence || action instanceof Spawn) {
              var found = action.findAction(id);
              if (found) return found;
            }
            return null;
          };
          if (one) {
            foundAction = find(one);
            if (foundAction) return foundAction;
          }
          if (two) {
            foundAction = find(two);
            if (foundAction) return foundAction;
          }
          return null;
        };
        _proto6.isUnknownDuration = function isUnknownDuration() {
          var one = this._one;
          var two = this._two;
          if (one == null || two == null) return false;
          var isOneUnknownTime = one.isUnknownDuration();
          var isTwoUnknownTime = two.isUnknownDuration();
          if (isOneUnknownTime || isTwoUnknownTime) {
            if (isOneUnknownTime && isTwoUnknownTime) return true;else if (this._finished) return true;
          }
          return false;
        };
        _proto6.toString = function toString() {
          return "<Spawn>";
        };
        return Spawn;
      }(ActionInterval));
      DelayTime = /*#__PURE__*/function (_ActionInterval5) {
        _inheritsLoose(DelayTime, _ActionInterval5);
        function DelayTime() {
          return _ActionInterval5.apply(this, arguments) || this;
        }
        var _proto7 = DelayTime.prototype;
        _proto7.update = function update(_dt) {/* empty */};
        _proto7.reverse = function reverse() {
          var action = new DelayTime(this._duration);
          this._cloneDecoration(action);
          return action;
        };
        _proto7.clone = function clone() {
          var action = new DelayTime();
          action._id = this._id;
          action._speed = this._speed;
          this._cloneDecoration(action);
          action.initWithDuration(this._duration);
          return action;
        };
        _proto7.isUnknownDuration = function isUnknownDuration() {
          return false;
        };
        _proto7.toString = function toString() {
          return "<DelayTime>";
        };
        return DelayTime;
      }(ActionInterval);
      _export("ReverseTime", ReverseTime = /*#__PURE__*/function (_ActionInterval6) {
        _inheritsLoose(ReverseTime, _ActionInterval6);
        function ReverseTime(action) {
          var _this6;
          _this6 = _ActionInterval6.call(this) || this;
          _this6._other = null;
          if (action) _this6.initWithAction(action);
          return _this6;
        }

        /*
         * @param {ActionInterval} action
         * @return {Boolean}
         */
        var _proto8 = ReverseTime.prototype;
        _proto8.initWithAction = function initWithAction(action) {
          if (!action) {
            errorID(1028);
            return false;
          }
          if (action === this._other) {
            errorID(1029);
            return false;
          }
          if (_ActionInterval6.prototype.initWithDuration.call(this, action.getDurationScaled())) {
            // Don't leak if action is reused
            this._other = action;
            return true;
          }
          return false;
        };
        _proto8.clone = function clone() {
          var action = new ReverseTime();
          action._id = this._id;
          action._speed = this._speed;
          this._cloneDecoration(action);
          if (this._other) {
            action.initWithAction(this._other.clone());
          }
          return action;
        };
        _proto8.startWithTarget = function startWithTarget(target) {
          _ActionInterval6.prototype.startWithTarget.call(this, target);
          if (this._other) this._other.startWithTarget(target);
        };
        _proto8.update = function update(dt) {
          if (this._other) this._other.update(1 - dt);
        };
        _proto8.reverse = function reverse() {
          if (this._other) {
            return this._other.clone();
          }
          return this;
        };
        _proto8.stop = function stop() {
          if (this._other) this._other.stop();
          _ActionInterval6.prototype.stop.call(this);
        };
        _proto8.isUnknownDuration = function isUnknownDuration() {
          return false;
        };
        _proto8.toString = function toString() {
          return "<ReverseTime>";
        };
        return ReverseTime;
      }(ActionInterval));
      _export("ActionCustomUpdate", ActionCustomUpdate = /*#__PURE__*/function (_ActionInterval7) {
        _inheritsLoose(ActionCustomUpdate, _ActionInterval7);
        function ActionCustomUpdate(duration, cb, args) {
          var _this7;
          _this7 = _ActionInterval7.call(this, duration) || this;
          _this7._cb = cb;
          _this7._args = args;
          return _this7;
        }
        var _proto9 = ActionCustomUpdate.prototype;
        _proto9.clone = function clone() {
          return new ActionCustomUpdate(this._duration, this._cb, this._args);
        };
        _proto9.update = function update(ratio) {
          this._cb.apply(this, [this.target, ratio].concat(this._args));
        };
        _proto9.reverse = function reverse() {
          return this.clone();
        };
        _proto9.isUnknownDuration = function isUnknownDuration() {
          return false;
        };
        _proto9.toString = function toString() {
          return "<ActionCustomUpdate>";
        };
        return ActionCustomUpdate;
      }(ActionInterval));
    }
  };
});