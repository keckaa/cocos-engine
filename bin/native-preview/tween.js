System.register(['./index-DuJlV67f.js', './system-info-DPlhJ1GK.js', './global-exports-h5aS7I8G.js', './prefab-CPcDRscV.js', './layers-YjzJ_euR.js', './find-DruSecV1.js', './node-event-bdeBGzxc.js', './deprecated-DBFjT-9T.js', './director-C7LA2CyA.js', './renderer-D6GBU838.js', './touch-DooqNo90.js', './asset.jsb-BaKWAoNp.js', './decorators-slbsje9p.js', './asset-enum-TZuqglRl.js', './index.jsb-D91V585t.js', './device-DYzS-TSw.js', './pipeline-sub-state.jsb-BJuV4LAv.js', './builtin-res-mgr.jsb-DI_DxWAn.js', './index.jsb-D7uXUWox.js', './define-BElxFVlb.js', './scene-asset.jsb-DPwy4RPu.js'], (function (exports) {
    'use strict';
    var Vec3, SplineMode, Spline, SystemPriority, System, easing, errorID, logID, isCCObject, macro, warnID, warn, cclegacy, engineVersion, legacyCC, Node, NodeEventType, director, DirectorEvent, Renderer;
    return {
        setters: [function (module) {
            Vec3 = module.g;
            SplineMode = module.b4;
            Spline = module.b5;
            SystemPriority = module.aW;
            System = module.S;
            easing = module.aX;
        }, function (module) {
            errorID = module.j;
            logID = module.U;
            isCCObject = module.i;
            macro = module.y;
            warnID = module.w;
            warn = module.e;
        }, function (module) {
            cclegacy = module.c;
            engineVersion = module.e;
            legacyCC = module.l;
        }, function (module) {
            Node = module.N;
        }, null, null, function (module) {
            NodeEventType = module.N;
        }, null, function (module) {
            director = module.d;
            DirectorEvent = module.D;
        }, function (module) {
            Renderer = module.R;
        }, null, null, null, null, null, null, null, null, null, null, null],
        execute: (function () {

            exports({
                tween: tween,
                tweenUtil: tweenUtil
            });

            const _v3_tmp_1 = new Vec3();
            const _v3_tmp_2 = new Vec3();
            function createSplineProperty(mode, knots) {
              let spline = null;
              return {
                value: knots.length > 0 ? knots[knots.length - 1] : Vec3.ZERO,
                progress(start, end, current, ratio) {
                  return spline.getPoint(ratio);
                },
                clone(v) {
                  return Vec3.clone(v);
                },
                add(a, b) {
                  return a.clone().add(b);
                },
                sub(a, b) {
                  return a.clone().subtract(b);
                },
                onStart(param) {
                  const {
                    start,
                    end,
                    relative,
                    reversed
                  } = param;
                  spline = Spline.create(mode);
                  spline.addKnot(start);
                  let reversedLast = null;
                  if (relative && reversed) {
                    reversedLast = _v3_tmp_2;
                    Vec3.subtract(reversedLast, start, knots[knots.length - 1]);
                  }
                  for (let i = 0, len = knots.length; i < len; ++i) {
                    const v = reversed ? knots[len - 1 - i] : knots[i];
                    if (relative) {
                      if (reversed) {
                        if (i > 0) {
                          spline.addKnot(Vec3.copy(_v3_tmp_1, reversedLast).add(v));
                        }
                      } else {
                        spline.addKnot(Vec3.copy(_v3_tmp_1, start).add(v));
                      }
                    } else {
                      spline.addKnot(v);
                    }
                  }
                  if (relative && reversed) {
                    spline.addKnot(end);
                  }
                },
                onComplete() {
                  spline = null;
                },
                onStop() {
                  spline = null;
                },
                legacyProgress: false
              };
            }
            function bezier(...knots) {
              return createSplineProperty(SplineMode.BEZIER, knots);
            }
            function catmullRom(...knots) {
              return createSplineProperty(SplineMode.CATMULL_ROM, knots);
            }

            var tweenProgress = /*#__PURE__*/Object.freeze({
                __proto__: null,
                bezier: bezier,
                catmullRom: catmullRom
            });
            exports("tweenProgress", tweenProgress);

            let ActionEnum;
            (function (ActionEnum) {
              ActionEnum[ActionEnum["TAG_INVALID"] = -1] = "TAG_INVALID";
            })(ActionEnum || (ActionEnum = {}));
            class Action {
              constructor() {
                this.originalTarget = null;
                this.target = null;
                this._owner = null;
                this.tag = ActionEnum.TAG_INVALID;
                this._id = undefined;
                this._paused = false;
              }
              isDone() {
                return true;
              }
              startWithTarget(target) {
                this.originalTarget = target;
                this.target = target;
              }
              stop() {
                this.target = null;
              }
              getTarget() {
                return this.target;
              }
              setTarget(target) {
                this.target = target;
              }
              getOriginalTarget() {
                return this.originalTarget;
              }
              setOriginalTarget(originalTarget) {
                this.originalTarget = originalTarget;
              }
              _getWorkerTarget() {
                var _this$_owner;
                const workerTarget = (_this$_owner = this._owner) == null ? undefined : _this$_owner.getTarget();
                return workerTarget !== null && workerTarget !== undefined ? workerTarget : this.target;
              }
              getTag() {
                return this.tag;
              }
              setTag(tag) {
                this.tag = tag;
              }
              setId(id) {
                this._id = id;
              }
              getId() {
                return this._id;
              }
              setPaused(paused) {
                this._paused = paused;
              }
            }
            class FiniteTimeAction extends Action {
              constructor() {
                super();
                this._duration = 0;
              }
              getDurationScaled() {
                return this._duration;
              }
              getDuration() {
                return this._duration;
              }
              setDuration(duration) {
                this._duration = duration;
              }
            }

            class HashElement {
              constructor() {
                this.actions = [];
                this.target = null;
                this.actionIndex = 0;
                this.currentAction = null;
                this.paused = false;
                this.lock = false;
              }
            }
            class ActionManager {
              constructor() {
                this._hashTargets = new Map();
                this._arrayTargets = [];
                this._currentTarget = undefined;
                this._elementPool = [];
              }
              _getElement(target, paused) {
                let element = this._elementPool.pop();
                if (!element) {
                  element = new HashElement();
                }
                element.target = target;
                element.paused = !!paused;
                return element;
              }
              _putElement(element) {
                element.actions.length = 0;
                element.actionIndex = 0;
                element.currentAction = null;
                element.paused = false;
                element.target = null;
                element.lock = false;
                this._elementPool.push(element);
              }
              _onNodeActiveChanged(target, active) {
                if (active) {
                  this.resumeTarget(target);
                } else {
                  this.pauseTarget(target);
                }
              }
              _onNodeDestroy(target) {
                this._removeAllActionsFromTarget(target, false);
              }
              _registerNodeEvent(target) {
                if (target.isValid) {
                  target.on(NodeEventType.ACTIVE_CHANGED, this._onNodeActiveChanged, this);
                  target.on(NodeEventType.NODE_DESTROYED, this._onNodeDestroy, this);
                }
              }
              _unregisterNodeEvent(target) {
                if (target.isValid) {
                  target.off(NodeEventType.ACTIVE_CHANGED, this._onNodeActiveChanged, this);
                  target.off(NodeEventType.NODE_DESTROYED, this._onNodeDestroy, this);
                }
              }
              addAction(action, target, paused, isBindNodeState = true) {
                if (!action || !target) {
                  errorID(1000);
                  return;
                }
                let element = this._hashTargets.get(target);
                if (!element) {
                  element = this._getElement(target, paused);
                  this._hashTargets.set(target, element);
                  this._arrayTargets.push(element);
                } else if (!element.actions) {
                  element.actions = [];
                }
                const registerNodeEvent = isBindNodeState && element.actions.length === 0 && target instanceof Node;
                if (registerNodeEvent) {
                  this._registerNodeEvent(target);
                  if (!target.active) {
                    element.paused = true;
                  }
                }
                element.target = target;
                element.actions.push(action);
                action.startWithTarget(target);
              }
              removeAllActions() {
                const locTargets = this._arrayTargets;
                for (let i = 0; i < locTargets.length; i++) {
                  const element = locTargets[i];
                  if (element) {
                    if (element.target instanceof Node) {
                      this._unregisterNodeEvent(element.target);
                    }
                    this._putElement(element);
                  }
                }
                this._arrayTargets.length = 0;
                this._hashTargets = new Map();
              }
              removeAllActionsFromTarget(target) {
                this._removeAllActionsFromTarget(target, true);
              }
              _removeAllActionsFromTarget(target, offNodeEvent) {
                if (target == null) return;
                const element = this._hashTargets.get(target);
                if (element) {
                  if (offNodeEvent && target instanceof Node) {
                    this._unregisterNodeEvent(target);
                  }
                  element.actions.length = 0;
                  this._deleteHashElement(element);
                }
              }
              removeAction(action) {
                if (action == null) return;
                const target = action.getOriginalTarget();
                const element = this._hashTargets.get(target);
                if (element) {
                  for (let i = 0; i < element.actions.length; i++) {
                    if (element.actions[i] === action) {
                      element.actions.splice(i, 1);
                      if (element.actionIndex >= i) element.actionIndex--;
                      break;
                    }
                  }
                }
              }
              _removeActionByTag(tag, element, target) {
                for (let i = 0, l = element.actions.length; i < l; ++i) {
                  const action = element.actions[i];
                  if (action && action.getTag() === tag) {
                    if (target && action.getOriginalTarget() !== target) {
                      continue;
                    }
                    this._removeActionAtIndex(i, element);
                    break;
                  }
                }
              }
              _removeAllActionsByTag(tag, element, target) {
                for (let i = element.actions.length - 1; i >= 0; --i) {
                  const action = element.actions[i];
                  if (action && action.getTag() === tag) {
                    if (target && action.getOriginalTarget() !== target) {
                      continue;
                    }
                    this._removeActionAtIndex(i, element);
                  }
                }
              }
              removeActionByTag(tag, target) {
                if (tag === ActionEnum.TAG_INVALID) logID(1002);
                const hashTargets = this._hashTargets;
                if (target) {
                  const element = hashTargets.get(target);
                  if (element) {
                    this._removeActionByTag(tag, element, target);
                  }
                } else {
                  hashTargets.forEach(element => {
                    this._removeActionByTag(tag, element);
                  });
                }
              }
              removeAllActionsByTag(tag, target) {
                if (tag === ActionEnum.TAG_INVALID) logID(1002);
                const hashTargets = this._hashTargets;
                if (target) {
                  const element = hashTargets.get(target);
                  if (element) {
                    this._removeAllActionsByTag(tag, element, target);
                  }
                } else {
                  hashTargets.forEach(element => {
                    this._removeAllActionsByTag(tag, element);
                  });
                }
              }
              getActionByTag(tag, target) {
                if (tag === ActionEnum.TAG_INVALID) logID(1004);
                const element = this._hashTargets.get(target);
                if (element) {
                  if (element.actions != null) {
                    for (let i = 0; i < element.actions.length; ++i) {
                      const action = element.actions[i];
                      if (action && action.getTag() === tag) {
                        return action;
                      }
                    }
                  }
                  logID(1005, tag);
                }
                return null;
              }
              getNumberOfRunningActionsInTarget(target) {
                const element = this._hashTargets.get(target);
                if (element) {
                  return element.actions ? element.actions.length : 0;
                }
                return 0;
              }
              pauseTarget(target) {
                const element = this._hashTargets.get(target);
                if (element) element.paused = true;
              }
              resumeTarget(target) {
                const element = this._hashTargets.get(target);
                if (element) element.paused = false;
              }
              pauseAllRunningActions() {
                const idsWithActions = [];
                const locTargets = this._arrayTargets;
                for (let i = 0; i < locTargets.length; i++) {
                  const element = locTargets[i];
                  if (element && !element.paused) {
                    element.paused = true;
                    if (element.target) {
                      idsWithActions.push(element.target);
                    }
                  }
                }
                return idsWithActions;
              }
              resumeTargets(targetsToResume) {
                if (!targetsToResume) return;
                for (let i = 0; i < targetsToResume.length; i++) {
                  if (targetsToResume[i]) this.resumeTarget(targetsToResume[i]);
                }
              }
              pauseTargets(targetsToPause) {
                if (!targetsToPause) return;
                for (let i = 0; i < targetsToPause.length; i++) {
                  if (targetsToPause[i]) this.pauseTarget(targetsToPause[i]);
                }
              }
              isActionRunning(action) {
                const elements = this._hashTargets.get(action.getOriginalTarget());
                let index = -1;
                if (elements) index = elements.actions.indexOf(action);
                return index !== -1;
              }
              _removeActionAtIndex(index, element) {
                element.actions.splice(index, 1);
                if (element.actionIndex >= index) element.actionIndex--;
                if (element.actions.length === 0) {
                  if (element.target instanceof Node) {
                    this._unregisterNodeEvent(element.target);
                  }
                  this._deleteHashElement(element);
                }
              }
              _deleteHashElement(element) {
                let ret = false;
                if (element && !element.lock) {
                  if (this._hashTargets.get(element.target)) {
                    this._hashTargets.delete(element.target);
                    const targets = this._arrayTargets;
                    for (let i = 0, l = targets.length; i < l; i++) {
                      if (targets[i] === element) {
                        targets.splice(i, 1);
                        break;
                      }
                    }
                    this._putElement(element);
                    ret = true;
                  }
                }
                return ret;
              }
              update(dt) {
                const locTargets = this._arrayTargets;
                let locCurrTarget;
                for (let elt = 0; elt < locTargets.length; elt++) {
                  this._currentTarget = locTargets[elt];
                  locCurrTarget = this._currentTarget;
                  const target = locCurrTarget.target;
                  if (isCCObject(target) && !target.isValid) {
                    this.removeAllActionsFromTarget(target);
                    elt--;
                    continue;
                  }
                  if (!locCurrTarget.paused && locCurrTarget.actions) {
                    locCurrTarget.lock = true;
                    for (locCurrTarget.actionIndex = 0; locCurrTarget.actionIndex < locCurrTarget.actions.length; locCurrTarget.actionIndex++) {
                      locCurrTarget.currentAction = locCurrTarget.actions[locCurrTarget.actionIndex];
                      if (!locCurrTarget.currentAction) continue;
                      locCurrTarget.currentAction.step(dt);
                      if (locCurrTarget.currentAction && locCurrTarget.currentAction.isDone()) {
                        locCurrTarget.currentAction.stop();
                        const action = locCurrTarget.currentAction;
                        locCurrTarget.currentAction = null;
                        this.removeAction(action);
                      }
                      locCurrTarget.currentAction = null;
                    }
                    locCurrTarget.lock = false;
                  }
                  if (locCurrTarget.actions.length === 0) {
                    if (target instanceof Node) {
                      this._unregisterNodeEvent(target);
                    }
                    if (this._deleteHashElement(locCurrTarget)) {
                      elt--;
                    }
                  }
                }
              }
            }

            class TweenSystem extends System {
              get ActionManager() {
                return this.actionMgr;
              }
              constructor() {
                super();
                this.actionMgr = new ActionManager();
              }
              update(dt) {
                {
                  this.actionMgr.update(dt);
                }
              }
            } exports("TweenSystem", TweenSystem);
            TweenSystem.ID = 'TWEEN';
            TweenSystem.instance = undefined;
            director.on(DirectorEvent.INIT, () => {
              const sys = new TweenSystem();
              TweenSystem.instance = sys;
              director.registerSystem(TweenSystem.ID, sys, SystemPriority.MEDIUM);
            });

            class ActionInstant extends FiniteTimeAction {
              isDone() {
                return true;
              }
              step(_dt) {
                this.update(1);
              }
              update(_dt) {}
              reverse() {
                return this.clone();
              }
              isUnknownDuration() {
                return false;
              }
            }
            class Show extends ActionInstant {
              update(_dt) {
                const target = this._getWorkerTarget();
                if (!target) return;
                const _renderComps = target.getComponentsInChildren(Renderer);
                for (let i = 0; i < _renderComps.length; ++i) {
                  const render = _renderComps[i];
                  render.enabled = true;
                }
              }
              reverse() {
                return new Hide();
              }
              clone() {
                const action = new Show();
                action._id = this._id;
                return action;
              }
              toString() {
                return '<Show>';
              }
            }
            function show() {
              return new Show();
            }
            class Hide extends ActionInstant {
              update(_dt) {
                const target = this._getWorkerTarget();
                if (!target) return;
                const _renderComps = target.getComponentsInChildren(Renderer);
                for (let i = 0; i < _renderComps.length; ++i) {
                  const render = _renderComps[i];
                  render.enabled = false;
                }
              }
              reverse() {
                return new Show();
              }
              clone() {
                const action = new Hide();
                action._id = this._id;
                return action;
              }
              toString() {
                return '<Hide>';
              }
            }
            function hide() {
              return new Hide();
            }
            class RemoveSelf extends ActionInstant {
              constructor(isNeedCleanUp) {
                super();
                this._isNeedCleanUp = true;
                if (isNeedCleanUp !== undefined) this.init(isNeedCleanUp);
              }
              update(_dt) {
                const target = this._getWorkerTarget();
                if (!target) return;
                target.removeFromParent();
                if (this._isNeedCleanUp) {
                  target.destroy();
                }
              }
              init(isNeedCleanUp) {
                this._isNeedCleanUp = isNeedCleanUp;
                return true;
              }
              reverse() {
                return new RemoveSelf(this._isNeedCleanUp);
              }
              clone() {
                const action = new RemoveSelf(this._isNeedCleanUp);
                action._id = this._id;
                return action;
              }
              toString() {
                return '<RemoveSelf>';
              }
            }
            function removeSelf(isNeedCleanUp) {
              return new RemoveSelf(isNeedCleanUp);
            }
            class CallFunc extends ActionInstant {
              constructor(selector, callbackThis, data) {
                super();
                this._callbackThis = undefined;
                this._callback = undefined;
                this._data = undefined;
                this.initWithFunction(selector, callbackThis, data);
              }
              initWithFunction(callback, callbackThis, data) {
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
              execute() {
                if (this._callback) {
                  const target = this._getWorkerTarget();
                  this._callback.call(this._callbackThis, target, this._data);
                }
              }
              update(_dt) {
                this.execute();
              }
              getTargetCallback() {
                return this._callbackThis;
              }
              setTargetCallback(sel) {
                if (sel !== this._callbackThis) {
                  this._callbackThis = sel;
                }
              }
              clone() {
                const action = new CallFunc();
                action._id = this._id;
                if (this._callback) action.initWithFunction(this._callback, this._callbackThis, this._data);
                return action;
              }
              toString() {
                return `<CallFunc>`;
              }
            }
            function callFunc(selector, selectorTarget, data) {
              return new CallFunc(selector, selectorTarget, data);
            }

            class DummyAction extends FiniteTimeAction {
              clone() {
                return new DummyAction();
              }
              reverse() {
                return this.clone();
              }
              update(time) {}
              step(dt) {}
              isUnknownDuration() {
                return false;
              }
              toString() {
                return `DummyAction`;
              }
            }
            class ActionInterval extends FiniteTimeAction {
              constructor(d) {
                super();
                this.MAX_VALUE = 2;
                this._elapsed = 0;
                this._startTime = 0;
                this._firstTick = false;
                this._speed = 1;
                if (d !== undefined && !Number.isNaN(d)) {
                  this.initWithDuration(d);
                }
              }
              setStartTime(time) {
                time = time < 0 ? 0 : time > this._duration ? this._duration : time;
                this._startTime = time;
              }
              getElapsed() {
                return this._elapsed;
              }
              initWithDuration(d) {
                this._duration = d === 0 ? macro.FLT_EPSILON : d;
                this._elapsed = 0;
                this._firstTick = true;
                return true;
              }
              isDone() {
                return this._elapsed >= this._duration && !this.isUnknownDuration();
              }
              _cloneDecoration(action) {
                action._speed = this._speed;
              }
              step(dt) {
                if (this._paused || this._speed === 0) return;
                dt *= this._speed;
                if (this._firstTick) {
                  this._elapsed = this._startTime;
                } else this._elapsed += dt;
                let t = this._elapsed / (this._duration > 0.0000001192092896 ? this._duration : 0.0000001192092896);
                t = t < 1 ? t : 1;
                this.update(t > 0 ? t : 0);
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
                    this._startTime = 0;
                  }
                }
              }
              startWithTarget(target) {
                super.startWithTarget(target);
                this._elapsed = 0;
                this._firstTick = true;
              }
              getSpeed() {
                return this._speed;
              }
              setSpeed(speed) {
                this._speed = speed;
              }
              getDurationScaled() {
                return this._duration / this._speed;
              }
            }
            function sequenceActionWithOneTwo(actionOne, actionTwo) {
              const sequence = new Sequence();
              sequence.initWithTwoActions(actionOne, actionTwo);
              return sequence;
            }
            class Sequence extends ActionInterval {
              constructor(actions) {
                super();
                this._actions = [];
                this._split = 0;
                this._last = 0;
                this._reversed = false;
                if (!actions || actions.length === 0) {
                  return;
                }
                if (actions.length === 1) {
                  actions.push(new DummyAction());
                }
                const last = actions.length - 1;
                if (last >= 0 && actions[last] == null) logID(1015);
                if (last >= 0) {
                  let prev = actions[0];
                  let action1;
                  for (let i = 1; i < last; i++) {
                    if (actions[i]) {
                      action1 = prev;
                      prev = sequenceActionWithOneTwo(action1, actions[i]);
                    }
                  }
                  this.initWithTwoActions(prev, actions[last]);
                }
              }
              initWithTwoActions(actionOne, actionTwo) {
                if (!actionOne || !actionTwo) {
                  errorID(1025);
                  return false;
                }
                const durationOne = actionOne.getDurationScaled();
                const durationTwo = actionTwo.getDurationScaled();
                const d = durationOne + durationTwo;
                this.initWithDuration(d);
                this._actions[0] = actionOne;
                this._actions[1] = actionTwo;
                return true;
              }
              clone() {
                const action = new Sequence();
                action._id = this._id;
                action._speed = this._speed;
                this._cloneDecoration(action);
                action.initWithTwoActions(this._actions[0].clone(), this._actions[1].clone());
                return action;
              }
              startWithTarget(target) {
                super.startWithTarget(target);
                if (this._actions.length === 0) {
                  return;
                }
                this._split = this._actions[0].getDurationScaled() / this._duration;
                this._last = -1;
              }
              stop() {
                if (this._actions.length === 0) {
                  return;
                }
                if (this._last !== -1) this._actions[this._last].stop();
                super.stop();
              }
              update(t) {
                const locActions = this._actions;
                if (locActions.length === 0) {
                  return;
                }
                let new_t = 0;
                let found = 0;
                const locSplit = this._split;
                const locLast = this._last;
                if (t < locSplit) {
                  new_t = locSplit !== 0 ? t / locSplit : 1;
                  if (found === 0 && locLast === 1 && this._reversed) {
                    const two = locActions[1];
                    two.update(0);
                    if (two.isUnknownDuration()) return;
                    two.stop();
                  }
                } else {
                  const one = locActions[0];
                  found = 1;
                  new_t = locSplit === 1 ? 1 : (t - locSplit) / (1 - locSplit);
                  if (locLast === -1) {
                    one.startWithTarget(this.target);
                    one.update(1);
                    if (one.isUnknownDuration()) return;
                    one.stop();
                  }
                  if (locLast === 0) {
                    one.update(1);
                    if (one.isUnknownDuration()) return;
                    one.stop();
                  }
                }
                const actionFound = locActions[found];
                if (locLast === found && actionFound.isDone()) return;
                if (locLast !== found) actionFound.startWithTarget(this.target);
                actionFound.update(new_t > 1 ? new_t % 1 : new_t);
                this._last = found;
              }
              reverse() {
                const action = sequenceActionWithOneTwo(this._actions[1].reverse(), this._actions[0].reverse());
                this._cloneDecoration(action);
                action._reversed = true;
                return action;
              }
              updateOwner(owner) {
                if (this._actions.length < 2) {
                  return;
                }
                const actionOne = this._actions[0];
                const actionTwo = this._actions[1];
                if (!actionTwo._owner) {
                  actionTwo._owner = owner;
                }
                if (actionOne instanceof Sequence || actionOne instanceof Spawn) {
                  actionOne.updateOwner(owner);
                } else if (!actionOne._owner) {
                  actionOne._owner = owner;
                }
              }
              findAction(id) {
                for (let i = 0, len = this._actions.length; i < len; ++i) {
                  let action = this._actions[i];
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
              }
              isUnknownDuration() {
                if (this._actions.length === 0) return false;
                const one = this._actions[0];
                const two = this._actions[1];
                if (this._last < 1) {
                  return one.isUnknownDuration();
                }
                return two.isUnknownDuration();
              }
              toString() {
                return `<Sequence>`;
              }
            }
            function sequence(actions) {
              return new Sequence(actions);
            }
            class Repeat extends ActionInterval {
              constructor(action, times) {
                super();
                this._times = 0;
                this._total = 0;
                this._nextDt = 0;
                this._actionInstant = false;
                this._innerAction = null;
                this.initWithAction(action, times);
              }
              initWithAction(action, times) {
                if (!action || times === undefined) {
                  return false;
                }
                const duration = action.getDurationScaled() * times;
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
              }
              clone() {
                const action = new Repeat();
                action._id = this._id;
                action._speed = this._speed;
                this._cloneDecoration(action);
                if (this._innerAction) {
                  action.initWithAction(this._innerAction.clone(), this._times);
                }
                return action;
              }
              startWithTarget(target) {
                this._total = 0;
                this._nextDt = (this._innerAction ? this._innerAction.getDurationScaled() : 0) / this._duration;
                super.startWithTarget(target);
                if (this._innerAction) this._innerAction.startWithTarget(target);
              }
              stop() {
                if (this._innerAction) this._innerAction.stop();
                super.stop();
              }
              update(dt) {
                const locInnerAction = this._innerAction;
                const locDuration = this._duration;
                const locTimes = this._times;
                let locNextDt = this._nextDt;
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
                  if (dt >= 1.0 && this._total < locTimes) {
                    locInnerAction.update(1);
                    if (locInnerAction.isUnknownDuration()) return;
                    this._total++;
                  }
                  if (!this._actionInstant) {
                    if (this._total === locTimes) {
                      locInnerAction.stop();
                    } else {
                      locInnerAction.update(dt - (locNextDt - locInnerAction.getDurationScaled() / locDuration));
                    }
                  }
                } else {
                  locInnerAction.update(dt * locTimes % 1.0);
                }
              }
              isDone() {
                return this._total === this._times;
              }
              reverse() {
                const actionArg = this._innerAction ? this._innerAction.reverse() : undefined;
                const action = new Repeat(actionArg, this._times);
                this._cloneDecoration(action);
                return action;
              }
              setInnerAction(action) {
                if (this._innerAction !== action) {
                  this._innerAction = action;
                }
              }
              getInnerAction() {
                return this._innerAction;
              }
              isUnknownDuration() {
                if (this._innerAction) {
                  return this._innerAction.isUnknownDuration();
                }
                return false;
              }
              toString() {
                return `<Repeat>`;
              }
            }
            function repeat(action, times) {
              return new Repeat(action, times);
            }
            class RepeatForever extends ActionInterval {
              constructor(action) {
                super();
                this._innerAction = null;
                if (action) this.initWithAction(action);
              }
              initWithAction(action) {
                if (!action) {
                  errorID(1026);
                  return false;
                }
                this._innerAction = action;
                this._duration = Infinity;
                return true;
              }
              clone() {
                const action = new RepeatForever();
                action._id = this._id;
                action._speed = this._speed;
                this._cloneDecoration(action);
                if (this._innerAction) {
                  action.initWithAction(this._innerAction.clone());
                }
                return action;
              }
              startWithTarget(target) {
                super.startWithTarget(target);
                if (this._innerAction) {
                  this._innerAction.startWithTarget(target);
                }
              }
              stop() {
                if (this._innerAction) this._innerAction.stop();
                super.stop();
              }
              step(dt) {
                if (this._paused || this._speed === 0) return;
                const locInnerAction = this._innerAction;
                if (!locInnerAction) {
                  return;
                }
                dt *= this._speed;
                locInnerAction.step(dt);
                if (locInnerAction.isDone()) {
                  locInnerAction.startWithTarget(this.target);
                  locInnerAction.step(locInnerAction.getElapsed() - locInnerAction.getDurationScaled());
                }
              }
              update(_t) {
                logID(1007);
              }
              isDone() {
                return false;
              }
              reverse() {
                if (this._innerAction) {
                  const action = new RepeatForever(this._innerAction.reverse());
                  this._cloneDecoration(action);
                  return action;
                }
                return this;
              }
              setInnerAction(action) {
                if (this._innerAction !== action) {
                  this._innerAction = action;
                }
              }
              getInnerAction() {
                return this._innerAction;
              }
              isUnknownDuration() {
                if (this._innerAction) {
                  return this._innerAction.isUnknownDuration();
                }
                return false;
              }
              toString() {
                return `<RepeatForever>`;
              }
            }
            function repeatForever(action) {
              return new RepeatForever(action);
            }
            function spawnActionWithOneTwo(action1, action2) {
              const spawn = new Spawn();
              spawn.initWithTwoActions(action1, action2);
              return spawn;
            }
            class Spawn extends ActionInterval {
              constructor(actions) {
                super();
                this._one = null;
                this._two = null;
                this._finished = false;
                if (!actions || actions.length === 0) {
                  return;
                }
                if (actions.length === 1) {
                  actions.push(new DummyAction());
                }
                const last = actions.length - 1;
                if (last >= 0 && actions[last] == null) logID(1015);
                if (last >= 0) {
                  let prev = actions[0];
                  let action1;
                  for (let i = 1; i < last; i++) {
                    if (actions[i]) {
                      action1 = prev;
                      prev = spawnActionWithOneTwo(action1, actions[i]);
                    }
                  }
                  this.initWithTwoActions(prev, actions[last]);
                }
              }
              initWithTwoActions(action1, action2) {
                if (!action1 || !action2) {
                  errorID(1027);
                  return false;
                }
                let ret = false;
                const d1 = action1.getDurationScaled();
                const d2 = action2.getDurationScaled();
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
              }
              clone() {
                const action = new Spawn();
                action._id = this._id;
                action._speed = this._speed;
                this._cloneDecoration(action);
                if (this._one && this._two) {
                  action.initWithTwoActions(this._one.clone(), this._two.clone());
                }
                return action;
              }
              startWithTarget(target) {
                super.startWithTarget(target);
                if (this._one) this._one.startWithTarget(target);
                if (this._two) this._two.startWithTarget(target);
              }
              stop() {
                if (this._one) this._one.stop();
                if (this._two) this._two.stop();
                super.stop();
              }
              update(t) {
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
                this._finished = t === 1;
              }
              reverse() {
                if (this._one && this._two) {
                  const action = spawnActionWithOneTwo(this._one.reverse(), this._two.reverse());
                  this._cloneDecoration(action);
                  return action;
                }
                return this;
              }
              updateOwner(owner) {
                if (!this._one || !this._two) {
                  return;
                }
                if (!this._two._owner) {
                  this._two._owner = owner;
                }
                const one = this._one;
                if (one instanceof Spawn || one instanceof Sequence) {
                  one.updateOwner(owner);
                } else if (!one._owner) {
                  one._owner = owner;
                }
              }
              findAction(id) {
                const one = this._one;
                const two = this._two;
                let foundAction = null;
                const find = action => {
                  if (action.getId() === id) return action;
                  if (action instanceof Sequence || action instanceof Spawn) {
                    const found = action.findAction(id);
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
              }
              isUnknownDuration() {
                const one = this._one;
                const two = this._two;
                if (one == null || two == null) return false;
                const isOneUnknownTime = one.isUnknownDuration();
                const isTwoUnknownTime = two.isUnknownDuration();
                if (isOneUnknownTime || isTwoUnknownTime) {
                  if (isOneUnknownTime && isTwoUnknownTime) return true;else if (this._finished) return true;
                }
                return false;
              }
              toString() {
                return `<Spawn>`;
              }
            }
            function spawn(actions) {
              return new Spawn(actions);
            }
            class DelayTime extends ActionInterval {
              update(_dt) {}
              reverse() {
                const action = new DelayTime(this._duration);
                this._cloneDecoration(action);
                return action;
              }
              clone() {
                const action = new DelayTime();
                action._id = this._id;
                action._speed = this._speed;
                this._cloneDecoration(action);
                action.initWithDuration(this._duration);
                return action;
              }
              isUnknownDuration() {
                return false;
              }
              toString() {
                return `<DelayTime>`;
              }
            }
            function delayTime(d) {
              return new DelayTime(d);
            }
            class ReverseTime extends ActionInterval {
              constructor(action) {
                super();
                this._other = null;
                if (action) this.initWithAction(action);
              }
              initWithAction(action) {
                if (!action) {
                  errorID(1028);
                  return false;
                }
                if (action === this._other) {
                  errorID(1029);
                  return false;
                }
                if (super.initWithDuration(action.getDurationScaled())) {
                  this._other = action;
                  return true;
                }
                return false;
              }
              clone() {
                const action = new ReverseTime();
                action._id = this._id;
                action._speed = this._speed;
                this._cloneDecoration(action);
                if (this._other) {
                  action.initWithAction(this._other.clone());
                }
                return action;
              }
              startWithTarget(target) {
                super.startWithTarget(target);
                if (this._other) this._other.startWithTarget(target);
              }
              update(dt) {
                if (this._other) this._other.update(1 - dt);
              }
              reverse() {
                if (this._other) {
                  return this._other.clone();
                }
                return this;
              }
              stop() {
                if (this._other) this._other.stop();
                super.stop();
              }
              isUnknownDuration() {
                return false;
              }
              toString() {
                return `<ReverseTime>`;
              }
            }
            function reverseTime(action) {
              return new ReverseTime(action);
            }
            class ActionCustomUpdate extends ActionInterval {
              constructor(duration, cb, args) {
                super(duration);
                this._cb = cb;
                this._args = args;
              }
              clone() {
                return new ActionCustomUpdate(this._duration, this._cb, this._args);
              }
              update(ratio) {
                this._cb(this.target, ratio, ...this._args);
              }
              reverse() {
                return this.clone();
              }
              isUnknownDuration() {
                return false;
              }
              toString() {
                return `<ActionCustomUpdate>`;
              }
            }

            class ActionUnknownDuration extends FiniteTimeAction {
              constructor(cb, args) {
                super();
                this._finished = false;
                this._cb = cb;
                this._args = args;
              }
              clone() {
                return new ActionUnknownDuration(this._cb, this._args);
              }
              reverse() {
                return this.clone();
              }
              step(dt) {
                throw new Error('should never go here');
              }
              update(t) {
                const dt = cclegacy.game.deltaTime;
                this._finished = this._cb(this.target, dt, ...this._args);
              }
              isDone() {
                return this._finished;
              }
              isUnknownDuration() {
                return !this.isDone();
              }
              toString() {
                return `<ActionUnknownDuration>`;
              }
            }

            function TweenEasingAdapter(easingName) {
              const initialChar = easingName.charAt(0);
              if (/[A-Z]/.test(initialChar)) {
                easingName = easingName.replace(initialChar, initialChar.toLowerCase());
                const arr = easingName.split('-');
                if (arr.length === 2) {
                  const str0 = arr[0];
                  if (str0 === 'linear') {
                    easingName = 'linear';
                  } else {
                    const str1 = arr[1];
                    switch (str0) {
                      case 'quadratic':
                        easingName = `quad${str1}`;
                        break;
                      case 'quartic':
                        easingName = `quart${str1}`;
                        break;
                      case 'quintic':
                        easingName = `quint${str1}`;
                        break;
                      case 'sinusoidal':
                        easingName = `sine${str1}`;
                        break;
                      case 'exponential':
                        easingName = `expo${str1}`;
                        break;
                      case 'circular':
                        easingName = `circ${str1}`;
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
            function TweenOptionChecker(opts) {
              const header = ' [Tween:] ';
              const message = ` option is not support in v + ${engineVersion}`;
              const _opts = opts;
              if (_opts.delay) {
                warn(`${header}delay${message}`);
              }
              if (_opts.repeat) {
                warn(`${header}repeat${message}`);
              }
              if (_opts.repeatDelay) {
                warn(`${header}repeatDelay${message}`);
              }
              if (_opts.interpolation) {
                warn(`${header}interpolation${message}`);
              }
              if (_opts.onStop) {
                warn(`${header}onStop${message}`);
              }
            }
            class TweenAction extends ActionInterval {
              constructor(duration, props, opts) {
                super();
                this._reversed = false;
                if (opts == null) {
                  opts = Object.create(null);
                } else {
                  TweenOptionChecker(opts);
                  if (opts.easing && typeof opts.easing === 'string') {
                    opts.easing = TweenEasingAdapter(opts.easing);
                  }
                  if (!opts.progress) {
                    opts.progress = this.progress;
                  }
                  if (opts.easing && typeof opts.easing === 'string') {
                    const easingName = opts.easing;
                    opts.easing = easing[easingName];
                    if (!opts.easing) {
                      warnID(1031, easingName);
                    }
                  }
                }
                this._opts = opts;
                this._props = Object.create(null);
                for (const name in props) {
                  var _value$legacyProgress;
                  if (!props.hasOwnProperty(name)) continue;
                  let value = props[name];
                  if (typeof value === 'function') {
                    value = value();
                  } else if (value == null) {
                    continue;
                  }
                  let customEasing;
                  let customProgress;
                  let customValue;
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
                  const prop = Object.create(null);
                  prop.start = prop.current = prop.end = null;
                  prop.keys = null;
                  prop.value = customValue;
                  prop.easing = customEasing;
                  prop.progress = customProgress;
                  prop.convert = value.convert;
                  prop.clone = value.clone;
                  prop.add = value.add;
                  prop.sub = value.sub;
                  prop.legacyProgress = (_value$legacyProgress = value.legacyProgress) !== null && _value$legacyProgress !== undefined ? _value$legacyProgress : true;
                  prop.toFixed = value.toFixed;
                  prop.onStart = value.onStart;
                  prop.onStop = value.onStop;
                  prop.onComplete = value.onComplete;
                  prop.valid = true;
                  this._props[name] = prop;
                }
                this._originProps = props;
                this.initWithDuration(duration);
              }
              get relative() {
                return !!this._opts.relative;
              }
              clone() {
                const action = new TweenAction(this._duration, this._originProps, this._opts);
                action._reversed = this._reversed;
                action._owner = this._owner;
                action._id = this._id;
                this._cloneDecoration(action);
                return action;
              }
              reverse() {
                if (!this._opts.relative) {
                  warnID(16382);
                  return new TweenAction(0, {});
                }
                const action = new TweenAction(this._duration, this._originProps, this._opts);
                this._cloneDecoration(action);
                action._reversed = !this._reversed;
                action._owner = this._owner;
                return action;
              }
              startWithTarget(target) {
                super.startWithTarget(target);
                const workerTarget = this._getWorkerTarget();
                if (!workerTarget) return;
                const relative = !!this._opts.relative;
                const props = this._props;
                const reversed = this._reversed;
                for (const property in props) {
                  const _t = workerTarget[property];
                  if (_t === undefined) {
                    continue;
                  }
                  const prop = props[property];
                  const value = prop.value;
                  if (typeof _t === 'number') {
                    prop.start = _t;
                    prop.current = _t;
                    prop.end = relative ? reversed ? _t - value : _t + value : value;
                  } else if (typeof _t === 'object') {
                    if (prop.legacyProgress) {
                      if (prop.start == null) {
                        const Ctor = _t.constructor;
                        prop.start = new Ctor();
                        prop.current = new Ctor();
                        prop.end = new Ctor();
                      }
                      let propertyKeys;
                      if (value.getModifiableProperties) {
                        propertyKeys = value.getModifiableProperties();
                      } else {
                        propertyKeys = Object.keys(value);
                      }
                      prop.keys = propertyKeys;
                      for (let i = 0, len = propertyKeys.length; i < len; ++i) {
                        const k = propertyKeys[i];
                        if (isNaN(_t[k])) continue;
                        prop.start[k] = _t[k];
                        prop.current[k] = _t[k];
                        prop.end[k] = relative ? reversed ? _t[k] - value[k] : _t[k] + value[k] : value[k];
                      }
                    } else {
                      const clone = prop.clone;
                      if (!clone) {
                        warnID(16383, property);
                        prop.valid = false;
                        continue;
                      } else {
                        const add = prop.add;
                        const sub = prop.sub;
                        if (relative) {
                          if (!add) {
                            warnID(16384, property);
                            prop.valid = false;
                          }
                          if (reversed && !sub) {
                            warnID(16385, property);
                            prop.valid = false;
                          }
                          if (!prop.valid) continue;
                        }
                        prop.start = clone(_t);
                        prop.current = clone(_t);
                        prop.end = relative ? reversed ? sub(_t, value) : add(_t, value) : clone(value);
                      }
                    }
                  } else if (typeof _t === 'string') {
                    const convertFn = prop.convert;
                    const convertToNumber = v => {
                      if (typeof v === 'number') return v;
                      let convertedValue = v;
                      if (convertFn) {
                        convertedValue = convertFn(v);
                      }
                      if (typeof convertedValue !== 'number') {
                        convertedValue = Number(convertedValue);
                        if (Number.isNaN(convertedValue)) {
                          warnID(16386, `${v}`);
                          return null;
                        }
                      }
                      return convertedValue;
                    };
                    const targetNumValue = convertToNumber(value);
                    const startNumValue = convertToNumber(_t);
                    if (targetNumValue == null || startNumValue == null) {
                      prop.valid = false;
                      continue;
                    }
                    prop.start = startNumValue;
                    prop.current = _t;
                    prop.end = relative ? reversed ? startNumValue - targetNumValue : startNumValue + targetNumValue : targetNumValue;
                  }
                  if (prop.onStart) {
                    prop.onStart({
                      relative,
                      reversed,
                      start: prop.start,
                      end: prop.end
                    });
                  }
                }
                if (this._opts.onStart) {
                  this._opts.onStart(workerTarget);
                }
              }
              stop() {
                const props = this._props;
                for (const name in props) {
                  const prop = props[name];
                  if (!prop.valid) continue;
                  if (prop.onStop) {
                    prop.onStop();
                  }
                }
                super.stop();
              }
              update(t) {
                const workerTarget = this._getWorkerTarget();
                if (!workerTarget) return;
                if (!this._opts) return;
                const props = this._props;
                const opts = this._opts;
                let easingTime = t;
                if (typeof opts.easing === 'function') easingTime = opts.easing(t);
                const progress = opts.progress;
                for (const name in props) {
                  const prop = props[name];
                  if (!prop.valid) continue;
                  const time = prop.easing ? prop.easing(t) : easingTime;
                  const interpolation = prop.progress ? prop.progress : progress;
                  const start = prop.start;
                  const end = prop.end;
                  const current = prop.current;
                  if (typeof current === 'number') {
                    prop.current = interpolation(start, end, prop.current, time);
                  } else if (typeof start === 'object') {
                    if (prop.legacyProgress) {
                      const keys = prop.keys;
                      for (let i = 0, len = keys.length; i < len; ++i) {
                        const k = keys[i];
                        prop.current[k] = interpolation(start[k], end[k], prop.current[k], time);
                      }
                    } else {
                      prop.current = interpolation(start, end, prop.current, time);
                    }
                  } else if (typeof current === 'string') {
                    let newCurrent = interpolation(start, end, prop.current, time);
                    if (typeof newCurrent === 'number') {
                      var _prop$toFixed;
                      newCurrent = newCurrent.toFixed((_prop$toFixed = prop.toFixed) !== null && _prop$toFixed !== undefined ? _prop$toFixed : 0);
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
              }
              progress(start, end, current, t) {
                return start + (end - start) * t;
              }
              isUnknownDuration() {
                return false;
              }
            } exports("TweenAction", TweenAction);

            class SetAction extends ActionInstant {
              constructor(props) {
                super();
                this._props = undefined;
                this._props = {};
                if (props) this.init(props);
              }
              init(props) {
                for (const name in props) {
                  this._props[name] = props[name];
                }
                return true;
              }
              update() {
                const props = this._props;
                const target = this._getWorkerTarget();
                for (const name in props) {
                  target[name] = props[name];
                }
              }
              clone() {
                const action = new SetAction();
                action._id = this._id;
                action.init(this._props);
                return action;
              }
              isUnknownDuration() {
                return false;
              }
            }

            function getActionManager() {
              return TweenSystem.instance.ActionManager;
            }
            class Tween {
              constructor(target) {
                this._actions = [];
                this._finalAction = null;
                this._target = null;
                this._tag = ActionEnum.TAG_INVALID;
                this._timeScale = 1;
                this._isBindNodeState = true;
                this._target = target === undefined ? null : target;
              }
              bindNodeState(isBindNodeState) {
                this._isBindNodeState = isBindNodeState;
                return this;
              }
              tag(tag) {
                this._tag = tag;
                return this;
              }
              id(id) {
                if (this._actions.length > 0) {
                  this._actions[this._actions.length - 1].setId(id);
                }
                return this;
              }
              then(other) {
                const u = other._union(true);
                if (u) {
                  u.setSpeed(other._timeScale);
                  this._actions.push(u);
                }
                return this;
              }
              reverse(otherTweenOrId, id) {
                if (otherTweenOrId == null && id == null) {
                  return this.reverseTween();
                }
                let tweenForFindAction;
                let actionId;
                if (otherTweenOrId instanceof Tween) {
                  tweenForFindAction = otherTweenOrId;
                  if (id !== undefined) {
                    actionId = id;
                  }
                } else if (typeof otherTweenOrId === 'number') {
                  tweenForFindAction = this;
                  actionId = otherTweenOrId;
                }
                if (tweenForFindAction) {
                  const reversedAction = Tween.reverseAction(tweenForFindAction, actionId);
                  if (reversedAction) {
                    this._actions.push(reversedAction);
                  }
                }
                return this;
              }
              reverseTween() {
                if (this._actions.length === 0) {
                  warnID(16388);
                  return this.clone(this._target);
                }
                const action = this._union(false);
                const r = tween(this._target);
                r._timeScale = this._timeScale;
                if (action) r.insertAction(action.reverse());
                return r;
              }
              static reverseAction(t, actionId) {
                const actions = t._actions;
                if (actions.length === 0) return null;
                let action = null;
                let reversedAction = null;
                if (typeof actionId === 'number') {
                  action = t.findAction(actionId, actions);
                } else if (t) {
                  action = t._union(false);
                }
                if (action) {
                  reversedAction = action.reverse();
                  reversedAction._owner = t;
                } else {
                  warnID(16391, `${actionId}`);
                }
                return reversedAction;
              }
              findAction(id, actions) {
                let action = null;
                for (let i = 0, len = actions.length; i < len; ++i) {
                  action = actions[i];
                  if (action.getId() === id) return action;
                  if (action instanceof Sequence || action instanceof Spawn) {
                    action = action.findAction(id);
                    if (action) return action;
                  }
                }
                return null;
              }
              insertAction(other) {
                const action = other.clone();
                this.updateOwnerForAction(action);
                this._actions.push(action);
                return this;
              }
              updateOwnerForAction(action) {
                if (!action) return;
                if (action instanceof Sequence || action instanceof Spawn) {
                  action.updateOwner(this);
                } else if (!action._owner) {
                  action._owner = this;
                }
              }
              target(target) {
                this._target = target;
                return this;
              }
              getTarget() {
                return this._target;
              }
              start(time = 0) {
                if (!this._target) {
                  warnID(16392);
                  return this;
                }
                if (this._finalAction) {
                  getActionManager().removeAction(this._finalAction);
                }
                const final = this._unionForStart();
                this._finalAction = final;
                if (final) {
                  final.setTag(this._tag);
                  final.setSpeed(this._timeScale);
                  final.setStartTime(time);
                  final.setPaused(false);
                  getActionManager().addAction(final, this._target, false, this._isBindNodeState);
                } else {
                  warnID(16393);
                }
                return this;
              }
              stop() {
                if (this._finalAction) {
                  this._finalAction.stop();
                  getActionManager().removeAction(this._finalAction);
                  this._finalAction = null;
                }
                return this;
              }
              pause() {
                if (this._finalAction) {
                  this._finalAction.setPaused(true);
                } else {
                  warnID(16389);
                }
                return this;
              }
              resume() {
                if (this._finalAction) {
                  this._finalAction.setPaused(false);
                } else {
                  warnID(16390);
                }
                return this;
              }
              get running() {
                if (this._finalAction) {
                  return getActionManager().isActionRunning(this._finalAction);
                }
                return false;
              }
              clone(target) {
                const action = this._union(false);
                const r = tween(target !== null && target !== undefined ? target : this._target);
                r._timeScale = this._timeScale;
                return action ? r.insertAction(action) : r;
              }
              union(fromId) {
                const unionAll = () => {
                  const action = this._union(false);
                  this._actions.length = 0;
                  if (action) this._actions.push(action);
                };
                if (fromId === undefined) {
                  unionAll();
                  return this;
                }
                const actions = this._actions;
                const index = actions.findIndex(action => action.getId() === fromId);
                const len = actions.length;
                if (len > 1) {
                  const actionsToUnion = actions.splice(index);
                  if (actionsToUnion.length === 1) {
                    actions.push(actionsToUnion[0]);
                  } else {
                    actions.push(sequence(actionsToUnion));
                  }
                }
                return this;
              }
              to(duration, props, opts) {
                const options = opts || Object.create(null);
                options.relative = false;
                const action = new TweenAction(duration, props, options);
                this._actions.push(action);
                return this;
              }
              by(duration, props, opts) {
                const options = opts || Object.create(null);
                options.relative = true;
                const action = new TweenAction(duration, props, options);
                this._actions.push(action);
                return this;
              }
              update(duration, cb, ...args) {
                const action = new ActionCustomUpdate(duration, cb, args);
                this._actions.push(action);
                return this;
              }
              updateUntil(cb, ...args) {
                const action = new ActionUnknownDuration(cb, args);
                this._actions.push(action);
                return this;
              }
              set(props) {
                const action = new SetAction(props);
                this._actions.push(action);
                return this;
              }
              delay(duration) {
                const action = delayTime(duration);
                this._actions.push(action);
                return this;
              }
              call(callback, callbackThis, data) {
                const action = callFunc(callback, callbackThis, data);
                this._actions.push(action);
                return this;
              }
              sequence(...args) {
                const action = Tween._wrappedSequence(args);
                if (action) this._actions.push(action);
                return this;
              }
              parallel(...args) {
                const action = Tween._wrappedParallel(args);
                if (action) this._actions.push(action);
                return this;
              }
              timeScale(scale) {
                this._timeScale = scale;
                if (this._finalAction) {
                  this._finalAction.setSpeed(scale);
                }
                return this;
              }
              getTimeScale() {
                return this._timeScale;
              }
              get duration() {
                if (this._finalAction) {
                  return this._finalAction.getDuration();
                }
                return 0;
              }
              repeat(repeatTimes, embedTween) {
                if (repeatTimes === Infinity) {
                  return this.repeatForever(embedTween);
                }
                const actions = this._actions;
                let action;
                if (embedTween instanceof Tween) {
                  action = embedTween._union(false);
                } else {
                  action = actions.pop();
                }
                if (action) actions.push(repeat(action, repeatTimes));
                return this;
              }
              repeatForever(embedTween) {
                const actions = this._actions;
                let action;
                if (embedTween instanceof Tween) {
                  action = embedTween._union(false);
                } else {
                  action = actions.pop();
                }
                if (action && actions.length !== 0) {
                  actions.push(repeat(action, Number.MAX_SAFE_INTEGER));
                } else if (action instanceof ActionInterval) {
                  actions.push(repeatForever(action));
                } else {
                  warnID(16394);
                }
                return this;
              }
              reverseTime(embedTween) {
                const actions = this._actions;
                let action;
                if (embedTween instanceof Tween) {
                  action = embedTween._union(false);
                } else {
                  action = actions.pop();
                }
                if (action instanceof ActionInterval) {
                  actions.push(reverseTime(action));
                } else {
                  warnID(16395);
                }
                return this;
              }
              hide() {
                const isNode = this._target instanceof Node;
                if (isNode) {
                  const action = hide();
                  this._actions.push(action);
                }
                return this;
              }
              show() {
                const isNode = this._target instanceof Node;
                if (isNode) {
                  const action = show();
                  this._actions.push(action);
                }
                return this;
              }
              removeSelf() {
                const isNode = this._target instanceof Node;
                if (isNode) {
                  const action = removeSelf(false);
                  this._actions.push(action);
                }
                return this;
              }
              destroySelf() {
                const isNode = this._target instanceof Node;
                if (isNode) {
                  const action = removeSelf(true);
                  this._actions.push(action);
                }
                return this;
              }
              static getRunningCount(target) {
                return getActionManager().getNumberOfRunningActionsInTarget(target);
              }
              static stopAll() {
                getActionManager().removeAllActions();
              }
              static stopAllByTag(tag, target) {
                getActionManager().removeAllActionsByTag(tag, target);
              }
              static stopAllByTarget(target) {
                getActionManager().removeAllActionsFromTarget(target);
              }
              static pauseAllByTarget(target) {
                getActionManager().pauseTarget(target);
              }
              static resumeAllByTarget(target) {
                getActionManager().resumeTarget(target);
              }
              _union(needUpdateOwner) {
                const actions = this._actions;
                if (actions.length === 0) return null;
                const action = sequence(actions);
                if (needUpdateOwner) {
                  this.updateOwnerForAction(action);
                }
                return action;
              }
              _unionForStart() {
                const actions = this._actions;
                if (actions.length === 0) return null;
                let action;
                if (actions.length === 1 && actions[0] instanceof RepeatForever) {
                  action = actions[0];
                } else {
                  action = sequence(actions);
                }
                return action;
              }
              static _tweenToActions(args) {
                const tmpArgs = Tween._tmpArgs;
                tmpArgs.length = 0;
                for (let l = args.length, i = 0; i < l; i++) {
                  const t = args[i];
                  const action = t._union(true);
                  if (action) {
                    action.setSpeed(t._timeScale);
                    tmpArgs.push(action);
                  }
                }
              }
              static _wrappedSequence(args) {
                Tween._tweenToActions(args);
                const ret = sequence(Tween._tmpArgs);
                this._tmpArgs.length = 0;
                return ret;
              }
              static _wrappedParallel(args) {
                Tween._tweenToActions(args);
                const ret = spawn(Tween._tmpArgs);
                this._tmpArgs.length = 0;
                return ret;
              }
            } exports("Tween", Tween);
            Tween._tmpArgs = [];
            legacyCC.Tween = Tween;
            function tween(target) {
              return new Tween(target);
            }
            legacyCC.tween = tween;
            function tweenUtil(target) {
              warnID(16396);
              return new Tween(target);
            }
            legacyCC.tweenUtil = tweenUtil;

        })
    };
}));
