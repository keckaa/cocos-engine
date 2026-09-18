System.register(['./node-event-bdeBGzxc.js', './index-DuJlV67f.js', './global-exports-h5aS7I8G.js', './system-info-DPlhJ1GK.js', './rendering-sub-mesh.jsb-DBGdHOi2.js', './asset.jsb-BaKWAoNp.js', './builtin-res-mgr.jsb-DI_DxWAn.js', './scene-asset.jsb-DPwy4RPu.js', './prefab-CPcDRscV.js', './render-texture.jsb-BSaEQkqH.js', './sprite-frame-BD0GZRET.js', './ui-renderer-Cz5uOuyO.js', './asset-enum-TZuqglRl.js'], (function (exports) {
    'use strict';
    var _applyDecoratedDescriptor, ccclass, applyDecoratedInitializer, serializable, type, executionOrder, clamp, Vec2, cclegacy, createMap, getClassId, ccenum, warnID, Asset, builtinResMgr, TextureBase, Material, RenderTexture, SpriteFrame, SpriteFrameEvent, UIRenderer, InstanceMaterialType, PixelFormat;
    return {
        setters: [function (module) {
            _applyDecoratedDescriptor = module._;
        }, function (module) {
            ccclass = module.c;
            applyDecoratedInitializer = module.a;
            serializable = module.s;
            type = module.t;
            executionOrder = module.E;
            clamp = module.b;
            Vec2 = module.V;
        }, function (module) {
            cclegacy = module.c;
        }, function (module) {
            createMap = module.o;
            getClassId = module.p;
            ccenum = module.q;
            warnID = module.w;
        }, null, function (module) {
            Asset = module.A;
        }, function (module) {
            builtinResMgr = module.b;
        }, null, function (module) {
            TextureBase = module.h;
            Material = module.M;
        }, function (module) {
            RenderTexture = module.R;
        }, function (module) {
            SpriteFrame = module.S;
            SpriteFrameEvent = module.a;
        }, function (module) {
            UIRenderer = module.U;
            InstanceMaterialType = module.I;
        }, function (module) {
            PixelFormat = module.P;
        }],
        execute: (function () {

            var _dec$1, _class$1, _class2$1, _initializer$1;
            let SpriteAtlas = exports("b", (_dec$1 = ccclass('cc.SpriteAtlas'), _dec$1(_class$1 = (_class2$1 = class SpriteAtlas extends Asset {
              constructor(name) {
                super(name);
                this.spriteFrames = _initializer$1 && _initializer$1();
              }
              getTexture() {
                const keys = Object.keys(this.spriteFrames);
                if (keys.length > 0) {
                  const spriteFrame = this.spriteFrames[keys[0]];
                  return spriteFrame && spriteFrame.texture;
                } else {
                  return null;
                }
              }
              getSpriteFrame(key) {
                const sf = this.spriteFrames[key];
                if (!sf) {
                  return null;
                }
                if (!sf.name) {
                  sf.name = key;
                }
                return sf;
              }
              getSpriteFrames() {
                const frames = [];
                const spriteFrames = this.spriteFrames;
                for (const key in spriteFrames) {
                  frames.push(spriteFrames[key]);
                }
                return frames;
              }
              _serialize(ctxForExporting) {
                return null;
              }
              _deserialize(serializeData, handle) {
                const data = serializeData;
                this._name = data.name;
                const frames = data.spriteFrames;
                this.spriteFrames = createMap();
                for (let i = 0; i < frames.length; i += 2) {
                  handle.result.push(this.spriteFrames, frames[i], frames[i + 1], getClassId(SpriteFrame));
                }
              }
            }, (_initializer$1 = applyDecoratedInitializer(_class2$1.prototype, "spriteFrames", [serializable], function () {
              return createMap();
            })), _class2$1)) || _class$1));
            cclegacy.SpriteAtlas = SpriteAtlas;

            var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _class, _class2, _initializer, _initializer2, _initializer3, _initializer4, _initializer5, _initializer6, _initializer7, _initializer8, _initializer9, _initializer10, _class3;
            let SpriteType;
            (function (SpriteType) {
              SpriteType[SpriteType["SIMPLE"] = 0] = "SIMPLE";
              SpriteType[SpriteType["SLICED"] = 1] = "SLICED";
              SpriteType[SpriteType["TILED"] = 2] = "TILED";
              SpriteType[SpriteType["FILLED"] = 3] = "FILLED";
            })(SpriteType || (SpriteType = {}));
            ccenum(SpriteType);
            var FillType;
            (function (FillType) {
              FillType[FillType["HORIZONTAL"] = 0] = "HORIZONTAL";
              FillType[FillType["VERTICAL"] = 1] = "VERTICAL";
              FillType[FillType["RADIAL"] = 2] = "RADIAL";
            })(FillType || (FillType = {}));
            ccenum(FillType);
            var SizeMode;
            (function (SizeMode) {
              SizeMode[SizeMode["CUSTOM"] = 0] = "CUSTOM";
              SizeMode[SizeMode["TRIMMED"] = 1] = "TRIMMED";
              SizeMode[SizeMode["RAW"] = 2] = "RAW";
            })(SizeMode || (SizeMode = {}));
            ccenum(SizeMode);
            let SpriteEventType; exports("a", SpriteEventType);
            (function (SpriteEventType) {
              SpriteEventType["SPRITE_FRAME_CHANGED"] = "spriteframe-changed";
            })(SpriteEventType || (exports("a", SpriteEventType = {})));
            let Sprite = exports("S", (_dec = ccclass('cc.Sprite'), _dec2 = executionOrder(110), _dec3 = type(SpriteAtlas), _dec4 = type(SpriteFrame), _dec5 = type(SpriteType), _dec6 = type(FillType), _dec7 = type(SizeMode), _dec(_class = _dec2(_class = (_class2 = (_class3 = class Sprite extends UIRenderer {
              constructor() {
                super();
                this._spriteFrame = _initializer && _initializer();
                this._type = _initializer2 && _initializer2();
                this._fillType = _initializer3 && _initializer3();
                this._sizeMode = _initializer4 && _initializer4();
                this._fillCenter = _initializer5 && _initializer5();
                this._fillStart = _initializer6 && _initializer6();
                this._fillRange = _initializer7 && _initializer7();
                this._isTrimmedMode = _initializer8 && _initializer8();
                this._useGrayscale = _initializer9 && _initializer9();
                this._atlas = _initializer10 && _initializer10();
              }
              get spriteAtlas() {
                return this._atlas;
              }
              set spriteAtlas(value) {
                if (this._atlas === value) {
                  return;
                }
                this._atlas = value;
              }
              get spriteFrame() {
                return this._spriteFrame;
              }
              set spriteFrame(value) {
                if (this._spriteFrame === value) {
                  return;
                }
                const lastSprite = this._spriteFrame;
                this._spriteFrame = value;
                this._markForUpdateRenderData();
                this._applySpriteFrame(lastSprite);
              }
              get type() {
                return this._type;
              }
              set type(value) {
                if (this._type !== value) {
                  this._type = value;
                  this._flushAssembler();
                }
              }
              get fillType() {
                return this._fillType;
              }
              set fillType(value) {
                if (this._fillType !== value) {
                  if (value === FillType.RADIAL || this._fillType === FillType.RADIAL) {
                    this.destroyRenderData();
                  } else if (this.renderData) {
                    this._markForUpdateRenderData(true);
                  }
                }
                this._fillType = value;
                this._flushAssembler();
              }
              get fillCenter() {
                return this._fillCenter;
              }
              set fillCenter(value) {
                this._fillCenter.x = value.x;
                this._fillCenter.y = value.y;
                if (this._type === SpriteType.FILLED && this.renderData) {
                  this._markForUpdateRenderData();
                }
              }
              get fillStart() {
                return this._fillStart;
              }
              set fillStart(value) {
                this._fillStart = clamp(value, 0, 1);
                if (this._type === SpriteType.FILLED && this.renderData) {
                  this._markForUpdateRenderData();
                  this._updateUVs();
                }
              }
              get fillRange() {
                return this._fillRange;
              }
              set fillRange(value) {
                this._fillRange = clamp(value, -1, 1);
                if (this._type === SpriteType.FILLED && this.renderData) {
                  this._markForUpdateRenderData();
                  this._updateUVs();
                }
              }
              get trim() {
                return this._isTrimmedMode;
              }
              set trim(value) {
                if (this._isTrimmedMode === value) {
                  return;
                }
                this._isTrimmedMode = value;
                if (this._type === SpriteType.SIMPLE && this.renderData) {
                  this._markForUpdateRenderData(true);
                }
              }
              get grayscale() {
                return this._useGrayscale;
              }
              set grayscale(value) {
                if (this._useGrayscale === value) {
                  return;
                }
                this._useGrayscale = value;
                this.changeMaterialForDefine();
                this.updateMaterial();
              }
              get sizeMode() {
                return this._sizeMode;
              }
              set sizeMode(value) {
                if (this._sizeMode === value) {
                  return;
                }
                this._sizeMode = value;
                if (value !== SizeMode.CUSTOM) {
                  this._applySpriteSize();
                }
              }
              __preload() {
                this.changeMaterialForDefine();
                super.__preload();
              }
              onEnable() {
                super.onEnable();
                this._activateMaterial();
                const spriteFrame = this._spriteFrame;
                if (spriteFrame) {
                  this._updateUVs();
                  if (this._type === SpriteType.SLICED) {
                    spriteFrame.on(SpriteFrameEvent.UV_UPDATED, this._updateUVs, this);
                  }
                }
              }
              onDisable() {
                super.onDisable();
                if (this._spriteFrame && this._type === SpriteType.SLICED) {
                  this._spriteFrame.off(SpriteFrameEvent.UV_UPDATED, this._updateUVs, this);
                }
              }
              onDestroy() {
                super.onDestroy();
              }
              changeSpriteFrameFromAtlas(name) {
                if (!this._atlas) {
                  warnID(16377);
                  return;
                }
                const sprite = this._atlas.getSpriteFrame(name);
                this.spriteFrame = sprite;
              }
              changeMaterialForDefine() {
                let texture;
                const lastInstanceMaterialType = this._instanceMaterialType;
                if (this._spriteFrame) {
                  texture = this._spriteFrame.texture;
                }
                let value = false;
                if (texture instanceof TextureBase) {
                  const format = texture.getPixelFormat();
                  value = format === PixelFormat.RGBA_ETC1 || format === PixelFormat.RGB_A_PVRTC_4BPPV1 || format === PixelFormat.RGB_A_PVRTC_2BPPV1;
                }
                if (value && this.grayscale) {
                  this._instanceMaterialType = InstanceMaterialType.USE_ALPHA_SEPARATED_AND_GRAY;
                } else if (value) {
                  this._instanceMaterialType = InstanceMaterialType.USE_ALPHA_SEPARATED;
                } else if (this.grayscale) {
                  this._instanceMaterialType = InstanceMaterialType.GRAYSCALE;
                } else {
                  this._instanceMaterialType = InstanceMaterialType.ADD_COLOR_AND_TEXTURE;
                }
                if (lastInstanceMaterialType !== this._instanceMaterialType) {
                  this.updateMaterial();
                }
              }
              _updateBuiltinMaterial() {
                let mat = super._updateBuiltinMaterial();
                if (this.spriteFrame && this.spriteFrame.texture instanceof RenderTexture) {
                  const rtMatName = `rt-${mat.name}`;
                  let rtMat = builtinResMgr.get(rtMatName);
                  if (!rtMat) {
                    rtMat = new Material(rtMatName);
                    rtMat.copy(mat, {
                      defines: {
                        SAMPLE_FROM_RT: true
                      }
                    });
                    builtinResMgr.addAsset(rtMatName, rtMat);
                  }
                  mat = rtMat;
                }
                return mat;
              }
              _render(render) {
                render.commitComp(this, this.renderData, this._spriteFrame, this._assembler, null);
              }
              _canRender() {
                if (!super._canRender()) {
                  return false;
                }
                const spriteFrame = this._spriteFrame;
                if (!spriteFrame || !spriteFrame.texture) {
                  return false;
                }
                return true;
              }
              _flushAssembler() {
                const self = this;
                const assembler = Sprite.Assembler.getAssembler(self);
                if (self._assembler !== assembler) {
                  self.destroyRenderData();
                  self._assembler = assembler;
                }
                if (!self._renderData) {
                  if (assembler && assembler.createData) {
                    const rd = self._renderData = assembler.createData(self);
                    rd.material = self.getRenderMaterial(0);
                    self._markForUpdateRenderData();
                    if (self.spriteFrame) {
                      assembler.updateUVs(self);
                    }
                    self._updateColor();
                  }
                }
                const spriteFrame = self._spriteFrame;
                if (spriteFrame) {
                  if (self._type === SpriteType.SLICED) {
                    spriteFrame.on(SpriteFrameEvent.UV_UPDATED, self._updateUVs, self);
                  } else {
                    spriteFrame.off(SpriteFrameEvent.UV_UPDATED, self._updateUVs, self);
                  }
                }
              }
              _applySpriteSize() {
                const self = this;
                const spriteFrame = self._spriteFrame;
                if (spriteFrame) {
                  if (!spriteFrame.isDefault) {
                    const uiProps = self.node._uiProps;
                    if (SizeMode.RAW === self._sizeMode) {
                      const size = spriteFrame.originalSize;
                      uiProps.uiTransformComp.setContentSize(size);
                    } else if (SizeMode.TRIMMED === self._sizeMode) {
                      const rect = spriteFrame.rect;
                      uiProps.uiTransformComp.setContentSize(rect.width, rect.height);
                    }
                  }
                }
              }
              _resized() {
                {
                  return;
                }
              }
              _activateMaterial() {
                const spriteFrame = this._spriteFrame;
                const material = this.getRenderMaterial(0);
                if (spriteFrame) {
                  if (material) {
                    this._markForUpdateRenderData();
                  }
                }
                if (this.renderData) {
                  this.renderData.material = material;
                }
              }
              _updateUVs() {
                if (this._assembler) {
                  this._assembler.updateUVs(this);
                }
              }
              _applySpriteFrame(oldFrame) {
                const self = this;
                const spriteFrame = self._spriteFrame;
                if (oldFrame && self._type === SpriteType.SLICED) {
                  oldFrame.off(SpriteFrameEvent.UV_UPDATED, self._updateUVs, self);
                }
                let textureChanged = false;
                if (spriteFrame) {
                  if (!oldFrame || oldFrame.texture !== spriteFrame.texture) {
                    textureChanged = true;
                  }
                  if (textureChanged) {
                    if (self.renderData) self.renderData.textureDirty = true;
                    this._colorDirty();
                    const oldIsRT = oldFrame ? oldFrame.texture instanceof RenderTexture : false;
                    const newIsRT = spriteFrame.texture instanceof RenderTexture;
                    if (oldIsRT !== newIsRT) {
                      self._instanceMaterialType = -1;
                    }
                    self.changeMaterialForDefine();
                  }
                  self._applySpriteSize();
                  if (self._type === SpriteType.SLICED) {
                    spriteFrame.on(SpriteFrameEvent.UV_UPDATED, self._updateUVs, self);
                  }
                }
              }
            }, _class3.FillType = FillType, _class3.Type = SpriteType, _class3.SizeMode = SizeMode, _class3.EventType = SpriteEventType, _class3), (_applyDecoratedDescriptor(_class2.prototype, "spriteAtlas", [_dec3], Object.getOwnPropertyDescriptor(_class2.prototype, "spriteAtlas"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "spriteFrame", [_dec4], Object.getOwnPropertyDescriptor(_class2.prototype, "spriteFrame"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "type", [_dec5], Object.getOwnPropertyDescriptor(_class2.prototype, "type"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "fillType", [_dec6], Object.getOwnPropertyDescriptor(_class2.prototype, "fillType"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "sizeMode", [_dec7], Object.getOwnPropertyDescriptor(_class2.prototype, "sizeMode"), _class2.prototype), _initializer = applyDecoratedInitializer(_class2.prototype, "_spriteFrame", [serializable], function () {
              return null;
            }), _initializer2 = applyDecoratedInitializer(_class2.prototype, "_type", [serializable], function () {
              return SpriteType.SIMPLE;
            }), _initializer3 = applyDecoratedInitializer(_class2.prototype, "_fillType", [serializable], function () {
              return FillType.HORIZONTAL;
            }), _initializer4 = applyDecoratedInitializer(_class2.prototype, "_sizeMode", [serializable], function () {
              return SizeMode.TRIMMED;
            }), _initializer5 = applyDecoratedInitializer(_class2.prototype, "_fillCenter", [serializable], function () {
              return new Vec2(0, 0);
            }), _initializer6 = applyDecoratedInitializer(_class2.prototype, "_fillStart", [serializable], function () {
              return 0;
            }), _initializer7 = applyDecoratedInitializer(_class2.prototype, "_fillRange", [serializable], function () {
              return 0;
            }), _initializer8 = applyDecoratedInitializer(_class2.prototype, "_isTrimmedMode", [serializable], function () {
              return true;
            }), _initializer9 = applyDecoratedInitializer(_class2.prototype, "_useGrayscale", [serializable], function () {
              return false;
            }), _initializer10 = applyDecoratedInitializer(_class2.prototype, "_atlas", [serializable], function () {
              return null;
            })), _class2)) || _class) || _class));
            cclegacy.Sprite = Sprite;

        })
    };
}));
