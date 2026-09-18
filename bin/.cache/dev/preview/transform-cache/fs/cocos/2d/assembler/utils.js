System.register("q-bundled:///fs/cocos/2d/assembler/utils.js", ["../../core/index.js", "../../gfx/index.js"], function (_export, _context) {
  "use strict";

  var Vec4, clamp, FormatInfos, _col;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); } /*
                                                                                                                                                                                                                                                                                                                                                                                             Copyright (c) 2020-2023 Xiamen Yaji Software Co., Ltd.
                                                                                                                                                                                                                                                                                                                                                                                            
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
  function fillMeshVertices3D(node, renderer, renderData, color) {
    if (!renderData) return;
    var chunk = renderData.chunk;
    var dataList = renderData.data;
    var vData = chunk.vb;
    var vertexCount = renderData.vertexCount;
    var m = node.worldMatrix;
    var m00 = m.m00;
    var m01 = m.m01;
    var m02 = m.m02;
    var m03 = m.m03;
    var m04 = m.m04;
    var m05 = m.m05;
    var m06 = m.m06;
    var m07 = m.m07;
    var m12 = m.m12;
    var m13 = m.m13;
    var m14 = m.m14;
    var m15 = m.m15;

    // convert to 0 ~ 1
    _col.set(color.r / 255, color.g / 255, color.b / 255, color.a / 255);
    var vertexOffset = 0;
    for (var i = 0; i < vertexCount; ++i) {
      var vert = dataList[i];
      var x = vert.x;
      var y = vert.y;
      var rhw = m03 * x + m07 * y + m15;
      rhw = rhw ? 1 / rhw : 1;
      vData[vertexOffset + 0] = (m00 * x + m04 * y + m12) * rhw;
      vData[vertexOffset + 1] = (m01 * x + m05 * y + m13) * rhw;
      vData[vertexOffset + 2] = (m02 * x + m06 * y + m14) * rhw;
      Vec4.toArray(vData, _col, vertexOffset + 5);
      vertexOffset += renderData.floatStride;
    }

    // fill index data
    var bid = chunk.bufferId;
    var vid = chunk.vertexOffset;
    var meshBuffer = chunk.meshBuffer;
    var ib = chunk.meshBuffer.iData;
    var indexOffset = meshBuffer.indexOffset;
    for (var _i = 0, count = vertexCount / 4; _i < count; _i++) {
      var start = vid + _i * 4;
      ib[indexOffset++] = start;
      ib[indexOffset++] = start + 1;
      ib[indexOffset++] = start + 2;
      ib[indexOffset++] = start + 1;
      ib[indexOffset++] = start + 3;
      ib[indexOffset++] = start + 2;
    }
    meshBuffer.indexOffset += renderData.indexCount;
    meshBuffer.setDirty();
  }
  function updateOpacity(renderData, opacity) {
    if (!renderData.chunk) {
      // When the allocation of chunk in StaticVBAccessor fails (when the allocated buffer is too large), chunk will be null.
      return;
    }
    var vfmt = renderData.vertexFormat;
    var vb = renderData.chunk.vb;
    var vbUint32View;
    var attr;
    var format;
    var stride;
    // Color component offset
    var offset = 0;
    for (var i = 0; i < vfmt.length; ++i) {
      attr = vfmt[i];
      format = FormatInfos[attr.format];
      if (format.hasAlpha) {
        stride = renderData.floatStride;
        if (format.size / format.count === 1) {
          if (!vbUint32View) {
            vbUint32View = new Uint32Array(vb.buffer, vb.byteOffset, vb.length);
          }
          var alpha = ~~clamp(Math.round(opacity * 255), 0, 255);
          // Uint color RGBA8
          for (var color = offset; color < vbUint32View.length; color += stride) {
            vbUint32View[color] = (vbUint32View[color] & 0x00ffffff | alpha << 24) >>> 0;
          }
        } else if (format.size / format.count === 4) {
          // RGBA32 color, alpha at position 3
          for (var _alpha = offset + 3; _alpha < vb.length; _alpha += stride) {
            vb[_alpha] = opacity;
          }
        }
      }
      offset += format.size >> 2;
    }
  }
  _export({
    fillMeshVertices3D: fillMeshVertices3D,
    updateOpacity: updateOpacity
  });
  return {
    setters: [function (_coreIndexJs) {
      Vec4 = _coreIndexJs.Vec4;
      clamp = _coreIndexJs.clamp;
    }, function (_gfxIndexJs) {
      FormatInfos = _gfxIndexJs.FormatInfos;
    }],
    execute: function () {
      _col = new Vec4();
    }
  };
});