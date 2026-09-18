System.register("q-bundled:///fs/cocos/asset/asset-manager/bin-package-unpack.js", [], function (_export, _context) {
  "use strict";

  var PACK_BIN_TYPE, VERSION, UNIT_SIZE, LITTLE_ENDIAN;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
  function binPackageUnpack(arrayBuffer) {
    var dataView = new DataView(arrayBuffer, 0, arrayBuffer.byteLength);
    var packBinType = String.fromCharCode.apply(String, new Uint8Array(arrayBuffer.slice(0, UNIT_SIZE)));
    if (packBinType !== PACK_BIN_TYPE) {
      throw new Error('Invalid bin package format');
    }
    var version = dataView.getUint32(UNIT_SIZE, LITTLE_ENDIAN);
    if (version !== VERSION) {
      return compatibleOlderVersion(arrayBuffer, dataView, version);
    }
    var filesCount = dataView.getUint32(UNIT_SIZE * 2, LITTLE_ENDIAN);
    var filesPosition = [];
    var headOffset = UNIT_SIZE * (3 + filesCount * 2);
    for (var i = 0; i < filesCount; i++) {
      var offset = dataView.getUint32(UNIT_SIZE * (3 + i * 2), LITTLE_ENDIAN) + headOffset;
      var size = dataView.getUint32(UNIT_SIZE * (3 + i * 2 + 1), LITTLE_ENDIAN);
      filesPosition.push({
        offset: offset,
        size: size
      });
    }
    return filesPosition.map(function (_ref) {
      var offset = _ref.offset,
        size = _ref.size;
      return new Uint8Array(arrayBuffer, offset, size);
    });
  }
  function compatibleOlderVersion(arrayBuffer, dataView, version) {
    var map = {
      1: unpack_v1
    };
    return map[version](arrayBuffer, dataView);
  }

  /**
   * bin package format example.
  |PACK_BIN_TYPE - 4bytes|
  |VERSION - 4bytes|
  |FILES_COUNT - 4bytes|
  |FILE_1_SIZE - 4bytes|
  |FILE_2_SIZE - 4bytes|
  ...
  |FILE_N_SIZE - 4bytes|
  |PACKED_BIN|
   */
  function unpack_v1(arrayBuffer, dataView) {
    var filesCount = dataView.getUint32(UNIT_SIZE * 2, LITTLE_ENDIAN);
    var filesPosition = [];
    var offset = UNIT_SIZE * (3 + filesCount);
    for (var i = 0; i < filesCount; i++) {
      var size = dataView.getUint32(UNIT_SIZE * (3 + i), LITTLE_ENDIAN);
      filesPosition.push({
        offset: offset,
        size: size
      });
      offset += size;
    }
    return filesPosition.map(function (_ref2) {
      var offset = _ref2.offset,
        size = _ref2.size;
      return new Uint8Array(arrayBuffer, offset, size);
    });
  }
  _export("binPackageUnpack", binPackageUnpack);
  return {
    setters: [],
    execute: function () {
      /*
       Copyright (c) 2025 Xiamen Yaji Software Co., Ltd.
      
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
      /**
       * bin package format example.
      |PACK_BIN_TYPE - 4bytes|
      |VERSION - 4bytes|
      |FILES_COUNT - 4bytes|
      |FILE_1_OFFSET - 4bytes|
      |FILE_1_SIZE - 4bytes|
      |FILE_2_OFFSET - 4bytes|
      |FILE_2_SIZE - 4bytes|
      ...
      |FILE_N_OFFSET - 4bytes|
      |FILE_N_SIZE - 4bytes|
      |PACKED_BIN|
       */
      PACK_BIN_TYPE = 'BINP';
      VERSION = 2;
      UNIT_SIZE = 4;
      LITTLE_ENDIAN = true;
    }
  };
});