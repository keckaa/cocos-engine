System.register("q-bundled:///fs/cocos/spine/lib/spine-binary.js", [], function (_export, _context) {
  "use strict";

  var DataInput, SkeletonBinary;
  function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
  function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
  return {
    setters: [],
    execute: function () {
      _export("DataInput", DataInput = /*#__PURE__*/function () {
        function DataInput(binary) {
          // zh: 当前读取位置 (基于 Uint8Array 的索引), en: current read position (based on the index of Uint8Array)
          this.cursor = void 0;
          this.data = void 0;
          this.data = binary;
          this.cursor = 0;
        }

        // zh: 获取剩余可读字节数, en: get remaining readable bytes
        _createClass(DataInput, [{
          key: "remaining",
          get: function get() {
            return this.data.length - this.cursor;
          }
        }]);
        return DataInput;
      }());
      _export("SkeletonBinary", SkeletonBinary = /*#__PURE__*/function () {
        function SkeletonBinary() {}
        SkeletonBinary.readString = function readString(input) {
          var length = this.readVarint(input, true);
          if (length === 0) return null;

          // zh: 注意: 原 C++ 代码中 length - 1 是因为末尾有 \0, 
          // en: Note: length - 1 in original C++ code is because there is a \0 at the end
          var bytes = input.data.subarray(input.cursor, input.cursor + length - 1);
          input.cursor += length - 1;

          // zh: 转换为字符串 (假设是 UTF-8 编码), en: convert to string (assume it's UTF-8 encoding)
          return new TextDecoder().decode(bytes);
        }

        // zh: 读取变长整数 (Varint), en: read variable-length integer (Varint)
        ;
        SkeletonBinary.readVarint = function readVarint(input, optimizePositive) {
          var value = 0;
          var shift = 0;
          var b;
          do {
            b = this.readByte(input);
            value |= (b & 0x7F) << shift;
            shift += 7;
          } while (b & 0x80 && shift < 32); // zh: 最多 5 字节 (32 bits), en: at most 5 bytes (32 bits)

          // zh: 处理符号优化, en: handle sign optimization
          if (!optimizePositive) {
            // zh: 无符号右移, en: unsigned right shift
            value = value >>> 1 ^ -(value & 1);
          }
          return value;
        };
        SkeletonBinary.readByte = function readByte(input) {
          if (input.cursor >= input.data.length) {
            throw new Error("Buffer underflow");
          }
          return input.data[input.cursor++];
        };
        SkeletonBinary.readInt = function readInt(input) {
          if (input.remaining < 4) throw new Error("Buffer underflow");
          var b1 = input.data[input.cursor++];
          var b2 = input.data[input.cursor++];
          var b3 = input.data[input.cursor++];
          var b4 = input.data[input.cursor++];

          // zh: 合并为大端序有符号整数, 
          // en: merge to big-endian signed integer
          var value = b1 << 24 | b2 << 16 | b3 << 8 | b4;

          // zh: 转换为 32 位有符号整数 (处理溢出), 
          // en: convert to 32-bit signed integer (handle overflow)
          return value | 0; // 或 return value >> 0;
        };
        return SkeletonBinary;
      }());
    }
  };
});