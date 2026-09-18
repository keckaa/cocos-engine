System.register("q-bundled:///fs/cocos/2d/assets/bitmap-font.js", ["../../core/data/decorators/index.js", "./font.js", "./sprite-frame.js", "../../core/index.js", "../utils/index.js"], function (_export, _context) {
  "use strict";

  var ccclass, type, serializable, editable, Font, SpriteFrame, cclegacy, js, warnID, getSymbolCodeAt, _dec, _dec2, _class3, _class4, _initializer, _initializer2, _initializer3, _initializer4, FontLetterDefinition, FontAtlas, BitmapFont;
  function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }
  function _inheritsLoose(subClass, superClass) { subClass.prototype = Object.create(superClass.prototype); subClass.prototype.constructor = subClass; _setPrototypeOf(subClass, superClass); }
  function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }
  function _applyDecoratedInitializer(target, property, decorators, initializer) {
    return decorators.slice().reverse().reduce(function (decoratedInitializer, decorator) {
      return decorator(target, property, decoratedInitializer) || decoratedInitializer;
    }, initializer);
  }
  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }
  function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
  function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); } /*
                                                                                                                                                                                                                                                                                                                                                                                             Copyright (c) 2013-2016 Chukong Technologies Inc.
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
  return {
    setters: [function (_coreDataDecoratorsIndexJs) {
      ccclass = _coreDataDecoratorsIndexJs.ccclass;
      type = _coreDataDecoratorsIndexJs.type;
      serializable = _coreDataDecoratorsIndexJs.serializable;
      editable = _coreDataDecoratorsIndexJs.editable;
    }, function (_fontJs) {
      Font = _fontJs.Font;
    }, function (_spriteFrameJs) {
      SpriteFrame = _spriteFrameJs.SpriteFrame;
    }, function (_coreIndexJs) {
      cclegacy = _coreIndexJs.cclegacy;
      js = _coreIndexJs.js;
      warnID = _coreIndexJs.warnID;
    }, function (_utilsIndexJs) {
      getSymbolCodeAt = _utilsIndexJs.getSymbolCodeAt;
    }],
    execute: function () {
      _export("FontLetterDefinition", FontLetterDefinition = function FontLetterDefinition() {
        this.u = 0;
        this.v = 0;
        this.w = 0;
        this.h = 0;
        this.offsetX = 0;
        this.offsetY = 0;
        this.valid = false;
        this.xAdvance = 0;
      });
      _export("FontAtlas", FontAtlas = /*#__PURE__*/function () {
        function FontAtlas(texture) {
          this.letterDefinitions = {};
          this._texture = null;
          this.texture = texture;
        }
        var _proto = FontAtlas.prototype;
        _proto.addLetterDefinitions = function addLetterDefinitions(letter, letterDefinition) {
          this.letterDefinitions[letter] = letterDefinition;
        };
        _proto.cloneLetterDefinition = function cloneLetterDefinition() {
          var copyLetterDefinitions = {};
          for (var _key in this.letterDefinitions) {
            var value = new FontLetterDefinition();
            js.mixin(value, this.letterDefinitions[_key]);
            copyLetterDefinitions[_key] = value;
          }
          return copyLetterDefinitions;
        };
        _proto.getTexture = function getTexture() {
          return this._texture;
        };
        _proto.getLetter = function getLetter(key) {
          return this.letterDefinitions[key];
        };
        _proto.getLetterDefinitionForChar = function getLetterDefinitionForChar(_char, labelInfo) {
          var key = getSymbolCodeAt(_char, 0);
          var hasKey = Object.prototype.hasOwnProperty.call(this.letterDefinitions, key);
          var letter = null;
          if (hasKey) {
            letter = this.letterDefinitions[key];
          }
          return letter;
        };
        _proto.clear = function clear() {
          this.letterDefinitions = {};
        };
        _createClass(FontAtlas, [{
          key: "texture",
          get: function get() {
            return this._texture;
          },
          set: function set(texture) {
            var oldTexture = this._texture;
            if (oldTexture === texture) return;
            if (oldTexture) {
              oldTexture.decRef(false);
              if (oldTexture.refCount <= 0) {
                oldTexture.destroy();
              }
            }
            if (texture) {
              texture.addRef();
            }
            this._texture = texture;
          }
        }]);
        return FontAtlas;
      }());
      /**
       * @en Class for BitmapFont handling.
       * @zh 位图字体资源类。
       */
      _export("BitmapFont", BitmapFont = (_dec = ccclass('cc.BitmapFont'), _dec2 = type(SpriteFrame), _dec(_class3 = (_class4 = /*#__PURE__*/function (_Font) {
        _inheritsLoose(BitmapFont, _Font);
        /**
         * @deprecated since v3.7.0, this is an engine private interface that will be removed in the future.
         */

        function BitmapFont() {
          var _this;
          _this = _Font.call(this) || this;
          /**
           * @deprecated since v3.7.0, Useless Code.
           */
          _this.fntDataStr = _initializer && _initializer();
          /**
           * @en [[SpriteFrame]] of the bitmap font.
           * @zh 位图字体所使用的精灵。
           */
          _this.spriteFrame = _initializer2 && _initializer2();
          /**
           * @en The font size.
           * @zh 文字尺寸。
           */
          _this.fontSize = _initializer3 && _initializer3();
          /**
           * @en Font configuration.
           * @zh 字体配置。
           */
          _this.fntConfig = _initializer4 && _initializer4();
          return _this;
        }
        var _proto2 = BitmapFont.prototype;
        _proto2.onLoaded = function onLoaded() {
          var spriteFrame = this.spriteFrame;
          if (!this.fontDefDictionary && spriteFrame) {
            this.fontDefDictionary = new FontAtlas(spriteFrame.texture);
          }
          var fntConfig = this.fntConfig;
          if (!fntConfig) {
            warnID(16376);
            return;
          }
          var fontDict = fntConfig.fontDefDictionary;
          for (var fontDef in fontDict) {
            var info = fontDict[fontDef];
            var letter = new FontLetterDefinition();
            var rect = info.rect;
            letter.offsetX = info.xOffset;
            letter.offsetY = info.yOffset;
            letter.w = rect.width;
            letter.h = rect.height;
            letter.u = rect.x;
            letter.v = rect.y;
            letter.valid = true;
            letter.xAdvance = info.xAdvance;
            this.fontDefDictionary.addLetterDefinitions(fontDef, letter);
          }
        };
        return BitmapFont;
      }(Font), (_initializer = _applyDecoratedInitializer(_class4.prototype, "fntDataStr", [serializable, editable], function () {
        return '';
      }), _initializer2 = _applyDecoratedInitializer(_class4.prototype, "spriteFrame", [_dec2], function () {
        return null;
      }), _initializer3 = _applyDecoratedInitializer(_class4.prototype, "fontSize", [serializable, editable], function () {
        return -1;
      }), _initializer4 = _applyDecoratedInitializer(_class4.prototype, "fntConfig", [serializable, editable], function () {
        return null;
      })), _class4)) || _class3));
      cclegacy.BitmapFont = BitmapFont;
    }
  };
});