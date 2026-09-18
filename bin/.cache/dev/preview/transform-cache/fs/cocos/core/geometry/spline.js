System.register("q-bundled:///fs/cocos/core/geometry/spline.js", ["../math/index.js", "../platform/debug.js", "./enums.js", "../data/utils/asserts.js"], function (_export, _context) {
  "use strict";

  var clamp, v3, Vec3, assertID, warnID, ShapeType, assertsArrayIndex, vec3MultiplyScalar, vec3Add, SplineMode, SPLINE_WHOLE_INDEX, _v0, _v1, _v2, _v3, Spline;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
  function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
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
  _export("SplineMode", void 0);
  return {
    setters: [function (_mathIndexJs) {
      clamp = _mathIndexJs.clamp;
      v3 = _mathIndexJs.v3;
      Vec3 = _mathIndexJs.Vec3;
    }, function (_platformDebugJs) {
      assertID = _platformDebugJs.assertID;
      warnID = _platformDebugJs.warnID;
    }, function (_enumsJs) {
      ShapeType = _enumsJs.ShapeType;
    }, function (_dataUtilsAssertsJs) {
      assertsArrayIndex = _dataUtilsAssertsJs.assertsArrayIndex;
    }],
    execute: function () {
      vec3MultiplyScalar = Vec3.multiplyScalar;
      vec3Add = Vec3.add;
      (function (SplineMode) {
        SplineMode[SplineMode["LINEAR"] = 0] = "LINEAR";
        SplineMode[SplineMode["BEZIER"] = 1] = "BEZIER";
        SplineMode[SplineMode["CATMULL_ROM"] = 2] = "CATMULL_ROM";
      })(SplineMode || _export("SplineMode", SplineMode = {}));
      SPLINE_WHOLE_INDEX = 0xffffffff;
      _v0 = v3();
      _v1 = v3();
      _v2 = v3();
      _v3 = v3();
      /**
       * @en
       * Basic Geometry: Spline.
       * @zh
       * 基础几何：Spline。
       */
      _export("Spline", Spline = /*#__PURE__*/function () {
        function Spline(mode, knots) {
          if (mode === void 0) {
            mode = SplineMode.CATMULL_ROM;
          }
          if (knots === void 0) {
            knots = [];
          }
          this._type = void 0;
          this._knots = [];
          this._type = ShapeType.SHAPE_SPLINE;
          this._mode = mode;
          for (var i = 0; i < knots.length; i++) {
            this._knots[i] = v3(knots[i]);
          }
        }

        /**
         * @en
         * Creates a spline instance.
         * @zh
         * 创建一个 Spline 实例。
         * @param mode @en The mode to create the Spline instance. @zh 用于创建 Spline 实例的模式。
         * @param knots @en The knots to create the Spline instance. @zh 用于创建 Spline 实例的结点列表。
         * @returns @en The created Spline instance. @zh 创建出的 Spline 实例。
         */
        Spline.create = function create(mode, knots) {
          if (knots === void 0) {
            knots = [];
          }
          return new Spline(mode, knots);
        }

        /**
         * @en
         * Clones a Spline instance.
         * @zh
         * 克隆一个 Spline 实例。
         * @param s @en The Spline instance to be cloned. @zh 用于克隆的 Spline 实例。
         * @returns @en The cloned Spline instance. @zh 克隆出的 Spline 实例。
         */;
        Spline.clone = function clone(s) {
          return new Spline(s.mode, s.knots);
        }

        /**
         * @en
         * Copies the values of a Spline instance to another.
         * @zh
         * 拷贝一个 Spline 实例的值到另一个中。
         * @param out @en The target Spline instance to copy to. @zh 拷贝目标 Spline 实例。
         * @param s @en The source Spline instance to copy from. @zh 拷贝源 Spline 实例。
         * @returns @en The target Spline instance to copy to, same as the `out` parameter. @zh 拷贝目标 Spline 实例，值与 `out` 参数相同。
         */;
        Spline.copy = function copy(out, s) {
          out._mode = s.mode;
          out._knots.length = 0;
          var knots = s.knots;
          var length = knots.length;
          for (var i = 0; i < length; i++) {
            out._knots[i] = v3(knots[i]);
          }
          return out;
        }

        /**
         * @en
         * Gets the type of this Spline instance, always returns `ShapeType.SHAPE_SPLINE`.
         * @zh
         * 获取此 Spline 的类型，固定返回 `ShapeType.SHAPE_SPLINE`
         */;
        var _proto = Spline.prototype;
        /**
         * @en
         * Sets the mode and knots to this Spline instance.
         * @zh
         * 给当前 Spline 实例设置模式和结点。
         * @param mode @en The mode to be set to this Spline instance. @zh 要设置到当前 Spline 实例的模式。
         * @param knots @en The knots to be set to this spline instance. @zh 要设置到当前 Spline 实例的结点列表。
         */
        _proto.setModeAndKnots = function setModeAndKnots(mode, knots) {
          this._mode = mode;
          this._knots.length = 0;
          for (var i = 0; i < knots.length; i++) {
            this._knots[i] = v3(knots[i]);
          }
        }

        /**
         * @en
         * Clears all knots of this Spline instance.
         * @zh
         * 清空当前 Spline 实例的所有结点。
         */;
        _proto.clearKnots = function clearKnots() {
          this._knots.length = 0;
        }

        /**
         * @en
         * Gets the knot count of this Spline instance.
         * @zh
         * 获取当前 Spline 实例的结点数量。
         * @returns @en The knot count of this Spline instance. @zh 当前 Spline 实例的结点数量。
         */;
        _proto.getKnotCount = function getKnotCount() {
          return this._knots.length;
        }

        /**
         * @en
         * Adds a knot to this Spline instance.
         * @zh
         * 给当前 Spline 实例添加一个结点。
         * @param knot @en The knot to add to this Spline instance. @zh 要添加到当前 Spline 实例的结点。
         */;
        _proto.addKnot = function addKnot(knot) {
          this._knots.push(v3(knot));
        }

        /**
         * @en
         * Inserts a knot to the specified position of this Spline instance.
         * @zh
         * 插入一个结点到当前 Spline 实例的指定位置。
         * @param index @en The position of this Spline instance to be inserted. @zh 要插入到此 Spline 实例的位置。
         * @param knot @en The knot to be inserted. @zh 要插入的结点。
         */;
        _proto.insertKnot = function insertKnot(index, knot) {
          var item = v3(knot);
          if (index >= this._knots.length) {
            this._knots.push(item);
            return;
          }
          this._knots.splice(index, 0, item);
        }

        /**
         * @en
         * Removes a knot at the specified position of this Spline instance.
         * @zh
         * 移除当前 Spline 实例的指定位置的一个结点。
         * @param index
         */;
        _proto.removeKnot = function removeKnot(index) {
          assertsArrayIndex(this._knots, index);
          this._knots.splice(index, 1);
        }

        /**
         * @en
         * Sets a knot to the specified position of this Spline instance.
         * @zh
         * 为当前 Spline 实例的指定位置设置结点信息。
         * @param index @en The specified position of this Spline instance. @zh 要设置结点的指定位置。
         * @param knot @en The knot to be set to the specified position. @zh 要设置的结点。
         */;
        _proto.setKnot = function setKnot(index, knot) {
          assertsArrayIndex(this._knots, index);
          this._knots[index].set(knot);
        }

        /**
         * @en
         * Gets the knot of the specified position of this Spline instance.
         * @zh
         * 获取当前 Spline 实例指定位置的结点。
         * @param index @en The specified position of this Spline instance. @zh 要设置结点的指定位置。
         * @returns @en The knot of the specified position of this Spline instance. @zh 当前 Spline 实例指定位置的结点。
         */;
        _proto.getKnot = function getKnot(index) {
          assertsArrayIndex(this._knots, index);
          return this._knots[index];
        }

        /**
         * @en
         * Gets a point at t with repect to the `index` segment of curve or the whole curve.
         * @zh
         * 获取 t 处相对于某段或整条曲线的点。
         * @param t @en The factor with a range of [0.0, 1.0]. @zh 0.0 到 1.0 的因子。
         * @param index @en The knot index of this Spline instance, default value is the whole curve. @zh 当前 Spline 实例的某个结点索引，默认值为整条曲线。
         * @returns @en The point matches the input `t` factor and `index`. @zh 满足输入 `t` 参数和 `index` 参数的点。
         */;
        _proto.getPoint = function getPoint(t, index) {
          if (index === void 0) {
            index = SPLINE_WHOLE_INDEX;
          }
          t = clamp(t, 0.0, 1.0);
          var segments = this.getSegments();
          if (segments === 0) {
            return v3();
          }
          if (index === SPLINE_WHOLE_INDEX) {
            var deltaT = 1.0 / segments;
            index = Math.floor(t / deltaT);
            t = t % deltaT / deltaT;
          }
          var knots = this._knots;
          if (index >= segments) {
            return v3(knots[knots.length - 1]);
          }
          switch (this._mode) {
            case SplineMode.LINEAR:
              return Spline.calcLinear(knots[index], knots[index + 1], t);
            case SplineMode.BEZIER:
              {
                var start = index * 4;
                return Spline.calcBezier(knots[start], knots[start + 1], knots[start + 2], knots[start + 3], t);
              }
            case SplineMode.CATMULL_ROM:
              {
                var v0 = index > 0 ? knots[index - 1] : knots[index];
                var _v = index + 2 < knots.length ? knots[index + 2] : knots[index + 1];
                return Spline.calcCatmullRom(v0, knots[index], knots[index + 1], _v, t);
              }
            default:
              return v3();
          }
        }

        /**
         * @en
         * Gets points from 0 to 1 uniformly with repect to the `index` segment of curve or the whole curve.
         * @zh
         * 获取相对与某段或整条曲线上的 n 个数量的点信息。
         * @param num @en The count of points needed. @zh 需要的点的数量。
         * @param index @en The knot index of this Spline instance, default value is the whole curve. @zh 当前 Spline 实例的某个结点索引，默认值为整条曲线。
         * @returns @en The points with `num` size at the `index` segment or the whole curve. @zh 曲线某段或者整条曲线上的 `num` 个点。
         */;
        _proto.getPoints = function getPoints(num, index) {
          if (index === void 0) {
            index = SPLINE_WHOLE_INDEX;
          }
          if (num === 0) {
            return [];
          }
          if (num === 1) {
            var point = this.getPoint(0.0, index);
            return [point];
          }
          var points = [];
          var deltaT = 1.0 / (num - 1.0);
          for (var i = 0; i < num; i++) {
            var t = i * deltaT;
            var _point = this.getPoint(t, index);
            points.push(_point);
          }
          return points;
        }

        // eslint-disable-next-line consistent-return
        ;
        _proto.getSegments = function getSegments() {
          var count = this._knots.length;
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
        };
        Spline.calcLinear = function calcLinear(v0, v1, t) {
          var result = new Vec3();
          vec3MultiplyScalar(_v0, v0, 1.0 - t);
          vec3MultiplyScalar(_v1, v1, t);
          vec3Add(result, _v0, _v1);
          return result;
        };
        Spline.calcBezier = function calcBezier(v0, v1, v2, v3, t) {
          var result = new Vec3();
          var s = 1.0 - t;
          vec3MultiplyScalar(_v0, v0, s * s * s);
          vec3MultiplyScalar(_v1, v1, 3.0 * t * s * s);
          vec3MultiplyScalar(_v2, v2, 3.0 * t * t * s);
          vec3MultiplyScalar(_v3, v3, t * t * t);
          vec3Add(_v0, _v0, _v1);
          vec3Add(_v2, _v2, _v3);
          vec3Add(result, _v0, _v2);
          return result;
        };
        Spline.calcCatmullRom = function calcCatmullRom(v0, v1, v2, v3, t) {
          var result = new Vec3();
          var t2 = t * t;
          var t3 = t2 * t;
          vec3MultiplyScalar(_v0, v0, -0.5 * t3 + t2 - 0.5 * t);
          vec3MultiplyScalar(_v1, v1, 1.5 * t3 - 2.5 * t2 + 1.0);
          vec3MultiplyScalar(_v2, v2, -1.5 * t3 + 2.0 * t2 + 0.5 * t);
          vec3MultiplyScalar(_v3, v3, 0.5 * t3 - 0.5 * t2);
          vec3Add(_v0, _v0, _v1);
          vec3Add(_v2, _v2, _v3);
          vec3Add(result, _v0, _v2);
          return result;
        };
        _createClass(Spline, [{
          key: "type",
          get: function get() {
            return this._type;
          }

          /**
           * @en
           * Gets the mode of this Spline instance.
           * @zh
           * 获取当前 Spline 实例的模式。
           */
        }, {
          key: "mode",
          get: function get() {
            return this._mode;
          }

          /**
           * @en
           * Gets all knots of this Spline instance.
           * @zh
           * 获取当前 Spline 实例的所有结点。
           */
        }, {
          key: "knots",
          get: function get() {
            return this._knots;
          }
        }]);
        return Spline;
      }());
    }
  };
});