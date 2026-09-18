System.register(['./index-DuJlV67f.js', './global-exports-h5aS7I8G.js', './system-info-DPlhJ1GK.js', './asset.jsb-BaKWAoNp.js', './builtin-res-mgr.jsb-DI_DxWAn.js', './asset-enum-TZuqglRl.js', './index.jsb-D91V585t.js', './device-DYzS-TSw.js', './deprecated-DBFjT-9T.js', './director-C7LA2CyA.js', './find-DruSecV1.js', './create-mesh.jsb-vbFyM5KZ.js', './buffer-BTfyu7KR.js'], (function (exports) {
    'use strict';
    var System, v3, mat4, Vec3, ccclass, rect, v4, v2, size, Rect, cclegacy, ccwindow, fastRemove, warnID, macro, errorID, getClassId, fillItems, Asset, Texture2D, ImageAsset, PixelFormat, BufferTextureCopy, Filter, PrimitiveMode, Attribute, AttributeName, Format, director, DirectorEvent, createMesh;
    return {
        setters: [function (module) {
            System = module.S;
            v3 = module.L;
            mat4 = module.N;
            Vec3 = module.g;
            ccclass = module.c;
            rect = module.O;
            v4 = module.P;
            v2 = module.v;
            size = module.Q;
            Rect = module.D;
        }, function (module) {
            cclegacy = module.c;
            ccwindow = module.a;
        }, function (module) {
            fastRemove = module.x;
            warnID = module.w;
            macro = module.y;
            errorID = module.j;
            getClassId = module.p;
            fillItems = module.z;
        }, function (module) {
            Asset = module.A;
        }, function (module) {
            Texture2D = module.T;
            ImageAsset = module.I;
        }, function (module) {
            PixelFormat = module.P;
        }, null, function (module) {
            BufferTextureCopy = module.B;
            Filter = module.k;
            PrimitiveMode = module.y;
            Attribute = module.J;
            AttributeName = module.x;
            Format = module.F;
        }, null, function (module) {
            director = module.d;
            DirectorEvent = module.D;
        }, null, function (module) {
            createMesh = module.c;
        }, null],
        execute: (function () {

            const space = 2;
            function drawTextureAt(texture, image, x, y) {
              texture.drawTextureAt(image, x, y);
            }
            class Atlas {
              constructor(width, height) {
                this._innerTextureInfos = {};
                this._innerSpriteFrames = [];
                this._count = 0;
                const texture = new DynamicAtlasTexture();
                texture.initWithSize(width, height);
                this._texture = texture;
                this._width = width;
                this._height = height;
                this._x = space;
                this._y = space;
                this._nextY = space;
              }
              insertSpriteFrame(spriteFrame) {
                const rect = spriteFrame.rect;
                const texture = spriteFrame.texture;
                const info = this._innerTextureInfos[texture.getId()];
                let sx = rect.x;
                let sy = rect.y;
                if (info) {
                  sx += info.x;
                  sy += info.y;
                } else {
                  const width = texture.width;
                  const height = texture.height;
                  if (this._x + width + space > this._width) {
                    this._x = space;
                    this._y = this._nextY;
                  }
                  if (this._y + height + space > this._nextY) {
                    this._nextY = this._y + height + space;
                  }
                  if (this._nextY > this._height) {
                    return null;
                  }
                  const thisTexture = this._texture;
                  const image = texture.image;
                  if (cclegacy.internal.dynamicAtlasManager.textureBleeding) {
                    if (width <= 8 || height <= 8) {
                      drawTextureAt(thisTexture, image, this._x - 1, this._y - 1);
                      drawTextureAt(thisTexture, image, this._x - 1, this._y + 1);
                      drawTextureAt(thisTexture, image, this._x + 1, this._y - 1);
                      drawTextureAt(thisTexture, image, this._x + 1, this._y + 1);
                    }
                    drawTextureAt(thisTexture, image, this._x - 1, this._y);
                    drawTextureAt(thisTexture, image, this._x + 1, this._y);
                    drawTextureAt(thisTexture, image, this._x, this._y - 1);
                    drawTextureAt(thisTexture, image, this._x, this._y + 1);
                  }
                  drawTextureAt(thisTexture, image, this._x, this._y);
                  this._innerTextureInfos[texture.getId()] = {
                    x: this._x,
                    y: this._y,
                    texture
                  };
                  this._count++;
                  sx += this._x;
                  sy += this._y;
                  this._x += width + space;
                }
                const frame = {
                  x: sx,
                  y: sy,
                  texture: this._texture
                };
                this._innerSpriteFrames.push(spriteFrame);
                return frame;
              }
              removeSpriteFrame(spriteFrame) {
                fastRemove(this._innerSpriteFrames, spriteFrame);
              }
              deleteInnerTexture(texture) {
                if (texture && this._innerTextureInfos[texture.getId()]) {
                  delete this._innerTextureInfos[texture.getId()];
                  this._count--;
                }
              }
              isEmpty() {
                return this._count <= 0;
              }
              reset() {
                this._x = space;
                this._y = space;
                this._nextY = space;
                const frames = this._innerSpriteFrames;
                for (let i = 0, l = frames.length; i < l; i++) {
                  const frame = frames[i];
                  if (!frame.isValid) {
                    continue;
                  }
                  frame._resetDynamicAtlasFrame();
                }
                this._innerSpriteFrames.length = 0;
                this._innerTextureInfos = {};
              }
              destroy() {
                this.reset();
                this._texture.destroy();
              }
            } exports("A", Atlas);
            class DynamicAtlasTexture extends Texture2D {
              initWithSize(width, height, format = PixelFormat.RGBA8888) {
                this.reset({
                  width,
                  height,
                  format
                });
              }
              drawTextureAt(image, x, y) {
                const gfxTexture = this.getGFXTexture();
                if (!image || !gfxTexture) {
                  return;
                }
                const gfxDevice = this._getGFXDevice();
                if (!gfxDevice) {
                  warnID(16363);
                  return;
                }
                const region = new BufferTextureCopy();
                region.texOffset.x = x;
                region.texOffset.y = y;
                region.texExtent.width = image.width;
                region.texExtent.height = image.height;
                gfxDevice.copyTexImagesToTexture([image.data], gfxTexture, [region]);
              }
            }

            class DynamicAtlasManager extends System {
              constructor() {
                super();
                this._atlases = [];
                this._atlasIndex = -1;
                this._maxAtlasCount = 5;
                this._textureSize = 2048;
                this._maxFrameSize = 512;
                this._textureBleeding = true;
                this._enabled = false;
              }
              get enabled() {
                return this._enabled;
              }
              set enabled(value) {
                if (this._enabled === value) return;
                if (value) {
                  this.reset();
                  director.on(DirectorEvent.BEFORE_SCENE_LAUNCH, this.beforeSceneLoad, this);
                } else {
                  this.reset();
                  director.off(DirectorEvent.BEFORE_SCENE_LAUNCH, this.beforeSceneLoad, this);
                }
                this._enabled = value;
              }
              get maxAtlasCount() {
                return this._maxAtlasCount;
              }
              set maxAtlasCount(value) {
                this._maxAtlasCount = value;
              }
              get atlasCount() {
                return this._atlases.length;
              }
              get textureBleeding() {
                return this._textureBleeding;
              }
              set textureBleeding(enable) {
                this._textureBleeding = enable;
              }
              get textureSize() {
                return this._textureSize;
              }
              set textureSize(value) {
                this._textureSize = value;
              }
              get maxFrameSize() {
                return this._maxFrameSize;
              }
              set maxFrameSize(value) {
                this._maxFrameSize = value;
              }
              newAtlas() {
                let atlas = this._atlases[++this._atlasIndex];
                if (!atlas && this._atlasIndex < this.maxAtlasCount) {
                  atlas = new Atlas(this._textureSize, this._textureSize);
                  this._atlases.push(atlas);
                }
                return atlas;
              }
              beforeSceneLoad() {
                this.reset();
              }
              init() {
                this.enabled = !macro.CLEANUP_IMAGE_CACHE;
              }
              insertSpriteFrame(spriteFrame) {
                if (!this._enabled || this._atlasIndex >= this._maxAtlasCount || !spriteFrame || spriteFrame.original) return null;
                if (!spriteFrame.packable) return null;
                const sampler = spriteFrame.texture.getSamplerInfo();
                if (sampler.minFilter !== Filter.LINEAR || sampler.magFilter !== Filter.LINEAR || sampler.mipFilter !== Filter.NONE) {
                  return null;
                }
                let atlas = this._atlases[this._atlasIndex];
                if (!atlas) {
                  atlas = this.newAtlas();
                }
                const frame = atlas ? atlas.insertSpriteFrame(spriteFrame) : null;
                if (!frame && this._atlasIndex < this._maxAtlasCount) {
                  atlas = this.newAtlas();
                  return atlas ? atlas.insertSpriteFrame(spriteFrame) : null;
                }
                return frame;
              }
              reset() {
                for (let i = 0, l = this._atlases.length; i < l; i++) {
                  this._atlases[i].destroy();
                }
                this._atlases.length = 0;
                this._atlasIndex = -1;
              }
              deleteAtlasSpriteFrame(spriteFrame) {
                if (!spriteFrame.original) return;
                let atlas;
                for (let i = this._atlases.length - 1; i >= 0; i--) {
                  atlas = this._atlases[i];
                  atlas.removeSpriteFrame(spriteFrame);
                }
                const texture = spriteFrame.original._texture;
                this.deleteAtlasTexture(texture);
              }
              deleteAtlasTexture(texture) {
                if (texture) {
                  for (let i = this._atlases.length - 1; i >= 0; i--) {
                    this._atlases[i].deleteInnerTexture(texture);
                    if (this._atlases[i].isEmpty()) {
                      this._atlases[i].destroy();
                      this._atlases.splice(i, 1);
                      this._atlasIndex--;
                    }
                  }
                }
              }
              packToDynamicAtlas(comp, frame) {
                if (!this._enabled) return;
                if (frame && !frame.original && frame.packable && frame.texture && frame.texture.width > 0 && frame.texture.height > 0) {
                  const packedFrame = this.insertSpriteFrame(frame);
                  if (packedFrame) {
                    frame._setDynamicAtlasFrame(packedFrame);
                  }
                }
              }
            } exports("D", DynamicAtlasManager);
            DynamicAtlasManager.instance = undefined;
            const dynamicAtlasManager = exports("d", DynamicAtlasManager.instance = new DynamicAtlasManager());
            director.registerSystem('dynamicAtlasManager', dynamicAtlasManager, 0);
            cclegacy.internal.dynamicAtlasManager = dynamicAtlasManager;

            var _dec, _class, _class2;
            const INSET_LEFT = 0;
            const INSET_TOP = 1;
            const INSET_RIGHT = 2;
            const INSET_BOTTOM = 3;
            const temp_vec3 = v3();
            const temp_matrix = mat4();
            const vec3TransformMat4 = Vec3.transformMat4;
            const vec3ToArray = Vec3.toArray;
            var MeshType;
            (function (MeshType) {
              MeshType[MeshType["RECT"] = 0] = "RECT";
              MeshType[MeshType["POLYGON"] = 1] = "POLYGON";
            })(MeshType || (MeshType = {}));
            const temp_uvs = [{
              u: 0,
              v: 0
            }, {
              u: 0,
              v: 0
            }, {
              u: 0,
              v: 0
            }, {
              u: 0,
              v: 0
            }];
            let SpriteFrameEvent; exports("a", SpriteFrameEvent);
            (function (SpriteFrameEvent) {
              SpriteFrameEvent["UV_UPDATED"] = "uv_updated";
            })(SpriteFrameEvent || (exports("a", SpriteFrameEvent = {})));
            let SpriteFrame = exports("S", (_dec = ccclass('cc.SpriteFrame'), _dec(_class = (_class2 = class SpriteFrame extends Asset {
              static createWithImage(imageSourceOrImageAsset) {
                const img = imageSourceOrImageAsset instanceof ImageAsset ? imageSourceOrImageAsset : new ImageAsset(imageSourceOrImageAsset);
                const tex = new Texture2D();
                tex.image = img;
                const spf = new SpriteFrame();
                spf.texture = tex;
                return spf;
              }
              get insetTop() {
                return this._capInsets[INSET_TOP];
              }
              set insetTop(value) {
                if (this._capInsets[INSET_TOP] === value) {
                  return;
                }
                this._capInsets[INSET_TOP] = value;
                if (this._texture) {
                  this._calculateSlicedUV();
                }
              }
              get insetBottom() {
                return this._capInsets[INSET_BOTTOM];
              }
              set insetBottom(value) {
                if (this._capInsets[INSET_BOTTOM] === value) {
                  return;
                }
                this._capInsets[INSET_BOTTOM] = value;
                if (this._texture) {
                  this._calculateSlicedUV();
                }
              }
              get insetLeft() {
                return this._capInsets[INSET_LEFT];
              }
              set insetLeft(value) {
                if (this._capInsets[INSET_LEFT] === value) {
                  return;
                }
                this._capInsets[INSET_LEFT] = value;
                if (this._texture) {
                  this._calculateSlicedUV();
                }
              }
              get insetRight() {
                return this._capInsets[INSET_RIGHT];
              }
              set insetRight(value) {
                if (this._capInsets[INSET_RIGHT] === value) {
                  return;
                }
                this._capInsets[INSET_RIGHT] = value;
                if (this._texture) {
                  this._calculateSlicedUV();
                }
              }
              get rect() {
                return this._rect;
              }
              set rect(value) {
                if (this._rect.equals(value)) {
                  return;
                }
                this._rect.set(value);
                if (this._texture) {
                  this._calculateUV();
                }
                this._calcTrimmedBorder();
              }
              get originalSize() {
                return this._originalSize;
              }
              set originalSize(value) {
                if (this._originalSize.equals(value)) {
                  return;
                }
                this._originalSize.set(value);
                if (this._texture) {
                  this._calculateUV();
                }
                this._calcTrimmedBorder();
              }
              get offset() {
                return this._offset;
              }
              set offset(value) {
                this._offset.set(value);
                this._calcTrimmedBorder();
              }
              get rotated() {
                return this._rotated;
              }
              set rotated(rotated) {
                if (this._rotated === rotated) {
                  return;
                }
                this._rotated = rotated;
                if (this._texture) {
                  this._calculateUV();
                }
              }
              get texture() {
                return this._texture;
              }
              set texture(value) {
                if (!value) {
                  warnID(3122, this.name);
                  return;
                }
                if (value === this._texture) {
                  return;
                }
                this.reset({
                  texture: value
                }, true);
              }
              get atlasUuid() {
                return this._atlasUuid;
              }
              set atlasUuid(value) {
                this._atlasUuid = value;
              }
              get width() {
                return this._texture.width;
              }
              get height() {
                return this._texture.height;
              }
              set _textureSource(value) {
                if (globalThis.Build) {
                  this._texture = value;
                  return;
                }
                if (value) {
                  this._refreshTexture(value);
                  this._calculateUV();
                }
              }
              get flipUVX() {
                return this._isFlipUVX;
              }
              set flipUVX(value) {
                this._isFlipUVX = value;
                this._calculateUV();
              }
              get flipUVY() {
                return this._isFlipUVY;
              }
              set flipUVY(value) {
                this._isFlipUVY = value;
                this._calculateUV();
              }
              get packable() {
                return this._packable;
              }
              set packable(value) {
                this._packable = value;
              }
              get original() {
                return this._original;
              }
              get pixelsToUnit() {
                return this._pixelsToUnit;
              }
              get pivot() {
                return this._pivot;
              }
              get mesh() {
                return this._mesh;
              }
              get trimmedBorder() {
                return this._trimmedBorder;
              }
              constructor(name) {
                super(name);
                this.vertices = null;
                this.uv = [];
                this.unbiasUV = [];
                this.uvSliced = [];
                this._rect = rect();
                this._trimmedBorder = v4();
                this._offset = v2();
                this._originalSize = size();
                this._rotated = false;
                this._capInsets = [0, 0, 0, 0];
                this._atlasUuid = '';
                this._texture = undefined;
                this._isFlipUVY = false;
                this._isFlipUVX = false;
                this._original = null;
                this._packable = true;
                this._pixelsToUnit = 100;
                this._pivot = v2(0.5, 0.5);
                this._meshType = MeshType.RECT;
                this._extrude = 0;
                this._customOutLine = [];
                this._mesh = null;
                this._minPos = v3();
                this._maxPos = v3();
              }
              textureLoaded() {
                return !!this.texture;
              }
              isRotated() {
                return this._rotated;
              }
              setRotated(rotated) {
                this.rotated = rotated;
              }
              getRect(out) {
                if (out) {
                  out.set(this._rect);
                  return out;
                }
                return this._rect.clone();
              }
              setRect(rect) {
                this.rect = rect;
              }
              getOriginalSize(out) {
                if (out) {
                  out.set(this._originalSize);
                  return out;
                }
                return this._originalSize.clone();
              }
              setOriginalSize(size) {
                this.originalSize = size;
              }
              getOffset(out) {
                if (out) {
                  out.set(this._offset);
                  return out;
                }
                return this._offset.clone();
              }
              setOffset(offset) {
                this.offset = offset;
              }
              getGFXTexture() {
                return this._texture.getGFXTexture();
              }
              getGFXSampler() {
                return this._texture.getGFXSampler();
              }
              getHash() {
                return this._texture.getHash();
              }
              getSamplerInfo() {
                return this._texture.getSamplerInfo();
              }
              reset(info, clearData = false) {
                const self = this;
                let calUV = false;
                if (clearData) {
                  self._originalSize.set(0, 0);
                  self._rect.set(0, 0, 0, 0);
                  self._offset.set(0, 0);
                  self._capInsets = [0, 0, 0, 0];
                  self._rotated = false;
                  calUV = true;
                }
                if (info) {
                  if (info.texture) {
                    self._rect.set(0, 0, info.texture.width, info.texture.height);
                    self._refreshTexture(info.texture);
                    self.checkRect(self._texture);
                  }
                  if (info.originalSize) {
                    self._originalSize.set(info.originalSize);
                  }
                  if (info.rect) {
                    self._rect.set(info.rect);
                  }
                  if (info.offset) {
                    self._offset.set(info.offset);
                  }
                  const thisCapInsets = self._capInsets;
                  if (info.borderTop !== undefined) {
                    thisCapInsets[INSET_TOP] = info.borderTop;
                  }
                  if (info.borderBottom !== undefined) {
                    thisCapInsets[INSET_BOTTOM] = info.borderBottom;
                  }
                  if (info.borderLeft !== undefined) {
                    thisCapInsets[INSET_LEFT] = info.borderLeft;
                  }
                  if (info.borderRight !== undefined) {
                    thisCapInsets[INSET_RIGHT] = info.borderRight;
                  }
                  if (info.isRotate !== undefined) {
                    self._rotated = !!info.isRotate;
                  }
                  if (info.isFlipUv !== undefined) {
                    self._isFlipUVY = !!info.isFlipUv;
                  }
                  calUV = true;
                }
                if (calUV && self.texture) {
                  self._calculateUV();
                }
                self._calcTrimmedBorder();
              }
              checkRect(texture) {
                const rect = this._rect;
                let maxX = rect.x;
                let maxY = rect.y;
                if (this._rotated) {
                  maxX += rect.height;
                  maxY += rect.width;
                } else {
                  maxX += rect.width;
                  maxY += rect.height;
                }
                if (maxX > texture.width) {
                  errorID(3300, `${this.name}/${texture.name}`, maxX, texture.width);
                  return false;
                }
                if (maxY > texture.height) {
                  errorID(3301, `${this.name}/${texture.name}`, maxY, texture.height);
                  return false;
                }
                return true;
              }
              _calcTrimmedBorder() {
                const self = this;
                const ow = self._originalSize.width;
                const oh = self._originalSize.height;
                const rw = self._rect.width;
                const rh = self._rect.height;
                const halfTrimmedWidth = (ow - rw) * 0.5;
                const halfTrimmedHeight = (oh - rh) * 0.5;
                const thisOffset = self._offset;
                const thisTrimmedBorder = self._trimmedBorder;
                thisTrimmedBorder.x = thisOffset.x + halfTrimmedWidth;
                thisTrimmedBorder.y = thisOffset.x - halfTrimmedWidth;
                thisTrimmedBorder.z = thisOffset.y + halfTrimmedHeight;
                thisTrimmedBorder.w = thisOffset.y - halfTrimmedHeight;
              }
              ensureMeshData() {
                if (this._mesh) return;
                this._initVertices();
                this._createMesh();
              }
              destroy() {
                if (this._packable && dynamicAtlasManager) {
                  dynamicAtlasManager.deleteAtlasSpriteFrame(this);
                }
                return super.destroy();
              }
              _calculateSlicedUV() {
                const self = this;
                const rect = self._rect;
                const tex = self.texture;
                const capInsets = self._capInsets;
                const atlasWidth = tex.width;
                const atlasHeight = tex.height;
                const leftWidth = capInsets[INSET_LEFT];
                const rightWidth = capInsets[INSET_RIGHT];
                const centerWidth = rect.width - leftWidth - rightWidth;
                const topHeight = capInsets[INSET_TOP];
                const bottomHeight = capInsets[INSET_BOTTOM];
                const centerHeight = rect.height - topHeight - bottomHeight;
                const uvSliced = self.uvSliced;
                uvSliced.length = 0;
                if (self._rotated) {
                  temp_uvs[0].u = rect.x / atlasWidth;
                  temp_uvs[1].u = (rect.x + bottomHeight) / atlasWidth;
                  temp_uvs[2].u = (rect.x + bottomHeight + centerHeight) / atlasWidth;
                  temp_uvs[3].u = (rect.x + rect.height) / atlasWidth;
                  temp_uvs[3].v = rect.y / atlasHeight;
                  temp_uvs[2].v = (rect.y + leftWidth) / atlasHeight;
                  temp_uvs[1].v = (rect.y + leftWidth + centerWidth) / atlasHeight;
                  temp_uvs[0].v = (rect.y + rect.width) / atlasHeight;
                  for (let row = 0; row < 4; ++row) {
                    const rowD = temp_uvs[row];
                    for (let col = 0; col < 4; ++col) {
                      const colD = temp_uvs[3 - col];
                      uvSliced.push({
                        u: rowD.u,
                        v: colD.v
                      });
                    }
                  }
                } else {
                  temp_uvs[0].u = rect.x / atlasWidth;
                  temp_uvs[1].u = (rect.x + leftWidth) / atlasWidth;
                  temp_uvs[2].u = (rect.x + leftWidth + centerWidth) / atlasWidth;
                  temp_uvs[3].u = (rect.x + rect.width) / atlasWidth;
                  temp_uvs[3].v = rect.y / atlasHeight;
                  temp_uvs[2].v = (rect.y + topHeight) / atlasHeight;
                  temp_uvs[1].v = (rect.y + topHeight + centerHeight) / atlasHeight;
                  temp_uvs[0].v = (rect.y + rect.height) / atlasHeight;
                  for (let row = 0; row < 4; ++row) {
                    const rowD = temp_uvs[row];
                    for (let col = 0; col < 4; ++col) {
                      const colD = temp_uvs[col];
                      uvSliced.push({
                        u: colD.u,
                        v: rowD.v
                      });
                    }
                  }
                }
                this.emit(SpriteFrameEvent.UV_UPDATED, this);
              }
              _calculateUV() {
                const arrayFill = fillItems;
                const self = this;
                const rect = self._rect;
                const uv = self.uv;
                const unbiasUV = self.unbiasUV;
                const tex = self.texture;
                const texw = tex.width;
                const texh = tex.height;
                if (self._rotated) {
                  const l = texw === 0 ? 0 : rect.x / texw;
                  const r = texw === 0 ? 1 : (rect.x + rect.height) / texw;
                  const t = texh === 0 ? 0 : rect.y / texh;
                  const b = texh === 0 ? 1 : (rect.y + rect.width) / texh;
                  if (self._isFlipUVX && self._isFlipUVY) {
                    arrayFill(uv, r, b, r, t, l, b, l, t);
                  } else if (self._isFlipUVX) {
                    arrayFill(uv, r, t, r, b, l, t, l, b);
                  } else if (self._isFlipUVY) {
                    arrayFill(uv, l, b, l, t, r, b, r, t);
                  } else {
                    arrayFill(uv, l, t, l, b, r, t, r, b);
                  }
                  const ul = texw === 0 ? 0 : rect.x / texw;
                  const ur = texw === 0 ? 1 : (rect.x + rect.height) / texw;
                  const ut = texh === 0 ? 0 : rect.y / texh;
                  const ub = texh === 0 ? 1 : (rect.y + rect.width) / texh;
                  if (self._isFlipUVX && self._isFlipUVY) {
                    arrayFill(unbiasUV, ur, ub, ur, ut, ul, ub, ul, ut);
                  } else if (self._isFlipUVX) {
                    arrayFill(unbiasUV, ur, ut, ur, ub, ul, ut, ul, ub);
                  } else if (self._isFlipUVY) {
                    arrayFill(unbiasUV, ul, ub, ul, ut, ur, ub, ur, ut);
                  } else {
                    arrayFill(unbiasUV, ul, ut, ul, ub, ur, ut, ur, ub);
                  }
                } else {
                  const l = texw === 0 ? 0 : rect.x / texw;
                  const r = texw === 0 ? 1 : (rect.x + rect.width) / texw;
                  const b = texh === 0 ? 1 : (rect.y + rect.height) / texh;
                  const t = texh === 0 ? 0 : rect.y / texh;
                  if (self._isFlipUVX && self._isFlipUVY) {
                    arrayFill(uv, r, t, l, t, r, b, l, b);
                  } else if (self._isFlipUVX) {
                    arrayFill(uv, r, b, l, b, r, t, l, t);
                  } else if (self._isFlipUVY) {
                    arrayFill(uv, l, t, r, t, l, b, r, b);
                  } else {
                    arrayFill(uv, l, b, r, b, l, t, r, t);
                  }
                  const ul = texw === 0 ? 0 : rect.x / texw;
                  const ur = texw === 0 ? 1 : (rect.x + rect.width) / texw;
                  const ub = texh === 0 ? 1 : (rect.y + rect.height) / texh;
                  const ut = texh === 0 ? 0 : rect.y / texh;
                  if (self._isFlipUVX && self._isFlipUVY) {
                    arrayFill(unbiasUV, ur, ut, ul, ut, ur, ub, ul, ub);
                  } else if (self._isFlipUVX) {
                    arrayFill(unbiasUV, ur, ub, ul, ub, ur, ut, ul, ut);
                  } else if (self._isFlipUVY) {
                    arrayFill(unbiasUV, ul, ut, ur, ut, ul, ub, ur, ub);
                  } else {
                    arrayFill(unbiasUV, ul, ub, ur, ub, ul, ut, ur, ut);
                  }
                }
                self._calculateSlicedUV();
              }
              _setDynamicAtlasFrame(frame) {
                if (!frame) return;
                this._original = {
                  _texture: this._texture,
                  _x: this._rect.x,
                  _y: this._rect.y
                };
                this._texture = frame.texture;
                this._rect.x = frame.x;
                this._rect.y = frame.y;
                this._calculateUV();
              }
              _resetDynamicAtlasFrame() {
                if (!this._original) return;
                this._rect.x = this._original._x;
                this._rect.y = this._original._y;
                this._texture = this._original._texture;
                this._original = null;
                this._calculateUV();
              }
              _checkPackable() {
                const dynamicAtlas = dynamicAtlasManager;
                if (!dynamicAtlas) return;
                const texture = this._texture;
                if (!(texture instanceof Texture2D) || texture.isCompressed) {
                  this._packable = false;
                  return;
                }
                const w = this.width;
                const h = this.height;
                if (!texture.image || w > dynamicAtlas.maxFrameSize || h > dynamicAtlas.maxFrameSize) {
                  this._packable = false;
                  return;
                }
                const CanvasElement = ccwindow.HTMLCanvasElement;
                if (texture.image && texture.image instanceof CanvasElement) {
                  this._packable = true;
                }
              }
              _serialize(ctxForExporting) {
                return null;
              }
              _deserialize(serializeData, handle) {
                const self = this;
                const data = serializeData;
                const rect = data.rect;
                if (rect) {
                  self._rect = new Rect(rect.x, rect.y, rect.width, rect.height);
                }
                const offset = data.offset;
                if (data.offset) {
                  self._offset = v2(offset.x, offset.y);
                }
                const originalSize = data.originalSize;
                if (data.originalSize) {
                  self._originalSize = size(originalSize.width, originalSize.height);
                }
                self._rotated = !!data.rotated;
                self._name = data.name;
                self._packable = !!data.packable;
                self._pixelsToUnit = data.pixelsToUnit;
                const pivot = data.pivot;
                if (pivot) {
                  self._pivot = v2(pivot.x, pivot.y);
                }
                self._meshType = data.meshType;
                const capInsets = data.capInsets;
                if (capInsets) {
                  const thisCapInsets = self._capInsets;
                  thisCapInsets[INSET_LEFT] = capInsets[INSET_LEFT];
                  thisCapInsets[INSET_TOP] = capInsets[INSET_TOP];
                  thisCapInsets[INSET_RIGHT] = capInsets[INSET_RIGHT];
                  thisCapInsets[INSET_BOTTOM] = capInsets[INSET_BOTTOM];
                }
                {
                  if (data.texture) {
                    handle.result.push(self, '_textureSource', data.texture, getClassId(Texture2D));
                  }
                }
                const vertices = data.vertices;
                if (vertices) {
                  if (!self.vertices) {
                    self.vertices = {
                      rawPosition: [],
                      positions: [],
                      indexes: vertices.indexes,
                      uv: vertices.uv,
                      nuv: vertices.nuv,
                      minPos: v3(vertices.minPos.x, vertices.minPos.y, vertices.minPos.z),
                      maxPos: v3(vertices.maxPos.x, vertices.maxPos.y, vertices.maxPos.z)
                    };
                  }
                  self.vertices.rawPosition.length = 0;
                  const rawPosition = vertices.rawPosition;
                  for (let i = 0; i < rawPosition.length; i += 3) {
                    self.vertices.rawPosition.push(v3(rawPosition[i], rawPosition[i + 1], rawPosition[i + 2]));
                  }
                  self._updateMeshVertices();
                }
              }
              clone() {
                const self = this;
                const sp = new SpriteFrame();
                const v = self.vertices;
                sp.vertices = v ? {
                  rawPosition: v.rawPosition.slice(0),
                  positions: v.positions.slice(0),
                  indexes: v.indexes.slice(0),
                  uv: v.uv.slice(0),
                  nuv: v.nuv.slice(0),
                  minPos: v.minPos.clone(),
                  maxPos: v.maxPos.clone()
                } : null;
                sp.uv.splice(0, sp.uv.length, ...self.uv);
                sp.unbiasUV.splice(0, sp.unbiasUV.length, ...self.unbiasUV);
                sp.uvSliced.splice(0, sp.uvSliced.length, ...self.uvSliced);
                sp._rect.set(self._rect);
                sp._trimmedBorder.set(self._trimmedBorder);
                sp._offset.set(self._offset);
                sp._originalSize.set(self._originalSize);
                sp._rotated = self._rotated;
                sp._capInsets.splice(0, sp._capInsets.length, ...self._capInsets);
                sp._atlasUuid = self._atlasUuid;
                sp._texture = self._texture;
                sp._isFlipUVX = self._isFlipUVX;
                sp._isFlipUVY = self._isFlipUVY;
                if (self._original) {
                  sp._original = {
                    _texture: self._original._texture,
                    _x: self._original._x,
                    _y: self._original._y
                  };
                } else {
                  sp._original = null;
                }
                sp._packable = self._packable;
                sp._pixelsToUnit = self._pixelsToUnit;
                sp._pivot.set(self._pivot);
                sp._meshType = self._meshType;
                sp._extrude = self._extrude;
                sp._customOutLine.splice(0, sp._customOutLine.length, ...self._customOutLine);
                sp._minPos = self._minPos;
                sp._maxPos = self._maxPos;
                if (self._mesh) {
                  sp._createMesh();
                }
                return sp;
              }
              _refreshTexture(texture) {
                const self = this;
                self._texture = texture;
                const tex = self._texture;
                const config = {};
                let isReset = false;
                if (self._rect.width === 0 || self._rect.height === 0 || !self.checkRect(tex)) {
                  config.rect = rect(0, 0, tex.width, tex.height);
                  isReset = true;
                }
                if (self._originalSize.width === 0 || self._originalSize.height === 0 || isReset) {
                  config.originalSize = size(tex.width, tex.height);
                  isReset = true;
                }
                if (isReset) {
                  self.reset(config);
                }
                self._checkPackable();
                if (self._mesh) {
                  self._updateMesh();
                }
              }
              onLoaded() {
                this._calcTrimmedBorder();
              }
              initDefault(uuid) {
                super.initDefault(uuid);
                const texture = new Texture2D();
                texture.initDefault();
                this._refreshTexture(texture);
                this._calculateUV();
              }
              validate() {
                return this._texture && this._rect && this._rect.width !== 0 && this._rect.height !== 0;
              }
              _initVertices() {
                const self = this;
                if (!self.vertices) {
                  self.vertices = {
                    rawPosition: [],
                    positions: [],
                    indexes: [],
                    uv: [],
                    nuv: [],
                    minPos: v3(),
                    maxPos: v3()
                  };
                } else {
                  const vertices = self.vertices;
                  vertices.rawPosition.length = 0;
                  vertices.positions.length = 0;
                  vertices.indexes.length = 0;
                  vertices.uv.length = 0;
                  vertices.nuv.length = 0;
                  vertices.minPos.set(0, 0, 0);
                  vertices.maxPos.set(0, 0, 0);
                }
                const thisVertices = self.vertices;
                if (self._meshType === MeshType.POLYGON) ; else {
                  const tex = self.texture;
                  const texw = tex.width;
                  const texh = tex.height;
                  const rect = self.rect;
                  const width = rect.width;
                  const height = rect.height;
                  const rectX = rect.x;
                  const rectY = texh - rect.y - height;
                  const halfWidth = width / 2;
                  const halfHeight = height / 2;
                  const l = texw === 0 ? 0 : rectX / texw;
                  const r = texw === 0 ? 1 : (rectX + width) / texw;
                  const t = texh === 0 ? 1 : (rectY + height) / texh;
                  const b = texh === 0 ? 0 : rectY / texh;
                  const uv = thisVertices.uv;
                  const nuv = thisVertices.nuv;
                  const rawPosition = thisVertices.rawPosition;
                  const indexes = thisVertices.indexes;
                  temp_vec3.set(-halfWidth, -halfHeight, 0);
                  rawPosition.push(temp_vec3.clone());
                  uv.push(rectX, rectY + height);
                  nuv.push(l, b);
                  thisVertices.minPos.set(temp_vec3);
                  temp_vec3.set(halfWidth, -halfHeight, 0);
                  rawPosition.push(temp_vec3.clone());
                  uv.push(rectX + width, rectY + height);
                  nuv.push(r, b);
                  temp_vec3.set(-halfWidth, halfHeight, 0);
                  rawPosition.push(temp_vec3.clone());
                  uv.push(rectX, rectY);
                  nuv.push(l, t);
                  temp_vec3.set(halfWidth, halfHeight, 0);
                  rawPosition.push(temp_vec3.clone());
                  uv.push(rectX + width, rectY);
                  nuv.push(r, t);
                  thisVertices.maxPos.set(temp_vec3);
                  indexes.push(0, 1, 2, 2, 1, 3);
                }
                this._updateMeshVertices();
              }
              _updateMeshVertices() {
                temp_matrix.identity();
                const units = 1 / this._pixelsToUnit;
                const PosX = -(this._pivot.x - 0.5) * this.rect.width * units;
                const PosY = -(this._pivot.y - 0.5) * this.rect.height * units;
                const temp_vec3 = v3(PosX, PosY, 0);
                temp_matrix.transform(temp_vec3);
                temp_vec3.set(units, units, 1);
                temp_matrix.scale(temp_vec3);
                const vertices = this.vertices;
                for (let i = 0; i < vertices.rawPosition.length; i++) {
                  const pos = vertices.rawPosition[i];
                  vec3TransformMat4(temp_vec3, pos, temp_matrix);
                  vec3ToArray(vertices.positions, temp_vec3, 3 * i);
                }
                vec3TransformMat4(this._minPos, vertices.minPos, temp_matrix);
                vec3TransformMat4(this._maxPos, vertices.maxPos, temp_matrix);
              }
              _createMesh() {
                this._mesh = createMesh({
                  primitiveMode: PrimitiveMode.TRIANGLE_LIST,
                  positions: this.vertices.positions,
                  uvs: this.vertices.nuv,
                  indices: this.vertices.indexes,
                  minPos: this._minPos,
                  maxPos: this._maxPos,
                  attributes: [new Attribute(AttributeName.ATTR_POSITION, Format.RGB32F), new Attribute(AttributeName.ATTR_TEX_COORD, Format.RG32F)]
                });
              }
              _updateMesh() {
                if (this._mesh) {
                  this._mesh.destroy();
                }
                this._initVertices();
                this._createMesh();
              }
            }, _class2.EVENT_UV_UPDATED = SpriteFrameEvent.UV_UPDATED, _class2.MeshType = MeshType, _class2)) || _class));
            cclegacy.SpriteFrame = SpriteFrame;

        })
    };
}));
