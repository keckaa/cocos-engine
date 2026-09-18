System.register("q-bundled:///fs/cocos/2d/framework/ui-skew-utils.js", ["../../core/index.js"], function (_export, _context) {
  "use strict";

  var mat4, Mat4, m4_1, tempNodes, DEG_TO_RAD;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); } /*
                                                                                                                                                                                                                                                                                                                                                                                             Copyright (c) 2025 Xiamen Yaji Software Co., Ltd.
                                                                                                                                                                                                                                                                                                                                                                                            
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
  /**
   * Check whether the node or its parent has skew components and return the original world matrix without skew to `out` parameter.
   * @param node The node and its parent for finding skew.
   * @param out The node's original world matrix without skew.
   * @return true if the node or its parent has skew components, otherwise returns false.
   */
  function findSkewAndGetOriginalWorldMatrix(node, out) {
    if (!node) {
      return false;
    }
    tempNodes.length = 0;
    var ancestors = tempNodes;
    var startNode = null;
    for (var cur = node; cur; cur = cur.parent) {
      ancestors.push(cur);
      if (cur._uiProps._uiSkewComp) {
        startNode = cur;
      }
    }
    var ret = false;
    if (startNode) {
      out.set(startNode.parent._mat); // Set the first no-skew node's world matrix to out.
      var start = ancestors.indexOf(startNode);
      for (var i = start; i >= 0; --i) {
        var _cur = ancestors[i];
        Mat4.fromSRT(m4_1, _cur.rotation, _cur.position, _cur.scale);
        Mat4.multiply(out, out, m4_1);
      }
      ret = true;
    } else {
      out.set(node._mat);
    }
    tempNodes.length = 0;
    return ret;
  }
  function updateLocalMatrixBySkew(uiSkewComp, outLocalMatrix) {
    if (!uiSkewComp.isSkewEnabled()) return;
    if (uiSkewComp.x === 0 && uiSkewComp.y === 0) return;
    if (uiSkewComp.rotational) {
      var radiansX = -(uiSkewComp.x * DEG_TO_RAD);
      var radiansY = uiSkewComp.y * DEG_TO_RAD;
      var cx = Math.cos(radiansX);
      var sx = Math.sin(radiansX);
      var cy = Math.cos(radiansY);
      var sy = Math.sin(radiansY);
      var m00 = outLocalMatrix.m00;
      var m01 = outLocalMatrix.m01;
      var m04 = outLocalMatrix.m04;
      var m05 = outLocalMatrix.m05;
      outLocalMatrix.m00 = cy * m00 - sx * m01;
      outLocalMatrix.m01 = sy * m00 + cx * m01;
      outLocalMatrix.m04 = cy * m04 - sx * m05;
      outLocalMatrix.m05 = sy * m04 + cx * m05;
    } else {
      var skewX = Math.tan(uiSkewComp.x * DEG_TO_RAD);
      var skewY = Math.tan(uiSkewComp.y * DEG_TO_RAD);
      var a = outLocalMatrix.m00;
      var b = outLocalMatrix.m01;
      var c = outLocalMatrix.m04;
      var d = outLocalMatrix.m05;
      outLocalMatrix.m00 = a + c * skewY;
      outLocalMatrix.m01 = b + d * skewY;
      outLocalMatrix.m04 = c + a * skewX;
      outLocalMatrix.m05 = d + b * skewX;
    }
  }
  _export({
    findSkewAndGetOriginalWorldMatrix: findSkewAndGetOriginalWorldMatrix,
    updateLocalMatrixBySkew: updateLocalMatrixBySkew
  });
  return {
    setters: [function (_coreIndexJs) {
      mat4 = _coreIndexJs.mat4;
      Mat4 = _coreIndexJs.Mat4;
    }],
    execute: function () {
      m4_1 = mat4();
      tempNodes = [];
      DEG_TO_RAD = Math.PI / 180.0;
    }
  };
});