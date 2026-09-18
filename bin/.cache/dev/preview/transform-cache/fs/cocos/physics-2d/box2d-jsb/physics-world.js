System.register("q-bundled:///fs/cocos/physics-2d/box2d-jsb/physics-world.js", ["../../../../virtual/internal%253Aconstants.js", "../../core/index.js", "../framework/physics-types.js", "./platform/physics-contact-listener.js", "./platform/physics-aabb-query-callback.js", "./platform/physics-ray-cast-callback.js", "./physics-contact.js", "../framework/index.js", "./platform/physics-debug-draw.js", "../../scene-graph/index.js", "../../game/index.js", "./empty-for-editor.js"], function (_export, _context) {
  "use strict";

  var EDITOR_NOT_IN_PREVIEW, JSB, TEST, Vec3, Quat, Vec2, toDegree, CCObject, js, errorID, PHYSICS_2D_PTM_RATIO, ERaycast2DType, ERigidBody2DType, PhysicsContactListener, PhysicsAABBQueryCallback, PhysicsRayCastCallback, PhysicsContact, Contact2DType, PhysicsDebugDraw, Node, find, Layers, director, b2EmptyInstance, _tempFloatArray, tempVec3, tempVec2_1, tempVec2_2, temoBodyDef, tempB2AABB, testResults, Color, b2PhysicsWorld;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
  function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); } /* eslint-disable @typescript-eslint/ban-ts-comment */ /* eslint-disable @typescript-eslint/no-unsafe-argument */ /*
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               Copyright (c) 2024 Xiamen Yaji Software Co., Ltd.
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              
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
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              */ // import { Canvas } from '../../2d/framework';
  return {
    setters: [function (_virtualInternal253AconstantsJs) {
      EDITOR_NOT_IN_PREVIEW = _virtualInternal253AconstantsJs.EDITOR_NOT_IN_PREVIEW;
      JSB = _virtualInternal253AconstantsJs.JSB;
      TEST = _virtualInternal253AconstantsJs.TEST;
    }, function (_coreIndexJs) {
      Vec3 = _coreIndexJs.Vec3;
      Quat = _coreIndexJs.Quat;
      Vec2 = _coreIndexJs.Vec2;
      toDegree = _coreIndexJs.toDegree;
      CCObject = _coreIndexJs.CCObject;
      js = _coreIndexJs.js;
      errorID = _coreIndexJs.errorID;
    }, function (_frameworkPhysicsTypesJs) {
      PHYSICS_2D_PTM_RATIO = _frameworkPhysicsTypesJs.PHYSICS_2D_PTM_RATIO;
      ERaycast2DType = _frameworkPhysicsTypesJs.ERaycast2DType;
      ERigidBody2DType = _frameworkPhysicsTypesJs.ERigidBody2DType;
    }, function (_platformPhysicsContactListenerJs) {
      PhysicsContactListener = _platformPhysicsContactListenerJs.PhysicsContactListener;
    }, function (_platformPhysicsAabbQueryCallbackJs) {
      PhysicsAABBQueryCallback = _platformPhysicsAabbQueryCallbackJs.PhysicsAABBQueryCallback;
    }, function (_platformPhysicsRayCastCallbackJs) {
      PhysicsRayCastCallback = _platformPhysicsRayCastCallbackJs.PhysicsRayCastCallback;
    }, function (_physicsContactJs) {
      PhysicsContact = _physicsContactJs.PhysicsContact;
    }, function (_frameworkIndexJs) {
      Contact2DType = _frameworkIndexJs.Contact2DType;
    }, function (_platformPhysicsDebugDrawJs) {
      PhysicsDebugDraw = _platformPhysicsDebugDrawJs.PhysicsDebugDraw;
    }, function (_sceneGraphIndexJs) {
      Node = _sceneGraphIndexJs.Node;
      find = _sceneGraphIndexJs.find;
      Layers = _sceneGraphIndexJs.Layers;
    }, function (_gameIndexJs) {
      director = _gameIndexJs.director;
    }, function (_emptyForEditorJs) {
      b2EmptyInstance = _emptyForEditorJs.b2EmptyInstance;
    }],
    execute: function () {
      if (!JSB) {
        globalThis.b2jsb = b2EmptyInstance;
      } else {
        //@ts-ignore
        _tempFloatArray = new Float32Array(jsb.createExternalArrayBuffer(5 * 4)); // 5 floats is enough for box2d jsb.
        //@ts-ignore
        b2jsb._tempFloatArray = _tempFloatArray; // For other ts file in box2d-jsb module to access this arraybuffer.
        b2jsb._setTempFloatArray(_tempFloatArray.buffer);
      }
      tempVec3 = new Vec3();
      tempVec2_1 = new Vec2();
      tempVec2_2 = new Vec2();
      temoBodyDef = new b2jsb.BodyDef();
      tempB2AABB = new b2jsb.AABB();
      testResults = []; // namespace b2 {
      /// Color for debug drawing. Each value has the range [0,1].
      Color = /*#__PURE__*/function () {
        function Color(rIn, gIn, bIn, aIn) {
          this.r = rIn !== null && rIn !== void 0 ? rIn : 0;
          this.g = gIn !== null && gIn !== void 0 ? gIn : 0;
          this.b = bIn !== null && bIn !== void 0 ? bIn : 0;
          this.a = aIn !== null && aIn !== void 0 ? aIn : 1.0;
        }
        var _proto = Color.prototype;
        _proto.Set = function Set(rIn, gIn, bIn, aIn) {
          this.r = rIn !== null && rIn !== void 0 ? rIn : 0;
          this.g = gIn !== null && gIn !== void 0 ? gIn : 0;
          this.b = bIn !== null && bIn !== void 0 ? bIn : 0;
          this.a = aIn !== null && aIn !== void 0 ? aIn : 1.0;
        };
        return Color;
      }(); // }
      b2jsb.Color = Color;
      _export("b2PhysicsWorld", b2PhysicsWorld = /*#__PURE__*/function () {
        function b2PhysicsWorld() {
          this._world = void 0;
          this._bodies = [];
          this._animatedBodies = [];
          this._rotationAxis = new Vec3();
          this._physicsGroundBody = void 0;
          this._contactListener = void 0;
          this._aabbQueryCallback = void 0;
          this._raycastQueryCallback = void 0;
          this._debugGraphics = null;
          this._b2DebugDrawer = null;
          this._debugDrawFlags = 0;
          this._world = new b2jsb.World(new b2jsb.Vec2(0, -10));
          var tempBodyDef = new b2jsb.BodyDef();
          //tempBodyDef.position.Set(480 / PHYSICS_2D_PTM_RATIO, 320 / PHYSICS_2D_PTM_RATIO);//temporary
          this._physicsGroundBody = this._world.CreateBody(tempBodyDef);
          var listener = new PhysicsContactListener();
          listener.initWithThis(listener);
          listener.setBeginContact(this._onBeginContact);
          listener.setEndContact(this._onEndContact);
          listener.setPreSolve(this._onPreSolve);
          listener.setPostSolve(this._onPostSolve);
          this._world.SetContactListener(listener);
          this._contactListener = listener;
          this._aabbQueryCallback = new PhysicsAABBQueryCallback();
          this._raycastQueryCallback = new PhysicsRayCastCallback();
        }
        var _proto2 = b2PhysicsWorld.prototype;
        _proto2._checkDebugDrawValid = function _checkDebugDrawValid() {
          if (EDITOR_NOT_IN_PREVIEW) return;
          if (!this._debugGraphics || !this._debugGraphics.isValid) {
            var canvas = find('Canvas');
            if (!canvas) {
              var scene = director.getScene();
              if (!scene) {
                return;
              }
              canvas = new Node('Canvas');
              canvas.addComponent('cc.Canvas');
              canvas.parent = scene;
            }
            var node = new Node('PHYSICS_2D_DEBUG_DRAW');
            // node.zIndex = cc.macro.MAX_ZINDEX;
            node.hideFlags |= CCObject.Flags.DontSave;
            node.parent = canvas;
            node.worldPosition = Vec3.ZERO;
            node.layer = Layers.Enum.UI_2D;
            try {
              this._debugGraphics = node.addComponent('cc.Graphics');
              this._debugGraphics.lineWidth = 3;
              // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
              var debugDraw = new PhysicsDebugDraw(this._debugGraphics);
              debugDraw.initWithThis(debugDraw);
              this._b2DebugDrawer = debugDraw;
              this._world.SetDebugDraw(debugDraw);
              var parent = this._debugGraphics.node.parent;
              this._debugGraphics.node.setSiblingIndex(parent.children.length - 1);
            } catch (e) {
              errorID(4501, e.message);
              node.destroy();
              node = null;
            }
          }
          if (this._b2DebugDrawer) {
            this._b2DebugDrawer.SetFlags(this.debugDrawFlags);
          }
        };
        _proto2.setGravity = function setGravity(v) {
          this._world.SetGravity(v);
        };
        _proto2.setAllowSleep = function setAllowSleep(v) {
          this._world.SetAllowSleeping(true);
        };
        _proto2.step = function step(deltaTime, velocityIterations, positionIterations) {
          if (velocityIterations === void 0) {
            velocityIterations = 10;
          }
          if (positionIterations === void 0) {
            positionIterations = 10;
          }
          var animatedBodies = this._animatedBodies;
          for (var i = 0, l = animatedBodies.length; i < l; i++) {
            animatedBodies[i].animate(deltaTime);
          }
          this._world.Step(deltaTime, velocityIterations, positionIterations);
        };
        _proto2.raycast = function raycast(p1, p2, type, mask) {
          if (p1.equals(p2)) {
            return [];
          }
          type = type || ERaycast2DType.Closest;
          tempVec2_1.x = p1.x / PHYSICS_2D_PTM_RATIO;
          tempVec2_1.y = p1.y / PHYSICS_2D_PTM_RATIO;
          tempVec2_2.x = p2.x / PHYSICS_2D_PTM_RATIO;
          tempVec2_2.y = p2.y / PHYSICS_2D_PTM_RATIO;
          var callback = this._raycastQueryCallback;
          callback.init(type, mask);
          this._world.RayCast(callback, tempVec2_1, tempVec2_2);
          var fixtures = callback.getFixtures();
          if (fixtures.length > 0) {
            var points = callback.getPoints();
            var normals = callback.getNormals();
            var fractions = callback.getFractions();
            var results = [];
            for (var i = 0, l = fixtures.length; i < l; i++) {
              var fixture = fixtures[i];
              var shape = fixture.m_userData;
              var collider = shape.collider;
              if (type === ERaycast2DType.AllClosest) {
                var result = void 0;
                for (var j = 0; j < results.length; j++) {
                  if (results[j].collider === collider) {
                    result = results[j];
                  }
                }
                if (result) {
                  if (fractions[i] < result.fraction) {
                    result.fixtureIndex = shape.getFixtureIndex(fixture);
                    result.point.x = points[i].x * PHYSICS_2D_PTM_RATIO;
                    result.point.y = points[i].y * PHYSICS_2D_PTM_RATIO;
                    result.normal.x = normals[i].x;
                    result.normal.y = normals[i].y;
                    result.fraction = fractions[i];
                  }
                  continue;
                }
              }
              results.push({
                collider: collider,
                fixtureIndex: shape.getFixtureIndex(fixture),
                point: new Vec2(points[i].x * PHYSICS_2D_PTM_RATIO, points[i].y * PHYSICS_2D_PTM_RATIO),
                normal: new Vec2(normals[i].x, normals[i].y),
                fraction: fractions[i]
              });
            }
            return results;
          }
          return [];
        };
        _proto2.syncPhysicsToScene = function syncPhysicsToScene() {
          var bodies = this._bodies;
          for (var i = 0, l = bodies.length; i < l; i++) {
            var body = bodies[i];
            var bodyComp = body.rigidBody;
            if (bodyComp.type === ERigidBody2DType.Animated) {
              body.resetVelocity();
              continue;
            }
            var node = bodyComp.node;
            var b2body = body.impl;

            // position
            b2body._GetTransformJSB();
            // The _GetTransformJSB which we bind it manually is for optimizing the communication between JS and CPP.
            // It will fill the _tempFloatArray with the first three elements.
            // _tempFloatArray[0]: position's x
            // _tempFloatArray[1]: position's y
            // _tempFloatArray[2]: angle
            tempVec3.x = _tempFloatArray[0] * PHYSICS_2D_PTM_RATIO;
            tempVec3.y = _tempFloatArray[1] * PHYSICS_2D_PTM_RATIO;
            tempVec3.z = 0;

            // rotation
            var angle = toDegree(_tempFloatArray[2]);

            //@ts-ignore
            node.set2DTransform(tempVec3.x, tempVec3.y, angle);
          }
        };
        _proto2.syncSceneToPhysics = function syncSceneToPhysics() {
          var bodies = this._bodies;
          for (var i = 0; i < bodies.length; i++) {
            bodies[i].syncSceneToPhysics();
          }
        };
        _proto2.addBody = function addBody(body) {
          var bodies = this._bodies;
          if (bodies.includes(body)) {
            return;
          }
          var bodyDef = temoBodyDef;
          var comp = body.rigidBody;
          bodyDef.allowSleep = comp.allowSleep;
          bodyDef.gravityScale = comp.gravityScale;
          bodyDef.linearDamping = comp.linearDamping;
          bodyDef.angularDamping = comp.angularDamping;
          bodyDef.fixedRotation = comp.fixedRotation;
          bodyDef.bullet = comp.bullet;
          var node = comp.node;
          var pos = node.worldPosition;
          //@ts-ignore
          bodyDef.position = {
            x: pos.x / PHYSICS_2D_PTM_RATIO,
            y: pos.y / PHYSICS_2D_PTM_RATIO
          };
          tempVec3.z = Quat.getAxisAngle(this._rotationAxis, node.worldRotation);
          if (this._rotationAxis.z < 0.0) {
            tempVec3.z = Math.PI * 2 - tempVec3.z;
          }
          bodyDef.angle = tempVec3.z;
          bodyDef.awake = comp.awakeOnLoad;
          if (comp.type === ERigidBody2DType.Animated) {
            bodyDef.type = ERigidBody2DType.Kinematic;
            this._animatedBodies.push(body);
            var bodyPos = bodyDef.position;
            body._animatedPos.set(bodyPos.x, bodyPos.y);
            body._animatedAngle = bodyDef.angle;
          } else {
            bodyDef.type = comp.type;
          }

          // read private property
          var compPrivate = comp;
          var linearVelocity = compPrivate._linearVelocity;
          //@ts-ignore
          bodyDef.linearVelocity = {
            x: linearVelocity.x,
            y: linearVelocity.y
          };
          bodyDef.angularVelocity = compPrivate._angularVelocity;
          var b2Body = this._world.CreateBody(bodyDef);
          b2Body.m_userData = body;
          body._imp = b2Body;
          this._bodies.push(body);
        };
        _proto2.removeBody = function removeBody(body) {
          if (!this._bodies.includes(body)) {
            return;
          }
          if (body.impl) {
            body.impl.m_userData = null;
            this._world.DestroyBody(body.impl);
            body._imp = null;
          }
          js.array.remove(this._bodies, body);
          var comp = body.rigidBody;
          if (comp.type === ERigidBody2DType.Animated) {
            js.array.remove(this._animatedBodies, body);
          }
        };
        _proto2.registerContactFixture = function registerContactFixture(fixture) {
          this._contactListener.registerContactFixture(fixture);
        };
        _proto2.unregisterContactFixture = function unregisterContactFixture(fixture) {
          this._contactListener.unregisterContactFixture(fixture);
        };
        _proto2.testPoint = function testPoint(point) {
          var x = tempVec2_1.x = point.x / PHYSICS_2D_PTM_RATIO;
          var y = tempVec2_1.y = point.y / PHYSICS_2D_PTM_RATIO;
          var d = 0.2 / PHYSICS_2D_PTM_RATIO;
          tempB2AABB.lowerBound = {
            x: x - d,
            y: y - d
          };
          tempB2AABB.upperBound = {
            x: x + d,
            y: y + d
          };
          var callback = this._aabbQueryCallback;
          callback.init(tempVec2_1);
          this._world.QueryAABB(callback, tempB2AABB);
          var fixtures = callback.getFixtures();
          testResults.length = 0;
          for (var i = 0; i < fixtures.length; i++) {
            var collider = fixtures[i].m_userData.collider;
            if (!testResults.includes(collider)) {
              testResults.push(collider);
            }
          }
          return testResults;
        };
        _proto2.testAABB = function testAABB(rect) {
          tempB2AABB.lowerBound = {
            x: rect.xMin / PHYSICS_2D_PTM_RATIO,
            y: rect.yMin / PHYSICS_2D_PTM_RATIO
          };
          tempB2AABB.upperBound = {
            x: rect.xMax / PHYSICS_2D_PTM_RATIO,
            y: rect.yMax / PHYSICS_2D_PTM_RATIO
          };
          var callback = this._aabbQueryCallback;
          callback.init();
          this._world.QueryAABB(callback, tempB2AABB);
          var fixtures = callback.getFixtures();
          testResults.length = 0;
          for (var i = 0; i < fixtures.length; i++) {
            var collider = fixtures[i].m_userData.collider;
            if (!testResults.includes(collider)) {
              testResults.push(collider);
            }
          }
          return testResults;
        };
        _proto2.drawDebug = function drawDebug() {
          if (TEST) return;
          this._checkDebugDrawValid();
          if (!this._debugGraphics) {
            return;
          }
          this._debugGraphics.clear();
          this._world.DrawDebugData();
        };
        _proto2._onBeginContact = function _onBeginContact(b2contact) {
          var c = PhysicsContact.get(b2contact);
          c.emit(Contact2DType.BEGIN_CONTACT);
        };
        _proto2._onEndContact = function _onEndContact(b2contact) {
          var c = b2contact.m_userData;
          if (!c) {
            return;
          }
          c.emit(Contact2DType.END_CONTACT);
          PhysicsContact.put(b2contact);
        };
        _proto2._onPreSolve = function _onPreSolve(b2contact) {
          var c = b2contact.m_userData;
          if (!c) {
            return;
          }
          c.emit(Contact2DType.PRE_SOLVE);
        };
        _proto2._onPostSolve = function _onPostSolve(b2contact, impulse) {
          var c = b2contact.m_userData;
          if (!c) {
            return;
          }

          // impulse only survive during post sole callback
          c._setImpulse(impulse);
          c.emit(Contact2DType.POST_SOLVE);
          c._setImpulse(null);
        };
        _createClass(b2PhysicsWorld, [{
          key: "impl",
          get: function get() {
            return this._world;
          }
        }, {
          key: "groundBodyImpl",
          get: function get() {
            return this._physicsGroundBody;
          }
        }, {
          key: "debugDrawFlags",
          get: function get() {
            return this._debugDrawFlags;
          },
          set: function set(v) {
            if (EDITOR_NOT_IN_PREVIEW) return;
            if (!v) {
              if (this._debugGraphics) {
                this._debugGraphics.node.parent = null;
              }
            }
            this._debugDrawFlags = v;
          }
        }]);
        return b2PhysicsWorld;
      }());
    }
  };
});