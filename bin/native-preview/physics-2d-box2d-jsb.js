System.register(['./physics-2d-framework-CUizbQS7.js', './global-exports-h5aS7I8G.js', './index-DuJlV67f.js', './system-info-DPlhJ1GK.js', './prefab-CPcDRscV.js', './layers-YjzJ_euR.js', './find-DruSecV1.js', './node-event-bdeBGzxc.js', './deprecated-DBFjT-9T.js', './director-C7LA2CyA.js', './physics-enum-BsH--df_.js', './collision-matrix-D-m19Gkl.js', './touch-DooqNo90.js', './asset.jsb-BaKWAoNp.js', './decorators-slbsje9p.js', './asset-enum-TZuqglRl.js', './index.jsb-D91V585t.js', './device-DYzS-TSw.js', './pipeline-sub-state.jsb-BJuV4LAv.js', './builtin-res-mgr.jsb-DI_DxWAn.js', './index.jsb-D7uXUWox.js', './define-BElxFVlb.js', './scene-asset.jsb-DPwy4RPu.js'], (function () {
    'use strict';
    var ERaycast2DType, PHYSICS_2D_PTM_RATIO, PhysicsSystem2D, ERigidBody2DType, Contact2DType, Collider2D, RigidBody2D, ConvexPartition, selector, Vec2, Color$1, Vec3, toDegree, Quat, toRadian, TWO_PI, HALF_PI, Rect, remove, CCObject, errorID, logID, Node, Layers, find, NodeEventType, game, Game, director, PhysicsGroup;
    return {
        setters: [function (module) {
            ERaycast2DType = module.a;
            PHYSICS_2D_PTM_RATIO = module.b;
            PhysicsSystem2D = module.P;
            ERigidBody2DType = module.c;
            Contact2DType = module.C;
            Collider2D = module.d;
            RigidBody2D = module.R;
            ConvexPartition = module.e;
            selector = module.s;
        }, null, function (module) {
            Vec2 = module.V;
            Color$1 = module.C;
            Vec3 = module.g;
            toDegree = module.a6;
            Quat = module.a0;
            toRadian = module.B;
            TWO_PI = module.ah;
            HALF_PI = module.ag;
            Rect = module.D;
        }, function (module) {
            remove = module.ai;
            CCObject = module.I;
            errorID = module.j;
            logID = module.U;
        }, function (module) {
            Node = module.N;
        }, function (module) {
            Layers = module.L;
        }, function (module) {
            find = module.f;
        }, function (module) {
            NodeEventType = module.N;
        }, function (module) {
            game = module.g;
            Game = module.G;
        }, function (module) {
            director = module.d;
        }, function (module) {
            PhysicsGroup = module.P;
        }, null, null, null, null, null, null, null, null, null, null, null, null],
        execute: (function () {

            class PhysicsContactListener extends b2jsb.ContactListener {
              constructor(...args) {
                super(...args);
                this._contactFixtures = [];
                this._BeginContact = null;
                this._EndContact = null;
                this._PreSolve = null;
                this._PostSolve = null;
              }
              setBeginContact(cb) {
                this._BeginContact = cb;
              }
              setEndContact(cb) {
                this._EndContact = cb;
              }
              setPreSolve(cb) {
                this._PreSolve = cb;
              }
              setPostSolve(cb) {
                this._PostSolve = cb;
              }
              BeginContact(contact) {
                if (!this._BeginContact) return;
                const fixtureA = contact.GetFixtureA();
                const fixtureB = contact.GetFixtureB();
                const fixtures = this._contactFixtures;
                contact._shouldReport = false;
                if (fixtures.indexOf(fixtureA) !== -1 || fixtures.indexOf(fixtureB) !== -1) {
                  contact._shouldReport = true;
                  this._BeginContact(contact);
                }
              }
              EndContact(contact) {
                if (this._EndContact && contact._shouldReport) {
                  contact._shouldReport = false;
                  this._EndContact(contact);
                }
              }
              PreSolve(contact, oldManifold) {
                if (this._PreSolve && contact._shouldReport) {
                  this._PreSolve(contact, oldManifold);
                }
              }
              PostSolve(contact, impulse) {
                if (this._PostSolve && contact._shouldReport) {
                  this._PostSolve(contact, impulse);
                }
              }
              registerContactFixture(fixture) {
                this._contactFixtures.push(fixture);
              }
              unregisterContactFixture(fixture) {
                remove(this._contactFixtures, fixture);
              }
            }

            class PhysicsAABBQueryCallback extends b2jsb.QueryCallback {
              constructor(...args) {
                super(...args);
                this._point = new b2jsb.Vec2();
                this._isPoint = false;
                this._fixtures = [];
              }
              init(point) {
                this.initWithThis(this);
                if (point) {
                  this._isPoint = true;
                  this._point.x = point.x;
                  this._point.y = point.y;
                } else {
                  this._isPoint = false;
                }
                this._fixtures.length = 0;
              }
              ReportFixture(fixture) {
                if (this._isPoint) {
                  if (fixture.TestPoint(this._point)) {
                    this._fixtures.push(fixture);
                  }
                } else {
                  this._fixtures.push(fixture);
                }
                return true;
              }
              getFixture() {
                return this._fixtures[0];
              }
              getFixtures() {
                return this._fixtures;
              }
            }

            class PhysicsRayCastCallback extends b2jsb.RayCastCallback {
              constructor(...args) {
                super(...args);
                this._type = ERaycast2DType.Closest;
                this._fixtures = [];
                this._points = [];
                this._normals = [];
                this._fractions = [];
                this._mask = 0xffffffff;
              }
              init(type, mask) {
                super.initWithThis(this);
                this._type = type;
                this._mask = mask;
                this._fixtures.length = 0;
                this._points.length = 0;
                this._normals.length = 0;
                this._fractions.length = 0;
              }
              ReportFixture(fixture, point, normal, fraction) {
                if ((fixture.GetFilterData().categoryBits & this._mask) === 0) {
                  return 0;
                }
                if (this._type === ERaycast2DType.Closest) {
                  this._fixtures[0] = fixture;
                  this._points[0] = new Vec2(point.x, point.y);
                  this._normals[0] = new Vec2(normal.x, normal.y);
                  this._fractions[0] = fraction;
                  return fraction;
                }
                this._fixtures.push(fixture);
                this._points.push(new Vec2(point.x, point.y));
                this._normals.push(new Vec2(normal.x, normal.y));
                this._fractions.push(fraction);
                if (this._type === ERaycast2DType.Any) {
                  return 0;
                } else if (this._type >= ERaycast2DType.All) {
                  return 1;
                }
                return fraction;
              }
              getFixtures() {
                return this._fixtures;
              }
              getPoints() {
                return this._points;
              }
              getNormals() {
                return this._normals;
              }
              getFractions() {
                return this._fractions;
              }
            }

            const pools = [];
            const pointCache = [new Vec2(), new Vec2()];
            const b2worldmanifold = {
              normal: {
                x: 0,
                y: 0
              },
              points: [{
                x: 0,
                y: 0
              }, {
                x: 0,
                y: 0
              }],
              separations: [0, 0]
            };
            const worldmanifold = {
              points: [],
              separations: [],
              normal: new Vec2()
            };
            class ManifoldPoint {
              constructor() {
                this.localPoint = new Vec2();
                this.normalImpulse = 0;
                this.tangentImpulse = 0;
              }
            }
            const manifoldPointCache = [new ManifoldPoint(), new ManifoldPoint()];
            const manifold = {
              type: 0,
              localPoint: new Vec2(),
              localNormal: new Vec2(),
              points: []
            };
            const impulse = {
              normalImpulses: [],
              tangentImpulses: []
            };
            class PhysicsContact {
              constructor() {
                this.colliderA = null;
                this.colliderB = null;
                this.disabled = false;
                this.disabledOnce = false;
                this._impulse = null;
                this._inverted = false;
                this._b2contact = null;
              }
              static get(b2contact) {
                let c = pools.pop();
                if (!c) {
                  c = new PhysicsContact();
                }
                c.init(b2contact);
                return c;
              }
              static put(b2contact) {
                const c = b2contact.m_userData;
                if (!c) return;
                pools.push(c);
                c.reset();
              }
              _setImpulse(impulse) {
                this._impulse = impulse;
              }
              init(b2contact) {
                this.colliderA = b2contact.GetFixtureA().m_userData.collider;
                this.colliderB = b2contact.GetFixtureB().m_userData.collider;
                this.disabled = false;
                this.disabledOnce = false;
                this._impulse = null;
                this._inverted = false;
                this._b2contact = b2contact;
                b2contact.m_userData = this;
              }
              reset() {
                this.setTangentSpeed(0);
                this.resetFriction();
                this.resetRestitution();
                this.colliderA = null;
                this.colliderB = null;
                this.disabled = false;
                this._impulse = null;
                this._b2contact.m_userData = null;
                this._b2contact = null;
              }
              getWorldManifold() {
                const points = worldmanifold.points;
                const separations = worldmanifold.separations;
                const normal = worldmanifold.normal;
                this._b2contact.GetWorldManifold(b2worldmanifold);
                const b2points = b2worldmanifold.points;
                const b2separations = b2worldmanifold.separations;
                const count = this._b2contact.GetManifold().pointCount;
                points.length = separations.length = count;
                for (let i = 0; i < count; i++) {
                  const p = pointCache[i];
                  p.x = b2points[i].x * PHYSICS_2D_PTM_RATIO;
                  p.y = b2points[i].y * PHYSICS_2D_PTM_RATIO;
                  points[i] = p;
                  separations[i] = b2separations[i] * PHYSICS_2D_PTM_RATIO;
                }
                normal.x = b2worldmanifold.normal.x;
                normal.y = b2worldmanifold.normal.y;
                if (this._inverted) {
                  normal.x *= -1;
                  normal.y *= -1;
                }
                return worldmanifold;
              }
              getManifold() {
                const points = manifold.points;
                const localNormal = manifold.localNormal;
                const localPoint = manifold.localPoint;
                const b2manifold = this._b2contact.GetManifold();
                const b2points = b2manifold.points;
                const count = points.length = b2manifold.pointCount;
                for (let i = 0; i < count; i++) {
                  const p = manifoldPointCache[i];
                  const b2p = b2points[i];
                  p.localPoint.x = b2p.localPoint.x * PHYSICS_2D_PTM_RATIO;
                  p.localPoint.y = b2p.localPoint.y * PHYSICS_2D_PTM_RATIO;
                  p.normalImpulse = b2p.normalImpulse * PHYSICS_2D_PTM_RATIO;
                  p.tangentImpulse = b2p.tangentImpulse;
                  points[i] = p;
                }
                localPoint.x = b2manifold.localPoint.x * PHYSICS_2D_PTM_RATIO;
                localPoint.y = b2manifold.localPoint.y * PHYSICS_2D_PTM_RATIO;
                localNormal.x = b2manifold.localNormal.x;
                localNormal.y = b2manifold.localNormal.y;
                manifold.type = b2manifold.type;
                if (this._inverted) {
                  localNormal.x *= -1;
                  localNormal.y *= -1;
                }
                return manifold;
              }
              getImpulse() {
                const b2impulse = this._impulse;
                if (!b2impulse) return null;
                const normalImpulses = impulse.normalImpulses;
                const tangentImpulses = impulse.tangentImpulses;
                const count = b2impulse.count;
                for (let i = 0; i < count; i++) {
                  normalImpulses[i] = b2impulse.normalImpulses[i] * PHYSICS_2D_PTM_RATIO;
                  tangentImpulses[i] = b2impulse.tangentImpulses[i];
                }
                tangentImpulses.length = normalImpulses.length = count;
                return impulse;
              }
              emit(contactType) {
                var _colliderA$body, _colliderB$body;
                const colliderA = this.colliderA;
                const colliderB = this.colliderB;
                const hasListenerA = colliderA == null ? undefined : (_colliderA$body = colliderA.body) == null ? undefined : _colliderA$body.enabledContactListener;
                const hasListenerB = colliderB == null ? undefined : (_colliderB$body = colliderB.body) == null ? undefined : _colliderB$body.enabledContactListener;
                if (hasListenerA) {
                  colliderA.emit(contactType, colliderA, colliderB, this);
                }
                if (hasListenerB) {
                  colliderB.emit(contactType, colliderB, colliderA, this);
                }
                if (hasListenerA || hasListenerB) {
                  PhysicsSystem2D.instance.emit(contactType, colliderA, colliderB, this);
                }
                if (this.disabled || this.disabledOnce) {
                  this.setEnabled(false);
                  this.disabledOnce = false;
                }
              }
              setEnabled(value) {
                this._b2contact.SetEnabled(value);
              }
              isTouching() {
                return this._b2contact.IsTouching();
              }
              setTangentSpeed(value) {
                this._b2contact.SetTangentSpeed(value);
              }
              getTangentSpeed() {
                return this._b2contact.GetTangentSpeed();
              }
              setFriction(value) {
                this._b2contact.SetFriction(value);
              }
              getFriction() {
                return this._b2contact.GetFriction();
              }
              resetFriction() {
                return this._b2contact.ResetFriction();
              }
              setRestitution(value) {
                this._b2contact.SetRestitution(value);
              }
              getRestitution() {
                return this._b2contact.GetRestitution();
              }
              resetRestitution() {
                return this._b2contact.ResetRestitution();
              }
            }

            const _tmp_vec2 = new b2jsb.Vec2();
            const _tmp_color = new Color$1();
            const GREEN_COLOR = Color$1.GREEN;
            const RED_COLOR = Color$1.RED;
            b2jsb.Transform.MulXV = function (T, v, out) {
              const T_q_c = T.q.c;
              const T_q_s = T.q.s;
              const v_x = v.x;
              const v_y = v.y;
              out.x = T_q_c * v_x - T_q_s * v_y + T.p.x;
              out.y = T_q_s * v_x + T_q_c * v_y + T.p.y;
              return out;
            };
            class PhysicsDebugDraw extends b2jsb.Draw {
              constructor(drawer) {
                super();
                this._drawer = null;
                this._xf = new b2jsb.Transform();
                this._dxf = new b2jsb.Transform();
                this._drawer = drawer;
              }
              _DrawPolygon(vertices, vertexCount) {
                const drawer = this._drawer;
                for (let i = 0; i < vertexCount; i++) {
                  b2jsb.Transform.MulXV(this._xf, vertices[i], _tmp_vec2);
                  const x = _tmp_vec2.x * PHYSICS_2D_PTM_RATIO;
                  const y = _tmp_vec2.y * PHYSICS_2D_PTM_RATIO;
                  if (i === 0) drawer.moveTo(x, y);else {
                    drawer.lineTo(x, y);
                  }
                }
                drawer.close();
              }
              DrawPolygon(vertices, vertexCount, color) {
                this._applyStrokeColor(color);
                this._DrawPolygon(vertices, vertexCount);
                this._drawer.stroke();
              }
              DrawSolidPolygon(vertices, vertexCount, color) {
                this._applyFillColor(color);
                this._DrawPolygon(vertices, vertexCount);
                this._drawer.fill();
                this._drawer.stroke();
              }
              _DrawCircle(center, radius) {
                b2jsb.Transform.MulXV(this._xf, center, _tmp_vec2);
                this._drawer.circle(_tmp_vec2.x * PHYSICS_2D_PTM_RATIO, _tmp_vec2.y * PHYSICS_2D_PTM_RATIO, radius * PHYSICS_2D_PTM_RATIO);
              }
              DrawCircle(center, radius, color) {
                this._applyStrokeColor(color);
                this._DrawCircle(center, radius);
                this._drawer.stroke();
              }
              DrawSolidCircle(center, radius, axis, color) {
                this._applyFillColor(color);
                this._DrawCircle(center, radius);
                this._drawer.fill();
              }
              DrawSegment(p1, p2, color) {
                const drawer = this._drawer;
                if (p1.x === p2.x && p1.y === p2.y) {
                  this._applyFillColor(color);
                  this._DrawCircle(p1, 2 / PHYSICS_2D_PTM_RATIO);
                  drawer.fill();
                  return;
                }
                this._applyStrokeColor(color);
                b2jsb.Transform.MulXV(this._xf, p1, _tmp_vec2);
                drawer.moveTo(_tmp_vec2.x * PHYSICS_2D_PTM_RATIO, _tmp_vec2.y * PHYSICS_2D_PTM_RATIO);
                b2jsb.Transform.MulXV(this._xf, p2, _tmp_vec2);
                drawer.lineTo(_tmp_vec2.x * PHYSICS_2D_PTM_RATIO, _tmp_vec2.y * PHYSICS_2D_PTM_RATIO);
                drawer.stroke();
              }
              DrawTransform(xf) {
                const drawer = this._drawer;
                drawer.strokeColor = RED_COLOR;
                _tmp_vec2.x = _tmp_vec2.y = 0;
                b2jsb.Transform.MulXV(xf, _tmp_vec2, _tmp_vec2);
                drawer.moveTo(_tmp_vec2.x * PHYSICS_2D_PTM_RATIO, _tmp_vec2.y * PHYSICS_2D_PTM_RATIO);
                _tmp_vec2.x = 1;
                _tmp_vec2.y = 0;
                b2jsb.Transform.MulXV(xf, _tmp_vec2, _tmp_vec2);
                drawer.lineTo(_tmp_vec2.x * PHYSICS_2D_PTM_RATIO, _tmp_vec2.y * PHYSICS_2D_PTM_RATIO);
                drawer.stroke();
                drawer.strokeColor = GREEN_COLOR;
                _tmp_vec2.x = _tmp_vec2.y = 0;
                b2jsb.Transform.MulXV(xf, _tmp_vec2, _tmp_vec2);
                drawer.moveTo(_tmp_vec2.x * PHYSICS_2D_PTM_RATIO, _tmp_vec2.y * PHYSICS_2D_PTM_RATIO);
                _tmp_vec2.x = 0;
                _tmp_vec2.y = 1;
                b2jsb.Transform.MulXV(xf, _tmp_vec2, _tmp_vec2);
                drawer.lineTo(_tmp_vec2.x * PHYSICS_2D_PTM_RATIO, _tmp_vec2.y * PHYSICS_2D_PTM_RATIO);
                drawer.stroke();
              }
              DrawPoint(center, radius, color) {}
              DrawParticles() {}
              _applyStrokeColor(color) {
                this._drawer.strokeColor = _tmp_color.set(color.r * 255, color.g * 255, color.b * 255, 150);
              }
              _applyFillColor(color) {
                this._drawer.fillColor = _tmp_color.set(color.r * 255, color.g * 255, color.b * 255, 150);
              }
              PushTransform(xf) {
                this._xf = xf;
              }
              PopTransform() {
                this._xf = this._dxf;
              }
            }

            let _tempFloatArray;
            {
              _tempFloatArray = new Float32Array(jsb.createExternalArrayBuffer(5 * 4));
              b2jsb._tempFloatArray = _tempFloatArray;
              b2jsb._setTempFloatArray(_tempFloatArray.buffer);
            }
            const tempVec3$1 = new Vec3();
            const tempVec2_1$1 = new Vec2();
            const tempVec2_2 = new Vec2();
            const temoBodyDef = new b2jsb.BodyDef();
            const tempB2AABB = new b2jsb.AABB();
            const testResults = [];
            class Color {
              constructor(rIn, gIn, bIn, aIn) {
                this.r = rIn !== null && rIn !== undefined ? rIn : 0;
                this.g = gIn !== null && gIn !== undefined ? gIn : 0;
                this.b = bIn !== null && bIn !== undefined ? bIn : 0;
                this.a = aIn !== null && aIn !== undefined ? aIn : 1.0;
              }
              Set(rIn, gIn, bIn, aIn) {
                this.r = rIn !== null && rIn !== undefined ? rIn : 0;
                this.g = gIn !== null && gIn !== undefined ? gIn : 0;
                this.b = bIn !== null && bIn !== undefined ? bIn : 0;
                this.a = aIn !== null && aIn !== undefined ? aIn : 1.0;
              }
            }
            b2jsb.Color = Color;
            class b2PhysicsWorld {
              get impl() {
                return this._world;
              }
              get groundBodyImpl() {
                return this._physicsGroundBody;
              }
              constructor() {
                this._world = undefined;
                this._bodies = [];
                this._animatedBodies = [];
                this._rotationAxis = new Vec3();
                this._physicsGroundBody = undefined;
                this._contactListener = undefined;
                this._aabbQueryCallback = undefined;
                this._raycastQueryCallback = undefined;
                this._debugGraphics = null;
                this._b2DebugDrawer = null;
                this._debugDrawFlags = 0;
                this._world = new b2jsb.World(new b2jsb.Vec2(0, -10));
                const tempBodyDef = new b2jsb.BodyDef();
                this._physicsGroundBody = this._world.CreateBody(tempBodyDef);
                const listener = new PhysicsContactListener();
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
              get debugDrawFlags() {
                return this._debugDrawFlags;
              }
              set debugDrawFlags(v) {
                if (!v) {
                  if (this._debugGraphics) {
                    this._debugGraphics.node.parent = null;
                  }
                }
                this._debugDrawFlags = v;
              }
              _checkDebugDrawValid() {
                if (!this._debugGraphics || !this._debugGraphics.isValid) {
                  let canvas = find('Canvas');
                  if (!canvas) {
                    const scene = director.getScene();
                    if (!scene) {
                      return;
                    }
                    canvas = new Node('Canvas');
                    canvas.addComponent('cc.Canvas');
                    canvas.parent = scene;
                  }
                  let node = new Node('PHYSICS_2D_DEBUG_DRAW');
                  node.hideFlags |= CCObject.Flags.DontSave;
                  node.parent = canvas;
                  node.worldPosition = Vec3.ZERO;
                  node.layer = Layers.Enum.UI_2D;
                  try {
                    this._debugGraphics = node.addComponent('cc.Graphics');
                    this._debugGraphics.lineWidth = 3;
                    const debugDraw = new PhysicsDebugDraw(this._debugGraphics);
                    debugDraw.initWithThis(debugDraw);
                    this._b2DebugDrawer = debugDraw;
                    this._world.SetDebugDraw(debugDraw);
                    const parent = this._debugGraphics.node.parent;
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
              }
              setGravity(v) {
                this._world.SetGravity(v);
              }
              setAllowSleep(v) {
                this._world.SetAllowSleeping(true);
              }
              step(deltaTime, velocityIterations = 10, positionIterations = 10) {
                const animatedBodies = this._animatedBodies;
                for (let i = 0, l = animatedBodies.length; i < l; i++) {
                  animatedBodies[i].animate(deltaTime);
                }
                this._world.Step(deltaTime, velocityIterations, positionIterations);
              }
              raycast(p1, p2, type, mask) {
                if (p1.equals(p2)) {
                  return [];
                }
                type = type || ERaycast2DType.Closest;
                tempVec2_1$1.x = p1.x / PHYSICS_2D_PTM_RATIO;
                tempVec2_1$1.y = p1.y / PHYSICS_2D_PTM_RATIO;
                tempVec2_2.x = p2.x / PHYSICS_2D_PTM_RATIO;
                tempVec2_2.y = p2.y / PHYSICS_2D_PTM_RATIO;
                const callback = this._raycastQueryCallback;
                callback.init(type, mask);
                this._world.RayCast(callback, tempVec2_1$1, tempVec2_2);
                const fixtures = callback.getFixtures();
                if (fixtures.length > 0) {
                  const points = callback.getPoints();
                  const normals = callback.getNormals();
                  const fractions = callback.getFractions();
                  const results = [];
                  for (let i = 0, l = fixtures.length; i < l; i++) {
                    const fixture = fixtures[i];
                    const shape = fixture.m_userData;
                    const collider = shape.collider;
                    if (type === ERaycast2DType.AllClosest) {
                      let result;
                      for (let j = 0; j < results.length; j++) {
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
                      collider,
                      fixtureIndex: shape.getFixtureIndex(fixture),
                      point: new Vec2(points[i].x * PHYSICS_2D_PTM_RATIO, points[i].y * PHYSICS_2D_PTM_RATIO),
                      normal: new Vec2(normals[i].x, normals[i].y),
                      fraction: fractions[i]
                    });
                  }
                  return results;
                }
                return [];
              }
              syncPhysicsToScene() {
                const bodies = this._bodies;
                for (let i = 0, l = bodies.length; i < l; i++) {
                  const body = bodies[i];
                  const bodyComp = body.rigidBody;
                  if (bodyComp.type === ERigidBody2DType.Animated) {
                    body.resetVelocity();
                    continue;
                  }
                  const node = bodyComp.node;
                  const b2body = body.impl;
                  b2body._GetTransformJSB();
                  tempVec3$1.x = _tempFloatArray[0] * PHYSICS_2D_PTM_RATIO;
                  tempVec3$1.y = _tempFloatArray[1] * PHYSICS_2D_PTM_RATIO;
                  tempVec3$1.z = 0;
                  const angle = toDegree(_tempFloatArray[2]);
                  node.set2DTransform(tempVec3$1.x, tempVec3$1.y, angle);
                }
              }
              syncSceneToPhysics() {
                const bodies = this._bodies;
                for (let i = 0; i < bodies.length; i++) {
                  bodies[i].syncSceneToPhysics();
                }
              }
              addBody(body) {
                const bodies = this._bodies;
                if (bodies.includes(body)) {
                  return;
                }
                const bodyDef = temoBodyDef;
                const comp = body.rigidBody;
                bodyDef.allowSleep = comp.allowSleep;
                bodyDef.gravityScale = comp.gravityScale;
                bodyDef.linearDamping = comp.linearDamping;
                bodyDef.angularDamping = comp.angularDamping;
                bodyDef.fixedRotation = comp.fixedRotation;
                bodyDef.bullet = comp.bullet;
                const node = comp.node;
                const pos = node.worldPosition;
                bodyDef.position = {
                  x: pos.x / PHYSICS_2D_PTM_RATIO,
                  y: pos.y / PHYSICS_2D_PTM_RATIO
                };
                tempVec3$1.z = Quat.getAxisAngle(this._rotationAxis, node.worldRotation);
                if (this._rotationAxis.z < 0.0) {
                  tempVec3$1.z = Math.PI * 2 - tempVec3$1.z;
                }
                bodyDef.angle = tempVec3$1.z;
                bodyDef.awake = comp.awakeOnLoad;
                if (comp.type === ERigidBody2DType.Animated) {
                  bodyDef.type = ERigidBody2DType.Kinematic;
                  this._animatedBodies.push(body);
                  const bodyPos = bodyDef.position;
                  body._animatedPos.set(bodyPos.x, bodyPos.y);
                  body._animatedAngle = bodyDef.angle;
                } else {
                  bodyDef.type = comp.type;
                }
                const compPrivate = comp;
                const linearVelocity = compPrivate._linearVelocity;
                bodyDef.linearVelocity = {
                  x: linearVelocity.x,
                  y: linearVelocity.y
                };
                bodyDef.angularVelocity = compPrivate._angularVelocity;
                const b2Body = this._world.CreateBody(bodyDef);
                b2Body.m_userData = body;
                body._imp = b2Body;
                this._bodies.push(body);
              }
              removeBody(body) {
                if (!this._bodies.includes(body)) {
                  return;
                }
                if (body.impl) {
                  body.impl.m_userData = null;
                  this._world.DestroyBody(body.impl);
                  body._imp = null;
                }
                remove(this._bodies, body);
                const comp = body.rigidBody;
                if (comp.type === ERigidBody2DType.Animated) {
                  remove(this._animatedBodies, body);
                }
              }
              registerContactFixture(fixture) {
                this._contactListener.registerContactFixture(fixture);
              }
              unregisterContactFixture(fixture) {
                this._contactListener.unregisterContactFixture(fixture);
              }
              testPoint(point) {
                const x = tempVec2_1$1.x = point.x / PHYSICS_2D_PTM_RATIO;
                const y = tempVec2_1$1.y = point.y / PHYSICS_2D_PTM_RATIO;
                const d = 0.2 / PHYSICS_2D_PTM_RATIO;
                tempB2AABB.lowerBound = {
                  x: x - d,
                  y: y - d
                };
                tempB2AABB.upperBound = {
                  x: x + d,
                  y: y + d
                };
                const callback = this._aabbQueryCallback;
                callback.init(tempVec2_1$1);
                this._world.QueryAABB(callback, tempB2AABB);
                const fixtures = callback.getFixtures();
                testResults.length = 0;
                for (let i = 0; i < fixtures.length; i++) {
                  const collider = fixtures[i].m_userData.collider;
                  if (!testResults.includes(collider)) {
                    testResults.push(collider);
                  }
                }
                return testResults;
              }
              testAABB(rect) {
                tempB2AABB.lowerBound = {
                  x: rect.xMin / PHYSICS_2D_PTM_RATIO,
                  y: rect.yMin / PHYSICS_2D_PTM_RATIO
                };
                tempB2AABB.upperBound = {
                  x: rect.xMax / PHYSICS_2D_PTM_RATIO,
                  y: rect.yMax / PHYSICS_2D_PTM_RATIO
                };
                const callback = this._aabbQueryCallback;
                callback.init();
                this._world.QueryAABB(callback, tempB2AABB);
                const fixtures = callback.getFixtures();
                testResults.length = 0;
                for (let i = 0; i < fixtures.length; i++) {
                  const collider = fixtures[i].m_userData.collider;
                  if (!testResults.includes(collider)) {
                    testResults.push(collider);
                  }
                }
                return testResults;
              }
              drawDebug() {
                this._checkDebugDrawValid();
                if (!this._debugGraphics) {
                  return;
                }
                this._debugGraphics.clear();
                this._world.DrawDebugData();
              }
              _onBeginContact(b2contact) {
                const c = PhysicsContact.get(b2contact);
                c.emit(Contact2DType.BEGIN_CONTACT);
              }
              _onEndContact(b2contact) {
                const c = b2contact.m_userData;
                if (!c) {
                  return;
                }
                c.emit(Contact2DType.END_CONTACT);
                PhysicsContact.put(b2contact);
              }
              _onPreSolve(b2contact) {
                const c = b2contact.m_userData;
                if (!c) {
                  return;
                }
                c.emit(Contact2DType.PRE_SOLVE);
              }
              _onPostSolve(b2contact, impulse) {
                const c = b2contact.m_userData;
                if (!c) {
                  return;
                }
                c._setImpulse(impulse);
                c.emit(Contact2DType.POST_SOLVE);
                c._setImpulse(null);
              }
            }

            const tempVec3 = new Vec3();
            const tempVec2_1 = {
              x: 0,
              y: 0
            };
            class b2RigidBody2D {
              constructor() {
                this._animatedPos = new Vec2();
                this._animatedAngle = 0;
                this._body = null;
                this._rigidBody = undefined;
                this._inited = false;
              }
              get impl() {
                return this._body;
              }
              set _imp(v) {
                this._body = v;
              }
              get rigidBody() {
                return this._rigidBody;
              }
              get isAwake() {
                return this._body.IsAwake();
              }
              get isSleeping() {
                return !this._body.IsAwake();
              }
              initialize(com) {
                this._rigidBody = com;
                PhysicsSystem2D.instance._callAfterStep(this, this._init);
              }
              onDestroy() {
                PhysicsSystem2D.instance._callAfterStep(this, this._destroy);
              }
              onEnable() {
                this.setActive(true);
              }
              onDisable() {
                this.setActive(false);
              }
              nodeTransformChanged(type) {
                if (PhysicsSystem2D.instance.stepping) {
                  return;
                }
                if (type & Node.TransformBit.SCALE) {
                  const colliders = this.rigidBody.getComponents(Collider2D);
                  for (let i = 0; i < colliders.length; i++) {
                    colliders[i].apply();
                  }
                }
                const bodyType = this._rigidBody.type;
                const b2body = this._body;
                if (!b2body) return;
                let rotation = 0;
                let isPosDirty = false;
                let isRotDirty = false;
                if (type & Node.TransformBit.POSITION) {
                  isPosDirty = true;
                  const pos = this._rigidBody.node.worldPosition;
                  tempVec2_1.x = pos.x / PHYSICS_2D_PTM_RATIO;
                  tempVec2_1.y = pos.y / PHYSICS_2D_PTM_RATIO;
                }
                if (type & Node.TransformBit.ROTATION) {
                  isRotDirty = true;
                  const rot = this._rigidBody.node.worldRotation;
                  const euler = tempVec3;
                  Quat.toEulerInYXZOrder(euler, rot);
                  rotation = toRadian(euler.z);
                }
                if (isPosDirty || isRotDirty) {
                  if (bodyType === ERigidBody2DType.Animated) {
                    if (isPosDirty) {
                      this._animatedPos.set(tempVec2_1.x, tempVec2_1.y);
                    }
                    if (isRotDirty) {
                      this._animatedAngle = rotation;
                    }
                  } else {
                    const tempFloatArray = b2jsb._tempFloatArray;
                    if (isPosDirty && isRotDirty) {
                      tempFloatArray[0] = tempVec2_1.x;
                      tempFloatArray[1] = tempVec2_1.y;
                      tempFloatArray[2] = rotation;
                      b2body._SetTransformJSB();
                    } else if (isPosDirty) {
                      tempFloatArray[0] = tempVec2_1.x;
                      tempFloatArray[1] = tempVec2_1.y;
                      b2body._SetPositionJSB();
                    } else {
                      tempFloatArray[0] = rotation;
                      b2body._SetAngleJSB();
                    }
                  }
                }
              }
              _init() {
                if (this._inited) {
                  return;
                }
                PhysicsSystem2D.instance.physicsWorld.addBody(this);
                this.setActive(false);
                this._inited = true;
              }
              _destroy() {
                if (!this._inited) return;
                PhysicsSystem2D.instance.physicsWorld.removeBody(this);
                this._inited = false;
              }
              animate(dt) {
                const b2body = this._body;
                if (!b2body) return;
                const b2Pos = b2body.GetPosition();
                b2body.SetAwake(true);
                const timeStep = 1 / dt;
                tempVec2_1.x = (this._animatedPos.x - b2Pos.x) * timeStep;
                tempVec2_1.y = (this._animatedPos.y - b2Pos.y) * timeStep;
                b2body.SetLinearVelocity(tempVec2_1);
                let b2Rotation = b2body.GetAngle() % TWO_PI;
                if (b2Rotation > Math.PI) {
                  b2Rotation -= TWO_PI;
                }
                let angularVelocity = (this._animatedAngle - b2Rotation) * timeStep;
                if (this._animatedAngle < -HALF_PI && b2Rotation > HALF_PI) {
                  angularVelocity = (this._animatedAngle + TWO_PI - b2Rotation) * timeStep;
                }
                if (this._animatedAngle > HALF_PI && b2Rotation < -HALF_PI) {
                  angularVelocity = (this._animatedAngle - TWO_PI - b2Rotation) * timeStep;
                }
                b2body.SetAngularVelocity(angularVelocity);
              }
              syncSceneToPhysics() {
                const dirty = this._rigidBody.node.hasChangedFlags;
                if (dirty) {
                  this.nodeTransformChanged(dirty);
                }
              }
              syncPositionToPhysics(enableAnimated = false) {
                const b2body = this._body;
                if (!b2body) return;
                const pos = this._rigidBody.node.worldPosition;
                const bodyType = this._rigidBody.type;
                const temp = tempVec2_1;
                temp.x = pos.x / PHYSICS_2D_PTM_RATIO;
                temp.y = pos.y / PHYSICS_2D_PTM_RATIO;
                if (bodyType === ERigidBody2DType.Animated && enableAnimated) {
                  this._animatedPos.set(temp.x, temp.y);
                } else {
                  b2body.SetTransform(temp, b2body.GetAngle());
                }
              }
              syncRotationToPhysics(enableAnimated = false) {
                const b2body = this._body;
                if (!b2body) return;
                const rot = this._rigidBody.node.worldRotation;
                const euler = tempVec3;
                Quat.toEulerInYXZOrder(euler, rot);
                const rotation = toRadian(euler.z);
                const bodyType = this._rigidBody.type;
                if (bodyType === ERigidBody2DType.Animated && enableAnimated) {
                  this._animatedAngle = rotation;
                } else {
                  b2body.SetTransform(b2body.GetPosition(), rotation);
                }
              }
              resetVelocity() {
                const b2body = this._body;
                if (!b2body) return;
                tempVec2_1.x = 0;
                tempVec2_1.y = 0;
                b2body.SetLinearVelocity(tempVec2_1);
                b2body.SetAngularVelocity(0);
              }
              setType(v) {
                this._body.SetType(v);
              }
              setLinearDamping(v) {
                this._body.SetLinearDamping(v);
              }
              setAngularDamping(v) {
                this._body.SetAngularDamping(v);
              }
              setGravityScale(v) {
                this._body.SetGravityScale(v);
              }
              setFixedRotation(v) {
                this._body.SetFixedRotation(v);
              }
              setAllowSleep(v) {
                this._body.SetSleepingAllowed(v);
              }
              isActive() {
                return this._body.IsEnabled();
              }
              setActive(v) {
                this._body.SetEnabled(v);
              }
              wakeUp() {
                this._body.SetAwake(true);
              }
              sleep() {
                this._body.SetAwake(false);
              }
              getMass() {
                return this._body.GetMass();
              }
              setLinearVelocity(v) {
                this._body.SetLinearVelocity(v);
              }
              getLinearVelocity(out) {
                const velocity = this._body.GetLinearVelocity();
                out.x = velocity.x;
                out.y = velocity.y;
                return out;
              }
              getLinearVelocityFromWorldPoint(worldPoint, out) {
                tempVec2_1.x = worldPoint.x / PHYSICS_2D_PTM_RATIO;
                tempVec2_1.y = worldPoint.y / PHYSICS_2D_PTM_RATIO;
                const p = this._body.GetLinearVelocityFromWorldPoint(tempVec2_1);
                out.x = p.x;
                out.y = p.y;
                out.x *= PHYSICS_2D_PTM_RATIO;
                out.y *= PHYSICS_2D_PTM_RATIO;
                return out;
              }
              setAngularVelocity(v) {
                this._body.SetAngularVelocity(v);
              }
              getAngularVelocity() {
                return this._body.GetAngularVelocity();
              }
              getLocalVector(worldVector, out) {
                out = out || new Vec2();
                tempVec2_1.x = worldVector.x / PHYSICS_2D_PTM_RATIO;
                tempVec2_1.y = worldVector.y / PHYSICS_2D_PTM_RATIO;
                const p = this._body.GetLocalVector(tempVec2_1);
                out.x = p.x;
                out.y = p.y;
                out.x *= PHYSICS_2D_PTM_RATIO;
                out.y *= PHYSICS_2D_PTM_RATIO;
                return out;
              }
              getWorldVector(localVector, out) {
                tempVec2_1.x = localVector.x / PHYSICS_2D_PTM_RATIO;
                tempVec2_1.y = localVector.y / PHYSICS_2D_PTM_RATIO;
                const p = this._body.GetWorldVector(tempVec2_1);
                out.x = p.x;
                out.y = p.y;
                out.x *= PHYSICS_2D_PTM_RATIO;
                out.y *= PHYSICS_2D_PTM_RATIO;
                return out;
              }
              getLocalPoint(worldPoint, out) {
                out = out || new Vec2();
                tempVec2_1.x = worldPoint.x / PHYSICS_2D_PTM_RATIO;
                tempVec2_1.y = worldPoint.y / PHYSICS_2D_PTM_RATIO;
                const p = this._body.GetLocalPoint(tempVec2_1);
                out.x = p.x;
                out.y = p.y;
                out.x *= PHYSICS_2D_PTM_RATIO;
                out.y *= PHYSICS_2D_PTM_RATIO;
                return out;
              }
              getWorldPoint(localPoint, out) {
                out = out || new Vec2();
                tempVec2_1.x = localPoint.x / PHYSICS_2D_PTM_RATIO;
                tempVec2_1.y = localPoint.y / PHYSICS_2D_PTM_RATIO;
                const p = this._body.GetWorldPoint(tempVec2_1);
                out.x = p.x;
                out.y = p.y;
                out.x *= PHYSICS_2D_PTM_RATIO;
                out.y *= PHYSICS_2D_PTM_RATIO;
                return out;
              }
              getLocalCenter(out) {
                out = out || new Vec2();
                const pos = this._body.GetLocalCenter();
                out.x = pos.x * PHYSICS_2D_PTM_RATIO;
                out.y = pos.y * PHYSICS_2D_PTM_RATIO;
                return out;
              }
              getWorldCenter(out) {
                out = out || new Vec2();
                const pos = this._body.GetWorldCenter();
                out.x = pos.x * PHYSICS_2D_PTM_RATIO;
                out.y = pos.y * PHYSICS_2D_PTM_RATIO;
                return out;
              }
              getInertia() {
                return this._body.GetInertia();
              }
              applyForce(force, point, wake) {
                if (this._body) {
                  tempVec2_1.x = point.x / PHYSICS_2D_PTM_RATIO;
                  tempVec2_1.y = point.y / PHYSICS_2D_PTM_RATIO;
                  this._body.ApplyForce(force, tempVec2_1, wake);
                }
              }
              applyForceToCenter(force, wake) {
                if (this._body) {
                  this._body.ApplyForceToCenter(force, wake);
                }
              }
              applyTorque(torque, wake) {
                if (this._body) {
                  this._body.ApplyTorque(torque, wake);
                }
              }
              applyLinearImpulse(impulse, point, wake) {
                if (this._body) {
                  tempVec2_1.x = point.x / PHYSICS_2D_PTM_RATIO;
                  tempVec2_1.y = point.y / PHYSICS_2D_PTM_RATIO;
                  this._body.ApplyLinearImpulse(impulse, tempVec2_1, wake);
                }
              }
              applyLinearImpulseToCenter(impulse, wake) {
                if (this._body) {
                  this._body.ApplyLinearImpulse(impulse, this._body.GetPosition(), wake);
                }
              }
              applyAngularImpulse(impulse, wake) {
                if (this._body) {
                  this._body.ApplyAngularImpulse(impulse, wake);
                }
              }
            }

            const tempFilter = new b2jsb.Filter();
            const lowerBound = {
              x: 0,
              y: 0
            };
            const upperBound = {
              x: 0,
              y: 0
            };
            function getFilter(shape) {
              const comp = shape.collider;
              if (comp.body) {
                tempFilter.categoryBits = comp.group === PhysicsGroup.DEFAULT ? comp.body.group : comp.group;
              } else {
                tempFilter.categoryBits = comp.group;
              }
              tempFilter.maskBits = PhysicsSystem2D.instance.collisionMatrix[tempFilter.categoryBits];
              return tempFilter;
            }
            class b2Shape2D {
              constructor() {
                this._shapes = [];
                this._fixtures = [];
                this._collider = null;
                this._body = null;
                this._inited = false;
                this._rect = new Rect();
              }
              get impl() {
                return this._shapes;
              }
              get collider() {
                return this._collider;
              }
              initialize(comp) {
                this._collider = comp;
              }
              onLoad() {}
              onEnable() {
                PhysicsSystem2D.instance._callAfterStep(this, this._init);
              }
              onDisable() {
                PhysicsSystem2D.instance._callAfterStep(this, this._destroy);
              }
              start() {}
              onGroupChanged() {
                const filter = getFilter(this);
                this._fixtures.forEach(f => {
                  f.SetFilterData(filter);
                });
              }
              apply() {
                this._destroy();
                if (this.collider.enabledInHierarchy) {
                  this._init();
                }
              }
              get worldAABB() {
                const MAX = 10e6;
                let minX = MAX;
                let minY = MAX;
                let maxX = -1e7;
                let maxY = -1e7;
                const fixtures = this._fixtures;
                for (let i = 0; i < fixtures.length; i++) {
                  const fixture = fixtures[i];
                  const count = fixture.GetShape().GetChildCount();
                  for (let j = 0; j < count; j++) {
                    const lower = fixture.GetAABB(j).lowerBound;
                    lowerBound.x = lower.x;
                    lowerBound.y = lower.y;
                    const upper = fixture.GetAABB(j).upperBound;
                    upperBound.x = upper.x;
                    upperBound.y = upper.y;
                    if (fixture.GetShape().m_type === 2) {
                      const skinWidth = fixture.GetShape().m_radius;
                      lowerBound.x += skinWidth;
                      lowerBound.y += skinWidth;
                      upperBound.x -= skinWidth;
                      upperBound.y -= skinWidth;
                    }
                    if (lowerBound.x < minX) minX = lowerBound.x;
                    if (lowerBound.y < minY) minY = lowerBound.y;
                    if (upperBound.x > maxX) maxX = upperBound.x;
                    if (upperBound.y > maxY) maxY = upperBound.y;
                  }
                }
                minX *= PHYSICS_2D_PTM_RATIO;
                minY *= PHYSICS_2D_PTM_RATIO;
                maxX *= PHYSICS_2D_PTM_RATIO;
                maxY *= PHYSICS_2D_PTM_RATIO;
                const r = this._rect;
                r.x = minX;
                r.y = minY;
                r.width = maxX - minX;
                r.height = maxY - minY;
                return r;
              }
              getFixtureIndex(fixture) {
                return this._fixtures.indexOf(fixture);
              }
              _createShapes(scaleX, scaleY, relativePositionX, relativePositionY) {
                return [];
              }
              _init() {
                if (this._inited) return;
                const comp = this.collider;
                const scale = comp.node.worldScale;
                let relativePosition = Vec3.ZERO;
                const body = comp.getComponent(RigidBody2D);
                if (body && body.impl && body.impl.impl) {
                  this._body = body.impl.impl;
                } else {
                  this._body = PhysicsSystem2D.instance.physicsWorld.groundBodyImpl;
                  relativePosition = comp.node.worldPosition;
                }
                const shapes = scale.x === 0 && scale.y === 0 ? [] : this._createShapes(scale.x, scale.y, relativePosition.x, relativePosition.y);
                const filter = getFilter(this);
                for (let i = 0; i < shapes.length; i++) {
                  const shape = shapes[i];
                  const fixDef = new b2jsb.FixtureDef();
                  fixDef.density = comp.density;
                  fixDef.isSensor = comp.sensor;
                  fixDef.friction = comp.friction;
                  fixDef.restitution = comp.restitution;
                  fixDef.shape = shape;
                  fixDef.filter = filter;
                  const fixture = this._body.CreateFixture(fixDef);
                  fixture.m_userData = this;
                  if (body != null && body.enabledContactListener) {
                    PhysicsSystem2D.instance.physicsWorld.registerContactFixture(fixture);
                  }
                  this._shapes.push(shape);
                  this._fixtures.push(fixture);
                }
                this._inited = true;
              }
              _destroy() {
                if (!this._inited) return;
                const fixtures = this._fixtures;
                const body = this._body;
                for (let i = fixtures.length - 1; i >= 0; i--) {
                  const fixture = fixtures[i];
                  fixture.m_userData = null;
                  PhysicsSystem2D.instance.physicsWorld.unregisterContactFixture(fixture);
                  if (body) {
                    body.DestroyFixture(fixture);
                  }
                }
                this._body = null;
                this._fixtures.length = 0;
                this._shapes.length = 0;
                this._inited = false;
              }
            }

            const tempAabb = new Rect();
            class b2BoxShape extends b2Shape2D {
              constructor(...args) {
                super(...args);
                this._worldPoints = [new Vec2(), new Vec2(), new Vec2(), new Vec2()];
              }
              get worldPoints() {
                const aabb = tempAabb;
                const collider = this.collider;
                const size = collider.size;
                const offset = collider.offset;
                aabb.x = offset.x - size.width / 2;
                aabb.y = offset.y - size.height / 2;
                aabb.width = size.width;
                aabb.height = size.height;
                const wps = this._worldPoints;
                const wp0 = wps[0];
                const wp1 = wps[1];
                const wp2 = wps[2];
                const wp3 = wps[3];
                aabb.transformMat4ToPoints(collider.node.worldMatrix, wp0, wp1, wp2, wp3);
                return wps;
              }
              _createShapes(scaleX, scaleY, relativePositionX, relativePositionY) {
                scaleX = Math.abs(scaleX);
                scaleY = Math.abs(scaleY);
                const comp = this.collider;
                const width = comp.size.width / 2 / PHYSICS_2D_PTM_RATIO * scaleX;
                const height = comp.size.height / 2 / PHYSICS_2D_PTM_RATIO * scaleY;
                const offsetX = (relativePositionX + comp.offset.x * scaleX) / PHYSICS_2D_PTM_RATIO;
                const offsetY = (relativePositionY + comp.offset.y * scaleY) / PHYSICS_2D_PTM_RATIO;
                const shape = new b2jsb.PolygonShape();
                shape.SetAsBox(width, height, new b2jsb.Vec2(offsetX, offsetY), 0);
                return [shape];
              }
            }

            class b2CircleShape extends b2Shape2D {
              constructor(...args) {
                super(...args);
                this._worldPosition = new Vec2();
              }
              get worldRadius() {
                return this._shapes[0].m_radius * PHYSICS_2D_PTM_RATIO;
              }
              get worldPosition() {
                const p = this._shapes[0].m_p;
                return this._worldPosition.set(p.x * PHYSICS_2D_PTM_RATIO, p.y * PHYSICS_2D_PTM_RATIO);
              }
              _createShapes(scaleX, scaleY, relativePositionX, relativePositionY) {
                scaleX = Math.abs(scaleX);
                scaleY = Math.abs(scaleY);
                const comp = this.collider;
                const offsetX = (relativePositionX + comp.offset.x * scaleX) / PHYSICS_2D_PTM_RATIO;
                const offsetY = (relativePositionY + comp.offset.y * scaleY) / PHYSICS_2D_PTM_RATIO;
                const shape = new b2jsb.CircleShape();
                shape.m_radius = comp.radius / PHYSICS_2D_PTM_RATIO * scaleX;
                shape.m_p = {
                  x: offsetX,
                  y: offsetY
                };
                return [shape];
              }
            }

            class b2PolygonShape extends b2Shape2D {
              constructor(...args) {
                super(...args);
                this._worldPoints = [];
              }
              get worldPoints() {
                const comp = this.collider;
                const points = comp.points;
                const worldPoints = this._worldPoints;
                const m = comp.node.worldMatrix;
                for (let i = 0; i < points.length; i++) {
                  if (!worldPoints[i]) {
                    worldPoints[i] = new Vec2();
                  }
                  Vec2.transformMat4(worldPoints[i], points[i], m);
                }
                worldPoints.length = points.length;
                return this._worldPoints;
              }
              _createShapes(scaleX, scaleY, relativePositionX, relativePositionY) {
                const shapes = [];
                const comp = this.collider;
                const points = comp.points;
                if (points.length > 0 && points[0].equals(points[points.length - 1])) {
                  points.length -= 1;
                }
                const polys = ConvexPartition(points);
                if (!polys) {
                  logID(16408, comp.node.name);
                  return shapes;
                }
                const offset = comp.offset;
                for (let i = 0; i < polys.length; i++) {
                  const poly = polys[i];
                  let shape = null;
                  let vertices = [];
                  let firstVertice = null;
                  for (let j = 0, l = poly.length; j < l; j++) {
                    if (!shape) {
                      shape = new b2jsb.PolygonShape();
                    }
                    const p = poly[j];
                    const x = (relativePositionX + (p.x + offset.x) * scaleX) / PHYSICS_2D_PTM_RATIO;
                    const y = (relativePositionY + (p.y + offset.y) * scaleY) / PHYSICS_2D_PTM_RATIO;
                    const v = new b2jsb.Vec2(x, y);
                    vertices.push(v);
                    if (!firstVertice) {
                      firstVertice = v;
                    }
                    if (vertices.length === b2jsb.maxPolygonVertices) {
                      shape.Set(vertices, vertices.length);
                      shapes.push(shape);
                      shape = null;
                      if (j < l - 1) {
                        vertices = [firstVertice, vertices[vertices.length - 1]];
                      }
                    }
                  }
                  if (shape) {
                    shape.Set(vertices, vertices.length);
                    shapes.push(shape);
                  }
                }
                return shapes;
              }
            }

            class b2Joint {
              constructor() {
                this._b2joint = null;
                this._jointComp = null;
                this._body = null;
                this._inited = false;
              }
              get impl() {
                return this._b2joint;
              }
              get comp() {
                return this._jointComp;
              }
              get body() {
                return this._body;
              }
              initialize(comp) {
                this._jointComp = comp;
              }
              onEnable() {
                PhysicsSystem2D.instance._callAfterStep(this, this._init);
              }
              onDisable() {
                PhysicsSystem2D.instance._callAfterStep(this, this._destroy);
              }
              start() {
                PhysicsSystem2D.instance._callAfterStep(this, this._init);
              }
              apply() {
                PhysicsSystem2D.instance._callAfterStep(this, this._destroy);
                if (this.comp.enabledInHierarchy) {
                  PhysicsSystem2D.instance._callAfterStep(this, this._init);
                }
              }
              _init() {
                if (this._inited) return;
                const comp = this._jointComp;
                if (!comp.isValid) {
                  return;
                }
                this._body = comp.getComponent(RigidBody2D);
                const def = this._createJointDef();
                if (!def) {
                  return;
                }
                def.bodyA = this._body.impl.impl;
                const connectedBody = comp.connectedBody;
                if (connectedBody && !connectedBody.enabledInHierarchy) {
                  return;
                }
                if (!connectedBody) {
                  def.bodyB = PhysicsSystem2D.instance.physicsWorld.groundBodyImpl;
                } else {
                  def.bodyB = connectedBody.impl.impl;
                }
                def.collideConnected = comp.collideConnected;
                this._b2joint = PhysicsSystem2D.instance.physicsWorld.impl.CreateJoint(def);
                this._inited = true;
              }
              _destroy() {
                if (!this._inited) return;
                PhysicsSystem2D.instance.physicsWorld.impl.DestroyJoint(this._b2joint);
                this._b2joint = null;
                this._inited = false;
              }
              _createJointDef() {
                return null;
              }
              isValid() {
                return this._b2joint && this._body && this._body.impl && this._jointComp;
              }
            }

            const tempB2Vec2 = new b2jsb.Vec2();
            class b2MouseJoint extends b2Joint {
              constructor(...args) {
                super(...args);
                this._touchPoint = new Vec2();
                this._isTouched = false;
              }
              setTarget(v) {
                if (this._b2joint) {
                  tempB2Vec2.x = v.x / PHYSICS_2D_PTM_RATIO;
                  tempB2Vec2.y = v.y / PHYSICS_2D_PTM_RATIO;
                  this._b2joint.SetTarget(tempB2Vec2);
                }
              }
              setDampingRatio(v) {
                if (this._b2joint) {
                  this._b2joint.SetDampingRatio(v);
                }
              }
              setFrequency(v) {
                if (this._b2joint) {
                  this._b2joint.SetFrequency(v);
                }
              }
              setMaxForce(v) {
                if (this._b2joint) {
                  this._b2joint.SetMaxForce(v);
                }
              }
              _createJointDef() {
                const def = new b2jsb.MouseJointDef();
                const comp = this._jointComp;
                def.target = {
                  x: this._touchPoint.x / PHYSICS_2D_PTM_RATIO,
                  y: this._touchPoint.y / PHYSICS_2D_PTM_RATIO
                };
                def.maxForce = comp.maxForce;
                def.dampingRatio = comp.dampingRatio;
                def.frequencyHz = comp.frequency;
                return def;
              }
              start() {}
              onEnable() {
                this._enableTouch(true);
              }
              onDisable() {
                super.onDisable();
                this._enableTouch(false);
              }
              _enableTouch(v) {
                const canvas = find('Canvas');
                if (canvas) {
                  const cb = v ? canvas.on : canvas.off;
                  cb.call(canvas, NodeEventType.TOUCH_START, this.onTouchBegan, this);
                  cb.call(canvas, NodeEventType.TOUCH_MOVE, this.onTouchMove, this);
                  cb.call(canvas, NodeEventType.TOUCH_END, this.onTouchEnd, this);
                  cb.call(canvas, NodeEventType.TOUCH_CANCEL, this.onTouchEnd, this);
                }
              }
              onTouchBegan(event) {
                this._isTouched = true;
                const target = this._touchPoint.set(event.getUILocation());
                const world = PhysicsSystem2D.instance.physicsWorld;
                const colliders = world.testPoint(target);
                if (colliders.length <= 0) return;
                const body = colliders[0].body;
                body.wakeUp();
                const comp = this._jointComp;
                comp.connectedBody = body;
                this._init();
                this.setMaxForce(comp.maxForce * body.getMass());
                this.setTarget(target);
              }
              onTouchMove(event) {
                this._touchPoint = event.getUILocation();
              }
              onTouchEnd(event) {
                this._destroy();
                this._isTouched = false;
              }
              update() {
                if (!this._isTouched || !this.isValid()) {
                  return;
                }
                this.setTarget(this._touchPoint);
              }
            }

            class b2DistanceJoint extends b2Joint {
              setMaxLength(v) {
                if (this._b2joint) {
                  this._b2joint.SetMaxLength(v);
                }
              }
              _createJointDef() {
                const comp = this._jointComp;
                const def = new b2jsb.RopeJointDef();
                def.localAnchorA = {
                  x: comp.anchor.x / PHYSICS_2D_PTM_RATIO,
                  y: comp.anchor.y / PHYSICS_2D_PTM_RATIO
                };
                def.localAnchorB = {
                  x: comp.connectedAnchor.x / PHYSICS_2D_PTM_RATIO,
                  y: comp.connectedAnchor.y / PHYSICS_2D_PTM_RATIO
                };
                def.maxLength = comp.maxLength / PHYSICS_2D_PTM_RATIO;
                return def;
              }
            }

            class b2SpringJoint extends b2Joint {
              setDampingRatio(v) {
                if (this._b2joint) {
                  this._b2joint.SetDampingRatio(v);
                }
              }
              setFrequency(v) {
                if (this._b2joint) {
                  this._b2joint.SetFrequency(v);
                }
              }
              setDistance(v) {
                if (this._b2joint) {
                  this._b2joint.SetLength(v);
                }
              }
              _createJointDef() {
                const comp = this._jointComp;
                const def = new b2jsb.DistanceJointDef();
                def.localAnchorA = {
                  x: comp.anchor.x / PHYSICS_2D_PTM_RATIO,
                  y: comp.anchor.y / PHYSICS_2D_PTM_RATIO
                };
                def.localAnchorB = {
                  x: comp.connectedAnchor.x / PHYSICS_2D_PTM_RATIO,
                  y: comp.connectedAnchor.y / PHYSICS_2D_PTM_RATIO
                };
                def.length = comp.distance / PHYSICS_2D_PTM_RATIO;
                def.dampingRatio = comp.dampingRatio;
                def.frequencyHz = comp.frequency;
                return def;
              }
            }

            class b2RelativeJoint extends b2Joint {
              setMaxForce(v) {
                if (this._b2joint) {
                  this._b2joint.SetMaxForce(v);
                }
              }
              setAngularOffset(v) {
                if (this._b2joint) {
                  this._b2joint.SetAngularOffset(toRadian(v));
                }
              }
              setLinearOffset(v) {
                if (this._b2joint) {
                  this._b2joint.SetLinearOffset(new b2jsb.Vec2(v.x / PHYSICS_2D_PTM_RATIO, v.y / PHYSICS_2D_PTM_RATIO));
                }
              }
              setCorrectionFactor(v) {
                if (this._b2joint) {
                  this._b2joint.m_correctionFactor = v;
                }
              }
              setMaxTorque(v) {
                if (this._b2joint) {
                  this._b2joint.SetMaxTorque(v);
                }
              }
              _createJointDef() {
                const comp = this._jointComp;
                const def = new b2jsb.MotorJointDef();
                def.linearOffset = {
                  x: comp.linearOffset.x / PHYSICS_2D_PTM_RATIO,
                  y: comp.linearOffset.y / PHYSICS_2D_PTM_RATIO
                };
                def.angularOffset = toRadian(comp.angularOffset);
                def.maxForce = comp.maxForce;
                def.maxTorque = comp.maxTorque;
                def.correctionFactor = comp.correctionFactor;
                return def;
              }
            }

            class b2SliderJoint extends b2Joint {
              enableLimit(v) {
                if (this._b2joint) {
                  this._b2joint.EnableLimit(v);
                }
              }
              setLowerLimit(v) {
                this.updateLimits();
              }
              setUpperLimit(v) {
                this.updateLimits();
              }
              updateLimits() {
                if (this._b2joint) {
                  const comp = this._jointComp;
                  this._b2joint.SetLimits(comp.lowerLimit / PHYSICS_2D_PTM_RATIO, comp.upperLimit / PHYSICS_2D_PTM_RATIO);
                }
              }
              enableMotor(v) {
                if (this._b2joint) {
                  this._b2joint.EnableMotor(v);
                }
              }
              setMaxMotorForce(v) {
                if (this._b2joint) {
                  this._b2joint.SetMaxMotorForce(v);
                }
              }
              setMotorSpeed(v) {
                if (this._b2joint) {
                  this._b2joint.SetMotorSpeed(v);
                }
              }
              _createJointDef() {
                const comp = this._jointComp;
                const def = new b2jsb.PrismaticJointDef();
                def.localAnchorA = {
                  x: comp.anchor.x / PHYSICS_2D_PTM_RATIO,
                  y: comp.anchor.y / PHYSICS_2D_PTM_RATIO
                };
                def.localAnchorB = {
                  x: comp.connectedAnchor.x / PHYSICS_2D_PTM_RATIO,
                  y: comp.connectedAnchor.y / PHYSICS_2D_PTM_RATIO
                };
                const angle = toRadian(comp.angle);
                def.localAxisA = {
                  x: Math.cos(angle),
                  y: Math.sin(angle)
                };
                def.referenceAngle = 0;
                def.enableLimit = comp.enableLimit;
                def.lowerTranslation = comp.lowerLimit / PHYSICS_2D_PTM_RATIO;
                def.upperTranslation = comp.upperLimit / PHYSICS_2D_PTM_RATIO;
                def.enableMotor = comp.enableMotor;
                def.maxMotorForce = comp.maxMotorForce;
                def.motorSpeed = comp.motorSpeed;
                return def;
              }
            }

            class b2FixedJoint extends b2Joint {
              setFrequency(v) {
                if (this._b2joint) {
                  this._b2joint.SetFrequency(v);
                }
              }
              setDampingRatio(v) {
                if (this._b2joint) {
                  this._b2joint.SetDampingRatio(v);
                }
              }
              _createJointDef() {
                const comp = this._jointComp;
                const def = new b2jsb.WeldJointDef();
                def.localAnchorA = {
                  x: comp.anchor.x / PHYSICS_2D_PTM_RATIO,
                  y: comp.anchor.y / PHYSICS_2D_PTM_RATIO
                };
                def.localAnchorB = {
                  x: comp.connectedAnchor.x / PHYSICS_2D_PTM_RATIO,
                  y: comp.connectedAnchor.y / PHYSICS_2D_PTM_RATIO
                };
                def.referenceAngle = 0;
                def.frequencyHz = comp.frequency;
                def.dampingRatio = comp.dampingRatio;
                return def;
              }
            }

            class b2WheelJoint extends b2Joint {
              setDampingRatio(v) {
                if (this._b2joint) {
                  this._b2joint.SetSpringDampingRatio(v);
                }
              }
              setFrequency(v) {
                if (this._b2joint) {
                  this._b2joint.SetSpringFrequencyHz(v);
                }
              }
              enableMotor(v) {
                if (this._b2joint) {
                  this._b2joint.EnableMotor(v);
                }
              }
              setMaxMotorTorque(v) {
                if (this._b2joint) {
                  this._b2joint.SetMaxMotorTorque(v);
                }
              }
              setMotorSpeed(v) {
                if (this._b2joint) {
                  this._b2joint.SetMotorSpeed(v);
                }
              }
              _createJointDef() {
                const comp = this._jointComp;
                const def = new b2jsb.WheelJointDef();
                def.localAnchorA = {
                  x: comp.anchor.x / PHYSICS_2D_PTM_RATIO,
                  y: comp.anchor.y / PHYSICS_2D_PTM_RATIO
                };
                def.localAnchorB = {
                  x: comp.connectedAnchor.x / PHYSICS_2D_PTM_RATIO,
                  y: comp.connectedAnchor.y / PHYSICS_2D_PTM_RATIO
                };
                const angle = toRadian(comp.angle);
                def.localAxisA = {
                  x: Math.cos(angle),
                  y: Math.sin(angle)
                };
                def.maxMotorTorque = comp.maxMotorTorque;
                def.motorSpeed = toRadian(comp.motorSpeed);
                def.enableMotor = comp.enableMotor;
                def.dampingRatio = comp.dampingRatio;
                def.frequencyHz = comp.frequency;
                return def;
              }
            }

            class b2HingeJoint extends b2Joint {
              enableLimit(v) {
                if (this._b2joint) {
                  this._b2joint.EnableLimit(v);
                }
              }
              setLowerAngle(v) {
                this.updateLimits();
              }
              setUpperAngle(v) {
                this.updateLimits();
              }
              updateLimits() {
                if (this._b2joint) {
                  const comp = this._jointComp;
                  this._b2joint.SetLimits(toRadian(comp.lowerAngle), toRadian(comp.upperAngle));
                }
              }
              enableMotor(v) {
                if (this._b2joint) {
                  this._b2joint.EnableMotor(v);
                }
              }
              setMaxMotorTorque(v) {
                if (this._b2joint) {
                  this._b2joint.SetMaxMotorTorque(v);
                }
              }
              setMotorSpeed(v) {
                if (this._b2joint) {
                  this._b2joint.SetMotorSpeed(v);
                }
              }
              _createJointDef() {
                const comp = this._jointComp;
                const def = new b2jsb.RevoluteJointDef();
                def.localAnchorA = {
                  x: comp.anchor.x / PHYSICS_2D_PTM_RATIO,
                  y: comp.anchor.y / PHYSICS_2D_PTM_RATIO
                };
                def.localAnchorB = {
                  x: comp.connectedAnchor.x / PHYSICS_2D_PTM_RATIO,
                  y: comp.connectedAnchor.y / PHYSICS_2D_PTM_RATIO
                };
                def.enableMotor = comp.enableMotor;
                def.maxMotorTorque = comp.maxMotorTorque;
                def.motorSpeed = toRadian(comp.motorSpeed);
                def.enableLimit = comp.enableLimit;
                def.lowerAngle = toRadian(comp.lowerAngle);
                def.upperAngle = toRadian(comp.upperAngle);
                return def;
              }
            }

            game.once(Game.EVENT_PRE_SUBSYSTEM_INIT, () => {
              selector.register('box2d-jsb', {
                PhysicsWorld: b2PhysicsWorld,
                RigidBody: b2RigidBody2D,
                BoxShape: b2BoxShape,
                CircleShape: b2CircleShape,
                PolygonShape: b2PolygonShape,
                MouseJoint: b2MouseJoint,
                DistanceJoint: b2DistanceJoint,
                SpringJoint: b2SpringJoint,
                RelativeJoint: b2RelativeJoint,
                SliderJoint: b2SliderJoint,
                FixedJoint: b2FixedJoint,
                WheelJoint: b2WheelJoint,
                HingeJoint: b2HingeJoint
              });
            });

        })
    };
}));
