System.register("q-bundled:///fs/cocos/physics-2d/box2d-wasm/joints/mouse-joint.js", ["../instantiated.js", "./joint-2d.js", "../../framework/index.js", "../../framework/physics-types.js", "../../../core/index.js", "../../../scene-graph/node-event.js", "../../../scene-graph/index.js"], function (_export, _context) {
  "use strict";

  var B2, B2Joint, PhysicsSystem2D, PHYSICS_2D_PTM_RATIO, Vec2, NodeEventType, find, tempB2Vec2, B2MouseJoint;
  function _inheritsLoose(subClass, superClass) { subClass.prototype = Object.create(superClass.prototype); subClass.prototype.constructor = subClass; _setPrototypeOf(subClass, superClass); }
  function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); } /*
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
    setters: [function (_instantiatedJs) {
      B2 = _instantiatedJs.B2;
    }, function (_joint2dJs) {
      B2Joint = _joint2dJs.B2Joint;
    }, function (_frameworkIndexJs) {
      PhysicsSystem2D = _frameworkIndexJs.PhysicsSystem2D;
    }, function (_frameworkPhysicsTypesJs) {
      PHYSICS_2D_PTM_RATIO = _frameworkPhysicsTypesJs.PHYSICS_2D_PTM_RATIO;
    }, function (_coreIndexJs) {
      Vec2 = _coreIndexJs.Vec2;
    }, function (_sceneGraphNodeEventJs) {
      NodeEventType = _sceneGraphNodeEventJs.NodeEventType;
    }, function (_sceneGraphIndexJs) {
      find = _sceneGraphIndexJs.find;
    }],
    execute: function () {
      tempB2Vec2 = {
        x: 0,
        y: 0
      }; //new b2.Vec2();
      /** @mangle */
      _export("B2MouseJoint", B2MouseJoint = /*#__PURE__*/function (_B2Joint) {
        _inheritsLoose(B2MouseJoint, _B2Joint);
        function B2MouseJoint() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _B2Joint.call.apply(_B2Joint, [this].concat(args)) || this;
          _this._touchPoint = new Vec2();
          _this._isTouched = false;
          return _this;
        }
        var _proto = B2MouseJoint.prototype;
        _proto.setTarget = function setTarget(v) {
          if (this._b2joint) {
            tempB2Vec2.x = v.x / PHYSICS_2D_PTM_RATIO;
            tempB2Vec2.y = v.y / PHYSICS_2D_PTM_RATIO;
            this._b2joint.SetTarget(tempB2Vec2);
          }
        };
        _proto.setFrequency = function setFrequency(v) {
          if (this._b2joint) {
            this._b2joint.SetFrequency(v);
          }
        };
        _proto.setDampingRatio = function setDampingRatio(v) {
          if (this._b2joint) {
            this._b2joint.SetDampingRatio(v);
          }
        };
        _proto.setMaxForce = function setMaxForce(v) {
          if (this._b2joint) {
            this._b2joint.SetMaxForce(v);
          }
        };
        _proto._createJointDef = function _createJointDef() {
          var def = new B2.MouseJointDef();
          var comp = this._jointComp;
          def.target = {
            x: this._touchPoint.x / PHYSICS_2D_PTM_RATIO,
            y: this._touchPoint.y / PHYSICS_2D_PTM_RATIO
          };
          def.maxForce = comp.maxForce;
          def.dampingRatio = comp.dampingRatio;
          def.frequencyHz = comp.frequency;
          return def;
        };
        _proto.start = function start() {
          // empty implementation to override its parent's start, so don't remove it.
        };
        _proto.onEnable = function onEnable() {
          this._enableTouch(true);
        };
        _proto.onDisable = function onDisable() {
          _B2Joint.prototype.onDisable.call(this);
          this._enableTouch(false);
        };
        _proto._enableTouch = function _enableTouch(v) {
          var canvas = find('Canvas');
          if (canvas) {
            var cb = v ? canvas.on : canvas.off;
            cb.call(canvas, NodeEventType.TOUCH_START, this.onTouchBegan, this);
            cb.call(canvas, NodeEventType.TOUCH_MOVE, this.onTouchMove, this);
            cb.call(canvas, NodeEventType.TOUCH_END, this.onTouchEnd, this);
            cb.call(canvas, NodeEventType.TOUCH_CANCEL, this.onTouchEnd, this);
          }
        };
        _proto.onTouchBegan = function onTouchBegan(event) {
          this._isTouched = true;
          var target = this._touchPoint.set(event.getUILocation());
          var world = PhysicsSystem2D.instance.physicsWorld;
          var colliders = world.testPoint(target);
          if (colliders.length <= 0) return;
          var body = colliders[0].body;
          body.wakeUp();
          var comp = this._jointComp;
          comp.connectedBody = body;
          this._init();
          this.setMaxForce(comp.maxForce * body.getMass());
          this.setTarget(target);
        };
        _proto.onTouchMove = function onTouchMove(event) {
          this._touchPoint = event.getUILocation();
        };
        _proto.onTouchEnd = function onTouchEnd(event) {
          this.destroy();
          this._isTouched = false;
        };
        _proto.update = function update() {
          if (!this._isTouched || !this.isValid()) {
            return;
          }

          // let camera = cc.Camera.findCamera(this.node);
          // if (camera) {
          //     this.target = camera.getScreenToWorldPoint(this._touchPoint);
          // }
          // else {
          this.setTarget(this._touchPoint);
          // }
        };
        return B2MouseJoint;
      }(B2Joint));
    }
  };
});