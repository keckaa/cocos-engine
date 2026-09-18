System.register("q-bundled:///fs/cocos/2d/assembler/label/ttf.js", ["../../../core/index.js", "./ttfUtils.js"], function (_export, _context) {
  "use strict";

  var Color, TTFUtils, WHITE, QUAD_INDICES, TTF, ttf;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
  function _inheritsLoose(subClass, superClass) { subClass.prototype = Object.create(superClass.prototype); subClass.prototype.constructor = subClass; _setPrototypeOf(subClass, superClass); }
  function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); } /*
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
                                                                                                                                                                                                           */ /**
                                                                                                                                                                                                               * ui-assembler 相关模块
                                                                                                                                                                                                               * @module ui-assembler
                                                                                                                                                                                                               */
  return {
    setters: [function (_coreIndexJs) {
      Color = _coreIndexJs.Color;
    }, function (_ttfUtilsJs) {
      TTFUtils = _ttfUtilsJs.TTFUtils;
    }],
    execute: function () {
      WHITE = Color.WHITE.clone();
      QUAD_INDICES = Uint16Array.from([0, 1, 2, 1, 3, 2]);
      /**
       * ttf 组装器
       * 可通过 `UI.ttf` 获取该组装器。
       */
      _export("TTF", TTF = /*#__PURE__*/function (_TTFUtils) {
        _inheritsLoose(TTF, _TTFUtils);
        function TTF() {
          return _TTFUtils.apply(this, arguments) || this;
        }
        var _proto = TTF.prototype;
        _proto.createData = function createData(comp) {
          var renderData = comp.requestRenderData();
          renderData.dataLength = 4;
          renderData.resize(4, 6);

          // hard code
          comp.textRenderData.quadCount = 4;
          var vData = renderData.chunk.vb;
          var stride = renderData.floatStride;
          var uvs = [{
            u: 0,
            v: 1
          }, {
            u: 1,
            v: 1
          }, {
            u: 0,
            v: 0
          }, {
            u: 1,
            v: 0
          }];
          var uvOffset = 3;
          for (var i = 0, len = renderData.dataLength; i < len; ++i) {
            vData[uvOffset] = uvs[i].u;
            vData[uvOffset + 1] = uvs[i].v;
            uvOffset += stride;
          }
          var offset = 5;
          for (var _i = 0; _i < renderData.dataLength; _i++) {
            Color.toArray(vData, WHITE, offset);
            offset += stride;
          }
          renderData.chunk.setIndexBuffer(QUAD_INDICES);
          return renderData;
        };
        _proto.fillBuffers = function fillBuffers(comp, renderer) {
          var renderData = comp.renderData;
          if (!renderData) return;
          var chunk = renderData.chunk;
          var dataList = renderData.data;
          var node = comp.node;
          var vData = chunk.vb;

          // normal version
          var m = node.worldMatrix;
          var stride = renderData.floatStride;
          var offset = 0;
          var length = dataList.length;
          for (var i = 0; i < length; i++) {
            var curData = dataList[i];
            var x = curData.x;
            var y = curData.y;
            var rhw = m.m03 * x + m.m07 * y + m.m15;
            rhw = rhw ? 1 / rhw : 1;
            offset = i * stride;
            vData[offset + 0] = (m.m00 * x + m.m04 * y + m.m12) * rhw;
            vData[offset + 1] = (m.m01 * x + m.m05 * y + m.m13) * rhw;
            vData[offset + 2] = (m.m02 * x + m.m06 * y + m.m14) * rhw;
          }

          // quick version
          var vid = chunk.vertexOffset;
          var meshBuffer = chunk.meshBuffer;
          var ib = chunk.meshBuffer.iData;
          var indexOffset = meshBuffer.indexOffset;
          ib[indexOffset++] = vid;
          ib[indexOffset++] = vid + 1;
          ib[indexOffset++] = vid + 2;
          ib[indexOffset++] = vid + 2;
          ib[indexOffset++] = vid + 1;
          ib[indexOffset++] = vid + 3;
          meshBuffer.indexOffset += 6;
          // slow version
          // const chunk = renderData.chunk;
          // renderer.getBufferAccessor().appendIndices(chunk);
        };
        _proto.updateVertexData = function updateVertexData(comp) {
          var renderData = comp.renderData;
          if (!renderData) {
            return;
          }
          var uiTrans = comp.node._getUITransformComp();
          var width = uiTrans.width;
          var height = uiTrans.height;
          var appX = uiTrans.anchorX * width;
          var appY = uiTrans.anchorY * height;
          var data = renderData.data;
          data[0].x = -appX; // l
          data[0].y = -appY; // b
          data[1].x = width - appX; // r
          data[1].y = -appY; // b
          data[2].x = -appX; // l
          data[2].y = height - appY; // t
          data[3].x = width - appX; // r
          data[3].y = height - appY; // t
        };
        _proto.updateUVs = function updateUVs(comp) {
          var renderData = comp.renderData;
          if (!renderData || !comp.ttfSpriteFrame) {
            return;
          }
          var vData = renderData.chunk.vb;
          var uv = comp.ttfSpriteFrame.uv;
          var stride = renderData.floatStride;
          var uvOffset = 3;
          for (var i = 0; i < renderData.dataLength; ++i) {
            var index = i * 2;
            vData[uvOffset] = uv[index];
            vData[uvOffset + 1] = uv[index + 1];
            uvOffset += stride;
          }
        };
        _proto.updateColor = function updateColor(comp) {
          // no needs to update color
        };
        return TTF;
      }(TTFUtils));
      _export("ttf", ttf = new TTF());
    }
  };
});