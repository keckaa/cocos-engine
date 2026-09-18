System.register("q-bundled:///fs/cocos/spine/lib/spine-core.js", [], function (_export, _context) {
  "use strict";

  var spine;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
  return {
    setters: [],
    execute: function () {
      (function (spine, _class) {
        function defineReverseKeyEnum(e) {
          for (var key in e) {
            var value = e[key];
            e[value] = key;
          }
        }
        var e = spine.MixBlend = {
          setup: 0,
          first: 1,
          replace: 2,
          add: 3
        };
        defineReverseKeyEnum(e);
        e = spine.MixDirection = {
          mixIn: 0,
          mixOut: 1
        };
        defineReverseKeyEnum(e);
        e = spine.TimelineType = {
          rotate: 0,
          translate: 1,
          scale: 2,
          shear: 3,
          attachment: 4,
          color: 5,
          deform: 6,
          event: 7,
          drawOrder: 8,
          ikConstraint: 9,
          transformConstraint: 10,
          pathConstraintPosition: 11,
          pathConstraintSpacing: 12,
          pathConstraintMix: 13,
          twoColor: 14
        };
        defineReverseKeyEnum(e);
        e = spine.EventType = {
          start: 0,
          interrupt: 1,
          end: 2,
          complete: 3,
          dispose: 4,
          event: 5
        };
        defineReverseKeyEnum(e);
        e = spine.BlendMode = {
          Normal: 0,
          Additive: 1,
          Multiply: 2,
          Screen: 3
        };
        defineReverseKeyEnum(e);
        e = spine.TransformMode = {
          Normal: 0,
          OnlyTranslation: 1,
          NoRotationOrReflection: 2,
          NoScale: 3,
          NoScaleOrReflection: 4
        };
        defineReverseKeyEnum(e);
        e = spine.PositionMode = {
          Fixed: 0,
          Percent: 1
        };
        defineReverseKeyEnum(e);
        e = spine.SpacingMode = {
          Length: 0,
          Fixed: 1,
          Percent: 2
        };
        defineReverseKeyEnum(e);
        e = spine.RotateMode = {
          Tangent: 0,
          Chain: 1,
          ChainScale: 2
        };
        defineReverseKeyEnum(e);
        e = spine.TextureFilter = {
          Nearest: 9728,
          Linear: 9729,
          MipMap: 9987,
          MipMapNearestNearest: 9984,
          MipMapLinearNearest: 9985,
          MipMapNearestLinear: 9986,
          MipMapLinearLinear: 9987
        };
        defineReverseKeyEnum(e);
        e = spine.TextureWrap = {
          MirroredRepeat: 33648,
          ClampToEdge: 33071,
          Repeat: 10497
        };
        defineReverseKeyEnum(e);
        e = spine.AttachmentType = {
          Region: 0,
          BoundingBox: 1,
          Mesh: 2,
          LinkedMesh: 3,
          Path: 4,
          Point: 5,
          Clipping: 6
        };
        defineReverseKeyEnum(e);
        e = null;
        var PI = 3.1415927;
        var PI2 = PI * 2;
        var radiansToDegrees = 180 / PI;
        var radDeg = radiansToDegrees;
        var degreesToRadians = PI / 180;
        var degRad = degreesToRadians;
        spine.MathUtils = (_class = /*#__PURE__*/function () {
          function MathUtils() {}
          MathUtils.clamp = function clamp(value, min, max) {
            if (value < min) return min;
            if (value > max) return max;
            return value;
          };
          MathUtils.cosDeg = function cosDeg(degrees) {
            return Math.cos(degrees * degRad);
          };
          MathUtils.sinDeg = function sinDeg(degrees) {
            return Math.sin(degrees * degRad);
          };
          MathUtils.signum = function signum(value) {
            return value > 0 ? 1 : value < 0 ? -1 : 0;
          };
          MathUtils.toInt = function toInt(x) {
            return x > 0 ? Math.floor(x) : Math.ceil(x);
          };
          MathUtils.cbrt = function cbrt(x) {
            var y = Math.pow(Math.abs(x), 1 / 3);
            return x < 0 ? -y : y;
          };
          MathUtils.randomTriangular = function randomTriangular(min, max) {
            return MathUtils.randomTriangularWith(min, max, (min + max) * 0.5);
          };
          MathUtils.randomTriangularWith = function randomTriangularWith(min, max, mode) {
            var u = Math.random();
            var d = max - min;
            if (u <= (mode - min) / d) return min + Math.sqrt(u * d * (mode - min));
            return max - Math.sqrt((1 - u) * d * (max - mode));
          };
          return MathUtils;
        }(), _class.PI = PI, _class.PI2 = PI2, _class.radiansToDegrees = radiansToDegrees, _class.radDeg = radDeg, _class.degreesToRadians = degreesToRadians, _class.degRad = degRad, _class);
      })(spine || (spine = {}));
      _export("default", spine);
    }
  };
});