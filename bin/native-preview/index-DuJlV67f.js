System.register(['./global-exports-h5aS7I8G.js', './system-info-DPlhJ1GK.js'], (function (exports) {
    'use strict';
    var legacyCC, warn, error, errorID, warnID, nextPow2$1, CCClass, ValueType, assertIsTrue, bits, Orientation, EventTarget, settings, SettingsCategory, Feature, systemInfo, NetworkType, Language, OS, Platform, BrowserType, log, macro, assert, getClassName, getSuper, mixin, doValidateMethodWithProps_DEV, PropertyStashInternalFlag, getFullFormOfProperty, CCInteger, CCFloat, CCBoolean, CCString, popCount, Enum, assertsArrayIndex, assertID, createMap, logID, IDGenerator, js;
    return {
        setters: [function (module) {
            legacyCC = module.l;
        }, function (module) {
            warn = module.e;
            error = module.N;
            errorID = module.j;
            warnID = module.w;
            nextPow2$1 = module.ah;
            CCClass = module.a5;
            ValueType = module.V;
            assertIsTrue = module.k;
            bits = module.a2;
            Orientation = module.W;
            EventTarget = module.H;
            settings = module.s;
            SettingsCategory = module.S;
            Feature = module.ax;
            systemInfo = module.Y;
            NetworkType = module.aB;
            Language = module.aC;
            OS = module.R;
            Platform = module.$;
            BrowserType = module.u;
            log = module.l;
            macro = module.y;
            assert = module.A;
            getClassName = module.J;
            getSuper = module.aw;
            mixin = module.ag;
            doValidateMethodWithProps_DEV = module.aD;
            PropertyStashInternalFlag = module.aE;
            getFullFormOfProperty = module.aF;
            CCInteger = module.G;
            CCFloat = module.D;
            CCBoolean = module.C;
            CCString = module.b;
            popCount = module.aG;
            Enum = module.E;
            assertsArrayIndex = module.a;
            assertID = module.K;
            createMap = module.o;
            logID = module.U;
            IDGenerator = module.L;
            js = module.a3;
        }],
        execute: (function () {

            exports({
                B: toRadian,
                F: packRGBE,
                L: v3,
                N: mat4,
                O: rect,
                P: v4,
                Q: size,
                W: approx,
                a: applyDecoratedInitializer,
                a3: deprecateModuleExportedName,
                a5: random,
                a6: toDegree,
                aB: setDefaultLogTimes,
                aC: __checkObsolete__,
                aD: __checkObsoleteInNamespace__,
                aE: WorldNode3DToLocalNodeUI,
                aF: WorldNode3DToWorldNodeUI,
                aK: getSerializationMetadata,
                aY: bezier,
                aZ: bezierByTime,
                aa: clamp01,
                ab: cubicOut,
                ae: quat,
                af: color,
                ai: equals,
                aj: lerp,
                ak: setRandGenerator,
                al: randomRange,
                am: randomRangeInt,
                an: pseudoRandom,
                ao: pseudoRandomRange,
                ap: pseudoRandomRangeInt,
                aq: nextPow2,
                ar: repeat,
                as: pingPong,
                at: inverseLerp,
                au: absMaxComponent,
                av: absMax,
                aw: enumerableProps,
                ax: floatToHalf,
                ay: halfToFloat,
                b: clamp,
                b0: binarySearch,
                b1: binarySearchEpsilon,
                b2: binarySearchBy,
                b9: constructLegacyCurveAndConvert,
                bc: getOrCreatePropertyStash,
                m: formerlySerializedAs,
                p: property,
                t: type,
                v: v2$1
            });

            const editorExtrasTag = exports("e", '__editorExtras__');

            let defaultLogTimes = 10;
            function setDefaultLogTimes(times) {
              if (times > 0) {
                defaultLogTimes = times;
              }
            }
            let replaceProperty; exports("z", replaceProperty);
            let removeProperty; exports("A", removeProperty);
            let markAsWarning; exports("J", markAsWarning);
            let replacePropertyLog;
            let markAsWarningLog;
            let removePropertyLog;
            let messageID = 0;
            const messageMap = new Map();
            replacePropertyLog = (n, dp, n2, newp, f, id, s) => {
              const item = messageMap.get(id);
              if (item && item.logTimes > item.count) {
                f(`'%s' is deprecated, please use '%s' instead. ${s}`, `${n}.${dp}`, `${n2}.${newp}`);
                item.count++;
              }
            };
            exports("z", replaceProperty = (owner, ownerName, properties) => {
              if (owner == null) return;
              properties.forEach(item => {
                const id = messageID++;
                messageMap.set(id, {
                  id,
                  count: 0,
                  logTimes: item.logTimes !== undefined ? item.logTimes : defaultLogTimes
                });
                const target = item.target != null ? item.target : owner;
                const newName = item.newName != null ? item.newName : item.name;
                const targetName = item.targetName != null ? item.targetName : ownerName;
                const sameTarget = target === owner;
                const suggest = item.suggest ? `(${item.suggest})` : '';
                if (item.customFunction != null) {
                  owner[item.name] = function () {
                    replacePropertyLog(ownerName, item.name, targetName, newName, warn, id, suggest);
                    return item.customFunction.call(this, ...arguments);
                  };
                } else if (item.customSetter != null || item.customGetter != null) {
                  const hasSetter = item.customSetter != null;
                  const hasGetter = item.customGetter != null;
                  if (hasSetter && hasGetter) {
                    Object.defineProperty(owner, item.name, {
                      get() {
                        replacePropertyLog(ownerName, item.name, targetName, newName, warn, id, suggest);
                        return item.customGetter.call(this);
                      },
                      set(v) {
                        replacePropertyLog(ownerName, item.name, targetName, newName, warn, id, suggest);
                        item.customSetter.call(this, v);
                      },
                      enumerable: false
                    });
                  } else if (hasSetter) {
                    Object.defineProperty(owner, item.name, {
                      set(v) {
                        replacePropertyLog(ownerName, item.name, targetName, newName, warn, id, suggest);
                        item.customSetter.call(this, v);
                      },
                      enumerable: false
                    });
                  } else if (hasGetter) {
                    Object.defineProperty(owner, item.name, {
                      get() {
                        replacePropertyLog(ownerName, item.name, targetName, newName, warn, id, suggest);
                        return item.customGetter.call(this);
                      },
                      enumerable: false
                    });
                  }
                } else {
                  Object.defineProperty(owner, item.name, {
                    get() {
                      replacePropertyLog(ownerName, item.name, targetName, newName, warn, id, suggest);
                      return sameTarget ? this[newName] : target[newName];
                    },
                    set(v) {
                      replacePropertyLog(ownerName, item.name, targetName, newName, warn, id, suggest);
                      if (sameTarget) {
                        this[newName] = v;
                      } else {
                        target[newName] = v;
                      }
                    },
                    enumerable: false
                  });
                }
              });
            });
            removePropertyLog = (n, dp, f, id, s) => {
              const item = messageMap.get(id);
              if (item && item.logTimes > item.count) {
                f(`'%s' has been removed. ${s}`, `${n}.${dp}`);
                item.count++;
              }
            };
            exports("A", removeProperty = (owner, ownerName, properties) => {
              if (owner == null) return;
              properties.forEach(item => {
                const id = messageID++;
                messageMap.set(id, {
                  id,
                  count: 0,
                  logTimes: item.logTimes !== undefined ? item.logTimes : defaultLogTimes
                });
                const suggest = item.suggest ? `(${item.suggest})` : '';
                Object.defineProperty(owner, item.name, {
                  get() {
                    return removePropertyLog(ownerName, item.name, error, id, suggest);
                  },
                  set() {
                    removePropertyLog(ownerName, item.name, error, id, suggest);
                  },
                  enumerable: false
                });
              });
            });
            markAsWarningLog = (n, dp, f, id, s) => {
              const item = messageMap.get(id);
              if (item && item.logTimes > item.count) {
                f(`'%s' is deprecated. ${s}`, `${n}.${dp}`);
                item.count++;
              }
            };
            exports("J", markAsWarning = (owner, ownerName, properties) => {
              if (owner == null) return;
              const _defaultGetSet = (d, n, dp, f, id, s) => {
                if (d.get) {
                  const oldGet = d.get;
                  d.get = function () {
                    markAsWarningLog(n, dp, f, id, s);
                    return oldGet.call(this);
                  };
                }
                if (d.set) {
                  const oldSet = d.set;
                  d.set = function (v) {
                    markAsWarningLog(n, dp, f, id, s);
                    oldSet.call(this, v);
                  };
                }
                Object.defineProperty(owner, dp, d);
              };
              properties.forEach(item => {
                const deprecatedProp = item.name;
                const descriptor = Object.getOwnPropertyDescriptor(owner, deprecatedProp);
                if (!descriptor || !descriptor.configurable) {
                  return;
                }
                const id = messageID++;
                messageMap.set(id, {
                  id,
                  count: 0,
                  logTimes: item.logTimes !== undefined ? item.logTimes : defaultLogTimes
                });
                const suggest = item.suggest ? `(${item.suggest})` : '';
                if (typeof descriptor.value !== 'undefined') {
                  if (typeof descriptor.value === 'function') {
                    const oldValue = descriptor.value;
                    owner[deprecatedProp] = function () {
                      markAsWarningLog(ownerName, deprecatedProp, warn, id, suggest);
                      return oldValue.call(this, ...arguments);
                    };
                  } else {
                    let oldValue = descriptor.value;
                    Object.defineProperty(owner, deprecatedProp, {
                      configurable: true,
                      get() {
                        markAsWarningLog(ownerName, deprecatedProp, warn, id, suggest);
                        return oldValue;
                      }
                    });
                    if (descriptor.writable) {
                      Object.defineProperty(owner, deprecatedProp, {
                        set(value) {
                          markAsWarningLog(ownerName, deprecatedProp, warn, id, suggest);
                          oldValue = value;
                        }
                      });
                    }
                  }
                } else {
                  _defaultGetSet(descriptor, ownerName, deprecatedProp, warn, id, suggest);
                }
                Object.defineProperty(owner, deprecatedProp, {
                  enumerable: false
                });
              });
            });
            const topLevelDeprecateList = {};
            function deprecateModuleExportedName(deprecateList) {
              for (let deprecateName in deprecateList) {
                const deprecateInfo = deprecateList[deprecateName];
                topLevelDeprecateList[deprecateName] = deprecateInfo;
              }
            }
            function _checkObsoleteByName(checkName) {
              const deprecateInfo = topLevelDeprecateList[checkName];
              if (!deprecateInfo) {
                return;
              }
              const {
                newName,
                since,
                removed
              } = deprecateInfo;
              if (removed) {
                if (newName) {
                  errorID(16003, checkName, since, newName);
                } else {
                  errorID(16002, checkName, since);
                }
              } else if (newName) {
                warnID(16001, checkName, since, newName);
              } else {
                warnID(16000, checkName, since);
              }
            }
            function __checkObsolete__(checkList) {
              for (let checkName of checkList) {
                _checkObsoleteByName(checkName);
              }
            }
            let _cachedProxy;
            function __checkObsoleteInNamespace__(ccNamespace) {
              if (!_cachedProxy) {
                if (typeof Proxy === 'undefined') {
                  _cachedProxy = {};
                } else {
                  _cachedProxy = new Proxy(ccNamespace, {
                    get(target, name, receiver) {
                      _checkObsoleteByName(name);
                      return Reflect.get(target, name, receiver);
                    }
                  });
                }
              }
              return _cachedProxy;
            }

            const mathAbs$4 = Math.abs;
            const mathFloor = Math.floor;
            const PI$4 = Math.PI;
            const _d2r = PI$4 / 180.0;
            const _r2d = 180.0 / PI$4;
            let _random = Math.random;
            const HALF_PI = exports("ag", PI$4 * 0.5);
            const TWO_PI = exports("ah", PI$4 * 2.0);
            const EPSILON = exports("X", 0.000001);
            function equals(a, b) {
              return mathAbs$4(a - b) <= EPSILON * Math.max(1.0, mathAbs$4(a), mathAbs$4(b));
            }
            function approx(a, b, maxDiff) {
              maxDiff = maxDiff || EPSILON;
              return mathAbs$4(a - b) <= maxDiff;
            }
            function clamp(val, min, max) {
              if (min > max) {
                const temp = min;
                min = max;
                max = temp;
              }
              return val < min ? min : val > max ? max : val;
            }
            function clamp01(val) {
              return val < 0 ? 0 : val > 1 ? 1 : val;
            }
            function lerp(from, to, ratio) {
              return from + (to - from) * ratio;
            }
            function toRadian(a) {
              return a * _d2r;
            }
            function toDegree(a) {
              return a * _r2d;
            }
            function random() {
              return _random();
            }
            function setRandGenerator(func) {
              _random = func;
            }
            function randomRange(min, max) {
              return random() * (max - min) + min;
            }
            function randomRangeInt(min, max) {
              return mathFloor(randomRange(min, max));
            }
            function pseudoRandom(seed) {
              seed = (seed * 9301 + 49297) % 233280;
              return seed / 233280.0;
            }
            function pseudoRandomRange(seed, min, max) {
              return pseudoRandom(seed) * (max - min) + min;
            }
            function pseudoRandomRangeInt(seed, min, max) {
              return mathFloor(pseudoRandomRange(seed, min, max));
            }
            function nextPow2(val) {
              return nextPow2$1(val);
            }
            function repeat(t, length) {
              return t - mathFloor(t / length) * length;
            }
            function pingPong(t, length) {
              t = repeat(t, length * 2);
              t = length - mathAbs$4(t - length);
              return t;
            }
            function inverseLerp(from, to, value) {
              return (value - from) / (to - from);
            }
            function absMaxComponent(v) {
              if (mathAbs$4(v.x) > mathAbs$4(v.y)) {
                if (mathAbs$4(v.x) > mathAbs$4(v.z)) {
                  return v.x;
                } else {
                  return v.z;
                }
              } else if (mathAbs$4(v.y) > mathAbs$4(v.z)) {
                return v.y;
              } else {
                return v.z;
              }
            }
            function absMax(a, b) {
              if (mathAbs$4(a) > mathAbs$4(b)) {
                return a;
              } else {
                return b;
              }
            }
            function enumerableProps(prototype, attrs) {
              attrs.forEach(key => {
                Object.defineProperty(prototype, key, {
                  enumerable: true
                });
              });
            }
            const toHalf = function toHalf() {
              const floatView = new Float32Array(1);
              const int32View = new Int32Array(floatView.buffer);
              return function toHalf(fval) {
                floatView[0] = fval;
                const fbits = int32View[0];
                const s = fbits >> 16 & 0x8000;
                const em = fbits & 0x7fffffff;
                let h = em - (112 << 23) + (1 << 12) >> 13;
                h = em < 113 << 23 ? 0 : h;
                h = em >= 143 << 23 ? 0x7c00 : h;
                h = em > 255 << 23 ? 0x7e00 : h;
                int32View[0] = s | h;
                return int32View[0];
              };
            }();
            const fromHalf = function fromHalf() {
              const floatView = new Float32Array(1);
              const int32View = new Int32Array(floatView.buffer);
              return function fromHalf(hval) {
                const s = hval >> 15 & 0x00000001;
                const em = hval & 0x00007fff;
                let h = em << 13;
                let fbits = 0;
                if (h !== 0x7c00) {
                  h += 112 << 23;
                  if (em === 0) {
                    h = (h & 0xfffff) >> 1;
                  } else if (em === 0x7fff) {
                    h = 0x7fffffff;
                  }
                } else {
                  h = 0x7f800000;
                }
                fbits = s << 31 | h;
                int32View[0] = fbits;
                return floatView[0];
              };
            }();
            function floatToHalf(val) {
              return toHalf(val);
            }
            function halfToFloat(val) {
              return fromHalf(val);
            }

            const abs$5 = Math.abs;
            const max$8 = Math.max;
            const min$5 = Math.min;
            const PI$3 = Math.PI;
            const sin$4 = Math.sin;
            const cos$5 = Math.cos;
            const atan2$2 = Math.atan2;
            const sqrt$5 = Math.sqrt;
            const ceil$2 = Math.ceil;
            const floor$2 = Math.floor;
            const round$2 = Math.round;
            function freezeVec4(x, y, z, w) {
              return Object.freeze(new Vec4(x, y, z, w));
            }
            class Vec4 extends ValueType {
              static clone(a) {
                return new Vec4(a.x, a.y, a.z, a.w);
              }
              static copy(out, a) {
                out.x = a.x;
                out.y = a.y;
                out.z = a.z;
                out.w = a.w;
                return out;
              }
              static set(out, x, y, z, w) {
                out.x = x;
                out.y = y;
                out.z = z;
                out.w = w;
                return out;
              }
              static fromColor(out, color) {
                out.x = color.r;
                out.y = color.g;
                out.z = color.b;
                out.w = color.a;
                return out;
              }
              static angle(a, b) {
                const dx = a.y * b.z - a.z * b.y;
                const dy = a.z * b.x - a.x * b.z;
                const dz = a.x * b.y - a.y * b.x;
                const dotVal = a.x * b.x + a.y * b.y + a.z * b.z;
                return atan2$2(sqrt$5(dx * dx + dy * dy + dz * dz), dotVal);
              }
              static add(out, a, b) {
                out.x = a.x + b.x;
                out.y = a.y + b.y;
                out.z = a.z + b.z;
                out.w = a.w + b.w;
                return out;
              }
              static subtract(out, a, b) {
                out.x = a.x - b.x;
                out.y = a.y - b.y;
                out.z = a.z - b.z;
                out.w = a.w - b.w;
                return out;
              }
              static multiply(out, a, b) {
                out.x = a.x * b.x;
                out.y = a.y * b.y;
                out.z = a.z * b.z;
                out.w = a.w * b.w;
                return out;
              }
              static divide(out, a, b) {
                out.x = a.x / b.x;
                out.y = a.y / b.y;
                out.z = a.z / b.z;
                out.w = a.w / b.w;
                return out;
              }
              static ceil(out, a) {
                out.x = ceil$2(a.x);
                out.y = ceil$2(a.y);
                out.z = ceil$2(a.z);
                out.w = ceil$2(a.w);
                return out;
              }
              static floor(out, a) {
                out.x = floor$2(a.x);
                out.y = floor$2(a.y);
                out.z = floor$2(a.z);
                out.w = floor$2(a.w);
                return out;
              }
              static min(out, a, b) {
                out.x = min$5(a.x, b.x);
                out.y = min$5(a.y, b.y);
                out.z = min$5(a.z, b.z);
                out.w = min$5(a.w, b.w);
                return out;
              }
              static max(out, a, b) {
                out.x = max$8(a.x, b.x);
                out.y = max$8(a.y, b.y);
                out.z = max$8(a.z, b.z);
                out.w = max$8(a.w, b.w);
                return out;
              }
              static round(out, a) {
                out.x = round$2(a.x);
                out.y = round$2(a.y);
                out.z = round$2(a.z);
                out.w = round$2(a.w);
                return out;
              }
              static multiplyScalar(out, a, b) {
                out.x = a.x * b;
                out.y = a.y * b;
                out.z = a.z * b;
                out.w = a.w * b;
                return out;
              }
              static scaleAndAdd(out, a, b, scale) {
                out.x = a.x + b.x * scale;
                out.y = a.y + b.y * scale;
                out.z = a.z + b.z * scale;
                out.w = a.w + b.w * scale;
                return out;
              }
              static distance(a, b) {
                const x = b.x - a.x;
                const y = b.y - a.y;
                const z = b.z - a.z;
                const w = b.w - a.w;
                return sqrt$5(x * x + y * y + z * z + w * w);
              }
              static squaredDistance(a, b) {
                const x = b.x - a.x;
                const y = b.y - a.y;
                const z = b.z - a.z;
                const w = b.w - a.w;
                return x * x + y * y + z * z + w * w;
              }
              static len(a) {
                const x = a.x;
                const y = a.y;
                const z = a.z;
                const w = a.w;
                return sqrt$5(x * x + y * y + z * z + w * w);
              }
              static lengthSqr(a) {
                const x = a.x;
                const y = a.y;
                const z = a.z;
                const w = a.w;
                return x * x + y * y + z * z + w * w;
              }
              static negate(out, a) {
                out.x = -a.x;
                out.y = -a.y;
                out.z = -a.z;
                out.w = -a.w;
                return out;
              }
              static inverse(out, a) {
                out.x = 1.0 / a.x;
                out.y = 1.0 / a.y;
                out.z = 1.0 / a.z;
                out.w = 1.0 / a.w;
                return out;
              }
              static inverseSafe(out, a) {
                const x = a.x;
                const y = a.y;
                const z = a.z;
                const w = a.w;
                if (abs$5(x) < EPSILON) {
                  out.x = 0;
                } else {
                  out.x = 1.0 / x;
                }
                if (abs$5(y) < EPSILON) {
                  out.y = 0;
                } else {
                  out.y = 1.0 / y;
                }
                if (abs$5(z) < EPSILON) {
                  out.z = 0;
                } else {
                  out.z = 1.0 / z;
                }
                if (abs$5(w) < EPSILON) {
                  out.w = 0;
                } else {
                  out.w = 1.0 / w;
                }
                return out;
              }
              static normalize(out, a) {
                const x = a.x;
                const y = a.y;
                const z = a.z;
                const w = a.w;
                let len = x * x + y * y + z * z + w * w;
                if (len > 0) {
                  len = 1 / sqrt$5(len);
                  out.x = x * len;
                  out.y = y * len;
                  out.z = z * len;
                  out.w = w * len;
                } else {
                  out.x = 0;
                  out.y = 0;
                  out.z = 0;
                  out.w = 0;
                }
                return out;
              }
              static dot(a, b) {
                return a.x * b.x + a.y * b.y + a.z * b.z + a.w * b.w;
              }
              static lerp(out, a, b, t) {
                out.x = a.x + t * (b.x - a.x);
                out.y = a.y + t * (b.y - a.y);
                out.z = a.z + t * (b.z - a.z);
                out.w = a.w + t * (b.w - a.w);
                return out;
              }
              static scale(out, a, b) {
                out.x = a.x * b;
                out.y = a.y * b;
                out.z = a.z * b;
                out.w = a.w * b;
                return out;
              }
              static random(out, scale) {
                scale = scale || 1.0;
                const phi = random() * 2.0 * PI$3;
                const cosTheta = random() * 2 - 1;
                const sinTheta = sqrt$5(1 - cosTheta * cosTheta);
                out.x = sinTheta * cos$5(phi) * scale;
                out.y = sinTheta * sin$4(phi) * scale;
                out.z = cosTheta * scale;
                out.w = 0;
                return out;
              }
              static transformMat4(out, a, m) {
                const x = a.x;
                const y = a.y;
                const z = a.z;
                const w = a.w;
                out.x = m.m00 * x + m.m04 * y + m.m08 * z + m.m12 * w;
                out.y = m.m01 * x + m.m05 * y + m.m09 * z + m.m13 * w;
                out.z = m.m02 * x + m.m06 * y + m.m10 * z + m.m14 * w;
                out.w = m.m03 * x + m.m07 * y + m.m11 * z + m.m15 * w;
                return out;
              }
              static transformAffine(out, v, m) {
                const x = v.x;
                const y = v.y;
                const z = v.z;
                const w = v.w;
                out.x = m.m00 * x + m.m04 * y + m.m08 * z + m.m12 * w;
                out.y = m.m01 * x + m.m05 * y + m.m09 * z + m.m13 * w;
                out.z = m.m02 * x + m.m06 * y + m.m10 * z + m.m14 * w;
                out.w = v.w;
                return out;
              }
              static transformQuat(out, a, q) {
                const {
                  x,
                  y,
                  z
                } = a;
                const _x = q.x;
                const _y = q.y;
                const _z = q.z;
                const _w = q.w;
                const ix = _w * x + _y * z - _z * y;
                const iy = _w * y + _z * x - _x * z;
                const iz = _w * z + _x * y - _y * x;
                const iw = -_x * x - _y * y - _z * z;
                out.x = ix * _w + iw * -_x + iy * -_z - iz * -_y;
                out.y = iy * _w + iw * -_y + iz * -_x - ix * -_z;
                out.z = iz * _w + iw * -_z + ix * -_y - iy * -_x;
                out.w = a.w;
                return out;
              }
              static toArray(out, v, ofs = 0) {
                out[ofs + 0] = v.x;
                out[ofs + 1] = v.y;
                out[ofs + 2] = v.z;
                out[ofs + 3] = v.w;
                return out;
              }
              static fromArray(out, arr, ofs = 0) {
                out.x = arr[ofs + 0];
                out.y = arr[ofs + 1];
                out.z = arr[ofs + 2];
                out.w = arr[ofs + 3];
                return out;
              }
              static strictEquals(a, b) {
                return a.x === b.x && a.y === b.y && a.z === b.z && a.w === b.w;
              }
              static equals(a, b, epsilon = EPSILON) {
                const inf = Infinity;
                const hasInf = abs$5(a.x) === inf || abs$5(a.y) === inf || abs$5(a.z) === inf || abs$5(a.w) === inf || abs$5(b.x) === inf || abs$5(b.y) === inf || abs$5(b.z) === inf || abs$5(b.w) === inf;
                return !hasInf && abs$5(a.x - b.x) <= epsilon * max$8(1.0, abs$5(a.x), abs$5(b.x)) && abs$5(a.y - b.y) <= epsilon * max$8(1.0, abs$5(a.y), abs$5(b.y)) && abs$5(a.z - b.z) <= epsilon * max$8(1.0, abs$5(a.z), abs$5(b.z)) && abs$5(a.w - b.w) <= epsilon * max$8(1.0, abs$5(a.w), abs$5(b.w));
              }
              constructor(x, y, z, w) {
                super();
                if (typeof x === 'object') {
                  this.x = x.x;
                  this.y = x.y;
                  this.z = x.z;
                  this.w = x.w;
                } else {
                  this.x = x || 0;
                  this.y = y || 0;
                  this.z = z || 0;
                  this.w = w || 0;
                }
              }
              clone() {
                return new Vec4(this.x, this.y, this.z, this.w);
              }
              set(x, y, z, w) {
                if (typeof x === 'object') {
                  this.x = x.x;
                  this.y = x.y;
                  this.z = x.z;
                  this.w = x.w;
                } else {
                  this.x = x || 0;
                  this.y = y || 0;
                  this.z = z || 0;
                  this.w = w || 0;
                }
                return this;
              }
              equals(other, epsilon = EPSILON) {
                const self = this;
                return abs$5(self.x - other.x) <= epsilon * max$8(1.0, abs$5(self.x), abs$5(other.x)) && abs$5(self.y - other.y) <= epsilon * max$8(1.0, abs$5(self.y), abs$5(other.y)) && abs$5(self.z - other.z) <= epsilon * max$8(1.0, abs$5(self.z), abs$5(other.z)) && abs$5(self.w - other.w) <= epsilon * max$8(1.0, abs$5(self.w), abs$5(other.w));
              }
              equals4f(x, y, z, w, epsilon = EPSILON) {
                const self = this;
                return abs$5(self.x - x) <= epsilon * max$8(1.0, abs$5(self.x), abs$5(x)) && abs$5(self.y - y) <= epsilon * max$8(1.0, abs$5(self.y), abs$5(y)) && abs$5(self.z - z) <= epsilon * max$8(1.0, abs$5(self.z), abs$5(z)) && abs$5(self.w - w) <= epsilon * max$8(1.0, abs$5(self.w), abs$5(w));
              }
              strictEquals(other) {
                return this.x === other.x && this.y === other.y && this.z === other.z && this.w === other.w;
              }
              strictEquals4f(x, y, z, w) {
                return this.x === x && this.y === y && this.z === z && this.w === w;
              }
              lerp(to, ratio) {
                const self = this;
                const x = self.x;
                const y = self.y;
                const z = self.z;
                const w = self.w;
                self.x = x + ratio * (to.x - x);
                self.y = y + ratio * (to.y - y);
                self.z = z + ratio * (to.z - z);
                self.w = w + ratio * (to.w - w);
                return self;
              }
              toString() {
                return `(${this.x}, ${this.y}, ${this.z}, ${this.w})`;
              }
              clampf(minInclusive, maxInclusive) {
                const self = this;
                self.x = clamp(self.x, minInclusive.x, maxInclusive.x);
                self.y = clamp(self.y, minInclusive.y, maxInclusive.y);
                self.z = clamp(self.z, minInclusive.z, maxInclusive.z);
                self.w = clamp(self.w, minInclusive.w, maxInclusive.w);
                return self;
              }
              add(other) {
                const self = this;
                self.x += other.x;
                self.y += other.y;
                self.z += other.z;
                self.w += other.w;
                return self;
              }
              add4f(x, y, z, w) {
                const self = this;
                self.x += x;
                self.y += y;
                self.z += z;
                self.w += w;
                return self;
              }
              subtract(other) {
                const self = this;
                self.x -= other.x;
                self.y -= other.y;
                self.z -= other.z;
                self.w -= other.w;
                return self;
              }
              subtract4f(x, y, z, w) {
                const self = this;
                self.x -= x;
                self.y -= y;
                self.z -= z;
                self.w -= w;
                return self;
              }
              multiplyScalar(scalar) {
                const self = this;
                self.x *= scalar;
                self.y *= scalar;
                self.z *= scalar;
                self.w *= scalar;
                return self;
              }
              multiply(other) {
                const self = this;
                self.x *= other.x;
                self.y *= other.y;
                self.z *= other.z;
                self.w *= other.w;
                return self;
              }
              multiply4f(x, y, z, w) {
                const self = this;
                self.x *= x;
                self.y *= y;
                self.z *= z;
                self.w *= w;
                return self;
              }
              divide(other) {
                const self = this;
                self.x /= other.x;
                self.y /= other.y;
                self.z /= other.z;
                self.w /= other.w;
                return self;
              }
              divide4f(x, y, z, w) {
                const self = this;
                self.x /= x;
                self.y /= y;
                self.z /= z;
                self.w /= w;
                return self;
              }
              negative() {
                const self = this;
                self.x = -self.x;
                self.y = -self.y;
                self.z = -self.z;
                self.w = -self.w;
                return self;
              }
              dot(vector) {
                const self = this;
                return self.x * vector.x + self.y * vector.y + self.z * vector.z + self.w * vector.w;
              }
              cross(vector) {
                const self = this;
                const {
                  x: ax,
                  y: ay,
                  z: az
                } = self;
                const {
                  x: bx,
                  y: by,
                  z: bz
                } = vector;
                self.x = ay * bz - az * by;
                self.y = az * bx - ax * bz;
                self.z = ax * by - ay * bx;
                return self;
              }
              length() {
                const self = this;
                const x = self.x;
                const y = self.y;
                const z = self.z;
                const w = self.w;
                return sqrt$5(x * x + y * y + z * z + w * w);
              }
              lengthSqr() {
                const self = this;
                const x = self.x;
                const y = self.y;
                const z = self.z;
                const w = self.w;
                return x * x + y * y + z * z + w * w;
              }
              normalize() {
                const self = this;
                const x = self.x;
                const y = self.y;
                const z = self.z;
                const w = self.w;
                let len = x * x + y * y + z * z + w * w;
                if (len > 0) {
                  len = 1 / sqrt$5(len);
                  self.x = x * len;
                  self.y = y * len;
                  self.z = z * len;
                  self.w = w * len;
                }
                return self;
              }
              scale(scalar) {
                const self = this;
                self.x *= scalar;
                self.y *= scalar;
                self.z *= scalar;
                self.w *= scalar;
                return self;
              }
              transformMat4(matrix) {
                const self = this;
                const x = self.x;
                const y = self.y;
                const z = self.z;
                const w = self.w;
                self.x = matrix.m00 * x + matrix.m04 * y + matrix.m08 * z + matrix.m12 * w;
                self.y = matrix.m01 * x + matrix.m05 * y + matrix.m09 * z + matrix.m13 * w;
                self.z = matrix.m02 * x + matrix.m06 * y + matrix.m10 * z + matrix.m14 * w;
                self.w = matrix.m03 * x + matrix.m07 * y + matrix.m11 * z + matrix.m15 * w;
                return self;
              }
            } exports("U", Vec4);
            Vec4.ZERO = freezeVec4(0, 0, 0, 0);
            Vec4.ONE = freezeVec4(1, 1, 1, 1);
            Vec4.NEG_ONE = freezeVec4(-1, -1, -1, -1);
            Vec4.UNIT_X = freezeVec4(1, 0, 0, 0);
            Vec4.UNIT_Y = freezeVec4(0, 1, 0, 0);
            Vec4.UNIT_Z = freezeVec4(0, 0, 1, 0);
            Vec4.UNIT_W = freezeVec4(0, 0, 0, 1);
            CCClass.fastDefine('cc.Vec4', Vec4, {
              x: 0,
              y: 0,
              z: 0,
              w: 0
            });
            legacyCC.Vec4 = Vec4;
            function v4(x, y, z, w) {
              return new Vec4(x, y, z, w);
            }
            legacyCC.v4 = v4;

            var _class$7;
            const abs$4 = Math.abs;
            const max$7 = Math.max;
            const min$4 = Math.min;
            const PI$2 = Math.PI;
            const acos$3 = Math.acos;
            const sin$3 = Math.sin;
            const cos$4 = Math.cos;
            const sqrt$4 = Math.sqrt;
            const ceil$1 = Math.ceil;
            const floor$1 = Math.floor;
            const round$1 = Math.round;
            function freezeVec3(x, y, z) {
              return Object.freeze(new Vec3(x, y, z));
            }
            class Vec3 extends ValueType {
              static zero(out) {
                out.x = 0;
                out.y = 0;
                out.z = 0;
                return out;
              }
              static clone(a) {
                return new Vec3(a.x, a.y, a.z);
              }
              static copy(out, a) {
                out.x = a.x;
                out.y = a.y;
                out.z = a.z;
                return out;
              }
              static set(out, x, y, z) {
                out.x = x;
                out.y = y;
                out.z = z;
                return out;
              }
              static add(out, a, b) {
                out.x = a.x + b.x;
                out.y = a.y + b.y;
                out.z = a.z + b.z;
                return out;
              }
              static subtract(out, a, b) {
                out.x = a.x - b.x;
                out.y = a.y - b.y;
                out.z = a.z - b.z;
                return out;
              }
              static multiply(out, a, b) {
                out.x = a.x * b.x;
                out.y = a.y * b.y;
                out.z = a.z * b.z;
                return out;
              }
              static divide(out, a, b) {
                out.x = a.x / b.x;
                out.y = a.y / b.y;
                out.z = a.z / b.z;
                return out;
              }
              static ceil(out, a) {
                out.x = ceil$1(a.x);
                out.y = ceil$1(a.y);
                out.z = ceil$1(a.z);
                return out;
              }
              static floor(out, a) {
                out.x = floor$1(a.x);
                out.y = floor$1(a.y);
                out.z = floor$1(a.z);
                return out;
              }
              static min(out, a, b) {
                out.x = min$4(a.x, b.x);
                out.y = min$4(a.y, b.y);
                out.z = min$4(a.z, b.z);
                return out;
              }
              static max(out, a, b) {
                out.x = max$7(a.x, b.x);
                out.y = max$7(a.y, b.y);
                out.z = max$7(a.z, b.z);
                return out;
              }
              static round(out, a) {
                out.x = round$1(a.x);
                out.y = round$1(a.y);
                out.z = round$1(a.z);
                return out;
              }
              static multiplyScalar(out, a, b) {
                out.x = a.x * b;
                out.y = a.y * b;
                out.z = a.z * b;
                return out;
              }
              static scaleAndAdd(out, a, b, scale) {
                out.x = a.x + b.x * scale;
                out.y = a.y + b.y * scale;
                out.z = a.z + b.z * scale;
                return out;
              }
              static distance(a, b) {
                const x = b.x - a.x;
                const y = b.y - a.y;
                const z = b.z - a.z;
                return sqrt$4(x * x + y * y + z * z);
              }
              static squaredDistance(a, b) {
                const x = b.x - a.x;
                const y = b.y - a.y;
                const z = b.z - a.z;
                return x * x + y * y + z * z;
              }
              static len(a) {
                const x = a.x;
                const y = a.y;
                const z = a.z;
                return sqrt$4(x * x + y * y + z * z);
              }
              static lengthSqr(a) {
                const x = a.x;
                const y = a.y;
                const z = a.z;
                return x * x + y * y + z * z;
              }
              static negate(out, a) {
                out.x = -a.x;
                out.y = -a.y;
                out.z = -a.z;
                return out;
              }
              static invert(out, a) {
                out.x = 1.0 / a.x;
                out.y = 1.0 / a.y;
                out.z = 1.0 / a.z;
                return out;
              }
              static invertSafe(out, a) {
                const x = a.x;
                const y = a.y;
                const z = a.z;
                if (abs$4(x) < EPSILON) {
                  out.x = 0;
                } else {
                  out.x = 1.0 / x;
                }
                if (abs$4(y) < EPSILON) {
                  out.y = 0;
                } else {
                  out.y = 1.0 / y;
                }
                if (abs$4(z) < EPSILON) {
                  out.z = 0;
                } else {
                  out.z = 1.0 / z;
                }
                return out;
              }
              static normalize(out, a) {
                const x = a.x;
                const y = a.y;
                const z = a.z;
                let len = x * x + y * y + z * z;
                if (len > 0) {
                  len = 1 / sqrt$4(len);
                  out.x = x * len;
                  out.y = y * len;
                  out.z = z * len;
                } else {
                  out.x = 0;
                  out.y = 0;
                  out.z = 0;
                }
                return out;
              }
              static dot(a, b) {
                return a.x * b.x + a.y * b.y + a.z * b.z;
              }
              static cross(out, a, b) {
                const {
                  x: ax,
                  y: ay,
                  z: az
                } = a;
                const {
                  x: bx,
                  y: by,
                  z: bz
                } = b;
                out.x = ay * bz - az * by;
                out.y = az * bx - ax * bz;
                out.z = ax * by - ay * bx;
                return out;
              }
              static lerp(out, a, b, t) {
                out.x = a.x + t * (b.x - a.x);
                out.y = a.y + t * (b.y - a.y);
                out.z = a.z + t * (b.z - a.z);
                return out;
              }
              static random(out, scale) {
                scale = scale || 1.0;
                const phi = random() * 2.0 * PI$2;
                const cosTheta = random() * 2 - 1;
                const sinTheta = sqrt$4(1 - cosTheta * cosTheta);
                out.x = sinTheta * cos$4(phi) * scale;
                out.y = sinTheta * sin$3(phi) * scale;
                out.z = cosTheta * scale;
                return out;
              }
              static transformMat4(out, a, m) {
                const x = a.x;
                const y = a.y;
                const z = a.z;
                let rhw = m.m03 * x + m.m07 * y + m.m11 * z + m.m15;
                rhw = rhw ? 1 / rhw : 1;
                out.x = (m.m00 * x + m.m04 * y + m.m08 * z + m.m12) * rhw;
                out.y = (m.m01 * x + m.m05 * y + m.m09 * z + m.m13) * rhw;
                out.z = (m.m02 * x + m.m06 * y + m.m10 * z + m.m14) * rhw;
                return out;
              }
              static transformMat4Normal(out, a, m) {
                const x = a.x;
                const y = a.y;
                const z = a.z;
                let rhw = m.m03 * x + m.m07 * y + m.m11 * z;
                rhw = rhw ? 1 / rhw : 1;
                out.x = (m.m00 * x + m.m04 * y + m.m08 * z) * rhw;
                out.y = (m.m01 * x + m.m05 * y + m.m09 * z) * rhw;
                out.z = (m.m02 * x + m.m06 * y + m.m10 * z) * rhw;
                return out;
              }
              static transformMat3(out, a, m) {
                const x = a.x;
                const y = a.y;
                const z = a.z;
                out.x = x * m.m00 + y * m.m03 + z * m.m06;
                out.y = x * m.m01 + y * m.m04 + z * m.m07;
                out.z = x * m.m02 + y * m.m05 + z * m.m08;
                return out;
              }
              static transformAffine(out, v, m) {
                const x = v.x;
                const y = v.y;
                const z = v.z;
                out.x = m.m00 * x + m.m04 * y + m.m08 * z + m.m12;
                out.y = m.m01 * x + m.m05 * y + m.m09 * z + m.m13;
                out.z = m.m02 * x + m.m06 * y + m.m10 * z + m.m14;
                return out;
              }
              static transformQuat(out, a, q) {
                const ix = q.w * a.x + q.y * a.z - q.z * a.y;
                const iy = q.w * a.y + q.z * a.x - q.x * a.z;
                const iz = q.w * a.z + q.x * a.y - q.y * a.x;
                const iw = -q.x * a.x - q.y * a.y - q.z * a.z;
                out.x = ix * q.w + iw * -q.x + iy * -q.z - iz * -q.y;
                out.y = iy * q.w + iw * -q.y + iz * -q.x - ix * -q.z;
                out.z = iz * q.w + iw * -q.z + ix * -q.y - iy * -q.x;
                return out;
              }
              static transformRTS(out, a, r, t, s) {
                const x = a.x * s.x;
                const y = a.y * s.y;
                const z = a.z * s.z;
                const ix = r.w * x + r.y * z - r.z * y;
                const iy = r.w * y + r.z * x - r.x * z;
                const iz = r.w * z + r.x * y - r.y * x;
                const iw = -r.x * x - r.y * y - r.z * z;
                out.x = ix * r.w + iw * -r.x + iy * -r.z - iz * -r.y + t.x;
                out.y = iy * r.w + iw * -r.y + iz * -r.x - ix * -r.z + t.y;
                out.z = iz * r.w + iw * -r.z + ix * -r.y - iy * -r.x + t.z;
                return out;
              }
              static transformInverseRTS(out, a, r, t, s) {
                const x = a.x - t.x;
                const y = a.y - t.y;
                const z = a.z - t.z;
                const ix = r.w * x - r.y * z + r.z * y;
                const iy = r.w * y - r.z * x + r.x * z;
                const iz = r.w * z - r.x * y + r.y * x;
                const iw = r.x * x + r.y * y + r.z * z;
                out.x = (ix * r.w + iw * r.x + iy * r.z - iz * r.y) / s.x;
                out.y = (iy * r.w + iw * r.y + iz * r.x - ix * r.z) / s.y;
                out.z = (iz * r.w + iw * r.z + ix * r.y - iy * r.x) / s.z;
                return out;
              }
              static rotateX(out, v, o, a) {
                const x = v.x - o.x;
                const y = v.y - o.y;
                const z = v.z - o.z;
                const c = cos$4(a);
                const s = sin$3(a);
                const rx = x;
                const ry = y * c - z * s;
                const rz = y * s + z * c;
                out.x = rx + o.x;
                out.y = ry + o.y;
                out.z = rz + o.z;
                return out;
              }
              static rotateY(out, v, o, a) {
                const x = v.x - o.x;
                const y = v.y - o.y;
                const z = v.z - o.z;
                const c = cos$4(a);
                const s = sin$3(a);
                const rx = z * s + x * c;
                const ry = y;
                const rz = z * c - x * s;
                out.x = rx + o.x;
                out.y = ry + o.y;
                out.z = rz + o.z;
                return out;
              }
              static rotateZ(out, v, o, a) {
                const x = v.x - o.x;
                const y = v.y - o.y;
                const z = v.z - o.z;
                const c = cos$4(a);
                const s = sin$3(a);
                const rx = x * c - y * s;
                const ry = x * s + y * c;
                const rz = z;
                out.x = rx + o.x;
                out.y = ry + o.y;
                out.z = rz + o.z;
                return out;
              }
              static rotateN(out, v, o, n, a) {
                const x = v.x - o.x;
                const y = v.y - o.y;
                const z = v.z - o.z;
                const nx = n.x;
                const ny = n.y;
                const nz = n.z;
                const c = cos$4(a);
                const s = sin$3(a);
                const rx = x * (nx * nx * (1.0 - c) + c) + y * (nx * ny * (1.0 - c) - nz * s) + z * (nx * nz * (1.0 - c) + ny * s);
                const ry = x * (nx * ny * (1.0 - c) + nz * s) + y * (ny * ny * (1.0 - c) + c) + z * (ny * nz * (1.0 - c) - nx * s);
                const rz = x * (nx * nz * (1.0 - c) - ny * s) + y * (ny * nz * (1.0 - c) + nx * s) + z * (nz * nz * (1.0 - c) + c);
                out.x = rx + o.x;
                out.y = ry + o.y;
                out.z = rz + o.z;
                return out;
              }
              static toArray(out, v, ofs = 0) {
                out[ofs + 0] = v.x;
                out[ofs + 1] = v.y;
                out[ofs + 2] = v.z;
                return out;
              }
              static fromArray(out, arr, ofs = 0) {
                out.x = arr[ofs + 0];
                out.y = arr[ofs + 1];
                out.z = arr[ofs + 2];
                return out;
              }
              static strictEquals(a, b) {
                return a.x === b.x && a.y === b.y && a.z === b.z;
              }
              static equals(a, b, epsilon = EPSILON) {
                const {
                  x: a0,
                  y: a1,
                  z: a2
                } = a;
                const {
                  x: b0,
                  y: b1,
                  z: b2
                } = b;
                return abs$4(a0 - b0) <= epsilon * max$7(1.0, abs$4(a0), abs$4(b0)) && abs$4(a1 - b1) <= epsilon * max$7(1.0, abs$4(a1), abs$4(b1)) && abs$4(a2 - b2) <= epsilon * max$7(1.0, abs$4(a2), abs$4(b2));
              }
              static angle(a, b) {
                const magSqr1 = a.x * a.x + a.y * a.y + a.z * a.z;
                const magSqr2 = b.x * b.x + b.y * b.y + b.z * b.z;
                if (magSqr1 === 0 || magSqr2 === 0) {
                  return 0.0;
                }
                const dot = a.x * b.x + a.y * b.y + a.z * b.z;
                let cosine = dot / sqrt$4(magSqr1 * magSqr2);
                cosine = clamp(cosine, -1, 1.0);
                return acos$3(cosine);
              }
              static projectOnPlane(out, a, n) {
                return Vec3.subtract(out, a, Vec3.project(out, a, n));
              }
              static project(out, a, b) {
                const sqrLen = Vec3.lengthSqr(b);
                if (sqrLen < 0.000001) {
                  return Vec3.set(out, 0, 0, 0);
                } else {
                  return Vec3.multiplyScalar(out, b, Vec3.dot(a, b) / sqrLen);
                }
              }
              static moveTowards(out, current, target, maxStep) {
                const deltaX = target.x - current.x;
                const deltaY = target.y - current.y;
                const deltaZ = target.z - current.z;
                const distanceSqr = deltaX * deltaX + deltaY * deltaY + deltaZ * deltaZ;
                if (distanceSqr === 0 || maxStep >= 0 && distanceSqr < maxStep * maxStep) {
                  out.x = target.x;
                  out.y = target.y;
                  out.z = target.z;
                  return out;
                }
                const distance = sqrt$4(distanceSqr);
                const scale = maxStep / distance;
                out.x = current.x + deltaX * scale;
                out.y = current.y + deltaY * scale;
                out.z = current.z + deltaZ * scale;
                return out;
              }
              static generateOrthogonal(out, n) {
                const {
                  x,
                  y,
                  z
                } = n;
                const absX = abs$4(x);
                const absY = abs$4(y);
                const absZ = abs$4(z);
                if (absX < absY && absX < absZ) {
                  Vec3.set(out, 0.0, z, -y);
                } else if (absY < absZ) {
                  Vec3.set(out, z, 0.0, -x);
                } else {
                  Vec3.set(out, y, -x, 0.0);
                }
                return Vec3.normalize(out, out);
              }
              constructor(x, y, z) {
                super();
                if (typeof x === 'object') {
                  this.x = x.x;
                  this.y = x.y;
                  this.z = x.z;
                } else {
                  this.x = x || 0;
                  this.y = y || 0;
                  this.z = z || 0;
                }
              }
              clone() {
                return new Vec3(this.x, this.y, this.z);
              }
              set(x, y, z) {
                if (typeof x === 'object') {
                  this.x = x.x;
                  this.y = x.y;
                  this.z = x.z;
                } else {
                  this.x = x || 0;
                  this.y = y || 0;
                  this.z = z || 0;
                }
                return this;
              }
              equals(other, epsilon = EPSILON) {
                return abs$4(this.x - other.x) <= epsilon && abs$4(this.y - other.y) <= epsilon && abs$4(this.z - other.z) <= epsilon;
              }
              equals3f(x, y, z, epsilon = EPSILON) {
                return abs$4(this.x - x) <= epsilon && abs$4(this.y - y) <= epsilon && abs$4(this.z - z) <= epsilon;
              }
              strictEquals(other) {
                return this.x === other.x && this.y === other.y && this.z === other.z;
              }
              strictEquals3f(x, y, z) {
                return this.x === x && this.y === y && this.z === z;
              }
              toString() {
                return `(${this.x}, ${this.y}, ${this.z})`;
              }
              lerp(to, ratio) {
                this.x += ratio * (to.x - this.x);
                this.y += ratio * (to.y - this.y);
                this.z += ratio * (to.z - this.z);
                return this;
              }
              add(other) {
                this.x += other.x;
                this.y += other.y;
                this.z += other.z;
                return this;
              }
              add3f(x, y, z) {
                this.x += x;
                this.y += y;
                this.z += z;
                return this;
              }
              subtract(other) {
                this.x -= other.x;
                this.y -= other.y;
                this.z -= other.z;
                return this;
              }
              subtract3f(x, y, z) {
                this.x -= x;
                this.y -= y;
                this.z -= z;
                return this;
              }
              multiplyScalar(scalar) {
                if (typeof scalar === 'object') {
                  warnID(16357);
                }
                this.x *= scalar;
                this.y *= scalar;
                this.z *= scalar;
                return this;
              }
              multiply(other) {
                if (typeof other !== 'object') {
                  warnID(16358);
                }
                this.x *= other.x;
                this.y *= other.y;
                this.z *= other.z;
                return this;
              }
              multiply3f(x, y, z) {
                this.x *= x;
                this.y *= y;
                this.z *= z;
                return this;
              }
              divide(other) {
                this.x /= other.x;
                this.y /= other.y;
                this.z /= other.z;
                return this;
              }
              divide3f(x, y, z) {
                this.x /= x;
                this.y /= y;
                this.z /= z;
                return this;
              }
              negative() {
                this.x = -this.x;
                this.y = -this.y;
                this.z = -this.z;
                return this;
              }
              clampf(minInclusive, maxInclusive) {
                this.x = clamp(this.x, minInclusive.x, maxInclusive.x);
                this.y = clamp(this.y, minInclusive.y, maxInclusive.y);
                this.z = clamp(this.z, minInclusive.z, maxInclusive.z);
                return this;
              }
              dot(other) {
                return this.x * other.x + this.y * other.y + this.z * other.z;
              }
              cross(other) {
                const {
                  x: ax,
                  y: ay,
                  z: az
                } = this;
                const {
                  x: bx,
                  y: by,
                  z: bz
                } = other;
                this.x = ay * bz - az * by;
                this.y = az * bx - ax * bz;
                this.z = ax * by - ay * bx;
                return this;
              }
              length() {
                const self = this;
                return sqrt$4(self.x * self.x + self.y * self.y + self.z * self.z);
              }
              lengthSqr() {
                const self = this;
                return self.x * self.x + self.y * self.y + self.z * self.z;
              }
              normalize() {
                const self = this;
                const x = self.x;
                const y = self.y;
                const z = self.z;
                let len = x * x + y * y + z * z;
                if (len > 0) {
                  len = 1 / sqrt$4(len);
                  self.x = x * len;
                  self.y = y * len;
                  self.z = z * len;
                }
                return self;
              }
              transformMat4(matrix) {
                const self = this;
                const x = self.x;
                const y = self.y;
                const z = self.z;
                let rhw = matrix.m03 * x + matrix.m07 * y + matrix.m11 * z + matrix.m15;
                rhw = rhw ? 1 / rhw : 1;
                self.x = (matrix.m00 * x + matrix.m04 * y + matrix.m08 * z + matrix.m12) * rhw;
                self.y = (matrix.m01 * x + matrix.m05 * y + matrix.m09 * z + matrix.m13) * rhw;
                self.z = (matrix.m02 * x + matrix.m06 * y + matrix.m10 * z + matrix.m14) * rhw;
                return self;
              }
              toVec2() {
                return new legacyCC.Vec2(this.x, this.y);
              }
            } exports("g", Vec3);
            _class$7 = Vec3;
            Vec3.UNIT_X = freezeVec3(1, 0, 0);
            Vec3.UNIT_Y = freezeVec3(0, 1, 0);
            Vec3.UNIT_Z = freezeVec3(0, 0, 1);
            Vec3.RIGHT = freezeVec3(1, 0, 0);
            Vec3.UP = freezeVec3(0, 1, 0);
            Vec3.FORWARD = freezeVec3(0, 0, -1);
            Vec3.ZERO = freezeVec3(0, 0, 0);
            Vec3.ONE = freezeVec3(1, 1, 1);
            Vec3.NEG_ONE = freezeVec3(-1, -1, -1);
            Vec3.slerp = (() => {
              const cacheV1 = new _class$7();
              const cacheV2 = new _class$7();
              const cacheV3 = new _class$7();
              return (out, from, to, t) => {
                const EPSILON = 1e-5;
                const lenFrom = _class$7.len(from);
                const lenTo = _class$7.len(to);
                if (lenFrom < EPSILON || lenTo < EPSILON) {
                  return _class$7.lerp(out, from, to, t);
                }
                const lenLerped = lerp(lenFrom, lenTo, t);
                const dot = _class$7.dot(from, to) / (lenFrom * lenTo);
                if (dot > 1.0 - EPSILON) {
                  return _class$7.lerp(out, from, to, t);
                } else if (dot < -1 + EPSILON) {
                  const fromNormalized = _class$7.multiplyScalar(cacheV1, from, 1.0 / lenFrom);
                  const axis = _class$7.generateOrthogonal(cacheV2, fromNormalized);
                  const angle = PI$2 * t;
                  rotateAxisAngle(cacheV3, fromNormalized, axis, angle);
                  _class$7.multiplyScalar(out, cacheV3, lenLerped);
                  return out;
                } else {
                  const dotClamped = dot;
                  const theta = acos$3(dotClamped) * t;
                  const fromNormalized = _class$7.multiplyScalar(cacheV1, from, 1.0 / lenFrom);
                  const toNormalized = _class$7.multiplyScalar(cacheV2, to, 1.0 / lenTo);
                  _class$7.scaleAndAdd(cacheV3, toNormalized, fromNormalized, -dotClamped);
                  _class$7.normalize(cacheV3, cacheV3);
                  _class$7.multiplyScalar(cacheV3, cacheV3, sin$3(theta));
                  _class$7.scaleAndAdd(cacheV3, cacheV3, fromNormalized, cos$4(theta));
                  _class$7.multiplyScalar(out, cacheV3, lenLerped);
                  return out;
                }
              };
            })();
            Vec3.signedAngle = (() => {
              const cacheCross = new _class$7();
              return (a, b, normal) => {
                const angle = _class$7.angle(a, b);
                const cross = _class$7.cross(cacheCross, a, b);
                const dot = _class$7.dot(cross, normal);
                return dot < 0 ? -angle : angle;
              };
            })();
            CCClass.fastDefine('cc.Vec3', Vec3, {
              x: 0,
              y: 0,
              z: 0
            });
            legacyCC.Vec3 = Vec3;
            function v3(x, y, z) {
              return new Vec3(x, y, z);
            }
            const rotateAxisAngle = (() => {
              const cacheQ = {
                x: 0.0,
                y: 0.0,
                z: 0.0,
                w: 0.0
              };
              return (out, input, axis, angle) => {
                const rad = angle * 0.5;
                const s = sin$3(rad);
                cacheQ.x = s * axis.x;
                cacheQ.y = s * axis.y;
                cacheQ.z = s * axis.z;
                cacheQ.w = cos$4(rad);
                Vec3.transformQuat(out, input, cacheQ);
                return out;
              };
            })();
            legacyCC.v3 = v3;

            const toFloat = 1 / 255;
            const R_INDEX = 0;
            const G_INDEX = 1;
            const B_INDEX = 2;
            const A_INDEX = 3;
            const mathAbs$3 = Math.abs;
            const mathMax$1 = Math.max;
            function freezeColor(r, g, b, a) {
              return Object.freeze(new Color(r, g, b, a));
            }
            class Color extends ValueType {
              static clone(a) {
                const out = new Color();
                out.r = a.r;
                out.g = a.g;
                out.b = a.b;
                out.a = a.a;
                return out;
              }
              static copy(out, a) {
                out.r = a.r;
                out.g = a.g;
                out.b = a.b;
                out.a = a.a;
                return out;
              }
              static set(out, r, g, b, a) {
                out.r = r;
                out.g = g;
                out.b = b;
                out.a = a;
                return out;
              }
              static toVec4(color, out) {
                const sourceData = color._data;
                out = out !== undefined ? out : new Vec4();
                out.x = sourceData[R_INDEX] * toFloat;
                out.y = sourceData[G_INDEX] * toFloat;
                out.z = sourceData[B_INDEX] * toFloat;
                out.w = sourceData[A_INDEX] * toFloat;
                return out;
              }
              static fromVec4(value, out) {
                out = out === undefined ? new Color() : out;
                const outData = out._data;
                outData[R_INDEX] = value.x / toFloat;
                outData[G_INDEX] = value.y / toFloat;
                outData[B_INDEX] = value.z / toFloat;
                outData[A_INDEX] = value.w / toFloat;
                return out;
              }
              static fromHEX(out, hex) {
                let hexNumber;
                if (typeof hex === 'string') {
                  hex = hex[0] === '#' ? hex.substring(1) : hex;
                  if (hex.length === 6) {
                    hex += 'FF';
                  } else if (hex.length === 3) {
                    hex = `${hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2]}FF`;
                  } else if (hex.length === 4) {
                    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
                  }
                  hexNumber = Number(`0x${hex}`);
                } else {
                  if (hex < 0x1000000) {
                    hex = (hex << 8) + 0xff;
                  }
                  hexNumber = hex;
                }
                out.r = hexNumber >>> 24;
                out.g = (hexNumber & 0x00ff0000) >>> 16;
                out.b = (hexNumber & 0x0000ff00) >>> 8;
                out.a = hexNumber & 0x000000ff;
                return out;
              }
              static add(out, a, b) {
                out.r = a.r + b.r;
                out.g = a.g + b.g;
                out.b = a.b + b.b;
                out.a = a.a + b.a;
                return out;
              }
              static subtract(out, a, b) {
                out.r = a.r - b.r;
                out.g = a.g - b.g;
                out.b = a.b - b.b;
                out.a = a.a - b.a;
                return out;
              }
              static multiply(out, a, b) {
                out.r = a.r * b.r;
                out.g = a.g * b.g;
                out.b = a.b * b.b;
                out.a = a.a * b.a;
                return out;
              }
              static divide(out, a, b) {
                out.r = a.r / b.r;
                out.g = a.g / b.g;
                out.b = a.b / b.b;
                out.a = a.a / b.a;
                return out;
              }
              static scale(out, a, b) {
                out.r = a.r * b;
                out.g = a.g * b;
                out.b = a.b * b;
                out.a = a.a * b;
                return out;
              }
              static lerp(out, from, to, ratio) {
                const fromR = from.r;
                const fromG = from.g;
                const fromB = from.b;
                const fromA = from.a;
                out.r = fromR + (to.r - fromR) * ratio;
                out.g = fromG + (to.g - fromG) * ratio;
                out.b = fromB + (to.b - fromB) * ratio;
                out.a = fromA + (to.a - fromA) * ratio;
                return out;
              }
              static toArray(out, a, ofs = 0) {
                const scale = a instanceof Color || a.a > 1 ? 1 / 255 : 1;
                out[ofs + 0] = a.r * scale;
                out[ofs + 1] = a.g * scale;
                out[ofs + 2] = a.b * scale;
                out[ofs + 3] = a.a * scale;
                return out;
              }
              static fromArray(arr, out, ofs = 0) {
                out.r = arr[ofs + 0] * 255;
                out.g = arr[ofs + 1] * 255;
                out.b = arr[ofs + 2] * 255;
                out.a = arr[ofs + 3] * 255;
                return out;
              }
              static fromUint32(out, uint32) {
                uint32 >>>= 0;
                out.r = uint32 & 0xff;
                out.g = uint32 >> 8 & 0xff;
                out.b = uint32 >> 16 & 0xff;
                out.a = uint32 >> 24 & 0xff;
                return out;
              }
              static toUint32(color) {
                return (color.a << 24 | color.b << 16 | color.g << 8 | color.r) >>> 0;
              }
              static strictEquals(a, b) {
                return a.r === b.r && a.g === b.g && a.b === b.b && a.a === b.a;
              }
              static equals(a, b, epsilon = EPSILON) {
                const hasInf = mathAbs$3(a.r) === Infinity || mathAbs$3(a.g) === Infinity || mathAbs$3(a.b) === Infinity || mathAbs$3(a.a) === Infinity;
                return !hasInf && mathAbs$3(a.r - b.r) <= epsilon * mathMax$1(1.0, mathAbs$3(a.r), mathAbs$3(b.r)) && mathAbs$3(a.g - b.g) <= epsilon * mathMax$1(1.0, mathAbs$3(a.g), mathAbs$3(b.g)) && mathAbs$3(a.b - b.b) <= epsilon * mathMax$1(1.0, mathAbs$3(a.b), mathAbs$3(b.b)) && mathAbs$3(a.a - b.a) <= epsilon * mathMax$1(1.0, mathAbs$3(a.a), mathAbs$3(b.a));
              }
              static hex(a) {
                return (a.r * 255 << 24 | a.g * 255 << 16 | a.b * 255 << 8 | a.a * 255) >>> 0;
              }
              get r() {
                return this._data[R_INDEX];
              }
              set r(red) {
                this._data[R_INDEX] = red;
              }
              get g() {
                return this._data[G_INDEX];
              }
              set g(green) {
                this._data[G_INDEX] = green;
              }
              get b() {
                return this._data[B_INDEX];
              }
              set b(blue) {
                this._data[B_INDEX] = blue;
              }
              get a() {
                return this._data[A_INDEX];
              }
              set a(alpha) {
                this._data[A_INDEX] = alpha;
              }
              get x() {
                return this._data[R_INDEX] * toFloat;
              }
              set x(value) {
                this._data[R_INDEX] = value * 255;
              }
              get y() {
                return this._data[G_INDEX] * toFloat;
              }
              set y(value) {
                this._data[G_INDEX] = value * 255;
              }
              get z() {
                return this._data[B_INDEX] * toFloat;
              }
              set z(value) {
                this._data[B_INDEX] = value * 255;
              }
              get w() {
                return this._data[A_INDEX] * toFloat;
              }
              set w(value) {
                this._data[A_INDEX] = value * 255;
              }
              constructor(r, g, b, a) {
                super();
                this._data = new Uint8ClampedArray(4);
                if (typeof r === 'string') {
                  this.fromHEX(r);
                } else if (g !== undefined) {
                  this.set(r, g, b, a);
                } else {
                  this.set(r);
                }
              }
              clone() {
                const ret = new Color();
                ret._data.set(this._data);
                return ret;
              }
              equals(other) {
                const otherColor = other;
                const thisData = this._data;
                return other && thisData[R_INDEX] === otherColor.r && thisData[G_INDEX] === otherColor.g && thisData[B_INDEX] === otherColor.b && thisData[A_INDEX] === otherColor.a;
              }
              lerp(to, ratio) {
                Color.lerp(this, this, to, ratio);
                return this;
              }
              toString() {
                return `rgba(${this.r.toFixed()}, ${this.g.toFixed()}, ${this.b.toFixed()}, ${this.a.toFixed()})`;
              }
              toCSS(opt = 'rgba') {
                if (opt === 'rgba') {
                  return `rgba(${this.r},${this.g},${this.b},${(this.a * toFloat).toFixed(2)})`;
                } else if (opt === 'rgb') {
                  return `rgb(${this.r},${this.g},${this.b})`;
                } else {
                  return `#${this.toHEX(opt)}`;
                }
              }
              fromHEX(hex) {
                let hexNumber;
                if (typeof hex === 'string') {
                  hex = hex[0] === '#' ? hex.substring(1) : hex;
                  if (hex.length === 6) {
                    hex += 'FF';
                  } else if (hex.length === 3) {
                    hex = `${hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2]}FF`;
                  } else if (hex.length === 4) {
                    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
                  }
                  hexNumber = Number(`0x${hex}`);
                } else {
                  if (hex < 0x1000000) {
                    hex = (hex << 8) + 0xff;
                  }
                  hexNumber = hex;
                }
                this.r = hexNumber >>> 24;
                this.g = (hexNumber & 0x00ff0000) >>> 16;
                this.b = (hexNumber & 0x0000ff00) >>> 8;
                this.a = hexNumber & 0x000000ff;
                return this;
              }
              toHEX(fmt = '#rrggbb') {
                const thisData = this._data;
                const prefix = '0';
                const hex = [(thisData[R_INDEX] < 16 ? prefix : '') + thisData[R_INDEX].toString(16), (thisData[G_INDEX] < 16 ? prefix : '') + thisData[G_INDEX].toString(16), (thisData[B_INDEX] < 16 ? prefix : '') + thisData[B_INDEX].toString(16)];
                if (fmt === '#rgb') {
                  hex[0] = hex[0][0];
                  hex[1] = hex[1][0];
                  hex[2] = hex[2][0];
                } else if (fmt === '#rrggbbaa') {
                  hex.push((thisData[A_INDEX] < 16 ? prefix : '') + thisData[A_INDEX].toString(16));
                }
                return hex.join('');
              }
              toRGBValue() {
                return this._data[B_INDEX] << 16 | this._data[G_INDEX] << 8 | this._data[R_INDEX];
              }
              fromHSV(h, s, v) {
                let r = 0;
                let g = 0;
                let b = 0;
                if (s === 0) {
                  r = g = b = v;
                } else if (v === 0) {
                  r = g = b = 0;
                } else {
                  if (h === 1) {
                    h = 0;
                  }
                  h *= 6;
                  const i = Math.floor(h);
                  const f = h - i;
                  const p = v * (1 - s);
                  const q = v * (1 - s * f);
                  const t = v * (1 - s * (1 - f));
                  switch (i) {
                    default:
                      assertIsTrue(false);
                    case 0:
                      r = v;
                      g = t;
                      b = p;
                      break;
                    case 1:
                      r = q;
                      g = v;
                      b = p;
                      break;
                    case 2:
                      r = p;
                      g = v;
                      b = t;
                      break;
                    case 3:
                      r = p;
                      g = q;
                      b = v;
                      break;
                    case 4:
                      r = t;
                      g = p;
                      b = v;
                      break;
                    case 5:
                      r = v;
                      g = p;
                      b = q;
                      break;
                  }
                }
                const thisData = this._data;
                thisData[R_INDEX] = r * 255;
                thisData[G_INDEX] = g * 255;
                thisData[B_INDEX] = b * 255;
                return this;
              }
              toHSV() {
                const r = this._data[R_INDEX] * toFloat;
                const g = this._data[G_INDEX] * toFloat;
                const b = this._data[B_INDEX] * toFloat;
                const hsv = {
                  h: 0,
                  s: 0,
                  v: 0
                };
                const max = Math.max(r, g, b);
                const min = Math.min(r, g, b);
                let delta = 0;
                hsv.v = max;
                hsv.s = max ? (max - min) / max : 0;
                if (!hsv.s) {
                  hsv.h = 0;
                } else {
                  delta = max - min;
                  if (r === max) {
                    hsv.h = (g - b) / delta;
                  } else if (g === max) {
                    hsv.h = 2 + (b - r) / delta;
                  } else {
                    hsv.h = 4 + (r - g) / delta;
                  }
                  hsv.h /= 6;
                  if (hsv.h < 0) {
                    hsv.h += 1.0;
                  }
                }
                return hsv;
              }
              set(r, g, b, a) {
                const thisData = this._data;
                if (typeof r === 'object') {
                  const other = r;
                  if (other._data) {
                    thisData.set(other._data);
                  } else {
                    var _other$r, _other$g, _other$b, _other$a;
                    thisData[R_INDEX] = (_other$r = other.r) !== null && _other$r !== undefined ? _other$r : 0;
                    thisData[G_INDEX] = (_other$g = other.g) !== null && _other$g !== undefined ? _other$g : 0;
                    thisData[B_INDEX] = (_other$b = other.b) !== null && _other$b !== undefined ? _other$b : 0;
                    thisData[A_INDEX] = (_other$a = other.a) !== null && _other$a !== undefined ? _other$a : 255;
                  }
                } else {
                  thisData[R_INDEX] = r !== null && r !== undefined ? r : 0;
                  thisData[G_INDEX] = g !== null && g !== undefined ? g : 0;
                  thisData[B_INDEX] = b !== null && b !== undefined ? b : 0;
                  thisData[A_INDEX] = a !== null && a !== undefined ? a : 255;
                }
                return this;
              }
              multiply(other) {
                const thisData = this._data;
                thisData[R_INDEX] *= other.r / 255;
                thisData[G_INDEX] *= other.g / 255;
                thisData[B_INDEX] *= other.b / 255;
                thisData[A_INDEX] *= other.a / 255;
                return this;
              }
              getModifiableProperties() {
                return ['r', 'g', 'b', 'a'];
              }
            } exports("C", Color);
            Color.WHITE = freezeColor(255, 255, 255, 255);
            Color.GRAY = freezeColor(127, 127, 127, 255);
            Color.BLACK = freezeColor(0, 0, 0, 255);
            Color.TRANSPARENT = freezeColor(0, 0, 0, 0);
            Color.RED = freezeColor(255, 0, 0, 255);
            Color.GREEN = freezeColor(0, 255, 0, 255);
            Color.BLUE = freezeColor(0, 0, 255, 255);
            Color.CYAN = freezeColor(0, 255, 255, 255);
            Color.MAGENTA = freezeColor(255, 0, 255, 255);
            Color.YELLOW = freezeColor(255, 255, 0, 255);
            CCClass.fastDefine('cc.Color', Color, {
              r: 0,
              g: 0,
              b: 0,
              a: 255
            });
            legacyCC.Color = Color;
            function color(r, g, b, a) {
              return new Color(r, g, b, a);
            }
            legacyCC.color = color;
            function clampVec3(val, min, max) {
              if (min > max) {
                const temp = min;
                min = max;
                max = temp;
              }
              return val < min ? min : val > max ? max : val;
            }
            function floorVec3(val) {
              const temp = val.clone();
              temp.x = Math.floor(val.x);
              temp.y = Math.floor(val.y);
              temp.z = Math.floor(val.z);
              return temp;
            }
            function stepVec3(a, b) {
              if (a < b) {
                return b;
              } else {
                return a;
              }
            }
            function packRGBE(rgb) {
              const maxComp = Math.max(Math.max(rgb.x, rgb.y), rgb.z);
              let e = 128.0;
              if (maxComp > 0.0001) {
                e = Math.log(maxComp) / Math.log(1.1);
                e = Math.ceil(e);
                e = clamp(e + 128.0, 0.0, 255.0);
              }
              const sc = 1.0 / 1.1 ** (e - 128.0);
              const encode = clampVec3(rgb.multiplyScalar(sc), new Vec3(0.0, 0.0, 0.0), new Vec3(1.0, 1.0, 1.0));
              encode.multiplyScalar(255.0);
              const encode_rounded = floorVec3(encode).add(stepVec3(encode.subtract(floorVec3(encode)), new Vec3(0.5, 0.5, 0.5)));
              return new Vec4(encode_rounded.x / 255.0, encode_rounded.y / 255.0, encode_rounded.z / 255.0, e / 255.0);
            }

            var _class$6;
            const abs$3 = Math.abs;
            const max$6 = Math.max;
            class Mat3 extends ValueType {
              static clone(a) {
                return new Mat3(a.m00, a.m01, a.m02, a.m03, a.m04, a.m05, a.m06, a.m07, a.m08);
              }
              static copy(out, a) {
                out.m00 = a.m00;
                out.m01 = a.m01;
                out.m02 = a.m02;
                out.m03 = a.m03;
                out.m04 = a.m04;
                out.m05 = a.m05;
                out.m06 = a.m06;
                out.m07 = a.m07;
                out.m08 = a.m08;
                return out;
              }
              static set(out, m00, m01, m02, m03, m04, m05, m06, m07, m08) {
                out.m00 = m00;
                out.m01 = m01;
                out.m02 = m02;
                out.m03 = m03;
                out.m04 = m04;
                out.m05 = m05;
                out.m06 = m06;
                out.m07 = m07;
                out.m08 = m08;
                return out;
              }
              static identity(out) {
                out.m00 = 1;
                out.m01 = 0;
                out.m02 = 0;
                out.m03 = 0;
                out.m04 = 1;
                out.m05 = 0;
                out.m06 = 0;
                out.m07 = 0;
                out.m08 = 1;
                return out;
              }
              static transpose(out, a) {
                if (out === a) {
                  const a01 = a.m01;
                  const a02 = a.m02;
                  const a12 = a.m05;
                  out.m01 = a.m03;
                  out.m02 = a.m06;
                  out.m03 = a01;
                  out.m05 = a.m07;
                  out.m06 = a02;
                  out.m07 = a12;
                } else {
                  out.m00 = a.m00;
                  out.m01 = a.m03;
                  out.m02 = a.m06;
                  out.m03 = a.m01;
                  out.m04 = a.m04;
                  out.m05 = a.m07;
                  out.m06 = a.m02;
                  out.m07 = a.m05;
                  out.m08 = a.m08;
                }
                return out;
              }
              static invert(out, a) {
                const a00 = a.m00;
                const a01 = a.m01;
                const a02 = a.m02;
                const a10 = a.m03;
                const a11 = a.m04;
                const a12 = a.m05;
                const a20 = a.m06;
                const a21 = a.m07;
                const a22 = a.m08;
                const b01 = a22 * a11 - a12 * a21;
                const b11 = -a22 * a10 + a12 * a20;
                const b21 = a21 * a10 - a11 * a20;
                let det = a00 * b01 + a01 * b11 + a02 * b21;
                if (det === 0) {
                  Mat3.set(out, 0, 0, 0, 0, 0, 0, 0, 0, 0);
                  return out;
                }
                det = 1.0 / det;
                out.m00 = b01 * det;
                out.m01 = (-a22 * a01 + a02 * a21) * det;
                out.m02 = (a12 * a01 - a02 * a11) * det;
                out.m03 = b11 * det;
                out.m04 = (a22 * a00 - a02 * a20) * det;
                out.m05 = (-a12 * a00 + a02 * a10) * det;
                out.m06 = b21 * det;
                out.m07 = (-a21 * a00 + a01 * a20) * det;
                out.m08 = (a11 * a00 - a01 * a10) * det;
                return out;
              }
              static determinant(a) {
                const a00 = a.m00;
                const a01 = a.m01;
                const a02 = a.m02;
                const a10 = a.m03;
                const a11 = a.m04;
                const a12 = a.m05;
                const a20 = a.m06;
                const a21 = a.m07;
                const a22 = a.m08;
                return a00 * (a22 * a11 - a12 * a21) + a01 * (-a22 * a10 + a12 * a20) + a02 * (a21 * a10 - a11 * a20);
              }
              static multiply(out, a, b) {
                const a00 = a.m00;
                const a01 = a.m01;
                const a02 = a.m02;
                const a10 = a.m03;
                const a11 = a.m04;
                const a12 = a.m05;
                const a20 = a.m06;
                const a21 = a.m07;
                const a22 = a.m08;
                const b00 = b.m00;
                const b01 = b.m01;
                const b02 = b.m02;
                const b10 = b.m03;
                const b11 = b.m04;
                const b12 = b.m05;
                const b20 = b.m06;
                const b21 = b.m07;
                const b22 = b.m08;
                out.m00 = b00 * a00 + b01 * a10 + b02 * a20;
                out.m01 = b00 * a01 + b01 * a11 + b02 * a21;
                out.m02 = b00 * a02 + b01 * a12 + b02 * a22;
                out.m03 = b10 * a00 + b11 * a10 + b12 * a20;
                out.m04 = b10 * a01 + b11 * a11 + b12 * a21;
                out.m05 = b10 * a02 + b11 * a12 + b12 * a22;
                out.m06 = b20 * a00 + b21 * a10 + b22 * a20;
                out.m07 = b20 * a01 + b21 * a11 + b22 * a21;
                out.m08 = b20 * a02 + b21 * a12 + b22 * a22;
                return out;
              }
              static multiplyMat4(out, a, b) {
                const a00 = a.m00;
                const a01 = a.m01;
                const a02 = a.m02;
                const a10 = a.m03;
                const a11 = a.m04;
                const a12 = a.m05;
                const a20 = a.m06;
                const a21 = a.m07;
                const a22 = a.m08;
                const b00 = b.m00;
                const b01 = b.m01;
                const b02 = b.m02;
                const b10 = b.m04;
                const b11 = b.m05;
                const b12 = b.m06;
                const b20 = b.m08;
                const b21 = b.m09;
                const b22 = b.m10;
                out.m00 = b00 * a00 + b01 * a10 + b02 * a20;
                out.m01 = b00 * a01 + b01 * a11 + b02 * a21;
                out.m02 = b00 * a02 + b01 * a12 + b02 * a22;
                out.m03 = b10 * a00 + b11 * a10 + b12 * a20;
                out.m04 = b10 * a01 + b11 * a11 + b12 * a21;
                out.m05 = b10 * a02 + b11 * a12 + b12 * a22;
                out.m06 = b20 * a00 + b21 * a10 + b22 * a20;
                out.m07 = b20 * a01 + b21 * a11 + b22 * a21;
                out.m08 = b20 * a02 + b21 * a12 + b22 * a22;
                return out;
              }
              static transform(out, a, v) {
                this.translate(out, a, v);
              }
              static translate(out, a, v) {
                const a00 = a.m00;
                const a01 = a.m01;
                const a02 = a.m02;
                const a10 = a.m03;
                const a11 = a.m04;
                const a12 = a.m05;
                const a20 = a.m06;
                const a21 = a.m07;
                const a22 = a.m08;
                const x = v.x;
                const y = v.y;
                out.m00 = a00;
                out.m01 = a01;
                out.m02 = a02;
                out.m03 = a10;
                out.m04 = a11;
                out.m05 = a12;
                out.m06 = x * a00 + y * a10 + a20;
                out.m07 = x * a01 + y * a11 + a21;
                out.m08 = x * a02 + y * a12 + a22;
                return out;
              }
              static scale(out, a, v) {
                const x = v.x;
                const y = v.y;
                out.m00 = x * a.m00;
                out.m01 = x * a.m01;
                out.m02 = x * a.m02;
                out.m03 = y * a.m03;
                out.m04 = y * a.m04;
                out.m05 = y * a.m05;
                out.m06 = a.m06;
                out.m07 = a.m07;
                out.m08 = a.m08;
                return out;
              }
              static rotate(out, a, rad) {
                const a00 = a.m00;
                const a01 = a.m01;
                const a02 = a.m02;
                const a10 = a.m03;
                const a11 = a.m04;
                const a12 = a.m05;
                const a20 = a.m06;
                const a21 = a.m07;
                const a22 = a.m08;
                const s = Math.sin(rad);
                const c = Math.cos(rad);
                out.m00 = c * a00 + s * a10;
                out.m01 = c * a01 + s * a11;
                out.m02 = c * a02 + s * a12;
                out.m03 = c * a10 - s * a00;
                out.m04 = c * a11 - s * a01;
                out.m05 = c * a12 - s * a02;
                out.m06 = a20;
                out.m07 = a21;
                out.m08 = a22;
                return out;
              }
              static fromMat4(out, a) {
                out.m00 = a.m00;
                out.m01 = a.m01;
                out.m02 = a.m02;
                out.m03 = a.m04;
                out.m04 = a.m05;
                out.m05 = a.m06;
                out.m06 = a.m08;
                out.m07 = a.m09;
                out.m08 = a.m10;
                return out;
              }
              static fromViewUp(out, view, up) {
                if (Vec3.lengthSqr(view) < EPSILON * EPSILON) {
                  Mat3.identity(out);
                  return out;
                }
                up = up || Vec3.UNIT_Y;
                Vec3.normalize(v3_1$2, Vec3.cross(v3_1$2, up, view));
                if (Vec3.lengthSqr(v3_1$2) < EPSILON * EPSILON) {
                  Mat3.identity(out);
                  return out;
                }
                Vec3.cross(v3_2, view, v3_1$2);
                Mat3.set(out, v3_1$2.x, v3_1$2.y, v3_1$2.z, v3_2.x, v3_2.y, v3_2.z, view.x, view.y, view.z);
                return out;
              }
              static fromTranslation(out, v) {
                out.m00 = 1;
                out.m01 = 0;
                out.m02 = 0;
                out.m03 = 0;
                out.m04 = 1;
                out.m05 = 0;
                out.m06 = v.x;
                out.m07 = v.y;
                out.m08 = 1;
                return out;
              }
              static fromScaling(out, v) {
                out.m00 = v.x;
                out.m01 = 0;
                out.m02 = 0;
                out.m03 = 0;
                out.m04 = v.y;
                out.m05 = 0;
                out.m06 = 0;
                out.m07 = 0;
                out.m08 = 1;
                return out;
              }
              static fromRotation(out, rad) {
                const s = Math.sin(rad);
                const c = Math.cos(rad);
                out.m00 = c;
                out.m01 = s;
                out.m02 = 0;
                out.m03 = -s;
                out.m04 = c;
                out.m05 = 0;
                out.m06 = 0;
                out.m07 = 0;
                out.m08 = 1;
                return out;
              }
              static fromQuat(out, q) {
                const x = q.x;
                const y = q.y;
                const z = q.z;
                const w = q.w;
                const x2 = x + x;
                const y2 = y + y;
                const z2 = z + z;
                const xx = x * x2;
                const yx = y * x2;
                const yy = y * y2;
                const zx = z * x2;
                const zy = z * y2;
                const zz = z * z2;
                const wx = w * x2;
                const wy = w * y2;
                const wz = w * z2;
                out.m00 = 1 - yy - zz;
                out.m03 = yx - wz;
                out.m06 = zx + wy;
                out.m01 = yx + wz;
                out.m04 = 1 - xx - zz;
                out.m07 = zy - wx;
                out.m02 = zx - wy;
                out.m05 = zy + wx;
                out.m08 = 1 - xx - yy;
                return out;
              }
              static inverseTransposeMat4(out, a) {
                const a00 = a.m00;
                const a01 = a.m01;
                const a02 = a.m02;
                const a03 = a.m03;
                const a10 = a.m04;
                const a11 = a.m05;
                const a12 = a.m06;
                const a13 = a.m07;
                const a20 = a.m08;
                const a21 = a.m09;
                const a22 = a.m10;
                const a23 = a.m11;
                const a30 = a.m12;
                const a31 = a.m13;
                const a32 = a.m14;
                const a33 = a.m15;
                const b00 = a00 * a11 - a01 * a10;
                const b01 = a00 * a12 - a02 * a10;
                const b02 = a00 * a13 - a03 * a10;
                const b03 = a01 * a12 - a02 * a11;
                const b04 = a01 * a13 - a03 * a11;
                const b05 = a02 * a13 - a03 * a12;
                const b06 = a20 * a31 - a21 * a30;
                const b07 = a20 * a32 - a22 * a30;
                const b08 = a20 * a33 - a23 * a30;
                const b09 = a21 * a32 - a22 * a31;
                const b10 = a21 * a33 - a23 * a31;
                const b11 = a22 * a33 - a23 * a32;
                let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
                if (!det) {
                  return null;
                }
                det = 1.0 / det;
                out.m00 = (a11 * b11 - a12 * b10 + a13 * b09) * det;
                out.m01 = (a12 * b08 - a10 * b11 - a13 * b07) * det;
                out.m02 = (a10 * b10 - a11 * b08 + a13 * b06) * det;
                out.m03 = (a02 * b10 - a01 * b11 - a03 * b09) * det;
                out.m04 = (a00 * b11 - a02 * b08 + a03 * b07) * det;
                out.m05 = (a01 * b08 - a00 * b10 - a03 * b06) * det;
                out.m06 = (a31 * b05 - a32 * b04 + a33 * b03) * det;
                out.m07 = (a32 * b02 - a30 * b05 - a33 * b01) * det;
                out.m08 = (a30 * b04 - a31 * b02 + a33 * b00) * det;
                return out;
              }
              static toArray(out, m, ofs = 0) {
                out[ofs + 0] = m.m00;
                out[ofs + 1] = m.m01;
                out[ofs + 2] = m.m02;
                out[ofs + 3] = m.m03;
                out[ofs + 4] = m.m04;
                out[ofs + 5] = m.m05;
                out[ofs + 6] = m.m06;
                out[ofs + 7] = m.m07;
                out[ofs + 8] = m.m08;
                return out;
              }
              static fromArray(out, arr, ofs = 0) {
                out.m00 = arr[ofs + 0];
                out.m01 = arr[ofs + 1];
                out.m02 = arr[ofs + 2];
                out.m03 = arr[ofs + 3];
                out.m04 = arr[ofs + 4];
                out.m05 = arr[ofs + 5];
                out.m06 = arr[ofs + 6];
                out.m07 = arr[ofs + 7];
                out.m08 = arr[ofs + 8];
                return out;
              }
              static add(out, a, b) {
                out.m00 = a.m00 + b.m00;
                out.m01 = a.m01 + b.m01;
                out.m02 = a.m02 + b.m02;
                out.m03 = a.m03 + b.m03;
                out.m04 = a.m04 + b.m04;
                out.m05 = a.m05 + b.m05;
                out.m06 = a.m06 + b.m06;
                out.m07 = a.m07 + b.m07;
                out.m08 = a.m08 + b.m08;
                return out;
              }
              static subtract(out, a, b) {
                out.m00 = a.m00 - b.m00;
                out.m01 = a.m01 - b.m01;
                out.m02 = a.m02 - b.m02;
                out.m03 = a.m03 - b.m03;
                out.m04 = a.m04 - b.m04;
                out.m05 = a.m05 - b.m05;
                out.m06 = a.m06 - b.m06;
                out.m07 = a.m07 - b.m07;
                out.m08 = a.m08 - b.m08;
                return out;
              }
              static multiplyScalar(out, a, b) {
                out.m00 = a.m00 * b;
                out.m01 = a.m01 * b;
                out.m02 = a.m02 * b;
                out.m03 = a.m03 * b;
                out.m04 = a.m04 * b;
                out.m05 = a.m05 * b;
                out.m06 = a.m06 * b;
                out.m07 = a.m07 * b;
                out.m08 = a.m08 * b;
                return out;
              }
              static multiplyScalarAndAdd(out, a, b, scale) {
                out.m00 = b.m00 * scale + a.m00;
                out.m01 = b.m01 * scale + a.m01;
                out.m02 = b.m02 * scale + a.m02;
                out.m03 = b.m03 * scale + a.m03;
                out.m04 = b.m04 * scale + a.m04;
                out.m05 = b.m05 * scale + a.m05;
                out.m06 = b.m06 * scale + a.m06;
                out.m07 = b.m07 * scale + a.m07;
                out.m08 = b.m08 * scale + a.m08;
                return out;
              }
              static strictEquals(a, b) {
                return a.m00 === b.m00 && a.m01 === b.m01 && a.m02 === b.m02 && a.m03 === b.m03 && a.m04 === b.m04 && a.m05 === b.m05 && a.m06 === b.m06 && a.m07 === b.m07 && a.m08 === b.m08;
              }
              static equals(a, b, epsilon = EPSILON) {
                return abs$3(a.m00 - b.m00) <= epsilon * max$6(1.0, abs$3(a.m00), abs$3(b.m00)) && abs$3(a.m01 - b.m01) <= epsilon * max$6(1.0, abs$3(a.m01), abs$3(b.m01)) && abs$3(a.m02 - b.m02) <= epsilon * max$6(1.0, abs$3(a.m02), abs$3(b.m02)) && abs$3(a.m03 - b.m03) <= epsilon * max$6(1.0, abs$3(a.m03), abs$3(b.m03)) && abs$3(a.m04 - b.m04) <= epsilon * max$6(1.0, abs$3(a.m04), abs$3(b.m04)) && abs$3(a.m05 - b.m05) <= epsilon * max$6(1.0, abs$3(a.m05), abs$3(b.m05)) && abs$3(a.m06 - b.m06) <= epsilon * max$6(1.0, abs$3(a.m06), abs$3(b.m06)) && abs$3(a.m07 - b.m07) <= epsilon * max$6(1.0, abs$3(a.m07), abs$3(b.m07)) && abs$3(a.m08 - b.m08) <= epsilon * max$6(1.0, abs$3(a.m08), abs$3(b.m08));
              }
              static toEuler(matrix, v) {
                const a00 = matrix.m00;
                const a01 = matrix.m01;
                matrix.m02;
                const a10 = matrix.m03;
                const a11 = matrix.m04;
                matrix.m05;
                const a20 = matrix.m06;
                const a21 = matrix.m07;
                const a22 = matrix.m08;
                if (a21 < 0.999) {
                  if (a21 > -0.999) {
                    v.x = Math.asin(-a21);
                    v.y = Math.atan2(a20, a22);
                    v.z = Math.atan2(a01, a11);
                    return true;
                  } else {
                    v.x = HALF_PI;
                    v.y = Math.atan2(a10, a00);
                    v.z = 0.0;
                    return false;
                  }
                } else {
                  v.x = -HALF_PI;
                  v.y = Math.atan2(-a10, a00);
                  v.z = 0.0;
                  return false;
                }
              }
              constructor(m00 = 1, m01 = 0, m02 = 0, m03 = 0, m04 = 1, m05 = 0, m06 = 0, m07 = 0, m08 = 1) {
                super();
                const self = this;
                if (typeof m00 === 'object') {
                  self.m00 = m00.m00;
                  self.m01 = m00.m01;
                  self.m02 = m00.m02;
                  self.m03 = m00.m03;
                  self.m04 = m00.m04;
                  self.m05 = m00.m05;
                  self.m06 = m00.m06;
                  self.m07 = m00.m07;
                  self.m08 = m00.m08;
                } else {
                  self.m00 = m00;
                  self.m01 = m01;
                  self.m02 = m02;
                  self.m03 = m03;
                  self.m04 = m04;
                  self.m05 = m05;
                  self.m06 = m06;
                  self.m07 = m07;
                  self.m08 = m08;
                }
              }
              clone() {
                return new Mat3(this);
              }
              set(m00 = 1, m01 = 0, m02 = 0, m03 = 0, m04 = 1, m05 = 0, m06 = 0, m07 = 0, m08 = 1) {
                const self = this;
                if (typeof m00 === 'object') {
                  self.m00 = m00.m00;
                  self.m01 = m00.m01;
                  self.m02 = m00.m02;
                  self.m03 = m00.m03;
                  self.m04 = m00.m04;
                  self.m05 = m00.m05;
                  self.m06 = m00.m06;
                  self.m07 = m00.m07;
                  self.m08 = m00.m08;
                } else {
                  self.m00 = m00;
                  self.m01 = m01;
                  self.m02 = m02;
                  self.m03 = m03;
                  self.m04 = m04;
                  self.m05 = m05;
                  self.m06 = m06;
                  self.m07 = m07;
                  self.m08 = m08;
                }
                return self;
              }
              equals(other, epsilon = EPSILON) {
                return Mat3.equals(this, other, epsilon);
              }
              strictEquals(other) {
                return Mat3.strictEquals(this, other);
              }
              toString() {
                const t = this;
                return `[\n${t.m00}, ${t.m01}, ${t.m02},\n${t.m03}, ${t.m04}, ${t.m05},\n${t.m06}, ${t.m07}, ${t.m08}\n` + `]`;
              }
              identity() {
                return Mat3.identity(this);
              }
              transpose() {
                const self = this;
                const a01 = self.m01;
                const a02 = self.m02;
                const a12 = self.m05;
                self.m01 = self.m03;
                self.m02 = self.m06;
                self.m03 = a01;
                self.m05 = self.m07;
                self.m06 = a02;
                self.m07 = a12;
                return self;
              }
              invert() {
                return Mat3.invert(this, this);
              }
              determinant() {
                return Mat3.determinant(this);
              }
              add(mat) {
                const self = this;
                self.m00 += mat.m00;
                self.m01 += mat.m01;
                self.m02 += mat.m02;
                self.m03 += mat.m03;
                self.m04 += mat.m04;
                self.m05 += mat.m05;
                self.m06 += mat.m06;
                self.m07 += mat.m07;
                self.m08 += mat.m08;
                return self;
              }
              subtract(mat) {
                const self = this;
                self.m00 -= mat.m00;
                self.m01 -= mat.m01;
                self.m02 -= mat.m02;
                self.m03 -= mat.m03;
                self.m04 -= mat.m04;
                self.m05 -= mat.m05;
                self.m06 -= mat.m06;
                self.m07 -= mat.m07;
                self.m08 -= mat.m08;
                return self;
              }
              multiply(mat) {
                return Mat3.multiply(this, this, mat);
              }
              multiplyScalar(scalar) {
                const self = this;
                self.m00 *= scalar;
                self.m01 *= scalar;
                self.m02 *= scalar;
                self.m03 *= scalar;
                self.m04 *= scalar;
                self.m05 *= scalar;
                self.m06 *= scalar;
                self.m07 *= scalar;
                self.m08 *= scalar;
                return self;
              }
              scale(vec) {
                const x = vec.x;
                const y = vec.y;
                const self = this;
                self.m00 *= x;
                self.m01 *= x;
                self.m02 *= x;
                self.m03 *= y;
                self.m04 *= y;
                self.m05 *= y;
                return self;
              }
              rotate(rad) {
                const self = this;
                const a00 = self.m00;
                const a01 = self.m01;
                const a02 = self.m02;
                const a10 = self.m03;
                const a11 = self.m04;
                const a12 = self.m05;
                const a20 = self.m06;
                const a21 = self.m07;
                const a22 = self.m08;
                const s = Math.sin(rad);
                const c = Math.cos(rad);
                self.m00 = c * a00 + s * a10;
                self.m01 = c * a01 + s * a11;
                self.m02 = c * a02 + s * a12;
                self.m03 = c * a10 - s * a00;
                self.m04 = c * a11 - s * a01;
                self.m05 = c * a12 - s * a02;
                self.m06 = a20;
                self.m07 = a21;
                self.m08 = a22;
                return self;
              }
              fromQuat(q) {
                const x = q.x;
                const y = q.y;
                const z = q.z;
                const w = q.w;
                const x2 = x + x;
                const y2 = y + y;
                const z2 = z + z;
                const xx = x * x2;
                const yx = y * x2;
                const yy = y * y2;
                const zx = z * x2;
                const zy = z * y2;
                const zz = z * z2;
                const wx = w * x2;
                const wy = w * y2;
                const wz = w * z2;
                const self = this;
                self.m00 = 1 - yy - zz;
                self.m03 = yx - wz;
                self.m06 = zx + wy;
                self.m01 = yx + wz;
                self.m04 = 1 - xx - zz;
                self.m07 = zy - wx;
                self.m02 = zx - wy;
                self.m05 = zy + wx;
                self.m08 = 1 - xx - yy;
                return self;
              }
            } exports("Z", Mat3);
            _class$6 = Mat3;
            Mat3.IDENTITY = Object.freeze(new _class$6());
            const v3_1$2 = new Vec3();
            const v3_2 = new Vec3();
            CCClass.fastDefine('cc.Mat3', Mat3, {
              m00: 1,
              m01: 0,
              m02: 0,
              m03: 0,
              m04: 1,
              m05: 0,
              m06: 0,
              m07: 0,
              m08: 1
            });
            legacyCC.Mat3 = Mat3;

            var _class$5;
            const abs$2 = Math.abs;
            const max$5 = Math.max;
            const min$3 = Math.min;
            const PI$1 = Math.PI;
            const acos$2 = Math.acos;
            const sin$2 = Math.sin;
            const cos$3 = Math.cos;
            const sqrt$3 = Math.sqrt;
            const atan2$1 = Math.atan2;
            const asin = Math.asin;
            const sign = Math.sign;
            class Quat extends ValueType {
              static clone(a) {
                return new Quat(a.x, a.y, a.z, a.w);
              }
              static copy(out, a) {
                out.x = a.x;
                out.y = a.y;
                out.z = a.z;
                out.w = a.w;
                return out;
              }
              static set(out, x, y, z, w) {
                out.x = x;
                out.y = y;
                out.z = z;
                out.w = w;
                return out;
              }
              static identity(out) {
                out.x = 0;
                out.y = 0;
                out.z = 0;
                out.w = 1;
                return out;
              }
              static rotationTo(out, a, b) {
                const dot = Vec3.dot(a, b);
                if (dot < -0.999999) {
                  Vec3.cross(v3_1$1, Vec3.UNIT_X, a);
                  if (v3_1$1.length() < 0.000001) {
                    Vec3.cross(v3_1$1, Vec3.UNIT_Y, a);
                  }
                  Vec3.normalize(v3_1$1, v3_1$1);
                  Quat.fromAxisAngle(out, v3_1$1, PI$1);
                  return out;
                } else if (dot > 0.999999) {
                  out.x = 0;
                  out.y = 0;
                  out.z = 0;
                  out.w = 1;
                  return out;
                } else {
                  Vec3.cross(v3_1$1, a, b);
                  out.x = v3_1$1.x;
                  out.y = v3_1$1.y;
                  out.z = v3_1$1.z;
                  out.w = 1 + dot;
                  return Quat.normalize(out, out);
                }
              }
              static getAxisAngle(outAxis, q) {
                const rad = acos$2(q.w) * 2.0;
                const s = sin$2(rad / 2.0);
                if (s !== 0.0) {
                  outAxis.x = q.x / s;
                  outAxis.y = q.y / s;
                  outAxis.z = q.z / s;
                } else {
                  outAxis.x = 1;
                  outAxis.y = 0;
                  outAxis.z = 0;
                }
                return rad;
              }
              static multiply(out, a, b) {
                const x = a.x * b.w + a.w * b.x + a.y * b.z - a.z * b.y;
                const y = a.y * b.w + a.w * b.y + a.z * b.x - a.x * b.z;
                const z = a.z * b.w + a.w * b.z + a.x * b.y - a.y * b.x;
                const w = a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z;
                out.x = x;
                out.y = y;
                out.z = z;
                out.w = w;
                return out;
              }
              static multiplyScalar(out, a, b) {
                out.x = a.x * b;
                out.y = a.y * b;
                out.z = a.z * b;
                out.w = a.w * b;
                return out;
              }
              static scaleAndAdd(out, a, b, scale) {
                out.x = a.x + b.x * scale;
                out.y = a.y + b.y * scale;
                out.z = a.z + b.z * scale;
                out.w = a.w + b.w * scale;
                return out;
              }
              static rotateX(out, a, rad) {
                rad *= 0.5;
                const bx = sin$2(rad);
                const bw = cos$3(rad);
                const {
                  x,
                  y,
                  z,
                  w
                } = a;
                out.x = x * bw + w * bx;
                out.y = y * bw + z * bx;
                out.z = z * bw - y * bx;
                out.w = w * bw - x * bx;
                return out;
              }
              static rotateY(out, a, rad) {
                rad *= 0.5;
                const by = sin$2(rad);
                const bw = cos$3(rad);
                const {
                  x,
                  y,
                  z,
                  w
                } = a;
                out.x = x * bw - z * by;
                out.y = y * bw + w * by;
                out.z = z * bw + x * by;
                out.w = w * bw - y * by;
                return out;
              }
              static rotateZ(out, a, rad) {
                rad *= 0.5;
                const bz = sin$2(rad);
                const bw = cos$3(rad);
                const {
                  x,
                  y,
                  z,
                  w
                } = a;
                out.x = x * bw + y * bz;
                out.y = y * bw - x * bz;
                out.z = z * bw + w * bz;
                out.w = w * bw - z * bz;
                return out;
              }
              static rotateAround(out, rot, axis, rad) {
                Quat.invert(qt_1, rot);
                Vec3.transformQuat(v3_1$1, axis, qt_1);
                Quat.fromAxisAngle(qt_1, v3_1$1, rad);
                Quat.multiply(out, rot, qt_1);
                return out;
              }
              static rotateAroundLocal(out, rot, axis, rad) {
                Quat.fromAxisAngle(qt_1, axis, rad);
                Quat.multiply(out, rot, qt_1);
                return out;
              }
              static calculateW(out, a) {
                out.x = a.x;
                out.y = a.y;
                out.z = a.z;
                out.w = sqrt$3(abs$2(1.0 - a.x * a.x - a.y * a.y - a.z * a.z));
                return out;
              }
              static dot(a, b) {
                return a.x * b.x + a.y * b.y + a.z * b.z + a.w * b.w;
              }
              static lerp(out, a, b, t) {
                out.x = a.x + t * (b.x - a.x);
                out.y = a.y + t * (b.y - a.y);
                out.z = a.z + t * (b.z - a.z);
                out.w = a.w + t * (b.w - a.w);
                return out;
              }
              static slerp(out, a, b, t) {
                let scale0 = 0;
                let scale1 = 0;
                let bx = b.x;
                let by = b.y;
                let bz = b.z;
                let bw = b.w;
                let cosom = a.x * b.x + a.y * b.y + a.z * b.z + a.w * b.w;
                if (cosom < 0.0) {
                  cosom = -cosom;
                  bx = -bx;
                  by = -by;
                  bz = -bz;
                  bw = -bw;
                }
                if (1.0 - cosom > 0.000001) {
                  const omega = acos$2(cosom);
                  const sinom = sin$2(omega);
                  scale0 = sin$2((1.0 - t) * omega) / sinom;
                  scale1 = sin$2(t * omega) / sinom;
                } else {
                  scale0 = 1.0 - t;
                  scale1 = t;
                }
                out.x = scale0 * a.x + scale1 * bx;
                out.y = scale0 * a.y + scale1 * by;
                out.z = scale0 * a.z + scale1 * bz;
                out.w = scale0 * a.w + scale1 * bw;
                return out;
              }
              static sqlerp(out, a, b, c, d, t) {
                Quat.slerp(qt_1, a, d, t);
                Quat.slerp(qt_2, b, c, t);
                Quat.slerp(out, qt_1, qt_2, 2 * t * (1 - t));
                return out;
              }
              static invert(out, a) {
                const dot = a.x * a.x + a.y * a.y + a.z * a.z + a.w * a.w;
                const invDot = dot ? 1.0 / dot : 0;
                out.x = -a.x * invDot;
                out.y = -a.y * invDot;
                out.z = -a.z * invDot;
                out.w = a.w * invDot;
                return out;
              }
              static conjugate(out, a) {
                out.x = -a.x;
                out.y = -a.y;
                out.z = -a.z;
                out.w = a.w;
                return out;
              }
              static len(a) {
                return sqrt$3(a.x * a.x + a.y * a.y + a.z * a.z + a.w * a.w);
              }
              static lengthSqr(a) {
                return a.x * a.x + a.y * a.y + a.z * a.z + a.w * a.w;
              }
              static normalize(out, a) {
                let len = a.x * a.x + a.y * a.y + a.z * a.z + a.w * a.w;
                if (len > 0) {
                  len = 1 / sqrt$3(len);
                  out.x = a.x * len;
                  out.y = a.y * len;
                  out.z = a.z * len;
                  out.w = a.w * len;
                } else {
                  out.x = 0;
                  out.y = 0;
                  out.z = 0;
                  out.w = 0;
                }
                return out;
              }
              static fromAxes(out, xAxis, yAxis, zAxis) {
                Mat3.set(m3_1$1, xAxis.x, xAxis.y, xAxis.z, yAxis.x, yAxis.y, yAxis.z, zAxis.x, zAxis.y, zAxis.z);
                return Quat.normalize(out, Quat.fromMat3(out, m3_1$1));
              }
              static fromViewUp(out, view, up) {
                Mat3.fromViewUp(m3_1$1, view, up);
                return Quat.normalize(out, Quat.fromMat3(out, m3_1$1));
              }
              static fromAxisAngle(out, axis, rad) {
                rad *= 0.5;
                const s = sin$2(rad);
                out.x = s * axis.x;
                out.y = s * axis.y;
                out.z = s * axis.z;
                out.w = cos$3(rad);
                return out;
              }
              static fromMat3(out, m) {
                const {
                  m00,
                  m01,
                  m02,
                  m03: m10,
                  m04: m11,
                  m05: m12,
                  m06: m20,
                  m07: m21,
                  m08: m22
                } = m;
                const fourXSquaredMinus1 = m00 - m11 - m22;
                const fourYSquaredMinus1 = m11 - m00 - m22;
                const fourZSquaredMinus1 = m22 - m00 - m11;
                const fourWSquaredMinus1 = m00 + m11 + m22;
                let biggestIndex = 0;
                let fourBiggestSquaredMinus1 = fourWSquaredMinus1;
                if (fourXSquaredMinus1 > fourBiggestSquaredMinus1) {
                  fourBiggestSquaredMinus1 = fourXSquaredMinus1;
                  biggestIndex = 1;
                }
                if (fourYSquaredMinus1 > fourBiggestSquaredMinus1) {
                  fourBiggestSquaredMinus1 = fourYSquaredMinus1;
                  biggestIndex = 2;
                }
                if (fourZSquaredMinus1 > fourBiggestSquaredMinus1) {
                  fourBiggestSquaredMinus1 = fourZSquaredMinus1;
                  biggestIndex = 3;
                }
                const biggestVal = sqrt$3(fourBiggestSquaredMinus1 + 1) * 0.5;
                const mult = 0.25 / biggestVal;
                switch (biggestIndex) {
                  case 0:
                    out.w = biggestVal;
                    out.x = (m12 - m21) * mult;
                    out.y = (m20 - m02) * mult;
                    out.z = (m01 - m10) * mult;
                    break;
                  case 1:
                    out.w = (m12 - m21) * mult;
                    out.x = biggestVal;
                    out.y = (m01 + m10) * mult;
                    out.z = (m20 + m02) * mult;
                    break;
                  case 2:
                    out.w = (m20 - m02) * mult;
                    out.x = (m01 + m10) * mult;
                    out.y = biggestVal;
                    out.z = (m12 + m21) * mult;
                    break;
                  case 3:
                    out.w = (m01 - m10) * mult;
                    out.x = (m20 + m02) * mult;
                    out.y = (m12 + m21) * mult;
                    out.z = biggestVal;
                    break;
                  default:
                    out.w = 1;
                    out.x = 0;
                    out.y = 0;
                    out.z = 0;
                    break;
                }
                return out;
              }
              static fromEuler(out, x, y, z) {
                x *= halfToRad;
                y *= halfToRad;
                z *= halfToRad;
                const sx = sin$2(x);
                const cx = cos$3(x);
                const sy = sin$2(y);
                const cy = cos$3(y);
                const sz = sin$2(z);
                const cz = cos$3(z);
                out.x = sx * cy * cz + cx * sy * sz;
                out.y = cx * sy * cz + sx * cy * sz;
                out.z = cx * cy * sz - sx * sy * cz;
                out.w = cx * cy * cz - sx * sy * sz;
                return out;
              }
              static fromAngleZ(out, z) {
                z *= halfToRad;
                out.x = out.y = 0;
                out.z = sin$2(z);
                out.w = cos$3(z);
                return out;
              }
              static toAxisX(out, q) {
                const fy = 2.0 * q.y;
                const fz = 2.0 * q.z;
                out.x = 1.0 - fy * q.y - fz * q.z;
                out.y = fy * q.x + fz * q.w;
                out.z = fz * q.x - fy * q.w;
                return out;
              }
              static toAxisY(out, q) {
                const fx = 2.0 * q.x;
                const fy = 2.0 * q.y;
                const fz = 2.0 * q.z;
                out.x = fy * q.x - fz * q.w;
                out.y = 1.0 - fx * q.x - fz * q.z;
                out.z = fz * q.y + fx * q.w;
                return out;
              }
              static toAxisZ(out, q) {
                const fx = 2.0 * q.x;
                const fy = 2.0 * q.y;
                const fz = 2.0 * q.z;
                out.x = fz * q.x + fy * q.w;
                out.y = fz * q.y - fx * q.w;
                out.z = 1.0 - fx * q.x - fy * q.y;
                return out;
              }
              static toEuler(out, q, outerZ) {
                const {
                  x,
                  y,
                  z,
                  w
                } = q;
                let bank = 0;
                let heading = 0;
                let attitude = 0;
                const test = x * y + z * w;
                if (test > 0.499999) {
                  bank = 0;
                  heading = toDegree(2 * atan2$1(x, w));
                  attitude = 90;
                } else if (test < -0.499999) {
                  bank = 0;
                  heading = -toDegree(2 * atan2$1(x, w));
                  attitude = -90;
                } else {
                  const sqx = x * x;
                  const sqy = y * y;
                  const sqz = z * z;
                  bank = toDegree(atan2$1(2 * x * w - 2 * y * z, 1 - 2 * sqx - 2 * sqz));
                  heading = toDegree(atan2$1(2 * y * w - 2 * x * z, 1 - 2 * sqy - 2 * sqz));
                  attitude = toDegree(asin(2 * test));
                  if (outerZ) {
                    bank = -180 * sign(bank + 1e-6) + bank;
                    heading = -180 * sign(heading + 1e-6) + heading;
                    attitude = 180 * sign(attitude + 1e-6) - attitude;
                  }
                }
                out.x = bank;
                out.y = heading;
                out.z = attitude;
                return out;
              }
              static toEulerInYXZOrder(out, q) {
                Mat3.fromQuat(m3_1$1, q);
                Mat3.toEuler(m3_1$1, out);
                out.x = toDegree(out.x);
                out.y = toDegree(out.y);
                out.z = toDegree(out.z);
              }
              static toArray(out, q, ofs = 0) {
                out[ofs + 0] = q.x;
                out[ofs + 1] = q.y;
                out[ofs + 2] = q.z;
                out[ofs + 3] = q.w;
                return out;
              }
              static fromArray(out, arr, ofs = 0) {
                out.x = arr[ofs + 0];
                out.y = arr[ofs + 1];
                out.z = arr[ofs + 2];
                out.w = arr[ofs + 3];
                return out;
              }
              static strictEquals(a, b) {
                return a.x === b.x && a.y === b.y && a.z === b.z && a.w === b.w;
              }
              static equals(a, b, epsilon = EPSILON) {
                return abs$2(a.x - b.x) <= epsilon * max$5(1.0, abs$2(a.x), abs$2(b.x)) && abs$2(a.y - b.y) <= epsilon * max$5(1.0, abs$2(a.y), abs$2(b.y)) && abs$2(a.z - b.z) <= epsilon * max$5(1.0, abs$2(a.z), abs$2(b.z)) && abs$2(a.w - b.w) <= epsilon * max$5(1.0, abs$2(a.w), abs$2(b.w));
              }
              static angle(a, b) {
                const dot = min$3(abs$2(Quat.dot(a, b)), 1.0);
                return acos$2(dot) * 2.0;
              }
              static rotateTowards(out, from, to, maxStep) {
                const angle = Quat.angle(from, to);
                if (angle === 0) {
                  out.x = to.x;
                  out.y = to.y;
                  out.z = to.z;
                  out.w = to.w;
                  return out;
                }
                const t = min$3(maxStep / toDegree(angle), 1.0);
                return Quat.slerp(out, from, to, t);
              }
              constructor(x, y, z, w) {
                super();
                if (typeof x === 'object') {
                  this.x = x.x;
                  this.y = x.y;
                  this.z = x.z;
                  this.w = x.w;
                } else {
                  this.x = x || 0;
                  this.y = y || 0;
                  this.z = z || 0;
                  this.w = w !== null && w !== undefined ? w : 1;
                }
              }
              clone() {
                return new Quat(this.x, this.y, this.z, this.w);
              }
              set(x, y, z, w) {
                if (typeof x === 'object') {
                  this.x = x.x;
                  this.y = x.y;
                  this.z = x.z;
                  this.w = x.w;
                } else {
                  this.x = x || 0;
                  this.y = y || 0;
                  this.z = z || 0;
                  this.w = w !== null && w !== undefined ? w : 1;
                }
                return this;
              }
              equals(other, epsilon = EPSILON) {
                return Quat.equals(this, other, epsilon);
              }
              strictEquals(other) {
                return other && this.x === other.x && this.y === other.y && this.z === other.z && this.w === other.w;
              }
              getEulerAngles(out) {
                return Quat.toEuler(out, this);
              }
              lerp(to, ratio) {
                const self = this;
                self.x += ratio * (to.x - self.x);
                self.y += ratio * (to.y - self.y);
                self.z += ratio * (to.z - self.z);
                self.w += ratio * (to.w - self.w);
                return self;
              }
              slerp(to, ratio) {
                return Quat.slerp(this, this, to, ratio);
              }
              length() {
                const self = this;
                const {
                  x,
                  y,
                  z,
                  w
                } = self;
                return sqrt$3(x * x + y * y + z * z + w * w);
              }
              lengthSqr() {
                const self = this;
                const {
                  x,
                  y,
                  z,
                  w
                } = self;
                return x * x + y * y + z * z + w * w;
              }
              toString() {
                return `(${this.x}, ${this.y}, ${this.z}, ${this.w})`;
              }
            } exports("a0", Quat);
            _class$5 = Quat;
            Quat.IDENTITY = Object.freeze(new _class$5());
            const qt_1 = new Quat();
            const qt_2 = new Quat();
            const v3_1$1 = new Vec3();
            const m3_1$1 = new Mat3();
            const halfToRad = 0.5 * PI$1 / 180.0;
            CCClass.fastDefine('cc.Quat', Quat, {
              x: 0,
              y: 0,
              z: 0,
              w: 1
            });
            legacyCC.Quat = Quat;
            function quat(x = 0, y = 0, z = 0, w = 1) {
              return new Quat(x, y, z, w);
            }
            legacyCC.quat = quat;

            var _class$4;
            const objectFreeze = Object.freeze;
            const preTransforms = exports("G", objectFreeze([objectFreeze([1, 0, 0, 1]), objectFreeze([0, 1, -1, 0]), objectFreeze([-1, 0, 0, -1]), objectFreeze([0, -1, 1, 0])]));
            const abs$1 = Math.abs;
            const max$4 = Math.max;
            const sqrt$2 = Math.sqrt;
            const sin$1 = Math.sin;
            const cos$2 = Math.cos;
            const tan = Math.tan;
            class Mat4 extends ValueType {
              static clone(a) {
                return new Mat4(a.m00, a.m01, a.m02, a.m03, a.m04, a.m05, a.m06, a.m07, a.m08, a.m09, a.m10, a.m11, a.m12, a.m13, a.m14, a.m15);
              }
              static copy(out, a) {
                out.m00 = a.m00;
                out.m01 = a.m01;
                out.m02 = a.m02;
                out.m03 = a.m03;
                out.m04 = a.m04;
                out.m05 = a.m05;
                out.m06 = a.m06;
                out.m07 = a.m07;
                out.m08 = a.m08;
                out.m09 = a.m09;
                out.m10 = a.m10;
                out.m11 = a.m11;
                out.m12 = a.m12;
                out.m13 = a.m13;
                out.m14 = a.m14;
                out.m15 = a.m15;
                return out;
              }
              static set(out, m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33) {
                out.m00 = m00;
                out.m01 = m01;
                out.m02 = m02;
                out.m03 = m03;
                out.m04 = m10;
                out.m05 = m11;
                out.m06 = m12;
                out.m07 = m13;
                out.m08 = m20;
                out.m09 = m21;
                out.m10 = m22;
                out.m11 = m23;
                out.m12 = m30;
                out.m13 = m31;
                out.m14 = m32;
                out.m15 = m33;
                return out;
              }
              static identity(out) {
                out.m00 = 1;
                out.m01 = 0;
                out.m02 = 0;
                out.m03 = 0;
                out.m04 = 0;
                out.m05 = 1;
                out.m06 = 0;
                out.m07 = 0;
                out.m08 = 0;
                out.m09 = 0;
                out.m10 = 1;
                out.m11 = 0;
                out.m12 = 0;
                out.m13 = 0;
                out.m14 = 0;
                out.m15 = 1;
                return out;
              }
              static zero(out) {
                out.m00 = 0;
                out.m01 = 0;
                out.m02 = 0;
                out.m03 = 0;
                out.m04 = 0;
                out.m05 = 0;
                out.m06 = 0;
                out.m07 = 0;
                out.m08 = 0;
                out.m09 = 0;
                out.m10 = 0;
                out.m11 = 0;
                out.m12 = 0;
                out.m13 = 0;
                out.m14 = 0;
                out.m15 = 0;
                return out;
              }
              static transpose(out, a) {
                if (out === a) {
                  const a01 = a.m01;
                  const a02 = a.m02;
                  const a03 = a.m03;
                  const a12 = a.m06;
                  const a13 = a.m07;
                  const a23 = a.m11;
                  out.m01 = a.m04;
                  out.m02 = a.m08;
                  out.m03 = a.m12;
                  out.m04 = a01;
                  out.m06 = a.m09;
                  out.m07 = a.m13;
                  out.m08 = a02;
                  out.m09 = a12;
                  out.m11 = a.m14;
                  out.m12 = a03;
                  out.m13 = a13;
                  out.m14 = a23;
                } else {
                  out.m00 = a.m00;
                  out.m01 = a.m04;
                  out.m02 = a.m08;
                  out.m03 = a.m12;
                  out.m04 = a.m01;
                  out.m05 = a.m05;
                  out.m06 = a.m09;
                  out.m07 = a.m13;
                  out.m08 = a.m02;
                  out.m09 = a.m06;
                  out.m10 = a.m10;
                  out.m11 = a.m14;
                  out.m12 = a.m03;
                  out.m13 = a.m07;
                  out.m14 = a.m11;
                  out.m15 = a.m15;
                }
                return out;
              }
              static invert(out, a) {
                const a00 = a.m00;
                const a01 = a.m01;
                const a02 = a.m02;
                const a03 = a.m03;
                const a10 = a.m04;
                const a11 = a.m05;
                const a12 = a.m06;
                const a13 = a.m07;
                const a20 = a.m08;
                const a21 = a.m09;
                const a22 = a.m10;
                const a23 = a.m11;
                const a30 = a.m12;
                const a31 = a.m13;
                const a32 = a.m14;
                const a33 = a.m15;
                const b00 = a00 * a11 - a01 * a10;
                const b01 = a00 * a12 - a02 * a10;
                const b02 = a00 * a13 - a03 * a10;
                const b03 = a01 * a12 - a02 * a11;
                const b04 = a01 * a13 - a03 * a11;
                const b05 = a02 * a13 - a03 * a12;
                const b06 = a20 * a31 - a21 * a30;
                const b07 = a20 * a32 - a22 * a30;
                const b08 = a20 * a33 - a23 * a30;
                const b09 = a21 * a32 - a22 * a31;
                const b10 = a21 * a33 - a23 * a31;
                const b11 = a22 * a33 - a23 * a32;
                let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
                if (det === 0) {
                  return Mat4.zero(out);
                }
                det = 1.0 / det;
                out.m00 = (a11 * b11 - a12 * b10 + a13 * b09) * det;
                out.m01 = (a02 * b10 - a01 * b11 - a03 * b09) * det;
                out.m02 = (a31 * b05 - a32 * b04 + a33 * b03) * det;
                out.m03 = (a22 * b04 - a21 * b05 - a23 * b03) * det;
                out.m04 = (a12 * b08 - a10 * b11 - a13 * b07) * det;
                out.m05 = (a00 * b11 - a02 * b08 + a03 * b07) * det;
                out.m06 = (a32 * b02 - a30 * b05 - a33 * b01) * det;
                out.m07 = (a20 * b05 - a22 * b02 + a23 * b01) * det;
                out.m08 = (a10 * b10 - a11 * b08 + a13 * b06) * det;
                out.m09 = (a01 * b08 - a00 * b10 - a03 * b06) * det;
                out.m10 = (a30 * b04 - a31 * b02 + a33 * b00) * det;
                out.m11 = (a21 * b02 - a20 * b04 - a23 * b00) * det;
                out.m12 = (a11 * b07 - a10 * b09 - a12 * b06) * det;
                out.m13 = (a00 * b09 - a01 * b07 + a02 * b06) * det;
                out.m14 = (a31 * b01 - a30 * b03 - a32 * b00) * det;
                out.m15 = (a20 * b03 - a21 * b01 + a22 * b00) * det;
                return out;
              }
              static determinant(a) {
                const a00 = a.m00;
                const a01 = a.m01;
                const a02 = a.m02;
                const a03 = a.m03;
                const a10 = a.m04;
                const a11 = a.m05;
                const a12 = a.m06;
                const a13 = a.m07;
                const a20 = a.m08;
                const a21 = a.m09;
                const a22 = a.m10;
                const a23 = a.m11;
                const a30 = a.m12;
                const a31 = a.m13;
                const a32 = a.m14;
                const a33 = a.m15;
                const b00 = a00 * a11 - a01 * a10;
                const b01 = a00 * a12 - a02 * a10;
                const b02 = a00 * a13 - a03 * a10;
                const b03 = a01 * a12 - a02 * a11;
                const b04 = a01 * a13 - a03 * a11;
                const b05 = a02 * a13 - a03 * a12;
                const b06 = a20 * a31 - a21 * a30;
                const b07 = a20 * a32 - a22 * a30;
                const b08 = a20 * a33 - a23 * a30;
                const b09 = a21 * a32 - a22 * a31;
                const b10 = a21 * a33 - a23 * a31;
                const b11 = a22 * a33 - a23 * a32;
                return b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
              }
              static multiply(out, a, b) {
                const a00 = a.m00;
                const a01 = a.m01;
                const a02 = a.m02;
                const a03 = a.m03;
                const a10 = a.m04;
                const a11 = a.m05;
                const a12 = a.m06;
                const a13 = a.m07;
                const a20 = a.m08;
                const a21 = a.m09;
                const a22 = a.m10;
                const a23 = a.m11;
                const a30 = a.m12;
                const a31 = a.m13;
                const a32 = a.m14;
                const a33 = a.m15;
                let b0 = b.m00;
                let b1 = b.m01;
                let b2 = b.m02;
                let b3 = b.m03;
                out.m00 = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
                out.m01 = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
                out.m02 = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
                out.m03 = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
                b0 = b.m04;
                b1 = b.m05;
                b2 = b.m06;
                b3 = b.m07;
                out.m04 = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
                out.m05 = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
                out.m06 = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
                out.m07 = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
                b0 = b.m08;
                b1 = b.m09;
                b2 = b.m10;
                b3 = b.m11;
                out.m08 = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
                out.m09 = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
                out.m10 = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
                out.m11 = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
                b0 = b.m12;
                b1 = b.m13;
                b2 = b.m14;
                b3 = b.m15;
                out.m12 = b0 * a00 + b1 * a10 + b2 * a20 + b3 * a30;
                out.m13 = b0 * a01 + b1 * a11 + b2 * a21 + b3 * a31;
                out.m14 = b0 * a02 + b1 * a12 + b2 * a22 + b3 * a32;
                out.m15 = b0 * a03 + b1 * a13 + b2 * a23 + b3 * a33;
                return out;
              }
              static transform(out, a, v) {
                const x = v.x;
                const y = v.y;
                const z = v.z;
                if (a === out) {
                  out.m12 = a.m00 * x + a.m04 * y + a.m08 * z + a.m12;
                  out.m13 = a.m01 * x + a.m05 * y + a.m09 * z + a.m13;
                  out.m14 = a.m02 * x + a.m06 * y + a.m10 * z + a.m14;
                  out.m15 = a.m03 * x + a.m07 * y + a.m11 * z + a.m15;
                } else {
                  const a00 = a.m00;
                  const a01 = a.m01;
                  const a02 = a.m02;
                  const a03 = a.m03;
                  const a10 = a.m04;
                  const a11 = a.m05;
                  const a12 = a.m06;
                  const a13 = a.m07;
                  const a20 = a.m08;
                  const a21 = a.m09;
                  const a22 = a.m10;
                  const a23 = a.m11;
                  out.m00 = a00;
                  out.m01 = a01;
                  out.m02 = a02;
                  out.m03 = a03;
                  out.m04 = a10;
                  out.m05 = a11;
                  out.m06 = a12;
                  out.m07 = a13;
                  out.m08 = a20;
                  out.m09 = a21;
                  out.m10 = a22;
                  out.m11 = a23;
                  out.m12 = a00 * x + a10 * y + a20 * z + a.m12;
                  out.m13 = a01 * x + a11 * y + a21 * z + a.m13;
                  out.m14 = a02 * x + a12 * y + a22 * z + a.m14;
                  out.m15 = a03 * x + a13 * y + a23 * z + a.m15;
                }
                return out;
              }
              static translate(out, a, v) {
                if (a === out) {
                  out.m12 += v.x;
                  out.m13 += v.y;
                  out.m14 += v.z;
                } else {
                  out.m00 = a.m00;
                  out.m01 = a.m01;
                  out.m02 = a.m02;
                  out.m03 = a.m03;
                  out.m04 = a.m04;
                  out.m05 = a.m05;
                  out.m06 = a.m06;
                  out.m07 = a.m07;
                  out.m08 = a.m08;
                  out.m09 = a.m09;
                  out.m10 = a.m10;
                  out.m11 = a.m11;
                  out.m12 = a.m12 + v.x;
                  out.m13 = a.m13 + v.y;
                  out.m14 = a.m14 + v.z;
                  out.m15 = a.m15;
                }
                return out;
              }
              static scale(out, a, v) {
                const x = v.x;
                const y = v.y;
                const z = v.z;
                out.m00 = a.m00 * x;
                out.m01 = a.m01 * x;
                out.m02 = a.m02 * x;
                out.m03 = a.m03 * x;
                out.m04 = a.m04 * y;
                out.m05 = a.m05 * y;
                out.m06 = a.m06 * y;
                out.m07 = a.m07 * y;
                out.m08 = a.m08 * z;
                out.m09 = a.m09 * z;
                out.m10 = a.m10 * z;
                out.m11 = a.m11 * z;
                out.m12 = a.m12;
                out.m13 = a.m13;
                out.m14 = a.m14;
                out.m15 = a.m15;
                return out;
              }
              static rotate(out, a, rad, axis) {
                let x = axis.x;
                let y = axis.y;
                let z = axis.z;
                let len = sqrt$2(x * x + y * y + z * z);
                if (abs$1(len) < EPSILON) {
                  return null;
                }
                len = 1 / len;
                x *= len;
                y *= len;
                z *= len;
                const s = sin$1(rad);
                const c = cos$2(rad);
                const t = 1 - c;
                const a00 = a.m00;
                const a01 = a.m01;
                const a02 = a.m02;
                const a03 = a.m03;
                const a10 = a.m04;
                const a11 = a.m05;
                const a12 = a.m06;
                const a13 = a.m07;
                const a20 = a.m08;
                const a21 = a.m09;
                const a22 = a.m10;
                const a23 = a.m11;
                const b00 = x * x * t + c;
                const b01 = y * x * t + z * s;
                const b02 = z * x * t - y * s;
                const b10 = x * y * t - z * s;
                const b11 = y * y * t + c;
                const b12 = z * y * t + x * s;
                const b20 = x * z * t + y * s;
                const b21 = y * z * t - x * s;
                const b22 = z * z * t + c;
                out.m00 = a00 * b00 + a10 * b01 + a20 * b02;
                out.m01 = a01 * b00 + a11 * b01 + a21 * b02;
                out.m02 = a02 * b00 + a12 * b01 + a22 * b02;
                out.m03 = a03 * b00 + a13 * b01 + a23 * b02;
                out.m04 = a00 * b10 + a10 * b11 + a20 * b12;
                out.m05 = a01 * b10 + a11 * b11 + a21 * b12;
                out.m06 = a02 * b10 + a12 * b11 + a22 * b12;
                out.m07 = a03 * b10 + a13 * b11 + a23 * b12;
                out.m08 = a00 * b20 + a10 * b21 + a20 * b22;
                out.m09 = a01 * b20 + a11 * b21 + a21 * b22;
                out.m10 = a02 * b20 + a12 * b21 + a22 * b22;
                out.m11 = a03 * b20 + a13 * b21 + a23 * b22;
                if (a !== out) {
                  out.m12 = a.m12;
                  out.m13 = a.m13;
                  out.m14 = a.m14;
                  out.m15 = a.m15;
                }
                return out;
              }
              static rotateX(out, a, rad) {
                const s = sin$1(rad);
                const c = cos$2(rad);
                const a10 = a.m04;
                const a11 = a.m05;
                const a12 = a.m06;
                const a13 = a.m07;
                const a20 = a.m08;
                const a21 = a.m09;
                const a22 = a.m10;
                const a23 = a.m11;
                if (a !== out) {
                  out.m00 = a.m00;
                  out.m01 = a.m01;
                  out.m02 = a.m02;
                  out.m03 = a.m03;
                  out.m12 = a.m12;
                  out.m13 = a.m13;
                  out.m14 = a.m14;
                  out.m15 = a.m15;
                }
                out.m04 = a10 * c + a20 * s;
                out.m05 = a11 * c + a21 * s;
                out.m06 = a12 * c + a22 * s;
                out.m07 = a13 * c + a23 * s;
                out.m08 = a20 * c - a10 * s;
                out.m09 = a21 * c - a11 * s;
                out.m10 = a22 * c - a12 * s;
                out.m11 = a23 * c - a13 * s;
                return out;
              }
              static rotateY(out, a, rad) {
                const s = sin$1(rad);
                const c = cos$2(rad);
                const a00 = a.m00;
                const a01 = a.m01;
                const a02 = a.m02;
                const a03 = a.m03;
                const a20 = a.m08;
                const a21 = a.m09;
                const a22 = a.m10;
                const a23 = a.m11;
                if (a !== out) {
                  out.m04 = a.m04;
                  out.m05 = a.m05;
                  out.m06 = a.m06;
                  out.m07 = a.m07;
                  out.m12 = a.m12;
                  out.m13 = a.m13;
                  out.m14 = a.m14;
                  out.m15 = a.m15;
                }
                out.m00 = a00 * c - a20 * s;
                out.m01 = a01 * c - a21 * s;
                out.m02 = a02 * c - a22 * s;
                out.m03 = a03 * c - a23 * s;
                out.m08 = a00 * s + a20 * c;
                out.m09 = a01 * s + a21 * c;
                out.m10 = a02 * s + a22 * c;
                out.m11 = a03 * s + a23 * c;
                return out;
              }
              static rotateZ(out, a, rad) {
                const s = sin$1(rad);
                const c = cos$2(rad);
                const a00 = a.m00;
                const a01 = a.m01;
                const a02 = a.m02;
                const a03 = a.m03;
                const a10 = a.m04;
                const a11 = a.m05;
                const a12 = a.m06;
                const a13 = a.m07;
                if (a !== out) {
                  out.m08 = a.m08;
                  out.m09 = a.m09;
                  out.m10 = a.m10;
                  out.m11 = a.m11;
                  out.m12 = a.m12;
                  out.m13 = a.m13;
                  out.m14 = a.m14;
                  out.m15 = a.m15;
                }
                out.m00 = a00 * c + a10 * s;
                out.m01 = a01 * c + a11 * s;
                out.m02 = a02 * c + a12 * s;
                out.m03 = a03 * c + a13 * s;
                out.m04 = a10 * c - a00 * s;
                out.m05 = a11 * c - a01 * s;
                out.m06 = a12 * c - a02 * s;
                out.m07 = a13 * c - a03 * s;
                return out;
              }
              static fromTranslation(out, v) {
                Mat4.identity(out);
                out.m12 = v.x;
                out.m13 = v.y;
                out.m14 = v.z;
                return out;
              }
              static fromScaling(out, v) {
                Mat4.identity(out);
                out.m00 = v.x;
                out.m05 = v.y;
                out.m10 = v.z;
                return out;
              }
              static fromRotation(out, rad, axis) {
                let x = axis.x;
                let y = axis.y;
                let z = axis.z;
                let len = sqrt$2(x * x + y * y + z * z);
                if (abs$1(len) < EPSILON) {
                  return null;
                }
                len = 1 / len;
                x *= len;
                y *= len;
                z *= len;
                const s = sin$1(rad);
                const c = cos$2(rad);
                const t = 1 - c;
                out.m00 = x * x * t + c;
                out.m01 = y * x * t + z * s;
                out.m02 = z * x * t - y * s;
                out.m03 = 0;
                out.m04 = x * y * t - z * s;
                out.m05 = y * y * t + c;
                out.m06 = z * y * t + x * s;
                out.m07 = 0;
                out.m08 = x * z * t + y * s;
                out.m09 = y * z * t - x * s;
                out.m10 = z * z * t + c;
                out.m11 = 0;
                out.m12 = 0;
                out.m13 = 0;
                out.m14 = 0;
                out.m15 = 1;
                return out;
              }
              static fromXRotation(out, rad) {
                const s = sin$1(rad);
                const c = cos$2(rad);
                Mat4.identity(out);
                out.m05 = c;
                out.m06 = s;
                out.m09 = -s;
                out.m10 = c;
                return out;
              }
              static fromYRotation(out, rad) {
                const s = sin$1(rad);
                const c = cos$2(rad);
                Mat4.identity(out);
                out.m00 = c;
                out.m02 = -s;
                out.m08 = s;
                out.m10 = c;
                return out;
              }
              static fromZRotation(out, rad) {
                const s = sin$1(rad);
                const c = cos$2(rad);
                Mat4.identity(out);
                out.m00 = c;
                out.m01 = s;
                out.m04 = -s;
                out.m05 = c;
                return out;
              }
              static fromRT(out, q, v) {
                const x = q.x;
                const y = q.y;
                const z = q.z;
                const w = q.w;
                const x2 = x + x;
                const y2 = y + y;
                const z2 = z + z;
                const xx = x * x2;
                const xy = x * y2;
                const xz = x * z2;
                const yy = y * y2;
                const yz = y * z2;
                const zz = z * z2;
                const wx = w * x2;
                const wy = w * y2;
                const wz = w * z2;
                out.m00 = 1 - (yy + zz);
                out.m01 = xy + wz;
                out.m02 = xz - wy;
                out.m03 = 0;
                out.m04 = xy - wz;
                out.m05 = 1 - (xx + zz);
                out.m06 = yz + wx;
                out.m07 = 0;
                out.m08 = xz + wy;
                out.m09 = yz - wx;
                out.m10 = 1 - (xx + yy);
                out.m11 = 0;
                out.m12 = v.x;
                out.m13 = v.y;
                out.m14 = v.z;
                out.m15 = 1;
                return out;
              }
              static getTranslation(out, mat) {
                out.x = mat.m12;
                out.y = mat.m13;
                out.z = mat.m14;
                return out;
              }
              static getScaling(out, mat) {
                const m00 = m3_1.m00 = mat.m00;
                const m01 = m3_1.m01 = mat.m01;
                const m02 = m3_1.m02 = mat.m02;
                const m04 = m3_1.m03 = mat.m04;
                const m05 = m3_1.m04 = mat.m05;
                const m06 = m3_1.m05 = mat.m06;
                const m08 = m3_1.m06 = mat.m08;
                const m09 = m3_1.m07 = mat.m09;
                const m10 = m3_1.m08 = mat.m10;
                out.x = sqrt$2(m00 * m00 + m01 * m01 + m02 * m02);
                out.y = sqrt$2(m04 * m04 + m05 * m05 + m06 * m06);
                out.z = sqrt$2(m08 * m08 + m09 * m09 + m10 * m10);
                if (Mat3.determinant(m3_1) < 0) {
                  out.x *= -1;
                }
                return out;
              }
              static getRotation(out, mat) {
                const trace = mat.m00 + mat.m05 + mat.m10;
                let S = 0;
                if (trace > 0) {
                  S = sqrt$2(trace + 1.0) * 2;
                  out.w = 0.25 * S;
                  out.x = (mat.m06 - mat.m09) / S;
                  out.y = (mat.m08 - mat.m02) / S;
                  out.z = (mat.m01 - mat.m04) / S;
                } else if (mat.m00 > mat.m05 && mat.m00 > mat.m10) {
                  S = sqrt$2(1.0 + mat.m00 - mat.m05 - mat.m10) * 2;
                  out.w = (mat.m06 - mat.m09) / S;
                  out.x = 0.25 * S;
                  out.y = (mat.m01 + mat.m04) / S;
                  out.z = (mat.m08 + mat.m02) / S;
                } else if (mat.m05 > mat.m10) {
                  S = sqrt$2(1.0 + mat.m05 - mat.m00 - mat.m10) * 2;
                  out.w = (mat.m08 - mat.m02) / S;
                  out.x = (mat.m01 + mat.m04) / S;
                  out.y = 0.25 * S;
                  out.z = (mat.m06 + mat.m09) / S;
                } else {
                  S = sqrt$2(1.0 + mat.m10 - mat.m00 - mat.m05) * 2;
                  out.w = (mat.m01 - mat.m04) / S;
                  out.x = (mat.m08 + mat.m02) / S;
                  out.y = (mat.m06 + mat.m09) / S;
                  out.z = 0.25 * S;
                }
                return out;
              }
              static toRTS(m, q, v, s) {
                Mat4.toSRT(m, q, v, s);
              }
              static toSRT(m, q, v, s) {
                if (v) {
                  Vec3.set(v, m.m12, m.m13, m.m14);
                }
                const sx = Vec3.set(v3_1, m.m00, m.m01, m.m02).length();
                const sy = Vec3.set(v3_1, m.m04, m.m05, m.m06).length();
                const sz = Vec3.set(v3_1, m.m08, m.m09, m.m10).length();
                if (s) {
                  s.x = sx;
                  s.y = sy;
                  s.z = sz;
                }
                if (sx === 0 || sy === 0 || sz === 0) {
                  if (q) {
                    Quat.identity(q);
                  }
                  return;
                }
                m3_1.m00 = m.m00 / sx;
                m3_1.m01 = m.m01 / sx;
                m3_1.m02 = m.m02 / sx;
                m3_1.m03 = m.m04 / sy;
                m3_1.m04 = m.m05 / sy;
                m3_1.m05 = m.m06 / sy;
                m3_1.m06 = m.m08 / sz;
                m3_1.m07 = m.m09 / sz;
                m3_1.m08 = m.m10 / sz;
                const det = Mat3.determinant(m3_1);
                if (s) {
                  if (det < 0) {
                    s.x *= -1;
                  }
                }
                if (q) {
                  if (det < 0) {
                    m3_1.m00 *= -1;
                    m3_1.m01 *= -1;
                    m3_1.m02 *= -1;
                  }
                  Quat.fromMat3(q, m3_1);
                }
              }
              static toEuler(m, v) {
                Mat3.set(m3_1, m.m00, m.m01, m.m02, m.m04, m.m05, m.m06, m.m08, m.m09, m.m10);
                return Mat3.toEuler(m3_1, v);
              }
              static fromRTS(out, q, v, s) {
                return Mat4.fromSRT(out, q, v, s);
              }
              static fromSRT(out, q, v, s) {
                const {
                  x,
                  y,
                  z,
                  w
                } = q;
                const x2 = x + x;
                const y2 = y + y;
                const z2 = z + z;
                const xx = x * x2;
                const xy = x * y2;
                const xz = x * z2;
                const yy = y * y2;
                const yz = y * z2;
                const zz = z * z2;
                const wx = w * x2;
                const wy = w * y2;
                const wz = w * z2;
                const sx = s.x;
                const sy = s.y;
                const sz = s.z;
                out.m00 = (1 - (yy + zz)) * sx;
                out.m01 = (xy + wz) * sx;
                out.m02 = (xz - wy) * sx;
                out.m03 = 0;
                out.m04 = (xy - wz) * sy;
                out.m05 = (1 - (xx + zz)) * sy;
                out.m06 = (yz + wx) * sy;
                out.m07 = 0;
                out.m08 = (xz + wy) * sz;
                out.m09 = (yz - wx) * sz;
                out.m10 = (1 - (xx + yy)) * sz;
                out.m11 = 0;
                out.m12 = v.x;
                out.m13 = v.y;
                out.m14 = v.z;
                out.m15 = 1;
                return out;
              }
              static fromRTSOrigin(out, q, v, s, o) {
                return Mat4.fromSRTOrigin(out, q, v, s, o);
              }
              static fromSRTOrigin(out, q, v, s, o) {
                const x = q.x;
                const y = q.y;
                const z = q.z;
                const w = q.w;
                const x2 = x + x;
                const y2 = y + y;
                const z2 = z + z;
                const xx = x * x2;
                const xy = x * y2;
                const xz = x * z2;
                const yy = y * y2;
                const yz = y * z2;
                const zz = z * z2;
                const wx = w * x2;
                const wy = w * y2;
                const wz = w * z2;
                const sx = s.x;
                const sy = s.y;
                const sz = s.z;
                const ox = o.x;
                const oy = o.y;
                const oz = o.z;
                out.m00 = (1 - (yy + zz)) * sx;
                out.m01 = (xy + wz) * sx;
                out.m02 = (xz - wy) * sx;
                out.m03 = 0;
                out.m04 = (xy - wz) * sy;
                out.m05 = (1 - (xx + zz)) * sy;
                out.m06 = (yz + wx) * sy;
                out.m07 = 0;
                out.m08 = (xz + wy) * sz;
                out.m09 = (yz - wx) * sz;
                out.m10 = (1 - (xx + yy)) * sz;
                out.m11 = 0;
                out.m12 = v.x + ox - (out.m00 * ox + out.m04 * oy + out.m08 * oz);
                out.m13 = v.y + oy - (out.m01 * ox + out.m05 * oy + out.m09 * oz);
                out.m14 = v.z + oz - (out.m02 * ox + out.m06 * oy + out.m10 * oz);
                out.m15 = 1;
                return out;
              }
              static fromQuat(out, q) {
                const x = q.x;
                const y = q.y;
                const z = q.z;
                const w = q.w;
                const x2 = x + x;
                const y2 = y + y;
                const z2 = z + z;
                const xx = x * x2;
                const yx = y * x2;
                const yy = y * y2;
                const zx = z * x2;
                const zy = z * y2;
                const zz = z * z2;
                const wx = w * x2;
                const wy = w * y2;
                const wz = w * z2;
                out.m00 = 1 - yy - zz;
                out.m01 = yx + wz;
                out.m02 = zx - wy;
                out.m03 = 0;
                out.m04 = yx - wz;
                out.m05 = 1 - xx - zz;
                out.m06 = zy + wx;
                out.m07 = 0;
                out.m08 = zx + wy;
                out.m09 = zy - wx;
                out.m10 = 1 - xx - yy;
                out.m11 = 0;
                out.m12 = 0;
                out.m13 = 0;
                out.m14 = 0;
                out.m15 = 1;
                return out;
              }
              static frustum(out, left, right, bottom, top, near, far) {
                const rl = 1 / (right - left);
                const tb = 1 / (top - bottom);
                const nf = 1 / (near - far);
                out.m00 = near * 2 * rl;
                out.m01 = 0;
                out.m02 = 0;
                out.m03 = 0;
                out.m04 = 0;
                out.m05 = near * 2 * tb;
                out.m06 = 0;
                out.m07 = 0;
                out.m08 = (right + left) * rl;
                out.m09 = (top + bottom) * tb;
                out.m10 = (far + near) * nf;
                out.m11 = -1;
                out.m12 = 0;
                out.m13 = 0;
                out.m14 = far * near * 2 * nf;
                out.m15 = 0;
                return out;
              }
              static perspective(out, fov, aspect, near, far, isFOVY = true, minClipZ = -1, projectionSignY = 1, orientation = 0) {
                const f = 1.0 / tan(fov / 2);
                const nf = 1 / (near - far);
                const x = isFOVY ? f / aspect : f;
                const y = (isFOVY ? f : f * aspect) * projectionSignY;
                const preTransform = preTransforms[orientation];
                out.m00 = x * preTransform[0];
                out.m01 = x * preTransform[1];
                out.m02 = 0;
                out.m03 = 0;
                out.m04 = y * preTransform[2];
                out.m05 = y * preTransform[3];
                out.m06 = 0;
                out.m07 = 0;
                out.m08 = 0;
                out.m09 = 0;
                out.m10 = (far - minClipZ * near) * nf;
                out.m11 = -1;
                out.m12 = 0;
                out.m13 = 0;
                out.m14 = far * near * nf * (1 - minClipZ);
                out.m15 = 0;
                return out;
              }
              static ortho(out, left, right, bottom, top, near, far, minClipZ = -1, projectionSignY = 1, orientation = 0) {
                const lr = 1 / (left - right);
                const bt = 1 / (bottom - top) * projectionSignY;
                const nf = 1 / (near - far);
                const x = -2 * lr;
                const y = -2 * bt;
                const dx = (left + right) * lr;
                const dy = (top + bottom) * bt;
                const preTransform = preTransforms[orientation];
                out.m00 = x * preTransform[0];
                out.m01 = x * preTransform[1];
                out.m02 = 0;
                out.m03 = 0;
                out.m04 = y * preTransform[2];
                out.m05 = y * preTransform[3];
                out.m06 = 0;
                out.m07 = 0;
                out.m08 = 0;
                out.m09 = 0;
                out.m10 = nf * (1 - minClipZ);
                out.m11 = 0;
                out.m12 = dx * preTransform[0] + dy * preTransform[2];
                out.m13 = dx * preTransform[1] + dy * preTransform[3];
                out.m14 = (near - minClipZ * far) * nf;
                out.m15 = 1;
                return out;
              }
              static lookAt(out, eye, center, up) {
                const eyex = eye.x;
                const eyey = eye.y;
                const eyez = eye.z;
                const upx = up.x;
                const upy = up.y;
                const upz = up.z;
                const centerx = center.x;
                const centery = center.y;
                const centerz = center.z;
                let z0 = eyex - centerx;
                let z1 = eyey - centery;
                let z2 = eyez - centerz;
                let len = 1 / sqrt$2(z0 * z0 + z1 * z1 + z2 * z2);
                z0 *= len;
                z1 *= len;
                z2 *= len;
                let x0 = upy * z2 - upz * z1;
                let x1 = upz * z0 - upx * z2;
                let x2 = upx * z1 - upy * z0;
                len = 1 / sqrt$2(x0 * x0 + x1 * x1 + x2 * x2);
                x0 *= len;
                x1 *= len;
                x2 *= len;
                const y0 = z1 * x2 - z2 * x1;
                const y1 = z2 * x0 - z0 * x2;
                const y2 = z0 * x1 - z1 * x0;
                out.m00 = x0;
                out.m01 = y0;
                out.m02 = z0;
                out.m03 = 0;
                out.m04 = x1;
                out.m05 = y1;
                out.m06 = z1;
                out.m07 = 0;
                out.m08 = x2;
                out.m09 = y2;
                out.m10 = z2;
                out.m11 = 0;
                out.m12 = -(x0 * eyex + x1 * eyey + x2 * eyez);
                out.m13 = -(y0 * eyex + y1 * eyey + y2 * eyez);
                out.m14 = -(z0 * eyex + z1 * eyey + z2 * eyez);
                out.m15 = 1;
                return out;
              }
              static inverseTranspose(out, a) {
                const a00 = a.m00;
                const a01 = a.m01;
                const a02 = a.m02;
                const a03 = a.m03;
                const a10 = a.m04;
                const a11 = a.m05;
                const a12 = a.m06;
                const a13 = a.m07;
                const a20 = a.m08;
                const a21 = a.m09;
                const a22 = a.m10;
                const a23 = a.m11;
                const a30 = a.m12;
                const a31 = a.m13;
                const a32 = a.m14;
                const a33 = a.m15;
                const b00 = a00 * a11 - a01 * a10;
                const b01 = a00 * a12 - a02 * a10;
                const b02 = a00 * a13 - a03 * a10;
                const b03 = a01 * a12 - a02 * a11;
                const b04 = a01 * a13 - a03 * a11;
                const b05 = a02 * a13 - a03 * a12;
                const b06 = a20 * a31 - a21 * a30;
                const b07 = a20 * a32 - a22 * a30;
                const b08 = a20 * a33 - a23 * a30;
                const b09 = a21 * a32 - a22 * a31;
                const b10 = a21 * a33 - a23 * a31;
                const b11 = a22 * a33 - a23 * a32;
                let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
                if (!det) {
                  return null;
                }
                det = 1.0 / det;
                out.m00 = (a11 * b11 - a12 * b10 + a13 * b09) * det;
                out.m01 = (a12 * b08 - a10 * b11 - a13 * b07) * det;
                out.m02 = (a10 * b10 - a11 * b08 + a13 * b06) * det;
                out.m03 = 0;
                out.m04 = (a02 * b10 - a01 * b11 - a03 * b09) * det;
                out.m05 = (a00 * b11 - a02 * b08 + a03 * b07) * det;
                out.m06 = (a01 * b08 - a00 * b10 - a03 * b06) * det;
                out.m07 = 0;
                out.m08 = (a31 * b05 - a32 * b04 + a33 * b03) * det;
                out.m09 = (a32 * b02 - a30 * b05 - a33 * b01) * det;
                out.m10 = (a30 * b04 - a31 * b02 + a33 * b00) * det;
                out.m11 = 0;
                out.m12 = 0;
                out.m13 = 0;
                out.m14 = 0;
                out.m15 = 1;
                return out;
              }
              static toArray(out, m, ofs = 0) {
                out[ofs + 0] = m.m00;
                out[ofs + 1] = m.m01;
                out[ofs + 2] = m.m02;
                out[ofs + 3] = m.m03;
                out[ofs + 4] = m.m04;
                out[ofs + 5] = m.m05;
                out[ofs + 6] = m.m06;
                out[ofs + 7] = m.m07;
                out[ofs + 8] = m.m08;
                out[ofs + 9] = m.m09;
                out[ofs + 10] = m.m10;
                out[ofs + 11] = m.m11;
                out[ofs + 12] = m.m12;
                out[ofs + 13] = m.m13;
                out[ofs + 14] = m.m14;
                out[ofs + 15] = m.m15;
                return out;
              }
              static fromArray(out, arr, ofs = 0) {
                out.m00 = arr[ofs + 0];
                out.m01 = arr[ofs + 1];
                out.m02 = arr[ofs + 2];
                out.m03 = arr[ofs + 3];
                out.m04 = arr[ofs + 4];
                out.m05 = arr[ofs + 5];
                out.m06 = arr[ofs + 6];
                out.m07 = arr[ofs + 7];
                out.m08 = arr[ofs + 8];
                out.m09 = arr[ofs + 9];
                out.m10 = arr[ofs + 10];
                out.m11 = arr[ofs + 11];
                out.m12 = arr[ofs + 12];
                out.m13 = arr[ofs + 13];
                out.m14 = arr[ofs + 14];
                out.m15 = arr[ofs + 15];
                return out;
              }
              static add(out, a, b) {
                out.m00 = a.m00 + b.m00;
                out.m01 = a.m01 + b.m01;
                out.m02 = a.m02 + b.m02;
                out.m03 = a.m03 + b.m03;
                out.m04 = a.m04 + b.m04;
                out.m05 = a.m05 + b.m05;
                out.m06 = a.m06 + b.m06;
                out.m07 = a.m07 + b.m07;
                out.m08 = a.m08 + b.m08;
                out.m09 = a.m09 + b.m09;
                out.m10 = a.m10 + b.m10;
                out.m11 = a.m11 + b.m11;
                out.m12 = a.m12 + b.m12;
                out.m13 = a.m13 + b.m13;
                out.m14 = a.m14 + b.m14;
                out.m15 = a.m15 + b.m15;
                return out;
              }
              static subtract(out, a, b) {
                out.m00 = a.m00 - b.m00;
                out.m01 = a.m01 - b.m01;
                out.m02 = a.m02 - b.m02;
                out.m03 = a.m03 - b.m03;
                out.m04 = a.m04 - b.m04;
                out.m05 = a.m05 - b.m05;
                out.m06 = a.m06 - b.m06;
                out.m07 = a.m07 - b.m07;
                out.m08 = a.m08 - b.m08;
                out.m09 = a.m09 - b.m09;
                out.m10 = a.m10 - b.m10;
                out.m11 = a.m11 - b.m11;
                out.m12 = a.m12 - b.m12;
                out.m13 = a.m13 - b.m13;
                out.m14 = a.m14 - b.m14;
                out.m15 = a.m15 - b.m15;
                return out;
              }
              static multiplyScalar(out, a, b) {
                out.m00 = a.m00 * b;
                out.m01 = a.m01 * b;
                out.m02 = a.m02 * b;
                out.m03 = a.m03 * b;
                out.m04 = a.m04 * b;
                out.m05 = a.m05 * b;
                out.m06 = a.m06 * b;
                out.m07 = a.m07 * b;
                out.m08 = a.m08 * b;
                out.m09 = a.m09 * b;
                out.m10 = a.m10 * b;
                out.m11 = a.m11 * b;
                out.m12 = a.m12 * b;
                out.m13 = a.m13 * b;
                out.m14 = a.m14 * b;
                out.m15 = a.m15 * b;
                return out;
              }
              static multiplyScalarAndAdd(out, a, b, scale) {
                out.m00 = a.m00 + b.m00 * scale;
                out.m01 = a.m01 + b.m01 * scale;
                out.m02 = a.m02 + b.m02 * scale;
                out.m03 = a.m03 + b.m03 * scale;
                out.m04 = a.m04 + b.m04 * scale;
                out.m05 = a.m05 + b.m05 * scale;
                out.m06 = a.m06 + b.m06 * scale;
                out.m07 = a.m07 + b.m07 * scale;
                out.m08 = a.m08 + b.m08 * scale;
                out.m09 = a.m09 + b.m09 * scale;
                out.m10 = a.m10 + b.m10 * scale;
                out.m11 = a.m11 + b.m11 * scale;
                out.m12 = a.m12 + b.m12 * scale;
                out.m13 = a.m13 + b.m13 * scale;
                out.m14 = a.m14 + b.m14 * scale;
                out.m15 = a.m15 + b.m15 * scale;
                return out;
              }
              static strictEquals(a, b) {
                return a.m00 === b.m00 && a.m01 === b.m01 && a.m02 === b.m02 && a.m03 === b.m03 && a.m04 === b.m04 && a.m05 === b.m05 && a.m06 === b.m06 && a.m07 === b.m07 && a.m08 === b.m08 && a.m09 === b.m09 && a.m10 === b.m10 && a.m11 === b.m11 && a.m12 === b.m12 && a.m13 === b.m13 && a.m14 === b.m14 && a.m15 === b.m15;
              }
              static equals(a, b, epsilon = EPSILON) {
                return abs$1(a.m00 - b.m00) <= epsilon * max$4(1.0, abs$1(a.m00), abs$1(b.m00)) && abs$1(a.m01 - b.m01) <= epsilon * max$4(1.0, abs$1(a.m01), abs$1(b.m01)) && abs$1(a.m02 - b.m02) <= epsilon * max$4(1.0, abs$1(a.m02), abs$1(b.m02)) && abs$1(a.m03 - b.m03) <= epsilon * max$4(1.0, abs$1(a.m03), abs$1(b.m03)) && abs$1(a.m04 - b.m04) <= epsilon * max$4(1.0, abs$1(a.m04), abs$1(b.m04)) && abs$1(a.m05 - b.m05) <= epsilon * max$4(1.0, abs$1(a.m05), abs$1(b.m05)) && abs$1(a.m06 - b.m06) <= epsilon * max$4(1.0, abs$1(a.m06), abs$1(b.m06)) && abs$1(a.m07 - b.m07) <= epsilon * max$4(1.0, abs$1(a.m07), abs$1(b.m07)) && abs$1(a.m08 - b.m08) <= epsilon * max$4(1.0, abs$1(a.m08), abs$1(b.m08)) && abs$1(a.m09 - b.m09) <= epsilon * max$4(1.0, abs$1(a.m09), abs$1(b.m09)) && abs$1(a.m10 - b.m10) <= epsilon * max$4(1.0, abs$1(a.m10), abs$1(b.m10)) && abs$1(a.m11 - b.m11) <= epsilon * max$4(1.0, abs$1(a.m11), abs$1(b.m11)) && abs$1(a.m12 - b.m12) <= epsilon * max$4(1.0, abs$1(a.m12), abs$1(b.m12)) && abs$1(a.m13 - b.m13) <= epsilon * max$4(1.0, abs$1(a.m13), abs$1(b.m13)) && abs$1(a.m14 - b.m14) <= epsilon * max$4(1.0, abs$1(a.m14), abs$1(b.m14)) && abs$1(a.m15 - b.m15) <= epsilon * max$4(1.0, abs$1(a.m15), abs$1(b.m15));
              }
              constructor(m00 = 1, m01 = 0, m02 = 0, m03 = 0, m04 = 0, m05 = 1, m06 = 0, m07 = 0, m08 = 0, m09 = 0, m10 = 1, m11 = 0, m12 = 0, m13 = 0, m14 = 0, m15 = 1) {
                super();
                const self = this;
                if (typeof m00 === 'object') {
                  self.m00 = m00.m00;
                  this.m01 = m00.m01;
                  this.m02 = m00.m02;
                  this.m03 = m00.m03;
                  self.m04 = m00.m04;
                  this.m05 = m00.m05;
                  this.m06 = m00.m06;
                  this.m07 = m00.m07;
                  self.m08 = m00.m08;
                  this.m09 = m00.m09;
                  this.m10 = m00.m10;
                  this.m11 = m00.m11;
                  self.m12 = m00.m12;
                  this.m13 = m00.m13;
                  this.m14 = m00.m14;
                  this.m15 = m00.m15;
                } else {
                  self.m00 = m00;
                  this.m01 = m01;
                  this.m02 = m02;
                  this.m03 = m03;
                  self.m04 = m04;
                  this.m05 = m05;
                  this.m06 = m06;
                  this.m07 = m07;
                  self.m08 = m08;
                  this.m09 = m09;
                  this.m10 = m10;
                  this.m11 = m11;
                  self.m12 = m12;
                  this.m13 = m13;
                  this.m14 = m14;
                  this.m15 = m15;
                }
              }
              clone() {
                return new Mat4(this.m00, this.m01, this.m02, this.m03, this.m04, this.m05, this.m06, this.m07, this.m08, this.m09, this.m10, this.m11, this.m12, this.m13, this.m14, this.m15);
              }
              set(m00 = 1, m01 = 0, m02 = 0, m03 = 0, m04 = 0, m05 = 1, m06 = 0, m07 = 0, m08 = 0, m09 = 0, m10 = 1, m11 = 0, m12 = 0, m13 = 0, m14 = 0, m15 = 1) {
                const self = this;
                if (typeof m00 === 'object') {
                  self.m01 = m00.m01;
                  self.m02 = m00.m02;
                  self.m03 = m00.m03;
                  self.m04 = m00.m04;
                  self.m05 = m00.m05;
                  self.m06 = m00.m06;
                  self.m07 = m00.m07;
                  self.m08 = m00.m08;
                  self.m09 = m00.m09;
                  self.m10 = m00.m10;
                  self.m11 = m00.m11;
                  self.m12 = m00.m12;
                  self.m13 = m00.m13;
                  self.m14 = m00.m14;
                  self.m15 = m00.m15;
                  self.m00 = m00.m00;
                } else {
                  self.m01 = m01;
                  self.m02 = m02;
                  self.m03 = m03;
                  self.m04 = m04;
                  self.m05 = m05;
                  self.m06 = m06;
                  self.m07 = m07;
                  self.m08 = m08;
                  self.m09 = m09;
                  self.m10 = m10;
                  self.m11 = m11;
                  self.m12 = m12;
                  self.m13 = m13;
                  self.m14 = m14;
                  self.m15 = m15;
                  self.m00 = m00;
                }
                return self;
              }
              equals(other, epsilon = EPSILON) {
                const inf = Infinity;
                const self = this;
                const m00 = self.m00;
                const m01 = self.m01;
                const m02 = self.m02;
                const m03 = self.m03;
                const m04 = self.m04;
                const m05 = self.m05;
                const m06 = self.m06;
                const m07 = self.m07;
                const m08 = self.m08;
                const m09 = self.m09;
                const m10 = self.m10;
                const m11 = self.m11;
                const m12 = self.m12;
                const m13 = self.m13;
                const m14 = self.m14;
                const m15 = self.m15;
                const hasInf = abs$1(m00) === inf || abs$1(m01) === inf || abs$1(m02) === inf || abs$1(m03) === inf || abs$1(m04) === inf || abs$1(m05) === inf || abs$1(m06) === inf || abs$1(m07) === inf || abs$1(m08) === inf || abs$1(m09) === inf || abs$1(m10) === inf || abs$1(m11) === inf || abs$1(m12) === inf || abs$1(m13) === inf || abs$1(m14) === inf || abs$1(m15) === inf;
                return !hasInf && abs$1(m00 - other.m00) <= epsilon * max$4(1.0, abs$1(m00), abs$1(other.m00)) && abs$1(m01 - other.m01) <= epsilon * max$4(1.0, abs$1(m01), abs$1(other.m01)) && abs$1(m02 - other.m02) <= epsilon * max$4(1.0, abs$1(m02), abs$1(other.m02)) && abs$1(m03 - other.m03) <= epsilon * max$4(1.0, abs$1(m03), abs$1(other.m03)) && abs$1(m04 - other.m04) <= epsilon * max$4(1.0, abs$1(m04), abs$1(other.m04)) && abs$1(m05 - other.m05) <= epsilon * max$4(1.0, abs$1(m05), abs$1(other.m05)) && abs$1(m06 - other.m06) <= epsilon * max$4(1.0, abs$1(m06), abs$1(other.m06)) && abs$1(m07 - other.m07) <= epsilon * max$4(1.0, abs$1(m07), abs$1(other.m07)) && abs$1(m08 - other.m08) <= epsilon * max$4(1.0, abs$1(m08), abs$1(other.m08)) && abs$1(m09 - other.m09) <= epsilon * max$4(1.0, abs$1(m09), abs$1(other.m09)) && abs$1(m10 - other.m10) <= epsilon * max$4(1.0, abs$1(m10), abs$1(other.m10)) && abs$1(m11 - other.m11) <= epsilon * max$4(1.0, abs$1(m11), abs$1(other.m11)) && abs$1(m12 - other.m12) <= epsilon * max$4(1.0, abs$1(m12), abs$1(other.m12)) && abs$1(m13 - other.m13) <= epsilon * max$4(1.0, abs$1(m13), abs$1(other.m13)) && abs$1(m14 - other.m14) <= epsilon * max$4(1.0, abs$1(m14), abs$1(other.m14)) && abs$1(m15 - other.m15) <= epsilon * max$4(1.0, abs$1(m15), abs$1(other.m15));
              }
              strictEquals(other) {
                const self = this;
                return self.m00 === other.m00 && self.m01 === other.m01 && self.m02 === other.m02 && self.m03 === other.m03 && self.m04 === other.m04 && self.m05 === other.m05 && self.m06 === other.m06 && self.m07 === other.m07 && self.m08 === other.m08 && self.m09 === other.m09 && self.m10 === other.m10 && self.m11 === other.m11 && self.m12 === other.m12 && self.m13 === other.m13 && self.m14 === other.m14 && self.m15 === other.m15;
              }
              toString() {
                const t = this;
                return `[\n${t.m00}, ${t.m01}, ${t.m02}, ${t.m03},\n${t.m04}, ${t.m05}, ${t.m06}, ${t.m07},\n${t.m08}, ${t.m09}, ${t.m10}, ${t.m11},\n${t.m12}, ${t.m13}, ${t.m14}, ${t.m15}\n` + ']';
              }
              identity() {
                return Mat4.identity(this);
              }
              zero() {
                return Mat4.zero(this);
              }
              transpose() {
                const self = this;
                const a01 = self.m01;
                const a02 = self.m02;
                const a03 = self.m03;
                const a12 = self.m06;
                const a13 = self.m07;
                const a23 = self.m11;
                self.m01 = self.m04;
                self.m02 = self.m08;
                self.m03 = self.m12;
                self.m04 = a01;
                self.m06 = self.m09;
                self.m07 = self.m13;
                self.m08 = a02;
                self.m09 = a12;
                self.m11 = self.m14;
                self.m12 = a03;
                self.m13 = a13;
                self.m14 = a23;
                return self;
              }
              invert() {
                const self = this;
                const a00 = self.m00;
                const a01 = self.m01;
                const a02 = self.m02;
                const a03 = self.m03;
                const a10 = self.m04;
                const a11 = self.m05;
                const a12 = self.m06;
                const a13 = self.m07;
                const a20 = self.m08;
                const a21 = self.m09;
                const a22 = self.m10;
                const a23 = self.m11;
                const a30 = self.m12;
                const a31 = self.m13;
                const a32 = self.m14;
                const a33 = self.m15;
                const b00 = a00 * a11 - a01 * a10;
                const b01 = a00 * a12 - a02 * a10;
                const b02 = a00 * a13 - a03 * a10;
                const b03 = a01 * a12 - a02 * a11;
                const b04 = a01 * a13 - a03 * a11;
                const b05 = a02 * a13 - a03 * a12;
                const b06 = a20 * a31 - a21 * a30;
                const b07 = a20 * a32 - a22 * a30;
                const b08 = a20 * a33 - a23 * a30;
                const b09 = a21 * a32 - a22 * a31;
                const b10 = a21 * a33 - a23 * a31;
                const b11 = a22 * a33 - a23 * a32;
                let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
                if (det === 0) {
                  self.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
                  return self;
                }
                det = 1.0 / det;
                self.m00 = (a11 * b11 - a12 * b10 + a13 * b09) * det;
                self.m01 = (a02 * b10 - a01 * b11 - a03 * b09) * det;
                self.m02 = (a31 * b05 - a32 * b04 + a33 * b03) * det;
                self.m03 = (a22 * b04 - a21 * b05 - a23 * b03) * det;
                self.m04 = (a12 * b08 - a10 * b11 - a13 * b07) * det;
                self.m05 = (a00 * b11 - a02 * b08 + a03 * b07) * det;
                self.m06 = (a32 * b02 - a30 * b05 - a33 * b01) * det;
                self.m07 = (a20 * b05 - a22 * b02 + a23 * b01) * det;
                self.m08 = (a10 * b10 - a11 * b08 + a13 * b06) * det;
                self.m09 = (a01 * b08 - a00 * b10 - a03 * b06) * det;
                self.m10 = (a30 * b04 - a31 * b02 + a33 * b00) * det;
                self.m11 = (a21 * b02 - a20 * b04 - a23 * b00) * det;
                self.m12 = (a11 * b07 - a10 * b09 - a12 * b06) * det;
                self.m13 = (a00 * b09 - a01 * b07 + a02 * b06) * det;
                self.m14 = (a31 * b01 - a30 * b03 - a32 * b00) * det;
                self.m15 = (a20 * b03 - a21 * b01 + a22 * b00) * det;
                return self;
              }
              determinant() {
                const self = this;
                const a00 = self.m00;
                const a01 = self.m01;
                const a02 = self.m02;
                const a03 = self.m03;
                const a10 = self.m04;
                const a11 = self.m05;
                const a12 = self.m06;
                const a13 = self.m07;
                const a20 = self.m08;
                const a21 = self.m09;
                const a22 = self.m10;
                const a23 = self.m11;
                const a30 = self.m12;
                const a31 = self.m13;
                const a32 = self.m14;
                const a33 = self.m15;
                const b00 = a00 * a11 - a01 * a10;
                const b01 = a00 * a12 - a02 * a10;
                const b02 = a00 * a13 - a03 * a10;
                const b03 = a01 * a12 - a02 * a11;
                const b04 = a01 * a13 - a03 * a11;
                const b05 = a02 * a13 - a03 * a12;
                const b06 = a20 * a31 - a21 * a30;
                const b07 = a20 * a32 - a22 * a30;
                const b08 = a20 * a33 - a23 * a30;
                const b09 = a21 * a32 - a22 * a31;
                const b10 = a21 * a33 - a23 * a31;
                const b11 = a22 * a33 - a23 * a32;
                return b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
              }
              add(mat) {
                const self = this;
                self.m00 += mat.m00;
                self.m01 += mat.m01;
                self.m02 += mat.m02;
                self.m03 += mat.m03;
                self.m04 += mat.m04;
                self.m05 += mat.m05;
                self.m06 += mat.m06;
                self.m07 += mat.m07;
                self.m08 += mat.m08;
                self.m09 += mat.m09;
                self.m10 += mat.m10;
                self.m11 += mat.m11;
                self.m12 += mat.m12;
                self.m13 += mat.m13;
                self.m14 += mat.m14;
                self.m15 += mat.m15;
                return self;
              }
              subtract(mat) {
                const self = this;
                self.m00 -= mat.m00;
                self.m01 -= mat.m01;
                self.m02 -= mat.m02;
                self.m03 -= mat.m03;
                self.m04 -= mat.m04;
                self.m05 -= mat.m05;
                self.m06 -= mat.m06;
                self.m07 -= mat.m07;
                self.m08 -= mat.m08;
                self.m09 -= mat.m09;
                self.m10 -= mat.m10;
                self.m11 -= mat.m11;
                self.m12 -= mat.m12;
                self.m13 -= mat.m13;
                self.m14 -= mat.m14;
                self.m15 -= mat.m15;
                return self;
              }
              multiply(mat) {
                return Mat4.multiply(this, this, mat);
              }
              multiplyScalar(scalar) {
                const self = this;
                self.m00 *= scalar;
                self.m01 *= scalar;
                self.m02 *= scalar;
                self.m03 *= scalar;
                self.m04 *= scalar;
                self.m05 *= scalar;
                self.m06 *= scalar;
                self.m07 *= scalar;
                self.m08 *= scalar;
                self.m09 *= scalar;
                self.m10 *= scalar;
                self.m11 *= scalar;
                self.m12 *= scalar;
                self.m13 *= scalar;
                self.m14 *= scalar;
                self.m15 *= scalar;
                return self;
              }
              translate(vec) {
                this.m12 += vec.x;
                this.m13 += vec.y;
                this.m14 += vec.z;
                return this;
              }
              transform(vec) {
                const {
                  x,
                  y,
                  z
                } = vec;
                const self = this;
                const a00 = self.m00;
                const a01 = self.m01;
                const a02 = self.m02;
                const a03 = self.m03;
                const a10 = self.m04;
                const a11 = self.m05;
                const a12 = self.m06;
                const a13 = self.m07;
                const a20 = self.m08;
                const a21 = self.m09;
                const a22 = self.m10;
                const a23 = self.m11;
                self.m12 = a00 * x + a10 * y + a20 * z + self.m12;
                self.m13 = a01 * x + a11 * y + a21 * z + self.m13;
                self.m14 = a02 * x + a12 * y + a22 * z + self.m14;
                self.m15 = a03 * x + a13 * y + a23 * z + self.m15;
                return self;
              }
              scale(vec) {
                const {
                  x,
                  y,
                  z
                } = vec;
                const self = this;
                self.m00 *= x;
                self.m01 *= x;
                self.m02 *= x;
                self.m03 *= x;
                self.m04 *= y;
                self.m05 *= y;
                self.m06 *= y;
                self.m07 *= y;
                self.m08 *= z;
                self.m09 *= z;
                self.m10 *= z;
                self.m11 *= z;
                return self;
              }
              rotate(rad, axis) {
                let x = axis.x;
                let y = axis.y;
                let z = axis.z;
                let len = sqrt$2(x * x + y * y + z * z);
                if (abs$1(len) < EPSILON) {
                  return null;
                }
                len = 1 / len;
                x *= len;
                y *= len;
                z *= len;
                const s = sin$1(rad);
                const c = cos$2(rad);
                const t = 1 - c;
                const self = this;
                const a00 = self.m00;
                const a01 = self.m01;
                const a02 = self.m02;
                const a03 = self.m03;
                const a10 = self.m04;
                const a11 = self.m05;
                const a12 = self.m06;
                const a13 = self.m07;
                const a20 = self.m08;
                const a21 = self.m09;
                const a22 = self.m10;
                const a23 = self.m11;
                const b00 = x * x * t + c;
                const b01 = y * x * t + z * s;
                const b02 = z * x * t - y * s;
                const b10 = x * y * t - z * s;
                const b11 = y * y * t + c;
                const b12 = z * y * t + x * s;
                const b20 = x * z * t + y * s;
                const b21 = y * z * t - x * s;
                const b22 = z * z * t + c;
                self.m00 = a00 * b00 + a10 * b01 + a20 * b02;
                self.m01 = a01 * b00 + a11 * b01 + a21 * b02;
                self.m02 = a02 * b00 + a12 * b01 + a22 * b02;
                self.m03 = a03 * b00 + a13 * b01 + a23 * b02;
                self.m04 = a00 * b10 + a10 * b11 + a20 * b12;
                self.m05 = a01 * b10 + a11 * b11 + a21 * b12;
                self.m06 = a02 * b10 + a12 * b11 + a22 * b12;
                self.m07 = a03 * b10 + a13 * b11 + a23 * b12;
                self.m08 = a00 * b20 + a10 * b21 + a20 * b22;
                self.m09 = a01 * b20 + a11 * b21 + a21 * b22;
                self.m10 = a02 * b20 + a12 * b21 + a22 * b22;
                self.m11 = a03 * b20 + a13 * b21 + a23 * b22;
                return self;
              }
              getTranslation(out) {
                out.x = this.m12;
                out.y = this.m13;
                out.z = this.m14;
                return out;
              }
              getScale(out) {
                const self = this;
                const m00 = m3_1.m00 = self.m00;
                const m01 = m3_1.m01 = self.m01;
                const m02 = m3_1.m02 = self.m02;
                const m04 = m3_1.m03 = self.m04;
                const m05 = m3_1.m04 = self.m05;
                const m06 = m3_1.m05 = self.m06;
                const m08 = m3_1.m06 = self.m08;
                const m09 = m3_1.m07 = self.m09;
                const m10 = m3_1.m08 = self.m10;
                out.x = sqrt$2(m00 * m00 + m01 * m01 + m02 * m02);
                out.y = sqrt$2(m04 * m04 + m05 * m05 + m06 * m06);
                out.z = sqrt$2(m08 * m08 + m09 * m09 + m10 * m10);
                if (Mat3.determinant(m3_1) < 0) {
                  out.x *= -1;
                }
                return out;
              }
              getRotation(out) {
                const self = this;
                const sx = Vec3.set(v3_1, self.m00, self.m01, self.m02).length();
                const sy = Vec3.set(v3_1, self.m04, self.m05, self.m06).length();
                const sz = Vec3.set(v3_1, self.m08, self.m09, self.m10).length();
                m3_1.m00 = self.m00 / sx;
                m3_1.m01 = self.m01 / sx;
                m3_1.m02 = self.m02 / sx;
                m3_1.m03 = self.m04 / sy;
                m3_1.m04 = self.m05 / sy;
                m3_1.m05 = self.m06 / sy;
                m3_1.m06 = self.m08 / sz;
                m3_1.m07 = self.m09 / sz;
                m3_1.m08 = self.m10 / sz;
                const det = Mat3.determinant(m3_1);
                if (det < 0) {
                  m3_1.m00 *= -1;
                  m3_1.m01 *= -1;
                  m3_1.m02 *= -1;
                }
                return Quat.fromMat3(out, m3_1);
              }
              fromRTS(q, v, s) {
                return Mat4.fromSRT(this, q, v, s);
              }
              fromSRT(q, v, s) {
                return Mat4.fromSRT(this, q, v, s);
              }
              fromQuat(q) {
                return Mat4.fromQuat(this, q);
              }
            } exports("M", Mat4);
            _class$4 = Mat4;
            Mat4.IDENTITY = Object.freeze(new _class$4());
            const v3_1 = new Vec3();
            const m3_1 = new Mat3();
            CCClass.fastDefine('cc.Mat4', Mat4, {
              m00: 1,
              m01: 0,
              m02: 0,
              m03: 0,
              m04: 0,
              m05: 1,
              m06: 0,
              m07: 0,
              m08: 0,
              m09: 0,
              m10: 1,
              m11: 0,
              m12: 0,
              m13: 0,
              m14: 0,
              m15: 1
            });
            legacyCC.Mat4 = Mat4;
            function mat4(m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33) {
              return new Mat4(m00, m01, m02, m03, m10, m11, m12, m13, m20, m21, m22, m23, m30, m31, m32, m33);
            }
            legacyCC.mat4 = mat4;

            const abs = Math.abs;
            const max$3 = Math.max;
            const min$2 = Math.min;
            const PI = Math.PI;
            const acos$1 = Math.acos;
            const sin = Math.sin;
            const cos$1 = Math.cos;
            const sqrt$1 = Math.sqrt;
            const atan2 = Math.atan2;
            const ceil = Math.ceil;
            const floor = Math.floor;
            const round = Math.round;
            function freezeVec2(x, y) {
              return Object.freeze(new Vec2(x, y));
            }
            class Vec2 extends ValueType {
              static clone(a) {
                return new Vec2(a.x, a.y);
              }
              static copy(out, a) {
                out.x = a.x;
                out.y = a.y;
                return out;
              }
              static set(out, x, y) {
                out.x = x;
                out.y = y;
                return out;
              }
              static add(out, a, b) {
                out.x = a.x + b.x;
                out.y = a.y + b.y;
                return out;
              }
              static subtract(out, a, b) {
                out.x = a.x - b.x;
                out.y = a.y - b.y;
                return out;
              }
              static multiply(out, a, b) {
                out.x = a.x * b.x;
                out.y = a.y * b.y;
                return out;
              }
              static divide(out, a, b) {
                out.x = a.x / b.x;
                out.y = a.y / b.y;
                return out;
              }
              static ceil(out, a) {
                out.x = ceil(a.x);
                out.y = ceil(a.y);
                return out;
              }
              static floor(out, a) {
                out.x = floor(a.x);
                out.y = floor(a.y);
                return out;
              }
              static min(out, a, b) {
                out.x = min$2(a.x, b.x);
                out.y = min$2(a.y, b.y);
                return out;
              }
              static max(out, a, b) {
                out.x = max$3(a.x, b.x);
                out.y = max$3(a.y, b.y);
                return out;
              }
              static round(out, a) {
                out.x = round(a.x);
                out.y = round(a.y);
                return out;
              }
              static multiplyScalar(out, a, b) {
                out.x = a.x * b;
                out.y = a.y * b;
                return out;
              }
              static scaleAndAdd(out, a, b, scale) {
                out.x = a.x + b.x * scale;
                out.y = a.y + b.y * scale;
                return out;
              }
              static distance(a, b) {
                const x = b.x - a.x;
                const y = b.y - a.y;
                return sqrt$1(x * x + y * y);
              }
              static squaredDistance(a, b) {
                const x = b.x - a.x;
                const y = b.y - a.y;
                return x * x + y * y;
              }
              static len(a) {
                const x = a.x;
                const y = a.y;
                return sqrt$1(x * x + y * y);
              }
              static lengthSqr(a) {
                const x = a.x;
                const y = a.y;
                return x * x + y * y;
              }
              static negate(out, a) {
                out.x = -a.x;
                out.y = -a.y;
                return out;
              }
              static inverse(out, a) {
                out.x = 1.0 / a.x;
                out.y = 1.0 / a.y;
                return out;
              }
              static inverseSafe(out, a) {
                const x = a.x;
                const y = a.y;
                if (abs(x) < EPSILON) {
                  out.x = 0;
                } else {
                  out.x = 1.0 / x;
                }
                if (abs(y) < EPSILON) {
                  out.y = 0;
                } else {
                  out.y = 1.0 / y;
                }
                return out;
              }
              static normalize(out, a) {
                const x = a.x;
                const y = a.y;
                let len = x * x + y * y;
                if (len > 0) {
                  len = 1 / sqrt$1(len);
                  out.x = x * len;
                  out.y = y * len;
                } else {
                  out.x = 0;
                  out.y = 0;
                }
                return out;
              }
              static dot(a, b) {
                return a.x * b.x + a.y * b.y;
              }
              static cross(out, a, b) {
                if (out instanceof Vec3) {
                  out.x = out.y = 0;
                  out.z = a.x * b.y - a.y * b.x;
                  return out;
                } else {
                  return out.x * a.y - out.y * a.x;
                }
              }
              static lerp(out, a, b, t) {
                const x = a.x;
                const y = a.y;
                out.x = x + t * (b.x - x);
                out.y = y + t * (b.y - y);
                return out;
              }
              static random(out, scale) {
                scale = scale || 1.0;
                const r = random() * 2.0 * PI;
                out.x = cos$1(r) * scale;
                out.y = sin(r) * scale;
                return out;
              }
              static transformMat3(out, a, m) {
                const x = a.x;
                const y = a.y;
                out.x = m.m00 * x + m.m03 * y + m.m06;
                out.y = m.m01 * x + m.m04 * y + m.m07;
                return out;
              }
              static transformMat4(out, a, m) {
                const x = a.x;
                const y = a.y;
                out.x = m.m00 * x + m.m04 * y + m.m12;
                out.y = m.m01 * x + m.m05 * y + m.m13;
                return out;
              }
              static str(a) {
                return `Vec2(${a.x}, ${a.y})`;
              }
              static toArray(out, v, ofs = 0) {
                out[ofs + 0] = v.x;
                out[ofs + 1] = v.y;
                return out;
              }
              static fromArray(out, arr, ofs = 0) {
                out.x = arr[ofs + 0];
                out.y = arr[ofs + 1];
                return out;
              }
              static strictEquals(a, b) {
                return a.x === b.x && a.y === b.y;
              }
              static equals(a, b, epsilon = EPSILON) {
                return abs(a.x - b.x) <= epsilon * max$3(1.0, abs(a.x), abs(b.x)) && abs(a.y - b.y) <= epsilon * max$3(1.0, abs(a.y), abs(b.y));
              }
              static angle(a, b) {
                const magSqr1 = a.x * a.x + a.y * a.y;
                const magSqr2 = b.x * b.x + b.y * b.y;
                if (magSqr1 === 0 || magSqr2 === 0) {
                  return 0.0;
                }
                const dot = a.x * b.x + a.y * b.y;
                let cosine = dot / sqrt$1(magSqr1 * magSqr2);
                cosine = clamp(cosine, -1, 1.0);
                return acos$1(cosine);
              }
              constructor(x, y) {
                super();
                if (typeof x === 'object') {
                  this.x = x.x;
                  this.y = x.y;
                } else {
                  this.x = x || 0;
                  this.y = y || 0;
                }
              }
              clone() {
                return new Vec2(this.x, this.y);
              }
              set(x, y) {
                if (typeof x === 'object') {
                  this.x = x.x;
                  this.y = x.y;
                } else {
                  this.x = x || 0;
                  this.y = y || 0;
                }
                return this;
              }
              equals(other, epsilon = EPSILON) {
                return Vec2.equals(this, other, epsilon);
              }
              equals2f(x, y, epsilon = EPSILON) {
                return abs(this.x - x) <= epsilon * max$3(1.0, abs(this.x), abs(x)) && abs(this.y - y) <= epsilon * max$3(1.0, abs(this.y), abs(y));
              }
              strictEquals(other) {
                return other && this.x === other.x && this.y === other.y;
              }
              strictEquals2f(x, y) {
                return this.x === x && this.y === y;
              }
              toString() {
                return `(${this.x}, ${this.y})`;
              }
              lerp(to, ratio) {
                const x = this.x;
                const y = this.y;
                this.x = x + ratio * (to.x - x);
                this.y = y + ratio * (to.y - y);
                return this;
              }
              clampf(minInclusive, maxInclusive) {
                this.x = clamp(this.x, minInclusive.x, maxInclusive.x);
                this.y = clamp(this.y, minInclusive.y, maxInclusive.y);
                return this;
              }
              add(other) {
                this.x += other.x;
                this.y += other.y;
                return this;
              }
              add2f(x, y) {
                this.x += x;
                this.y += y;
                return this;
              }
              subtract(other) {
                this.x -= other.x;
                this.y -= other.y;
                return this;
              }
              subtract2f(x, y) {
                this.x -= x;
                this.y -= y;
                return this;
              }
              multiplyScalar(scalar) {
                if (typeof scalar === 'object') {
                  warnID(16359);
                }
                this.x *= scalar;
                this.y *= scalar;
                return this;
              }
              multiply(other) {
                if (typeof other !== 'object') {
                  warnID(16360);
                }
                this.x *= other.x;
                this.y *= other.y;
                return this;
              }
              multiply2f(x, y) {
                this.x *= x;
                this.y *= y;
                return this;
              }
              divide(other) {
                this.x /= other.x;
                this.y /= other.y;
                return this;
              }
              divide2f(x, y) {
                this.x /= x;
                this.y /= y;
                return this;
              }
              negative() {
                this.x = -this.x;
                this.y = -this.y;
                return this;
              }
              dot(other) {
                return this.x * other.x + this.y * other.y;
              }
              cross(other) {
                return this.x * other.y - this.y * other.x;
              }
              length() {
                return sqrt$1(this.x * this.x + this.y * this.y);
              }
              lengthSqr() {
                return this.x * this.x + this.y * this.y;
              }
              normalize() {
                const self = this;
                const x = self.x;
                const y = self.y;
                let len = x * x + y * y;
                if (len > 0) {
                  len = 1 / sqrt$1(len);
                  self.x *= len;
                  self.y *= len;
                }
                return self;
              }
              angle(other) {
                const magSqr1 = this.lengthSqr();
                const magSqr2 = other.lengthSqr();
                if (magSqr1 === 0 || magSqr2 === 0) {
                  return 0.0;
                }
                const dot = this.dot(other);
                let cosine = dot / sqrt$1(magSqr1 * magSqr2);
                cosine = clamp(cosine, -1, 1.0);
                return acos$1(cosine);
              }
              signAngle(other) {
                const cross = this.cross(other);
                const dot = this.dot(other);
                return atan2(cross, dot);
              }
              rotate(radians) {
                const x = this.x;
                const y = this.y;
                const s = sin(radians);
                const c = cos$1(radians);
                this.x = c * x - s * y;
                this.y = s * x + c * y;
                return this;
              }
              project(other) {
                const scalar = this.dot(other) / other.dot(other);
                this.x = other.x * scalar;
                this.y = other.y * scalar;
                return this;
              }
              transformMat4(matrix) {
                const x = this.x;
                const y = this.y;
                this.x = matrix.m00 * x + matrix.m04 * y + matrix.m12;
                this.y = matrix.m01 * x + matrix.m05 * y + matrix.m13;
                return this;
              }
              toVec3() {
                return new Vec3(this.x, this.y, 0);
              }
            } exports("V", Vec2);
            Vec2.ZERO = freezeVec2(0, 0);
            Vec2.ONE = freezeVec2(1, 1);
            Vec2.NEG_ONE = freezeVec2(-1, -1);
            Vec2.UNIT_X = freezeVec2(1, 0);
            Vec2.UNIT_Y = freezeVec2(0, 1);
            CCClass.fastDefine('cc.Vec2', Vec2, {
              x: 0,
              y: 0
            });
            legacyCC.Vec2 = Vec2;
            function v2$1(x, y) {
              return new Vec2(x, y);
            }
            legacyCC.v2 = v2$1;

            replaceProperty(Vec2, 'Vec2', [{
              name: 'sub',
              newName: 'subtract',
              target: Vec2,
              targetName: 'Vec2'
            }, {
              name: 'mul',
              newName: 'multiply',
              target: Vec2,
              targetName: 'Vec2'
            }, {
              name: 'div',
              newName: 'divide',
              target: Vec2,
              targetName: 'Vec2'
            }, {
              name: 'dist',
              newName: 'distance',
              target: Vec2,
              targetName: 'Vec2'
            }, {
              name: 'sqrDist',
              newName: 'squaredDistance',
              target: Vec2,
              targetName: 'Vec2'
            }, {
              name: 'mag',
              newName: 'len',
              target: Vec2,
              targetName: 'Vec2'
            }, {
              name: 'sqrMag',
              newName: 'lengthSqr',
              target: Vec2,
              targetName: 'Vec2'
            }, {
              name: 'scale',
              newName: 'multiplyScalar',
              target: Vec2,
              targetName: 'Vec2'
            }, {
              name: 'exactEquals',
              newName: 'strictEquals',
              target: Vec2,
              targetName: 'Vec2'
            }]);
            replaceProperty(Vec2.prototype, 'Vec2', [{
              name: 'mag',
              newName: 'length',
              target: Vec2.prototype,
              targetName: 'Vec2'
            }, {
              name: 'magSqr',
              newName: 'lengthSqr',
              target: Vec2.prototype,
              targetName: 'Vec2'
            }, {
              name: 'scale',
              newName: 'multiplyScalar',
              target: Vec2.prototype,
              targetName: 'Vec2'
            }, {
              name: 'exactEquals',
              newName: 'strictEquals',
              target: Vec2.prototype,
              targetName: 'Vec2'
            }]);
            replaceProperty(Vec3, 'Vec3', [{
              name: 'sub',
              newName: 'subtract',
              target: Vec3,
              targetName: 'Vec3'
            }, {
              name: 'mul',
              newName: 'multiply',
              target: Vec3,
              targetName: 'Vec3'
            }, {
              name: 'div',
              newName: 'divide',
              target: Vec3,
              targetName: 'Vec3'
            }, {
              name: 'dist',
              newName: 'distance',
              target: Vec3,
              targetName: 'Vec3'
            }, {
              name: 'sqrDist',
              newName: 'squaredDistance',
              target: Vec3,
              targetName: 'Vec3'
            }, {
              name: 'mag',
              newName: 'len',
              target: Vec3,
              targetName: 'Vec3'
            }, {
              name: 'sqrMag',
              newName: 'lengthSqr',
              target: Vec3,
              targetName: 'Vec3'
            }, {
              name: 'scale',
              newName: 'multiplyScalar',
              target: Vec3,
              targetName: 'Vec3'
            }, {
              name: 'exactEquals',
              newName: 'strictEquals',
              target: Vec3,
              targetName: 'Vec3'
            }]);
            replaceProperty(Vec3.prototype, 'Vec3', [{
              name: 'mag',
              newName: 'length',
              target: Vec3.prototype,
              targetName: 'Vec3'
            }, {
              name: 'magSqr',
              newName: 'lengthSqr',
              target: Vec3.prototype,
              targetName: 'Vec3'
            }, {
              name: 'scale',
              newName: 'multiplyScalar',
              target: Vec3.prototype,
              targetName: 'Vec3'
            }, {
              name: 'exactEquals',
              newName: 'strictEquals',
              target: Vec3.prototype,
              targetName: 'Vec3'
            }]);
            replaceProperty(Vec4, 'Vec4', [{
              name: 'sub',
              newName: 'subtract',
              target: Vec4,
              targetName: 'Vec4'
            }, {
              name: 'mul',
              newName: 'multiply',
              target: Vec4,
              targetName: 'Vec4'
            }, {
              name: 'div',
              newName: 'divide',
              target: Vec4,
              targetName: 'Vec4'
            }, {
              name: 'dist',
              newName: 'distance',
              target: Vec4,
              targetName: 'Vec4'
            }, {
              name: 'sqrDist',
              newName: 'squaredDistance',
              target: Vec4,
              targetName: 'Vec4'
            }, {
              name: 'mag',
              newName: 'len',
              target: Vec4,
              targetName: 'Vec4'
            }, {
              name: 'sqrMag',
              newName: 'lengthSqr',
              target: Vec4,
              targetName: 'Vec4'
            }, {
              name: 'scale',
              newName: 'multiplyScalar',
              target: Vec4,
              targetName: 'Vec4'
            }, {
              name: 'exactEquals',
              newName: 'strictEquals',
              target: Vec4,
              targetName: 'Vec4'
            }]);
            replaceProperty(Vec4.prototype, 'Vec4', [{
              name: 'mag',
              newName: 'length',
              target: Vec4.prototype,
              targetName: 'Vec4'
            }, {
              name: 'magSqr',
              newName: 'lengthSqr',
              target: Vec4.prototype,
              targetName: 'Vec4'
            }, {
              name: 'scale',
              newName: 'multiplyScalar',
              target: Vec4.prototype,
              targetName: 'Vec4'
            }, {
              name: 'exactEquals',
              newName: 'strictEquals',
              target: Vec4.prototype,
              targetName: 'Vec4'
            }]);
            replaceProperty(Quat, 'Quat', [{
              name: 'mag',
              newName: 'len',
              target: Quat,
              targetName: 'Quat'
            }, {
              name: 'mul',
              newName: 'multiply',
              target: Quat,
              targetName: 'Quat'
            }, {
              name: 'sqrMag',
              newName: 'lengthSqr',
              target: Quat,
              targetName: 'Quat'
            }, {
              name: 'scale',
              newName: 'multiplyScalar',
              target: Quat,
              targetName: 'Quat'
            }, {
              name: 'exactEquals',
              newName: 'strictEquals',
              target: Quat,
              targetName: 'Quat'
            }]);
            replaceProperty(Quat.prototype, 'Quat', [{
              name: 'scale',
              newName: 'multiplyScalar',
              target: Quat.prototype,
              targetName: 'Quat'
            }, {
              name: 'exactEquals',
              newName: 'strictEquals',
              target: Quat.prototype,
              targetName: 'Quat'
            }]);
            replaceProperty(Color, 'Color', [{
              name: 'sub',
              newName: 'subtract',
              target: Color,
              targetName: 'Color'
            }, {
              name: 'mul',
              newName: 'multiply',
              target: Color,
              targetName: 'Color'
            }, {
              name: 'div',
              newName: 'divide',
              target: Color,
              targetName: 'Color'
            }, {
              name: 'exactEquals',
              newName: 'strictEquals',
              target: Color,
              targetName: 'Color'
            }, {
              name: 'fromHex',
              newName: 'fromHEX',
              customFunction(...args) {
                const arg1 = args[1].toString(16);
                return legacyCC.Color.fromHEX(args[0], arg1);
              }
            }]);
            replaceProperty(Mat3, 'Mat3', [{
              name: 'sub',
              newName: 'subtract',
              target: Mat3,
              targetName: 'Mat3'
            }, {
              name: 'mul',
              newName: 'multiply',
              target: Mat3,
              targetName: 'Mat3'
            }, {
              name: 'exactEquals',
              newName: 'strictEquals',
              target: Mat3,
              targetName: 'Mat3'
            }, {
              name: 'transfrom',
              newName: 'transform',
              target: Mat3,
              targetName: 'Mat3'
            }]);
            replaceProperty(Mat3.prototype, 'Mat3', [{
              name: 'sub',
              newName: 'subtract',
              target: Mat3.prototype,
              targetName: 'Mat3'
            }, {
              name: 'mul',
              newName: 'multiply',
              target: Mat3.prototype,
              targetName: 'Mat3'
            }, {
              name: 'mulScalar',
              newName: 'multiplyScalar',
              target: Mat3.prototype,
              targetName: 'Mat3'
            }, {
              name: 'exactEquals',
              newName: 'strictEquals',
              target: Mat3.prototype,
              targetName: 'Mat3'
            }]);
            replaceProperty(Mat4, 'Mat4', [{
              name: 'sub',
              newName: 'subtract',
              target: Mat4,
              targetName: 'Mat4'
            }, {
              name: 'mul',
              newName: 'multiply',
              target: Mat4,
              targetName: 'Mat4'
            }, {
              name: 'exactEquals',
              newName: 'strictEquals',
              target: Mat4,
              targetName: 'Mat4'
            }]);
            replaceProperty(Mat4.prototype, 'Mat4', [{
              name: 'sub',
              newName: 'subtract',
              target: Mat4.prototype,
              targetName: 'Mat4'
            }, {
              name: 'mul',
              newName: 'multiply',
              target: Mat4.prototype,
              targetName: 'Mat4'
            }, {
              name: 'mulScalar',
              newName: 'multiplyScalar',
              target: Mat4.prototype,
              targetName: 'Mat4'
            }, {
              name: 'exactEquals',
              newName: 'strictEquals',
              target: Mat4.prototype,
              targetName: 'Mat4'
            }]);

            let MathType; exports("b3", MathType);
            (function (MathType) {
              MathType[MathType["VEC2"] = 0] = "VEC2";
              MathType[MathType["VEC3"] = 1] = "VEC3";
              MathType[MathType["VEC4"] = 2] = "VEC4";
              MathType[MathType["QUATERNION"] = 3] = "QUATERNION";
              MathType[MathType["MAT3"] = 4] = "MAT3";
              MathType[MathType["MAT4"] = 5] = "MAT4";
              MathType[MathType["SIZE"] = 6] = "SIZE";
              MathType[MathType["RECT"] = 7] = "RECT";
              MathType[MathType["COLOR"] = 8] = "COLOR";
            })(MathType || (exports("b3", MathType = {})));
            {
              const defineAttr = (proto, name, offset) => {
                Object.defineProperty(proto, name, {
                  configurable: true,
                  enumerable: true,
                  get() {
                    return this._data()[offset];
                  },
                  set(v) {
                    this._data()[offset] = v;
                  }
                });
              };
              const extendType = (proto, parentProto, typ) => {
                proto._data = function _data() {
                  if (!this.__data) {
                    this.__data = new Float32Array(this.underlyingData());
                  }
                  return this.__data;
                };
                Object.setPrototypeOf(proto, parentProto);
                Object.defineProperty(proto, 'type', {
                  configurable: true,
                  enumerable: true,
                  writable: false,
                  value: typ
                });
              };
              const inheritCCClass = (ctor, parentCtor) => {
                for (const attrName of ['__cid__', '__classname__']) {
                  Object.defineProperty(ctor.prototype, attrName, {
                    value: parentCtor.prototype[attrName],
                    writable: false,
                    enumerable: false,
                    configurable: true
                  });
                }
                for (const staticKey of ['__attrs__', '__props__', '__values__']) {
                  ctor[staticKey] = parentCtor[staticKey];
                }
              };
              extendType(jsb.Mat4.prototype, Mat4.prototype, MathType.MAT4);
              for (let i = 0; i < 16; i++) {
                const numb = `0${i}`;
                defineAttr(jsb.Mat4.prototype, `m${numb.substring(numb.length - 2)}`, i);
              }
              for (let i = 0; i < 9; i++) {
                const numb = `0${i}`;
                defineAttr(jsb.Mat3.prototype, `m${numb.substring(numb.length - 2)}`, i);
              }
              extendType(jsb.Mat3.prototype, Mat3.prototype, MathType.MAT3);
              defineAttr(jsb.Vec2.prototype, 'x', 0);
              defineAttr(jsb.Vec2.prototype, 'y', 1);
              extendType(jsb.Vec2.prototype, Vec2.prototype, MathType.VEC2);
              defineAttr(jsb.Vec3.prototype, 'x', 0);
              defineAttr(jsb.Vec3.prototype, 'y', 1);
              defineAttr(jsb.Vec3.prototype, 'z', 2);
              extendType(jsb.Vec3.prototype, Vec3.prototype, MathType.VEC3);
              defineAttr(jsb.Vec4.prototype, 'x', 0);
              defineAttr(jsb.Vec4.prototype, 'y', 1);
              defineAttr(jsb.Vec4.prototype, 'z', 2);
              defineAttr(jsb.Vec4.prototype, 'w', 3);
              extendType(jsb.Vec4.prototype, Vec4.prototype, MathType.VEC4);
              defineAttr(jsb.Quat.prototype, 'x', 0);
              defineAttr(jsb.Quat.prototype, 'y', 1);
              defineAttr(jsb.Quat.prototype, 'z', 2);
              defineAttr(jsb.Quat.prototype, 'w', 3);
              extendType(jsb.Quat.prototype, Quat.prototype, MathType.QUATERNION);
              Object.setPrototypeOf(jsb.Color.prototype, Color.prototype);
              Object.defineProperty(jsb.Color.prototype, 'type', {
                configurable: true,
                enumerable: true,
                writable: false,
                value: MathType.COLOR
              });
              inheritCCClass(jsb.Vec4, Vec4);
              inheritCCClass(jsb.Vec3, Vec3);
              inheritCCClass(jsb.Vec2, Vec2);
              inheritCCClass(jsb.Mat4, Mat4);
              inheritCCClass(jsb.Mat3, Mat3);
              inheritCCClass(jsb.Color, Color);
              inheritCCClass(jsb.Quat, Quat);
            }

            var _class$3;
            class Size extends ValueType {
              static lerp(out, from, to, ratio) {
                out.width = from.width + (to.width - from.width) * ratio;
                out.height = from.height + (to.height - from.height) * ratio;
                return out;
              }
              static equals(a, b) {
                return a.width === b.width && a.height === b.height;
              }
              set x(val) {
                this.width = val;
              }
              get x() {
                return this.width;
              }
              set y(val) {
                this.height = val;
              }
              get y() {
                return this.height;
              }
              constructor(width, height) {
                super();
                if (typeof width === 'object') {
                  this.width = width.width;
                  this.height = width.height;
                } else {
                  this.width = width || 0;
                  this.height = height || 0;
                }
              }
              clone() {
                return new Size(this.width, this.height);
              }
              set(width, height) {
                if (typeof width === 'object') {
                  this.height = width.height;
                  this.width = width.width;
                } else {
                  this.width = width || 0;
                  this.height = height || 0;
                }
                return this;
              }
              equals(other) {
                return this.width === other.width && this.height === other.height;
              }
              lerp(to, ratio) {
                this.width += (to.width - this.width) * ratio;
                this.height += (to.height - this.height) * ratio;
                return this;
              }
              toString() {
                return `(${this.width}, ${this.height})`;
              }
            } exports("Y", Size);
            _class$3 = Size;
            Size.ZERO = Object.freeze(new _class$3(0, 0));
            Size.ONE = Object.freeze(new _class$3(1, 1));
            CCClass.fastDefine('cc.Size', Size, {
              width: 0,
              height: 0
            });
            function size(width = 0, height = 0) {
              return new Size(width, height);
            }
            legacyCC.size = size;
            legacyCC.Size = Size;

            const max$2 = Math.max;
            const min$1 = Math.min;
            class Rect extends ValueType {
              static fromMinMax(out, v1, v2) {
                const minX = min$1(v1.x, v2.x);
                const minY = min$1(v1.y, v2.y);
                const maxX = max$2(v1.x, v2.x);
                const maxY = max$2(v1.y, v2.y);
                out.x = minX;
                out.y = minY;
                out.width = maxX - minX;
                out.height = maxY - minY;
                return out;
              }
              static lerp(out, from, to, ratio) {
                const x = from.x;
                const y = from.y;
                const w = from.width;
                const h = from.height;
                out.x = x + (to.x - x) * ratio;
                out.y = y + (to.y - y) * ratio;
                out.width = w + (to.width - w) * ratio;
                out.height = h + (to.height - h) * ratio;
                return out;
              }
              static intersection(out, one, other) {
                const axMin = one.x;
                const ayMin = one.y;
                const axMax = one.x + one.width;
                const ayMax = one.y + one.height;
                const bxMin = other.x;
                const byMin = other.y;
                const bxMax = other.x + other.width;
                const byMax = other.y + other.height;
                out.x = max$2(axMin, bxMin);
                out.y = max$2(ayMin, byMin);
                out.width = min$1(axMax, bxMax) - out.x;
                out.height = min$1(ayMax, byMax) - out.y;
                return out;
              }
              static union(out, one, other) {
                const x = one.x;
                const y = one.y;
                const w = one.width;
                const h = one.height;
                const bx = other.x;
                const by = other.y;
                const bw = other.width;
                const bh = other.height;
                out.x = min$1(x, bx);
                out.y = min$1(y, by);
                out.width = max$2(x + w, bx + bw) - out.x;
                out.height = max$2(y + h, by + bh) - out.y;
                return out;
              }
              static equals(a, b) {
                return a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;
              }
              get xMin() {
                return this.x;
              }
              set xMin(value) {
                this.width += this.x - value;
                this.x = value;
              }
              get yMin() {
                return this.y;
              }
              set yMin(value) {
                this.height += this.y - value;
                this.y = value;
              }
              get xMax() {
                return this.x + this.width;
              }
              set xMax(value) {
                this.width = value - this.x;
              }
              get yMax() {
                return this.y + this.height;
              }
              set yMax(value) {
                this.height = value - this.y;
              }
              get center() {
                return new Vec2(this.x + this.width * 0.5, this.y + this.height * 0.5);
              }
              set center(value) {
                this.x = value.x - this.width * 0.5;
                this.y = value.y - this.height * 0.5;
              }
              get origin() {
                return new Vec2(this.x, this.y);
              }
              set origin(value) {
                this.x = value.x;
                this.y = value.y;
              }
              get size() {
                return new Size(this.width, this.height);
              }
              set size(value) {
                this.width = value.width;
                this.height = value.height;
              }
              set z(val) {
                this.width = val;
              }
              get z() {
                return this.width;
              }
              set w(val) {
                this.height = val;
              }
              get w() {
                return this.height;
              }
              constructor(x, y, width, height) {
                super();
                if (typeof x === 'object') {
                  this.x = x.x;
                  this.y = x.y;
                  this.width = x.width;
                  this.height = x.height;
                } else {
                  this.x = x || 0;
                  this.y = y || 0;
                  this.width = width || 0;
                  this.height = height || 0;
                }
              }
              clone() {
                return new Rect(this.x, this.y, this.width, this.height);
              }
              set(x, y, width, height) {
                const self = this;
                if (typeof x === 'object') {
                  self.x = x.x;
                  self.y = x.y;
                  self.width = x.width;
                  self.height = x.height;
                } else {
                  self.x = x || 0;
                  self.y = y || 0;
                  self.width = width || 0;
                  self.height = height || 0;
                }
                return self;
              }
              equals(other) {
                const self = this;
                return self.x === other.x && self.y === other.y && self.width === other.width && self.height === other.height;
              }
              lerp(to, ratio) {
                const self = this;
                const x = self.x;
                const y = self.y;
                const w = self.width;
                const h = self.height;
                self.x = x + (to.x - x) * ratio;
                self.y = y + (to.y - y) * ratio;
                self.width = w + (to.width - w) * ratio;
                self.height = h + (to.height - h) * ratio;
                return self;
              }
              toString() {
                const self = this;
                return `(${self.x}, ${self.y}, ${self.width}, ${self.height})`;
              }
              intersects(other) {
                const self = this;
                const maxax = self.x + self.width;
                const maxay = self.y + self.height;
                const maxbx = other.x + other.width;
                const maxby = other.y + other.height;
                return !(maxax < other.x || maxbx < self.x || maxay < other.y || maxby < self.y);
              }
              contains(point) {
                const self = this;
                return self.x <= point.x && self.x + self.width >= point.x && self.y <= point.y && self.y + self.height >= point.y;
              }
              containsRect(other) {
                const self = this;
                return self.x <= other.x && self.x + self.width >= other.x + other.width && self.y <= other.y && self.y + self.height >= other.y + other.height;
              }
              transformMat4(mat) {
                const self = this;
                const ol = self.x;
                const ob = self.y;
                const or = ol + self.width;
                const ot = ob + self.height;
                const lbx = mat.m00 * ol + mat.m04 * ob + mat.m12;
                const lby = mat.m01 * ol + mat.m05 * ob + mat.m13;
                const rbx = mat.m00 * or + mat.m04 * ob + mat.m12;
                const rby = mat.m01 * or + mat.m05 * ob + mat.m13;
                const ltx = mat.m00 * ol + mat.m04 * ot + mat.m12;
                const lty = mat.m01 * ol + mat.m05 * ot + mat.m13;
                const rtx = mat.m00 * or + mat.m04 * ot + mat.m12;
                const rty = mat.m01 * or + mat.m05 * ot + mat.m13;
                const minX = min$1(lbx, rbx, ltx, rtx);
                const maxX = max$2(lbx, rbx, ltx, rtx);
                const minY = min$1(lby, rby, lty, rty);
                const maxY = max$2(lby, rby, lty, rty);
                self.x = minX;
                self.y = minY;
                self.width = maxX - minX;
                self.height = maxY - minY;
                return self;
              }
              transformMat4ToPoints(mat, out_lb, out_lt, out_rt, out_rb) {
                const self = this;
                const ol = self.x;
                const ob = self.y;
                const or = ol + self.width;
                const ot = ob + self.height;
                out_lb.x = mat.m00 * ol + mat.m04 * ob + mat.m12;
                out_lb.y = mat.m01 * ol + mat.m05 * ob + mat.m13;
                out_rb.x = mat.m00 * or + mat.m04 * ob + mat.m12;
                out_rb.y = mat.m01 * or + mat.m05 * ob + mat.m13;
                out_lt.x = mat.m00 * ol + mat.m04 * ot + mat.m12;
                out_lt.y = mat.m01 * ol + mat.m05 * ot + mat.m13;
                out_rt.x = mat.m00 * or + mat.m04 * ot + mat.m12;
                out_rt.y = mat.m01 * or + mat.m05 * ot + mat.m13;
              }
            } exports("D", Rect);
            CCClass.fastDefine('cc.Rect', Rect, {
              x: 0,
              y: 0,
              width: 0,
              height: 0
            });
            legacyCC.Rect = Rect;
            function rect(x = 0, y = 0, width = 0, height = 0) {
              return new Rect(x, y, width, height);
            }
            legacyCC.rect = rect;

            const MATH_FLOAT_ARRAY = exports("az", Float32Array );
            class MathBase extends ValueType {
              static createFloatArray(size) {
                return new MATH_FLOAT_ARRAY(size);
              }
              get array() {
                return this._array;
              }
            } exports("aA", MathBase);

            var math = /*#__PURE__*/Object.freeze({
                __proto__: null,
                Color: Color,
                EPSILON: EPSILON,
                HALF_PI: HALF_PI,
                MATH_FLOAT_ARRAY: MATH_FLOAT_ARRAY,
                Mat3: Mat3,
                Mat4: Mat4,
                MathBase: MathBase,
                Quat: Quat,
                Rect: Rect,
                Size: Size,
                TWO_PI: TWO_PI,
                Vec2: Vec2,
                Vec3: Vec3,
                Vec4: Vec4,
                absMax: absMax,
                absMaxComponent: absMaxComponent,
                approx: approx,
                bits: bits,
                clamp: clamp,
                clamp01: clamp01,
                color: color,
                enumerableProps: enumerableProps,
                equals: equals,
                floatToHalf: floatToHalf,
                halfToFloat: halfToFloat,
                inverseLerp: inverseLerp,
                lerp: lerp,
                mat4: mat4,
                nextPow2: nextPow2,
                pingPong: pingPong,
                preTransforms: preTransforms,
                pseudoRandom: pseudoRandom,
                pseudoRandomRange: pseudoRandomRange,
                pseudoRandomRangeInt: pseudoRandomRangeInt,
                quat: quat,
                random: random,
                randomRange: randomRange,
                randomRangeInt: randomRangeInt,
                rect: rect,
                repeat: repeat,
                setRandGenerator: setRandGenerator,
                size: size,
                toDegree: toDegree,
                toRadian: toRadian,
                v2: v2$1,
                v3: v3,
                v4: v4
            });
            exports("ac", math);

            const X = new Vec3();
            const Y = new Vec3();
            const Z = new Vec3();
            const d = new Vec3();
            const min = new Vec3();
            const max$1 = new Vec3();
            const u = new Array(3);
            const e = new Array(3);
            function point_plane(point, plane_) {
              return Vec3.dot(plane_.n, point) - plane_.d;
            }
            function pt_point_plane(out, point, plane_) {
              const t = point_plane(point, plane_);
              return Vec3.subtract(out, point, Vec3.multiplyScalar(out, plane_.n, t));
            }
            function pt_point_aabb(out, point, aabb_) {
              Vec3.copy(out, point);
              Vec3.subtract(min, aabb_.center, aabb_.halfExtents);
              Vec3.add(max$1, aabb_.center, aabb_.halfExtents);
              out.x = out.x < min.x ? min.x : out.x;
              out.y = out.y < min.y ? min.y : out.y;
              out.z = out.z < min.z ? min.z : out.z;
              out.x = out.x > max$1.x ? max$1.x : out.x;
              out.y = out.y > max$1.y ? max$1.y : out.y;
              out.z = out.z > max$1.z ? max$1.z : out.z;
              return out;
            }
            function pt_point_obb(out, point, obb_) {
              Vec3.set(X, obb_.orientation.m00, obb_.orientation.m01, obb_.orientation.m02);
              Vec3.set(Y, obb_.orientation.m03, obb_.orientation.m04, obb_.orientation.m05);
              Vec3.set(Z, obb_.orientation.m06, obb_.orientation.m07, obb_.orientation.m08);
              u[0] = X;
              u[1] = Y;
              u[2] = Z;
              e[0] = obb_.halfExtents.x;
              e[1] = obb_.halfExtents.y;
              e[2] = obb_.halfExtents.z;
              Vec3.subtract(d, point, obb_.center);
              Vec3.set(out, obb_.center.x, obb_.center.y, obb_.center.z);
              for (let i = 0; i < 3; i++) {
                let dist = Vec3.dot(d, u[i]);
                if (dist > e[i]) {
                  dist = e[i];
                }
                if (dist < -e[i]) {
                  dist = -e[i];
                }
                out.x += dist * u[i].x;
                out.y += dist * u[i].y;
                out.z += dist * u[i].z;
              }
              return out;
            }
            function pt_point_line(out, point, linePointA, linePointB) {
              Vec3.subtract(X, linePointA, linePointB);
              const dir = X.clone();
              const dirSquaredLength = Vec3.lengthSqr(dir);
              if (dirSquaredLength === 0) {
                Vec3.copy(out, linePointA);
              } else {
                Vec3.subtract(X, point, linePointA);
                const t = Vec3.dot(X, dir) / dirSquaredLength;
                if (t < 0) {
                  Vec3.copy(out, linePointA);
                } else if (t > 1) {
                  Vec3.copy(out, linePointB);
                } else {
                  Vec3.scaleAndAdd(out, linePointA, dir, t);
                }
              }
            }

            var distance = /*#__PURE__*/Object.freeze({
                __proto__: null,
                point_plane: point_plane,
                pt_point_aabb: pt_point_aabb,
                pt_point_line: pt_point_line,
                pt_point_obb: pt_point_obb,
                pt_point_plane: pt_point_plane
            });

            let ShapeType;
            (function (ShapeType) {
              ShapeType[ShapeType["SHAPE_RAY"] = 1] = "SHAPE_RAY";
              ShapeType[ShapeType["SHAPE_LINE"] = 2] = "SHAPE_LINE";
              ShapeType[ShapeType["SHAPE_SPHERE"] = 4] = "SHAPE_SPHERE";
              ShapeType[ShapeType["SHAPE_AABB"] = 8] = "SHAPE_AABB";
              ShapeType[ShapeType["SHAPE_OBB"] = 16] = "SHAPE_OBB";
              ShapeType[ShapeType["SHAPE_PLANE"] = 32] = "SHAPE_PLANE";
              ShapeType[ShapeType["SHAPE_TRIANGLE"] = 64] = "SHAPE_TRIANGLE";
              ShapeType[ShapeType["SHAPE_FRUSTUM"] = 128] = "SHAPE_FRUSTUM";
              ShapeType[ShapeType["SHAPE_FRUSTUM_ACCURATE"] = 256] = "SHAPE_FRUSTUM_ACCURATE";
              ShapeType[ShapeType["SHAPE_CAPSULE"] = 512] = "SHAPE_CAPSULE";
              ShapeType[ShapeType["SHAPE_SPLINE"] = 1024] = "SHAPE_SPLINE";
            })(ShapeType || (ShapeType = {}));
            var ShapeType$1 = ShapeType;

            class Line {
              static create(sx, sy, sz, ex, ey, ez) {
                return new Line(sx, sy, sz, ex, ey, ez);
              }
              static clone(a) {
                return new Line(a.s.x, a.s.y, a.s.z, a.e.x, a.e.y, a.e.z);
              }
              static copy(out, a) {
                Vec3.copy(out.s, a.s);
                Vec3.copy(out.e, a.e);
                return out;
              }
              static fromPoints(out, start, end) {
                Vec3.copy(out.s, start);
                Vec3.copy(out.e, end);
                return out;
              }
              static set(out, sx, sy, sz, ex, ey, ez) {
                out.s.x = sx;
                out.s.y = sy;
                out.s.z = sz;
                out.e.x = ex;
                out.e.y = ey;
                out.e.z = ez;
                return out;
              }
              static len(a) {
                return Vec3.distance(a.s, a.e);
              }
              get type() {
                return this._type;
              }
              constructor(sx = 0, sy = 0, sz = 0, ex = 0, ey = 0, ez = -1) {
                this.s = undefined;
                this.e = undefined;
                this._type = undefined;
                this._type = ShapeType.SHAPE_LINE;
                this.s = new Vec3(sx, sy, sz);
                this.e = new Vec3(ex, ey, ez);
              }
              length() {
                return Vec3.distance(this.s, this.e);
              }
            }

            class Ray {
              static create(ox = 0, oy = 0, oz = 0, dx = 0, dy = 0, dz = 1) {
                return new Ray(ox, oy, oz, dx, dy, dz);
              }
              static clone(a) {
                return new Ray(a.o.x, a.o.y, a.o.z, a.d.x, a.d.y, a.d.z);
              }
              static copy(out, a) {
                Vec3.copy(out.o, a.o);
                Vec3.copy(out.d, a.d);
                return out;
              }
              static fromPoints(out, origin, target) {
                Vec3.copy(out.o, origin);
                Vec3.normalize(out.d, Vec3.subtract(out.d, target, origin));
                return out;
              }
              static set(out, ox, oy, oz, dx, dy, dz) {
                out.o.x = ox;
                out.o.y = oy;
                out.o.z = oz;
                out.d.x = dx;
                out.d.y = dy;
                out.d.z = dz;
                return out;
              }
              get type() {
                return this._type;
              }
              constructor(ox = 0, oy = 0, oz = 0, dx = 0, dy = 0, dz = -1) {
                this._type = ShapeType.SHAPE_RAY;
                this.o = new Vec3(ox, oy, oz);
                this.d = new Vec3(dx, dy, dz);
              }
              computeHit(out, distance) {
                Vec3.normalize(out, this.d);
                Vec3.scaleAndAdd(out, this.o, out, distance);
              }
            } exports("R", Ray);

            const _v3_tmp$2 = new Vec3();
            const _offset = new Vec3();
            const _min = new Vec3();
            const _max = new Vec3();
            function maxComponent(v) {
              return Math.max(Math.max(v.x, v.y), v.z);
            }
            class Sphere {
              static create(cx, cy, cz, r) {
                return new Sphere(cx, cy, cz, r);
              }
              static clone(p) {
                return new Sphere(p.center.x, p.center.y, p.center.z, p.radius);
              }
              static copy(out, p) {
                Vec3.copy(out.center, p.center);
                out.radius = p.radius;
                return out;
              }
              static fromPoints(out, minPos, maxPos) {
                Vec3.multiplyScalar(out.center, Vec3.add(_v3_tmp$2, minPos, maxPos), 0.5);
                out.radius = Vec3.subtract(_v3_tmp$2, maxPos, minPos).length() * 0.5;
                return out;
              }
              static set(out, cx, cy, cz, r) {
                out.center.x = cx;
                out.center.y = cy;
                out.center.z = cz;
                out.radius = r;
                return out;
              }
              get center() {
                return this._center;
              }
              set center(val) {
                this._center = val;
              }
              get radius() {
                return this._radius;
              }
              set radius(val) {
                this._radius = val;
              }
              get type() {
                return this._type;
              }
              constructor(cx = 0, cy = 0, cz = 0, r = 1) {
                this._type = ShapeType.SHAPE_SPHERE;
                this._center = new Vec3(cx, cy, cz);
                this._radius = r;
              }
              destroy() {}
              clone() {
                return Sphere.clone(this);
              }
              copy(a) {
                return Sphere.copy(this, a);
              }
              getBoundary(minPos, maxPos) {
                Vec3.set(minPos, this.center.x - this.radius, this.center.y - this.radius, this.center.z - this.radius);
                Vec3.set(maxPos, this.center.x + this.radius, this.center.y + this.radius, this.center.z + this.radius);
              }
              transform(m, pos, rot, scale, out) {
                Vec3.transformMat4(out.center, this.center, m);
                out.radius = this.radius * maxComponent(scale);
              }
              translateAndRotate(m, rot, out) {
                Vec3.transformMat4(out.center, this.center, m);
              }
              setScale(scale, out) {
                out.radius = this.radius * maxComponent(scale);
              }
              mergePoint(point) {
                if (this.radius < 0.0) {
                  this.center.set(point);
                  this.radius = 0.0;
                }
                Vec3.subtract(_offset, point, this.center);
                const dist = _offset.length();
                if (dist > this.radius) {
                  const half = (dist - this.radius) * 0.5;
                  this.radius += half;
                  Vec3.multiplyScalar(_offset, _offset, half / dist);
                  Vec3.add(this.center, this.center, _offset);
                }
              }
              mergePoints(points) {
                const length = points.length;
                if (length < 1) return;
                this.radius = -1;
                for (let i = 0; i < length; i++) {
                  this.mergePoint(points[i]);
                }
              }
              mergeAABB(a) {
                a.getBoundary(_min, _max);
                this.mergePoint(_min);
                this.mergePoint(_max);
              }
            } exports("a8", Sphere);

            const vec3SquaredDistance = Vec3.squaredDistance;
            const vec3Subtract = Vec3.subtract;
            const vec3Dot = Vec3.dot;
            const vec3Set$1 = Vec3.set;
            const vec3Cross = Vec3.cross;
            const vec3MultiplyScalar$1 = Vec3.multiplyScalar;
            const vec3Copy = Vec3.copy;
            const vec3Add$1 = Vec3.add;
            const vec3ScaleAndAdd = Vec3.scaleAndAdd;
            const mathMax = Math.max;
            const mathMin = Math.min;
            const mathAbs$2 = Math.abs;
            const rayPlane = function () {
              return function (ray, plane) {
                const denom = vec3Dot(ray.d, plane.n);
                if (mathAbs$2(denom) < Number.EPSILON) {
                  return 0;
                }
                const d = point_plane(ray.o, plane);
                const t = -d / denom;
                if (t < 0) {
                  return 0;
                }
                return t;
              };
            }();
            const rayTriangle = function () {
              const ab = v3();
              const ac = v3();
              const pvec = v3();
              const tvec = v3();
              const qvec = v3();
              return function (ray, triangle, doubleSided) {
                vec3Subtract(ab, triangle.b, triangle.a);
                vec3Subtract(ac, triangle.c, triangle.a);
                vec3Cross(pvec, ray.d, ac);
                const det = vec3Dot(ab, pvec);
                if (det < Number.EPSILON && (!doubleSided || det > -Number.EPSILON)) {
                  return 0;
                }
                const inv_det = 1 / det;
                vec3Subtract(tvec, ray.o, triangle.a);
                const u = vec3Dot(tvec, pvec) * inv_det;
                if (u < 0 || u > 1) {
                  return 0;
                }
                vec3Cross(qvec, tvec, ab);
                const v = vec3Dot(ray.d, qvec) * inv_det;
                if (v < 0 || u + v > 1) {
                  return 0;
                }
                const t = vec3Dot(ac, qvec) * inv_det;
                return t < 0 ? 0 : t;
              };
            }();
            const raySphere = function () {
              const e = v3();
              return function (ray, sphere) {
                const r = sphere.radius;
                const c = sphere.center;
                const o = ray.o;
                const d = ray.d;
                const rSq = r * r;
                vec3Subtract(e, c, o);
                const eSq = e.lengthSqr();
                const aLength = vec3Dot(e, d);
                const fSq = rSq - (eSq - aLength * aLength);
                if (fSq < 0) {
                  return 0;
                }
                const f = Math.sqrt(fSq);
                const t = eSq < rSq ? aLength + f : aLength - f;
                if (t < 0) {
                  return 0;
                }
                return t;
              };
            }();
            const rayAABB = function () {
              const min = v3();
              const max = v3();
              return function (ray, aabb) {
                vec3Subtract(min, aabb.center, aabb.halfExtents);
                vec3Add$1(max, aabb.center, aabb.halfExtents);
                return rayAABB2(ray, min, max);
              };
            }();
            function rayAABB2(ray, min, max) {
              const o = ray.o;
              const d = ray.d;
              const ix = 1 / d.x;
              const iy = 1 / d.y;
              const iz = 1 / d.z;
              const t1 = (min.x - o.x) * ix;
              const t2 = (max.x - o.x) * ix;
              const t3 = (min.y - o.y) * iy;
              const t4 = (max.y - o.y) * iy;
              const t5 = (min.z - o.z) * iz;
              const t6 = (max.z - o.z) * iz;
              const tmin = mathMax(mathMax(mathMin(t1, t2), mathMin(t3, t4)), mathMin(t5, t6));
              const tmax = mathMin(mathMin(mathMax(t1, t2), mathMax(t3, t4)), mathMax(t5, t6));
              if (tmax < 0 || tmin > tmax) {
                return 0;
              }
              return tmin > 0 ? tmin : tmax;
            }
            const rayOBB = function () {
              let center = v3();
              let o = v3();
              let d = v3();
              const X = v3();
              const Y = v3();
              const Z = v3();
              const p = v3();
              const size = new Array(3);
              const f = new Array(3);
              const e = new Array(3);
              const t = new Array(6);
              return function (ray, obb) {
                const halfExtents = obb.halfExtents;
                const orientation = obb.orientation;
                size[0] = halfExtents.x;
                size[1] = halfExtents.y;
                size[2] = halfExtents.z;
                center = obb.center;
                o = ray.o;
                d = ray.d;
                vec3Set$1(X, orientation.m00, orientation.m01, orientation.m02);
                vec3Set$1(Y, orientation.m03, orientation.m04, orientation.m05);
                vec3Set$1(Z, orientation.m06, orientation.m07, orientation.m08);
                vec3Subtract(p, center, o);
                f[0] = vec3Dot(X, d);
                f[1] = vec3Dot(Y, d);
                f[2] = vec3Dot(Z, d);
                e[0] = vec3Dot(X, p);
                e[1] = vec3Dot(Y, p);
                e[2] = vec3Dot(Z, p);
                for (let i = 0; i < 3; ++i) {
                  if (f[i] === 0) {
                    if (-e[i] - size[i] > 0 || -e[i] + size[i] < 0) {
                      return 0;
                    }
                    f[i] = 0.0000001;
                  }
                  t[i * 2 + 0] = (e[i] + size[i]) / f[i];
                  t[i * 2 + 1] = (e[i] - size[i]) / f[i];
                }
                const tmin = mathMax(mathMax(mathMin(t[0], t[1]), mathMin(t[2], t[3])), mathMin(t[4], t[5]));
                const tmax = mathMin(mathMin(mathMax(t[0], t[1]), mathMax(t[2], t[3])), mathMax(t[4], t[5]));
                if (tmax < 0 || tmin > tmax) {
                  return 0;
                }
                return tmin > 0 ? tmin : tmax;
              };
            }();
            const rayCapsule = function () {
              const v3_0 = v3();
              const v3_1 = v3();
              const v3_2 = v3();
              const v3_3 = v3();
              const v3_4 = v3();
              const v3_5 = v3();
              const v3_6 = v3();
              const sphere_0 = new Sphere();
              return function (ray, capsule) {
                const A = capsule.ellipseCenter0;
                const B = capsule.ellipseCenter1;
                const BA = vec3Subtract(v3_1, B, A);
                if (BA.length() < EPSILON) {
                  sphere_0.radius = capsule.radius;
                  sphere_0.center.set(capsule.ellipseCenter0);
                  return intersect.raySphere(ray, sphere_0);
                }
                const O = ray.o;
                const OA = vec3Subtract(v3_2, O, A);
                const vRayNorm = Vec3.normalize(v3_0, ray.d);
                const VxBA = vec3Cross(v3_3, vRayNorm, BA);
                const a = VxBA.lengthSqr();
                if (a === 0) {
                  sphere_0.radius = capsule.radius;
                  const BO = vec3Subtract(v3_4, B, O);
                  if (OA.lengthSqr() < BO.lengthSqr()) {
                    sphere_0.center.set(A);
                  } else {
                    sphere_0.center.set(B);
                  }
                  return intersect.raySphere(ray, sphere_0);
                }
                const OAxBA = vec3Cross(v3_4, OA, BA);
                const ab2 = BA.lengthSqr();
                const b = 2 * vec3Dot(VxBA, OAxBA);
                const radiusSqr = capsule.radius * capsule.radius;
                const c = OAxBA.lengthSqr() - radiusSqr * ab2;
                const d = b * b - 4 * a * c;
                if (d < 0) {
                  return 0;
                }
                const t = (-b - Math.sqrt(d)) / (2 * a);
                if (t < 0) {
                  sphere_0.radius = capsule.radius;
                  const BO = vec3Subtract(v3_5, B, O);
                  if (OA.lengthSqr() < BO.lengthSqr()) {
                    sphere_0.center.set(capsule.ellipseCenter0);
                  } else {
                    sphere_0.center.set(capsule.ellipseCenter1);
                  }
                  return intersect.raySphere(ray, sphere_0);
                } else {
                  const iPos = vec3ScaleAndAdd(v3_5, ray.o, vRayNorm, t);
                  const iPosLen = vec3Subtract(v3_6, iPos, A);
                  const tLimit = vec3Dot(iPosLen, BA) / ab2;
                  if (tLimit >= 0 && tLimit <= 1) {
                    return t;
                  } else if (tLimit < 0) {
                    sphere_0.radius = capsule.radius;
                    sphere_0.center.set(capsule.ellipseCenter0);
                    return intersect.raySphere(ray, sphere_0);
                  } else if (tLimit > 1) {
                    sphere_0.radius = capsule.radius;
                    sphere_0.center.set(capsule.ellipseCenter1);
                    return intersect.raySphere(ray, sphere_0);
                  } else {
                    return 0;
                  }
                }
              };
            }();
            const linePlane = function () {
              const ab = v3();
              return function (line, plane) {
                vec3Subtract(ab, line.e, line.s);
                const t = -point_plane(line.s, plane) / vec3Dot(ab, plane.n);
                if (t < 0 || t > 1) {
                  return 0;
                }
                return t;
              };
            }();
            const lineTriangle = function () {
              const ab = v3();
              const ac = v3();
              const qp = v3();
              const ap = v3();
              const n = v3();
              const e = v3();
              return function (line, triangle, outPt) {
                vec3Subtract(ab, triangle.b, triangle.a);
                vec3Subtract(ac, triangle.c, triangle.a);
                vec3Subtract(qp, line.s, line.e);
                vec3Cross(n, ab, ac);
                const det = vec3Dot(qp, n);
                if (det <= 0.0) {
                  return 0;
                }
                vec3Subtract(ap, line.s, triangle.a);
                const t = vec3Dot(ap, n);
                if (t < 0 || t > det) {
                  return 0;
                }
                vec3Cross(e, qp, ap);
                let v = vec3Dot(ac, e);
                if (v < 0 || v > det) {
                  return 0;
                }
                let w = -vec3Dot(ab, e);
                if (w < 0.0 || v + w > det) {
                  return 0;
                }
                if (outPt) {
                  const invDet = 1.0 / det;
                  v *= invDet;
                  w *= invDet;
                  const u = 1.0 - v - w;
                  vec3Set$1(outPt, triangle.a.x * u + triangle.b.x * v + triangle.c.x * w, triangle.a.y * u + triangle.b.y * v + triangle.c.y * w, triangle.a.z * u + triangle.b.z * v + triangle.c.z * w);
                }
                return 1;
              };
            }();
            const r_t = new Ray();
            function lineAABB(line, aabb) {
              r_t.o.set(line.s);
              vec3Subtract(r_t.d, line.e, line.s);
              r_t.d.normalize();
              const min = rayAABB(r_t, aabb);
              const len = line.length();
              if (min <= len) {
                return min;
              } else {
                return 0;
              }
            }
            function lineOBB(line, obb) {
              r_t.o.set(line.s);
              vec3Subtract(r_t.d, line.e, line.s);
              r_t.d.normalize();
              const min = rayOBB(r_t, obb);
              const len = line.length();
              if (min <= len) {
                return min;
              } else {
                return 0;
              }
            }
            function lineSphere(line, sphere) {
              r_t.o.set(line.s);
              vec3Subtract(r_t.d, line.e, line.s);
              r_t.d.normalize();
              const min = raySphere(r_t, sphere);
              const len = line.length();
              if (min <= len) {
                return min;
              } else {
                return 0;
              }
            }
            const aabbWithAABB = function () {
              const aMin = v3();
              const aMax = v3();
              const bMin = v3();
              const bMax = v3();
              return function (aabb1, aabb2) {
                vec3Subtract(aMin, aabb1.center, aabb1.halfExtents);
                vec3Add$1(aMax, aabb1.center, aabb1.halfExtents);
                vec3Subtract(bMin, aabb2.center, aabb2.halfExtents);
                vec3Add$1(bMax, aabb2.center, aabb2.halfExtents);
                return aMin.x <= bMax.x && aMax.x >= bMin.x && aMin.y <= bMax.y && aMax.y >= bMin.y && aMin.z <= bMax.z && aMax.z >= bMin.z;
              };
            }();
            function getAABBVertices(min, max, out) {
              vec3Set$1(out[0], min.x, max.y, max.z);
              vec3Set$1(out[1], min.x, max.y, min.z);
              vec3Set$1(out[2], min.x, min.y, max.z);
              vec3Set$1(out[3], min.x, min.y, min.z);
              vec3Set$1(out[4], max.x, max.y, max.z);
              vec3Set$1(out[5], max.x, max.y, min.z);
              vec3Set$1(out[6], max.x, min.y, max.z);
              vec3Set$1(out[7], max.x, min.y, min.z);
            }
            function getOBBVertices(c, e, a1, a2, a3, out) {
              vec3Set$1(out[0], c.x + a1.x * e.x + a2.x * e.y + a3.x * e.z, c.y + a1.y * e.x + a2.y * e.y + a3.y * e.z, c.z + a1.z * e.x + a2.z * e.y + a3.z * e.z);
              vec3Set$1(out[1], c.x - a1.x * e.x + a2.x * e.y + a3.x * e.z, c.y - a1.y * e.x + a2.y * e.y + a3.y * e.z, c.z - a1.z * e.x + a2.z * e.y + a3.z * e.z);
              vec3Set$1(out[2], c.x + a1.x * e.x - a2.x * e.y + a3.x * e.z, c.y + a1.y * e.x - a2.y * e.y + a3.y * e.z, c.z + a1.z * e.x - a2.z * e.y + a3.z * e.z);
              vec3Set$1(out[3], c.x + a1.x * e.x + a2.x * e.y - a3.x * e.z, c.y + a1.y * e.x + a2.y * e.y - a3.y * e.z, c.z + a1.z * e.x + a2.z * e.y - a3.z * e.z);
              vec3Set$1(out[4], c.x - a1.x * e.x - a2.x * e.y - a3.x * e.z, c.y - a1.y * e.x - a2.y * e.y - a3.y * e.z, c.z - a1.z * e.x - a2.z * e.y - a3.z * e.z);
              vec3Set$1(out[5], c.x + a1.x * e.x - a2.x * e.y - a3.x * e.z, c.y + a1.y * e.x - a2.y * e.y - a3.y * e.z, c.z + a1.z * e.x - a2.z * e.y - a3.z * e.z);
              vec3Set$1(out[6], c.x - a1.x * e.x + a2.x * e.y - a3.x * e.z, c.y - a1.y * e.x + a2.y * e.y - a3.y * e.z, c.z - a1.z * e.x + a2.z * e.y - a3.z * e.z);
              vec3Set$1(out[7], c.x - a1.x * e.x - a2.x * e.y + a3.x * e.z, c.y - a1.y * e.x - a2.y * e.y + a3.y * e.z, c.z - a1.z * e.x - a2.z * e.y + a3.z * e.z);
            }
            function getInterval(vertices, axis) {
              let min = vec3Dot(axis, vertices[0]);
              let max = min;
              for (let i = 1; i < 8; ++i) {
                const projection = vec3Dot(axis, vertices[i]);
                min = projection < min ? projection : min;
                max = projection > max ? projection : max;
              }
              return [min, max];
            }
            const aabbWithOBB = function () {
              const test = new Array(15);
              for (let i = 0; i < 15; i++) {
                test[i] = v3();
              }
              const vertices = new Array(8);
              const vertices2 = new Array(8);
              for (let i = 0; i < 8; i++) {
                vertices[i] = v3();
                vertices2[i] = v3();
              }
              const min = v3();
              const max = v3();
              return function (aabb, obb) {
                const orientation = obb.orientation;
                vec3Set$1(test[0], 1, 0, 0);
                vec3Set$1(test[1], 0, 1, 0);
                vec3Set$1(test[2], 0, 0, 1);
                vec3Set$1(test[3], orientation.m00, orientation.m01, orientation.m02);
                vec3Set$1(test[4], orientation.m03, orientation.m04, orientation.m05);
                vec3Set$1(test[5], orientation.m06, orientation.m07, orientation.m08);
                for (let i = 0; i < 3; ++i) {
                  vec3Cross(test[6 + i * 3 + 0], test[i], test[3]);
                  vec3Cross(test[6 + i * 3 + 1], test[i], test[4]);
                  vec3Cross(test[6 + i * 3 + 1], test[i], test[5]);
                }
                vec3Subtract(min, aabb.center, aabb.halfExtents);
                vec3Add$1(max, aabb.center, aabb.halfExtents);
                getAABBVertices(min, max, vertices);
                getOBBVertices(obb.center, obb.halfExtents, test[3], test[4], test[5], vertices2);
                for (let j = 0; j < 15; ++j) {
                  const a = getInterval(vertices, test[j]);
                  const b = getInterval(vertices2, test[j]);
                  if (b[0] > a[1] || a[0] > b[1]) {
                    return 0;
                  }
                }
                return 1;
              };
            }();
            const aabbPlane = function (aabb, plane) {
              const aabbHalfExtents = aabb.halfExtents;
              const planeN = plane.n;
              const r = aabbHalfExtents.x * mathAbs$2(planeN.x) + aabbHalfExtents.y * mathAbs$2(planeN.y) + aabbHalfExtents.z * mathAbs$2(planeN.z);
              const dot = vec3Dot(planeN, aabb.center);
              if (dot + r < plane.d) {
                return -1;
              } else if (dot - r > plane.d) {
                return 0;
              }
              return 1;
            };
            const aabbFrustum = function (aabb, frustum) {
              const frustumPlanes = frustum.planes;
              for (let i = 0; i < frustumPlanes.length; i++) {
                if (aabbPlane(aabb, frustumPlanes[i]) === -1) {
                  return 0;
                }
              }
              return 1;
            };
            const aabbFrustumCompletelyInside = function (aabb, frustum) {
              const frustumPlanes = frustum.planes;
              for (let i = 0; i < frustumPlanes.length; i++) {
                if (aabbPlane(aabb, frustumPlanes[i]) !== 0) {
                  return 0;
                }
              }
              return 1;
            };
            const aabbFrustumAccurate = function () {
              const tmp = new Array(8);
              let out1 = 0;
              let out2 = 0;
              for (let i = 0; i < tmp.length; i++) {
                tmp[i] = v3();
              }
              return function (aabb, frustum) {
                const frustumVertices = frustum.vertices;
                const aabbHalfExtents = aabb.halfExtents;
                let result = 0;
                let intersects = false;
                for (let i = 0; i < frustum.planes.length; i++) {
                  result = aabbPlane(aabb, frustum.planes[i]);
                  if (result === -1) return 0;else if (result === 1) {
                    intersects = true;
                  }
                }
                if (!intersects) {
                  return 1;
                }
                for (let i = 0; i < frustumVertices.length; i++) {
                  vec3Subtract(tmp[i], frustumVertices[i], aabb.center);
                }
                out1 = 0;
                out2 = 0;
                for (let i = 0; i < frustumVertices.length; i++) {
                  if (tmp[i].x > aabbHalfExtents.x) {
                    out1++;
                  } else if (tmp[i].x < -aabbHalfExtents.x) {
                    out2++;
                  }
                }
                if (out1 === frustumVertices.length || out2 === frustumVertices.length) {
                  return 0;
                }
                out1 = 0;
                out2 = 0;
                for (let i = 0; i < frustumVertices.length; i++) {
                  if (tmp[i].y > aabbHalfExtents.y) {
                    out1++;
                  } else if (tmp[i].y < -aabbHalfExtents.y) {
                    out2++;
                  }
                }
                if (out1 === frustumVertices.length || out2 === frustumVertices.length) {
                  return 0;
                }
                out1 = 0;
                out2 = 0;
                for (let i = 0; i < frustumVertices.length; i++) {
                  if (tmp[i].z > aabbHalfExtents.z) {
                    out1++;
                  } else if (tmp[i].z < -aabbHalfExtents.z) {
                    out2++;
                  }
                }
                if (out1 === frustumVertices.length || out2 === frustumVertices.length) {
                  return 0;
                }
                return 1;
              };
            }();
            const obbPoint = function () {
              const tmp = v3();
              const m3 = new Mat3();
              const lessThan = function (a, b) {
                return mathAbs$2(a.x) < b.x && mathAbs$2(a.y) < b.y && mathAbs$2(a.z) < b.z;
              };
              return function (obb, point) {
                vec3Subtract(tmp, point, obb.center);
                Vec3.transformMat3(tmp, tmp, Mat3.transpose(m3, obb.orientation));
                return lessThan(tmp, obb.halfExtents);
              };
            }();
            const obbPlane = function () {
              const absDot = function (n, x, y, z) {
                return mathAbs$2(n.x * x + n.y * y + n.z * z);
              };
              return function (obb, plane) {
                const obbOrientation = obb.orientation;
                const obbHalfExtents = obb.halfExtents;
                const planeN = plane.n;
                const planeD = plane.d;
                const r = obbHalfExtents.x * absDot(planeN, obbOrientation.m00, obbOrientation.m01, obbOrientation.m02) + obbHalfExtents.y * absDot(planeN, obbOrientation.m03, obbOrientation.m04, obbOrientation.m05) + obbHalfExtents.z * absDot(planeN, obbOrientation.m06, obbOrientation.m07, obbOrientation.m08);
                const dot = vec3Dot(planeN, obb.center);
                if (dot + r < planeD) {
                  return -1;
                } else if (dot - r > planeD) {
                  return 0;
                }
                return 1;
              };
            }();
            const obbFrustum = function (obb, frustum) {
              const frustumPlanes = frustum.planes;
              for (let i = 0; i < frustumPlanes.length; i++) {
                if (obbPlane(obb, frustumPlanes[i]) === -1) {
                  return 0;
                }
              }
              return 1;
            };
            const obbFrustumAccurate = function () {
              const tmp = new Array(8);
              let dist = 0;
              let out1 = 0;
              let out2 = 0;
              for (let i = 0; i < tmp.length; i++) {
                tmp[i] = v3();
              }
              const dot = function (n, x, y, z) {
                return n.x * x + n.y * y + n.z * z;
              };
              return function (obb, frustum) {
                const obbOrientation = obb.orientation;
                const obbHalfExtents = obb.halfExtents;
                const frustumVertices = frustum.vertices;
                const frustumPlanes = frustum.planes;
                let result = 0;
                let intersects = false;
                for (let i = 0; i < frustumPlanes.length; i++) {
                  result = obbPlane(obb, frustumPlanes[i]);
                  if (result === -1) return 0;else if (result === 1) {
                    intersects = true;
                  }
                }
                if (!intersects) {
                  return 1;
                }
                for (let i = 0; i < frustumVertices.length; i++) {
                  vec3Subtract(tmp[i], frustumVertices[i], obb.center);
                }
                out1 = 0, out2 = 0;
                for (let i = 0; i < frustumVertices.length; i++) {
                  dist = dot(tmp[i], obbOrientation.m00, obbOrientation.m01, obbOrientation.m02);
                  if (dist > obbHalfExtents.x) {
                    out1++;
                  } else if (dist < -obbHalfExtents.x) {
                    out2++;
                  }
                }
                if (out1 === frustumVertices.length || out2 === frustumVertices.length) {
                  return 0;
                }
                out1 = 0;
                out2 = 0;
                for (let i = 0; i < frustumVertices.length; i++) {
                  dist = dot(tmp[i], obbOrientation.m03, obbOrientation.m04, obbOrientation.m05);
                  if (dist > obbHalfExtents.y) {
                    out1++;
                  } else if (dist < -obbHalfExtents.y) {
                    out2++;
                  }
                }
                if (out1 === frustumVertices.length || out2 === frustumVertices.length) {
                  return 0;
                }
                out1 = 0;
                out2 = 0;
                for (let i = 0; i < frustumVertices.length; i++) {
                  dist = dot(tmp[i], obbOrientation.m06, obbOrientation.m07, obbOrientation.m08);
                  if (dist > obbHalfExtents.z) {
                    out1++;
                  } else if (dist < -obbHalfExtents.z) {
                    out2++;
                  }
                }
                if (out1 === frustumVertices.length || out2 === frustumVertices.length) {
                  return 0;
                }
                return 1;
              };
            }();
            const obbWithOBB = function () {
              const test = new Array(15);
              for (let i = 0; i < 15; i++) {
                test[i] = v3();
              }
              const vertices = new Array(8);
              const vertices2 = new Array(8);
              for (let i = 0; i < 8; i++) {
                vertices[i] = v3();
                vertices2[i] = v3();
              }
              return function (obb1, obb2) {
                const obb1Orientation = obb1.orientation;
                const obb2Orientation = obb2.orientation;
                vec3Set$1(test[0], obb1Orientation.m00, obb1Orientation.m01, obb1Orientation.m02);
                vec3Set$1(test[1], obb1Orientation.m03, obb1Orientation.m04, obb1Orientation.m05);
                vec3Set$1(test[2], obb1Orientation.m06, obb1Orientation.m07, obb1Orientation.m08);
                vec3Set$1(test[3], obb2Orientation.m00, obb2Orientation.m01, obb2Orientation.m02);
                vec3Set$1(test[4], obb2Orientation.m03, obb2Orientation.m04, obb2Orientation.m05);
                vec3Set$1(test[5], obb2Orientation.m06, obb2Orientation.m07, obb2Orientation.m08);
                for (let i = 0; i < 3; ++i) {
                  vec3Cross(test[6 + i * 3 + 0], test[i], test[3]);
                  vec3Cross(test[6 + i * 3 + 1], test[i], test[4]);
                  vec3Cross(test[6 + i * 3 + 2], test[i], test[5]);
                }
                getOBBVertices(obb1.center, obb1.halfExtents, test[0], test[1], test[2], vertices);
                getOBBVertices(obb2.center, obb2.halfExtents, test[3], test[4], test[5], vertices2);
                for (let i = 0; i < 15; ++i) {
                  const a = getInterval(vertices, test[i]);
                  const b = getInterval(vertices2, test[i]);
                  if (b[0] > a[1] || a[0] > b[1]) {
                    return 0;
                  }
                }
                return 1;
              };
            }();
            const obbCapsule = function () {
              const sphere_0 = new Sphere();
              const v3_0 = v3();
              const v3_1 = v3();
              const v3_2 = v3();
              const v3_verts8 = new Array(8);
              for (let i = 0; i < 8; i++) {
                v3_verts8[i] = v3();
              }
              const v3_axis8 = new Array(8);
              for (let i = 0; i < 8; i++) {
                v3_axis8[i] = v3();
              }
              return function (obb, capsule) {
                const capsuleEllipseCenter0 = capsule.ellipseCenter0;
                const capsuleEllipseCenter1 = capsule.ellipseCenter1;
                const capsuleRadius = capsule.radius;
                const h = vec3SquaredDistance(capsuleEllipseCenter0, capsuleEllipseCenter1);
                if (h === 0) {
                  sphere_0.radius = capsule.radius;
                  sphere_0.center.set(capsuleEllipseCenter0);
                  return intersect.sphereOBB(sphere_0, obb);
                } else {
                  const orientation = obb.orientation;
                  v3_0.x = orientation.m00;
                  v3_0.y = orientation.m01;
                  v3_0.z = orientation.m02;
                  v3_1.x = orientation.m03;
                  v3_1.y = orientation.m04;
                  v3_1.z = orientation.m05;
                  v3_2.x = orientation.m06;
                  v3_2.y = orientation.m07;
                  v3_2.z = orientation.m08;
                  getOBBVertices(obb.center, obb.halfExtents, v3_0, v3_1, v3_2, v3_verts8);
                  const axes = v3_axis8;
                  const a0 = vec3Copy(axes[0], v3_0);
                  const a1 = vec3Copy(axes[1], v3_1);
                  const a2 = vec3Copy(axes[2], v3_2);
                  const C = vec3Subtract(axes[3], capsule.center, obb.center);
                  C.normalize();
                  const B = vec3Subtract(axes[4], capsuleEllipseCenter0, capsuleEllipseCenter1);
                  B.normalize();
                  vec3Cross(axes[5], a0, B);
                  vec3Cross(axes[6], a1, B);
                  vec3Cross(axes[7], a2, B);
                  for (let i = 0; i < 8; ++i) {
                    const a = getInterval(v3_verts8, axes[i]);
                    const d0 = vec3Dot(axes[i], capsuleEllipseCenter0);
                    const d1 = vec3Dot(axes[i], capsuleEllipseCenter1);
                    const max_d = mathMax(d0, d1);
                    const min_d = mathMin(d0, d1);
                    const d_min = min_d - capsuleRadius;
                    const d_max = max_d + capsuleRadius;
                    if (d_min > a[1] || a[0] > d_max) {
                      return 0;
                    }
                  }
                  return 1;
                }
              };
            }();
            const spherePlane = function (sphere, plane) {
              const dot = vec3Dot(plane.n, sphere.center);
              const r = sphere.radius * plane.n.length();
              if (dot + r < plane.d) {
                return -1;
              } else if (dot - r > plane.d) {
                return 0;
              }
              return 1;
            };
            const sphereFrustum = function (sphere, frustum) {
              const frustumPlanes = frustum.planes;
              for (let i = 0; i < frustumPlanes.length; i++) {
                if (spherePlane(sphere, frustumPlanes[i]) === -1) {
                  return 0;
                }
              }
              return 1;
            };
            const sphereFrustumAccurate = function () {
              const pt = v3();
              const map = [1, -1, 1, -1, 1, -1];
              return function (sphere, frustum) {
                for (let i = 0; i < 6; i++) {
                  const plane = frustum.planes[i];
                  const r = sphere.radius;
                  const c = sphere.center;
                  const n = plane.n;
                  const d = plane.d;
                  const dot = vec3Dot(n, c);
                  if (dot + r < d) return 0;else if (dot - r > d) {
                    continue;
                  }
                  vec3Add$1(pt, c, vec3MultiplyScalar$1(pt, n, r));
                  for (let j = 0; j < 6; j++) {
                    if (j === i || j === i + map[i]) {
                      continue;
                    }
                    const test = frustum.planes[j];
                    if (vec3Dot(test.n, pt) < test.d) {
                      return 0;
                    }
                  }
                }
                return 1;
              };
            }();
            const sphereWithSphere = function (sphere0, sphere1) {
              const r = sphere0.radius + sphere1.radius;
              return vec3SquaredDistance(sphere0.center, sphere1.center) < r * r;
            };
            const sphereAABB = function () {
              const pt = v3();
              return function (sphere, aabb) {
                const sphereRadius = sphere.radius;
                pt_point_aabb(pt, sphere.center, aabb);
                return vec3SquaredDistance(sphere.center, pt) < sphereRadius * sphereRadius;
              };
            }();
            const sphereOBB = function () {
              const pt = v3();
              return function (sphere, obb) {
                const sphereRadius = sphere.radius;
                pt_point_obb(pt, sphere.center, obb);
                return vec3SquaredDistance(sphere.center, pt) < sphereRadius * sphereRadius;
              };
            }();
            const sphereCapsule = function () {
              const v3_0 = v3();
              const v3_1 = v3();
              return function (sphere, capsule) {
                const capsuleEllipseCenter0 = capsule.ellipseCenter0;
                const capsuleEllipseCenter1 = capsule.ellipseCenter1;
                const sphereCenter = sphere.center;
                const r = sphere.radius + capsule.radius;
                const squaredR = r * r;
                const h = vec3SquaredDistance(capsuleEllipseCenter0, capsuleEllipseCenter1);
                if (h === 0) {
                  return vec3SquaredDistance(sphereCenter, capsule.center) < squaredR;
                } else {
                  vec3Subtract(v3_0, sphereCenter, capsuleEllipseCenter0);
                  vec3Subtract(v3_1, capsuleEllipseCenter1, capsuleEllipseCenter0);
                  const t = vec3Dot(v3_0, v3_1) / h;
                  if (t < 0) {
                    return vec3SquaredDistance(sphereCenter, capsuleEllipseCenter0) < squaredR;
                  } else if (t > 1) {
                    return vec3SquaredDistance(sphereCenter, capsuleEllipseCenter1) < squaredR;
                  } else {
                    vec3ScaleAndAdd(v3_0, capsuleEllipseCenter0, v3_1, t);
                    return vec3SquaredDistance(sphereCenter, v3_0) < squaredR;
                  }
                }
              };
            }();
            const capsuleWithCapsule = function () {
              const v3_0 = v3();
              const v3_1 = v3();
              const v3_2 = v3();
              const v3_3 = v3();
              const v3_4 = v3();
              const v3_5 = v3();
              return function capsuleWithCapsule(capsuleA, capsuleB) {
                const capsuleAEllipseCenter0 = capsuleA.ellipseCenter0;
                const capsuleAEllipseCenter1 = capsuleA.ellipseCenter1;
                const capsuleBEllipseCenter1 = capsuleB.ellipseCenter1;
                const capsuleBEllipseCenter0 = capsuleB.ellipseCenter0;
                const u = vec3Subtract(v3_0, capsuleAEllipseCenter1, capsuleAEllipseCenter0);
                const v = vec3Subtract(v3_1, capsuleBEllipseCenter1, capsuleBEllipseCenter0);
                const w = vec3Subtract(v3_2, capsuleAEllipseCenter0, capsuleBEllipseCenter0);
                const a = vec3Dot(u, u);
                const b = vec3Dot(u, v);
                const c = vec3Dot(v, v);
                const d = vec3Dot(u, w);
                const e = vec3Dot(v, w);
                const D = a * c - b * b;
                let sN;
                let sD = D;
                let tN;
                let tD = D;
                if (D < EPSILON) {
                  sN = 0.0;
                  sD = 1.0;
                  tN = e;
                  tD = c;
                } else {
                  sN = b * e - c * d;
                  tN = a * e - b * d;
                  if (sN < 0.0) {
                    sN = 0.0;
                    tN = e;
                    tD = c;
                  } else if (sN > sD) {
                    sN = sD;
                    tN = e + b;
                    tD = c;
                  }
                }
                if (tN < 0.0) {
                  tN = 0.0;
                  if (-d < 0.0) {
                    sN = 0.0;
                  } else if (-d > a) {
                    sN = sD;
                  } else {
                    sN = -d;
                    sD = a;
                  }
                } else if (tN > tD) {
                  tN = tD;
                  if (-d + b < 0.0) {
                    sN = 0;
                  } else if (-d + b > a) {
                    sN = sD;
                  } else {
                    sN = -d + b;
                    sD = a;
                  }
                }
                const sc = mathAbs$2(sN) < EPSILON ? 0.0 : sN / sD;
                const tc = mathAbs$2(tN) < EPSILON ? 0.0 : tN / tD;
                const dP = v3_3;
                dP.set(w);
                dP.add(vec3MultiplyScalar$1(v3_4, u, sc));
                dP.subtract(vec3MultiplyScalar$1(v3_5, v, tc));
                const radius = capsuleA.radius + capsuleB.radius;
                return dP.lengthSqr() < radius * radius;
              };
            }();
            const intersect = exports("I", {
              raySphere,
              rayAABB,
              rayOBB,
              rayPlane,
              rayTriangle,
              rayCapsule,
              raySubMesh: null,
              rayMesh: null,
              rayModel: null,
              lineSphere,
              lineAABB,
              lineOBB,
              linePlane,
              lineTriangle,
              sphereWithSphere,
              sphereAABB,
              sphereOBB,
              spherePlane,
              sphereFrustum,
              sphereFrustumAccurate,
              sphereCapsule,
              aabbWithAABB,
              aabbWithOBB,
              aabbPlane,
              aabbFrustum,
              aabbFrustumAccurate,
              obbWithOBB,
              obbPlane,
              obbFrustum,
              obbFrustumAccurate,
              obbPoint,
              obbCapsule,
              aabbFrustumCompletelyInside,
              capsuleWithCapsule,
              resolve(g1, g2, outPt = null) {
                const type1 = g1._type;
                const type2 = g2._type;
                const resolver = this[type1 | type2];
                return type1 < type2 ? resolver(g1, g2, outPt) : resolver(g2, g1, outPt);
              }
            });
            intersect[ShapeType.SHAPE_RAY | ShapeType.SHAPE_SPHERE] = raySphere;
            intersect[ShapeType.SHAPE_RAY | ShapeType.SHAPE_AABB] = rayAABB;
            intersect[ShapeType.SHAPE_RAY | ShapeType.SHAPE_OBB] = rayOBB;
            intersect[ShapeType.SHAPE_RAY | ShapeType.SHAPE_PLANE] = rayPlane;
            intersect[ShapeType.SHAPE_RAY | ShapeType.SHAPE_TRIANGLE] = rayTriangle;
            intersect[ShapeType.SHAPE_RAY | ShapeType.SHAPE_CAPSULE] = rayCapsule;
            intersect[ShapeType.SHAPE_LINE | ShapeType.SHAPE_SPHERE] = lineSphere;
            intersect[ShapeType.SHAPE_LINE | ShapeType.SHAPE_AABB] = lineAABB;
            intersect[ShapeType.SHAPE_LINE | ShapeType.SHAPE_OBB] = lineOBB;
            intersect[ShapeType.SHAPE_LINE | ShapeType.SHAPE_PLANE] = linePlane;
            intersect[ShapeType.SHAPE_LINE | ShapeType.SHAPE_TRIANGLE] = lineTriangle;
            intersect[ShapeType.SHAPE_SPHERE] = sphereWithSphere;
            intersect[ShapeType.SHAPE_SPHERE | ShapeType.SHAPE_AABB] = sphereAABB;
            intersect[ShapeType.SHAPE_SPHERE | ShapeType.SHAPE_OBB] = sphereOBB;
            intersect[ShapeType.SHAPE_SPHERE | ShapeType.SHAPE_PLANE] = spherePlane;
            intersect[ShapeType.SHAPE_SPHERE | ShapeType.SHAPE_FRUSTUM] = sphereFrustum;
            intersect[ShapeType.SHAPE_SPHERE | ShapeType.SHAPE_FRUSTUM_ACCURATE] = sphereFrustumAccurate;
            intersect[ShapeType.SHAPE_SPHERE | ShapeType.SHAPE_CAPSULE] = sphereCapsule;
            intersect[ShapeType.SHAPE_AABB] = aabbWithAABB;
            intersect[ShapeType.SHAPE_AABB | ShapeType.SHAPE_OBB] = aabbWithOBB;
            intersect[ShapeType.SHAPE_AABB | ShapeType.SHAPE_PLANE] = aabbPlane;
            intersect[ShapeType.SHAPE_AABB | ShapeType.SHAPE_FRUSTUM] = aabbFrustum;
            intersect[ShapeType.SHAPE_AABB | ShapeType.SHAPE_FRUSTUM_ACCURATE] = aabbFrustumAccurate;
            intersect[ShapeType.SHAPE_OBB] = obbWithOBB;
            intersect[ShapeType.SHAPE_OBB | ShapeType.SHAPE_PLANE] = obbPlane;
            intersect[ShapeType.SHAPE_OBB | ShapeType.SHAPE_FRUSTUM] = obbFrustum;
            intersect[ShapeType.SHAPE_OBB | ShapeType.SHAPE_FRUSTUM_ACCURATE] = obbFrustumAccurate;
            intersect[ShapeType.SHAPE_OBB | ShapeType.SHAPE_CAPSULE] = obbCapsule;
            intersect[ShapeType.SHAPE_CAPSULE] = capsuleWithCapsule;

            replaceProperty(Line.prototype, 'line', [{
              name: 'mag',
              newName: 'len'
            }, {
              name: 'magnitude',
              newName: 'len'
            }]);
            removeProperty(intersect, 'intersect', [{
              name: 'line_quad'
            }]);

            const v1 = new Vec3(0, 0, 0);
            const v2 = new Vec3(0, 0, 0);
            const temp_mat = mat4();
            const temp_vec4 = v4();
            class Plane {
              static create(nx, ny, nz, d) {
                return new Plane(nx, ny, nz, d);
              }
              static clone(p) {
                return new Plane(p.n.x, p.n.y, p.n.z, p.d);
              }
              static copy(out, p) {
                Vec3.copy(out.n, p.n);
                out.d = p.d;
                return out;
              }
              static fromPoints(out, a, b, c) {
                Vec3.subtract(v1, b, a);
                Vec3.subtract(v2, c, a);
                Vec3.normalize(out.n, Vec3.cross(out.n, v1, v2));
                out.d = Vec3.dot(out.n, a);
                return out;
              }
              static set(out, nx, ny, nz, d) {
                out.n.x = nx;
                out.n.y = ny;
                out.n.z = nz;
                out.d = d;
                return out;
              }
              static fromNormalAndPoint(out, normal, point) {
                Vec3.copy(out.n, normal);
                out.d = Vec3.dot(normal, point);
                return out;
              }
              static normalize(out, a) {
                const len = a.n.length();
                Vec3.normalize(out.n, a.n);
                if (len > 0) {
                  out.d = a.d / len;
                }
                return out;
              }
              get type() {
                return this._type;
              }
              set x(val) {
                this.n.x = val;
              }
              get x() {
                return this.n.x;
              }
              set y(val) {
                this.n.y = val;
              }
              get y() {
                return this.n.y;
              }
              set z(val) {
                this.n.z = val;
              }
              get z() {
                return this.n.z;
              }
              set w(val) {
                this.d = val;
              }
              get w() {
                return this.d;
              }
              constructor(nx = 0, ny = 1, nz = 0, d = 0) {
                this._type = ShapeType.SHAPE_PLANE;
                this.n = new Vec3(nx, ny, nz);
                this.d = d;
              }
              transform(mat) {
                Mat4.invert(temp_mat, mat);
                Mat4.transpose(temp_mat, temp_mat);
                Vec4.set(temp_vec4, this.n.x, this.n.y, this.n.z, -this.d);
                Vec4.transformMat4(temp_vec4, temp_vec4, temp_mat);
                Vec3.set(this.n, temp_vec4.x, temp_vec4.y, temp_vec4.z);
                this.d = -temp_vec4.w;
              }
            }

            class Triangle {
              static create(ax = 1, ay = 0, az = 0, bx = 0, by = 0, bz = 0, cx = 0, cy = 0, cz = 1) {
                return new Triangle(ax, ay, az, bx, by, bz, cx, cy, cz);
              }
              static clone(t) {
                return new Triangle(t.a.x, t.a.y, t.a.z, t.b.x, t.b.y, t.b.z, t.c.x, t.c.y, t.c.z);
              }
              static copy(out, t) {
                Vec3.copy(out.a, t.a);
                Vec3.copy(out.b, t.b);
                Vec3.copy(out.c, t.c);
                return out;
              }
              static fromPoints(out, a, b, c) {
                Vec3.copy(out.a, a);
                Vec3.copy(out.b, b);
                Vec3.copy(out.c, c);
                return out;
              }
              static set(out, ax, ay, az, bx, by, bz, cx, cy, cz) {
                out.a.x = ax;
                out.a.y = ay;
                out.a.z = az;
                out.b.x = bx;
                out.b.y = by;
                out.b.z = bz;
                out.c.x = cx;
                out.c.y = cy;
                out.c.z = cz;
                return out;
              }
              get type() {
                return this._type;
              }
              constructor(ax = 0, ay = 0, az = 0, bx = 1, by = 0, bz = 0, cx = 0, cy = 1, cz = 0) {
                this._type = ShapeType.SHAPE_TRIANGLE;
                this.a = new Vec3(ax, ay, az);
                this.b = new Vec3(bx, by, bz);
                this.c = new Vec3(cx, cy, cz);
              }
            } exports("T", Triangle);

            deprecateModuleExportedName({
              replaceProperty: {
                since: '3.6.0',
                removed: false
              },
              removeProperty: {
                since: '3.6.0',
                removed: false
              },
              markAsWarning: {
                since: '3.6.0',
                removed: false
              },
              setDefaultLogTimes: {
                since: '3.6.0',
                removed: false
              }
            });

            const _vec3 = new Vec3();
            function WorldNode3DToLocalNodeUI(mainCamera, wpos, uiNode, out) {
              if (!out) {
                out = new Vec3();
              }
              mainCamera.convertToUINode(wpos, uiNode, out);
              const pos = uiNode.position;
              out.add(pos);
              return out;
            }
            function WorldNode3DToWorldNodeUI(mainCamera, wpos, out) {
              if (!out) {
                out = new Vec3();
              }
              mainCamera.worldToScreen(wpos, out);
              out.x /= legacyCC.view.getScaleX();
              out.y /= legacyCC.view.getScaleY();
              return out;
            }
            const convertUtils = exports("aG", {
              WorldNode3DToLocalNodeUI,
              WorldNode3DToWorldNodeUI
            });
            legacyCC.pipelineUtils = convertUtils;
            replaceProperty(legacyCC.pipelineUtils, 'cc.pipelineUtils', [{
              name: 'WorldNode3DToLocalNodeUI',
              newName: 'convertToUINode',
              targetName: 'cc.Camera.prototype',
              customFunction(...args) {
                const camera = args[0];
                const out = args[3] || _vec3;
                camera.convertToUINode(args[1], args[2], out);
                out.add(args[2].position);
                return args[3] || out.clone();
              }
            }]);

            const orientationMap = {
              0: Orientation.PORTRAIT,
              '-90': Orientation.LANDSCAPE_LEFT,
              90: Orientation.LANDSCAPE_RIGHT,
              180: Orientation.PORTRAIT_UPSIDE_DOWN
            };
            class ScreenAdapter extends EventTarget {
              get supportFullScreen() {
                return false;
              }
              get isFullScreen() {
                return false;
              }
              get devicePixelRatio() {
                return jsb.device.getDevicePixelRatio() || 1;
              }
              get windowSize() {
                const dpr = this.devicePixelRatio;
                const width = jsb.window.innerWidth;
                const height = jsb.window.innerHeight;
                const roundWidth = Math.round(width);
                const roundHeight = Math.round(height);
                return new Size(roundWidth * dpr, roundHeight * dpr);
              }
              set windowSize(size) {
                warn('Setting window size is not supported yet.');
              }
              get resolution() {
                const windowSize = this.windowSize;
                const resolutionScale = this.resolutionScale;
                return new Size(windowSize.width * resolutionScale, windowSize.height * resolutionScale);
              }
              get resolutionScale() {
                return this._resolutionScale;
              }
              set resolutionScale(v) {
                var _this$_cbToUpdateFram;
                if (v === this._resolutionScale) {
                  return;
                }
                this._resolutionScale = v;
                (_this$_cbToUpdateFram = this._cbToUpdateFrameBuffer) == null ? undefined : _this$_cbToUpdateFram.call(this);
              }
              get orientation() {
                return orientationMap[jsb.device.getDeviceOrientation()];
              }
              set orientation(value) {
                warnID(1221);
              }
              get safeAreaEdge() {
                const nativeSafeArea = jsb.device.getSafeAreaEdge();
                const dpr = this.devicePixelRatio;
                const topEdge = nativeSafeArea.x * dpr;
                const bottomEdge = nativeSafeArea.z * dpr;
                const leftEdge = nativeSafeArea.y * dpr;
                const rightEdge = nativeSafeArea.w * dpr;
                return {
                  top: topEdge,
                  bottom: bottomEdge,
                  left: leftEdge,
                  right: rightEdge
                };
              }
              get isProportionalToFrame() {
                return this._isProportionalToFrame;
              }
              set isProportionalToFrame(v) {}
              constructor() {
                super();
                this.isFrameRotated = false;
                this.handleResizeEvent = true;
                this._cbToUpdateFrameBuffer = undefined;
                this._resolutionScale = 1;
                this._isProportionalToFrame = false;
                this._registerEvent();
              }
              init(options, cbToRebuildFrameBuffer) {
                this._cbToUpdateFrameBuffer = cbToRebuildFrameBuffer;
                {
                  this._cbToUpdateFrameBuffer();
                }
              }
              requestFullScreen() {
                return Promise.reject(new Error('request fullscreen has not been supported yet on this platform.'));
              }
              exitFullScreen() {
                return Promise.reject(new Error('exit fullscreen has not been supported yet on this platform.'));
              }
              _registerEvent() {
                jsb.onResize = event => {
                  if (event.width === 0 || event.height === 0) return;
                  window.resize(event.width / this.devicePixelRatio, event.height / this.devicePixelRatio);
                  this.emit('window-resize', event.width, event.height, event.windowId);
                };
                jsb.onOrientationChanged = event => {
                  this.emit('orientation-change', this.orientation);
                };
              }
            }
            const screenAdapter = exports("$", new ScreenAdapter());

            class Screen {
              init() {
                var _settings$querySettin, _settings$querySettin2;
                const exactFitScreen = (_settings$querySettin = settings.querySettings(SettingsCategory.SCREEN, 'exactFitScreen')) !== null && _settings$querySettin !== undefined ? _settings$querySettin : true;
                const orientation = (_settings$querySettin2 = settings.querySettings(SettingsCategory.SCREEN, 'orientation')) !== null && _settings$querySettin2 !== undefined ? _settings$querySettin2 : 'auto';
                const isHeadlessMode = settings.querySettings(SettingsCategory.RENDERING, 'renderMode') === 3;
                screenAdapter.init({
                  exactFitScreen,
                  configOrientation: orientation,
                  isHeadlessMode
                }, () => {
                  var _director$root;
                  const director = legacyCC.director;
                  if (!((_director$root = director.root) != null && _director$root.pipeline)) {
                    warnID(1220);
                    return;
                  }
                  director.root.pipeline.shadingScale = screenAdapter.resolutionScale;
                });
              }
              get devicePixelRatio() {
                return screenAdapter.devicePixelRatio;
              }
              get windowSize() {
                return screenAdapter.windowSize;
              }
              set windowSize(size) {
                screenAdapter.windowSize = size;
              }
              get resolution() {
                return screenAdapter.resolution;
              }
              get supportsFullScreen() {
                return screenAdapter.supportFullScreen;
              }
              fullScreen() {
                return screenAdapter.isFullScreen;
              }
              requestFullScreen(element, onFullScreenChange, onFullScreenError) {
                if (arguments.length > 0) {
                  warnID(1400, 'screen.requestFullScreen(element, onFullScreenChange?, onFullScreenError?)', 'screen.requestFullScreen(): Promise');
                }
                return screenAdapter.requestFullScreen().then(() => {
                  onFullScreenChange == null ? undefined : onFullScreenChange.call(document);
                }).catch(err => {
                  error(err);
                  onFullScreenError == null ? undefined : onFullScreenError.call(document);
                });
              }
              exitFullScreen() {
                return screenAdapter.exitFullScreen();
              }
              autoFullScreen(element, onFullScreenChange) {
                var _this$requestFullScre;
                (_this$requestFullScre = this.requestFullScreen(element, onFullScreenChange)) == null ? undefined : _this$requestFullScre.catch(e => {
                  warn(e);
                });
              }
              disableAutoFullScreen(element) {}
              on(type, callback, target) {
                screenAdapter.on(type, callback, target);
              }
              once(type, callback, target) {
                screenAdapter.once(type, callback, target);
              }
              off(type, callback, target) {
                screenAdapter.off(type, callback, target);
              }
            }
            const screen = exports("K", new Screen());
            legacyCC.screen = screen;

            const sys = exports("f", {
              Feature,
              hasFeature(feature) {
                return systemInfo.hasFeature(feature);
              },
              NetworkType,
              Language,
              OS,
              Platform,
              BrowserType,
              isNative: systemInfo.isNative,
              isBrowser: systemInfo.isBrowser,
              isMobile: systemInfo.isMobile,
              isLittleEndian: systemInfo.isLittleEndian,
              platform: systemInfo.platform,
              language: systemInfo.language,
              languageCode: systemInfo.nativeLanguage,
              os: systemInfo.os,
              osVersion: systemInfo.osVersion,
              osMainVersion: systemInfo.osMainVersion,
              browserType: systemInfo.browserType,
              browserVersion: systemInfo.browserVersion,
              isXR: systemInfo.isXR,
              windowPixelResolution: screen.windowSize,
              capabilities: {
                canvas: true,
                opengl: true,
                webp: systemInfo.hasFeature(Feature.WEBP),
                imageBitmap: systemInfo.hasFeature(Feature.IMAGE_BITMAP),
                touches: systemInfo.hasFeature(Feature.INPUT_TOUCH),
                mouse: systemInfo.hasFeature(Feature.EVENT_MOUSE),
                keyboard: systemInfo.hasFeature(Feature.EVENT_KEYBOARD),
                accelerometer: systemInfo.hasFeature(Feature.EVENT_ACCELEROMETER)
              },
              localStorage: {},
              getNetworkType() {
                return systemInfo.networkType;
              },
              getBatteryLevel() {
                return systemInfo.getBatteryLevel();
              },
              garbageCollect() {
                systemInfo.triggerGC();
              },
              isObjectValid(obj) {
                if (obj === null || obj === undefined) {
                  return false;
                }
                return true;
              },
              __isWebIOS14OrIPadOS14Env: false,
              dump() {
                let str = '';
                str += `isMobile : ${this.isMobile}\r\n`;
                str += `language : ${this.language}\r\n`;
                str += `browserType : ${this.browserType}\r\n`;
                str += `browserVersion : ${this.browserVersion}\r\n`;
                str += `supports webp: ${sys.hasFeature(Feature.WEBP)}\r\n`;
                str += `supports bitmap: ${sys.hasFeature(Feature.IMAGE_BITMAP)}\r\n`;
                str += `supports touches: ${sys.hasFeature(Feature.INPUT_TOUCH)}\r\n`;
                str += `supports mouse: ${sys.hasFeature(Feature.EVENT_MOUSE)}\r\n`;
                str += `supports keyboard: ${sys.hasFeature(Feature.EVENT_KEYBOARD)}\r\n`;
                str += `supports accelerometer: ${sys.hasFeature(Feature.EVENT_ACCELEROMETER)}\r\n`;
                str += `os : ${this.os}\r\n`;
                str += `osVersion : ${this.osVersion}\r\n`;
                str += `platform : ${this.platform}\r\n`;
                str += `Using ${legacyCC.game.renderType === legacyCC.game.RENDER_TYPE_WEBGL ? 'WEBGL' : 'CANVAS'} renderer.\r\n`;
                log(str);
              },
              openURL(url) {
                systemInfo.openURL(url);
              },
              init() {
                return Promise.resolve().then(() => systemInfo.init()).then(() => {
                  try {
                    let localStorage = sys.localStorage = window.localStorage;
                    localStorage.setItem('storage', '');
                    localStorage.removeItem('storage');
                    localStorage = null;
                  } catch (e) {
                    const warn = function warn(...args) {
                      warnID(5200);
                    };
                    this.localStorage = {
                      getItem: warn,
                      setItem: warn,
                      clear: warn,
                      removeItem: warn,
                      key: warn,
                      length: 0
                    };
                  }
                  {
                    this.__isWebIOS14OrIPadOS14Env = (sys.os === OS.IOS || sys.os === OS.OSX) && systemInfo.isBrowser && /(OS 14)|(Version\/14)/.test(window.navigator.userAgent);
                  }
                });
              },
              now() {
                return systemInfo.now();
              },
              restartVM() {
                systemInfo.restartJSVM();
              },
              getSafeAreaRect(symmetric = true) {
                const locView = legacyCC.view;
                const edge = screenAdapter.safeAreaEdge;
                if (symmetric) {
                  if (screenAdapter.orientation === macro.ORIENTATION_PORTRAIT) {
                    if (edge.top < edge.bottom) {
                      edge.top = edge.bottom;
                    } else {
                      edge.bottom = edge.top;
                    }
                  } else if (edge.left < edge.right) {
                    edge.left = edge.right;
                  } else {
                    edge.right = edge.left;
                  }
                }
                const windowSize = screenAdapter.windowSize;
                const leftBottom = new Vec2(edge.left, edge.bottom);
                const rightTop = new Vec2(windowSize.width - edge.right, windowSize.height - edge.top);
                locView._convertToUISpace(leftBottom);
                locView._convertToUISpace(rightTop);
                const x = leftBottom.x;
                const y = leftBottom.y;
                const width = rightTop.x - leftBottom.x;
                const height = rightTop.y - leftBottom.y;
                return new Rect(x, y, width, height);
              }
            });
            legacyCC.sys = sys;

            markAsWarning(legacyCC, 'cc', [{
              name: 'winSize',
              suggest: 'please use view.getVisibleSize() instead.'
            }]);
            markAsWarning(sys, 'sys', [{
              name: 'capabilities',
              suggest: 'please use sys.hasFeature() method instead.'
            }]);
            replaceProperty(sys, 'sys', ['UNKNOWN', 'ENGLISH', 'CHINESE', 'FRENCH', 'ITALIAN', 'GERMAN', 'SPANISH', 'DUTCH', 'RUSSIAN', 'KOREAN', 'JAPANESE', 'HUNGARIAN', 'PORTUGUESE', 'ARABIC', 'NORWEGIAN', 'POLISH', 'TURKISH', 'UKRAINIAN', 'ROMANIAN', 'BULGARIAN'].map(item => ({
              name: `LANGUAGE_${item}`,
              newName: item,
              target: sys.Language,
              targetName: 'sys.Language'
            })));
            replaceProperty(sys, 'sys', ['UNKNOWN', 'IOS', 'ANDROID', 'WINDOWS', 'LINUX', 'OSX'].map(item => ({
              name: `OS_${item}`,
              newName: item,
              target: sys.OS,
              targetName: 'sys.OS'
            })));
            replaceProperty(sys, 'sys', ['UNKNOWN', 'WECHAT', 'ANDROID', 'IE', 'EDGE', 'QQ', 'MOBILE_QQ', 'UC', 'UCBS', 'BAIDU_APP', 'BAIDU', 'MAXTHON', 'OPERA', 'OUPENG', 'MIUI', 'FIREFOX', 'SAFARI', 'CHROME', 'LIEBAO', 'QZONE', 'SOUGOU', 'HUAWEI'].map(item => ({
              name: `BROWSER_TYPE_${item}`,
              newName: item,
              target: sys.BrowserType,
              targetName: 'sys.BrowserType'
            })));
            replaceProperty(sys, 'sys', [{
              name: 'BROWSER_TYPE_360',
              newName: 'BROWSER_360',
              target: sys.BrowserType,
              targetName: 'sys.BrowserType'
            }]);
            replaceProperty(sys, 'sys', ['UNKNOWN', 'EDITOR_PAGE', 'EDITOR_CORE', 'MOBILE_BROWSER', 'DESKTOP_BROWSER', 'WIN32', 'MACOS', 'IOS', 'ANDROID', 'OHOS', 'WECHAT_GAME', 'XIAOMI_QUICK_GAME', 'ALIPAY_MINI_GAME', 'BYTEDANCE_MINI_GAME', 'OPPO_MINI_GAME', 'VIVO_MINI_GAME', 'HUAWEI_QUICK_GAME'].map(item => ({
              name: item,
              target: sys.Platform,
              targetName: 'sys.Platform'
            })));
            replaceProperty(sys, 'sys', [{
              name: 'IPHONE',
              newName: 'IOS',
              target: sys.Platform,
              targetName: 'sys.Platform'
            }, {
              name: 'IPAD',
              newName: 'IOS',
              target: sys.Platform,
              targetName: 'sys.Platform'
            }]);
            removeProperty(sys, 'sys', ['LINUX', 'BLACKBERRY', 'NACL', 'EMSCRIPTEN', 'TIZEN', 'WINRT', 'WP8', 'QQ_PLAY', 'FB_PLAYABLE_ADS'].map(item => ({
              name: item
            })));
            replaceProperty(sys, 'sys', [{
              name: 'windowPixelResolution',
              target: screen,
              targetName: 'screen',
              newName: 'windowSize'
            }]);
            markAsWarning(screen, 'screen', [{
              name: 'autoFullScreen',
              suggest: 'please use screen.requestFullScreen() instead.'
            }, {
              name: 'disableAutoFullScreen'
            }]);

            const visibleRect = exports("a4", {
              topLeft: legacyCC.v2(0, 0),
              topRight: legacyCC.v2(0, 0),
              top: legacyCC.v2(0, 0),
              bottomLeft: legacyCC.v2(0, 0),
              bottomRight: legacyCC.v2(0, 0),
              bottom: legacyCC.v2(0, 0),
              center: legacyCC.v2(0, 0),
              left: legacyCC.v2(0, 0),
              right: legacyCC.v2(0, 0),
              width: 0,
              height: 0,
              init(visibleRect_) {
                const w = this.width = visibleRect_.width;
                const h = this.height = visibleRect_.height;
                const l = visibleRect_.x;
                const b = visibleRect_.y;
                const t = b + h;
                const r = l + w;
                this.topLeft.x = l;
                this.topLeft.y = t;
                this.topRight.x = r;
                this.topRight.y = t;
                this.top.x = l + w / 2;
                this.top.y = t;
                this.bottomLeft.x = l;
                this.bottomLeft.y = b;
                this.bottomRight.x = r;
                this.bottomRight.y = b;
                this.bottom.x = l + w / 2;
                this.bottom.y = b;
                this.center.x = l + w / 2;
                this.center.y = b + h / 2;
                this.left.x = l;
                this.left.y = b + h / 2;
                this.right.x = r;
                this.right.y = b + h / 2;
              }
            });
            legacyCC.visibleRect = visibleRect;

            const _v3_tmp$1 = new Vec3();
            const _v3_tmp2$1 = new Vec3();
            const _v3_tmp3 = new Vec3();
            const _v3_tmp4 = new Vec3();
            const _m3_tmp$1 = new Mat3();
            const mathAbs$1 = Math.abs;
            const transform_extent_m4 = (out, extent, m4) => {
              _m3_tmp$1.m00 = mathAbs$1(m4.m00);
              _m3_tmp$1.m01 = mathAbs$1(m4.m01);
              _m3_tmp$1.m02 = mathAbs$1(m4.m02);
              _m3_tmp$1.m03 = mathAbs$1(m4.m04);
              _m3_tmp$1.m04 = mathAbs$1(m4.m05);
              _m3_tmp$1.m05 = mathAbs$1(m4.m06);
              _m3_tmp$1.m06 = mathAbs$1(m4.m08);
              _m3_tmp$1.m07 = mathAbs$1(m4.m09);
              _m3_tmp$1.m08 = mathAbs$1(m4.m10);
              Vec3.transformMat3(out, extent, _m3_tmp$1);
            };
            class AABB {
              static create(px, py, pz, hw, hh, hl) {
                return new AABB(px, py, pz, hw, hh, hl);
              }
              static clone(a) {
                {
                  warn('The static method AABB.clone has been deprecated. Please use the corresponding instance method instead.');
                }
                return new AABB(a.center.x, a.center.y, a.center.z, a.halfExtents.x, a.halfExtents.y, a.halfExtents.z);
              }
              static copy(out, a) {
                {
                  warn('The static method AABB.copy has been deprecated. Please use the corresponding instance method instead.');
                }
                Vec3.copy(out.center, a.center);
                Vec3.copy(out.halfExtents, a.halfExtents);
                return out;
              }
              static fromPoints(out, minPos, maxPos) {
                Vec3.add(_v3_tmp$1, maxPos, minPos);
                Vec3.subtract(_v3_tmp2$1, maxPos, minPos);
                Vec3.multiplyScalar(out.center, _v3_tmp$1, 0.5);
                Vec3.multiplyScalar(out.halfExtents, _v3_tmp2$1, 0.5);
                return out;
              }
              static set(out, px, py, pz, hw, hh, hl) {
                out.center.set(px, py, pz);
                out.halfExtents.set(hw, hh, hl);
                return out;
              }
              static merge(out, a, b) {
                Vec3.subtract(_v3_tmp$1, a.center, a.halfExtents);
                Vec3.subtract(_v3_tmp2$1, b.center, b.halfExtents);
                Vec3.add(_v3_tmp3, a.center, a.halfExtents);
                Vec3.add(_v3_tmp4, b.center, b.halfExtents);
                Vec3.max(_v3_tmp4, _v3_tmp3, _v3_tmp4);
                Vec3.min(_v3_tmp3, _v3_tmp$1, _v3_tmp2$1);
                return AABB.fromPoints(out, _v3_tmp3, _v3_tmp4);
              }
              static toBoundingSphere(out, a) {
                out.center.set(a.center);
                out.radius = a.halfExtents.length();
                return out;
              }
              static transform(out, a, matrix) {
                Vec3.transformMat4(out.center, a.center, matrix);
                transform_extent_m4(out.halfExtents, a.halfExtents, matrix);
                return out;
              }
              get type() {
                return this._type;
              }
              constructor(px = 0, py = 0, pz = 0, hw = 1, hh = 1, hl = 1) {
                this.center = undefined;
                this.halfExtents = undefined;
                this._type = undefined;
                this._type = ShapeType.SHAPE_AABB;
                this.center = new Vec3(px, py, pz);
                this.halfExtents = new Vec3(hw, hh, hl);
              }
              getBoundary(minPos, maxPos) {
                Vec3.subtract(minPos, this.center, this.halfExtents);
                Vec3.add(maxPos, this.center, this.halfExtents);
              }
              transform(m, pos, rot, scale, out) {
                Vec3.transformMat4(out.center, this.center, m);
                transform_extent_m4(out.halfExtents, this.halfExtents, m);
              }
              clone() {
                const center = this.center;
                const halfExtents = this.halfExtents;
                return new AABB(center.x, center.y, center.z, halfExtents.x, halfExtents.y, halfExtents.z);
              }
              copy(a) {
                Vec3.copy(this.center, a.center);
                Vec3.copy(this.halfExtents, a.halfExtents);
                return this;
              }
              mergePoint(point) {
                this.getBoundary(_v3_tmp$1, _v3_tmp2$1);
                if (point.x < _v3_tmp$1.x) {
                  _v3_tmp$1.x = point.x;
                }
                if (point.y < _v3_tmp$1.y) {
                  _v3_tmp$1.y = point.y;
                }
                if (point.z < _v3_tmp$1.z) {
                  _v3_tmp$1.z = point.z;
                }
                if (point.x > _v3_tmp2$1.x) {
                  _v3_tmp2$1.x = point.x;
                }
                if (point.y > _v3_tmp2$1.y) {
                  _v3_tmp2$1.y = point.y;
                }
                if (point.z > _v3_tmp2$1.z) {
                  _v3_tmp2$1.z = point.z;
                }
                Vec3.add(_v3_tmp3, _v3_tmp$1, _v3_tmp2$1);
                this.center.set(Vec3.multiplyScalar(_v3_tmp3, _v3_tmp3, 0.5));
                this.halfExtents.set(_v3_tmp2$1.x - _v3_tmp3.x, _v3_tmp2$1.y - _v3_tmp3.y, _v3_tmp2$1.z - _v3_tmp3.z);
              }
              mergePoints(points) {
                if (points.length < 1) {
                  return;
                }
                for (let i = 0; i < points.length; i++) {
                  this.mergePoint(points[i]);
                }
              }
              mergeFrustum(frustum) {
                this.mergePoints(frustum.vertices);
              }
            } exports("a1", AABB);

            class Capsule {
              get type() {
                return this._type;
              }
              constructor(radius = 0.5, halfHeight = 0.5, axis = 1) {
                this._type = undefined;
                this.radius = undefined;
                this.halfHeight = undefined;
                this.axis = undefined;
                this.center = undefined;
                this.rotation = undefined;
                this.ellipseCenter0 = undefined;
                this.ellipseCenter1 = undefined;
                this._type = ShapeType.SHAPE_CAPSULE;
                this.radius = radius;
                this.halfHeight = halfHeight;
                this.axis = axis;
                this.center = new Vec3();
                this.rotation = new Quat();
                this.ellipseCenter0 = new Vec3(0, halfHeight, 0);
                this.ellipseCenter1 = new Vec3(0, -halfHeight, 0);
                this.updateCache();
              }
              transform(m, pos, rot, scale, out) {
                const ws = scale;
                const s = absMaxComponent(ws);
                out.radius = this.radius * Math.abs(s);
                const halfTotalWorldHeight = (this.halfHeight + this.radius) * Math.abs(ws.y);
                let halfWorldHeight = halfTotalWorldHeight - out.radius;
                if (halfWorldHeight < 0) halfWorldHeight = 0;
                out.halfHeight = halfWorldHeight;
                Vec3.transformMat4(out.center, this.center, m);
                Quat.multiply(out.rotation, this.rotation, rot);
                out.updateCache();
              }
              updateCache() {
                this.updateLocalCenter();
                Vec3.transformQuat(this.ellipseCenter0, this.ellipseCenter0, this.rotation);
                Vec3.transformQuat(this.ellipseCenter1, this.ellipseCenter1, this.rotation);
                this.ellipseCenter0.add(this.center);
                this.ellipseCenter1.add(this.center);
              }
              updateLocalCenter() {
                const halfHeight = this.halfHeight;
                const axis = this.axis;
                switch (axis) {
                  case 0:
                    this.ellipseCenter0.set(halfHeight, 0, 0);
                    this.ellipseCenter1.set(-halfHeight, 0, 0);
                    break;
                  case 1:
                    this.ellipseCenter0.set(0, halfHeight, 0);
                    this.ellipseCenter1.set(0, -halfHeight, 0);
                    break;
                  case 2:
                    this.ellipseCenter0.set(0, 0, halfHeight);
                    this.ellipseCenter1.set(0, 0, -halfHeight);
                    break;
                }
              }
            } exports("a9", Capsule);

            const _v = new Array(8);
            _v[0] = v3(1, 1, 1);
            _v[1] = v3(-1, 1, 1);
            _v[2] = v3(-1, -1, 1);
            _v[3] = v3(1, -1, 1);
            _v[4] = v3(1, 1, -1);
            _v[5] = v3(-1, 1, -1);
            _v[6] = v3(-1, -1, -1);
            _v[7] = v3(1, -1, -1);
            const _nearTemp = v3();
            const _farTemp = v3();
            const _temp_v3 = v3();
            const planeFromPoints = Plane.fromPoints;
            const vec3Set = Vec3.set;
            const vec3TransformMat4 = Vec3.transformMat4;
            class Frustum {
              static createOrthographic(out, width, height, near, far, transform) {
                const halfWidth = width / 2;
                const halfHeight = height / 2;
                vec3Set(_temp_v3, halfWidth, halfHeight, -near);
                vec3TransformMat4(out.vertices[0], _temp_v3, transform);
                vec3Set(_temp_v3, -halfWidth, halfHeight, -near);
                vec3TransformMat4(out.vertices[1], _temp_v3, transform);
                vec3Set(_temp_v3, -halfWidth, -halfHeight, -near);
                vec3TransformMat4(out.vertices[2], _temp_v3, transform);
                vec3Set(_temp_v3, halfWidth, -halfHeight, -near);
                vec3TransformMat4(out.vertices[3], _temp_v3, transform);
                vec3Set(_temp_v3, halfWidth, halfHeight, -far);
                vec3TransformMat4(out.vertices[4], _temp_v3, transform);
                vec3Set(_temp_v3, -halfWidth, halfHeight, -far);
                vec3TransformMat4(out.vertices[5], _temp_v3, transform);
                vec3Set(_temp_v3, -halfWidth, -halfHeight, -far);
                vec3TransformMat4(out.vertices[6], _temp_v3, transform);
                vec3Set(_temp_v3, halfWidth, -halfHeight, -far);
                vec3TransformMat4(out.vertices[7], _temp_v3, transform);
                out.updatePlanes();
              }
              static createOrtho(out, width, height, near, far, transform) {
                return Frustum.createOrthographic(out, width, height, near, far, transform);
              }
              static createPerspective(out, aspect, fov, near, far, transform) {
                const h = Math.tan(fov * 0.5);
                const w = h * aspect;
                _nearTemp.set(near * w, near * h, near);
                _farTemp.set(far * w, far * h, far);
                const vertexes = out.vertices;
                _temp_v3.set(_nearTemp.x, _nearTemp.y, -_nearTemp.z);
                vec3TransformMat4(vertexes[0], _temp_v3, transform);
                _temp_v3.set(-_nearTemp.x, _nearTemp.y, -_nearTemp.z);
                vec3TransformMat4(vertexes[1], _temp_v3, transform);
                _temp_v3.set(-_nearTemp.x, -_nearTemp.y, -_nearTemp.z);
                vec3TransformMat4(vertexes[2], _temp_v3, transform);
                _temp_v3.set(_nearTemp.x, -_nearTemp.y, -_nearTemp.z);
                vec3TransformMat4(vertexes[3], _temp_v3, transform);
                _temp_v3.set(_farTemp.x, _farTemp.y, -_farTemp.z);
                vec3TransformMat4(vertexes[4], _temp_v3, transform);
                _temp_v3.set(-_farTemp.x, _farTemp.y, -_farTemp.z);
                vec3TransformMat4(vertexes[5], _temp_v3, transform);
                _temp_v3.set(-_farTemp.x, -_farTemp.y, -_farTemp.z);
                vec3TransformMat4(vertexes[6], _temp_v3, transform);
                _temp_v3.set(_farTemp.x, -_farTemp.y, -_farTemp.z);
                vec3TransformMat4(vertexes[7], _temp_v3, transform);
                out.updatePlanes();
              }
              static createFromAABB(out, aabb) {
                const vec3_min = new Vec3();
                const vec3_max = new Vec3();
                Vec3.subtract(vec3_min, aabb.center, aabb.halfExtents);
                Vec3.add(vec3_max, aabb.center, aabb.halfExtents);
                const vertices = out.vertices;
                vertices[0].set(vec3_max.x, vec3_max.y, -vec3_min.z);
                vertices[1].set(vec3_min.x, vec3_max.y, -vec3_min.z);
                vertices[2].set(vec3_min.x, vec3_min.y, -vec3_min.z);
                vertices[3].set(vec3_max.x, vec3_min.y, -vec3_min.z);
                vertices[4].set(vec3_max.x, vec3_max.y, -vec3_max.z);
                vertices[5].set(vec3_min.x, vec3_max.y, -vec3_max.z);
                vertices[6].set(vec3_min.x, vec3_min.y, -vec3_max.z);
                vertices[7].set(vec3_max.x, vec3_min.y, -vec3_max.z);
                out.updatePlanes();
                return out;
              }
              split(start, end, aspect, fov, m) {
                return Frustum.createPerspective(this, aspect, fov, start, end, m);
              }
              static create() {
                return new Frustum();
              }
              static clone(f) {
                return Frustum.copy(new Frustum(), f);
              }
              static copy(out, f) {
                out._type = f.type;
                for (let i = 0; i < 6; ++i) {
                  Plane.copy(out.planes[i], f.planes[i]);
                }
                for (let i = 0; i < 8; ++i) {
                  Vec3.copy(out.vertices[i], f.vertices[i]);
                }
                return out;
              }
              set accurate(b) {
                this._type = b ? ShapeType.SHAPE_FRUSTUM_ACCURATE : ShapeType.SHAPE_FRUSTUM;
              }
              get type() {
                return this._type;
              }
              constructor() {
                this.planes = undefined;
                this.vertices = undefined;
                this._type = undefined;
                this._type = ShapeType.SHAPE_FRUSTUM;
                this.planes = new Array(6);
                for (let i = 0; i < 6; ++i) {
                  this.planes[i] = Plane.create(0, 0, 0, 0);
                }
                this.vertices = new Array(8);
                for (let i = 0; i < 8; ++i) {
                  this.vertices[i] = new Vec3();
                }
              }
              update(m, inv) {
                const planes = this.planes;
                vec3Set(planes[0].n, m.m03 + m.m00, m.m07 + m.m04, m.m11 + m.m08);
                planes[0].d = -(m.m15 + m.m12);
                vec3Set(planes[1].n, m.m03 - m.m00, m.m07 - m.m04, m.m11 - m.m08);
                planes[1].d = -(m.m15 - m.m12);
                vec3Set(planes[2].n, m.m03 + m.m01, m.m07 + m.m05, m.m11 + m.m09);
                planes[2].d = -(m.m15 + m.m13);
                vec3Set(planes[3].n, m.m03 - m.m01, m.m07 - m.m05, m.m11 - m.m09);
                planes[3].d = -(m.m15 - m.m13);
                vec3Set(planes[4].n, m.m03 + m.m02, m.m07 + m.m06, m.m11 + m.m10);
                planes[4].d = -(m.m15 + m.m14);
                vec3Set(planes[5].n, m.m03 - m.m02, m.m07 - m.m06, m.m11 - m.m10);
                planes[5].d = -(m.m15 - m.m14);
                for (let i = 0; i < 6; i++) {
                  const pl = planes[i];
                  const invDist = 1 / pl.n.length();
                  Vec3.multiplyScalar(pl.n, pl.n, invDist);
                  pl.d *= invDist;
                }
                for (let i = 0; i < 8; i++) {
                  vec3TransformMat4(this.vertices[i], _v[i], inv);
                }
              }
              transform(mat) {
                for (let i = 0; i < 8; i++) {
                  vec3TransformMat4(this.vertices[i], this.vertices[i], mat);
                }
                this.updatePlanes();
              }
              zero() {
                for (let i = 0; i < 8; i++) {
                  this.vertices[i].set(0.0, 0.0, 0.0);
                }
                for (let i = 0; i < 6; i++) {
                  Plane.set(this.planes[i], 0, 0, 0, 0);
                }
              }
              updatePlanes() {
                const planes = this.planes;
                const vertices = this.vertices;
                planeFromPoints(planes[0], vertices[1], vertices[6], vertices[5]);
                planeFromPoints(planes[1], vertices[3], vertices[4], vertices[7]);
                planeFromPoints(planes[2], vertices[6], vertices[3], vertices[7]);
                planeFromPoints(planes[3], vertices[0], vertices[5], vertices[4]);
                planeFromPoints(planes[4], vertices[2], vertices[0], vertices[3]);
                planeFromPoints(planes[5], vertices[7], vertices[5], vertices[6]);
              }
            }

            function cacheProperty(ctor, property) {
              const propDesc = Object.getOwnPropertyDescriptor(ctor.prototype, property);
              const propCacheKey = `_$cache_${property}`;
              const propRealKey = `_$_${property}`;
              Object.defineProperty(ctor.prototype, propRealKey, propDesc);
              Object.defineProperty(ctor.prototype, property, {
                get() {
                  if (this[propCacheKey] === undefined) {
                    this[propCacheKey] = this[propRealKey];
                  }
                  return this[propCacheKey];
                },
                set(value) {
                  this[propRealKey] = value;
                },
                configurable: true,
                enumerable: true
              });
            }
            function cacheUnderlyingData(ctor) {
              ctor.prototype._arraybuffer = function () {
                if (!this.__data) {
                  this.__data = this.underlyingData();
                }
                return this.__data;
              };
            }
            const defineAttrFloat = (kls, attr) => {
              const desc = kls.__nativeFields__[attr];
              const cacheKey = `_$_${attr}`;
              assert(desc.fieldSize === 4, `field ${attr} size ${desc.fieldSize}`);
              Object.defineProperty(kls.prototype, desc.fieldName, {
                configurable: true,
                enumerable: true,
                get() {
                  if (this[cacheKey] === undefined) {
                    this[cacheKey] = new Float32Array(this._arraybuffer(), desc.fieldOffset, 1);
                  }
                  return this[cacheKey][0];
                },
                set(v) {
                  if (this[cacheKey] === undefined) {
                    this[cacheKey] = new Float32Array(this._arraybuffer(), desc.fieldOffset, 1);
                  }
                  this[cacheKey][0] = v;
                }
              });
            };
            const defineAttrInt = (kls, attr) => {
              const desc = kls.__nativeFields__[attr];
              if (!desc) {
                console.error(`attr ${attr} not defined in class ${kls.toString()}`);
              }
              const cacheKey = `_$_${attr}`;
              assert(desc.fieldSize === 4, `field ${attr} size ${desc.fieldSize}`);
              Object.defineProperty(kls.prototype, desc.fieldName, {
                configurable: true,
                enumerable: true,
                get() {
                  if (this[cacheKey] === undefined) {
                    this[cacheKey] = new Int32Array(this._arraybuffer(), desc.fieldOffset, 1);
                  }
                  return this[cacheKey][0];
                },
                set(v) {
                  if (this[cacheKey] === undefined) {
                    this[cacheKey] = new Int32Array(this._arraybuffer(), desc.fieldOffset, 1);
                  }
                  this[cacheKey][0] = v;
                }
              });
            };
            {
              cacheProperty(ns.Line, 's');
              cacheProperty(ns.Line, 'e');
              Object.setPrototypeOf(ns.Line.prototype, Line.prototype);
              cacheUnderlyingData(ns.Plane);
              cacheProperty(ns.Plane, 'n');
              defineAttrFloat(ns.Plane, 'd');
              Object.setPrototypeOf(ns.Plane.prototype, Plane.prototype);
              cacheUnderlyingData(ns.Ray);
              cacheProperty(ns.Ray, 'o');
              cacheProperty(ns.Ray, 'd');
              Object.setPrototypeOf(ns.Ray.prototype, Ray.prototype);
              cacheUnderlyingData(ns.Triangle);
              cacheProperty(ns.Triangle, 'a');
              cacheProperty(ns.Triangle, 'b');
              cacheProperty(ns.Triangle, 'c');
              Object.setPrototypeOf(ns.Triangle.prototype, Triangle.prototype);
              cacheUnderlyingData(ns.Sphere);
              cacheProperty(ns.Sphere, '_center');
              defineAttrFloat(ns.Sphere, '_radius');
              Object.setPrototypeOf(ns.Sphere.prototype, Sphere.prototype);
              cacheUnderlyingData(ns.AABB);
              cacheProperty(ns.AABB, 'center');
              cacheProperty(ns.AABB, 'halfExtents');
              Object.setPrototypeOf(ns.AABB.prototype, AABB.prototype);
              cacheUnderlyingData(ns.Capsule);
              defineAttrFloat(ns.Capsule, 'radius');
              defineAttrFloat(ns.Capsule, 'halfHeight');
              defineAttrInt(ns.Capsule, 'axis');
              cacheProperty(ns.Capsule, 'center');
              cacheProperty(ns.Capsule, 'rotation');
              cacheProperty(ns.Capsule, 'ellipseCenter0');
              cacheProperty(ns.Capsule, 'ellipseCenter1');
              Object.setPrototypeOf(ns.Capsule.prototype, Capsule.prototype);
              cacheProperty(ns.Frustum, 'vertices');
              cacheProperty(ns.Frustum, 'planes');
              Object.setPrototypeOf(ns.Frustum.prototype, Frustum.prototype);
              const descOf_type = Object.getOwnPropertyDescriptor(ns.ShapeBase.prototype, '_type');
              for (const kls of [ns.Line, ns.Plane, ns.Ray, ns.Triangle, ns.Sphere, ns.AABB, ns.Capsule, ns.Frustum]) {
                Object.defineProperty(kls.prototype, '_type', descOf_type);
              }
            }

            const _v3_tmp = new Vec3();
            const _v3_tmp2 = new Vec3();
            const _m3_tmp = new Mat3();
            const mathAbs = Math.abs;
            const transform_extent_m3 = (out, extent, m3) => {
              _m3_tmp.m00 = mathAbs(m3.m00);
              _m3_tmp.m01 = mathAbs(m3.m01);
              _m3_tmp.m02 = mathAbs(m3.m02);
              _m3_tmp.m03 = mathAbs(m3.m03);
              _m3_tmp.m04 = mathAbs(m3.m04);
              _m3_tmp.m05 = mathAbs(m3.m05);
              _m3_tmp.m06 = mathAbs(m3.m06);
              _m3_tmp.m07 = mathAbs(m3.m07);
              _m3_tmp.m08 = mathAbs(m3.m08);
              Vec3.transformMat3(out, extent, _m3_tmp);
            };
            class OBB {
              static create(cx, cy, cz, hw, hh, hl, ox_1, ox_2, ox_3, oy_1, oy_2, oy_3, oz_1, oz_2, oz_3) {
                return new OBB(cx, cy, cz, hw, hh, hl, ox_1, ox_2, ox_3, oy_1, oy_2, oy_3, oz_1, oz_2, oz_3);
              }
              static clone(a) {
                return new OBB(a.center.x, a.center.y, a.center.z, a.halfExtents.x, a.halfExtents.y, a.halfExtents.z, a.orientation.m00, a.orientation.m01, a.orientation.m02, a.orientation.m03, a.orientation.m04, a.orientation.m05, a.orientation.m06, a.orientation.m07, a.orientation.m08);
              }
              static copy(out, a) {
                Vec3.copy(out.center, a.center);
                Vec3.copy(out.halfExtents, a.halfExtents);
                Mat3.copy(out.orientation, a.orientation);
                return out;
              }
              static fromPoints(out, minPos, maxPos) {
                Vec3.multiplyScalar(out.center, Vec3.add(_v3_tmp, minPos, maxPos), 0.5);
                Vec3.multiplyScalar(out.halfExtents, Vec3.subtract(_v3_tmp2, maxPos, minPos), 0.5);
                Mat3.identity(out.orientation);
                return out;
              }
              static set(out, cx, cy, cz, hw, hh, hl, ox_1, ox_2, ox_3, oy_1, oy_2, oy_3, oz_1, oz_2, oz_3) {
                Vec3.set(out.center, cx, cy, cz);
                Vec3.set(out.halfExtents, hw, hh, hl);
                Mat3.set(out.orientation, ox_1, ox_2, ox_3, oy_1, oy_2, oy_3, oz_1, oz_2, oz_3);
                return out;
              }
              get type() {
                return this._type;
              }
              constructor(cx = 0, cy = 0, cz = 0, hw = 1, hh = 1, hl = 1, ox_1 = 1, ox_2 = 0, ox_3 = 0, oy_1 = 0, oy_2 = 1, oy_3 = 0, oz_1 = 0, oz_2 = 0, oz_3 = 1) {
                this.center = undefined;
                this.halfExtents = undefined;
                this.orientation = undefined;
                this._type = undefined;
                this._type = ShapeType.SHAPE_OBB;
                this.center = new Vec3(cx, cy, cz);
                this.halfExtents = new Vec3(hw, hh, hl);
                this.orientation = new Mat3(ox_1, ox_2, ox_3, oy_1, oy_2, oy_3, oz_1, oz_2, oz_3);
              }
              getBoundary(minPos, maxPos) {
                transform_extent_m3(_v3_tmp, this.halfExtents, this.orientation);
                Vec3.subtract(minPos, this.center, _v3_tmp);
                Vec3.add(maxPos, this.center, _v3_tmp);
              }
              transform(m, pos, rot, scale, out) {
                Vec3.transformMat4(out.center, this.center, m);
                Mat3.fromQuat(out.orientation, rot);
                Vec3.multiply(out.halfExtents, this.halfExtents, scale);
              }
              translateAndRotate(m, rot, out) {
                Vec3.transformMat4(out.center, this.center, m);
                Mat3.fromQuat(out.orientation, rot);
              }
              setScale(scale, out) {
                Vec3.multiply(out.halfExtents, this.halfExtents, scale);
              }
            } exports("a7", OBB);

            function binarySearch(array, value) {
              return binarySearchEpsilon(array, value, 0);
            }
            function binarySearchEpsilon(array, value, EPSILON = 1e-6) {
              let low = 0;
              let high = array.length - 1;
              let middle = high >>> 1;
              for (; low <= high; middle = low + high >>> 1) {
                const test = array[middle];
                if (test > value + EPSILON) {
                  high = middle - 1;
                } else if (test < value - EPSILON) {
                  low = middle + 1;
                } else {
                  return middle;
                }
              }
              return ~low;
            }
            function binarySearchBy(array, value, lessThan) {
              let low = 0;
              let high = array.length - 1;
              let middle = high >>> 1;
              for (; low <= high; middle = low + high >>> 1) {
                const test = array[middle];
                if (lessThan(test, value) < 0) {
                  high = middle - 1;
                } else if (lessThan(test, value) > 0) {
                  low = middle + 1;
                } else {
                  return middle;
                }
              }
              return ~low;
            }

            let _Symbol$iterator;
            _Symbol$iterator = Symbol.iterator;
            class KeyframeCurve {
              constructor() {
                this._times = [];
                this._values = [];
              }
              get keyFramesCount() {
                return this._times.length;
              }
              get rangeMin() {
                return this._times[0];
              }
              get rangeMax() {
                return this._times[this._values.length - 1];
              }
              [_Symbol$iterator]() {
                let index = 0;
                return {
                  next: () => {
                    if (index >= this._times.length) {
                      return {
                        done: true,
                        value: undefined
                      };
                    } else {
                      const value = [this._times[index], this._values[index]];
                      ++index;
                      return {
                        done: false,
                        value
                      };
                    }
                  }
                };
              }
              keyframes() {
                return this;
              }
              times() {
                return this._times;
              }
              values() {
                return this._values;
              }
              getKeyframeTime(index) {
                return this._times[index];
              }
              getKeyframeValue(index) {
                return this._values[index];
              }
              addKeyFrame(time, keyframeValue) {
                return this._insertNewKeyframe(time, keyframeValue);
              }
              removeKeyframe(index) {
                this._times.splice(index, 1);
                this._values.splice(index, 1);
              }
              indexOfKeyframe(time) {
                return binarySearchEpsilon(this._times, time);
              }
              updateTime(index, time) {
                const value = this._values[index];
                this.removeKeyframe(index);
                this._insertNewKeyframe(time, value);
              }
              assignSorted(times, values) {
                if (values !== undefined) {
                  assertIsTrue(Array.isArray(times));
                  this.setKeyframes(times.slice(), values.slice());
                } else {
                  const keyframes = Array.from(times);
                  this.setKeyframes(keyframes.map(([time]) => time), keyframes.map(([, value]) => value));
                }
              }
              clear() {
                this._times.length = 0;
                this._values.length = 0;
              }
              searchKeyframe(time) {
                return binarySearchEpsilon(this._times, time);
              }
              setKeyframes(times, values) {
                assertIsTrue(times.length === values.length);
                assertIsTrue(isSorted(times));
                this._times = times;
                this._values = values;
              }
              _insertNewKeyframe(time, value) {
                const times = this._times;
                const values = this._values;
                const nFrames = times.length;
                const index = binarySearchEpsilon(times, time);
                if (index >= 0) {
                  return index;
                }
                const iNext = ~index;
                if (iNext === 0) {
                  times.unshift(time);
                  values.unshift(value);
                } else if (iNext === nFrames) {
                  times.push(time);
                  values.push(value);
                } else {
                  assertIsTrue(nFrames > 1);
                  times.splice(iNext - 1, 0, time);
                  values.splice(iNext - 1, 0, value);
                }
                return iNext;
              }
            }
            CCClass.fastDefine('cc.KeyframeCurve', KeyframeCurve, {
              _times: [],
              _values: []
            });
            function isSorted(values) {
              return values.every((value, index, array) => index === 0 || value > array[index - 1] || approx(value, array[index - 1], 1e-6));
            }

            let RealInterpolationMode; exports("aN", RealInterpolationMode);
            (function (RealInterpolationMode) {
              RealInterpolationMode[RealInterpolationMode["LINEAR"] = 0] = "LINEAR";
              RealInterpolationMode[RealInterpolationMode["CONSTANT"] = 1] = "CONSTANT";
              RealInterpolationMode[RealInterpolationMode["CUBIC"] = 2] = "CUBIC";
            })(RealInterpolationMode || (exports("aN", RealInterpolationMode = {})));
            let ExtrapolationMode; exports("aO", ExtrapolationMode);
            (function (ExtrapolationMode) {
              ExtrapolationMode[ExtrapolationMode["LINEAR"] = 0] = "LINEAR";
              ExtrapolationMode[ExtrapolationMode["CLAMP"] = 1] = "CLAMP";
              ExtrapolationMode[ExtrapolationMode["LOOP"] = 2] = "LOOP";
              ExtrapolationMode[ExtrapolationMode["PING_PONG"] = 3] = "PING_PONG";
            })(ExtrapolationMode || (exports("aO", ExtrapolationMode = {})));
            let TangentWeightMode; exports("aP", TangentWeightMode);
            (function (TangentWeightMode) {
              TangentWeightMode[TangentWeightMode["NONE"] = 0] = "NONE";
              TangentWeightMode[TangentWeightMode["LEFT"] = 1] = "LEFT";
              TangentWeightMode[TangentWeightMode["RIGHT"] = 2] = "RIGHT";
              TangentWeightMode[TangentWeightMode["BOTH"] = 3] = "BOTH";
            })(TangentWeightMode || (exports("aP", TangentWeightMode = {})));

            function solveCubic(coeff0, coeff1, coeff2, coeff3, solutions) {
              const a = coeff2 / coeff3;
              const b = coeff1 / coeff3;
              const c = coeff0 / coeff3;
              const sqrA = a * a;
              const p = 1.0 / 3.0 * (-1 / 3 * sqrA + b);
              const q = 1.0 / 2.0 * (2.0 / 27.0 * a * sqrA - 1.0 / 3 * a * b + c);
              const cubicP = p * p * p;
              const d = q * q + cubicP;
              let nSolutions = 0;
              if (isZero(d)) {
                if (isZero(q)) {
                  solutions[0] = 0;
                  return 1;
                } else {
                  const u = Math.cbrt(-q);
                  solutions[0] = 2 * u;
                  solutions[1] = -u;
                  return 2;
                }
              } else if (d < 0) {
                const phi = 1.0 / 3 * Math.acos(-q / Math.sqrt(-cubicP));
                const t = 2 * Math.sqrt(-p);
                solutions[0] = t * Math.cos(phi);
                solutions[1] = -t * Math.cos(phi + Math.PI / 3);
                solutions[2] = -t * Math.cos(phi - Math.PI / 3);
                nSolutions = 3;
              } else {
                const sqrtD = Math.sqrt(d);
                const u = Math.cbrt(sqrtD - q);
                const v = -Math.cbrt(sqrtD + q);
                solutions[0] = u + v;
                nSolutions = 1;
              }
              const sub = 1.0 / 3 * a;
              for (let i = 0; i < nSolutions; ++i) {
                solutions[i] -= sub;
              }
              return nSolutions;
            }
            const EQN_EPS = 1e-9;
            function isZero(x) {
              return x > -1e-9 && x < EQN_EPS;
            }

            function applyDecoratedInitializer(target, property, decorators, initializer) {
              return decorators.slice().reverse().reduce(function (decoratedInitializer, decorator) {
                return decorator(target, property, decoratedInitializer) || decoratedInitializer;
              }, initializer);
            }

            const emptyDecorator = () => {};
            function makeSmartClassDecorator(decorate) {
              return proxyFn;
              function proxyFn(target) {
                if (typeof target === 'function') {
                  return decorate(target);
                } else {
                  return function (constructor) {
                    return decorate(constructor, target);
                  };
                }
              }
            }
            function writeEditorClassProperty(constructor, propertyName, value) {
              const cache = getClassCache(constructor, propertyName);
              if (cache) {
                const proto = getSubDict(cache, 'proto');
                getSubDict(proto, 'editor')[propertyName] = value;
              }
            }
            function makeEditorClassDecoratorFn(propertyName) {
              return value => constructor => {
                writeEditorClassProperty(constructor, propertyName, value);
              };
            }
            function makeSmartEditorClassDecorator(propertyName, defaultValue) {
              return makeSmartClassDecorator((constructor, decoratedValue) => {
                writeEditorClassProperty(constructor, propertyName, defaultValue );
              });
            }
            const CACHE_KEY = '__ccclassCache__';
            function getClassCache(ctor, decoratorName) {
              if (CCClass._isCCClass(ctor)) {
                error('`@%s` should be used after @ccclass for class "%s"', decoratorName, getClassName(ctor));
                return null;
              }
              return getSubDict(ctor, CACHE_KEY);
            }
            function getSubDict(obj, key) {
              return obj[key] || (obj[key] = {});
            }

            const ccclass = exports("c", makeSmartClassDecorator((constructor, name) => {
              let base = getSuper(constructor);
              if (base === Object) {
                base = null;
              }
              const proto = {
                name,
                extends: base,
                ctor: constructor
              };
              const cache = constructor[CACHE_KEY];
              if (cache) {
                const decoratedProto = cache.proto;
                if (decoratedProto) {
                  mixin(proto, decoratedProto);
                }
                constructor[CACHE_KEY] = undefined;
              }
              const res = CCClass(proto);
              {
                const propNames = Object.getOwnPropertyNames(constructor.prototype);
                for (let i = 0; i < propNames.length; ++i) {
                  const prop = propNames[i];
                  if (prop !== 'constructor') {
                    const desc = Object.getOwnPropertyDescriptor(constructor.prototype, prop);
                    const func = desc && desc.value;
                    if (typeof func === 'function') {
                      doValidateMethodWithProps_DEV(func, prop, getClassName(constructor), constructor, base);
                    }
                  }
                }
              }
              return res;
            }));

            const requireComponent = exports("r", makeEditorClassDecoratorFn('requireComponent'));
            const executionOrder = exports("E", makeEditorClassDecoratorFn('executionOrder'));
            const disallowMultiple = exports("d", makeSmartEditorClassDecorator('disallowMultiple', true) );

            function property(target, propertyKey, descriptorOrInitializer) {
              let options = null;
              function normalized(target, propertyKey, descriptorOrInitializer) {
                const classStash = getOrCreateClassStash(target);
                const propertyStash = getOrCreateEmptyPropertyStash(target, propertyKey);
                const classConstructor = target.constructor;
                mergePropertyOptions(classStash, propertyStash, classConstructor, propertyKey, options, descriptorOrInitializer);
              }
              if (target === undefined) {
                return property({
                  type: undefined
                });
              } else if (typeof propertyKey === 'undefined') {
                options = target;
                return normalized;
              } else {
                normalized(target, propertyKey, descriptorOrInitializer);
                return undefined;
              }
            }
            function getDefaultFromInitializer(initializer) {
              let value;
              try {
                value = initializer();
              } catch (e) {
                return initializer;
              }
              if (typeof value !== 'object' || value === null) {
                return value;
              } else {
                return initializer;
              }
            }
            function extractActualDefaultValues(classConstructor) {
              let dummyObj;
              try {
                dummyObj = new classConstructor();
              } catch (e) {
                {
                  warnID(3652, getClassName(classConstructor), e);
                }
                return {};
              }
              return dummyObj;
            }
            function getOrCreateClassStash(target) {
              const cache = getClassCache(target.constructor);
              return cache;
            }
            function getOrCreateEmptyPropertyStash(target, propertyKey) {
              var _ref, _properties$_ref;
              const classStash = getClassCache(target.constructor);
              const ccclassProto = getSubDict(classStash, 'proto');
              const properties = getSubDict(ccclassProto, 'properties');
              const propertyStash = (_properties$_ref = properties[_ref = propertyKey]) !== null && _properties$_ref !== undefined ? _properties$_ref : properties[_ref] = {};
              return propertyStash;
            }
            function getOrCreatePropertyStash(target, propertyKey, descriptorOrInitializer) {
              var _ref2, _properties$_ref2;
              const classStash = getClassCache(target.constructor);
              const ccclassProto = getSubDict(classStash, 'proto');
              const properties = getSubDict(ccclassProto, 'properties');
              const propertyStash = (_properties$_ref2 = properties[_ref2 = propertyKey]) !== null && _properties$_ref2 !== undefined ? _properties$_ref2 : properties[_ref2] = {};
              propertyStash.__internalFlags |= PropertyStashInternalFlag.STANDALONE;
              if (descriptorOrInitializer && typeof descriptorOrInitializer !== 'function' && (descriptorOrInitializer.get || descriptorOrInitializer.set)) {
                if (descriptorOrInitializer.get) {
                  propertyStash.get = descriptorOrInitializer.get;
                }
                if (descriptorOrInitializer.set) {
                  propertyStash.set = descriptorOrInitializer.set;
                }
              } else {
                setDefaultValue(classStash, propertyStash, target.constructor, propertyKey, descriptorOrInitializer);
              }
              return propertyStash;
            }
            function mergePropertyOptions(cache, propertyStash, ctor, propertyKey, options, descriptorOrInitializer) {
              let fullOptions;
              const isGetset = descriptorOrInitializer && typeof descriptorOrInitializer !== 'function' && (descriptorOrInitializer.get || descriptorOrInitializer.set);
              if (options) {
                fullOptions = getFullFormOfProperty(options, isGetset);
              }
              const propertyRecord = mixin(propertyStash, fullOptions || options || {});
              if (isGetset) {
                if (options && ((fullOptions || options).get || (fullOptions || options).set)) {
                  const errorProps = getSubDict(cache, 'errorProps');
                  if (!errorProps[propertyKey]) {
                    errorProps[propertyKey] = true;
                    warnID(3655, propertyKey, getClassName(ctor), propertyKey, propertyKey);
                  }
                }
                if (descriptorOrInitializer.get) {
                  propertyRecord.get = descriptorOrInitializer.get;
                }
                if (descriptorOrInitializer.set) {
                  propertyRecord.set = descriptorOrInitializer.set;
                }
              } else {
                if ((propertyRecord.get || propertyRecord.set)) {
                  errorID(3655, propertyKey, getClassName(ctor), propertyKey, propertyKey);
                  return;
                }
                setDefaultValue(cache, propertyRecord, ctor, propertyKey, descriptorOrInitializer);
              }
            }
            function setDefaultValue(classStash, propertyStash, classConstructor, propertyKey, descriptorOrInitializer) {
              if (descriptorOrInitializer !== undefined) {
                if (typeof descriptorOrInitializer === 'function') {
                  propertyStash.default = getDefaultFromInitializer(descriptorOrInitializer);
                } else if (descriptorOrInitializer === null) ; else if (descriptorOrInitializer.initializer) {
                  propertyStash.default = getDefaultFromInitializer(descriptorOrInitializer.initializer);
                }
              } else {
                const actualDefaultValues = classStash.default || (classStash.default = extractActualDefaultValues(classConstructor));
                if (actualDefaultValues.hasOwnProperty(propertyKey)) {
                  propertyStash.default = actualDefaultValues[propertyKey];
                }
              }
            }

            const sMetadataTag = Symbol('cc:SerializationMetadata');
            function getSerializationMetadata(constructor) {
              return constructor[sMetadataTag];
            }
            function getOrCreateSerializationMetadata(constructor) {
              var _ref, _ref$sMetadataTag;
              return (_ref$sMetadataTag = (_ref = constructor)[sMetadataTag]) !== null && _ref$sMetadataTag !== undefined ? _ref$sMetadataTag : _ref[sMetadataTag] = {};
            }

            const serializable = exports("s", (target, propertyKey, descriptorOrInitializer) => {
              const propertyStash = getOrCreatePropertyStash(target, propertyKey, descriptorOrInitializer);
              setImplicitSerializable(propertyStash);
            });
            function formerlySerializedAs(name) {
              return (target, propertyKey, descriptorOrInitializer) => {
                const propertyStash = getOrCreatePropertyStash(target, propertyKey, descriptorOrInitializer);
                propertyStash.formerlySerializedAs = name;
                setImplicitSerializable(propertyStash);
              };
            }
            const editorOnly = exports("n", (target, propertyKey, descriptorOrInitializer) => {
              const propertyStash = getOrCreatePropertyStash(target, propertyKey, descriptorOrInitializer);
              propertyStash.editorOnly = true;
              setImplicitSerializable(propertyStash);
            });
            function setImplicitSerializable(propertyStash) {
              propertyStash.__internalFlags |= PropertyStashInternalFlag.IMPLICIT_SERIALIZABLE;
            }
            const uniquelyReferenced = exports("b8", emptyDecorator );

            const executeInEditMode = makeSmartEditorClassDecorator('executeInEditMode', true) ;
            const menu = makeEditorClassDecoratorFn('menu') ;
            const playOnFocus = makeSmartEditorClassDecorator('playOnFocus', true) ;
            const inspector = makeEditorClassDecoratorFn('inspector') ;
            const icon = makeEditorClassDecoratorFn('icon') ;
            const help = makeEditorClassDecoratorFn('help') ;
            const editable = exports("j", (target, propertyKey, descriptorOrInitializer) => {
              const propertyStash = getOrCreatePropertyStash(target, propertyKey, descriptorOrInitializer);
              setImplicitVisible(propertyStash);
            });
            const visible = exports("k", setPropertyStashVar1WithImplicitVisible('visible'));
            const readOnly = exports("y", setPropertyStashWithImplicitVisible('readonly', true));
            const displayName = exports("x", setPropertyStashVar1WithImplicitVisible('displayName'));
            const tooltip = exports("i", setPropertyStashWithImplicitI18n('tooltip'));
            const range = exports("l", setPropertyStashVar1WithImplicitVisible('range'));
            const rangeMin = exports("w", setPropertyStashVar1WithImplicitVisible('min'));
            const rangeStep = exports("u", setPropertyStashVar1WithImplicitVisible('step'));
            const slide = exports("q", setPropertyStashWithImplicitVisible('slide', true));
            const displayOrder = exports("h", setPropertyStashVar1WithImplicitVisible('displayOrder'));
            const disallowAnimation = exports("a_", (target, propertyKey, descriptorOrInitializer) => {
              const propertyStash = getOrCreatePropertyStash(target, propertyKey, descriptorOrInitializer);
              propertyStash.animatable = false;
            });
            function setPropertyStashWithImplicitVisible(key, value) {
              return (target, propertyKey, descriptorOrInitializer) => {
                const propertyStash = getOrCreatePropertyStash(target, propertyKey, descriptorOrInitializer);
                propertyStash[key] = value;
                setImplicitVisible(propertyStash);
              };
            }
            function setPropertyStashVar1WithImplicitVisible(key) {
              return value => (target, propertyKey, descriptorOrInitializer) => {
                const propertyStash = getOrCreatePropertyStash(target, propertyKey, descriptorOrInitializer);
                propertyStash[key] = value;
                setImplicitVisible(propertyStash);
              };
            }
            function setImplicitVisible(propertyStash) {
              propertyStash.__internalFlags |= PropertyStashInternalFlag.IMPLICIT_VISIBLE;
            }
            function setPropertyStashWithImplicitI18n(key) {
              return value => (target, propertyKey, descriptorOrInitializer) => {
                const propertyStash = getOrCreatePropertyStash(target, propertyKey, descriptorOrInitializer);
                const prefix = 'i18n:';
                if (value.startsWith(prefix)) {
                  const extensionPrefix = 'ENGINE.';
                  propertyStash[key] = `${prefix}${extensionPrefix}${value.substring(prefix.length)}`;
                } else {
                  propertyStash[key] = value;
                }
                setImplicitVisible(propertyStash);
              };
            }

            const integer = type(CCInteger);
            const float = exports("bb", type(CCFloat));
            const boolean = type(CCBoolean);
            const string = exports("b6", type(CCString));
            function type(type) {
              return property({
                type
              });
            }

            const override = exports("o", (target, propertyKey, descriptorOrInitializer) => {
              const propertyStash = getOrCreatePropertyStash(target, propertyKey, descriptorOrInitializer);
              propertyStash.override = true;
            });

            class Empty {}
            const EditorExtendable = exports("aL", editorExtendableInternal());
            assertIsTrue(editorExtrasTag === '__editorExtras__', 'editorExtrasTag needs to be updated.');
            function editorExtendableInternal(Base, className) {
              {
                return Empty;
              }
            }

            var _decorator = /*#__PURE__*/Object.freeze({
                __proto__: null,
                boolean: boolean,
                ccclass: ccclass,
                disallowAnimation: disallowAnimation,
                disallowMultiple: disallowMultiple,
                displayName: displayName,
                displayOrder: displayOrder,
                editable: editable,
                executeInEditMode: executeInEditMode,
                executionOrder: executionOrder,
                float: float,
                formerlySerializedAs: formerlySerializedAs,
                help: help,
                icon: icon,
                inspector: inspector,
                integer: integer,
                menu: menu,
                override: override,
                playOnFocus: playOnFocus,
                property: property,
                range: range,
                rangeStep: rangeStep,
                requireComponent: requireComponent,
                serializable: serializable,
                slide: slide,
                string: string,
                tooltip: tooltip,
                type: type,
                uniquelyReferenced: uniquelyReferenced,
                visible: visible
            });
            exports("_", _decorator);

            var _dec$2, _class$2, _class2$1, _initializer$1, _initializer2$1, _initializer3$1, _initializer4$1, _class3;
            let StorageUnit;
            (function (StorageUnit) {
              StorageUnit[StorageUnit["Uint8"] = 0] = "Uint8";
              StorageUnit[StorageUnit["Uint16"] = 1] = "Uint16";
              StorageUnit[StorageUnit["Uint32"] = 2] = "Uint32";
              StorageUnit[StorageUnit["Int8"] = 3] = "Int8";
              StorageUnit[StorageUnit["Int16"] = 4] = "Int16";
              StorageUnit[StorageUnit["Int32"] = 5] = "Int32";
              StorageUnit[StorageUnit["Float32"] = 6] = "Float32";
              StorageUnit[StorageUnit["Float64"] = 7] = "Float64";
            })(StorageUnit || (StorageUnit = {}));
            let ElementType;
            (function (ElementType) {
              ElementType[ElementType["Scalar"] = 0] = "Scalar";
              ElementType[ElementType["Vec2"] = 1] = "Vec2";
              ElementType[ElementType["Vec3"] = 2] = "Vec3";
              ElementType[ElementType["Vec4"] = 3] = "Vec4";
              ElementType[ElementType["Quat"] = 4] = "Quat";
              ElementType[ElementType["Mat4"] = 5] = "Mat4";
            })(ElementType || (ElementType = {}));
            const elementTypeBits = 3;
            function combineStorageUnitElementType(unit, elementType) {
              return (elementType << elementTypeBits) + unit;
            }
            function extractStorageUnitElementType(combined) {
              return {
                storageUnit: 7 & combined,
                elementType: combined >> elementTypeBits
              };
            }
            let CompactValueTypeArray = exports("aH", (_dec$2 = ccclass('cc.CompactValueTypeArray'), _dec$2(_class$2 = (_class2$1 = (_class3 = class CompactValueTypeArray {
              constructor() {
                this._byteOffset = _initializer$1 && _initializer$1();
                this._unitCount = _initializer2$1 && _initializer2$1();
                this._unitElement = _initializer3$1 && _initializer3$1();
                this._length = _initializer4$1 && _initializer4$1();
              }
              static lengthFor(values, elementType, unit) {
                const elementTraits = getElementTraits(elementType);
                return elementTraits.requiredUnits * values.length * getStorageConstructor(unit).BYTES_PER_ELEMENT;
              }
              static compress(values, elementType, unit, arrayBuffer, byteOffset, presumedByteOffset) {
                const elementTraits = getElementTraits(elementType);
                const storageConstructor = getStorageConstructor(unit);
                const unitCount = elementTraits.requiredUnits * values.length;
                const storage = new storageConstructor(arrayBuffer, byteOffset, unitCount);
                for (let i = 0; i < values.length; ++i) {
                  elementTraits.compress(storage, i, values[i]);
                }
                const result = new CompactValueTypeArray();
                result._unitElement = combineStorageUnitElementType(unit, elementType);
                result._byteOffset = presumedByteOffset;
                result._unitCount = unitCount;
                result._length = values.length;
                return result;
              }
              decompress(arrayBuffer) {
                const {
                  storageUnit,
                  elementType
                } = extractStorageUnitElementType(this._unitElement);
                const elementTraits = getElementTraits(elementType);
                const storageConstructor = getStorageConstructor(storageUnit);
                const storage = new storageConstructor(arrayBuffer, this._byteOffset, this._unitCount);
                const result = new Array(this._length);
                for (let i = 0; i < this._length; ++i) {
                  result[i] = elementTraits.decompress(storage, i);
                }
                return result;
              }
            }, _class3.StorageUnit = StorageUnit, _class3.ElementType = ElementType, _class3), (_initializer$1 = applyDecoratedInitializer(_class2$1.prototype, "_byteOffset", [serializable], function () {
              return 0;
            }), _initializer2$1 = applyDecoratedInitializer(_class2$1.prototype, "_unitCount", [serializable], function () {
              return 0;
            }), _initializer3$1 = applyDecoratedInitializer(_class2$1.prototype, "_unitElement", [serializable], function () {
              return combineStorageUnitElementType(StorageUnit.Uint8, ElementType.Scalar);
            }), _initializer4$1 = applyDecoratedInitializer(_class2$1.prototype, "_length", [serializable], function () {
              return 0;
            })), _class2$1)) || _class$2));
            function getElementTraits(elementType) {
              return BuiltinElementTypeTraits[elementType];
            }
            function getStorageConstructor(unit) {
              switch (unit) {
                case StorageUnit.Uint8:
                  return Uint8Array;
                case StorageUnit.Uint16:
                  return Uint16Array;
                case StorageUnit.Uint32:
                  return Uint32Array;
                case StorageUnit.Int8:
                  return Int8Array;
                case StorageUnit.Int16:
                  return Int16Array;
                case StorageUnit.Int32:
                  return Int32Array;
                case StorageUnit.Float32:
                  return Float32Array;
                case StorageUnit.Float64:
                  return Float64Array;
              }
            }
            const BuiltinElementTypeTraits = {
              [ElementType.Scalar]: {
                requiredUnits: 1,
                compress(storage, index, value) {
                  storage[index] = value;
                },
                decompress(storage, index) {
                  return storage[index];
                }
              },
              [ElementType.Vec2]: {
                requiredUnits: 2,
                compress(storage, index, value) {
                  storage[index * 2] = value.x;
                  storage[index * 2 + 1] = value.y;
                },
                decompress(storage, index) {
                  return new Vec3(storage[index * 2], storage[index * 2 + 1]);
                }
              },
              [ElementType.Vec3]: {
                requiredUnits: 3,
                compress(storage, index, value) {
                  storage[index * 3] = value.x;
                  storage[index * 3 + 1] = value.y;
                  storage[index * 3 + 2] = value.z;
                },
                decompress(storage, index) {
                  return new Vec3(storage[index * 3], storage[index * 3 + 1], storage[index * 3 + 2]);
                }
              },
              [ElementType.Vec4]: {
                requiredUnits: 4,
                compress(storage, index, value) {
                  storage[index * 4] = value.x;
                  storage[index * 4 + 1] = value.y;
                  storage[index * 4 + 2] = value.z;
                  storage[index * 4 + 3] = value.w;
                },
                decompress(storage, index) {
                  return new Vec4(storage[index * 4], storage[index * 4 + 1], storage[index * 4 + 2], storage[index * 4 + 3]);
                }
              },
              [ElementType.Quat]: {
                requiredUnits: 4,
                compress(storage, index, value) {
                  storage[index * 4] = value.x;
                  storage[index * 4 + 1] = value.y;
                  storage[index * 4 + 2] = value.z;
                  storage[index * 4 + 3] = value.w;
                },
                decompress(storage, index) {
                  return new Quat(storage[index * 4], storage[index * 4 + 1], storage[index * 4 + 2], storage[index * 4 + 3]);
                }
              },
              [ElementType.Mat4]: {
                requiredUnits: 16,
                compress(storage, index, value) {
                  Mat4.toArray(storage, value, index * 16);
                },
                decompress(storage, index) {
                  return Mat4.fromArray(new Mat4(), storage, index * 16);
                }
              }
            };

            const serializeTag = exports("aJ", Symbol('[[Serialize]]'));
            const deserializeTag = exports("aI", Symbol('[[Deserialize]]'));

            legacyCC._decorator = _decorator;

            function constant() {
              return 0;
            }
            function linear(k) {
              return k;
            }
            function quadIn(k) {
              return k * k;
            }
            function quadOut(k) {
              return k * (2 - k);
            }
            function quadInOut(k) {
              k *= 2;
              if (k < 1) {
                return 0.5 * k * k;
              }
              return -0.5 * (--k * (k - 2) - 1);
            }
            function cubicIn(k) {
              return k * k * k;
            }
            function cubicOut(k) {
              return --k * k * k + 1;
            }
            function cubicInOut(k) {
              k *= 2;
              if (k < 1) {
                return 0.5 * k * k * k;
              }
              return 0.5 * ((k -= 2) * k * k + 2);
            }
            function quartIn(k) {
              return k * k * k * k;
            }
            function quartOut(k) {
              return 1 - --k * k * k * k;
            }
            function quartInOut(k) {
              k *= 2;
              if (k < 1) {
                return 0.5 * k * k * k * k;
              }
              return -0.5 * ((k -= 2) * k * k * k - 2);
            }
            function quintIn(k) {
              return k * k * k * k * k;
            }
            function quintOut(k) {
              return --k * k * k * k * k + 1;
            }
            function quintInOut(k) {
              k *= 2;
              if (k < 1) {
                return 0.5 * k * k * k * k * k;
              }
              return 0.5 * ((k -= 2) * k * k * k * k + 2);
            }
            function sineIn(k) {
              if (k === 1) {
                return 1;
              }
              return 1 - Math.cos(k * Math.PI / 2);
            }
            function sineOut(k) {
              return Math.sin(k * Math.PI / 2);
            }
            function sineInOut(k) {
              return 0.5 * (1 - Math.cos(Math.PI * k));
            }
            function expoIn(k) {
              return k === 0 ? 0 : 1024 ** (k - 1);
            }
            function expoOut(k) {
              return k === 1 ? 1 : 1 - 2 ** (-10 * k);
            }
            function expoInOut(k) {
              if (k === 0) {
                return 0;
              }
              if (k === 1) {
                return 1;
              }
              k *= 2;
              if (k < 1) {
                return 0.5 * 1024 ** (k - 1);
              }
              return 0.5 * (-(2 ** (-10 * (k - 1))) + 2);
            }
            function circIn(k) {
              return 1 - Math.sqrt(1 - k * k);
            }
            function circOut(k) {
              return Math.sqrt(1 - --k * k);
            }
            function circInOut(k) {
              k *= 2;
              if (k < 1) {
                return -0.5 * (Math.sqrt(1 - k * k) - 1);
              }
              return 0.5 * (Math.sqrt(1 - (k -= 2) * k) + 1);
            }
            function elasticIn(k) {
              let s;
              let a = 0.1;
              const p = 0.4;
              if (k === 0) {
                return 0;
              }
              if (k === 1) {
                return 1;
              }
              if (!a || a < 1) {
                a = 1;
                s = p / 4;
              } else {
                s = p * Math.asin(1 / a) / (2 * Math.PI);
              }
              return -(a * 2 ** (10 * (k -= 1)) * Math.sin((k - s) * (2 * Math.PI) / p));
            }
            function elasticOut(k) {
              let s;
              let a = 0.1;
              const p = 0.4;
              if (k === 0) {
                return 0;
              }
              if (k === 1) {
                return 1;
              }
              if (!a || a < 1) {
                a = 1;
                s = p / 4;
              } else {
                s = p * Math.asin(1 / a) / (2 * Math.PI);
              }
              return a * 2 ** (-10 * k) * Math.sin((k - s) * (2 * Math.PI) / p) + 1;
            }
            function elasticInOut(k) {
              let s;
              let a = 0.1;
              const p = 0.4;
              if (k === 0) {
                return 0;
              }
              if (k === 1) {
                return 1;
              }
              if (!a || a < 1) {
                a = 1;
                s = p / 4;
              } else {
                s = p * Math.asin(1 / a) / (2 * Math.PI);
              }
              k *= 2;
              if (k < 1) {
                return -0.5 * (a * 2 ** (10 * (k -= 1)) * Math.sin((k - s) * (2 * Math.PI) / p));
              }
              return a * 2 ** (-10 * (k -= 1)) * Math.sin((k - s) * (2 * Math.PI) / p) * 0.5 + 1;
            }
            function backIn(k) {
              if (k === 1) {
                return 1;
              }
              const s = 1.70158;
              return k * k * ((s + 1) * k - s);
            }
            function backOut(k) {
              if (k === 0) {
                return 0;
              }
              const s = 1.70158;
              return --k * k * ((s + 1) * k + s) + 1;
            }
            function backInOut(k) {
              const s = 1.70158 * 1.525;
              k *= 2;
              if (k < 1) {
                return 0.5 * (k * k * ((s + 1) * k - s));
              }
              return 0.5 * ((k -= 2) * k * ((s + 1) * k + s) + 2);
            }
            function bounceIn(k) {
              return 1 - bounceOut(1 - k);
            }
            function bounceOut(k) {
              if (k < 1 / 2.75) {
                return 7.5625 * k * k;
              } else if (k < 2 / 2.75) {
                return 7.5625 * (k -= 1.5 / 2.75) * k + 0.75;
              } else if (k < 2.5 / 2.75) {
                return 7.5625 * (k -= 2.25 / 2.75) * k + 0.9375;
              } else {
                return 7.5625 * (k -= 2.625 / 2.75) * k + 0.984375;
              }
            }
            function bounceInOut(k) {
              if (k < 0.5) {
                return bounceIn(k * 2) * 0.5;
              }
              return bounceOut(k * 2 - 1) * 0.5 + 0.5;
            }
            function smooth(k) {
              if (k <= 0) {
                return 0;
              }
              if (k >= 1) {
                return 1;
              }
              return k * k * (3 - 2 * k);
            }
            function fade(k) {
              if (k <= 0) {
                return 0;
              }
              if (k >= 1) {
                return 1;
              }
              return k * k * k * (k * (k * 6 - 15) + 10);
            }
            const quadOutIn = _makeOutIn(quadIn, quadOut);
            const cubicOutIn = _makeOutIn(cubicIn, cubicOut);
            const quartOutIn = _makeOutIn(quartIn, quartOut);
            const quintOutIn = _makeOutIn(quintIn, quintOut);
            const sineOutIn = _makeOutIn(sineIn, sineOut);
            const expoOutIn = _makeOutIn(expoIn, expoOut);
            const circOutIn = _makeOutIn(circIn, circOut);
            const elasticOutIn = _makeOutIn(elasticIn, elasticOut);
            const backOutIn = _makeOutIn(backIn, backOut);
            const bounceOutIn = _makeOutIn(bounceIn, bounceOut);
            function _makeOutIn(fnIn, fnOut) {
              return k => {
                if (k < 0.5) {
                  return fnOut(k * 2) / 2;
                }
                return fnIn(2 * k - 1) / 2 + 0.5;
              };
            }

            var easing = /*#__PURE__*/Object.freeze({
                __proto__: null,
                backIn: backIn,
                backInOut: backInOut,
                backOut: backOut,
                backOutIn: backOutIn,
                bounceIn: bounceIn,
                bounceInOut: bounceInOut,
                bounceOut: bounceOut,
                bounceOutIn: bounceOutIn,
                circIn: circIn,
                circInOut: circInOut,
                circOut: circOut,
                circOutIn: circOutIn,
                constant: constant,
                cubicIn: cubicIn,
                cubicInOut: cubicInOut,
                cubicOut: cubicOut,
                cubicOutIn: cubicOutIn,
                elasticIn: elasticIn,
                elasticInOut: elasticInOut,
                elasticOut: elasticOut,
                elasticOutIn: elasticOutIn,
                expoIn: expoIn,
                expoInOut: expoInOut,
                expoOut: expoOut,
                expoOutIn: expoOutIn,
                fade: fade,
                linear: linear,
                quadIn: quadIn,
                quadInOut: quadInOut,
                quadOut: quadOut,
                quadOutIn: quadOutIn,
                quartIn: quartIn,
                quartInOut: quartInOut,
                quartOut: quartOut,
                quartOutIn: quartOutIn,
                quintIn: quintIn,
                quintInOut: quintInOut,
                quintOut: quintOut,
                quintOutIn: quintOutIn,
                sineIn: sineIn,
                sineInOut: sineInOut,
                sineOut: sineOut,
                sineOutIn: sineOutIn,
                smooth: smooth
            });
            exports("aX", easing);

            let EasingMethod; exports("a$", EasingMethod);
            (function (EasingMethod) {
              EasingMethod[EasingMethod["LINEAR"] = 0] = "LINEAR";
              EasingMethod[EasingMethod["CONSTANT"] = 1] = "CONSTANT";
              EasingMethod[EasingMethod["QUAD_IN"] = 2] = "QUAD_IN";
              EasingMethod[EasingMethod["QUAD_OUT"] = 3] = "QUAD_OUT";
              EasingMethod[EasingMethod["QUAD_IN_OUT"] = 4] = "QUAD_IN_OUT";
              EasingMethod[EasingMethod["QUAD_OUT_IN"] = 5] = "QUAD_OUT_IN";
              EasingMethod[EasingMethod["CUBIC_IN"] = 6] = "CUBIC_IN";
              EasingMethod[EasingMethod["CUBIC_OUT"] = 7] = "CUBIC_OUT";
              EasingMethod[EasingMethod["CUBIC_IN_OUT"] = 8] = "CUBIC_IN_OUT";
              EasingMethod[EasingMethod["CUBIC_OUT_IN"] = 9] = "CUBIC_OUT_IN";
              EasingMethod[EasingMethod["QUART_IN"] = 10] = "QUART_IN";
              EasingMethod[EasingMethod["QUART_OUT"] = 11] = "QUART_OUT";
              EasingMethod[EasingMethod["QUART_IN_OUT"] = 12] = "QUART_IN_OUT";
              EasingMethod[EasingMethod["QUART_OUT_IN"] = 13] = "QUART_OUT_IN";
              EasingMethod[EasingMethod["QUINT_IN"] = 14] = "QUINT_IN";
              EasingMethod[EasingMethod["QUINT_OUT"] = 15] = "QUINT_OUT";
              EasingMethod[EasingMethod["QUINT_IN_OUT"] = 16] = "QUINT_IN_OUT";
              EasingMethod[EasingMethod["QUINT_OUT_IN"] = 17] = "QUINT_OUT_IN";
              EasingMethod[EasingMethod["SINE_IN"] = 18] = "SINE_IN";
              EasingMethod[EasingMethod["SINE_OUT"] = 19] = "SINE_OUT";
              EasingMethod[EasingMethod["SINE_IN_OUT"] = 20] = "SINE_IN_OUT";
              EasingMethod[EasingMethod["SINE_OUT_IN"] = 21] = "SINE_OUT_IN";
              EasingMethod[EasingMethod["EXPO_IN"] = 22] = "EXPO_IN";
              EasingMethod[EasingMethod["EXPO_OUT"] = 23] = "EXPO_OUT";
              EasingMethod[EasingMethod["EXPO_IN_OUT"] = 24] = "EXPO_IN_OUT";
              EasingMethod[EasingMethod["EXPO_OUT_IN"] = 25] = "EXPO_OUT_IN";
              EasingMethod[EasingMethod["CIRC_IN"] = 26] = "CIRC_IN";
              EasingMethod[EasingMethod["CIRC_OUT"] = 27] = "CIRC_OUT";
              EasingMethod[EasingMethod["CIRC_IN_OUT"] = 28] = "CIRC_IN_OUT";
              EasingMethod[EasingMethod["CIRC_OUT_IN"] = 29] = "CIRC_OUT_IN";
              EasingMethod[EasingMethod["ELASTIC_IN"] = 30] = "ELASTIC_IN";
              EasingMethod[EasingMethod["ELASTIC_OUT"] = 31] = "ELASTIC_OUT";
              EasingMethod[EasingMethod["ELASTIC_IN_OUT"] = 32] = "ELASTIC_IN_OUT";
              EasingMethod[EasingMethod["ELASTIC_OUT_IN"] = 33] = "ELASTIC_OUT_IN";
              EasingMethod[EasingMethod["BACK_IN"] = 34] = "BACK_IN";
              EasingMethod[EasingMethod["BACK_OUT"] = 35] = "BACK_OUT";
              EasingMethod[EasingMethod["BACK_IN_OUT"] = 36] = "BACK_IN_OUT";
              EasingMethod[EasingMethod["BACK_OUT_IN"] = 37] = "BACK_OUT_IN";
              EasingMethod[EasingMethod["BOUNCE_IN"] = 38] = "BOUNCE_IN";
              EasingMethod[EasingMethod["BOUNCE_OUT"] = 39] = "BOUNCE_OUT";
              EasingMethod[EasingMethod["BOUNCE_IN_OUT"] = 40] = "BOUNCE_IN_OUT";
              EasingMethod[EasingMethod["BOUNCE_OUT_IN"] = 41] = "BOUNCE_OUT_IN";
              EasingMethod[EasingMethod["SMOOTH"] = 42] = "SMOOTH";
              EasingMethod[EasingMethod["FADE"] = 43] = "FADE";
            })(EasingMethod || (exports("a$", EasingMethod = {})));
            const easingMethodFnMap = {
              [EasingMethod.CONSTANT]: constant,
              [EasingMethod.LINEAR]: linear,
              [EasingMethod.QUAD_IN]: quadIn,
              [EasingMethod.QUAD_OUT]: quadOut,
              [EasingMethod.QUAD_IN_OUT]: quadInOut,
              [EasingMethod.QUAD_OUT_IN]: quadOutIn,
              [EasingMethod.CUBIC_IN]: cubicIn,
              [EasingMethod.CUBIC_OUT]: cubicOut,
              [EasingMethod.CUBIC_IN_OUT]: cubicInOut,
              [EasingMethod.CUBIC_OUT_IN]: cubicOutIn,
              [EasingMethod.QUART_IN]: quartIn,
              [EasingMethod.QUART_OUT]: quartOut,
              [EasingMethod.QUART_IN_OUT]: quartInOut,
              [EasingMethod.QUART_OUT_IN]: quartOutIn,
              [EasingMethod.QUINT_IN]: quintIn,
              [EasingMethod.QUINT_OUT]: quintOut,
              [EasingMethod.QUINT_IN_OUT]: quintInOut,
              [EasingMethod.QUINT_OUT_IN]: quintOutIn,
              [EasingMethod.SINE_IN]: sineIn,
              [EasingMethod.SINE_OUT]: sineOut,
              [EasingMethod.SINE_IN_OUT]: sineInOut,
              [EasingMethod.SINE_OUT_IN]: sineOutIn,
              [EasingMethod.EXPO_IN]: expoIn,
              [EasingMethod.EXPO_OUT]: expoOut,
              [EasingMethod.EXPO_IN_OUT]: expoInOut,
              [EasingMethod.EXPO_OUT_IN]: expoOutIn,
              [EasingMethod.CIRC_IN]: circIn,
              [EasingMethod.CIRC_OUT]: circOut,
              [EasingMethod.CIRC_IN_OUT]: circInOut,
              [EasingMethod.CIRC_OUT_IN]: circOutIn,
              [EasingMethod.ELASTIC_IN]: elasticIn,
              [EasingMethod.ELASTIC_OUT]: elasticOut,
              [EasingMethod.ELASTIC_IN_OUT]: elasticInOut,
              [EasingMethod.ELASTIC_OUT_IN]: elasticOutIn,
              [EasingMethod.BACK_IN]: backIn,
              [EasingMethod.BACK_OUT]: backOut,
              [EasingMethod.BACK_IN_OUT]: backInOut,
              [EasingMethod.BACK_OUT_IN]: backOutIn,
              [EasingMethod.BOUNCE_IN]: bounceIn,
              [EasingMethod.BOUNCE_OUT]: bounceOut,
              [EasingMethod.BOUNCE_IN_OUT]: bounceInOut,
              [EasingMethod.BOUNCE_OUT_IN]: bounceOutIn,
              [EasingMethod.SMOOTH]: smooth,
              [EasingMethod.FADE]: fade
            };
            function getEasingFn(easingMethod) {
              assertIsTrue(easingMethod in easingMethodFnMap);
              return easingMethodFnMap[easingMethod];
            }

            const REAL_KEYFRAME_VALUE_FLAGS_INTERPOLATION_MODE_START = 0;
            const REAL_KEYFRAME_VALUE_FLAGS_INTERPOLATION_MODE_MASK = 0xFF << REAL_KEYFRAME_VALUE_FLAGS_INTERPOLATION_MODE_START;
            const REAL_KEYFRAME_VALUE_FLAGS_TANGENT_WEIGHT_MODE_START = 8;
            const REAL_KEYFRAME_VALUE_FLAGS_TANGENT_WEIGHT_MODE_MASK = 0xFF << REAL_KEYFRAME_VALUE_FLAGS_TANGENT_WEIGHT_MODE_START;
            const REAL_KEYFRAME_VALUE_FLAGS_EASING_METHOD_START = 16;
            const REAL_KEYFRAME_VALUE_FLAGS_EASING_METHOD_MASK = 0xFF << REAL_KEYFRAME_VALUE_FLAGS_EASING_METHOD_START;
            assertIsTrue(REAL_KEYFRAME_VALUE_FLAGS_TANGENT_WEIGHT_MODE_START === REAL_KEYFRAME_VALUE_FLAGS_INTERPOLATION_MODE_START + popCount(REAL_KEYFRAME_VALUE_FLAGS_INTERPOLATION_MODE_MASK));
            assertIsTrue(REAL_KEYFRAME_VALUE_FLAGS_EASING_METHOD_START === REAL_KEYFRAME_VALUE_FLAGS_TANGENT_WEIGHT_MODE_START + popCount(REAL_KEYFRAME_VALUE_FLAGS_TANGENT_WEIGHT_MODE_MASK));
            const REAL_KEYFRAME_VALUE_DEFAULT_FLAGS = RealInterpolationMode.LINEAR << REAL_KEYFRAME_VALUE_FLAGS_INTERPOLATION_MODE_START | TangentWeightMode.NONE << REAL_KEYFRAME_VALUE_FLAGS_TANGENT_WEIGHT_MODE_START | EasingMethod.LINEAR << REAL_KEYFRAME_VALUE_FLAGS_EASING_METHOD_START;
            class RealKeyframeValue extends EditorExtendable {
              constructor() {
                super();
                this.value = 0.0;
                this.rightTangent = 0.0;
                this.rightTangentWeight = 0.0;
                this.leftTangent = 0.0;
                this.leftTangentWeight = 0.0;
                this._flags = REAL_KEYFRAME_VALUE_DEFAULT_FLAGS;
              }
              get interpolationMode() {
                return (this._flags & REAL_KEYFRAME_VALUE_FLAGS_INTERPOLATION_MODE_MASK) >> REAL_KEYFRAME_VALUE_FLAGS_INTERPOLATION_MODE_START;
              }
              set interpolationMode(value) {
                this._flags &= -256;
                this._flags |= value << REAL_KEYFRAME_VALUE_FLAGS_INTERPOLATION_MODE_START;
              }
              get tangentWeightMode() {
                return (this._flags & REAL_KEYFRAME_VALUE_FLAGS_TANGENT_WEIGHT_MODE_MASK) >> REAL_KEYFRAME_VALUE_FLAGS_TANGENT_WEIGHT_MODE_START;
              }
              set tangentWeightMode(value) {
                this._flags &= -65281;
                this._flags |= value << REAL_KEYFRAME_VALUE_FLAGS_TANGENT_WEIGHT_MODE_START;
              }
              get easingMethod() {
                return (this._flags & REAL_KEYFRAME_VALUE_FLAGS_EASING_METHOD_MASK) >> REAL_KEYFRAME_VALUE_FLAGS_EASING_METHOD_START;
              }
              set easingMethod(value) {
                this._flags &= -16711681;
                this._flags |= value << REAL_KEYFRAME_VALUE_FLAGS_EASING_METHOD_START;
              }
            }
            CCClass.fastDefine('cc.RealKeyframeValue', RealKeyframeValue, {
              interpolationMode: RealInterpolationMode.LINEAR,
              tangentWeightMode: TangentWeightMode.NONE,
              value: 0.0,
              rightTangent: 0.0,
              rightTangentWeight: 0.0,
              leftTangent: 0.0,
              leftTangentWeight: 0.0,
              easingMethod: EasingMethod.LINEAR,
              [editorExtrasTag]: undefined
            });
            CCClass.Attr.setClassAttr(RealKeyframeValue, editorExtrasTag, 'editorOnly', true);
            getOrCreateSerializationMetadata(RealKeyframeValue).uniquelyReferenced = true;
            function createRealKeyframeValue(params) {
              const realKeyframeValue = new RealKeyframeValue();
              if (typeof params === 'number') {
                realKeyframeValue.value = params;
              } else {
                const {
                  interpolationMode,
                  tangentWeightMode,
                  value,
                  rightTangent,
                  rightTangentWeight,
                  leftTangent,
                  leftTangentWeight,
                  easingMethod,
                  [editorExtrasTag]: editorExtras
                } = params;
                realKeyframeValue.value = value !== null && value !== undefined ? value : realKeyframeValue.value;
                realKeyframeValue.rightTangent = rightTangent !== null && rightTangent !== undefined ? rightTangent : realKeyframeValue.rightTangent;
                realKeyframeValue.rightTangentWeight = rightTangentWeight !== null && rightTangentWeight !== undefined ? rightTangentWeight : realKeyframeValue.rightTangentWeight;
                realKeyframeValue.leftTangent = leftTangent !== null && leftTangent !== undefined ? leftTangent : realKeyframeValue.leftTangent;
                realKeyframeValue.leftTangentWeight = leftTangentWeight !== null && leftTangentWeight !== undefined ? leftTangentWeight : realKeyframeValue.leftTangentWeight;
                realKeyframeValue.interpolationMode = interpolationMode !== null && interpolationMode !== undefined ? interpolationMode : realKeyframeValue.interpolationMode;
                realKeyframeValue.tangentWeightMode = tangentWeightMode !== null && tangentWeightMode !== undefined ? tangentWeightMode : realKeyframeValue.tangentWeightMode;
                realKeyframeValue.easingMethod = easingMethod !== null && easingMethod !== undefined ? easingMethod : realKeyframeValue.easingMethod;
                if (editorExtras) {
                  realKeyframeValue[editorExtrasTag] = editorExtras;
                }
              }
              return realKeyframeValue;
            }
            class RealCurve extends KeyframeCurve {
              constructor() {
                super();
                this.preExtrapolation = ExtrapolationMode.CLAMP;
                this.postExtrapolation = ExtrapolationMode.CLAMP;
              }
              evaluate(time) {
                const {
                  _times: times,
                  _values: values
                } = this;
                const nFrames = times.length;
                if (nFrames === 0) {
                  return 0.0;
                }
                const firstTime = times[0];
                const lastTime = times[nFrames - 1];
                if (time < firstTime) {
                  const {
                    preExtrapolation
                  } = this;
                  const preValue = values[0];
                  if (preExtrapolation === ExtrapolationMode.CLAMP || nFrames < 2) {
                    return preValue.value;
                  }
                  switch (preExtrapolation) {
                    case ExtrapolationMode.LINEAR:
                      return linearTrend(firstTime, values[0].value, times[1], values[1].value, time);
                    case ExtrapolationMode.LOOP:
                      time = wrapRepeat(time, firstTime, lastTime);
                      break;
                    case ExtrapolationMode.PING_PONG:
                      time = wrapPingPong(time, firstTime, lastTime);
                      break;
                    default:
                      return preValue.value;
                  }
                } else if (time > lastTime) {
                  const {
                    postExtrapolation
                  } = this;
                  const preFrame = values[nFrames - 1];
                  if (postExtrapolation === ExtrapolationMode.CLAMP || nFrames < 2) {
                    return preFrame.value;
                  }
                  switch (postExtrapolation) {
                    case ExtrapolationMode.LINEAR:
                      return linearTrend(lastTime, preFrame.value, times[nFrames - 2], values[nFrames - 2].value, time);
                    case ExtrapolationMode.LOOP:
                      time = wrapRepeat(time, firstTime, lastTime);
                      break;
                    case ExtrapolationMode.PING_PONG:
                      time = wrapPingPong(time, firstTime, lastTime);
                      break;
                    default:
                      return preFrame.value;
                  }
                }
                const index = binarySearchEpsilon(times, time);
                if (index >= 0) {
                  return values[index].value;
                }
                const iNext = ~index;
                {
                  assertIsTrue(iNext !== 0 && iNext !== nFrames && nFrames > 1);
                }
                const iPre = iNext - 1;
                const preTime = times[iPre];
                const preValue = values[iPre];
                const nextTime = times[iNext];
                const nextValue = values[iNext];
                {
                  assertIsTrue(nextTime > time && time > preTime);
                }
                const dt = nextTime - preTime;
                const ratio = (time - preTime) / dt;
                return evalBetweenTwoKeyFrames(preTime, preValue, nextTime, nextValue, ratio);
              }
              addKeyFrame(time, value) {
                return super.addKeyFrame(time, createRealKeyframeValue(value));
              }
              assignSorted(times, values) {
                if (values !== undefined) {
                  assertIsTrue(Array.isArray(times));
                  this.setKeyframes(times.slice(), values.map(value => createRealKeyframeValue(value)));
                } else {
                  const keyframes = Array.from(times);
                  this.setKeyframes(keyframes.map(([time]) => time), keyframes.map(([, value]) => createRealKeyframeValue(value)));
                }
              }
              isConstant(tolerance) {
                if (this._values.length <= 1) {
                  return true;
                }
                const firstVal = this._values[0].value;
                return this._values.every(frame => approx(frame.value, firstVal, tolerance));
              }
              [serializeTag](output, context) {
                if (!context.toCCON) {
                  output.writeThis();
                  return;
                }
                const {
                  _times: times,
                  _values: keyframeValues
                } = this;
                const nKeyframes = times.length;
                const dataSize = 0 + OVERFLOW_BYTES + OVERFLOW_BYTES + FRAME_COUNT_BYTES$1 + TIME_BYTES$1 * nKeyframes + REAL_KEY_FRAME_VALUE_MAX_SIZE * nKeyframes;
                const dataView = new DataView(new ArrayBuffer(dataSize));
                let currentOffset = 0;
                dataView.setUint8(currentOffset, this.preExtrapolation);
                currentOffset += OVERFLOW_BYTES;
                dataView.setUint8(currentOffset, this.postExtrapolation);
                currentOffset += OVERFLOW_BYTES;
                dataView.setUint32(currentOffset, nKeyframes, true);
                currentOffset += FRAME_COUNT_BYTES$1;
                times.forEach((time, index) => dataView.setFloat32(currentOffset + TIME_BYTES$1 * index, time, true));
                currentOffset += TIME_BYTES$1 * nKeyframes;
                for (const keyframeValue of keyframeValues) {
                  currentOffset = saveRealKeyFrameValue(dataView, keyframeValue, currentOffset);
                }
                const bytes = new Uint8Array(dataView.buffer, 0, currentOffset);
                output.writeProperty('bytes', bytes);
                const keyframeValueEditorExtras = keyframeValues.map(keyframeValue => keyframeValue[editorExtrasTag]);
                if (keyframeValueEditorExtras.some(extras => extras !== undefined)) {
                  output.writeProperty(`keyframeValueEditorExtras`, keyframeValueEditorExtras);
                }
              }
              [deserializeTag](input, context) {
                if (!context.fromCCON) {
                  input.readThis();
                  return;
                }
                const bytes = input.readProperty('bytes');
                const dataView = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
                let currentOffset = 0;
                this.preExtrapolation = dataView.getUint8(currentOffset);
                currentOffset += OVERFLOW_BYTES;
                this.postExtrapolation = dataView.getUint8(currentOffset);
                currentOffset += OVERFLOW_BYTES;
                const nKeyframes = dataView.getUint32(currentOffset, true);
                currentOffset += FRAME_COUNT_BYTES$1;
                const times = Array.from({
                  length: nKeyframes
                }, (_, index) => dataView.getFloat32(currentOffset + TIME_BYTES$1 * index, true));
                currentOffset += TIME_BYTES$1 * nKeyframes;
                const keyframeValues = new Array(nKeyframes);
                for (let iKeyFrame = 0; iKeyFrame < nKeyframes; ++iKeyFrame) {
                  const keyframeValue = createRealKeyframeValue({});
                  currentOffset = loadRealKeyFrameValue(dataView, keyframeValue, currentOffset);
                  keyframeValues[iKeyFrame] = keyframeValue;
                }
                assertIsTrue(currentOffset === bytes.byteLength);
                const keyframeValueEditorExtras = input.readProperty(`keyframeValueEditorExtras`);
                if (keyframeValueEditorExtras) {
                  assertIsTrue(keyframeValueEditorExtras.length === nKeyframes);
                  keyframeValueEditorExtras.forEach((extras, index) => keyframeValues[index][editorExtrasTag] = extras);
                }
                this._times = times;
                this._values = keyframeValues;
              }
            } exports("aM", RealCurve);
            CCClass.fastDefine('cc.RealCurve', RealCurve, {
              _times: [],
              _values: [],
              preExtrapolation: ExtrapolationMode.CLAMP,
              postExtrapolation: ExtrapolationMode.CLAMP
            });
            const FLAGS_EASING_METHOD_BITS_START = 8;
            const FLAG_EASING_METHOD_MASK = 0xFF << FLAGS_EASING_METHOD_BITS_START;
            var KeyframeValueFlagMask;
            (function (KeyframeValueFlagMask) {
              KeyframeValueFlagMask[KeyframeValueFlagMask["VALUE"] = 1] = "VALUE";
              KeyframeValueFlagMask[KeyframeValueFlagMask["INTERPOLATION_MODE"] = 2] = "INTERPOLATION_MODE";
              KeyframeValueFlagMask[KeyframeValueFlagMask["TANGENT_WEIGHT_MODE"] = 4] = "TANGENT_WEIGHT_MODE";
              KeyframeValueFlagMask[KeyframeValueFlagMask["LEFT_TANGENT"] = 8] = "LEFT_TANGENT";
              KeyframeValueFlagMask[KeyframeValueFlagMask["LEFT_TANGENT_WEIGHT"] = 16] = "LEFT_TANGENT_WEIGHT";
              KeyframeValueFlagMask[KeyframeValueFlagMask["RIGHT_TANGENT"] = 32] = "RIGHT_TANGENT";
              KeyframeValueFlagMask[KeyframeValueFlagMask["RIGHT_TANGENT_WEIGHT"] = 64] = "RIGHT_TANGENT_WEIGHT";
            })(KeyframeValueFlagMask || (KeyframeValueFlagMask = {}));
            const OVERFLOW_BYTES = 1;
            const FRAME_COUNT_BYTES$1 = 4;
            const TIME_BYTES$1 = 4;
            const KEY_FRAME_VALUE_FLAGS_BYTES = 4;
            const VALUE_BYTES$1 = 4;
            const INTERPOLATION_MODE_BYTES$1 = 1;
            const TANGENT_WEIGHT_MODE_BYTES = 1;
            const LEFT_TANGENT_BYTES = 4;
            const LEFT_TANGENT_WEIGHT_BYTES = 4;
            const RIGHT_TANGENT_BYTES = 4;
            const RIGHT_TANGENT_WEIGHT_BYTES = 4;
            const {
              interpolationMode: DEFAULT_INTERPOLATION_MODE,
              tangentWeightMode: DEFAULT_TANGENT_WEIGHT_MODE,
              leftTangent: DEFAULT_LEFT_TANGENT,
              leftTangentWeight: DEFAULT_LEFT_TANGENT_WEIGHT,
              rightTangent: DEFAULT_RIGHT_TANGENT,
              rightTangentWeight: DEFAULT_RIGHT_TANGENT_WEIGHT
            } = createRealKeyframeValue({});
            const REAL_KEY_FRAME_VALUE_MAX_SIZE = KEY_FRAME_VALUE_FLAGS_BYTES + VALUE_BYTES$1 + INTERPOLATION_MODE_BYTES$1 + TANGENT_WEIGHT_MODE_BYTES + LEFT_TANGENT_BYTES + LEFT_TANGENT_WEIGHT_BYTES + RIGHT_TANGENT_BYTES + RIGHT_TANGENT_WEIGHT_BYTES + 0;
            function saveRealKeyFrameValue(dataView, keyframeValue, offset) {
              let flags = 0;
              let currentOffset = offset;
              const pFlags = currentOffset;
              currentOffset += KEY_FRAME_VALUE_FLAGS_BYTES;
              const {
                value,
                interpolationMode,
                tangentWeightMode,
                rightTangent,
                rightTangentWeight,
                leftTangent,
                leftTangentWeight,
                easingMethod
              } = keyframeValue;
              dataView.setFloat32(currentOffset, value, true);
              currentOffset += VALUE_BYTES$1;
              if (interpolationMode !== DEFAULT_INTERPOLATION_MODE) {
                flags |= KeyframeValueFlagMask.INTERPOLATION_MODE;
                dataView.setUint8(currentOffset, interpolationMode);
                currentOffset += INTERPOLATION_MODE_BYTES$1;
              }
              if (tangentWeightMode !== DEFAULT_TANGENT_WEIGHT_MODE) {
                flags |= KeyframeValueFlagMask.TANGENT_WEIGHT_MODE;
                dataView.setUint8(currentOffset, tangentWeightMode);
                currentOffset += TANGENT_WEIGHT_MODE_BYTES;
              }
              if (leftTangent !== DEFAULT_LEFT_TANGENT) {
                flags |= KeyframeValueFlagMask.LEFT_TANGENT;
                dataView.setFloat32(currentOffset, leftTangent, true);
                currentOffset += LEFT_TANGENT_BYTES;
              }
              if (leftTangentWeight !== DEFAULT_LEFT_TANGENT_WEIGHT) {
                flags |= KeyframeValueFlagMask.LEFT_TANGENT_WEIGHT;
                dataView.setFloat32(currentOffset, leftTangentWeight, true);
                currentOffset += LEFT_TANGENT_WEIGHT_BYTES;
              }
              if (rightTangent !== DEFAULT_RIGHT_TANGENT) {
                flags |= KeyframeValueFlagMask.RIGHT_TANGENT;
                dataView.setFloat32(currentOffset, rightTangent, true);
                currentOffset += RIGHT_TANGENT_BYTES;
              }
              if (rightTangentWeight !== DEFAULT_RIGHT_TANGENT_WEIGHT) {
                flags |= KeyframeValueFlagMask.RIGHT_TANGENT_WEIGHT;
                dataView.setFloat32(currentOffset, rightTangentWeight, true);
                currentOffset += RIGHT_TANGENT_WEIGHT_BYTES;
              }
              flags |= easingMethod << FLAGS_EASING_METHOD_BITS_START;
              dataView.setUint32(pFlags, flags, true);
              return currentOffset;
            }
            function loadRealKeyFrameValue(dataView, keyframeValue, offset) {
              let currentOffset = offset;
              const flags = dataView.getUint32(currentOffset, true);
              currentOffset += KEY_FRAME_VALUE_FLAGS_BYTES;
              keyframeValue.value = dataView.getFloat32(currentOffset, true);
              currentOffset += VALUE_BYTES$1;
              if (flags & KeyframeValueFlagMask.INTERPOLATION_MODE) {
                keyframeValue.interpolationMode = dataView.getUint8(currentOffset);
                currentOffset += INTERPOLATION_MODE_BYTES$1;
              }
              if (flags & KeyframeValueFlagMask.TANGENT_WEIGHT_MODE) {
                keyframeValue.tangentWeightMode = dataView.getUint8(currentOffset);
                currentOffset += TANGENT_WEIGHT_MODE_BYTES;
              }
              if (flags & KeyframeValueFlagMask.LEFT_TANGENT) {
                keyframeValue.leftTangent = dataView.getFloat32(currentOffset, true);
                currentOffset += LEFT_TANGENT_BYTES;
              }
              if (flags & KeyframeValueFlagMask.LEFT_TANGENT_WEIGHT) {
                keyframeValue.leftTangentWeight = dataView.getFloat32(currentOffset, true);
                currentOffset += LEFT_TANGENT_WEIGHT_BYTES;
              }
              if (flags & KeyframeValueFlagMask.RIGHT_TANGENT) {
                keyframeValue.rightTangent = dataView.getFloat32(currentOffset, true);
                currentOffset += RIGHT_TANGENT_BYTES;
              }
              if (flags & KeyframeValueFlagMask.RIGHT_TANGENT_WEIGHT) {
                keyframeValue.rightTangentWeight = dataView.getFloat32(currentOffset, true);
                currentOffset += RIGHT_TANGENT_WEIGHT_BYTES;
              }
              const easingMethod = (flags & FLAG_EASING_METHOD_MASK) >> FLAGS_EASING_METHOD_BITS_START;
              keyframeValue.easingMethod = easingMethod;
              return currentOffset;
            }
            function wrapRepeat(time, prevTime, nextTime) {
              return prevTime + repeat(time - prevTime, nextTime - prevTime);
            }
            function wrapPingPong(time, prevTime, nextTime) {
              return prevTime + pingPong(time - prevTime, nextTime - prevTime);
            }
            function linearTrend(prevTime, prevValue, nextTime, nextValue, time) {
              const slope = (nextValue - prevValue) / (nextTime - prevTime);
              return prevValue + (time - prevTime) * slope;
            }
            function evalBetweenTwoKeyFrames(prevTime, prevValue, nextTime, nextValue, ratio) {
              const dt = nextTime - prevTime;
              switch (prevValue.interpolationMode) {
                default:
                case RealInterpolationMode.CONSTANT:
                  return prevValue.value;
                case RealInterpolationMode.LINEAR:
                  {
                    const transformedRatio = prevValue.easingMethod === EasingMethod.LINEAR ? ratio : getEasingFn(prevValue.easingMethod)(ratio);
                    return lerp(prevValue.value, nextValue.value, transformedRatio);
                  }
                case RealInterpolationMode.CUBIC:
                  {
                    const ONE_THIRD = 1.0 / 3.0;
                    const {
                      rightTangent: prevTangent,
                      rightTangentWeight: prevTangentWeightSpecified
                    } = prevValue;
                    const prevTangentWeightEnabled = isRightTangentWeightEnabled(prevValue.tangentWeightMode);
                    const {
                      leftTangent: nextTangent,
                      leftTangentWeight: nextTangentWeightSpecified
                    } = nextValue;
                    const nextTangentWeightEnabled = isLeftTangentWeightEnabled(nextValue.tangentWeightMode);
                    if (!prevTangentWeightEnabled && !nextTangentWeightEnabled) {
                      const p1 = prevValue.value + ONE_THIRD * prevTangent * dt;
                      const p2 = nextValue.value - ONE_THIRD * nextTangent * dt;
                      return bezierInterpolate(prevValue.value, p1, p2, nextValue.value, ratio);
                    } else {
                      let prevTangentWeight = 0.0;
                      if (prevTangentWeightEnabled) {
                        prevTangentWeight = prevTangentWeightSpecified;
                      } else {
                        const x = dt;
                        const y = dt * prevTangent;
                        prevTangentWeight = Math.sqrt(x * x + y * y) * ONE_THIRD;
                      }
                      const angle0 = Math.atan(prevTangent);
                      const tx0 = Math.cos(angle0) * prevTangentWeight + prevTime;
                      const ty0 = Math.sin(angle0) * prevTangentWeight + prevValue.value;
                      let nextTangentWeight = 0.0;
                      if (nextTangentWeightEnabled) {
                        nextTangentWeight = nextTangentWeightSpecified;
                      } else {
                        const x = dt;
                        const y = dt * nextTangent;
                        nextTangentWeight = Math.sqrt(x * x + y * y) * ONE_THIRD;
                      }
                      const angle1 = Math.atan(nextTangent);
                      const tx1 = -Math.cos(angle1) * nextTangentWeight + nextTime;
                      const ty1 = -Math.sin(angle1) * nextTangentWeight + nextValue.value;
                      const dx = dt;
                      const u0x = (tx0 - prevTime) / dx;
                      const u1x = (tx1 - prevTime) / dx;
                      const u0y = ty0;
                      const u1y = ty1;
                      const coeff0 = 0.0;
                      const coeff1 = 3.0 * u0x;
                      const coeff2 = 3.0 * u1x - 6.0 * u0x;
                      const coeff3 = 3.0 * (u0x - u1x) + 1.0;
                      const solutions = [0.0, 0.0, 0.0];
                      const nSolutions = solveCubic(coeff0 - ratio, coeff1, coeff2, coeff3, solutions);
                      const param = getParamFromCubicSolution(solutions, nSolutions, ratio);
                      const y = bezierInterpolate(prevValue.value, u0y, u1y, nextValue.value, param);
                      return y;
                    }
                  }
              }
            }
            function isLeftTangentWeightEnabled(tangentWeightMode) {
              return (tangentWeightMode & TangentWeightMode.LEFT) !== 0;
            }
            function isRightTangentWeightEnabled(tangentWeightMode) {
              return (tangentWeightMode & TangentWeightMode.RIGHT) !== 0;
            }
            function bezierInterpolate(p0, p1, p2, p3, t) {
              const u = 1 - t;
              const coeff0 = u * u * u;
              const coeff1 = 3 * u * u * t;
              const coeff2 = 3 * u * t * t;
              const coeff3 = t * t * t;
              return coeff0 * p0 + coeff1 * p1 + coeff2 * p2 + coeff3 * p3;
            }
            function getParamFromCubicSolution(solutions, solutionsCount, x) {
              let param = x;
              if (solutionsCount === 1) {
                param = solutions[0];
              } else {
                param = -Infinity;
                for (let iSolution = 0; iSolution < solutionsCount; ++iSolution) {
                  const solution = solutions[iSolution];
                  if (solution >= 0.0 && solution <= 1.0) {
                    if (solution > param) {
                      param = solution;
                    }
                  }
                }
                if (param === -Infinity) {
                  param = 0.0;
                }
              }
              return param;
            }

            function bezier(C1, C2, C3, C4, t) {
              const t1 = 1 - t;
              return t1 * (t1 * (C1 + (C2 * 3 - C1) * t) + C3 * 3 * t * t) + C4 * t * t * t;
            }
            legacyCC.bezier = bezier;
            const cos = Math.cos;
            const acos = Math.acos;
            const max = Math.max;
            const pi = Math.PI;
            const tau = 2 * pi;
            const sqrt = Math.sqrt;
            function crt(v) {
              if (v < 0) {
                return -((-v) ** (1 / 3));
              } else {
                return v ** (1 / 3);
              }
            }
            function cardano(curve, x) {
              const pa = x - 0;
              const pb = x - curve[0];
              const pc = x - curve[2];
              const pd = x - 1;
              const pa3 = pa * 3;
              const pb3 = pb * 3;
              const pc3 = pc * 3;
              const d = -pa + pb3 - pc3 + pd;
              const rd = 1 / d;
              const r3 = 1 / 3;
              const a = (pa3 - 6 * pb + pc3) * rd;
              const a3 = a * r3;
              const b = (-pa3 + pb3) * rd;
              const c = pa * rd;
              const p = (3 * b - a * a) * r3;
              const p3 = p * r3;
              const q = (2 * a * a * a - 9 * a * b + 27 * c) / 27;
              const q2 = q / 2;
              const discriminant = q2 * q2 + p3 * p3 * p3;
              let u1;
              let v1;
              let x1;
              let x2;
              let x3;
              if (discriminant < 0) {
                const mp3 = -p * r3;
                const mp33 = mp3 * mp3 * mp3;
                const r = sqrt(mp33);
                const t = -q / (2 * r);
                const cosphi = t < -1 ? -1 : t > 1 ? 1 : t;
                const phi = acos(cosphi);
                const crtr = crt(r);
                const t1 = 2 * crtr;
                x1 = t1 * cos(phi * r3) - a3;
                x2 = t1 * cos((phi + tau) * r3) - a3;
                x3 = t1 * cos((phi + 2 * tau) * r3) - a3;
                if (x1 >= 0 && x1 <= 1) {
                  if (x2 >= 0 && x2 <= 1) {
                    if (x3 >= 0 && x3 <= 1) {
                      return max(x1, x2, x3);
                    } else {
                      return max(x1, x2);
                    }
                  } else if (x3 >= 0 && x3 <= 1) {
                    return max(x1, x3);
                  } else {
                    return x1;
                  }
                } else if (x2 >= 0 && x2 <= 1) {
                  if (x3 >= 0 && x3 <= 1) {
                    return max(x2, x3);
                  } else {
                    return x2;
                  }
                } else {
                  return x3;
                }
              } else if (discriminant === 0) {
                u1 = q2 < 0 ? crt(-q2) : -crt(q2);
                x1 = 2 * u1 - a3;
                x2 = -u1 - a3;
                if (x1 >= 0 && x1 <= 1) {
                  if (x2 >= 0 && x2 <= 1) {
                    return max(x1, x2);
                  } else {
                    return x1;
                  }
                } else {
                  return x2;
                }
              } else {
                const sd = sqrt(discriminant);
                u1 = crt(-q2 + sd);
                v1 = crt(q2 + sd);
                x1 = u1 - v1 - a3;
                return x1;
              }
            }
            function bezierByTime(controlPoints, x) {
              const percent = cardano(controlPoints, x);
              const p1y = controlPoints[1];
              const p2y = controlPoints[3];
              return ((1 - percent) * (p1y + (p2y - p1y) * percent) * 3 + percent * percent) * percent;
            }
            legacyCC.bezierByTime = bezierByTime;

            var _dec$1, _class$1, _class2, _initializer, _initializer2, _initializer3, _dec2, _class4, _class5, _initializer4, _initializer5;
            let QuatInterpolationMode; exports("aR", QuatInterpolationMode);
            (function (QuatInterpolationMode) {
              QuatInterpolationMode[QuatInterpolationMode["SLERP"] = 0] = "SLERP";
              QuatInterpolationMode[QuatInterpolationMode["CONSTANT"] = 1] = "CONSTANT";
            })(QuatInterpolationMode || (exports("aR", QuatInterpolationMode = {})));
            let QuatKeyframeValue = (_dec$1 = ccclass('cc.QuatKeyframeValue'), _dec$1(_class$1 = uniquelyReferenced(_class$1 = (_class2 = class QuatKeyframeValue {
              constructor({
                value,
                interpolationMode,
                easingMethod
              } = {}) {
                this.interpolationMode = _initializer && _initializer();
                this.value = _initializer2 && _initializer2();
                this.easingMethod = _initializer3 && _initializer3();
                this.value = value ? Quat.clone(value) : this.value;
                this.interpolationMode = interpolationMode !== null && interpolationMode !== undefined ? interpolationMode : this.interpolationMode;
                this.easingMethod = easingMethod !== null && easingMethod !== undefined ? easingMethod : this.easingMethod;
              }
            }, (_initializer = applyDecoratedInitializer(_class2.prototype, "interpolationMode", [serializable], function () {
              return QuatInterpolationMode.SLERP;
            }), _initializer2 = applyDecoratedInitializer(_class2.prototype, "value", [serializable], function () {
              return Quat.clone(Quat.IDENTITY);
            }), _initializer3 = applyDecoratedInitializer(_class2.prototype, "easingMethod", [serializable], function () {
              return EasingMethod.LINEAR;
            })), _class2)) || _class$1) || _class$1);
            function createQuatKeyframeValue(params) {
              return new QuatKeyframeValue(params);
            }
            let QuatCurve = exports("aQ", (_dec2 = ccclass('cc.QuatCurve'), _dec2(_class4 = (_class5 = class QuatCurve extends KeyframeCurve {
              constructor() {
                super();
                this.preExtrapolation = _initializer4 && _initializer4();
                this.postExtrapolation = _initializer5 && _initializer5();
              }
              evaluate(time, quat) {
                var _quat;
                (_quat = quat) !== null && _quat !== undefined ? _quat : quat = new Quat();
                const {
                  _times: times,
                  _values: values,
                  postExtrapolation,
                  preExtrapolation
                } = this;
                const nFrames = times.length;
                if (nFrames === 0) {
                  return quat;
                }
                const firstTime = times[0];
                const lastTime = times[nFrames - 1];
                if (time < firstTime) {
                  const preValue = values[0];
                  switch (preExtrapolation) {
                    case ExtrapolationMode.LOOP:
                      time = firstTime + repeat(time - firstTime, lastTime - firstTime);
                      break;
                    case ExtrapolationMode.PING_PONG:
                      time = firstTime + pingPong(time - firstTime, lastTime - firstTime);
                      break;
                    case ExtrapolationMode.CLAMP:
                    default:
                      return Quat.copy(quat, preValue.value);
                  }
                } else if (time > lastTime) {
                  const preValue = values[nFrames - 1];
                  switch (postExtrapolation) {
                    case ExtrapolationMode.LOOP:
                      time = firstTime + repeat(time - firstTime, lastTime - firstTime);
                      break;
                    case ExtrapolationMode.PING_PONG:
                      time = firstTime + pingPong(time - firstTime, lastTime - firstTime);
                      break;
                    case ExtrapolationMode.CLAMP:
                    default:
                      return Quat.copy(quat, preValue.value);
                  }
                }
                const index = binarySearchEpsilon(times, time);
                if (index >= 0) {
                  return Quat.copy(quat, values[index].value);
                }
                const iNext = ~index;
                assertIsTrue(iNext !== 0 && iNext !== nFrames && nFrames > 1);
                const iPre = iNext - 1;
                const preTime = times[iPre];
                const preValue = values[iPre];
                const nextTime = times[iNext];
                const nextValue = values[iNext];
                assertIsTrue(nextTime > time && time > preTime);
                const dt = nextTime - preTime;
                const ratio = (time - preTime) / dt;
                switch (preValue.interpolationMode) {
                  default:
                  case QuatInterpolationMode.CONSTANT:
                    return Quat.copy(quat, preValue.value);
                  case QuatInterpolationMode.SLERP:
                    {
                      const {
                        easingMethod
                      } = preValue;
                      const transformedRatio = easingMethod === EasingMethod.LINEAR ? ratio : Array.isArray(easingMethod) ? bezierByTime(easingMethod, ratio) : getEasingFn(easingMethod)(ratio);
                      return Quat.slerp(quat, preValue.value, nextValue.value, transformedRatio);
                    }
                }
              }
              addKeyFrame(time, value) {
                const keyframeValue = new QuatKeyframeValue(value);
                return super.addKeyFrame(time, keyframeValue);
              }
              assignSorted(times, values) {
                if (values !== undefined) {
                  assertIsTrue(Array.isArray(times));
                  this.setKeyframes(times.slice(), values.map(value => createQuatKeyframeValue(value)));
                } else {
                  const keyframes = Array.from(times);
                  this.setKeyframes(keyframes.map(([time]) => time), keyframes.map(([, value]) => createQuatKeyframeValue(value)));
                }
              }
              [serializeTag](output, context) {
                if (!context.toCCON) {
                  output.writeThis();
                  return;
                }
                const {
                  _times: times,
                  _values: keyframeValues
                } = this;
                let interpolationModeRepeated = true;
                keyframeValues.forEach((keyframeValue, _index, [firstKeyframeValue]) => {
                  if (interpolationModeRepeated && keyframeValue.interpolationMode !== firstKeyframeValue.interpolationMode) {
                    interpolationModeRepeated = false;
                  }
                });
                const nKeyframes = times.length;
                const nFrames = nKeyframes;
                const interpolationModesSize = INTERPOLATION_MODE_BYTES * (interpolationModeRepeated ? 1 : nFrames);
                const easingMethodsSize = keyframeValues.reduce((result, {
                  easingMethod
                }) => result += Array.isArray(easingMethod) ? EASING_METHOD_BYTES + EASING_METHOD_BEZIER_COMPONENT_BYTES * 4 : EASING_METHOD_BYTES, 0);
                let dataSize = 0;
                dataSize += FLAGS_BYTES + FRAME_COUNT_BYTES + TIME_BYTES * nFrames + VALUE_BYTES * 4 * nFrames + easingMethodsSize + interpolationModesSize + 0;
                const dataView = new DataView(new ArrayBuffer(dataSize));
                let P = 0;
                let flags = 0;
                if (interpolationModeRepeated) {
                  flags |= QuatCurveKeyframeValueFlagMask.INTERPOLATION_MODE;
                }
                dataView.setUint32(P, flags, true);
                P += FLAGS_BYTES;
                dataView.setUint32(P, nFrames, true);
                P += FRAME_COUNT_BYTES;
                times.forEach((time, index) => dataView.setFloat32(P + TIME_BYTES * index, time, true));
                P += TIME_BYTES * nFrames;
                keyframeValues.forEach(({
                  value: {
                    x,
                    y,
                    z,
                    w
                  }
                }, index) => {
                  const pQuat = P + VALUE_BYTES * 4 * index;
                  dataView.setFloat32(pQuat + VALUE_BYTES * 0, x, true);
                  dataView.setFloat32(pQuat + VALUE_BYTES * 1, y, true);
                  dataView.setFloat32(pQuat + VALUE_BYTES * 2, z, true);
                  dataView.setFloat32(pQuat + VALUE_BYTES * 3, w, true);
                });
                P += VALUE_BYTES * 4 * nFrames;
                keyframeValues.forEach(({
                  easingMethod
                }, index) => {
                  if (!Array.isArray(easingMethod)) {
                    dataView.setUint8(P, easingMethod);
                    ++P;
                  } else {
                    dataView.setUint8(P, EASING_METHOD_BEZIER_TAG);
                    ++P;
                    dataView.setFloat32(P + EASING_METHOD_BEZIER_COMPONENT_BYTES * 0, easingMethod[0], true);
                    dataView.setFloat32(P + EASING_METHOD_BEZIER_COMPONENT_BYTES * 1, easingMethod[1], true);
                    dataView.setFloat32(P + EASING_METHOD_BEZIER_COMPONENT_BYTES * 2, easingMethod[2], true);
                    dataView.setFloat32(P + EASING_METHOD_BEZIER_COMPONENT_BYTES * 3, easingMethod[3], true);
                    P += EASING_METHOD_BEZIER_COMPONENT_BYTES * 4;
                  }
                });
                const INTERPOLATION_MODES_START = P;
                P += interpolationModesSize;
                let pInterpolationMode = INTERPOLATION_MODES_START;
                keyframeValues.forEach(({
                  interpolationMode
                }) => {
                  dataView.setUint8(pInterpolationMode, interpolationMode);
                  if (!interpolationModeRepeated) {
                    pInterpolationMode += INTERPOLATION_MODE_BYTES;
                  }
                });
                const bytes = new Uint8Array(dataView.buffer);
                output.writeProperty('bytes', bytes);
              }
              [deserializeTag](input, context) {
                if (!context.fromCCON) {
                  input.readThis();
                  return;
                }
                const bytes = input.readProperty('bytes');
                const dataView = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
                let P = 0;
                const flags = dataView.getUint32(P, true);
                P += FLAGS_BYTES;
                const interpolationModeRepeated = flags & QuatCurveKeyframeValueFlagMask.INTERPOLATION_MODE;
                const nFrames = dataView.getUint32(P, true);
                P += FRAME_COUNT_BYTES;
                const times = Array.from({
                  length: nFrames
                }, (_, index) => dataView.getFloat32(P + TIME_BYTES * index, true));
                P += TIME_BYTES * nFrames;
                const P_VALUES = P;
                P += VALUE_BYTES * 4 * nFrames;
                const keyframeValues = Array.from({
                  length: nFrames
                }, (_, index) => {
                  const pQuat = P_VALUES + VALUE_BYTES * 4 * index;
                  const x = dataView.getFloat32(pQuat + VALUE_BYTES * 0, true);
                  const y = dataView.getFloat32(pQuat + VALUE_BYTES * 1, true);
                  const z = dataView.getFloat32(pQuat + VALUE_BYTES * 2, true);
                  const w = dataView.getFloat32(pQuat + VALUE_BYTES * 3, true);
                  const easingMethod = dataView.getUint8(P);
                  ++P;
                  const keyframeValue = createQuatKeyframeValue({
                    value: {
                      x,
                      y,
                      z,
                      w
                    }
                  });
                  if (easingMethod !== EASING_METHOD_BEZIER_TAG) {
                    keyframeValue.easingMethod = easingMethod;
                  } else {
                    keyframeValue.easingMethod = [dataView.getFloat32(P + EASING_METHOD_BEZIER_COMPONENT_BYTES * 0, true), dataView.getFloat32(P + EASING_METHOD_BEZIER_COMPONENT_BYTES * 1, true), dataView.getFloat32(P + EASING_METHOD_BEZIER_COMPONENT_BYTES * 2, true), dataView.getFloat32(P + EASING_METHOD_BEZIER_COMPONENT_BYTES * 3, true)];
                    P += EASING_METHOD_BEZIER_COMPONENT_BYTES * 4;
                  }
                  return keyframeValue;
                });
                if (interpolationModeRepeated) {
                  const interpolationMode = dataView.getUint8(P);
                  ++P;
                  for (let iKeyframe = 0; iKeyframe < nFrames; ++iKeyframe) {
                    keyframeValues[iKeyframe].interpolationMode = interpolationMode;
                  }
                } else {
                  for (let iKeyframe = 0; iKeyframe < nFrames; ++iKeyframe) {
                    const interpolationMode = dataView.getUint8(P + iKeyframe);
                    keyframeValues[iKeyframe].interpolationMode = interpolationMode;
                  }
                  P += nFrames;
                }
                this._times = times;
                this._values = keyframeValues;
              }
            }, (_initializer4 = applyDecoratedInitializer(_class5.prototype, "preExtrapolation", [serializable], function () {
              return ExtrapolationMode.CLAMP;
            }), _initializer5 = applyDecoratedInitializer(_class5.prototype, "postExtrapolation", [serializable], function () {
              return ExtrapolationMode.CLAMP;
            })), _class5)) || _class4));
            var QuatCurveKeyframeValueFlagMask;
            (function (QuatCurveKeyframeValueFlagMask) {
              QuatCurveKeyframeValueFlagMask[QuatCurveKeyframeValueFlagMask["INTERPOLATION_MODE"] = 1] = "INTERPOLATION_MODE";
            })(QuatCurveKeyframeValueFlagMask || (QuatCurveKeyframeValueFlagMask = {}));
            const FLAGS_BYTES = 1;
            const FRAME_COUNT_BYTES = 4;
            const TIME_BYTES = 4;
            const VALUE_BYTES = 4;
            const INTERPOLATION_MODE_BYTES = 1;
            const EASING_METHOD_BYTES = 1;
            const EASING_METHOD_BEZIER_TAG = 255;
            const EASING_METHOD_BEZIER_COMPONENT_BYTES = 4;

            var _dec, _class;
            let ObjectCurve = exports("aS", (_dec = ccclass('cc.ObjectCurve'), _dec(_class = class ObjectCurve extends KeyframeCurve {
              evaluate(time) {
                const iSearch = this.searchKeyframe(time);
                if (iSearch >= 0) {
                  return this._values[iSearch];
                }
                const iPrev = clamp(~iSearch - 1, 0, this._values.length - 1);
                return this._values[iPrev];
              }
            }) || _class));

            var GradientMode;
            (function (GradientMode) {
              GradientMode[GradientMode["Blend"] = 0] = "Blend";
              GradientMode[GradientMode["Fixed"] = 1] = "Fixed";
            })(GradientMode || (GradientMode = {}));
            Enum(GradientMode);
            class ColorKey {
              constructor() {
                this.color = Color.WHITE.clone();
                this.time = 0;
              }
            } exports("aT", ColorKey);
            CCClass.fastDefine('cc.ColorKey', ColorKey, {
              color: Color.WHITE.clone(),
              time: 0
            });
            CCClass.Attr.setClassAttr(ColorKey, 'color', 'visible', true);
            CCClass.Attr.setClassAttr(ColorKey, 'time', 'visible', true);
            class AlphaKey {
              constructor() {
                this.alpha = 1;
                this.time = 0;
              }
            } exports("aU", AlphaKey);
            CCClass.fastDefine('cc.AlphaKey', AlphaKey, {
              alpha: 1,
              time: 0
            });
            CCClass.Attr.setClassAttr(AlphaKey, 'alpha', 'visible', true);
            CCClass.Attr.setClassAttr(AlphaKey, 'time', 'visible', true);
            class Gradient {
              constructor() {
                this.colorKeys = [];
                this.alphaKeys = [];
                this.mode = GradientMode.Blend;
              }
              setKeys(colorKeys, alphaKeys) {
                this.colorKeys = colorKeys;
                this.alphaKeys = alphaKeys;
              }
              sortKeys() {
                if (this.colorKeys.length > 1) {
                  this.colorKeys.sort((a, b) => a.time - b.time);
                }
                if (this.alphaKeys.length > 1) {
                  this.alphaKeys.sort((a, b) => a.time - b.time);
                }
              }
              evaluate(time) {
                return this.evaluateFast(new Color(), time);
              }
              evaluateFast(out, time) {
                this.getRGB(out, time);
                out.a = this.getAlpha(time);
                return out;
              }
              randomColor() {
                return this.getRandomColor(new Color());
              }
              getRandomColor(out) {
                const c = this.colorKeys[Math.trunc(random() * this.colorKeys.length)];
                const a = this.alphaKeys[Math.trunc(random() * this.alphaKeys.length)];
                out.set(c.color);
                out.a = a.alpha;
                return out;
              }
              getRGB(out, time) {
                const colorKeys = this.colorKeys;
                const length = colorKeys.length;
                if (length > 1) {
                  time = repeat(time, 1.0 + EPSILON);
                  for (let i = 1; i < length; ++i) {
                    const preTime = colorKeys[i - 1].time;
                    const curTime = colorKeys[i].time;
                    if (time >= preTime && time < curTime) {
                      if (this.mode === GradientMode.Fixed) {
                        Color.copy(out, colorKeys[i].color);
                        return out;
                      }
                      const factor = (time - preTime) / (curTime - preTime);
                      Color.lerp(out, colorKeys[i - 1].color, colorKeys[i].color, factor);
                      return out;
                    }
                  }
                  const lastIndex = length - 1;
                  if (approx(time, colorKeys[lastIndex].time, EPSILON)) {
                    Color.copy(out, colorKeys[lastIndex].color);
                  } else if (time < colorKeys[0].time) {
                    Color.lerp(out, Color.BLACK, colorKeys[0].color, time / colorKeys[0].time);
                  } else if (time > colorKeys[lastIndex].time) {
                    Color.lerp(out, colorKeys[lastIndex].color, Color.BLACK, (time - colorKeys[lastIndex].time) / (1 - colorKeys[lastIndex].time));
                  }
                } else if (length === 1) {
                  Color.copy(out, colorKeys[0].color);
                } else {
                  Color.copy(out, Color.WHITE);
                }
                return out;
              }
              getAlpha(time) {
                const basicAlpha = 0;
                const alphaKeys = this.alphaKeys;
                const length = alphaKeys.length;
                if (length > 1) {
                  time = repeat(time, 1.0 + EPSILON);
                  for (let i = 1; i < length; ++i) {
                    const preTime = alphaKeys[i - 1].time;
                    const curTime = alphaKeys[i].time;
                    if (time >= preTime && time < curTime) {
                      if (this.mode === GradientMode.Fixed) {
                        return alphaKeys[i].alpha;
                      }
                      const factor = (time - preTime) / (curTime - preTime);
                      return lerp(alphaKeys[i - 1].alpha, alphaKeys[i].alpha, factor);
                    }
                  }
                  const lastIndex = length - 1;
                  if (approx(time, alphaKeys[lastIndex].time, EPSILON)) {
                    return alphaKeys[lastIndex].alpha;
                  } else if (time < alphaKeys[0].time) {
                    return lerp(basicAlpha, alphaKeys[0].alpha, time / alphaKeys[0].time);
                  } else if (time > alphaKeys[lastIndex].time) {
                    return lerp(alphaKeys[lastIndex].alpha, basicAlpha, (time - alphaKeys[lastIndex].time) / (1 - alphaKeys[lastIndex].time));
                  }
                  return 255;
                } else if (length === 1) {
                  return alphaKeys[0].alpha;
                } else {
                  return 255;
                }
              }
            } exports("aV", Gradient);
            Gradient.Mode = GradientMode;
            CCClass.fastDefine('cc.Gradient', Gradient, {
              colorKeys: [],
              alphaKeys: [],
              mode: GradientMode.Blend
            });
            CCClass.Attr.setClassAttr(Gradient, 'colorKeys', 'visible', true);
            CCClass.Attr.setClassAttr(Gradient, 'alphaKeys', 'visible', true);
            CCClass.Attr.setClassAttr(Gradient, 'mode', 'visible', true);

            const LOOK_FORWARD = 3;
            class Keyframe {
              constructor() {
                this.time = 0;
                this.value = 0;
                this.inTangent = 0;
                this.outTangent = 0;
              }
            }
            CCClass.fastDefine('cc.Keyframe', Keyframe, {
              time: 0,
              value: 0,
              inTangent: 0,
              outTangent: 0
            });
            class OptimizedKey {
              constructor() {
                this.index = undefined;
                this.time = undefined;
                this.endTime = undefined;
                this.coefficient = undefined;
                this.index = -1;
                this.time = 0;
                this.endTime = 0;
                this.coefficient = new Float32Array(4);
              }
              evaluate(T) {
                const t = T - this.time;
                return evalOptCurve(t, this.coefficient);
              }
            }
            function evalOptCurve(t, coefs) {
              return t * (t * (t * coefs[0] + coefs[1]) + coefs[2]) + coefs[3];
            }
            class AnimationCurve {
              get _internalCurve() {
                return this._curve;
              }
              get keyFrames() {
                return Array.from(this._curve.keyframes()).map(([time, value]) => {
                  const legacyKeyframe = new Keyframe();
                  legacyKeyframe.time = time;
                  legacyKeyframe.value = value.value;
                  legacyKeyframe.inTangent = value.leftTangent;
                  legacyKeyframe.outTangent = value.rightTangent;
                  return legacyKeyframe;
                });
              }
              set keyFrames(value) {
                this._curve.assignSorted(value.map(legacyCurve => [legacyCurve.time, {
                  interpolationMode: RealInterpolationMode.CUBIC,
                  value: legacyCurve.value,
                  leftTangent: legacyCurve.inTangent,
                  rightTangent: legacyCurve.outTangent
                }]));
              }
              get preWrapMode() {
                return toLegacyWrapMode(this._curve.preExtrapolation);
              }
              set preWrapMode(value) {
                this._curve.preExtrapolation = fromLegacyWrapMode(value);
              }
              get postWrapMode() {
                return toLegacyWrapMode(this._curve.postExtrapolation);
              }
              set postWrapMode(value) {
                this._curve.postExtrapolation = fromLegacyWrapMode(value);
              }
              constructor(keyFrames = null) {
                this._curve = undefined;
                this.cachedKey = undefined;
                if (keyFrames instanceof RealCurve) {
                  this._curve = keyFrames;
                } else {
                  const curve = new RealCurve();
                  this._curve = curve;
                  curve.preExtrapolation = ExtrapolationMode.LOOP;
                  curve.postExtrapolation = ExtrapolationMode.CLAMP;
                  if (!keyFrames) {
                    curve.assignSorted([[0.0, {
                      interpolationMode: RealInterpolationMode.CUBIC,
                      value: 1.0
                    }], [1.0, {
                      interpolationMode: RealInterpolationMode.CUBIC,
                      value: 1.0
                    }]]);
                  } else {
                    curve.assignSorted(keyFrames.map(legacyKeyframe => [legacyKeyframe.time, {
                      interpolationMode: RealInterpolationMode.CUBIC,
                      value: legacyKeyframe.value,
                      leftTangent: legacyKeyframe.inTangent,
                      rightTangent: legacyKeyframe.outTangent
                    }]));
                  }
                }
                this.cachedKey = new OptimizedKey();
              }
              addKey(keyFrame) {
                if (!keyFrame) {
                  this._curve.clear();
                } else {
                  this._curve.addKeyFrame(keyFrame.time, {
                    interpolationMode: RealInterpolationMode.CUBIC,
                    value: keyFrame.value,
                    leftTangent: keyFrame.inTangent,
                    rightTangent: keyFrame.outTangent
                  });
                }
              }
              evaluate_slow(time) {
                return this._curve.evaluate(time);
              }
              evaluate(time) {
                const {
                  cachedKey,
                  _curve: curve
                } = this;
                const nKeyframes = curve.keyFramesCount;
                const lastKeyframeIndex = nKeyframes - 1;
                let wrappedTime = time;
                const extrapolationMode = time < 0 ? curve.preExtrapolation : curve.postExtrapolation;
                const startTime = curve.getKeyframeTime(0);
                const endTime = curve.getKeyframeTime(lastKeyframeIndex);
                switch (extrapolationMode) {
                  case ExtrapolationMode.LOOP:
                    wrappedTime = repeat(time - startTime, endTime - startTime) + startTime;
                    break;
                  case ExtrapolationMode.PING_PONG:
                    wrappedTime = pingPong(time - startTime, endTime - startTime) + startTime;
                    break;
                  case ExtrapolationMode.CLAMP:
                  default:
                    wrappedTime = clamp(time, startTime, endTime);
                    break;
                }
                if (wrappedTime >= cachedKey.time && wrappedTime < cachedKey.endTime) {
                  return cachedKey.evaluate(wrappedTime);
                }
                const leftIndex = this.findIndex(cachedKey, wrappedTime);
                const rightIndex = Math.min(leftIndex + 1, lastKeyframeIndex);
                this.calcOptimizedKey(cachedKey, leftIndex, rightIndex);
                return cachedKey.evaluate(wrappedTime);
              }
              calcOptimizedKey(optKey, leftIndex, rightIndex) {
                const lhsTime = this._curve.getKeyframeTime(leftIndex);
                const rhsTime = this._curve.getKeyframeTime(rightIndex);
                const {
                  value: lhsValue,
                  leftTangent: lhsOutTangent
                } = this._curve.getKeyframeValue(leftIndex);
                const {
                  value: rhsValue,
                  rightTangent: rhsInTangent
                } = this._curve.getKeyframeValue(rightIndex);
                optKey.index = leftIndex;
                optKey.time = lhsTime;
                optKey.endTime = rhsTime;
                const dx = rhsTime - lhsTime;
                const dy = rhsValue - lhsValue;
                const length = 1 / (dx * dx);
                const d1 = lhsOutTangent * dx;
                const d2 = rhsInTangent * dx;
                optKey.coefficient[0] = (d1 + d2 - dy - dy) * length / dx;
                optKey.coefficient[1] = (dy + dy + dy - d1 - d1 - d2) * length;
                optKey.coefficient[2] = lhsOutTangent;
                optKey.coefficient[3] = lhsValue;
              }
              findIndex(optKey, t) {
                const {
                  _curve: curve
                } = this;
                const nKeyframes = curve.keyFramesCount;
                const cachedIndex = optKey.index;
                if (cachedIndex !== -1) {
                  const cachedTime = curve.getKeyframeTime(cachedIndex);
                  if (t > cachedTime) {
                    for (let i = 0; i < LOOK_FORWARD; i++) {
                      const currIndex = cachedIndex + i;
                      if (currIndex + 1 < nKeyframes && curve.getKeyframeTime(currIndex + 1) > t) {
                        return currIndex;
                      }
                    }
                  } else {
                    for (let i = 0; i < LOOK_FORWARD; i++) {
                      const currIndex = cachedIndex - i;
                      if (currIndex >= 0 && curve.getKeyframeTime(currIndex - 1) <= t) {
                        return currIndex - 1;
                      }
                    }
                  }
                }
                let left = 0;
                let right = nKeyframes;
                let mid;
                while (right - left > 1) {
                  mid = Math.floor((left + right) / 2);
                  if (curve.getKeyframeTime(mid) >= t) {
                    right = mid;
                  } else {
                    left = mid;
                  }
                }
                return left;
              }
            } exports("ba", AnimationCurve);
            AnimationCurve.defaultKF = [{
              time: 0,
              value: 1,
              inTangent: 0,
              outTangent: 0
            }, {
              time: 1,
              value: 1,
              inTangent: 0,
              outTangent: 0
            }];
            CCClass.fastDefine('cc.AnimationCurve', AnimationCurve, {
              _curve: null
            });
            let WrapModeMask; exports("b7", WrapModeMask);
            (function (WrapModeMask) {
              WrapModeMask[WrapModeMask["Default"] = 0] = "Default";
              WrapModeMask[WrapModeMask["Normal"] = 1] = "Normal";
              WrapModeMask[WrapModeMask["Loop"] = 2] = "Loop";
              WrapModeMask[WrapModeMask["ShouldWrap"] = 4] = "ShouldWrap";
              WrapModeMask[WrapModeMask["Clamp"] = 8] = "Clamp";
              WrapModeMask[WrapModeMask["PingPong"] = 22] = "PingPong";
              WrapModeMask[WrapModeMask["Reverse"] = 36] = "Reverse";
            })(WrapModeMask || (exports("b7", WrapModeMask = {})));
            function fromLegacyWrapMode(legacyWrapMode) {
              switch (legacyWrapMode) {
                default:
                case WrapModeMask.Default:
                case WrapModeMask.Normal:
                case WrapModeMask.Clamp:
                  return ExtrapolationMode.CLAMP;
                case WrapModeMask.PingPong:
                  return ExtrapolationMode.PING_PONG;
                case WrapModeMask.Loop:
                  return ExtrapolationMode.LOOP;
              }
            }
            function toLegacyWrapMode(extrapolationMode) {
              switch (extrapolationMode) {
                default:
                case ExtrapolationMode.LINEAR:
                case ExtrapolationMode.CLAMP:
                  return WrapModeMask.Clamp;
                case ExtrapolationMode.PING_PONG:
                  return WrapModeMask.PingPong;
                case ExtrapolationMode.LOOP:
                  return WrapModeMask.Loop;
              }
            }
            function constructLegacyCurveAndConvert() {
              const curve = new RealCurve();
              curve.assignSorted([[0.0, {
                interpolationMode: RealInterpolationMode.CUBIC,
                value: 1.0
              }], [1.0, {
                interpolationMode: RealInterpolationMode.CUBIC,
                value: 1.0
              }]]);
              return curve;
            }

            const vec3MultiplyScalar = Vec3.multiplyScalar;
            const vec3Add = Vec3.add;
            let SplineMode; exports("b4", SplineMode);
            (function (SplineMode) {
              SplineMode[SplineMode["LINEAR"] = 0] = "LINEAR";
              SplineMode[SplineMode["BEZIER"] = 1] = "BEZIER";
              SplineMode[SplineMode["CATMULL_ROM"] = 2] = "CATMULL_ROM";
            })(SplineMode || (exports("b4", SplineMode = {})));
            const SPLINE_WHOLE_INDEX = 0xffffffff;
            const _v0 = v3();
            const _v1 = v3();
            const _v2 = v3();
            const _v3 = v3();
            class Spline {
              constructor(mode = SplineMode.CATMULL_ROM, knots = []) {
                this._type = undefined;
                this._knots = [];
                this._type = ShapeType.SHAPE_SPLINE;
                this._mode = mode;
                for (let i = 0; i < knots.length; i++) {
                  this._knots[i] = v3(knots[i]);
                }
              }
              static create(mode, knots = []) {
                return new Spline(mode, knots);
              }
              static clone(s) {
                return new Spline(s.mode, s.knots);
              }
              static copy(out, s) {
                out._mode = s.mode;
                out._knots.length = 0;
                const knots = s.knots;
                const length = knots.length;
                for (let i = 0; i < length; i++) {
                  out._knots[i] = v3(knots[i]);
                }
                return out;
              }
              get type() {
                return this._type;
              }
              get mode() {
                return this._mode;
              }
              get knots() {
                return this._knots;
              }
              setModeAndKnots(mode, knots) {
                this._mode = mode;
                this._knots.length = 0;
                for (let i = 0; i < knots.length; i++) {
                  this._knots[i] = v3(knots[i]);
                }
              }
              clearKnots() {
                this._knots.length = 0;
              }
              getKnotCount() {
                return this._knots.length;
              }
              addKnot(knot) {
                this._knots.push(v3(knot));
              }
              insertKnot(index, knot) {
                const item = v3(knot);
                if (index >= this._knots.length) {
                  this._knots.push(item);
                  return;
                }
                this._knots.splice(index, 0, item);
              }
              removeKnot(index) {
                assertsArrayIndex(this._knots, index);
                this._knots.splice(index, 1);
              }
              setKnot(index, knot) {
                assertsArrayIndex(this._knots, index);
                this._knots[index].set(knot);
              }
              getKnot(index) {
                assertsArrayIndex(this._knots, index);
                return this._knots[index];
              }
              getPoint(t, index = SPLINE_WHOLE_INDEX) {
                t = clamp(t, 0.0, 1.0);
                const segments = this.getSegments();
                if (segments === 0) {
                  return v3();
                }
                if (index === SPLINE_WHOLE_INDEX) {
                  const deltaT = 1.0 / segments;
                  index = Math.floor(t / deltaT);
                  t = t % deltaT / deltaT;
                }
                const knots = this._knots;
                if (index >= segments) {
                  return v3(knots[knots.length - 1]);
                }
                switch (this._mode) {
                  case SplineMode.LINEAR:
                    return Spline.calcLinear(knots[index], knots[index + 1], t);
                  case SplineMode.BEZIER:
                    {
                      const start = index * 4;
                      return Spline.calcBezier(knots[start], knots[start + 1], knots[start + 2], knots[start + 3], t);
                    }
                  case SplineMode.CATMULL_ROM:
                    {
                      const v0 = index > 0 ? knots[index - 1] : knots[index];
                      const v3 = index + 2 < knots.length ? knots[index + 2] : knots[index + 1];
                      return Spline.calcCatmullRom(v0, knots[index], knots[index + 1], v3, t);
                    }
                  default:
                    return v3();
                }
              }
              getPoints(num, index = SPLINE_WHOLE_INDEX) {
                if (num === 0) {
                  return [];
                }
                if (num === 1) {
                  const point = this.getPoint(0.0, index);
                  return [point];
                }
                const points = [];
                const deltaT = 1.0 / (num - 1.0);
                for (let i = 0; i < num; i++) {
                  const t = i * deltaT;
                  const point = this.getPoint(t, index);
                  points.push(point);
                }
                return points;
              }
              getSegments() {
                const count = this._knots.length;
                switch (this._mode) {
                  case SplineMode.LINEAR:
                  case SplineMode.CATMULL_ROM:
                    if (count < 2) {
                      warnID(14300);
                      return 0;
                    }
                    return count - 1;
                  case SplineMode.BEZIER:
                    if (count < 4 || count % 4 !== 0) {
                      warnID(14301);
                      return 0;
                    }
                    return count / 4;
                  default:
                    assertID(false, 16407);
                    return 0;
                }
              }
              static calcLinear(v0, v1, t) {
                const result = new Vec3();
                vec3MultiplyScalar(_v0, v0, 1.0 - t);
                vec3MultiplyScalar(_v1, v1, t);
                vec3Add(result, _v0, _v1);
                return result;
              }
              static calcBezier(v0, v1, v2, v3, t) {
                const result = new Vec3();
                const s = 1.0 - t;
                vec3MultiplyScalar(_v0, v0, s * s * s);
                vec3MultiplyScalar(_v1, v1, 3.0 * t * s * s);
                vec3MultiplyScalar(_v2, v2, 3.0 * t * t * s);
                vec3MultiplyScalar(_v3, v3, t * t * t);
                vec3Add(_v0, _v0, _v1);
                vec3Add(_v2, _v2, _v3);
                vec3Add(result, _v0, _v2);
                return result;
              }
              static calcCatmullRom(v0, v1, v2, v3, t) {
                const result = new Vec3();
                const t2 = t * t;
                const t3 = t2 * t;
                vec3MultiplyScalar(_v0, v0, -0.5 * t3 + t2 - 0.5 * t);
                vec3MultiplyScalar(_v1, v1, 1.5 * t3 - 2.5 * t2 + 1.0);
                vec3MultiplyScalar(_v2, v2, -1.5 * t3 + 2.0 * t2 + 0.5 * t);
                vec3MultiplyScalar(_v3, v3, 0.5 * t3 - 0.5 * t2);
                vec3Add(_v0, _v0, _v1);
                vec3Add(_v2, _v2, _v3);
                vec3Add(result, _v0, _v2);
                return result;
              }
            } exports("b5", Spline);

            let ERaycastMode; exports("H", ERaycastMode);
            (function (ERaycastMode) {
              ERaycastMode[ERaycastMode["ALL"] = 0] = "ALL";
              ERaycastMode[ERaycastMode["CLOSEST"] = 1] = "CLOSEST";
              ERaycastMode[ERaycastMode["ANY"] = 2] = "ANY";
            })(ERaycastMode || (exports("H", ERaycastMode = {})));

            replaceProperty(intersect, 'intersect', [{
              name: 'ray_aabb',
              newName: 'rayAABB'
            }, {
              name: 'ray_plane',
              newName: 'rayPlane'
            }, {
              name: 'ray_triangle',
              newName: 'rayTriangle'
            }, {
              name: 'ray_sphere',
              newName: 'raySphere'
            }, {
              name: 'ray_obb',
              newName: 'rayOBB'
            }, {
              name: 'ray_capsule',
              newName: 'rayCapsule'
            }, {
              name: 'ray_subMesh',
              newName: 'raySubMesh'
            }, {
              name: 'ray_mesh',
              newName: 'rayMesh'
            }, {
              name: 'ray_model',
              newName: 'rayModel'
            }, {
              name: 'line_plane',
              newName: 'linePlane'
            }, {
              name: 'line_triangle',
              newName: 'lineTriangle'
            }, {
              name: 'line_aabb',
              newName: 'lineAABB'
            }, {
              name: 'line_obb',
              newName: 'lineOBB'
            }, {
              name: 'line_sphere',
              newName: 'lineSphere'
            }, {
              name: 'aabb_aabb',
              newName: 'aabbWithAABB'
            }, {
              name: 'aabb_obb',
              newName: 'aabbWithOBB'
            }, {
              name: 'aabb_plane',
              newName: 'aabbPlane'
            }, {
              name: 'aabb_frustum',
              newName: 'aabbFrustum'
            }, {
              name: 'aabbFrustum_accurate',
              newName: 'aabbFrustumAccurate'
            }, {
              name: 'obb_point',
              newName: 'obbPoint'
            }, {
              name: 'obb_plane',
              newName: 'obbPlane'
            }, {
              name: 'obb_frustum',
              newName: 'obbFrustum'
            }, {
              name: 'obbFrustum_accurate',
              newName: 'obbFrustumAccurate'
            }, {
              name: 'obb_obb',
              newName: 'obbWithOBB'
            }, {
              name: 'obb_capsule',
              newName: 'obbCapsule'
            }, {
              name: 'sphere_plane',
              newName: 'spherePlane'
            }, {
              name: 'sphere_frustum',
              newName: 'sphereFrustum'
            }, {
              name: 'sphereFrustum_accurate',
              newName: 'sphereFrustumAccurate'
            }, {
              name: 'sphere_sphere',
              newName: 'sphereWithSphere'
            }, {
              name: 'sphere_aabb',
              newName: 'sphereAABB'
            }, {
              name: 'sphere_obb',
              newName: 'sphereOBB'
            }, {
              name: 'sphere_capsule',
              newName: 'sphereCapsule'
            }, {
              name: 'capsule_capsule',
              newName: 'capsuleWithCapsule'
            }]);
            function deprecatedClassMessage(oldClassName, newClassName) {
              warn(`${oldClassName} is deprecated, please use ${newClassName} instead.`);
            }
            class line extends Line {
              constructor() {
                super();
                deprecatedClassMessage('line', 'Line');
              }
            }
            class plane extends Plane {
              constructor() {
                super();
                deprecatedClassMessage('plane', 'Plane');
              }
            }
            class ray extends Ray {
              constructor() {
                super();
                deprecatedClassMessage('ray', 'Ray');
              }
            }
            class triangle extends Triangle {
              constructor() {
                super();
                deprecatedClassMessage('triangle', 'Triangle');
              }
            }
            class sphere extends Sphere {
              constructor() {
                super();
                deprecatedClassMessage('sphere', 'Sphere');
              }
            }
            class aabb extends AABB {
              constructor() {
                super();
                deprecatedClassMessage('aabb', 'AABB');
              }
            }
            class obb extends OBB {
              constructor() {
                super();
                deprecatedClassMessage('obb', 'OBB');
              }
            }
            class capsule extends Capsule {
              constructor() {
                super();
                deprecatedClassMessage('capsule', 'Capsule');
              }
            }
            class frustum extends Frustum {
              constructor() {
                super();
                deprecatedClassMessage('frustum', 'Frustum');
              }
            }

            var geometry = /*#__PURE__*/Object.freeze({
                __proto__: null,
                AABB: AABB,
                AnimationCurve: AnimationCurve,
                Capsule: Capsule,
                get ERaycastMode () { return ERaycastMode; },
                Frustum: Frustum,
                Keyframe: Keyframe,
                Line: Line,
                OBB: OBB,
                OptimizedKey: OptimizedKey,
                Plane: Plane,
                Ray: Ray,
                Sphere: Sphere,
                Spline: Spline,
                get SplineMode () { return SplineMode; },
                Triangle: Triangle,
                get WrapModeMask () { return WrapModeMask; },
                aabb: aabb,
                capsule: capsule,
                constructLegacyCurveAndConvert: constructLegacyCurveAndConvert,
                distance: distance,
                enums: ShapeType$1,
                evalOptCurve: evalOptCurve,
                frustum: frustum,
                intersect: intersect,
                line: line,
                obb: obb,
                plane: plane,
                ray: ray,
                sphere: sphere,
                triangle: triangle
            });
            exports("ad", geometry);

            let SystemPriority; exports("aW", SystemPriority);
            (function (SystemPriority) {
              SystemPriority[SystemPriority["LOW"] = 0] = "LOW";
              SystemPriority[SystemPriority["MEDIUM"] = 100] = "MEDIUM";
              SystemPriority[SystemPriority["HIGH"] = 200] = "HIGH";
              SystemPriority[SystemPriority["SCHEDULER"] = 2147483648] = "SCHEDULER";
            })(SystemPriority || (exports("aW", SystemPriority = {})));
            class System {
              constructor() {
                this._id = '';
                this._priority = 0;
                this._executeInEditMode = false;
              }
              set priority(value) {
                this._priority = value;
              }
              get priority() {
                return this._priority;
              }
              set id(id) {
                this._id = id;
              }
              get id() {
                return this._id;
              }
              static sortByPriority(a, b) {
                if (a._priority < b._priority) {
                  return 1;
                } else if (a._priority > b.priority) {
                  return -1;
                } else {
                  return 0;
                }
              }
              init() {}
              update(dt) {}
              postUpdate(dt) {}
              destroy() {}
            } exports("S", System);
            System.Priority = Enum({
              LOW: SystemPriority.LOW,
              MEDIUM: SystemPriority.MEDIUM,
              HIGH: SystemPriority.HIGH,
              SCHEDULER: SystemPriority.SCHEDULER
            });

            const MAX_POOL_SIZE = 20;
            const idGenerator = new IDGenerator('Scheduler');
            class ListEntry {
              static get(target, priority, paused, markedForDeletion) {
                let result = ListEntry._listEntries.pop();
                if (result) {
                  result.target = target;
                  result.priority = priority;
                  result.paused = paused;
                  result.markedForDeletion = markedForDeletion;
                } else {
                  result = new ListEntry(target, priority, paused, markedForDeletion);
                }
                return result;
              }
              static put(entry) {
                if (ListEntry._listEntries.length < MAX_POOL_SIZE) {
                  entry.target = null;
                  ListEntry._listEntries.push(entry);
                }
              }
              constructor(target, priority, paused, markedForDeletion) {
                this.target = undefined;
                this.priority = undefined;
                this.paused = undefined;
                this.markedForDeletion = undefined;
                this.target = target;
                this.priority = priority;
                this.paused = paused;
                this.markedForDeletion = markedForDeletion;
              }
            }
            ListEntry._listEntries = [];
            class HashUpdateEntry {
              static get(list, entry, target, callback) {
                let result = HashUpdateEntry._hashUpdateEntries.pop();
                if (result) {
                  result.list = list;
                  result.entry = entry;
                  result.target = target;
                  result.callback = callback;
                } else {
                  result = new HashUpdateEntry(list, entry, target, callback);
                }
                return result;
              }
              static put(entry) {
                if (HashUpdateEntry._hashUpdateEntries.length < MAX_POOL_SIZE) {
                  entry.list = entry.entry = entry.target = entry.callback = null;
                  HashUpdateEntry._hashUpdateEntries.push(entry);
                }
              }
              constructor(list, entry, target, callback) {
                this.list = undefined;
                this.entry = undefined;
                this.target = undefined;
                this.callback = undefined;
                this.list = list;
                this.entry = entry;
                this.target = target;
                this.callback = callback;
              }
            }
            HashUpdateEntry._hashUpdateEntries = [];
            class HashTimerEntry {
              static get(timers, target, timerIndex, currentTimer, currentTimerSalvaged, paused) {
                let result = HashTimerEntry._hashTimerEntries.pop();
                if (result) {
                  result.timers = timers;
                  result.target = target;
                  result.timerIndex = timerIndex;
                  result.currentTimer = currentTimer;
                  result.currentTimerSalvaged = currentTimerSalvaged;
                  result.paused = paused;
                } else {
                  result = new HashTimerEntry(timers, target, timerIndex, currentTimer, currentTimerSalvaged, paused);
                }
                return result;
              }
              static put(entry) {
                if (HashTimerEntry._hashTimerEntries.length < MAX_POOL_SIZE) {
                  entry.timers = entry.target = entry.currentTimer = null;
                  HashTimerEntry._hashTimerEntries.push(entry);
                }
              }
              constructor(timers, target, timerIndex, currentTimer, currentTimerSalvaged, paused) {
                this.timers = undefined;
                this.target = undefined;
                this.timerIndex = undefined;
                this.currentTimer = undefined;
                this.currentTimerSalvaged = undefined;
                this.paused = undefined;
                this.timers = timers;
                this.target = target;
                this.timerIndex = timerIndex;
                this.currentTimer = currentTimer;
                this.currentTimerSalvaged = currentTimerSalvaged;
                this.paused = paused;
              }
            }
            HashTimerEntry._hashTimerEntries = [];
            class CallbackTimer {
              static get() {
                return CallbackTimer._timers.pop() || new CallbackTimer();
              }
              static put(timer) {
                if (CallbackTimer._timers.length < MAX_POOL_SIZE && !timer._lock) {
                  timer._scheduler = timer._target = timer._callback = null;
                  CallbackTimer._timers.push(timer);
                }
              }
              constructor() {
                this._lock = undefined;
                this._scheduler = undefined;
                this._elapsed = undefined;
                this._runForever = undefined;
                this._useDelay = undefined;
                this._timesExecuted = undefined;
                this._repeat = undefined;
                this._delay = undefined;
                this._interval = undefined;
                this._target = undefined;
                this._callback = undefined;
                this._lock = false;
                this._scheduler = null;
                this._elapsed = -1;
                this._runForever = false;
                this._useDelay = false;
                this._timesExecuted = 0;
                this._repeat = 0;
                this._delay = 0;
                this._interval = 0;
                this._target = null;
              }
              initWithCallback(scheduler, callback, target, seconds, repeat, delay) {
                this._lock = false;
                this._scheduler = scheduler;
                this._target = target;
                this._callback = callback;
                this._timesExecuted = 0;
                this._elapsed = -1;
                this._interval = seconds;
                this._delay = delay;
                this._useDelay = this._delay > 0;
                this._repeat = repeat;
                this._runForever = this._repeat === legacyCC.macro.REPEAT_FOREVER;
                return true;
              }
              getInterval() {
                return this._interval;
              }
              setInterval(interval) {
                this._interval = interval;
              }
              update(dt) {
                if (this._elapsed === -1) {
                  this._elapsed = 0;
                  this._timesExecuted = 0;
                } else {
                  this._elapsed += dt;
                  if (this._runForever && !this._useDelay) {
                    if (this._elapsed >= this._interval) {
                      this.trigger();
                      this._elapsed = 0;
                    }
                  } else {
                    if (this._useDelay) {
                      if (this._elapsed >= this._delay) {
                        this.trigger();
                        this._elapsed -= this._delay;
                        this._timesExecuted += 1;
                        this._useDelay = false;
                      }
                    } else if (this._elapsed >= this._interval) {
                      this.trigger();
                      this._elapsed = 0;
                      this._timesExecuted += 1;
                    }
                    if (this._callback && !this._runForever && this._timesExecuted > this._repeat) {
                      this.cancel();
                    }
                  }
                }
              }
              getCallback() {
                return this._callback;
              }
              trigger() {
                if (this._target && this._callback) {
                  this._lock = true;
                  this._callback.call(this._target, this._elapsed);
                  this._lock = false;
                }
              }
              cancel() {
                if (this._scheduler && this._callback && this._target) {
                  this._scheduler.unscheduleForTimer(this, this._target);
                }
              }
            }
            CallbackTimer._timers = [];
            class Scheduler extends System {
              static enableForTarget(target) {
                let found = false;
                if (target.uuid) {
                  found = true;
                } else if (target.id) {
                  found = true;
                }
                if (!found) {
                  target.id = idGenerator.getNewId();
                }
              }
              constructor() {
                super();
                this._timeScale = undefined;
                this._updatesNegList = undefined;
                this._updates0List = undefined;
                this._updatesPosList = undefined;
                this._hashForUpdates = undefined;
                this._hashForTimers = undefined;
                this._currentTarget = undefined;
                this._currentTargetSalvaged = undefined;
                this._updateHashLocked = undefined;
                this._arrayForTimers = undefined;
                this._timeScale = 1.0;
                this._updatesNegList = [];
                this._updates0List = [];
                this._updatesPosList = [];
                this._hashForUpdates = createMap(true);
                this._hashForTimers = createMap(true);
                this._currentTarget = null;
                this._currentTargetSalvaged = false;
                this._updateHashLocked = false;
                this._arrayForTimers = [];
              }
              setTimeScale(timeScale) {
                this._timeScale = timeScale;
              }
              getTimeScale() {
                return this._timeScale;
              }
              update(dt) {
                this._updateHashLocked = true;
                if (this._timeScale !== 1) {
                  dt *= this._timeScale;
                }
                let i;
                let list;
                let len;
                let entry;
                for (i = 0, list = this._updatesNegList, len = list.length; i < len; i++) {
                  entry = list[i];
                  if (!entry.paused && !entry.markedForDeletion && entry.target) {
                    entry.target.update == null ? undefined : entry.target.update(dt);
                  }
                }
                for (i = 0, list = this._updates0List, len = list.length; i < len; i++) {
                  entry = list[i];
                  if (!entry.paused && !entry.markedForDeletion && entry.target) {
                    entry.target.update == null ? undefined : entry.target.update(dt);
                  }
                }
                for (i = 0, list = this._updatesPosList, len = list.length; i < len; i++) {
                  entry = list[i];
                  if (!entry.paused && !entry.markedForDeletion && entry.target) {
                    entry.target.update == null ? undefined : entry.target.update(dt);
                  }
                }
                let elt;
                const arr = this._arrayForTimers;
                for (i = 0; i < arr.length; i++) {
                  var _this$_currentTarget$;
                  elt = arr[i];
                  this._currentTarget = elt;
                  this._currentTargetSalvaged = false;
                  if (!elt.paused && elt.timers) {
                    for (elt.timerIndex = 0; elt.timerIndex < elt.timers.length; ++elt.timerIndex) {
                      elt.currentTimer = elt.timers[elt.timerIndex];
                      elt.currentTimerSalvaged = false;
                      elt.currentTimer.update(dt);
                      elt.currentTimer = null;
                    }
                  }
                  if (this._currentTargetSalvaged && ((_this$_currentTarget$ = this._currentTarget.timers) == null ? undefined : _this$_currentTarget$.length) === 0) {
                    this._removeHashElement(this._currentTarget);
                    --i;
                  }
                }
                for (i = 0, list = this._updatesNegList; i < list.length;) {
                  entry = list[i];
                  if (entry.markedForDeletion) {
                    this._removeUpdateFromHash(entry);
                  } else {
                    i++;
                  }
                }
                for (i = 0, list = this._updates0List; i < list.length;) {
                  entry = list[i];
                  if (entry.markedForDeletion) {
                    this._removeUpdateFromHash(entry);
                  } else {
                    i++;
                  }
                }
                for (i = 0, list = this._updatesPosList; i < list.length;) {
                  entry = list[i];
                  if (entry.markedForDeletion) {
                    this._removeUpdateFromHash(entry);
                  } else {
                    i++;
                  }
                }
                this._updateHashLocked = false;
                this._currentTarget = null;
              }
              schedule(callbackTmp, targetTmp, interval, repeat, delay, paused) {
                var _repeat, _delay;
                let callback;
                let target;
                if (typeof callbackTmp !== 'function') {
                  warnID(1514);
                  callback = targetTmp;
                  target = callbackTmp;
                } else {
                  callback = callbackTmp;
                  target = targetTmp;
                }
                if (arguments.length === 3 || arguments.length === 4 || arguments.length === 5) {
                  paused = !!repeat;
                  repeat = legacyCC.macro.REPEAT_FOREVER;
                  delay = 0;
                }
                assertID(Boolean(target), 1502);
                const targetId = target.uuid || target.id;
                if (!targetId) {
                  errorID(1510);
                  return;
                }
                let element = this._hashForTimers[targetId];
                if (!element) {
                  element = HashTimerEntry.get(null, target, 0, null, false, Boolean(paused));
                  this._arrayForTimers.push(element);
                  this._hashForTimers[targetId] = element;
                } else if (element.paused !== paused) {
                  warnID(1511);
                }
                let timer;
                let i;
                if (element.timers == null) {
                  element.timers = [];
                } else {
                  for (i = 0; i < element.timers.length; ++i) {
                    timer = element.timers[i];
                    if (timer && callback === timer.getCallback()) {
                      logID(1507, timer.getInterval(), interval);
                      timer.setInterval(interval);
                      return;
                    }
                  }
                }
                timer = CallbackTimer.get();
                timer.initWithCallback(this, callback, target, interval, (_repeat = repeat) !== null && _repeat !== undefined ? _repeat : 0, (_delay = delay) !== null && _delay !== undefined ? _delay : 0);
                element.timers.push(timer);
                if (this._currentTarget === element && this._currentTargetSalvaged) {
                  this._currentTargetSalvaged = false;
                }
              }
              scheduleUpdate(target, priority, paused) {
                const targetId = target.uuid || target.id;
                if (!targetId) {
                  errorID(1510);
                  return;
                }
                const hashElement = this._hashForUpdates[targetId];
                if (hashElement && hashElement.entry) {
                  if (hashElement.entry.priority !== priority) {
                    if (this._updateHashLocked) {
                      logID(1506);
                      hashElement.entry.markedForDeletion = false;
                      hashElement.entry.paused = paused;
                      return;
                    } else {
                      this.unscheduleUpdate(target);
                    }
                  } else {
                    hashElement.entry.markedForDeletion = false;
                    hashElement.entry.paused = paused;
                    return;
                  }
                }
                const listElement = ListEntry.get(target, priority, paused, false);
                let ppList;
                if (priority === 0) {
                  ppList = this._updates0List;
                  this._appendIn(ppList, listElement);
                } else {
                  ppList = priority < 0 ? this._updatesNegList : this._updatesPosList;
                  this._priorityIn(ppList, listElement, priority);
                }
                this._hashForUpdates[targetId] = HashUpdateEntry.get(ppList, listElement, target, null);
              }
              unschedule(callback, target) {
                if (!target || !callback) {
                  return;
                }
                const targetId = target.uuid || target.id;
                if (!targetId) {
                  errorID(1510);
                  return;
                }
                const element = this._hashForTimers[targetId];
                if (element) {
                  const timers = element.timers;
                  if (!timers) {
                    return;
                  }
                  for (let i = 0, li = timers.length; i < li; i++) {
                    const timer = timers[i];
                    if (callback === timer.getCallback()) {
                      if (timer === element.currentTimer && !element.currentTimerSalvaged) {
                        element.currentTimerSalvaged = true;
                      }
                      timers.splice(i, 1);
                      CallbackTimer.put(timer);
                      if (element.timerIndex >= i) {
                        element.timerIndex--;
                      }
                      if (timers.length === 0) {
                        if (this._currentTarget === element) {
                          this._currentTargetSalvaged = true;
                        } else {
                          this._removeHashElement(element);
                        }
                      }
                      return;
                    }
                  }
                }
              }
              unscheduleForTimer(timerToUnschedule, target) {
                const targetId = target.uuid || target.id;
                const element = this._hashForTimers[targetId];
                const timers = element.timers;
                if (!timers || timers.length === 0) {
                  return;
                }
                for (let i = timers.length - 1; i >= 0; i--) {
                  const timer = timers[i];
                  if (timer === timerToUnschedule) {
                    timers.splice(i, 1);
                    CallbackTimer.put(timer);
                    if (element.timerIndex >= i) {
                      element.timerIndex--;
                    }
                    if (timers.length === 0) {
                      this._currentTargetSalvaged = true;
                    }
                    return;
                  }
                }
              }
              unscheduleUpdate(target) {
                if (!target) {
                  return;
                }
                const targetId = target.uuid || target.id;
                if (!targetId) {
                  errorID(1510);
                  return;
                }
                const element = this._hashForUpdates[targetId];
                if (element != null && element.entry) {
                  if (this._updateHashLocked) {
                    element.entry.markedForDeletion = true;
                  } else {
                    this._removeUpdateFromHash(element.entry);
                  }
                }
              }
              unscheduleAllForTarget(target) {
                if (!target) {
                  return;
                }
                const targetId = target.uuid || target.id;
                if (!targetId) {
                  errorID(1510);
                  return;
                }
                const element = this._hashForTimers[targetId];
                if (element != null && element.timers) {
                  const timers = element.timers;
                  if (element.currentTimer && timers.indexOf(element.currentTimer) > -1 && !element.currentTimerSalvaged) {
                    element.currentTimerSalvaged = true;
                  }
                  for (let i = 0, l = timers.length; i < l; i++) {
                    CallbackTimer.put(timers[i]);
                  }
                  timers.length = 0;
                  if (this._currentTarget === element) {
                    this._currentTargetSalvaged = true;
                  } else {
                    this._removeHashElement(element);
                  }
                }
                this.unscheduleUpdate(target);
              }
              unscheduleAll() {
                this.unscheduleAllWithMinPriority(SystemPriority.SCHEDULER);
              }
              unscheduleAllWithMinPriority(minPriority) {
                let i;
                let element;
                const arr = this._arrayForTimers;
                for (i = arr.length - 1; i >= 0; i--) {
                  element = arr[i];
                  if (element.target) {
                    this.unscheduleAllForTarget(element.target);
                  }
                }
                let entry;
                let temp_length = 0;
                if (minPriority < 0) {
                  for (i = 0; i < this._updatesNegList.length;) {
                    var _entry;
                    temp_length = this._updatesNegList.length;
                    entry = this._updatesNegList[i];
                    if ((_entry = entry) != null && _entry.target && entry.priority >= minPriority) {
                      this.unscheduleUpdate(entry.target);
                    }
                    if (temp_length === this._updatesNegList.length) {
                      i++;
                    }
                  }
                }
                if (minPriority <= 0) {
                  for (i = 0; i < this._updates0List.length;) {
                    var _entry2;
                    temp_length = this._updates0List.length;
                    entry = this._updates0List[i];
                    if ((_entry2 = entry) != null && _entry2.target) {
                      this.unscheduleUpdate(entry.target);
                    }
                    if (temp_length === this._updates0List.length) {
                      i++;
                    }
                  }
                }
                for (i = 0; i < this._updatesPosList.length;) {
                  var _entry3;
                  temp_length = this._updatesPosList.length;
                  entry = this._updatesPosList[i];
                  if ((_entry3 = entry) != null && _entry3.target && entry.priority >= minPriority) {
                    this.unscheduleUpdate(entry.target);
                  }
                  if (temp_length === this._updatesPosList.length) {
                    i++;
                  }
                }
              }
              isScheduled(callback, target) {
                assertID(Boolean(callback), 1508);
                assertID(Boolean(target), 1509);
                const targetId = target.uuid || target.id;
                if (!targetId) {
                  errorID(1510);
                  return false;
                }
                const element = this._hashForTimers[targetId];
                if (!element) {
                  return false;
                }
                if (element.timers == null) {
                  return false;
                } else {
                  const timers = element.timers;
                  for (let i = 0; i < timers.length; ++i) {
                    const timer = timers[i];
                    if (callback === timer.getCallback()) {
                      return true;
                    }
                  }
                  return false;
                }
              }
              pauseAllTargets() {
                return this.pauseAllTargetsWithMinPriority(SystemPriority.SCHEDULER);
              }
              pauseAllTargetsWithMinPriority(minPriority) {
                const idsWithSelectors = [];
                let element;
                const locArrayForTimers = this._arrayForTimers;
                let i;
                let li;
                for (i = 0, li = locArrayForTimers.length; i < li; i++) {
                  var _element;
                  element = locArrayForTimers[i];
                  if ((_element = element) != null && _element.target) {
                    element.paused = true;
                    idsWithSelectors.push(element.target);
                  }
                }
                let entry;
                if (minPriority < 0) {
                  for (i = 0; i < this._updatesNegList.length; i++) {
                    var _entry4;
                    entry = this._updatesNegList[i];
                    if ((_entry4 = entry) != null && _entry4.target) {
                      if (entry.priority >= minPriority) {
                        entry.paused = true;
                        idsWithSelectors.push(entry.target);
                      }
                    }
                  }
                }
                if (minPriority <= 0) {
                  for (i = 0; i < this._updates0List.length; i++) {
                    var _entry5;
                    entry = this._updates0List[i];
                    if ((_entry5 = entry) != null && _entry5.target) {
                      entry.paused = true;
                      idsWithSelectors.push(entry.target);
                    }
                  }
                }
                for (i = 0; i < this._updatesPosList.length; i++) {
                  var _entry6;
                  entry = this._updatesPosList[i];
                  if ((_entry6 = entry) != null && _entry6.target) {
                    if (entry.priority >= minPriority) {
                      entry.paused = true;
                      idsWithSelectors.push(entry.target);
                    }
                  }
                }
                return idsWithSelectors;
              }
              resumeTargets(targetsToResume) {
                if (!targetsToResume) {
                  return;
                }
                for (let i = 0; i < targetsToResume.length; i++) {
                  this.resumeTarget(targetsToResume[i]);
                }
              }
              pauseTarget(target) {
                assertID(Boolean(target), 1503);
                const targetId = target.uuid || target.id;
                if (!targetId) {
                  errorID(1510);
                  return;
                }
                const element = this._hashForTimers[targetId];
                if (element) {
                  element.paused = true;
                }
                const elementUpdate = this._hashForUpdates[targetId];
                if (elementUpdate != null && elementUpdate.entry) {
                  elementUpdate.entry.paused = true;
                }
              }
              resumeTarget(target) {
                assertID(Boolean(target), 1504);
                const targetId = target.uuid || target.id;
                if (!targetId) {
                  errorID(1510);
                  return;
                }
                const element = this._hashForTimers[targetId];
                if (element) {
                  element.paused = false;
                }
                const elementUpdate = this._hashForUpdates[targetId];
                if (elementUpdate != null && elementUpdate.entry) {
                  elementUpdate.entry.paused = false;
                }
              }
              isTargetPaused(target) {
                assertID(Boolean(target), 1505);
                const targetId = target.uuid || target.id;
                if (!targetId) {
                  errorID(1510);
                  return false;
                }
                const element = this._hashForTimers[targetId];
                if (element) {
                  return element.paused;
                }
                const elementUpdate = this._hashForUpdates[targetId];
                if (elementUpdate != null && elementUpdate.entry) {
                  return elementUpdate.entry.paused;
                }
                return false;
              }
              _removeHashElement(element) {
                if (!element.target) {
                  return;
                }
                const targetId = element.target.uuid || element.target.id;
                if (typeof targetId === 'undefined') {
                  return;
                }
                delete this._hashForTimers[targetId];
                const arr = this._arrayForTimers;
                for (let i = 0, l = arr.length; i < l; i++) {
                  if (arr[i] === element) {
                    arr.splice(i, 1);
                    break;
                  }
                }
                HashTimerEntry.put(element);
              }
              _removeUpdateFromHash(entry) {
                if (!entry.target) {
                  return;
                }
                const targetId = entry.target.uuid || entry.target.id;
                if (typeof targetId === 'undefined') {
                  return;
                }
                const element = this._hashForUpdates[targetId];
                if (element) {
                  const list = element.list;
                  const listEntry = element.entry;
                  if (list) {
                    for (let i = 0, l = list.length; i < l; i++) {
                      if (list[i] === listEntry) {
                        list.splice(i, 1);
                        break;
                      }
                    }
                  }
                  delete this._hashForUpdates[targetId];
                  if (listEntry) {
                    ListEntry.put(listEntry);
                  }
                  HashUpdateEntry.put(element);
                }
              }
              _priorityIn(ppList, listElement, priority) {
                for (let i = 0; i < ppList.length; i++) {
                  if (priority < ppList[i].priority) {
                    ppList.splice(i, 0, listElement);
                    return;
                  }
                }
                ppList.push(listElement);
              }
              _appendIn(ppList, listElement) {
                ppList.push(listElement);
              }
            } exports("a2", Scheduler);
            Scheduler.ID = 'scheduler';
            legacyCC.Scheduler = Scheduler;

            const vmath = {};
            replaceProperty(vmath, 'vmath', [{
              name: 'vec2',
              newName: 'Vec2',
              target: math,
              targetName: 'math'
            }, {
              name: 'vec3',
              newName: 'Vec3',
              target: math,
              targetName: 'math'
            }, {
              name: 'vec4',
              newName: 'Vec4',
              target: math,
              targetName: 'math'
            }, {
              name: 'quat',
              newName: 'Quat',
              target: math,
              targetName: 'math'
            }, {
              name: 'mat3',
              newName: 'Mat3',
              target: math,
              targetName: 'math'
            }, {
              name: 'mat4',
              newName: 'Mat4',
              target: math,
              targetName: 'math'
            }, {
              name: 'color4',
              newName: 'Color',
              target: math,
              targetName: 'math'
            }, {
              name: 'rect',
              newName: 'Rect',
              target: math,
              targetName: 'math'
            }, {
              name: 'approx',
              newName: 'approx',
              target: math,
              targetName: 'math'
            }, {
              name: 'EPSILON',
              newName: 'EPSILON',
              target: math,
              targetName: 'math'
            }, {
              name: 'equals',
              newName: 'equals',
              target: math,
              targetName: 'math'
            }, {
              name: 'clamp',
              newName: 'clamp',
              target: math,
              targetName: 'math'
            }, {
              name: 'clamp01',
              newName: 'clamp01',
              target: math,
              targetName: 'math'
            }, {
              name: 'lerp',
              newName: 'lerp',
              target: math,
              targetName: 'math'
            }, {
              name: 'toRadian',
              newName: 'toRadian',
              target: math,
              targetName: 'math'
            }, {
              name: 'toDegree',
              newName: 'toDegree',
              target: math,
              targetName: 'math'
            }, {
              name: 'random',
              newName: 'random',
              target: math,
              targetName: 'math'
            }, {
              name: 'randomRange',
              newName: 'randomRange',
              target: math,
              targetName: 'math'
            }, {
              name: 'randomRangeInt',
              newName: 'randomRangeInt',
              target: math,
              targetName: 'math'
            }, {
              name: 'pseudoRandom',
              newName: 'pseudoRandom',
              target: math,
              targetName: 'math'
            }, {
              name: 'pseudoRandomRangeInt',
              newName: 'pseudoRandomRangeInt',
              target: math,
              targetName: 'math'
            }, {
              name: 'nextPow2',
              newName: 'nextPow2',
              target: math,
              targetName: 'math'
            }, {
              name: 'repeat',
              newName: 'repeat',
              target: math,
              targetName: 'math'
            }, {
              name: 'pingPong',
              newName: 'pingPong',
              target: math,
              targetName: 'math'
            }, {
              name: 'inverseLerp',
              newName: 'inverseLerp',
              target: math,
              targetName: 'math'
            }]);
            legacyCC.vmath = vmath;
            replaceProperty(Scheduler.prototype, 'Scheduler.prototype', [{
              name: 'enableForTarget',
              newName: 'enableForTarget',
              target: Scheduler,
              targetName: 'Scheduler'
            }]);
            replaceProperty(Scheduler, 'Scheduler', [{
              name: 'PRIORITY_SYSTEM',
              newName: 'System.Priority.SCHEDULER',
              customGetter() {
                return SystemPriority.SCHEDULER;
              }
            }]);
            removeProperty(Scheduler, 'Scheduler', [{
              name: 'PRIORITY_NON_SYSTEM',
              suggest: 'Use enum` System.Priority` instead'
            }]);

            markAsWarning(js, 'js', [{
              name: 'js',
              suggest: `'js.js' is deprecated since v3.7.0, please access 'js' directly instead.`
            }]);

            legacyCC.easing = easing;

            legacyCC.math = math;
            legacyCC.geometry = geometry;

        })
    };
}));
