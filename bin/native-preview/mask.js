System.register(['./node-event-bdeBGzxc.js', './index-DuJlV67f.js', './global-exports-h5aS7I8G.js', './system-info-DPlhJ1GK.js', './graphics-DlrADOGT.js', './ui-renderer-Cz5uOuyO.js', './prefab-CPcDRscV.js', './sprite-Yvladi-k.js', './layers-YjzJ_euR.js', './find-DruSecV1.js', './asset.jsb-BaKWAoNp.js', './decorators-slbsje9p.js', './builtin-res-mgr.jsb-DI_DxWAn.js', './index.jsb-D91V585t.js', './device-DYzS-TSw.js', './pipeline-sub-state.jsb-BJuV4LAv.js', './asset-enum-TZuqglRl.js', './director-C7LA2CyA.js', './scene-asset.jsb-DPwy4RPu.js', './deprecated-DSPG3jOD.js', './renderer-D6GBU838.js', './rendering-sub-mesh.jsb-DBGdHOi2.js', './render-texture.jsb-BSaEQkqH.js', './deprecated-DBFjT-9T.js', './index.jsb-D7uXUWox.js', './define-BElxFVlb.js', './murmurhash2_gc-CyPc09FF.js', './sorting-layers-CC2tE0Mf.js', './touch-DooqNo90.js', './sprite-frame-BD0GZRET.js', './create-mesh.jsb-vbFyM5KZ.js', './buffer-BTfyu7KR.js'], (function (exports) {
    'use strict';
    var _applyDecoratedDescriptor, Component, NodeEventType, Mat4, Vec2, ccclass, type, applyDecoratedInitializer, executionOrder, clamp, Color, Vec3, serializable, cclegacy, ccenum, errorID, warnID, Graphics, Stage, MaskMode, NodeEventProcessor, Sprite;
    return {
        setters: [function (module) {
            _applyDecoratedDescriptor = module._;
            Component = module.C;
            NodeEventType = module.N;
        }, function (module) {
            Mat4 = module.M;
            Vec2 = module.V;
            ccclass = module.c;
            type = module.t;
            applyDecoratedInitializer = module.a;
            executionOrder = module.E;
            clamp = module.b;
            Color = module.C;
            Vec3 = module.g;
            serializable = module.s;
        }, function (module) {
            cclegacy = module.c;
        }, function (module) {
            ccenum = module.q;
            errorID = module.j;
            warnID = module.w;
        }, function (module) {
            Graphics = module.G;
        }, function (module) {
            Stage = module.b;
            MaskMode = module.q;
        }, function (module) {
            NodeEventProcessor = module.aH;
        }, function (module) {
            Sprite = module.S;
        }, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
        execute: (function () {

            var _dec, _dec2, _dec3, _class, _class2, _initializer, _initializer2, _initializer3, _initializer4, _class3;
            const _worldMatrix = new Mat4();
            const _vec2_temp = new Vec2();
            const _mat4_temp = new Mat4();
            const _circlePoints = [];
            function _calculateCircle(center, radius, segments) {
              _circlePoints.length = 0;
              const anglePerStep = Math.PI * 2 / segments;
              for (let step = 0; step < segments; ++step) {
                _circlePoints.push(new Vec3(radius.x * Math.cos(anglePerStep * step) + center.x, radius.y * Math.sin(anglePerStep * step) + center.y, 0));
              }
              return _circlePoints;
            }
            let MaskType; exports("MaskType", MaskType);
            (function (MaskType) {
              MaskType[MaskType["GRAPHICS_RECT"] = 0] = "GRAPHICS_RECT";
              MaskType[MaskType["GRAPHICS_ELLIPSE"] = 1] = "GRAPHICS_ELLIPSE";
              MaskType[MaskType["GRAPHICS_STENCIL"] = 2] = "GRAPHICS_STENCIL";
              MaskType[MaskType["SPRITE_STENCIL"] = 3] = "SPRITE_STENCIL";
            })(MaskType || (exports("MaskType", MaskType = {})));
            ccenum(MaskType);
            const SEGMENTS_MIN = 3;
            const SEGMENTS_MAX = 10000;
            let Mask = exports("Mask", (_dec = ccclass('cc.Mask'), _dec2 = executionOrder(110), _dec3 = type(MaskType), _dec(_class = _dec2(_class = (_class2 = (_class3 = class Mask extends Component {
              constructor() {
                super();
                this._type = _initializer && _initializer();
                this._inverted = _initializer2 && _initializer2();
                this._segments = _initializer3 && _initializer3();
                this._alphaThreshold = _initializer4 && _initializer4();
                this._sprite = null;
                this._graphics = null;
                this._stencilStage = Stage.DISABLED;
              }
              get type() {
                return this._type;
              }
              set type(value) {
                if (this._type === value) {
                  return;
                }
                this._type = value;
                if (this._type !== MaskType.SPRITE_STENCIL) {
                  if (this._sprite) {
                    this.node.removeComponent(Sprite);
                    this._sprite._destroyImmediate();
                    this._sprite = null;
                  }
                  this._changeRenderType();
                  this._updateGraphics();
                  {
                    this.subComp.renderEntity.setMaskMode(this._inverted ? MaskMode.MASK_INVERTED : MaskMode.MASK);
                  }
                } else {
                  if (this._graphics) {
                    this._graphics.clear();
                    this.node.removeComponent(Graphics);
                    this._graphics._destroyImmediate();
                    this._graphics = null;
                  }
                  this._changeRenderType();
                  {
                    this.subComp.renderEntity.setMaskMode(this._inverted ? MaskMode.MASK_INVERTED : MaskMode.MASK);
                  }
                }
              }
              get inverted() {
                return this._inverted;
              }
              set inverted(value) {
                this._inverted = value;
                this.subComp.stencilStage = this.inverted ? Stage.ENTER_LEVEL_INVERTED : Stage.ENTER_LEVEL;
                {
                  this.subComp.renderEntity.setMaskMode(this._inverted ? MaskMode.MASK_INVERTED : MaskMode.MASK);
                }
              }
              get segments() {
                return this._segments;
              }
              set segments(value) {
                if (this._segments === value) {
                  return;
                }
                this._segments = clamp(value, SEGMENTS_MIN, SEGMENTS_MAX);
                this._updateGraphics();
              }
              get spriteFrame() {
                if (this._sprite) {
                  return this._sprite.spriteFrame;
                }
                return null;
              }
              set spriteFrame(value) {
                if (this._sprite) {
                  this._sprite.spriteFrame = value;
                } else {
                  errorID(16307);
                }
              }
              get alphaThreshold() {
                return this._alphaThreshold;
              }
              set alphaThreshold(value) {
                if (this._alphaThreshold === value) {
                  return;
                }
                this._alphaThreshold = value;
                if (this.type === MaskType.SPRITE_STENCIL && this._sprite) {
                  const mat = this._sprite.getMaterialInstance(0);
                  mat.setProperty('alphaThreshold', this._alphaThreshold);
                }
              }
              get subComp() {
                return this._graphics || this._sprite;
              }
              onLoad() {
                this._changeRenderType();
                {
                  if (this.subComp) {
                    this.subComp.renderEntity.setMaskMode(this._inverted ? MaskMode.MASK_INVERTED : MaskMode.MASK);
                  }
                }
              }
              onEnable() {
                this._changeRenderType();
                this._updateGraphics();
                this._enableRender();
                this.node.on(NodeEventType.ANCHOR_CHANGED, this._nodeStateChange, this);
                this.node.on(NodeEventType.SIZE_CHANGED, this._nodeStateChange, this);
              }
              onRestore() {
                this._changeRenderType();
                this._updateGraphics();
              }
              onDisable() {
                this._disableRender();
                this.node.off(NodeEventType.ANCHOR_CHANGED, this._nodeStateChange, this);
                this.node.off(NodeEventType.SIZE_CHANGED, this._nodeStateChange, this);
              }
              onDestroy() {
                this._removeMaskNode();
              }
              isHit(worldPt) {
                const uiTrans = this.node._getUITransformComp();
                const size = uiTrans.contentSize;
                const w = size.width;
                const h = size.height;
                const testPt = _vec2_temp;
                this.node.getWorldMatrix(_worldMatrix);
                Mat4.invert(_mat4_temp, _worldMatrix);
                Vec2.transformMat4(testPt, worldPt, _mat4_temp);
                const ap = uiTrans.anchorPoint;
                testPt.x += ap.x * w;
                testPt.y += ap.y * h;
                let result = false;
                if (this.type === MaskType.GRAPHICS_RECT || this.type === MaskType.GRAPHICS_STENCIL || this.type === MaskType.SPRITE_STENCIL) {
                  result = testPt.x >= 0 && testPt.y >= 0 && testPt.x <= w && testPt.y <= h;
                } else if (this.type === MaskType.GRAPHICS_ELLIPSE) {
                  const rx = w / 2;
                  const ry = h / 2;
                  const px = testPt.x - 0.5 * w;
                  const py = testPt.y - 0.5 * h;
                  result = px * px / (rx * rx) + py * py / (ry * ry) < 1;
                }
                if (this._inverted) {
                  result = !result;
                }
                return result;
              }
              _nodeStateChange(type) {
                this._updateGraphics();
              }
              _changeRenderType() {
                const isGraphics = this._type !== MaskType.SPRITE_STENCIL;
                if (isGraphics) {
                  this._createGraphics();
                } else {
                  this._createSprite();
                }
              }
              _createSprite() {
                if (!this._sprite) {
                  let sprite = this._sprite = this.node.getComponent(Sprite);
                  if (!sprite) {
                    const node = this.node;
                    sprite = this._sprite = node.addComponent(Sprite);
                  }
                }
                this._sprite.stencilStage = this.inverted ? Stage.ENTER_LEVEL_INVERTED : Stage.ENTER_LEVEL;
                this._sprite.updateMaterial();
              }
              _createGraphics() {
                if (!this._graphics) {
                  let graphics = this._graphics = this.node.getComponent(Graphics);
                  if (!graphics) {
                    const node = this.node;
                    graphics = this._graphics = node.addComponent(Graphics);
                  }
                  graphics.lineWidth = 1;
                  const color = Color.WHITE.clone();
                  color.a = 0;
                  graphics.fillColor = color;
                }
                this._graphics.stencilStage = this.inverted ? Stage.ENTER_LEVEL_INVERTED : Stage.ENTER_LEVEL;
              }
              _updateGraphics() {
                if (!this._graphics || this._type !== MaskType.GRAPHICS_RECT && this._type !== MaskType.GRAPHICS_ELLIPSE) {
                  return;
                }
                const uiTrans = this.node._getUITransformComp();
                const graphics = this._graphics;
                graphics.clear();
                const size = uiTrans.contentSize;
                const width = size.width;
                const height = size.height;
                const ap = uiTrans.anchorPoint;
                const x = -width * ap.x;
                const y = -height * ap.y;
                if (this._type === MaskType.GRAPHICS_RECT) {
                  graphics.rect(x, y, width, height);
                } else if (this._type === MaskType.GRAPHICS_ELLIPSE) {
                  const center = new Vec3(x + width / 2, y + height / 2, 0);
                  const radius = new Vec3(width / 2, height / 2, 0);
                  const points = _calculateCircle(center, radius, this._segments);
                  for (let i = 0; i < points.length; ++i) {
                    const point = points[i];
                    if (i === 0) {
                      graphics.moveTo(point.x, point.y);
                    } else {
                      graphics.lineTo(point.x, point.y);
                    }
                  }
                  graphics.close();
                }
                graphics.fill();
              }
              _enableRender() {
                if (this.subComp) {
                  this.subComp.enabled = true;
                }
              }
              _disableRender() {
                if (this.subComp) {
                  this.subComp.stencilStage = Stage.DISABLED;
                  this.subComp.updateMaterial();
                  if (this.node.activeInHierarchy) {
                    this.subComp.enabled = false;
                  }
                }
              }
              _removeMaskNode() {
                if (this._sprite) {
                  this._sprite = null;
                }
                if (this._graphics) {
                  this._graphics = null;
                }
              }
              get customMaterial() {
                warnID(9007);
                if (this.subComp) {
                  return this.subComp.customMaterial;
                }
                return null;
              }
              set customMaterial(val) {
                warnID(9007);
                if (this.subComp) {
                  this.subComp.customMaterial = val;
                }
              }
              get color() {
                warnID(9007);
                if (this.subComp) {
                  return this.subComp.color;
                }
                return null;
              }
              set color(value) {
                warnID(9007);
                if (this.subComp && value) {
                  this.subComp.color = value;
                }
              }
              markForUpdateRenderData(enable = true) {
                warnID(9007);
                if (this.subComp) {
                  this.subComp._markForUpdateRenderData(enable);
                }
              }
              requestRenderData(any) {
                warnID(9007);
              }
              destroyRenderData() {
                warnID(9007);
              }
              updateRenderer() {
                warnID(9007);
                if (this.subComp) {
                  this.subComp.updateRenderer();
                }
              }
              fillBuffers(render) {
                warnID(9007);
              }
              postUpdateAssembler(render) {
                warnID(9007);
              }
              setNodeDirty() {
                warnID(9007);
                if (this.subComp) {
                  this.subComp.setNodeDirty();
                }
              }
              setTextureDirty() {
                warnID(9007);
                if (this.subComp) {
                  this.subComp.setTextureDirty();
                }
              }
              get sharedMaterial() {
                warnID(9007);
                if (this.subComp) {
                  return this.subComp.sharedMaterial;
                }
                return null;
              }
              get sharedMaterials() {
                warnID(9007);
                if (this.subComp) {
                  return this.subComp.sharedMaterials;
                }
                return null;
              }
              set sharedMaterials(val) {
                warnID(9007);
                if (this.subComp && val) {
                  this.subComp.sharedMaterials = val;
                }
              }
              get material() {
                warnID(9007);
                if (this.subComp) {
                  return this.subComp.material;
                }
                return null;
              }
              set material(val) {
                warnID(9007);
                if (this.subComp) {
                  this.subComp.material = val;
                }
              }
              get materials() {
                warnID(9007);
                if (this.subComp) {
                  return this.subComp.materials;
                }
                return [null];
              }
              set materials(val) {
                warnID(9007);
                if (this.subComp) {
                  this.subComp.materials = val;
                }
              }
              getMaterial(idx) {
                warnID(9007);
                if (this.subComp) {
                  return this.subComp.getSharedMaterial(idx);
                }
                return null;
              }
              setMaterial(material, index) {
                warnID(9007);
                if (this.subComp) {
                  this.subComp.setMaterial(material, index);
                }
              }
              getMaterialInstance(idx) {
                warnID(9007);
                if (this.subComp) {
                  return this.subComp.getMaterialInstance(idx);
                }
                return null;
              }
              setMaterialInstance(matInst, index) {
                warnID(9007);
                if (this.subComp) {
                  this.subComp.setMaterialInstance(matInst, index);
                }
              }
              getRenderMaterial(index) {
                warnID(9007);
                if (this.subComp) {
                  return this.subComp.getRenderMaterial(index);
                }
                return null;
              }
            }, _class3.Type = MaskType, _class3), (_applyDecoratedDescriptor(_class2.prototype, "type", [_dec3], Object.getOwnPropertyDescriptor(_class2.prototype, "type"), _class2.prototype), _initializer = applyDecoratedInitializer(_class2.prototype, "_type", [serializable], function () {
              return MaskType.GRAPHICS_RECT;
            }), _initializer2 = applyDecoratedInitializer(_class2.prototype, "_inverted", [serializable], function () {
              return false;
            }), _initializer3 = applyDecoratedInitializer(_class2.prototype, "_segments", [serializable], function () {
              return 64;
            }), _initializer4 = applyDecoratedInitializer(_class2.prototype, "_alphaThreshold", [serializable], function () {
              return 0.1;
            })), _class2)) || _class) || _class));
            NodeEventProcessor._maskComp = Mask;
            cclegacy.Mask = Mask;

        })
    };
}));
