System.register("q-bundled:///fs/cocos/tween/tween-action.js", ["../core/index.js", "./actions/action-interval.js", "../core/global-exports.js"], function (_export, _context) {
  "use strict";

  var warnID, warn, easing, ActionInterval, VERSION, TweenAction;
  function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
  function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
  function _inheritsLoose(subClass, superClass) { subClass.prototype = Object.create(superClass.prototype); subClass.prototype.constructor = subClass; _setPrototypeOf(subClass, superClass); }
  function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); } /*
                                                                                                                                                                                                            Copyright (c) 2020-2023 Xiamen Yaji Software Co., Ltd.
                                                                                                                                                                                                           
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
  /** adapter */
  function TweenEasingAdapter(easingName) {
    var initialChar = easingName.charAt(0);
    if (/[A-Z]/.test(initialChar)) {
      easingName = easingName.replace(initialChar, initialChar.toLowerCase());
      var arr = easingName.split('-');
      if (arr.length === 2) {
        var str0 = arr[0];
        if (str0 === 'linear') {
          easingName = 'linear';
        } else {
          var str1 = arr[1];
          switch (str0) {
            case 'quadratic':
              easingName = "quad" + str1;
              break;
            case 'quartic':
              easingName = "quart" + str1;
              break;
            case 'quintic':
              easingName = "quint" + str1;
              break;
            case 'sinusoidal':
              easingName = "sine" + str1;
              break;
            case 'exponential':
              easingName = "expo" + str1;
              break;
            case 'circular':
              easingName = "circ" + str1;
              break;
            default:
              easingName = str0 + str1;
              break;
          }
        }
      }
    }
    return easingName;
  }

  /** checker */
  function TweenOptionChecker(opts) {
    var header = ' [Tween:] ';
    var message = " option is not support in v + " + VERSION;
    var _opts = opts;
    if (_opts.delay) {
      warn(header + "delay" + message);
    }
    if (_opts.repeat) {
      warn(header + "repeat" + message);
    }
    if (_opts.repeatDelay) {
      warn(header + "repeatDelay" + message);
    }
    if (_opts.interpolation) {
      warn(header + "interpolation" + message);
    }
    if (_opts.onStop) {
      warn(header + "onStop" + message);
    }
  }
  return {
    setters: [function (_coreIndexJs) {
      warnID = _coreIndexJs.warnID;
      warn = _coreIndexJs.warn;
      easing = _coreIndexJs.easing;
    }, function (_actionsActionIntervalJs) {
      ActionInterval = _actionsActionIntervalJs.ActionInterval;
    }, function (_coreGlobalExportsJs) {
      VERSION = _coreGlobalExportsJs.VERSION;
    }],
    execute: function () {
      _export("TweenAction", TweenAction = /*#__PURE__*/function (_ActionInterval) {
        _inheritsLoose(TweenAction, _ActionInterval);
        function TweenAction(duration, props, opts) {
          var _this;
          _this = _ActionInterval.call(this) || this;
          _this._reversed = false;
          if (opts == null) {
            opts = Object.create(null);
          } else {
            /** checker */
            TweenOptionChecker(opts);

            /** adapter */
            if (opts.easing && typeof opts.easing === 'string') {
              opts.easing = TweenEasingAdapter(opts.easing);
            }

            // global easing or progress used for this action
            if (!opts.progress) {
              opts.progress = _this.progress;
            }
            if (opts.easing && typeof opts.easing === 'string') {
              var easingName = opts.easing;
              opts.easing = easing[easingName];
              if (!opts.easing) {
                warnID(1031, easingName);
              }
            }
          }
          _this._opts = opts;
          _this._props = Object.create(null);
          for (var name in props) {
            var _value$legacyProgress;
            // filtering if
            // - it was not own property
            // - types was function / string
            // - it was undefined / null
            // eslint-disable-next-line no-prototype-builtins
            if (!props.hasOwnProperty(name)) continue;
            var value = props[name];
            if (typeof value === 'function') {
              value = value();
            } else if (value == null) {
              continue;
            }
            // property may have custom easing or progress function
            var customEasing = void 0;
            var customProgress = void 0;
            var customValue = void 0;
            if (value.value !== undefined) {
              customValue = value.value;
              if (typeof customValue === 'function') {
                customValue = customValue();
              }
              if (value.easing !== undefined) {
                if (typeof value.easing === 'string') {
                  customEasing = easing[value.easing];
                  if (!customEasing) warnID(1031, value.easing);
                } else {
                  customEasing = value.easing;
                }
              }
              if (value.progress !== undefined) {
                customProgress = value.progress;
              }
            } else {
              customValue = value;
            }
            var prop = Object.create(null);
            prop.start = prop.current = prop.end = null;
            prop.keys = null;
            prop.value = customValue;
            prop.easing = customEasing;
            prop.progress = customProgress;
            prop.convert = value.convert;
            prop.clone = value.clone;
            prop.add = value.add;
            prop.sub = value.sub;
            prop.legacyProgress = (_value$legacyProgress = value.legacyProgress) !== null && _value$legacyProgress !== void 0 ? _value$legacyProgress : true;
            prop.toFixed = value.toFixed;
            prop.onStart = value.onStart;
            prop.onStop = value.onStop;
            prop.onComplete = value.onComplete;
            prop.valid = true;
            _this._props[name] = prop;
          }
          _this._originProps = props;
          _this.initWithDuration(duration);
          return _this;
        }
        var _proto = TweenAction.prototype;
        _proto.clone = function clone() {
          var action = new TweenAction(this._duration, this._originProps, this._opts);
          action._reversed = this._reversed;
          action._owner = this._owner;
          action._id = this._id;
          this._cloneDecoration(action);
          return action;
        };
        _proto.reverse = function reverse() {
          if (!this._opts.relative) {
            warnID(16382);
            return new TweenAction(0, {});
          }
          var action = new TweenAction(this._duration, this._originProps, this._opts);
          this._cloneDecoration(action);
          action._reversed = !this._reversed;
          action._owner = this._owner;
          return action;
        };
        _proto.startWithTarget = function startWithTarget(target) {
          var isEqual = true;
          if (!isEqual) return;
          _ActionInterval.prototype.startWithTarget.call(this, target);
          var workerTarget = this._getWorkerTarget();
          if (!workerTarget) return;
          var relative = !!this._opts.relative;
          var props = this._props;
          var reversed = this._reversed;
          var _loop = function _loop() {
              var _t = workerTarget[property];
              if (_t === undefined) {
                return 0; // continue
              }
              var prop = props[property];
              var value = prop.value;
              if (typeof _t === 'number') {
                prop.start = _t;
                prop.current = _t;
                prop.end = relative ? reversed ? _t - value : _t + value : value;
              } else if (typeof _t === 'object') {
                if (prop.legacyProgress) {
                  if (prop.start == null) {
                    var Ctor = _t.constructor;
                    prop.start = new Ctor();
                    prop.current = new Ctor();
                    prop.end = new Ctor();
                  }
                  var propertyKeys;
                  if (value.getModifiableProperties) {
                    propertyKeys = value.getModifiableProperties();
                  } else {
                    propertyKeys = Object.keys(value);
                  }
                  prop.keys = propertyKeys;
                  for (var i = 0, len = propertyKeys.length; i < len; ++i) {
                    var k = propertyKeys[i];
                    // eslint-disable-next-line no-restricted-globals
                    if (isNaN(_t[k])) continue;
                    prop.start[k] = _t[k];
                    prop.current[k] = _t[k];
                    prop.end[k] = relative ? reversed ? _t[k] - value[k] : _t[k] + value[k] : value[k];
                  }
                } else {
                  var clone = prop.clone;
                  if (!clone) {
                    warnID(16383, property);
                    prop.valid = false;
                    return 0; // continue
                  } else {
                    var add = prop.add;
                    var sub = prop.sub;
                    if (relative) {
                      if (!add) {
                        warnID(16384, property);
                        prop.valid = false;
                      }
                      if (reversed && !sub) {
                        warnID(16385, property);
                        prop.valid = false;
                      }
                      if (!prop.valid) return 0; // continue
                    }
                    prop.start = clone(_t);
                    prop.current = clone(_t);
                    prop.end = relative ? reversed ? sub(_t, value) : add(_t, value) : clone(value);
                  }
                }
              } else if (typeof _t === 'string') {
                var convertFn = prop.convert;
                var convertToNumber = function convertToNumber(v) {
                  if (typeof v === 'number') return v;
                  var convertedValue = v;
                  if (convertFn) {
                    convertedValue = convertFn(v);
                  }
                  if (typeof convertedValue !== 'number') {
                    convertedValue = Number(convertedValue);
                    if (Number.isNaN(convertedValue)) {
                      warnID(16386, "" + v);
                      return null;
                    }
                  }
                  return convertedValue;
                };
                var targetNumValue = convertToNumber(value);
                var startNumValue = convertToNumber(_t);
                if (targetNumValue == null || startNumValue == null) {
                  prop.valid = false;
                  return 0; // continue
                }
                prop.start = startNumValue;
                prop.current = _t;
                prop.end = relative ? reversed ? startNumValue - targetNumValue : startNumValue + targetNumValue : targetNumValue;
              }
              if (prop.onStart) {
                prop.onStart({
                  relative: relative,
                  reversed: reversed,
                  start: prop.start,
                  end: prop.end
                });
              }
            },
            _ret;
          for (var property in props) {
            _ret = _loop();
            if (_ret === 0) continue;
          }
          if (this._opts.onStart) {
            this._opts.onStart(workerTarget);
          }
        };
        _proto.stop = function stop() {
          var props = this._props;
          for (var name in props) {
            var prop = props[name];
            if (!prop.valid) continue;
            if (prop.onStop) {
              prop.onStop();
            }
          }
          _ActionInterval.prototype.stop.call(this);
        };
        _proto.update = function update(t) {
          var workerTarget = this._getWorkerTarget();
          if (!workerTarget) return;
          if (!this._opts) return;
          var props = this._props;
          var opts = this._opts;
          var easingTime = t;
          if (typeof opts.easing === 'function') easingTime = opts.easing(t);
          var progress = opts.progress;
          for (var name in props) {
            var prop = props[name];
            if (!prop.valid) continue;
            var time = prop.easing ? prop.easing(t) : easingTime;
            var interpolation = prop.progress ? prop.progress : progress;
            var start = prop.start;
            var end = prop.end;
            var current = prop.current;
            if (typeof current === 'number') {
              prop.current = interpolation(start, end, prop.current, time);
            } else if (typeof start === 'object') {
              if (prop.legacyProgress) {
                var keys = prop.keys;
                for (var i = 0, len = keys.length; i < len; ++i) {
                  var k = keys[i];
                  prop.current[k] = interpolation(start[k], end[k], prop.current[k], time);
                }
              } else {
                prop.current = interpolation(start, end, prop.current, time);
              }
            } else if (typeof current === 'string') {
              var newCurrent = interpolation(start, end, prop.current, time);
              if (typeof newCurrent === 'number') {
                var _prop$toFixed;
                newCurrent = newCurrent.toFixed((_prop$toFixed = prop.toFixed) !== null && _prop$toFixed !== void 0 ? _prop$toFixed : 0);
              } else if (typeof newCurrent !== 'string') {
                warnID(16387);
                continue;
              }
              prop.current = newCurrent;
            }
            workerTarget[name] = prop.current;
            if (t === 1 && prop.onComplete) {
              prop.onComplete();
            }
          }
          if (opts.onUpdate) {
            opts.onUpdate(workerTarget, t);
          }
          if (t === 1 && opts.onComplete) {
            opts.onComplete(workerTarget);
          }
        };
        _proto.progress = function progress(start, end, current, t) {
          return current = start + (end - start) * t;
        };
        _proto.isUnknownDuration = function isUnknownDuration() {
          return false;
        };
        _createClass(TweenAction, [{
          key: "relative",
          get: function get() {
            return !!this._opts.relative;
          }
        }]);
        return TweenAction;
      }(ActionInterval));
    }
  };
});