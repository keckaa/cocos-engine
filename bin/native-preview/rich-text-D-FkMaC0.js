System.register(['./index-DuJlV67f.js', './node-event-bdeBGzxc.js', './global-exports-h5aS7I8G.js', './system-info-DPlhJ1GK.js', './sprite-frame-BD0GZRET.js', './sprite-Yvladi-k.js', './label-bPNZckc3.js', './prefab-CPcDRscV.js', './layers-YjzJ_euR.js', './find-DruSecV1.js', './sprite-renderer--Ohe881s.js', './ui-renderer-Cz5uOuyO.js'], (function (exports) {
    'use strict';
    var Vec2, ccclass, type, applyDecoratedInitializer, requireComponent, executionOrder, Color, serializable, _applyDecoratedDescriptor, Component, NodeEventType, cclegacy, Pool, assert, warnID, CCObjectFlags, SpriteAtlas, Sprite, Label, HorizontalTextAlignment, VerticalTextAlignment, Font, CacheMode, TTFFont, getEnglishWordPartAtFirst, getEnglishWordPartAtLast, fragmentText, BASELINE_RATIO, getSymbolAt, isUnicodeCJK, isUnicodeSpace, Node, UITransform;
    return {
        setters: [function (module) {
            Vec2 = module.V;
            ccclass = module.c;
            type = module.t;
            applyDecoratedInitializer = module.a;
            requireComponent = module.r;
            executionOrder = module.E;
            Color = module.C;
            serializable = module.s;
        }, function (module) {
            _applyDecoratedDescriptor = module._;
            Component = module.C;
            NodeEventType = module.N;
        }, function (module) {
            cclegacy = module.c;
        }, function (module) {
            Pool = module.T;
            assert = module.A;
            warnID = module.w;
            CCObjectFlags = module.c;
        }, null, function (module) {
            SpriteAtlas = module.b;
            Sprite = module.S;
        }, function (module) {
            Label = module.L;
            HorizontalTextAlignment = module.H;
            VerticalTextAlignment = module.V;
            Font = module.n;
            CacheMode = module.j;
            TTFFont = module.T;
            getEnglishWordPartAtFirst = module.r;
            getEnglishWordPartAtLast = module.t;
            fragmentText = module.f;
            BASELINE_RATIO = module.B;
            getSymbolAt = module.a;
            isUnicodeCJK = module.d;
            isUnicodeSpace = module.i;
        }, function (module) {
            Node = module.N;
        }, null, null, null, function (module) {
            UITransform = module.j;
        }],
        execute: (function () {

            const eventRegx = /^(click)(\s)*=|(param)(\s)*=/;
            const imageAttrReg = /(\s)*src(\s)*=|(\s)*height(\s)*=|(\s)*width(\s)*=|(\s)*align(\s)*=|(\s)*offset(\s)*=|(\s)*click(\s)*=|(\s)*param(\s)*=/;
            class HtmlTextParser {
              constructor() {
                this._specialSymbolArray = [];
                this._stack = [];
                this._resultObjectArray = [];
                this._specialSymbolArray.push([/&lt;/g, '<']);
                this._specialSymbolArray.push([/&gt;/g, '>']);
                this._specialSymbolArray.push([/&amp;/g, '&']);
                this._specialSymbolArray.push([/&quot;/g, '"']);
                this._specialSymbolArray.push([/&apos;/g, '\'']);
              }
              parse(htmlString) {
                this._resultObjectArray.length = 0;
                this._stack.length = 0;
                let startIndex = 0;
                const length = htmlString.length;
                while (startIndex < length) {
                  let tagEndIndex = htmlString.indexOf('>', startIndex);
                  let tagBeginIndex = -1;
                  if (tagEndIndex >= 0) {
                    tagBeginIndex = htmlString.lastIndexOf('<', tagEndIndex);
                    const noTagBegin = tagBeginIndex < startIndex - 1;
                    if (noTagBegin) {
                      tagBeginIndex = htmlString.indexOf('<', tagEndIndex + 1);
                      tagEndIndex = htmlString.indexOf('>', tagBeginIndex + 1);
                    }
                  }
                  if (tagBeginIndex < 0) {
                    this._stack.pop();
                    this._processResult(htmlString.substring(startIndex));
                    startIndex = length;
                  } else {
                    let newStr = htmlString.substring(startIndex, tagBeginIndex);
                    const tagStr = htmlString.substring(tagBeginIndex + 1, tagEndIndex);
                    if (tagStr === '') newStr = htmlString.substring(startIndex, tagEndIndex + 1);
                    this._processResult(newStr);
                    if (tagEndIndex === -1) {
                      tagEndIndex = tagBeginIndex;
                    } else if (htmlString.charAt(tagBeginIndex + 1) === '/') {
                      this._stack.pop();
                    } else {
                      this._addToStack(tagStr);
                    }
                    startIndex = tagEndIndex + 1;
                  }
                }
                return this._resultObjectArray;
              }
              _attributeToObject(attribute) {
                attribute = attribute.trim();
                const obj = {};
                let header = /^(color|size)(\s)*=/.exec(attribute);
                let tagName = '';
                let nextSpace = 0;
                let eventHandlerString = '';
                if (header) {
                  tagName = header[0];
                  attribute = attribute.substring(tagName.length).trim();
                  if (attribute === '') {
                    return obj;
                  }
                  nextSpace = attribute.indexOf(' ');
                  switch (tagName[0]) {
                    case 'c':
                      if (nextSpace > -1) {
                        obj.color = attribute.substring(0, nextSpace).trim();
                      } else {
                        obj.color = attribute;
                      }
                      break;
                    case 's':
                      obj.size = parseInt(attribute);
                      break;
                  }
                  if (nextSpace > -1) {
                    eventHandlerString = attribute.substring(nextSpace + 1).trim();
                    obj.event = this._processEventHandler(eventHandlerString);
                  }
                  return obj;
                }
                header = /^(br(\s)*\/)/.exec(attribute);
                if (header && header[0].length > 0) {
                  tagName = header[0].trim();
                  if (tagName.startsWith('br') && tagName[tagName.length - 1] === '/') {
                    obj.isNewLine = true;
                    this._resultObjectArray.push({
                      text: '',
                      style: {
                        isNewLine: true
                      }
                    });
                    return obj;
                  }
                }
                header = /^(img(\s)*src(\s)*=[^>]+\/)/.exec(attribute);
                let remainingArgument = '';
                let rightQuot = -1;
                if (header && header[0].length > 0) {
                  tagName = header[0].trim();
                  if (tagName.startsWith('img') && tagName[tagName.length - 1] === '/') {
                    header = imageAttrReg.exec(attribute);
                    let tagValue;
                    let isValidImageTag = false;
                    while (header) {
                      attribute = attribute.substring(attribute.indexOf(header[0]));
                      tagName = attribute.substring(0, header[0].length);
                      const originTagNameLength = tagName.length;
                      tagName = tagName.replace(/[^a-zA-Z]/g, '').trim();
                      tagName = tagName.toLowerCase();
                      remainingArgument = attribute.substring(originTagNameLength).trim();
                      if (tagName === 'src') {
                        rightQuot = this.getRightQuotationIndex(remainingArgument);
                      } else {
                        rightQuot = -1;
                      }
                      nextSpace = remainingArgument.indexOf(' ', rightQuot + 1 >= remainingArgument.length ? -1 : rightQuot + 1);
                      tagValue = nextSpace > -1 ? remainingArgument.substring(0, nextSpace) : remainingArgument;
                      attribute = remainingArgument.substring(nextSpace).trim();
                      if (tagValue.endsWith('/')) {
                        tagValue = tagValue.slice(0, -1);
                      }
                      if (tagName === 'src') {
                        switch (tagValue.charCodeAt(0)) {
                          case 34:
                          case 39:
                            isValidImageTag = true;
                            tagValue = tagValue.slice(1, -1);
                            break;
                        }
                        obj.isImage = true;
                        obj.src = tagValue;
                      } else if (tagName === 'height') {
                        obj.imageHeight = parseInt(tagValue);
                      } else if (tagName === 'width') {
                        obj.imageWidth = parseInt(tagValue);
                      } else if (tagName === 'align') {
                        switch (tagValue.charCodeAt(0)) {
                          case 34:
                          case 39:
                            tagValue = tagValue.slice(1, -1);
                            break;
                        }
                        obj.imageAlign = tagValue.toLowerCase();
                      } else if (tagName === 'offset') {
                        obj.imageOffset = tagValue;
                      } else if (tagName === 'click') {
                        obj.event = this._processEventHandler(`${tagName}=${tagValue}`);
                      }
                      if (obj.event && tagName === 'param') {
                        obj.event[tagName] = tagValue.replace(/^"|"$/g, '');
                      }
                      header = imageAttrReg.exec(attribute);
                    }
                    if (isValidImageTag && obj.isImage) {
                      this._resultObjectArray.push({
                        text: '',
                        style: obj
                      });
                    }
                    return {};
                  }
                }
                header = /^(outline(\s)*[^>]*)/.exec(attribute);
                if (header) {
                  attribute = header[0].substring('outline'.length).trim();
                  const defaultOutlineObject = {
                    color: '#ffffff',
                    width: 1
                  };
                  if (attribute) {
                    const outlineAttrReg = /(\s)*color(\s)*=|(\s)*width(\s)*=|(\s)*click(\s)*=|(\s)*param(\s)*=/;
                    header = outlineAttrReg.exec(attribute);
                    let tagValue;
                    while (header) {
                      attribute = attribute.substring(attribute.indexOf(header[0]));
                      tagName = attribute.substring(0, header[0].length);
                      remainingArgument = attribute.substring(tagName.length).trim();
                      nextSpace = remainingArgument.indexOf(' ');
                      if (nextSpace > -1) {
                        tagValue = remainingArgument.substring(0, nextSpace);
                      } else {
                        tagValue = remainingArgument;
                      }
                      tagName = tagName.replace(/[^a-zA-Z]/g, '').trim();
                      tagName = tagName.toLowerCase();
                      attribute = remainingArgument.substring(nextSpace).trim();
                      if (tagName === 'click') {
                        obj.event = this._processEventHandler(`${tagName}=${tagValue}`);
                      } else if (tagName === 'color') {
                        defaultOutlineObject.color = tagValue;
                      } else if (tagName === 'width') {
                        defaultOutlineObject.width = parseInt(tagValue);
                      }
                      if (obj.event && tagName === 'param') {
                        obj.event[tagName] = tagValue.replace(/^"|"$/g, '');
                      }
                      header = outlineAttrReg.exec(attribute);
                    }
                  }
                  obj.outline = defaultOutlineObject;
                }
                header = /^(on|u|b|i)(\s)*/.exec(attribute);
                if (header && header[0].length > 0) {
                  tagName = header[0];
                  attribute = attribute.substring(tagName.length).trim();
                  switch (tagName[0]) {
                    case 'u':
                      obj.underline = true;
                      break;
                    case 'i':
                      obj.italic = true;
                      break;
                    case 'b':
                      obj.bold = true;
                      break;
                  }
                  if (attribute === '') {
                    return obj;
                  }
                  obj.event = this._processEventHandler(attribute);
                }
                return obj;
              }
              getRightQuotationIndex(remainingArgument) {
                let leftQuot = -1;
                let rightQuot = -1;
                const leftSingleQuot = remainingArgument.indexOf('\'');
                const leftDoubleQuot = remainingArgument.indexOf('"');
                const useSingleQuot = leftSingleQuot > -1 && (leftSingleQuot < leftDoubleQuot || leftDoubleQuot === -1);
                const useDoubleQuot = leftDoubleQuot > -1 && (leftDoubleQuot < leftSingleQuot || leftSingleQuot === -1);
                if (useSingleQuot) {
                  leftQuot = leftSingleQuot;
                  rightQuot = remainingArgument.indexOf('\'', leftQuot + 1 >= remainingArgument.length ? -1 : leftQuot + 1);
                } else if (useDoubleQuot) {
                  leftQuot = leftDoubleQuot;
                  rightQuot = remainingArgument.indexOf('"', leftQuot + 1 >= remainingArgument.length ? -1 : leftQuot + 1);
                }
                return rightQuot;
              }
              _processEventHandler(eventString) {
                const obj = {};
                let index = 0;
                let isValidTag = false;
                let eventNames = eventRegx.exec(eventString);
                while (eventNames) {
                  let eventName = eventNames[0];
                  let eventValue = '';
                  isValidTag = false;
                  eventString = eventString.substring(eventName.length).trim();
                  if (eventString.charAt(0) === '"') {
                    index = eventString.indexOf('"', 1);
                    if (index > -1) {
                      eventValue = eventString.substring(1, index).trim();
                      isValidTag = true;
                    }
                    index++;
                  } else if (eventString.charAt(0) === '\'') {
                    index = eventString.indexOf('\'', 1);
                    if (index > -1) {
                      eventValue = eventString.substring(1, index).trim();
                      isValidTag = true;
                    }
                    index++;
                  } else {
                    const match = /(\S)+/.exec(eventString);
                    if (match) {
                      eventValue = match[0];
                    } else {
                      eventValue = '';
                    }
                    index = eventValue.length;
                  }
                  if (isValidTag) {
                    eventName = eventName.substring(0, eventName.length - 1).trim();
                    obj[eventName] = eventValue;
                  }
                  eventString = eventString.substring(index).trim();
                  eventNames = eventRegx.exec(eventString);
                }
                return obj;
              }
              _addToStack(attribute) {
                const obj = this._attributeToObject(attribute);
                if (this._stack.length === 0) {
                  this._stack.push(obj);
                } else {
                  if (obj.isNewLine || obj.isImage) {
                    return;
                  }
                  const previousTagObj = this._stack[this._stack.length - 1];
                  for (const key in previousTagObj) {
                    if (!obj[key]) {
                      obj[key] = previousTagObj[key];
                    }
                  }
                  this._stack.push(obj);
                }
              }
              _processResult(value) {
                if (value.length === 0) {
                  return;
                }
                value = this._escapeSpecialSymbol(value);
                if (this._stack.length > 0) {
                  this._resultObjectArray.push({
                    text: value,
                    style: this._stack[this._stack.length - 1]
                  });
                } else {
                  this._resultObjectArray.push({
                    text: value
                  });
                }
              }
              _escapeSpecialSymbol(str) {
                for (const symbolArr of this._specialSymbolArray) {
                  const key = symbolArr[0];
                  const value = symbolArr[1];
                  str = str.replace(key, value);
                }
                return str;
              }
            } exports("H", HtmlTextParser);

            var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _class, _class2, _initializer, _initializer2, _initializer3, _initializer4, _initializer5, _initializer6, _initializer7, _initializer8, _initializer9, _initializer10, _initializer11, _initializer12, _initializer13, _initializer14, _class3;
            const _htmlTextParser = new HtmlTextParser();
            const RichTextChildName = 'RICHTEXT_CHILD';
            const RichTextChildImageName = 'RICHTEXT_Image_CHILD';
            const _tempSize = new Vec2();
            const _tempSizeLeft = new Vec2();
            const labelPool = new Pool(seg => {
              {
                assert(!seg.node.parent, 'Recycling node\'s parent should be null!');
              }
              if (!cclegacy.isValid(seg.node)) {
                return false;
              } else {
                const label = seg.node.getComponent(Label);
                if (label) {
                  label.outlineWidth = 0;
                }
              }
              return true;
            }, 20);
            const imagePool = new Pool(seg => {
              {
                assert(!seg.node.parent, 'Recycling node\'s parent should be null!');
              }
              return cclegacy.isValid(seg.node);
            }, 10);
            function createSegment(type) {
              return {
                node: new Node(type),
                comp: null,
                lineCount: 0,
                styleIndex: 0,
                imageOffset: '',
                clickParam: '',
                clickHandler: '',
                type
              };
            }
            function getSegmentByPool(type, content) {
              let seg;
              if (type === RichTextChildName) {
                seg = labelPool._get();
              } else if (type === RichTextChildImageName) {
                seg = imagePool._get();
              }
              seg = seg || createSegment(type);
              let node = seg.node;
              if (!node) {
                node = new Node(type);
              }
              node.hideFlags |= CCObjectFlags.DontSave | CCObjectFlags.HideInHierarchy;
              node.active = true;
              if (type === RichTextChildImageName) {
                seg.comp = node.getComponent(Sprite) || node.addComponent(Sprite);
                seg.comp.spriteFrame = content;
                seg.comp.type = Sprite.Type.SLICED;
                seg.comp.sizeMode = Sprite.SizeMode.CUSTOM;
              } else {
                seg.comp = node.getComponent(Label) || node.addComponent(Label);
                seg.comp.string = content;
                seg.comp.horizontalAlign = HorizontalTextAlignment.LEFT;
                seg.comp.verticalAlign = VerticalTextAlignment.TOP;
                seg.comp.underlineHeight = 2;
              }
              node.setPosition(0, 0, 0);
              const trans = node._getUITransformComp();
              trans.setAnchorPoint(0.5, 0.5);
              seg.node = node;
              seg.lineCount = 0;
              seg.styleIndex = 0;
              seg.imageOffset = '';
              seg.clickParam = '';
              seg.clickHandler = '';
              return seg;
            }
            let RichText = exports("R", (_dec = ccclass('cc.RichText'), _dec2 = requireComponent(UITransform), _dec3 = executionOrder(110), _dec4 = type(HorizontalTextAlignment), _dec5 = type(VerticalTextAlignment), _dec6 = type(Color), _dec7 = type(Font), _dec8 = type(CacheMode), _dec9 = type(SpriteAtlas), _dec(_class = _dec2(_class = _dec3(_class = (_class2 = (_class3 = class RichText extends Component {
              get string() {
                return this._string;
              }
              set string(value) {
                if (this._string === value) {
                  return;
                }
                this._string = value;
                this._updateRichTextStatus();
              }
              get horizontalAlign() {
                return this._horizontalAlign;
              }
              set horizontalAlign(value) {
                if (this.horizontalAlign === value) {
                  return;
                }
                this._horizontalAlign = value;
                this._layoutDirty = true;
                this._updateRichTextStatus();
              }
              get verticalAlign() {
                return this._verticalAlign;
              }
              set verticalAlign(value) {
                if (this._verticalAlign === value) {
                  return;
                }
                this._verticalAlign = value;
                this._layoutDirty = true;
                this._updateRichTextStatus();
              }
              get fontSize() {
                return this._fontSize;
              }
              set fontSize(value) {
                if (this._fontSize === value) {
                  return;
                }
                this._fontSize = value;
                this._layoutDirty = true;
                this._updateRichTextStatus();
              }
              get fontColor() {
                return this._fontColor;
              }
              set fontColor(value) {
                if (this._fontColor === value) {
                  return;
                }
                this._fontColor = value;
                this._updateTextDefaultColor();
              }
              get fontFamily() {
                return this._fontFamily;
              }
              set fontFamily(value) {
                if (this._fontFamily === value) return;
                this._fontFamily = value;
                this._layoutDirty = true;
                this._updateRichTextStatus();
              }
              get font() {
                return this._font;
              }
              set font(value) {
                if (this._font === value) {
                  return;
                }
                this._font = value;
                this._layoutDirty = true;
                if (this._font) {
                  this.useSystemFont = false;
                  this._onTTFLoaded();
                } else {
                  this.useSystemFont = true;
                }
                this._updateRichTextStatus();
              }
              get useSystemFont() {
                return this._isSystemFontUsed;
              }
              set useSystemFont(value) {
                if (this._isSystemFontUsed === value) {
                  return;
                }
                this._isSystemFontUsed = value;
                this._layoutDirty = true;
                this._updateRichTextStatus();
              }
              get cacheMode() {
                return this._cacheMode;
              }
              set cacheMode(value) {
                if (this._cacheMode === value) {
                  return;
                }
                this._cacheMode = value;
                this._updateRichTextStatus();
              }
              get maxWidth() {
                return this._maxWidth;
              }
              set maxWidth(value) {
                if (this._maxWidth === value) {
                  return;
                }
                this._maxWidth = value;
                this._layoutDirty = true;
                this._updateRichTextStatus();
              }
              get lineHeight() {
                return this._lineHeight;
              }
              set lineHeight(value) {
                if (this._lineHeight === value) {
                  return;
                }
                this._lineHeight = value;
                this._layoutDirty = true;
                this._updateRichTextStatus();
              }
              get imageAtlas() {
                return this._imageAtlas;
              }
              set imageAtlas(value) {
                if (this._imageAtlas === value) {
                  return;
                }
                this._imageAtlas = value;
                this._layoutDirty = true;
                this._updateRichTextStatus();
              }
              get handleTouchEvent() {
                return this._handleTouchEvent;
              }
              set handleTouchEvent(value) {
                if (this._handleTouchEvent === value) {
                  return;
                }
                this._handleTouchEvent = value;
                if (this.enabledInHierarchy) {
                  if (this.handleTouchEvent) {
                    this._addEventListeners();
                  } else {
                    this._removeEventListeners();
                  }
                }
              }
              constructor() {
                super();
                this._lineHeight = _initializer && _initializer();
                this._string = _initializer2 && _initializer2();
                this._horizontalAlign = _initializer3 && _initializer3();
                this._verticalAlign = _initializer4 && _initializer4();
                this._fontSize = _initializer5 && _initializer5();
                this._fontColor = _initializer6 && _initializer6();
                this._maxWidth = _initializer7 && _initializer7();
                this._fontFamily = _initializer8 && _initializer8();
                this._font = _initializer9 && _initializer9();
                this._isSystemFontUsed = _initializer10 && _initializer10();
                this._userDefinedFont = _initializer11 && _initializer11();
                this._cacheMode = _initializer12 && _initializer12();
                this._imageAtlas = _initializer13 && _initializer13();
                this._handleTouchEvent = _initializer14 && _initializer14();
                this._textArray = [];
                this._segments = [];
                this._labelSegmentsCache = [];
                this._linesWidth = [];
                this._lineCount = 1;
                this._labelWidth = 0;
                this._labelHeight = 0;
                this._layoutDirty = true;
                this._lineOffsetX = 0;
                this._labelChildrenNum = 0;
                this._updateRichTextStatus = this._updateRichText;
              }
              onLoad() {
                this.node.on(NodeEventType.LAYER_CHANGED, this._applyLayer, this);
                this.node.on(NodeEventType.ANCHOR_CHANGED, this._updateRichTextPosition, this);
              }
              onEnable() {
                if (this.handleTouchEvent) {
                  this._addEventListeners();
                }
                this._updateRichText();
                this._activateChildren(true);
              }
              onDisable() {
                if (this.handleTouchEvent) {
                  this._removeEventListeners();
                }
                this._activateChildren(false);
              }
              onRestore() {
                {
                  return;
                }
              }
              onDestroy() {
                this._segments.forEach(seg => {
                  seg.node.removeFromParent();
                  if (seg.type === RichTextChildName) {
                    labelPool.put(seg);
                  } else if (seg.type === RichTextChildImageName) {
                    imagePool.put(seg);
                  }
                });
                this.node.off(NodeEventType.ANCHOR_CHANGED, this._updateRichTextPosition, this);
                this.node.off(NodeEventType.LAYER_CHANGED, this._applyLayer, this);
              }
              _addEventListeners() {
                this.node.on(NodeEventType.TOUCH_END, this._onTouchEnded, this);
              }
              _removeEventListeners() {
                this.node.off(NodeEventType.TOUCH_END, this._onTouchEnded, this);
              }
              _updateLabelSegmentTextAttributes() {
                this._segments.forEach(item => {
                  this._applyTextAttribute(item);
                });
              }
              _createFontLabel(str) {
                return getSegmentByPool(RichTextChildName, str);
              }
              _createImage(spriteFrame) {
                return getSegmentByPool(RichTextChildImageName, spriteFrame);
              }
              _onTTFLoaded() {
                if (this._font instanceof TTFFont) {
                  this._layoutDirty = true;
                  this._updateRichText();
                } else {
                  this._layoutDirty = true;
                  this._updateRichText();
                }
              }
              splitLongStringApproximatelyIn2048(text, styleIndex) {
                const approxSize = text.length * this.fontSize;
                const partStringArr = [];
                if (approxSize <= 2048 * 0.8) {
                  partStringArr.push(text);
                  return partStringArr;
                }
                this._calculateSize(_tempSize, styleIndex, text);
                if (_tempSize.x < 2048) {
                  partStringArr.push(text);
                } else {
                  const multilineTexts = text.split('\n');
                  for (let i = 0; i < multilineTexts.length; i++) {
                    this._calculateSize(_tempSize, styleIndex, multilineTexts[i]);
                    if (_tempSize.x < 2048) {
                      partStringArr.push(multilineTexts[i]);
                    } else {
                      const thisPartSplitResultArr = this.splitLongStringOver2048(multilineTexts[i], styleIndex);
                      partStringArr.push(...thisPartSplitResultArr);
                    }
                  }
                }
                return partStringArr;
              }
              splitLongStringOver2048(text, styleIndex) {
                const partStringArr = [];
                const longStr = text;
                let curStart = 0;
                let curEnd = longStr.length / 2;
                let curString = longStr.substring(curStart, curEnd);
                let leftString = longStr.substring(curEnd);
                const curStringSize = this._calculateSize(_tempSize, styleIndex, curString);
                const leftStringSize = this._calculateSize(_tempSizeLeft, styleIndex, leftString);
                let maxWidth = this._maxWidth;
                if (this._maxWidth === 0) {
                  maxWidth = 2047.9;
                }
                const lineCountForOnePart = 1;
                const sizeForOnePart = lineCountForOnePart * maxWidth;
                while (curStringSize.x > sizeForOnePart) {
                  curEnd /= 2;
                  if (curEnd < 1) {
                    curEnd *= 2;
                    break;
                  }
                  curString = curString.substring(curStart, curEnd);
                  leftString = longStr.substring(curEnd);
                  this._calculateSize(curStringSize, styleIndex, curString);
                }
                let leftTryTimes = 1000;
                let curWordStep = 1;
                while (leftTryTimes && curStart < text.length) {
                  while (leftTryTimes && curStringSize.x < sizeForOnePart) {
                    const nextPartExec = getEnglishWordPartAtFirst(leftString);
                    if (nextPartExec && nextPartExec.length > 0) {
                      curWordStep = nextPartExec[0].length;
                    }
                    curEnd += curWordStep;
                    curString = longStr.substring(curStart, curEnd);
                    leftString = longStr.substring(curEnd);
                    this._calculateSize(curStringSize, styleIndex, curString);
                    leftTryTimes--;
                  }
                  while (leftTryTimes && curString.length >= 2 && curStringSize.x > sizeForOnePart) {
                    curEnd -= curWordStep;
                    curString = longStr.substring(curStart, curEnd);
                    this._calculateSize(curStringSize, styleIndex, curString);
                    curWordStep = 1;
                    leftTryTimes--;
                  }
                  if (curString.length >= 2) {
                    const lastWordExec = getEnglishWordPartAtLast(curString);
                    if (lastWordExec && lastWordExec.length > 0 && curString !== lastWordExec[0]) {
                      curEnd -= lastWordExec[0].length;
                      curString = longStr.substring(curStart, curEnd);
                    }
                  }
                  partStringArr.push(curString);
                  const partStep = curString.length;
                  curStart = curEnd;
                  curEnd += partStep;
                  curString = longStr.substring(curStart, curEnd);
                  leftString = longStr.substring(curEnd);
                  this._calculateSize(leftStringSize, styleIndex, leftString);
                  this._calculateSize(curStringSize, styleIndex, curString);
                  leftTryTimes--;
                  if (leftStringSize.x < 2048 && curStringSize.x < sizeForOnePart) {
                    partStringArr.push(curString);
                    curStart = text.length;
                    curEnd = text.length;
                    curString = leftString;
                    if (leftString !== '') {
                      partStringArr.push(curString);
                    }
                    break;
                  }
                }
                return partStringArr;
              }
              _measureText(styleIndex, string) {
                const func = s => {
                  const width = this._calculateSize(_tempSize, styleIndex, s).x;
                  return width;
                };
                if (string) {
                  return func(string);
                } else {
                  return func;
                }
              }
              _calculateSize(out, styleIndex, s) {
                let label;
                if (this._labelSegmentsCache.length === 0) {
                  label = this._createFontLabel(s);
                  this._labelSegmentsCache.push(label);
                } else {
                  label = this._labelSegmentsCache[0];
                  label.node.getComponent(Label).string = s;
                }
                label.styleIndex = styleIndex;
                this._applyTextAttribute(label);
                const size = label.node._getUITransformComp().contentSize;
                Vec2.set(out, size.x, size.y);
                return out;
              }
              _onTouchEnded(event) {
                const components = this.node.getComponents(Component);
                this._segments.forEach(seg => {
                  const clickHandler = seg.clickHandler;
                  const clickParam = seg.clickParam;
                  if (clickHandler && this._containsTouchLocation(seg, event.touch.getUILocation())) {
                    components.forEach(component => {
                      const func = component[clickHandler];
                      if (component.enabledInHierarchy && func) {
                        func.call(component, event, clickParam);
                      }
                    });
                    event.propagationStopped = true;
                  }
                });
              }
              _containsTouchLocation(label, point) {
                const comp = label.node.getComponent(UITransform);
                if (!comp) {
                  return false;
                }
                const myRect = comp.getBoundingBoxToWorld();
                return myRect.contains(point);
              }
              _resetState() {
                const children = this.node.children;
                for (let i = children.length - 1; i >= 0; i--) {
                  const child = children[i];
                  if (child.name === RichTextChildName || child.name === RichTextChildImageName) {
                    {
                      assert(child.parent === this.node);
                    }
                    child.parent = null;
                    const segment = createSegment(child.name);
                    segment.node = child;
                    if (child.name === RichTextChildName) {
                      segment.comp = child.getComponent(Label);
                      labelPool.put(segment);
                    } else {
                      segment.comp = child.getComponent(Sprite);
                      imagePool.put(segment);
                    }
                    this._labelChildrenNum--;
                  }
                }
                this._segments.length = 0;
                this._labelSegmentsCache.length = 0;
                this._linesWidth.length = 0;
                this._lineOffsetX = 0;
                this._lineCount = 1;
                this._labelWidth = 0;
                this._labelHeight = 0;
                this._layoutDirty = true;
              }
              _activateChildren(active) {
                for (let i = this.node.children.length - 1; i >= 0; i--) {
                  const child = this.node.children[i];
                  if (child.name === RichTextChildName || child.name === RichTextChildImageName) {
                    child.active = active;
                  }
                }
              }
              _addLabelSegment(stringToken, styleIndex) {
                let labelSegment;
                if (this._labelSegmentsCache.length === 0) {
                  labelSegment = this._createFontLabel(stringToken);
                } else {
                  labelSegment = this._labelSegmentsCache.pop();
                  const label = labelSegment.node.getComponent(Label);
                  if (label) {
                    label.string = stringToken;
                  }
                }
                const labelComp = labelSegment.comp;
                if (labelComp.verticalAlign !== this._verticalAlign) {
                  labelComp.verticalAlign = this._verticalAlign;
                }
                labelSegment.styleIndex = styleIndex;
                labelSegment.lineCount = this._lineCount;
                labelSegment.node._getUITransformComp().setAnchorPoint(0, 0);
                labelSegment.node.layer = this.node.layer;
                this.node.insertChild(labelSegment.node, this._labelChildrenNum++);
                this._applyTextAttribute(labelSegment);
                this._segments.push(labelSegment);
                return labelSegment;
              }
              _updateRichTextWithMaxWidth(labelString, labelWidth, styleIndex) {
                let fragmentWidth = labelWidth;
                let labelSegment;
                if (this._lineOffsetX > 0 && fragmentWidth + this._lineOffsetX > this._maxWidth) {
                  let checkStartIndex = 0;
                  while (this._lineOffsetX <= this._maxWidth) {
                    const checkEndIndex = this._getFirstWordLen(labelString, checkStartIndex, labelString.length);
                    const checkString = labelString.substr(checkStartIndex, checkEndIndex);
                    const checkStringWidth = this._measureText(styleIndex, checkString);
                    if (this._lineOffsetX + checkStringWidth <= this._maxWidth) {
                      this._lineOffsetX += checkStringWidth;
                      checkStartIndex += checkEndIndex;
                    } else {
                      if (checkStartIndex > 0) {
                        const remainingString = labelString.substr(0, checkStartIndex);
                        this._addLabelSegment(remainingString, styleIndex);
                        labelString = labelString.substr(checkStartIndex, labelString.length);
                        fragmentWidth = this._measureText(styleIndex, labelString);
                      }
                      this._updateLineInfo();
                      break;
                    }
                  }
                }
                if (fragmentWidth > this._maxWidth) {
                  const fragments = fragmentText(labelString, fragmentWidth, this._maxWidth, this._measureText(styleIndex));
                  for (let k = 0; k < fragments.length; ++k) {
                    const splitString = fragments[k];
                    labelSegment = this._addLabelSegment(splitString, styleIndex);
                    const labelSize = labelSegment.node._getUITransformComp().contentSize;
                    this._lineOffsetX += labelSize.width;
                    if (fragments.length > 1 && k < fragments.length - 1) {
                      this._updateLineInfo();
                    }
                  }
                } else {
                  this._lineOffsetX += fragmentWidth;
                  this._addLabelSegment(labelString, styleIndex);
                }
              }
              _isLastComponentCR(stringToken) {
                return stringToken.length - 1 === stringToken.lastIndexOf('\n');
              }
              _updateLineInfo() {
                this._linesWidth.push(this._lineOffsetX);
                this._lineOffsetX = 0;
                this._lineCount++;
              }
              _needsUpdateTextLayout(newTextArray) {
                if (this._layoutDirty || !this._textArray || !newTextArray) {
                  return true;
                }
                if (this._textArray.length !== newTextArray.length) {
                  return true;
                }
                for (let i = 0; i < this._textArray.length; i++) {
                  const oldItem = this._textArray[i];
                  const newItem = newTextArray[i];
                  if (oldItem.text !== newItem.text) {
                    return true;
                  } else {
                    const oldStyle = oldItem.style;
                    const newStyle = newItem.style;
                    if (oldStyle) {
                      if (newStyle) {
                        if (!!newStyle.outline !== !!oldStyle.outline) {
                          return true;
                        }
                        if (oldStyle.size !== newStyle.size || oldStyle.italic !== newStyle.italic || oldStyle.isImage !== newStyle.isImage) {
                          return true;
                        }
                        if (oldStyle.src !== newStyle.src || oldStyle.imageAlign !== newStyle.imageAlign || oldStyle.imageHeight !== newStyle.imageHeight || oldStyle.imageWidth !== newStyle.imageWidth || oldStyle.imageOffset !== newStyle.imageOffset) {
                          return true;
                        }
                      } else if (oldStyle.size || oldStyle.italic || oldStyle.isImage || oldStyle.outline) {
                        return true;
                      }
                    } else if (newStyle) {
                      if (newStyle.size || newStyle.italic || newStyle.isImage || newStyle.outline) {
                        return true;
                      }
                    }
                  }
                }
                return false;
              }
              _addRichTextImageElement(richTextElement) {
                if (!richTextElement.style) {
                  return;
                }
                const style = richTextElement.style;
                const spriteFrameName = style.src;
                const spriteFrame = this._imageAtlas && spriteFrameName && this._imageAtlas.getSpriteFrame(spriteFrameName);
                if (!spriteFrame) {
                  warnID(4400);
                } else {
                  const segment = this._createImage(spriteFrame);
                  const uiTransform = segment.node._getUITransformComp();
                  switch (style.imageAlign) {
                    case 'top':
                      uiTransform.setAnchorPoint(0, 1);
                      break;
                    case 'center':
                      uiTransform.setAnchorPoint(0, 0.5);
                      break;
                    default:
                      uiTransform.setAnchorPoint(0, 0);
                      break;
                  }
                  if (style.imageOffset) {
                    segment.imageOffset = style.imageOffset;
                  }
                  segment.node.layer = this.node.layer;
                  this.node.insertChild(segment.node, this._labelChildrenNum++);
                  this._segments.push(segment);
                  const spriteRect = spriteFrame.rect.clone();
                  let scaleFactor = 1;
                  let spriteWidth = spriteRect.width;
                  let spriteHeight = spriteRect.height;
                  const expectWidth = style.imageWidth || 0;
                  const expectHeight = style.imageHeight || 0;
                  if (expectHeight > 0) {
                    scaleFactor = expectHeight / spriteHeight;
                    spriteWidth *= scaleFactor;
                    spriteHeight *= scaleFactor;
                  } else {
                    scaleFactor = this._lineHeight / spriteHeight;
                    spriteWidth *= scaleFactor;
                    spriteHeight *= scaleFactor;
                  }
                  if (expectWidth > 0) {
                    spriteWidth = expectWidth;
                  }
                  if (this._maxWidth > 0) {
                    if (this._lineOffsetX + spriteWidth > this._maxWidth) {
                      this._updateLineInfo();
                    }
                    this._lineOffsetX += spriteWidth;
                  } else {
                    this._lineOffsetX += spriteWidth;
                    if (this._lineOffsetX > this._labelWidth) {
                      this._labelWidth = this._lineOffsetX;
                    }
                  }
                  uiTransform.setContentSize(spriteWidth, spriteHeight);
                  segment.lineCount = this._lineCount;
                  segment.clickHandler = '';
                  segment.clickParam = '';
                  const event = style.event;
                  if (event) {
                    segment.clickHandler = event.click;
                    segment.clickParam = event.param;
                  }
                }
              }
              _updateTextDefaultColor() {
                for (let i = 0; i < this._segments.length; ++i) {
                  var _this$_textArray$segm, _this$_textArray$segm2;
                  const segment = this._segments[i];
                  const label = segment.node.getComponent(Label);
                  if (!label) {
                    continue;
                  }
                  if ((_this$_textArray$segm = this._textArray[segment.styleIndex]) != null && (_this$_textArray$segm2 = _this$_textArray$segm.style) != null && _this$_textArray$segm2.color) {
                    continue;
                  }
                  label.color = this._fontColor;
                }
              }
              _updateRichText() {
                if (!this.enabledInHierarchy) {
                  return;
                }
                const newTextArray = _htmlTextParser.parse(this._string);
                if (!this._needsUpdateTextLayout(newTextArray)) {
                  this._textArray = newTextArray.slice();
                  this._updateLabelSegmentTextAttributes();
                  return;
                }
                this._textArray = newTextArray.slice();
                this._resetState();
                let lastEmptyLine = false;
                let label;
                for (let i = 0; i < this._textArray.length; ++i) {
                  const richTextElement = this._textArray[i];
                  let text = richTextElement.text;
                  if (text === undefined) {
                    continue;
                  }
                  if (text === '') {
                    if (richTextElement.style && richTextElement.style.isNewLine) {
                      this._updateLineInfo();
                      continue;
                    }
                    if (richTextElement.style && richTextElement.style.isImage && this._imageAtlas) {
                      this._addRichTextImageElement(richTextElement);
                      continue;
                    }
                  }
                  const splitArr = this.splitLongStringApproximatelyIn2048(text, i);
                  text = splitArr.join('\n');
                  const multilineTexts = text.split('\n');
                  for (let j = 0; j < multilineTexts.length; ++j) {
                    const labelString = multilineTexts[j];
                    if (labelString === '') {
                      if (this._isLastComponentCR(text) && j === multilineTexts.length - 1) {
                        continue;
                      }
                      this._updateLineInfo();
                      lastEmptyLine = true;
                      continue;
                    }
                    lastEmptyLine = false;
                    if (this._maxWidth > 0) {
                      const labelWidth = this._measureText(i, labelString);
                      this._updateRichTextWithMaxWidth(labelString, labelWidth, i);
                      if (multilineTexts.length > 1 && j < multilineTexts.length - 1) {
                        this._updateLineInfo();
                      }
                    } else {
                      label = this._addLabelSegment(labelString, i);
                      this._lineOffsetX += label.node._getUITransformComp().width;
                      if (this._lineOffsetX > this._labelWidth) {
                        this._labelWidth = this._lineOffsetX;
                      }
                      if (multilineTexts.length > 1 && j < multilineTexts.length - 1) {
                        this._updateLineInfo();
                      }
                    }
                  }
                }
                if (!lastEmptyLine) {
                  this._linesWidth.push(this._lineOffsetX);
                }
                if (this._maxWidth > 0) {
                  this._labelWidth = this._maxWidth;
                }
                this._labelHeight = (this._lineCount + BASELINE_RATIO) * this._lineHeight;
                this.node._getUITransformComp().setContentSize(this._labelWidth, this._labelHeight);
                this._updateRichTextPosition();
                this._layoutDirty = false;
              }
              _getFirstWordLen(text, startIndex, textLen) {
                let character = getSymbolAt(text, startIndex);
                if (isUnicodeCJK(character) || isUnicodeSpace(character)) {
                  return 1;
                }
                let len = 1;
                for (let index = startIndex + 1; index < textLen; ++index) {
                  character = getSymbolAt(text, index);
                  if (isUnicodeSpace(character) || isUnicodeCJK(character)) {
                    break;
                  }
                  len++;
                }
                return len;
              }
              _updateRichTextPosition() {
                let nextTokenX = 0;
                let nextLineIndex = 1;
                const totalLineCount = this._lineCount;
                const trans = this.node._getUITransformComp();
                const anchorX = trans.anchorX;
                const anchorY = trans.anchorY;
                for (let i = 0; i < this._segments.length; ++i) {
                  const segment = this._segments[i];
                  const lineCount = segment.lineCount;
                  if (lineCount > nextLineIndex) {
                    nextTokenX = 0;
                    nextLineIndex = lineCount;
                  }
                  let lineOffsetX = this._labelWidth * (this._horizontalAlign * 0.5 - anchorX);
                  switch (this._horizontalAlign) {
                    case HorizontalTextAlignment.LEFT:
                      break;
                    case HorizontalTextAlignment.CENTER:
                      lineOffsetX -= this._linesWidth[lineCount - 1] / 2;
                      break;
                    case HorizontalTextAlignment.RIGHT:
                      lineOffsetX -= this._linesWidth[lineCount - 1];
                      break;
                  }
                  const segmentNode = segment.node;
                  const pos = segmentNode.position;
                  segmentNode.setPosition(nextTokenX + lineOffsetX, this._lineHeight * (totalLineCount - lineCount) - this._labelHeight * anchorY, pos.z);
                  if (lineCount === nextLineIndex) {
                    nextTokenX += segmentNode._getUITransformComp().width;
                  }
                  const sprite = segmentNode.getComponent(Sprite);
                  if (sprite) {
                    const position = segmentNode.position.clone();
                    const lineHeightSet = this._lineHeight;
                    const lineHeightReal = this._lineHeight * (1 + BASELINE_RATIO);
                    switch (segmentNode._getUITransformComp().anchorY) {
                      case 1:
                        position.y += lineHeightSet + (lineHeightReal - lineHeightSet) / 2;
                        break;
                      case 0.5:
                        position.y += lineHeightReal / 2;
                        break;
                      default:
                        position.y += (lineHeightReal - lineHeightSet) / 2;
                        break;
                    }
                    if (segment.imageOffset) {
                      const offsets = segment.imageOffset.split(',');
                      if (offsets.length === 1 && offsets[0]) {
                        const offsetY = parseFloat(offsets[0]);
                        if (Number.isInteger(offsetY)) position.y += offsetY;
                      } else if (offsets.length === 2) {
                        const offsetX = parseFloat(offsets[0]);
                        const offsetY = parseFloat(offsets[1]);
                        if (Number.isInteger(offsetX)) position.x += offsetX;
                        if (Number.isInteger(offsetY)) position.y += offsetY;
                      }
                    }
                    segmentNode.position = position;
                  }
                  const label = segmentNode.getComponent(Label);
                  if (label && label.enableOutline) {
                    const position = segmentNode.position.clone();
                    position.y -= label.outlineWidth;
                    segmentNode.position = position;
                  }
                }
              }
              _convertLiteralColorValue(color) {
                const colorValue = color.toUpperCase();
                if (Color[colorValue]) {
                  const colorUse = Color[colorValue];
                  return colorUse;
                } else {
                  const out = new Color();
                  return out.fromHEX(color);
                }
              }
              _applyTextAttribute(labelSeg) {
                const label = labelSeg.node.getComponent(Label);
                if (!label) {
                  return;
                }
                this._resetLabelState(label);
                const index = labelSeg.styleIndex;
                let textStyle;
                if (this._textArray[index]) {
                  textStyle = this._textArray[index].style;
                }
                if (textStyle) {
                  if (textStyle.color) {
                    label.color = this._convertLiteralColorValue(textStyle.color);
                  } else {
                    label.color = this._fontColor;
                  }
                  label.isBold = !!textStyle.bold;
                  label.isItalic = !!textStyle.italic;
                  label.isUnderline = !!textStyle.underline;
                  if (textStyle.outline) {
                    label.enableOutline = true;
                    label.outlineColor = this._convertLiteralColorValue(textStyle.outline.color);
                    label.outlineWidth = textStyle.outline.width;
                  }
                  label.fontSize = textStyle.size || this._fontSize;
                  labelSeg.clickHandler = '';
                  labelSeg.clickParam = '';
                  const event = textStyle.event;
                  if (event) {
                    labelSeg.clickHandler = event.click || '';
                    labelSeg.clickParam = event.param || '';
                  }
                }
                label.cacheMode = this._cacheMode;
                const isAsset = this._font instanceof Font;
                if (isAsset && !this._isSystemFontUsed) {
                  label.font = this._font;
                } else {
                  label.fontFamily = this._fontFamily;
                }
                label.useSystemFont = this._isSystemFontUsed;
                label.lineHeight = this._lineHeight;
                label.updateRenderData(true);
              }
              _applyLayer() {
                this._segments.forEach(seg => {
                  seg.node.layer = this.node.layer;
                });
              }
              _resetLabelState(label) {
                label.fontSize = this._fontSize;
                label.color = this._fontColor;
                label.isBold = false;
                label.isItalic = false;
                label.isUnderline = false;
              }
            }, _class3.HorizontalAlign = HorizontalTextAlignment, _class3.VerticalAlign = VerticalTextAlignment, _class3), (_applyDecoratedDescriptor(_class2.prototype, "horizontalAlign", [_dec4], Object.getOwnPropertyDescriptor(_class2.prototype, "horizontalAlign"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "verticalAlign", [_dec5], Object.getOwnPropertyDescriptor(_class2.prototype, "verticalAlign"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "fontColor", [_dec6], Object.getOwnPropertyDescriptor(_class2.prototype, "fontColor"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "font", [_dec7], Object.getOwnPropertyDescriptor(_class2.prototype, "font"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "cacheMode", [_dec8], Object.getOwnPropertyDescriptor(_class2.prototype, "cacheMode"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "imageAtlas", [_dec9], Object.getOwnPropertyDescriptor(_class2.prototype, "imageAtlas"), _class2.prototype), _initializer = applyDecoratedInitializer(_class2.prototype, "_lineHeight", [serializable], function () {
              return 40;
            }), _initializer2 = applyDecoratedInitializer(_class2.prototype, "_string", [serializable], function () {
              return '<color=#00ff00>Rich</color><color=#0fffff>Text</color>';
            }), _initializer3 = applyDecoratedInitializer(_class2.prototype, "_horizontalAlign", [serializable], function () {
              return HorizontalTextAlignment.LEFT;
            }), _initializer4 = applyDecoratedInitializer(_class2.prototype, "_verticalAlign", [serializable], function () {
              return VerticalTextAlignment.TOP;
            }), _initializer5 = applyDecoratedInitializer(_class2.prototype, "_fontSize", [serializable], function () {
              return 40;
            }), _initializer6 = applyDecoratedInitializer(_class2.prototype, "_fontColor", [serializable], function () {
              return Color.WHITE.clone();
            }), _initializer7 = applyDecoratedInitializer(_class2.prototype, "_maxWidth", [serializable], function () {
              return 0;
            }), _initializer8 = applyDecoratedInitializer(_class2.prototype, "_fontFamily", [serializable], function () {
              return 'Arial';
            }), _initializer9 = applyDecoratedInitializer(_class2.prototype, "_font", [serializable], function () {
              return null;
            }), _initializer10 = applyDecoratedInitializer(_class2.prototype, "_isSystemFontUsed", [serializable], function () {
              return true;
            }), _initializer11 = applyDecoratedInitializer(_class2.prototype, "_userDefinedFont", [serializable], function () {
              return null;
            }), _initializer12 = applyDecoratedInitializer(_class2.prototype, "_cacheMode", [serializable], function () {
              return CacheMode.NONE;
            }), _initializer13 = applyDecoratedInitializer(_class2.prototype, "_imageAtlas", [serializable], function () {
              return null;
            }), _initializer14 = applyDecoratedInitializer(_class2.prototype, "_handleTouchEvent", [serializable], function () {
              return true;
            })), _class2)) || _class) || _class) || _class));
            cclegacy.RichText = RichText;

        })
    };
}));
