System.register("q-bundled:///fs/cocos/serialization/ccon.js", ["../core/index.js", "../../external/deserialize/notepack_decode.js", "../../external/deserialize/notepack_encode.js"], function (_export, _context) {
  "use strict";

  var getError, cclegacy, notepackDecode, notepackEncode, VERSION, MAGIC, CHUNK_ALIGN_AS, CCON, InvalidCCONError, BufferBuilder;
  function _inheritsLoose(subClass, superClass) { subClass.prototype = Object.create(superClass.prototype); subClass.prototype.constructor = subClass; _setPrototypeOf(subClass, superClass); }
  function _wrapNativeSuper(Class) { var _cache = typeof Map === "function" ? new Map() : undefined; _wrapNativeSuper = function _wrapNativeSuper(Class) { if (Class === null || !_isNativeFunction(Class)) return Class; if (typeof Class !== "function") { throw new TypeError("Super expression must either be null or a function"); } if (typeof _cache !== "undefined") { if (_cache.has(Class)) return _cache.get(Class); _cache.set(Class, Wrapper); } function Wrapper() { return _construct(Class, arguments, _getPrototypeOf(this).constructor); } Wrapper.prototype = Object.create(Class.prototype, { constructor: { value: Wrapper, enumerable: false, writable: true, configurable: true } }); return _setPrototypeOf(Wrapper, Class); }; return _wrapNativeSuper(Class); }
  function _construct(Parent, args, Class) { if (_isNativeReflectConstruct()) { _construct = Reflect.construct.bind(); } else { _construct = function _construct(Parent, args, Class) { var a = [null]; a.push.apply(a, args); var Constructor = Function.bind.apply(Parent, a); var instance = new Constructor(); if (Class) _setPrototypeOf(instance, Class.prototype); return instance; }; } return _construct.apply(null, arguments); }
  function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
  function _isNativeFunction(fn) { return Function.toString.call(fn).indexOf("[native code]") !== -1; }
  function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }
  function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }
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
  function encodeCCONBinary(ccon) {
    var document = ccon.document,
      chunks = ccon.chunks;
    var jsonBytes = new Uint8Array(notepackEncode(document));
    var ccobBuilder = new BufferBuilder();
    var header = new ArrayBuffer(12);
    var headerView = new DataView(header);
    headerView.setUint32(0, MAGIC, true); // Magic
    headerView.setUint32(4, VERSION, true); // Version

    ccobBuilder.append(headerView);
    ccobBuilder.append(uint32Bytes(jsonBytes.byteLength));
    ccobBuilder.append(jsonBytes);
    chunks.forEach(function (chunk) {
      ccobBuilder.alignAs(CHUNK_ALIGN_AS);
      ccobBuilder.append(uint32Bytes(chunk.byteLength));
      ccobBuilder.append(chunk);
    });
    headerView.setUint32(8, ccobBuilder.byteLength, true);
    return ccobBuilder.get();
    function uint32Bytes(value) {
      var bytes = new ArrayBuffer(4);
      var view = new DataView(bytes);
      view.setUint32(0, value, true);
      return view;
    }
  }
  function decodeCCONBinary(bytes) {
    if (bytes.length < 16) {
      throw new InvalidCCONError(getError(13102));
    }
    var dataView = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    var magic = dataView.getUint32(0, true);
    if (magic !== MAGIC) {
      throw new InvalidCCONError(getError(13100));
    }
    var version = dataView.getUint32(4, true);
    var dataByteLength = dataView.getUint32(8, true);
    if (dataByteLength !== dataView.byteLength) {
      throw new InvalidCCONError(getError(13102));
    }
    var chunksStart = 12;
    var jsonDataLength = dataView.getUint32(chunksStart, true);
    chunksStart += 4;
    var jsonData = new Uint8Array(dataView.buffer, chunksStart + dataView.byteOffset, jsonDataLength);
    chunksStart += jsonDataLength;
    var json;
    try {
      if (version === 1) {
        var jsonString = decodeJson(jsonData);
        json = JSON.parse(jsonString);
      } else if (version === 2) {
        json = notepackDecode(jsonData);
      }
    } catch (err) {
      throw new InvalidCCONError(err);
    }
    var chunks = [];
    while (chunksStart < dataView.byteLength) {
      if (chunksStart % CHUNK_ALIGN_AS !== 0) {
        var padding = CHUNK_ALIGN_AS - chunksStart % CHUNK_ALIGN_AS;
        chunksStart += padding;
      }
      var chunkDataLength = dataView.getUint32(chunksStart, true);
      chunksStart += 4;
      chunks.push(new Uint8Array(dataView.buffer, chunksStart + dataView.byteOffset, chunkDataLength));
      chunksStart += chunkDataLength;
    }
    if (chunksStart !== dataView.byteLength) {
      throw new InvalidCCONError(getError(13102));
    }
    return new CCON(json, chunks);
  }

  /**
   * Partial signature of Node.js `Buffer`: https://nodejs.org/api/buffer.html
   */

  function decodeJson(data) {
    if (typeof TextDecoder !== 'undefined') {
      return new TextDecoder().decode(data);
    } else if ('Buffer' in globalThis) {
      var _ref = globalThis,
        _Buffer = _ref.Buffer;
      // eslint-disable-next-line no-buffer-constructor
      return _Buffer.from(data.buffer, data.byteOffset, data.byteLength).toString();
    } else {
      throw new Error(getError(13104));
    }
  }
  _export({
    encodeCCONBinary: encodeCCONBinary,
    decodeCCONBinary: decodeCCONBinary
  });
  return {
    setters: [function (_coreIndexJs) {
      getError = _coreIndexJs.getError;
      cclegacy = _coreIndexJs.cclegacy;
    }, function (_externalDeserializeNotepack_decodeJs) {
      notepackDecode = _externalDeserializeNotepack_decodeJs.notepackDecode;
    }, function (_externalDeserializeNotepack_encodeJs) {
      notepackEncode = _externalDeserializeNotepack_encodeJs.notepackEncode;
    }],
    execute: function () {
      VERSION = 2;
      MAGIC = 0x4E4F4343;
      CHUNK_ALIGN_AS = 8;
      _export("CCON", CCON = /*#__PURE__*/function () {
        function CCON(document, chunks) {
          this._document = document;
          this._chunks = chunks;
        }
        _createClass(CCON, [{
          key: "document",
          get: function get() {
            return this._document;
          }
        }, {
          key: "chunks",
          get: function get() {
            return this._chunks;
          }
        }]);
        return CCON;
      }());
      _export("InvalidCCONError", InvalidCCONError = /*#__PURE__*/function (_Error) {
        _inheritsLoose(InvalidCCONError, _Error);
        function InvalidCCONError() {
          return _Error.apply(this, arguments) || this;
        }
        return InvalidCCONError;
      }( /*#__PURE__*/_wrapNativeSuper(Error)));
      _export("BufferBuilder", BufferBuilder = /*#__PURE__*/function () {
        function BufferBuilder() {
          this._viewOrPaddings = [];
          this._length = 0;
        }
        var _proto = BufferBuilder.prototype;
        _proto.alignAs = function alignAs(align) {
          if (align !== 0) {
            var remainder = this._length % align;
            if (remainder !== 0) {
              var padding = align - remainder;
              this._viewOrPaddings.push(padding);
              this._length += padding;
              return padding;
            }
          }
          return 0;
        };
        _proto.append = function append(view) {
          var result = this._length;
          this._viewOrPaddings.push(view);
          this._length += view.byteLength;
          return result;
        };
        _proto.get = function get() {
          var result = new Uint8Array(this._length);
          var counter = 0;
          this._viewOrPaddings.forEach(function (viewOrPadding) {
            if (typeof viewOrPadding === 'number') {
              counter += viewOrPadding;
            } else {
              result.set(new Uint8Array(viewOrPadding.buffer, viewOrPadding.byteOffset, viewOrPadding.byteLength), counter);
              counter += viewOrPadding.byteLength;
            }
          });
          return result;
        };
        _createClass(BufferBuilder, [{
          key: "byteLength",
          get: function get() {
            return this._length;
          }
        }]);
        return BufferBuilder;
      }());
      cclegacy.internal.decodeCCONBinary = decodeCCONBinary;
      cclegacy.internal.CCON = CCON;
    }
  };
});