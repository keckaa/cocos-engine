System.register("q-bundled:///fs/cocos/core/math/vec4.js", ["../data/class.js", "../value-types/value-type.js", "./utils.js", "../global-exports.js"], function (_export, _context) {
  "use strict";

  var CCClass, ValueType, clamp, EPSILON, _random, legacyCC, abs, _max, _min, PI, sin, cos, atan2, sqrt, _ceil, _floor, _round, Vec4;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
  function _inheritsLoose(subClass, superClass) { subClass.prototype = Object.create(superClass.prototype); subClass.prototype.constructor = subClass; _setPrototypeOf(subClass, superClass); }
  function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); } /* eslint-disable @typescript-eslint/no-this-alias */ /*
                                                                                                                                                                                                                                                                  Copyright (c) 2016 Chukong Technologies Inc.
                                                                                                                                                                                                                                                                  Copyright (c) 2017-2023 Xiamen Yaji Software Co., Ltd.
                                                                                                                                                                                                                                                                 
                                                                                                                                                                                                                                                                  http://www.cocos.com
                                                                                                                                                                                                                                                                 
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
  function freezeVec4(x, y, z, w) {
    return Object.freeze(new Vec4(x, y, z, w));
  }

  /**
   * @en Representation of four-dimensional vectors.
   * @zh 四维向量。
   */

  function v4(x, y, z, w) {
    return new Vec4(x, y, z, w);
  }
  _export("v4", v4);
  return {
    setters: [function (_dataClassJs) {
      CCClass = _dataClassJs.CCClass;
    }, function (_valueTypesValueTypeJs) {
      ValueType = _valueTypesValueTypeJs.ValueType;
    }, function (_utilsJs) {
      clamp = _utilsJs.clamp;
      EPSILON = _utilsJs.EPSILON;
      _random = _utilsJs.random;
    }, function (_globalExportsJs) {
      legacyCC = _globalExportsJs.legacyCC;
    }],
    execute: function () {
      abs = Math.abs;
      _max = Math.max;
      _min = Math.min;
      PI = Math.PI;
      sin = Math.sin;
      cos = Math.cos;
      atan2 = Math.atan2;
      sqrt = Math.sqrt;
      _ceil = Math.ceil;
      _floor = Math.floor;
      _round = Math.round;
      _export("Vec4", Vec4 = /*#__PURE__*/function (_ValueType) {
        _inheritsLoose(Vec4, _ValueType);
        /**
         * @en Obtains a clone of the given vector object
         * @zh 获得指定向量的拷贝
         */
        Vec4.clone = function clone(a) {
          return new Vec4(a.x, a.y, a.z, a.w);
        }

        /**
         * @en Copy the target vector and save the results to out vector object
         * @zh 复制目标向量
         */;
        Vec4.copy = function copy(out, a) {
          out.x = a.x;
          out.y = a.y;
          out.z = a.z;
          out.w = a.w;
          return out;
        }

        /**
         * @en Sets the out vector with the given x, y, z and w values
         * @zh 设置向量值
         */;
        Vec4.set = function set(out, x, y, z, w) {
          out.x = x;
          out.y = y;
          out.z = z;
          out.w = w;
          return out;
        }

        /**
         * @en set value from color
         * @zh 从颜色值设置向量
         * @param out
         * @param color
         */;
        Vec4.fromColor = function fromColor(out, color) {
          out.x = color.r;
          out.y = color.g;
          out.z = color.b;
          out.w = color.a;
          return out;
        }

        /**
         * @en The angle between two vectors
         * @zh 两个向量之间的夹角
         */;
        Vec4.angle = function angle(a, b) {
          // use atan2 to get the sign of the angle correctly
          var dx = a.y * b.z - a.z * b.y;
          var dy = a.z * b.x - a.x * b.z;
          var dz = a.x * b.y - a.y * b.x;
          var dotVal = a.x * b.x + a.y * b.y + a.z * b.z;
          return atan2(sqrt(dx * dx + dy * dy + dz * dz), dotVal);
        }

        /**
         * @en Element-wise vector addition and save the results to out vector object
         * @zh 逐元素向量加法
         */;
        Vec4.add = function add(out, a, b) {
          out.x = a.x + b.x;
          out.y = a.y + b.y;
          out.z = a.z + b.z;
          out.w = a.w + b.w;
          return out;
        }

        /**
         * @en Element-wise vector subtraction and save the results to out vector object
         * @zh 逐元素向量减法
         */;
        Vec4.subtract = function subtract(out, a, b) {
          out.x = a.x - b.x;
          out.y = a.y - b.y;
          out.z = a.z - b.z;
          out.w = a.w - b.w;
          return out;
        }

        /**
         * @en Element-wise vector multiplication and save the results to out vector object
         * @zh 逐元素向量乘法
         */;
        Vec4.multiply = function multiply(out, a, b) {
          out.x = a.x * b.x;
          out.y = a.y * b.y;
          out.z = a.z * b.z;
          out.w = a.w * b.w;
          return out;
        }

        /**
         * @en Element-wise vector division and save the results to out vector object
         * @zh 逐元素向量除法
         */;
        Vec4.divide = function divide(out, a, b) {
          out.x = a.x / b.x;
          out.y = a.y / b.y;
          out.z = a.z / b.z;
          out.w = a.w / b.w;
          return out;
        }

        /**
         * @en Rounds up by elements of the vector and save the results to out vector object
         * @zh 逐元素向量向上取整
         */;
        Vec4.ceil = function ceil(out, a) {
          out.x = _ceil(a.x);
          out.y = _ceil(a.y);
          out.z = _ceil(a.z);
          out.w = _ceil(a.w);
          return out;
        }

        /**
         * @en Element-wise rounds down of the current vector and save the results to the out vector
         * @zh 逐元素向量向下取整
         */;
        Vec4.floor = function floor(out, a) {
          out.x = _floor(a.x);
          out.y = _floor(a.y);
          out.z = _floor(a.z);
          out.w = _floor(a.w);
          return out;
        }

        /**
         * @en Calculates the minimum values by elements of the vector and save the results to the out vector
         * @zh 逐元素向量最小值
         */;
        Vec4.min = function min(out, a, b) {
          out.x = _min(a.x, b.x);
          out.y = _min(a.y, b.y);
          out.z = _min(a.z, b.z);
          out.w = _min(a.w, b.w);
          return out;
        }

        /**
         * @en Calculates the maximum values by elements of the vector and save the results to the out vector
         * @zh 逐元素向量最大值
         */;
        Vec4.max = function max(out, a, b) {
          out.x = _max(a.x, b.x);
          out.y = _max(a.y, b.y);
          out.z = _max(a.z, b.z);
          out.w = _max(a.w, b.w);
          return out;
        }

        /**
         * @en Calculates element-wise round results and save to the out vector
         * @zh 逐元素向量四舍五入取整
         */;
        Vec4.round = function round(out, a) {
          out.x = _round(a.x);
          out.y = _round(a.y);
          out.z = _round(a.z);
          out.w = _round(a.w);
          return out;
        }

        /**
         * @en Vector scalar multiplication and save the results to out vector object
         * @zh 向量标量乘法
         */;
        Vec4.multiplyScalar = function multiplyScalar(out, a, b) {
          out.x = a.x * b;
          out.y = a.y * b;
          out.z = a.z * b;
          out.w = a.w * b;
          return out;
        }

        /**
         * @en Element-wise multiplication and addition with the equation: a + b * scale
         * @zh 逐元素向量乘加: A + B * scale
         */;
        Vec4.scaleAndAdd = function scaleAndAdd(out, a, b, scale) {
          out.x = a.x + b.x * scale;
          out.y = a.y + b.y * scale;
          out.z = a.z + b.z * scale;
          out.w = a.w + b.w * scale;
          return out;
        }

        /**
         * @en Calculates the euclidean distance of two vectors
         * @zh 求两向量的欧氏距离
         */;
        Vec4.distance = function distance(a, b) {
          var x = b.x - a.x;
          var y = b.y - a.y;
          var z = b.z - a.z;
          var w = b.w - a.w;
          return sqrt(x * x + y * y + z * z + w * w);
        }

        /**
         * @en Calculates the squared euclidean distance of two vectors
         * @zh 求两向量的欧氏距离平方
         */;
        Vec4.squaredDistance = function squaredDistance(a, b) {
          var x = b.x - a.x;
          var y = b.y - a.y;
          var z = b.z - a.z;
          var w = b.w - a.w;
          return x * x + y * y + z * z + w * w;
        }

        /**
         * @en Calculates the length of the vector
         * @zh 求向量长度
         */;
        Vec4.len = function len(a) {
          var x = a.x;
          var y = a.y;
          var z = a.z;
          var w = a.w;
          return sqrt(x * x + y * y + z * z + w * w);
        }

        /**
         * @en Calculates the squared length of the vector
         * @zh 求向量长度平方
         */;
        Vec4.lengthSqr = function lengthSqr(a) {
          var x = a.x;
          var y = a.y;
          var z = a.z;
          var w = a.w;
          return x * x + y * y + z * z + w * w;
        }

        /**
         * @en Sets each element to its negative value
         * @zh 逐元素向量取负
         */;
        Vec4.negate = function negate(out, a) {
          out.x = -a.x;
          out.y = -a.y;
          out.z = -a.z;
          out.w = -a.w;
          return out;
        }

        /**
         * @en Sets each element to its inverse value, zero value will become Infinity
         * @zh 逐元素向量取倒数，接近 0 时返回 Infinity
         */;
        Vec4.inverse = function inverse(out, a) {
          out.x = 1.0 / a.x;
          out.y = 1.0 / a.y;
          out.z = 1.0 / a.z;
          out.w = 1.0 / a.w;
          return out;
        }

        /**
         * @en Sets each element to its inverse value, zero value will remain zero
         * @zh 逐元素向量取倒数，接近 0 时返回 0
         */;
        Vec4.inverseSafe = function inverseSafe(out, a) {
          var x = a.x;
          var y = a.y;
          var z = a.z;
          var w = a.w;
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
          if (abs(z) < EPSILON) {
            out.z = 0;
          } else {
            out.z = 1.0 / z;
          }
          if (abs(w) < EPSILON) {
            out.w = 0;
          } else {
            out.w = 1.0 / w;
          }
          return out;
        }

        /**
         * @en Sets the normalized vector to the out vector, returns a zero vector if input is a zero vector.
         * @zh 归一化向量，输入零向量将会返回零向量。
         */;
        Vec4.normalize = function normalize(out, a) {
          var x = a.x;
          var y = a.y;
          var z = a.z;
          var w = a.w;
          var len = x * x + y * y + z * z + w * w;
          if (len > 0) {
            len = 1 / sqrt(len);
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

        /**
         * @en Calculates the dot product of the vector
         * @zh 向量点积（数量积）
         */;
        Vec4.dot = function dot(a, b) {
          return a.x * b.x + a.y * b.y + a.z * b.z + a.w * b.w;
        }

        /**
         * @en Calculates the linear interpolation between two vectors with a given ratio
         * @zh 逐元素向量线性插值： A + t * (B - A)
         */;
        Vec4.lerp = function lerp(out, a, b, t) {
          out.x = a.x + t * (b.x - a.x);
          out.y = a.y + t * (b.y - a.y);
          out.z = a.z + t * (b.z - a.z);
          out.w = a.w + t * (b.w - a.w);
          return out;
        }

        /**
         * @en Scales all ell elements of this vector by the specified scalar value
         * @zh 逐元素向量缩放
         */;
        Vec4.scale = function scale(out, a, b) {
          out.x = a.x * b;
          out.y = a.y * b;
          out.z = a.z * b;
          out.w = a.w * b;
          return out;
        }

        /**
         * @en Generates a uniformly distributed random vector points from center to the surface of the unit sphere
         * @zh 生成一个在单位球体上均匀分布的随机向量
         * @param scale vector length
         */;
        Vec4.random = function random(out, scale) {
          scale = scale || 1.0;
          var phi = _random() * 2.0 * PI;
          var cosTheta = _random() * 2 - 1;
          var sinTheta = sqrt(1 - cosTheta * cosTheta);
          out.x = sinTheta * cos(phi) * scale;
          out.y = sinTheta * sin(phi) * scale;
          out.z = cosTheta * scale;
          out.w = 0;
          return out;
        }

        /**
         * @en Vector and fourth order matrix multiplication
         * @zh 向量与四维矩阵乘法
         */;
        Vec4.transformMat4 = function transformMat4(out, a, m) {
          var x = a.x;
          var y = a.y;
          var z = a.z;
          var w = a.w;
          out.x = m.m00 * x + m.m04 * y + m.m08 * z + m.m12 * w;
          out.y = m.m01 * x + m.m05 * y + m.m09 * z + m.m13 * w;
          out.z = m.m02 * x + m.m06 * y + m.m10 * z + m.m14 * w;
          out.w = m.m03 * x + m.m07 * y + m.m11 * z + m.m15 * w;
          return out;
        }

        /**
         * @en Transform the vector with the given affine transformation
         * @zh 向量仿射变换
         */;
        Vec4.transformAffine = function transformAffine(out, v, m) {
          var x = v.x;
          var y = v.y;
          var z = v.z;
          var w = v.w;
          out.x = m.m00 * x + m.m04 * y + m.m08 * z + m.m12 * w;
          out.y = m.m01 * x + m.m05 * y + m.m09 * z + m.m13 * w;
          out.z = m.m02 * x + m.m06 * y + m.m10 * z + m.m14 * w;
          out.w = v.w;
          return out;
        }

        /**
         * @en Vector quaternion multiplication
         * @zh 向量四元数乘法
         */;
        Vec4.transformQuat = function transformQuat(out, a, q) {
          // qpq^{-1} https://en.wikipedia.org/wiki/Quaternion#Hamilton_product
          var x = a.x,
            y = a.y,
            z = a.z;
          var _x = q.x;
          var _y = q.y;
          var _z = q.z;
          var _w = q.w;

          // calculate quat * vec
          var ix = _w * x + _y * z - _z * y;
          var iy = _w * y + _z * x - _x * z;
          var iz = _w * z + _x * y - _y * x;
          var iw = -_x * x - _y * y - _z * z;

          // calculate result * inverse quat
          out.x = ix * _w + iw * -_x + iy * -_z - iz * -_y;
          out.y = iy * _w + iw * -_y + iz * -_x - ix * -_z;
          out.z = iz * _w + iw * -_z + ix * -_y - iy * -_x;
          out.w = a.w;
          return out;
        }

        /**
         * @en Converts the given vector to an array
         * @zh 向量转数组
         * @param ofs Array Start Offset
         */;
        Vec4.toArray = function toArray(out, v, ofs) {
          if (ofs === void 0) {
            ofs = 0;
          }
          out[ofs + 0] = v.x;
          out[ofs + 1] = v.y;
          out[ofs + 2] = v.z;
          out[ofs + 3] = v.w;
          return out;
        }

        /**
         * @en Converts the given array to a vector
         * @zh 数组转向量
         * @param ofs Array Start Offset
         */;
        Vec4.fromArray = function fromArray(out, arr, ofs) {
          if (ofs === void 0) {
            ofs = 0;
          }
          out.x = arr[ofs + 0];
          out.y = arr[ofs + 1];
          out.z = arr[ofs + 2];
          out.w = arr[ofs + 3];
          return out;
        }

        /**
         * @en Check the equality of the two given vectors
         * @zh 向量等价判断
         */;
        Vec4.strictEquals = function strictEquals(a, b) {
          return a.x === b.x && a.y === b.y && a.z === b.z && a.w === b.w;
        }

        /**
         * @en Check whether the two given vectors are approximately equivalent
         * @zh 排除浮点数误差的向量近似等价判断
         */;
        Vec4.equals = function equals(a, b, epsilon) {
          if (epsilon === void 0) {
            epsilon = EPSILON;
          }
          // relative epsilon comparison with small number guard:
          // https://randomascii.wordpress.com/2012/02/25/comparing-floating-point-numbers-2012-edition/
          var inf = Infinity;
          var hasInf = abs(a.x) === inf || abs(a.y) === inf || abs(a.z) === inf || abs(a.w) === inf || abs(b.x) === inf || abs(b.y) === inf || abs(b.z) === inf || abs(b.w) === inf;
          return !hasInf && abs(a.x - b.x) <= epsilon * _max(1.0, abs(a.x), abs(b.x)) && abs(a.y - b.y) <= epsilon * _max(1.0, abs(a.y), abs(b.y)) && abs(a.z - b.z) <= epsilon * _max(1.0, abs(a.z), abs(b.z)) && abs(a.w - b.w) <= epsilon * _max(1.0, abs(a.w), abs(b.w));
        }

        /**
         * @en x component.
         * @zh x 分量。
         */

        /**
         * @en y component.
         * @zh y 分量。
         */

        /**
         * @en z component.
         * @zh z 分量。
         */

        /**
         * @en w component.
         * @zh w 分量。
         */;

        function Vec4(x, y, z, w) {
          var _this;
          _this = _ValueType.call(this) || this;
          if (typeof x === 'object') {
            _this.x = x.x;
            _this.y = x.y;
            _this.z = x.z;
            _this.w = x.w;
          } else {
            _this.x = x || 0;
            _this.y = y || 0;
            _this.z = z || 0;
            _this.w = w || 0;
          }
          return _this;
        }

        /**
         * @en clone the current Vec4 value.
         * @zh 克隆当前向量。
         */
        var _proto = Vec4.prototype;
        _proto.clone = function clone() {
          return new Vec4(this.x, this.y, this.z, this.w);
        }

        /**
         * @en Set the current vector value with the given vector.
         * @zh 设置当前向量使其与指定向量相等。
         * @param other Specified vector
         * @returns `this`
         */;
        _proto.set = function set(x, y, z, w) {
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

        /**
         * @en Check whether the vector approximately equals another one.
         * @zh 判断当前向量是否在误差范围内与指定向量相等。
         * @param other Specified vector
         * @param epsilon The error allowed. It`s should be a non-negative number.
         * @returns Returns `true` when the components of both vectors are equal within the specified range of error; otherwise it returns `false`.
         */;
        _proto.equals = function equals(other, epsilon) {
          if (epsilon === void 0) {
            epsilon = EPSILON;
          }
          var self = this;
          return abs(self.x - other.x) <= epsilon * _max(1.0, abs(self.x), abs(other.x)) && abs(self.y - other.y) <= epsilon * _max(1.0, abs(self.y), abs(other.y)) && abs(self.z - other.z) <= epsilon * _max(1.0, abs(self.z), abs(other.z)) && abs(self.w - other.w) <= epsilon * _max(1.0, abs(self.w), abs(other.w));
        }

        /**
         * @en Check whether the vector approximately equals another one.
         * @zh 判断当前向量是否在误差范围内与指定分量的向量相等。
         * @param x The x value of specified vector
         * @param y The y value of specified vector
         * @param z The z value of specified vector
         * @param w The w value of specified vector
         * @param epsilon The error allowed. It`s should be a non-negative number.
         * @returns Returns `true` when the components of both vectors are equal within the specified range of error; otherwise it returns `false`.
         */;
        _proto.equals4f = function equals4f(x, y, z, w, epsilon) {
          if (epsilon === void 0) {
            epsilon = EPSILON;
          }
          var self = this;
          return abs(self.x - x) <= epsilon * _max(1.0, abs(self.x), abs(x)) && abs(self.y - y) <= epsilon * _max(1.0, abs(self.y), abs(y)) && abs(self.z - z) <= epsilon * _max(1.0, abs(self.z), abs(z)) && abs(self.w - w) <= epsilon * _max(1.0, abs(self.w), abs(w));
        }

        /**
         * @en Check whether the current vector strictly equals another Vec4.
         * @zh 判断当前向量是否与指定向量相等。
         * @param other specified vector
         * @returns Returns `true` when the components of both vectors are equal within the specified range of error; otherwise it returns `false`.
         */;
        _proto.strictEquals = function strictEquals(other) {
          return this.x === other.x && this.y === other.y && this.z === other.z && this.w === other.w;
        }

        /**
         * @en Check whether the current vector strictly equals another Vec4.
         * @zh 判断当前向量是否与指定分量的向量相等。
         * @param x The x value of specified vector
         * @param y The y value of specified vector
         * @param z The z value of specified vector
         * @param w The w value of specified vector
         * @returns Returns `true` when the components of both vectors are equal within the specified range of error; otherwise it returns `false`.
         */;
        _proto.strictEquals4f = function strictEquals4f(x, y, z, w) {
          return this.x === x && this.y === y && this.z === z && this.w === w;
        }

        /**
         * @en Calculate linear interpolation result between this vector and another one with given ratio.
         * @zh 根据指定的插值比率，从当前向量到目标向量之间做插值。
         * @param to Target vector
         * @param ratio The interpolation coefficient.The range is [0,1].
         */;
        _proto.lerp = function lerp(to, ratio) {
          var self = this;
          var x = self.x;
          var y = self.y;
          var z = self.z;
          var w = self.w;
          self.x = x + ratio * (to.x - x);
          self.y = y + ratio * (to.y - y);
          self.z = z + ratio * (to.z - z);
          self.w = w + ratio * (to.w - w);
          return self;
        }

        /**
         * @en Return the information of the vector in string
         * @zh 返回当前向量的字符串表示。
         * @returns The string with vector information
         */;
        _proto.toString = function toString() {
          return "(" + this.x + ", " + this.y + ", " + this.z + ", " + this.w + ")";
        }

        /**
         * @en Clamp the vector between minInclusive and maxInclusive.
         * @zh 设置当前向量的值，使其各个分量都处于指定的范围内。
         * @param minInclusive Minimum value allowed
         * @param maxInclusive Maximum value allowed
         * @returns `this`
         */;
        _proto.clampf = function clampf(minInclusive, maxInclusive) {
          var self = this;
          self.x = clamp(self.x, minInclusive.x, maxInclusive.x);
          self.y = clamp(self.y, minInclusive.y, maxInclusive.y);
          self.z = clamp(self.z, minInclusive.z, maxInclusive.z);
          self.w = clamp(self.w, minInclusive.w, maxInclusive.w);
          return self;
        }

        /**
         * @en Adds the current vector with another one and return this
         * @zh 向量加法。将当前向量与指定向量的相加
         * @param other specified vector
         */;
        _proto.add = function add(other) {
          var self = this;
          self.x += other.x;
          self.y += other.y;
          self.z += other.z;
          self.w += other.w;
          return self;
        }

        /**
         * @en Adds the current vector with another one and return this
         * @zh 向量加法。将当前向量与指定分量的向量相加
         * @param x The x value of specified vector
         * @param y The y value of specified vector
         * @param z The z value of specified vector
         * @param w The w value of specified vector
         */;
        _proto.add4f = function add4f(x, y, z, w) {
          var self = this;
          self.x += x;
          self.y += y;
          self.z += z;
          self.w += w;
          return self;
        }

        /**
         * @en Subtracts one vector from this, and returns this.
         * @zh 向量减法。将当前向量减去指定向量
         * @param other specified vector
         */;
        _proto.subtract = function subtract(other) {
          var self = this;
          self.x -= other.x;
          self.y -= other.y;
          self.z -= other.z;
          self.w -= other.w;
          return self;
        }

        /**
         * @en Subtracts one vector from this, and returns this.
         * @zh 向量减法。将当前向量减去指定分量的向量
         * @param x The x value of specified vector
         * @param y The y value of specified vector
         * @param z The z value of specified vector
         * @param w The w value of specified vector
         */;
        _proto.subtract4f = function subtract4f(x, y, z, w) {
          var self = this;
          self.x -= x;
          self.y -= y;
          self.z -= z;
          self.w -= w;
          return self;
        }

        /**
         * @en Multiplies the current vector with a number, and returns this.
         * @zh 向量数乘。将当前向量数乘指定标量
         * @param scalar scalar number
         */;
        _proto.multiplyScalar = function multiplyScalar(scalar) {
          var self = this;
          self.x *= scalar;
          self.y *= scalar;
          self.z *= scalar;
          self.w *= scalar;
          return self;
        }

        /**
         * @en Multiplies the current vector with another one and return this
         * @zh 向量乘法。将当前向量乘以指定向量
         * @param other specified vector
         */;
        _proto.multiply = function multiply(other) {
          var self = this;
          self.x *= other.x;
          self.y *= other.y;
          self.z *= other.z;
          self.w *= other.w;
          return self;
        }

        /**
         * @en Multiplies the current vector with another one and return this
         * @zh 向量乘法。将当前向量与指定分量的向量相乘的结果赋值给当前向量。
         * @param x The x value of specified vector
         * @param y The y value of specified vector
         * @param z The z value of specified vector
         * @param w The w value of specified vector
         */;
        _proto.multiply4f = function multiply4f(x, y, z, w) {
          var self = this;
          self.x *= x;
          self.y *= y;
          self.z *= z;
          self.w *= w;
          return self;
        }

        /**
         * @en Element-wisely divides this vector with another one, and return this.
         * @zh 向量逐元素相除。将当前向量与指定分量的向量相除的结果赋值给当前向量。
         * @param other specified vector
         */;
        _proto.divide = function divide(other) {
          var self = this;
          self.x /= other.x;
          self.y /= other.y;
          self.z /= other.z;
          self.w /= other.w;
          return self;
        }

        /**
         * @en Element-wisely divides this vector with another one, and return this.
         * @zh 向量逐元素相除。将当前向量与指定分量的向量相除的结果赋值给当前向量。
         * @param x The x value of specified vector
         * @param y The y value of specified vector
         * @param z The z value of specified vector
         * @param w The w value of specified vector
         */;
        _proto.divide4f = function divide4f(x, y, z, w) {
          var self = this;
          self.x /= x;
          self.y /= y;
          self.z /= z;
          self.w /= w;
          return self;
        }

        /**
         * @en Sets each component of this vector with its negative value
         * @zh 将当前向量的各个分量取反
         */;
        _proto.negative = function negative() {
          var self = this;
          self.x = -self.x;
          self.y = -self.y;
          self.z = -self.z;
          self.w = -self.w;
          return self;
        }

        /**
         * @en Calculates the dot product with another vector
         * @zh 向量点乘。
         * @param other specified vector
         * @returns 当前向量与指定向量点乘的结果。
         */;
        _proto.dot = function dot(vector) {
          var self = this;
          return self.x * vector.x + self.y * vector.y + self.z * vector.z + self.w * vector.w;
        }

        /**
         * @en Calculates the cross product with another vector.
         * @zh 向量叉乘。视当前向量和指定向量为三维向量（舍弃 w 分量），将当前向量左叉乘指定向量
         * @param other specified vector
         *
         * @deprecated since v3.8 cross product only defined in 3D space, use [[Vec3.cross]] instead.
         */;
        _proto.cross = function cross(vector) {
          var self = this;
          var ax = self.x,
            ay = self.y,
            az = self.z;
          var bx = vector.x,
            by = vector.y,
            bz = vector.z;
          self.x = ay * bz - az * by;
          self.y = az * bx - ax * bz;
          self.z = ax * by - ay * bx;
          return self;
        }

        /**
         * @en Returns the length of this vector.
         * @zh 计算向量的长度（模）。
         * @returns Length of vector
         */;
        _proto.length = function length() {
          var self = this;
          var x = self.x;
          var y = self.y;
          var z = self.z;
          var w = self.w;
          return sqrt(x * x + y * y + z * z + w * w);
        }

        /**
         * @en Returns the squared length of this vector.
         * @zh 计算向量长度（模）的平方。
         * @returns the squared length of this vector
         */;
        _proto.lengthSqr = function lengthSqr() {
          var self = this;
          var x = self.x;
          var y = self.y;
          var z = self.z;
          var w = self.w;
          return x * x + y * y + z * z + w * w;
        }

        /**
         * @en Normalize the current vector.
         * @zh 将当前向量归一化
         */;
        _proto.normalize = function normalize() {
          var self = this;
          var x = self.x;
          var y = self.y;
          var z = self.z;
          var w = self.w;
          var len = x * x + y * y + z * z + w * w;
          if (len > 0) {
            len = 1 / sqrt(len);
            self.x = x * len;
            self.y = y * len;
            self.z = z * len;
            self.w = w * len;
          }
          return self;
        }

        /**
         * @en Scales the current vector by a scalar number.
         * @zh 向量数乘。
         */;
        _proto.scale = function scale(scalar) {
          var self = this;
          self.x *= scalar;
          self.y *= scalar;
          self.z *= scalar;
          self.w *= scalar;
          return self;
        }

        /**
         * @en Transforms the vec4 with a mat4
         * @zh 应用四维矩阵变换到当前矩阵
         * @param matrix matrix to transform with
         */;
        _proto.transformMat4 = function transformMat4(matrix) {
          var self = this;
          var x = self.x;
          var y = self.y;
          var z = self.z;
          var w = self.w;
          self.x = matrix.m00 * x + matrix.m04 * y + matrix.m08 * z + matrix.m12 * w;
          self.y = matrix.m01 * x + matrix.m05 * y + matrix.m09 * z + matrix.m13 * w;
          self.z = matrix.m02 * x + matrix.m06 * y + matrix.m10 * z + matrix.m14 * w;
          self.w = matrix.m03 * x + matrix.m07 * y + matrix.m11 * z + matrix.m15 * w;
          return self;
        };
        return Vec4;
      }(ValueType));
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
      legacyCC.v4 = v4;
    }
  };
});