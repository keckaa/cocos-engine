System.register("q-bundled:///fs/cocos/core/geometry/enums.js", [], function (_export, _context) {
  "use strict";

  var ShapeType;
  _export("ShapeType", void 0);
  return {
    setters: [],
    execute: function () {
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
      })(ShapeType || _export("ShapeType", ShapeType = {}));
      _export("default", ShapeType);
    }
  };
});