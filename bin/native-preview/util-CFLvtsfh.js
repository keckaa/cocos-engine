System.register(['./index-DuJlV67f.js', './mesh.jsb-BvgHgJmc.js', './index.jsb-D91V585t.js', './capsule-sZJXPE60.js', './murmurhash2_gc-CyPc09FF.js'], (function (exports) {
    'use strict';
    var replaceProperty, removeProperty, Vec3, Mesh, cylinder, murmurhash2_32_gc;
    return {
        setters: [function (module) {
            replaceProperty = module.z;
            removeProperty = module.A;
            Vec3 = module.g;
        }, function (module) {
            Mesh = module.M;
        }, null, function (module) {
            cylinder = module.c;
        }, function (module) {
            murmurhash2_32_gc = module.m;
        }],
        execute: (function () {

            exports({
                a: absolute,
                g: getWrap,
                m: maxComponent,
                s: setWrap
            });

            replaceProperty(Mesh.prototype, 'Mesh.prototype', [{
              name: 'renderingMesh',
              newName: 'renderingSubMeshes'
            }]);
            removeProperty(Mesh.prototype, 'Mesh.prototype', [{
              name: 'hasFlatBuffers'
            }, {
              name: 'destroyFlatBuffers'
            }]);

            function setWrap(object, wrapper) {
              object.__cc_wrapper__ = wrapper;
            }
            function getWrap(object) {
              return object.__cc_wrapper__;
            }
            function maxComponent(v) {
              return Math.max(v.x, Math.max(v.y, v.z));
            }
            const VEC3_0 = exports("V", new Vec3());
            const TriggerEventObject = {
              type: 'onTriggerEnter',
              selfCollider: null,
              otherCollider: null,
              impl: null
            };
            const CharacterTriggerEventObject = {
              type: 'onControllerTriggerEnter',
              collider: null,
              characterController: null,
              impl: null
            };
            const CollisionEventObject = {
              type: 'onCollisionEnter',
              selfCollider: null,
              otherCollider: null,
              contacts: [],
              impl: null
            };
            function shrinkPositions(buffer) {
              const pos = [];
              const posHashMap = {};
              if (buffer.length >= 3) {
                pos[0] = buffer[0];
                pos[1] = buffer[1];
                pos[2] = buffer[2];
                const len = buffer.length;
                for (let i = 3; i < len; i += 3) {
                  const p0 = buffer[i];
                  const p1 = buffer[i + 1];
                  const p2 = buffer[i + 2];
                  const str = String(p0) + String(p1) + String(p2);
                  const hash = murmurhash2_32_gc(str, 666);
                  if (posHashMap[hash] !== str) {
                    posHashMap[hash] = str;
                    pos.push(p0);
                    pos.push(p1);
                    pos.push(p2);
                  }
                }
              }
              return pos;
            }
            function absolute(v) {
              v.x = Math.abs(v.x);
              v.y = Math.abs(v.y);
              v.z = Math.abs(v.z);
              return v;
            }

            var util = /*#__PURE__*/Object.freeze({
                __proto__: null,
                CharacterTriggerEventObject: CharacterTriggerEventObject,
                CollisionEventObject: CollisionEventObject,
                TriggerEventObject: TriggerEventObject,
                VEC3_0: VEC3_0,
                absolute: absolute,
                cylinder: cylinder,
                getWrap: getWrap,
                maxComponent: maxComponent,
                setWrap: setWrap,
                shrinkPositions: shrinkPositions
            });
            exports("u", util);

        })
    };
}));
