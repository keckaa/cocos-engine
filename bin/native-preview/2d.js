System.register(['./batcher-2d-BVtbW9RS.js', './sprite-frame-BD0GZRET.js', './sprite-Yvladi-k.js', './label-bPNZckc3.js', './index-DuJlV67f.js', './global-exports-h5aS7I8G.js', './system-info-DPlhJ1GK.js', './define-BElxFVlb.js', './ui-renderer-Cz5uOuyO.js', './node-event-bdeBGzxc.js', './director-C7LA2CyA.js', './deprecated-DBFjT-9T.js', './mask.js', './rich-text-D-FkMaC0.js', './graphics-DlrADOGT.js', './asset-enum-TZuqglRl.js', './prefab-CPcDRscV.js', './touch-DooqNo90.js', './sprite-renderer--Ohe881s.js', './builtin-res-mgr.jsb-DI_DxWAn.js', './index.jsb-D91V585t.js', './layers-YjzJ_euR.js', './deprecated-DSPG3jOD.js', './device-DYzS-TSw.js', './renderer-D6GBU838.js', './find-DruSecV1.js', './rendering-sub-mesh.jsb-DBGdHOi2.js', './render-texture.jsb-BSaEQkqH.js', './asset.jsb-BaKWAoNp.js', './decorators-slbsje9p.js', './scene-asset.jsb-DPwy4RPu.js', './cached-array-YfLDnUmz.js', './create-mesh.jsb-vbFyM5KZ.js', './buffer-BTfyu7KR.js', './pipeline-sub-state.jsb-BJuV4LAv.js', './murmurhash2_gc-CyPc09FF.js', './sorting-layers-CC2tE0Mf.js', './index.jsb-D7uXUWox.js', './camera-component-CNk0vynr.js', './deprecated-DS59_Yaw.js', './model-renderer-DZX4Dbig.js'], (function (exports) {
    'use strict';
    var DrawBatch2D, fillMeshVertices3D, Batcher2D, SpriteFrame, dynamicAtlasManager, Sprite, Label, CanvasPool, Overflow$1, BASELINE_RATIO, safeMeasureText, fragmentText, HorizontalTextAlignment, VerticalTextAlignment, getSymbolLength, getSymbolAt, shareLabelInfo, isUnicodeSpace, getSymbolCodeAt, isUnicodeCJK, getBaselineOffset, LetterAtlas, CacheMode, FontAtlas, computeHash, BitmapFont, ccclass, executionOrder, requireComponent, override, disallowMultiple, applyDecoratedInitializer, clamp, serializable, replaceProperty, markAsWarning, Rect, Vec2, Color, approx, Mat4, removeProperty, cclegacy, warnID, assert, assertIsTrue, setClassAlias, logID, errorID, remove, removeAt, CCObjectFlags, RenderPriority, Stage, RenderEntity, RenderEntityType, NativeUIModelProxy, MeshRenderData, RenderDrawInfoType, UIRenderer, MeshBuffer, RenderData, Component, _applyDecoratedDescriptor, uiRendererManager, director, view, Mask, MaskType, RichText, Graphics, WrapMode, EventDispatcherPriority, input, NodeEventProcessor, DispatcherEventType, InputEventType, EventTouch;
    return {
        setters: [function (module) {
            DrawBatch2D = module.D;
            fillMeshVertices3D = module.f;
            Batcher2D = module.B;
            exports("UI", module.B);
        }, function (module) {
            SpriteFrame = module.S;
            dynamicAtlasManager = module.d;
            exports({ Atlas: module.A, DynamicAtlasManager: module.D, SpriteFrame: module.S, SpriteFrameEvent: module.a, dynamicAtlasManager: module.d });
        }, function (module) {
            Sprite = module.S;
            exports({ Sprite: module.S, SpriteAtlas: module.b, SpriteComponent: module.S });
        }, function (module) {
            Label = module.L;
            CanvasPool = module.C;
            Overflow$1 = module.O;
            BASELINE_RATIO = module.B;
            safeMeasureText = module.s;
            fragmentText = module.f;
            HorizontalTextAlignment = module.H;
            VerticalTextAlignment = module.V;
            getSymbolLength = module.g;
            getSymbolAt = module.a;
            shareLabelInfo = module.b;
            isUnicodeSpace = module.i;
            getSymbolCodeAt = module.c;
            isUnicodeCJK = module.d;
            getBaselineOffset = module.e;
            LetterAtlas = module.h;
            CacheMode = module.j;
            FontAtlas = module.F;
            computeHash = module.k;
            BitmapFont = module.l;
            exports({ BASELINE_RATIO: module.B, BitmapFont: module.l, CacheMode: module.j, Font: module.n, HorizontalTextAlignment: module.H, LRUCache: module.o, Label: module.L, LabelAtlas: module.m, LabelComponent: module.L, MIDDLE_RATIO: module.M, Overflow: module.O, TTFFont: module.T, VerticalTextAlignment: module.V, fragmentText: module.f, getBaselineOffset: module.e, getEnglishWordPartAtFirst: module.r, getEnglishWordPartAtLast: module.t, getSymbolAt: module.a, getSymbolCodeAt: module.c, getSymbolLength: module.g, isEnglishWordPartAtFirst: module.p, isEnglishWordPartAtLast: module.q, isUnicodeCJK: module.d, isUnicodeSpace: module.i, safeMeasureText: module.s });
        }, function (module) {
            ccclass = module.c;
            executionOrder = module.E;
            requireComponent = module.r;
            override = module.o;
            disallowMultiple = module.d;
            applyDecoratedInitializer = module.a;
            clamp = module.b;
            serializable = module.s;
            replaceProperty = module.z;
            markAsWarning = module.J;
            Rect = module.D;
            Vec2 = module.V;
            Color = module.C;
            approx = module.W;
            Mat4 = module.M;
            removeProperty = module.A;
        }, function (module) {
            cclegacy = module.c;
        }, function (module) {
            warnID = module.w;
            assert = module.A;
            assertIsTrue = module.k;
            setClassAlias = module.r;
            logID = module.U;
            errorID = module.j;
            remove = module.ai;
            removeAt = module.ay;
            CCObjectFlags = module.c;
        }, function (module) {
            RenderPriority = module.e;
        }, function (module) {
            Stage = module.b;
            RenderEntity = module.h;
            RenderEntityType = module.i;
            NativeUIModelProxy = module.N;
            MeshRenderData = module.M;
            RenderDrawInfoType = module.d;
            UIRenderer = module.U;
            MeshBuffer = module.o;
            RenderData = module.l;
            exports({ BaseRenderData: module.B, InstanceMaterialType: module.I, MeshBuffer: module.o, MeshRenderData: module.M, RenderComponent: module.U, RenderData: module.l, Renderable2D: module.U, StencilManager: module.S, UIRenderable: module.U, UIRenderer: module.U, UITransform: module.j, UITransformComponent: module.j, UIVertexFormat: module.p });
        }, function (module) {
            Component = module.C;
            _applyDecoratedDescriptor = module._;
        }, function (module) {
            uiRendererManager = module.b;
            director = module.d;
        }, function (module) {
            view = module.v;
        }, function (module) {
            Mask = module.Mask;
            MaskType = module.MaskType;
            exports("MaskComponent", module.Mask);
        }, function (module) {
            RichText = module.R;
            exports({ HtmlTextParser: module.H, RichTextComponent: module.R });
        }, function (module) {
            Graphics = module.G;
            exports("GraphicsComponent", module.G);
        }, function (module) {
            WrapMode = module.W;
        }, function (module) {
            EventDispatcherPriority = module.aG;
            input = module.o;
            NodeEventProcessor = module.aH;
            DispatcherEventType = module.aI;
        }, function (module) {
            InputEventType = module.I;
            EventTouch = module.d;
        }, function (module) {
            exports({ Canvas: module.C, CanvasComponent: module.C, RenderRoot2D: module.R, SpriteRenderer: module.S, UIComponent: module.U });
        }, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
        execute: (function () {

            var _dec$4, _dec2$4, _class$4;
            let UIMeshRenderer = (_dec$4 = ccclass('cc.UIMeshRenderer'), _dec2$4 = executionOrder(110), _dec$4(_class$4 = _dec2$4(_class$4 = class UIMeshRenderer extends Component {
              constructor() {
                super();
                this._modelComponent = null;
                this._dirtyVersion = -1;
                this._internalId = -1;
                this.stencilStage = Stage.DISABLED;
                this._renderData = null;
                this._renderEntity = new RenderEntity(RenderEntityType.DYNAMIC);
                {
                  this._UIModelNativeProxy = new NativeUIModelProxy();
                }
              }
              get modelComponent() {
                return this._modelComponent;
              }
              __preload() {
                this.node._uiProps.uiComp = this;
              }
              onEnable() {
                uiRendererManager.addRenderer(this);
                this._markForUpdateRenderData();
              }
              onDisable() {
                uiRendererManager.removeRenderer(this);
                this.renderEntity.enabled = this._canRender();
              }
              onLoad() {
                if (!this.node._getUITransformComp()) {
                  this.node.addComponent('cc.UITransform');
                }
                this._modelComponent = this.getComponent('cc.ModelRenderer');
                if (!this._modelComponent) {
                  warnID(16378, this.node ? this.node.name : '');
                  return;
                }
                {
                  this._UIModelNativeProxy.attachNode(this.node);
                }
                this.renderEntity.setNode(this.node);
              }
              onDestroy() {
                this.renderEntity.setNode(null);
                if (this.node._uiProps.uiComp === this) {
                  this.node._uiProps.uiComp = null;
                }
                this._modelComponent = this.getComponent('cc.ModelRenderer');
                if (!this._modelComponent) {
                  return;
                }
                this._modelComponent._sceneGetter = null;
              }
              _render(render) {
                if (this._modelComponent) {
                  const models = this._modelComponent._collectModels();
                  this._modelComponent._detachFromScene();
                  for (let i = 0; i < models.length; i++) {
                    if (models[i].enabled) {
                      render.commitModel(this, models[i], this._modelComponent.material);
                    }
                  }
                  return true;
                }
                return false;
              }
              fillBuffers(render) {
                if (this.enabled) {
                  this._render(render);
                }
              }
              updateRenderer() {
                {
                  this.renderEntity.enabled = this._canRender();
                  if (this._modelComponent) {
                    const models = this._modelComponent._collectModels();
                    this._modelComponent._detachFromScene();
                    this._UIModelNativeProxy.clearModels();
                    this._renderEntity.clearDynamicRenderDrawInfos();
                    for (let i = 0; i < models.length; i++) {
                      if (models[i].enabled) {
                        this._uploadRenderData(i);
                        this._UIModelNativeProxy.updateModels(models[i]);
                      }
                    }
                    this._UIModelNativeProxy.attachDrawInfo();
                  }
                }
              }
              _uploadRenderData(index) {
                {
                  const renderData = MeshRenderData.add();
                  renderData.initRenderDrawInfo(this, RenderDrawInfoType.MODEL);
                  this._renderData = renderData;
                  this._renderData.material = this._modelComponent.getMaterialInstance(index);
                }
              }
              postUpdateAssembler(render) {}
              update() {
                {
                  if (this._modelComponent) {
                    this._markForUpdateRenderData();
                  }
                }
                this._fitUIRenderQueue();
              }
              _fitUIRenderQueue() {
                if (!this._modelComponent) {
                  return;
                }
                const matNum = this._modelComponent.sharedMaterials.length;
                for (let i = 0; i < matNum; i++) {
                  const material = this._modelComponent.getMaterialInstance(i);
                  if (material == null) {
                    continue;
                  }
                  const passes = material.passes;
                  const passNum = passes.length;
                  for (let j = 0; j < passNum; j++) {
                    const pass = passes[j];
                    pass.setPriority(RenderPriority.MAX - 11);
                    material.recompileShaders({
                      CC_FORCE_FORWARD_SHADING: true
                    }, j);
                  }
                }
              }
              markForUpdateRenderData(enable = true) {
                this._markForUpdateRenderData(enable);
              }
              _markForUpdateRenderData(enable = true) {
                uiRendererManager.markDirtyRenderer(this);
              }
              setNodeDirty() {}
              setTextureDirty() {}
              _canRender() {
                return this.enabled && this._modelComponent !== null;
              }
              get renderEntity() {
                {
                  assert(Boolean(this._renderEntity), 'this._renderEntity should not be invalid');
                }
                return this._renderEntity;
              }
              get renderData() {
                return this._renderData;
              }
            }) || _class$4) || _class$4); exports({ UIMeshRenderer: UIMeshRenderer, UIModelComponent: UIMeshRenderer });
            cclegacy.UIMeshRenderer = UIMeshRenderer;

            var _dec$3, _dec2$3, _dec3$1, _class$3;
            let LabelOutline = (_dec$3 = ccclass('cc.LabelOutline'), _dec2$3 = executionOrder(110), _dec3$1 = requireComponent(Label), _dec$3(_class$3 = _dec2$3(_class$3 = _dec3$1(_class$3 = class LabelOutline extends Component {
              get color() {
                const label = this.node.getComponent(Label);
                assertIsTrue(label);
                return label.outlineColor;
              }
              set color(value) {
                const label = this.node.getComponent(Label);
                assertIsTrue(label);
                label.outlineColor = value;
              }
              get width() {
                const label = this.node.getComponent(Label);
                assertIsTrue(label);
                return label.outlineWidth;
              }
              set width(value) {
                const label = this.node.getComponent(Label);
                assertIsTrue(label);
                label.outlineWidth = value;
              }
              onEnable() {
                const label = this.node.getComponent(Label);
                assertIsTrue(label);
                label.enableOutline = true;
              }
              onDisable() {
                const label = this.node.getComponent(Label);
                assertIsTrue(label);
                label.enableOutline = false;
              }
            }) || _class$3) || _class$3) || _class$3); exports({ LabelOutline: LabelOutline, LabelOutlineComponent: LabelOutline });
            cclegacy.LabelOutline = LabelOutline;

            var _dec$2, _dec2$2, _class$2, _class2$1;
            let UIStaticBatch = (_dec$2 = ccclass('cc.UIStaticBatch'), _dec2$2 = executionOrder(110), _dec$2(_class$2 = _dec2$2(_class$2 = (_class2$1 = class UIStaticBatch extends UIRenderer {
              constructor() {
                super();
                this._init = false;
                this._bufferAccessor = null;
                this._dirty = true;
                this._uiDrawBatchList = [];
              }
              get color() {
                return this._color;
              }
              set color(value) {
                if (this._color === value) {
                  return;
                }
                this._color.set(value);
              }
              get drawBatchList() {
                return this._uiDrawBatchList;
              }
              postUpdateAssembler(render) {}
              markAsDirty() {}
              _requireDrawBatch() {
                const batch = new DrawBatch2D();
                batch.isStatic = true;
                this._uiDrawBatchList.push(batch);
                return batch;
              }
              _clearData() {
                if (this._bufferAccessor) {
                  this._bufferAccessor.reset();
                  const ui = this._getBatcher();
                  for (let i = 0; i < this._uiDrawBatchList.length; i++) {
                    const element = this._uiDrawBatchList[i];
                    element.destroy(ui);
                  }
                }
                this._uiDrawBatchList.length = 0;
                this._init = false;
              }
              _getBatcher() {
                if (director.root && director.root.batcher2D) {
                  return director.root.batcher2D;
                }
                warnID(9301);
                return null;
              }
            }, (_applyDecoratedDescriptor(_class2$1.prototype, "color", [override], Object.getOwnPropertyDescriptor(_class2$1.prototype, "color"), _class2$1.prototype)), _class2$1)) || _class$2) || _class$2); exports({ UIStaticBatch: UIStaticBatch, UIStaticBatchComponent: UIStaticBatch });

            var _dec$1, _dec2$1, _dec3, _class$1;
            let LabelShadow = exports("LabelShadow", (_dec$1 = ccclass('cc.LabelShadow'), _dec2$1 = executionOrder(110), _dec3 = requireComponent(Label), _dec$1(_class$1 = _dec2$1(_class$1 = _dec3(_class$1 = class LabelShadow extends Component {
              get color() {
                const label = this.node.getComponent(Label);
                assertIsTrue(label);
                return label.shadowColor;
              }
              set color(value) {
                const label = this.node.getComponent(Label);
                assertIsTrue(label);
                label.shadowColor = value;
              }
              get offset() {
                const label = this.node.getComponent(Label);
                assertIsTrue(label);
                return label.shadowOffset;
              }
              set offset(value) {
                const label = this.node.getComponent(Label);
                assertIsTrue(label);
                label.shadowOffset = value;
              }
              get blur() {
                const label = this.node.getComponent(Label);
                assertIsTrue(label);
                return label.shadowBlur;
              }
              set blur(value) {
                const label = this.node.getComponent(Label);
                assertIsTrue(label);
                label.shadowBlur = value;
              }
              onEnable() {
                const label = this.node.getComponent(Label);
                assertIsTrue(label);
                label.enableShadow = true;
              }
              onDisable() {
                const label = this.node.getComponent(Label);
                assertIsTrue(label);
                label.enableShadow = false;
              }
            }) || _class$1) || _class$1) || _class$1));

            var _dec, _dec2, _class, _class2, _initializer;
            let UIOpacity = (_dec = ccclass('cc.UIOpacity'), _dec2 = executionOrder(110), _dec(_class = _dec2(_class = disallowMultiple(_class = (_class2 = class UIOpacity extends Component {
              constructor() {
                super();
                this._opacity = _initializer && _initializer();
              }
              get opacity() {
                return this._opacity;
              }
              set opacity(value) {
                if (this._opacity === value) {
                  return;
                }
                value = clamp(value, 0, 255);
                this._opacity = value;
                this._syncLocalOpacity(value / 255);
              }
              onEnable() {
                this._syncLocalOpacity(this._opacity / 255);
              }
              onDisable() {
                this._syncLocalOpacity(1);
              }
              _syncLocalOpacity(localOpacity) {
                this.node._uiProps.localOpacity = localOpacity;
              }
            }, (_initializer = applyDecoratedInitializer(_class2.prototype, "_opacity", [serializable], function () {
              return 255;
            })), _class2)) || _class) || _class) || _class); exports({ UIOpacity: UIOpacity, UIOpacityComponent: UIOpacity });

            cclegacy.MaskComponent = Mask;
            setClassAlias(Mask, 'cc.MaskComponent');
            cclegacy.LabelComponent = Label;
            setClassAlias(Label, 'cc.LabelComponent');
            cclegacy.LabelOutlineComponent = LabelOutline;
            setClassAlias(LabelOutline, 'cc.LabelOutlineComponent');
            cclegacy.RichTextComponent = RichText;
            setClassAlias(RichText, 'cc.RichTextComponent');
            cclegacy.SpriteComponent = Sprite;
            setClassAlias(Sprite, 'cc.SpriteComponent');
            cclegacy.UIModelComponent = UIMeshRenderer;
            setClassAlias(UIMeshRenderer, 'cc.UIModelComponent');
            cclegacy.GraphicsComponent = Graphics;
            setClassAlias(Graphics, 'cc.GraphicsComponent');
            setClassAlias(UIStaticBatch, 'cc.UIStaticBatchComponent');
            setClassAlias(UIOpacity, 'cc.UIOpacityComponent');
            replaceProperty(Mask.prototype, 'Mask', [{
              name: 'graphics',
              newName: 'subComp',
              target: Mask.prototype,
              targetName: 'Mask'
            }]);
            replaceProperty(MaskType, 'MaskType', [{
              name: 'RECT',
              newName: 'GRAPHICS_RECT',
              target: MaskType,
              targetName: 'MaskType'
            }, {
              name: 'ELLIPSE',
              newName: 'GRAPHICS_ELLIPSE',
              target: MaskType,
              targetName: 'MaskType'
            }, {
              name: 'IMAGE_STENCIL',
              newName: 'SPRITE_STENCIL',
              target: MaskType,
              targetName: 'MaskType'
            }]);
            markAsWarning(LabelOutline.prototype, 'LabelOutline', [{
              name: 'width',
              suggest: 'Please use Label.outlineWidth instead.'
            }, {
              name: 'color',
              suggest: 'Please use Label.outlineColor instead.'
            }]);
            markAsWarning(LabelShadow.prototype, 'LabelShadow', [{
              name: 'color',
              suggest: 'Please use Label.shadowColor instead.'
            }, {
              name: 'offset',
              suggest: 'Please use Label.shadowOffset instead.'
            }, {
              name: 'blur',
              suggest: 'Please use Label.shadowBlur instead.'
            }]);

            const Alignment = ['left', 'center', 'right'];
            const MAX_SIZE = 2048;
            const _BASELINE_OFFSET = getBaselineOffset();
            const _invisibleAlpha = (1 / 255).toFixed(3);
            const MAX_CALCULATION_NUM = 3;
            class LetterInfo {
              constructor() {
                this.char = '';
                this.valid = true;
                this.x = 0;
                this.y = 0;
                this.line = 0;
                this.hash = '';
              }
            }
            class TextProcessing {
              constructor() {
                this._context = null;
                this._canvas = null;
                this._canvasData = null;
                this._lettersInfo = [];
                this._tmpRect = new Rect();
                this._maxFontSize = 100;
                this._fontScale = 1;
                const canvasData = this._canvasData = CanvasPool.getInstance().get();
                this._canvas = canvasData.canvas;
                this._context = canvasData.context;
              }
              destroy() {
                CanvasPool.getInstance().put(this._canvasData);
                this._canvasData = null;
                this._canvas = null;
                this._context = null;
                this._lettersInfo.length = 0;
              }
              processingString(isBmFont, style, layout, outputLayoutData, inputString, out) {
                if (!isBmFont) {
                  let loopTime = 0;
                  this._fontScale = this._getStyleFontScale(style.fontSize, style.fontScale);
                  this._updatePaddingRect(style, outputLayoutData);
                  this._calculateLabelFont(style, layout, outputLayoutData, inputString);
                  while ((outputLayoutData.canvasSize.width > MAX_SIZE || outputLayoutData.canvasSize.height > MAX_SIZE) && loopTime <= MAX_CALCULATION_NUM) {
                    loopTime++;
                    if (loopTime > MAX_CALCULATION_NUM) {
                      this._fontScale = 1;
                    } else {
                      const maxValue = Math.max(outputLayoutData.canvasSize.width, outputLayoutData.canvasSize.height);
                      const canvasScaleToMaxSizeRatio = MAX_SIZE / maxValue;
                      this._fontScale *= canvasScaleToMaxSizeRatio;
                      this._fontScale = Math.max(1, this._fontScale);
                    }
                    this._updatePaddingRect(style, outputLayoutData);
                    this._calculateLabelFont(style, layout, outputLayoutData, inputString);
                  }
                } else {
                  if (!style.fntConfig) {
                    this._fontScale = this._getStyleFontScale(style.originFontSize, style.fontScale);
                  } else {
                    this._fontScale = 1;
                  }
                  shareLabelInfo.fontScale = this._fontScale;
                  this._setupBMFontOverflowMetrics(layout, outputLayoutData);
                  this._updateFontScale(style);
                  this._computeHorizontalKerningForText(style, layout, inputString);
                  this._alignText(style, layout, outputLayoutData, inputString);
                }
                if (out) {
                  out = outputLayoutData.parsedString;
                }
              }
              generateRenderInfo(isBmFont, style, layout, outputLayoutData, outputRenderData, inputString, callback) {
                if (!isBmFont) {
                  this._updateLabelDimensions(style, layout, outputLayoutData);
                  this._updateTexture(style, layout, outputLayoutData, outputRenderData);
                  this.generateVertexData(isBmFont, style, layout, outputLayoutData, outputRenderData, inputString, callback);
                } else {
                  this._computeAlignmentOffset(style, layout, outputLayoutData);
                  this.generateVertexData(isBmFont, style, layout, outputLayoutData, outputRenderData, inputString, callback);
                }
              }
              setCanvasUsed(canvas, content) {
                this._canvas = canvas;
                this._context = content;
              }
              _getStyleFontScale(fontSize, fontScale) {
                let scale = fontScale;
                const maxFontSize = this._maxFontSize;
                if (scale * fontSize > maxFontSize && fontSize < maxFontSize) {
                  scale = maxFontSize / fontSize;
                }
                if (scale < 1) {
                  scale = 1;
                }
                return scale;
              }
              _calculateLabelFont(style, layout, outputLayoutData, inputString) {
                if (!this._context) {
                  return;
                }
                style.actualFontSize = style.fontSize * this._fontScale;
                const paragraphedStrings = inputString.split('\n');
                const _splitStrings = outputLayoutData.parsedString = paragraphedStrings;
                const _fontDesc = this._getFontDesc(style.actualFontSize, style.fontFamily, style.isBold, style.isItalic);
                this._context.font = style.fontDesc = _fontDesc;
                const {
                  canvasSize,
                  nodeContentSize,
                  canvasPadding,
                  contentSizeExtend
                } = outputLayoutData;
                const fontScale = this._fontScale;
                switch (layout.overFlow) {
                  case Overflow$1.NONE:
                    {
                      let canvasSizeX = 0;
                      let canvasSizeY = 0;
                      for (let i = 0; i < paragraphedStrings.length; ++i) {
                        const paraLength = safeMeasureText(this._context, paragraphedStrings[i], _fontDesc);
                        canvasSizeX = canvasSizeX > paraLength ? canvasSizeX : paraLength;
                      }
                      canvasSizeY = (_splitStrings.length + BASELINE_RATIO) * this._getLineHeight(layout.lineHeight, style.actualFontSize, style.fontSize);
                      const rawWidth = canvasSizeX;
                      const rawHeight = canvasSizeY;
                      canvasSize.width = rawWidth + canvasPadding.width * fontScale;
                      canvasSize.height = rawHeight + canvasPadding.height * fontScale;
                      nodeContentSize.width = (rawWidth + contentSizeExtend.width * fontScale) / fontScale;
                      nodeContentSize.height = (rawHeight + contentSizeExtend.height * fontScale) / fontScale;
                      break;
                    }
                  case Overflow$1.SHRINK:
                    {
                      this._calculateShrinkFont(paragraphedStrings, style, layout, outputLayoutData);
                      this._calculateWrapText(paragraphedStrings, style, layout, outputLayoutData);
                      canvasSize.width = nodeContentSize.width * fontScale;
                      canvasSize.height = nodeContentSize.height * fontScale;
                      break;
                    }
                  case Overflow$1.CLAMP:
                    {
                      this._calculateWrapText(paragraphedStrings, style, layout, outputLayoutData);
                      canvasSize.width = nodeContentSize.width * fontScale;
                      canvasSize.height = nodeContentSize.height * fontScale;
                      break;
                    }
                  case Overflow$1.RESIZE_HEIGHT:
                    {
                      this._calculateWrapText(paragraphedStrings, style, layout, outputLayoutData);
                      const rawHeight = (outputLayoutData.parsedString.length + BASELINE_RATIO) * this._getLineHeight(layout.lineHeight, style.actualFontSize, style.fontSize);
                      canvasSize.width = nodeContentSize.width * fontScale;
                      canvasSize.height = rawHeight + canvasPadding.height * fontScale;
                      nodeContentSize.height = (rawHeight + contentSizeExtend.height * fontScale) / fontScale;
                      break;
                    }
                }
              }
              _getFontDesc(fontSize, fontFamily, isBold, isItalic) {
                let fontDesc = `${fontSize.toString()}px `;
                fontDesc += fontFamily;
                if (isBold) {
                  fontDesc = `bold ${fontDesc}`;
                }
                if (isItalic) {
                  fontDesc = `italic ${fontDesc}`;
                }
                return fontDesc;
              }
              _getLineHeight(lineHeight, fontSize, drawFontsize) {
                let nodeSpacingY = lineHeight;
                if (nodeSpacingY === 0) {
                  nodeSpacingY = fontSize;
                } else {
                  nodeSpacingY = nodeSpacingY * fontSize / drawFontsize;
                }
                return nodeSpacingY;
              }
              _calculateShrinkFont(paragraphedStrings, style, layout, outputLayoutData) {
                if (!this._context) return;
                let _fontDesc = this._getFontDesc(style.actualFontSize, style.fontFamily, style.isBold, style.isItalic);
                this._context.font = _fontDesc;
                const paragraphLength = this._calculateParagraphLength(paragraphedStrings, this._context, _fontDesc);
                let i = 0;
                let totalHeight = 0;
                let maxLength = 0;
                let _fontSize = style.actualFontSize;
                const {
                  canvasSize,
                  nodeContentSize,
                  canvasPadding
                } = outputLayoutData;
                const fontScale = this._fontScale;
                if (layout.wrapping) {
                  const canvasWidthNoMargin = nodeContentSize.width * fontScale;
                  const canvasHeightNoMargin = nodeContentSize.height * fontScale;
                  if (canvasWidthNoMargin < 0 || canvasHeightNoMargin < 0) {
                    return;
                  }
                  totalHeight = canvasHeightNoMargin + 1;
                  const actualFontSize = style.actualFontSize + 1;
                  let textFragment = [];
                  let left = 0;
                  let right = actualFontSize | 0;
                  let mid = 0;
                  while (left < right) {
                    mid = left + right + 1 >> 1;
                    if (mid <= 0) {
                      logID(4003);
                      break;
                    }
                    _fontSize = mid;
                    _fontDesc = this._getFontDesc(_fontSize, style.fontFamily, style.isBold, style.isItalic);
                    this._context.font = _fontDesc;
                    const lineHeight = this._getLineHeight(layout.lineHeight, _fontSize, style.fontSize);
                    totalHeight = 0;
                    for (i = 0; i < paragraphedStrings.length; ++i) {
                      const allWidth = safeMeasureText(this._context, paragraphedStrings[i], _fontDesc);
                      textFragment = fragmentText(paragraphedStrings[i], allWidth, canvasWidthNoMargin, this._measureText(this._context, _fontDesc));
                      totalHeight += textFragment.length * lineHeight;
                    }
                    if (totalHeight > canvasHeightNoMargin) {
                      right = mid - 1;
                    } else {
                      left = mid;
                    }
                  }
                  if (left === 0) {
                    logID(4003);
                  } else {
                    _fontSize = left;
                    _fontDesc = this._getFontDesc(_fontSize, style.fontFamily, style.isBold, style.isItalic);
                    this._context.font = _fontDesc;
                  }
                } else {
                  totalHeight = paragraphedStrings.length * this._getLineHeight(layout.lineHeight, _fontSize, style.fontSize);
                  for (i = 0; i < paragraphedStrings.length; ++i) {
                    if (maxLength < paragraphLength[i]) {
                      maxLength = paragraphLength[i];
                    }
                  }
                  const scaleX = (canvasSize.width - canvasPadding.width) * fontScale / maxLength;
                  const scaleY = canvasSize.height * fontScale / totalHeight;
                  _fontSize = style.actualFontSize * Math.min(1, scaleX, scaleY) | 0;
                  _fontDesc = this._getFontDesc(_fontSize, style.fontFamily, style.isBold, style.isItalic);
                  this._context.font = _fontDesc;
                }
                style.actualFontSize = _fontSize;
                style.fontDesc = _fontDesc;
              }
              _calculateWrapText(paragraphedStrings, style, layout, outputLayoutData) {
                if (!layout.wrapping || !this._context) return;
                let _splitStrings = [];
                const canvasWidthNoMargin = outputLayoutData.nodeContentSize.width * this._fontScale;
                const _fontDesc = this._getFontDesc(style.actualFontSize, style.fontFamily, style.isBold, style.isItalic);
                this._context.font = _fontDesc;
                for (let i = 0; i < paragraphedStrings.length; ++i) {
                  const allWidth = safeMeasureText(this._context, paragraphedStrings[i], _fontDesc);
                  const textFragment = fragmentText(paragraphedStrings[i], allWidth, canvasWidthNoMargin, this._measureText(this._context, _fontDesc));
                  _splitStrings = _splitStrings.concat(textFragment);
                }
                outputLayoutData.parsedString = _splitStrings;
                style.fontDesc = _fontDesc;
              }
              _measureText(ctx, fontDesc) {
                return str => safeMeasureText(ctx, str, fontDesc);
              }
              _calculateParagraphLength(paragraphedStrings, ctx, fontDesc) {
                return paragraphedStrings.map(para => safeMeasureText(ctx, para, fontDesc));
              }
              _updatePaddingRect(style, outputLayoutData) {
                let top = 0;
                let bottom = 0;
                let left = 0;
                let right = 0;
                let outlineWidth = 0;
                const {
                  contentSizeExtend,
                  canvasPadding
                } = outputLayoutData;
                contentSizeExtend.width = contentSizeExtend.height = 0;
                if (style.isOutlined) {
                  outlineWidth = style.outlineWidth;
                  top = bottom = left = right = outlineWidth;
                  contentSizeExtend.width = contentSizeExtend.height = outlineWidth * 2;
                }
                if (style.hasShadow) {
                  const shadowWidth = style.shadowBlur + outlineWidth;
                  const offsetX = style.shadowOffsetX;
                  const offsetY = style.shadowOffsetY;
                  left = Math.max(left, -offsetX + shadowWidth);
                  right = Math.max(right, offsetX + shadowWidth);
                  top = Math.max(top, offsetY + shadowWidth);
                  bottom = Math.max(bottom, -offsetY + shadowWidth);
                }
                if (style.isItalic) {
                  const offset = style.fontSize * Math.tan(12 * 0.0174532925);
                  right += offset;
                  contentSizeExtend.width += offset;
                }
                canvasPadding.x = left;
                canvasPadding.y = top;
                canvasPadding.width = left + right;
                canvasPadding.height = top + bottom;
              }
              _updateLabelDimensions(style, layout, outputLayoutData) {
                const {
                  canvasSize
                } = outputLayoutData;
                canvasSize.width = Math.min(canvasSize.width, MAX_SIZE);
                canvasSize.height = Math.min(canvasSize.height, MAX_SIZE);
                const canvas = this._canvas;
                const context = this._context;
                canvas.width = canvasSize.width;
                canvas.height = canvasSize.height;
                context.font = style.fontDesc;
                context.textAlign = Alignment[layout.horizontalAlign];
                context.textBaseline = 'alphabetic';
              }
              _calculateFillTextStartPosition(style, layout, outputLayoutData) {
                let labelX = 0;
                const {
                  canvasSize,
                  canvasPadding
                } = outputLayoutData;
                if (layout.horizontalAlign === HorizontalTextAlignment.RIGHT) {
                  labelX = canvasSize.width - canvasPadding.width;
                } else if (layout.horizontalAlign === HorizontalTextAlignment.CENTER) {
                  labelX = (canvasSize.width - canvasPadding.width) / 2;
                }
                const lineHeight = this._getLineHeight(layout.lineHeight, style.actualFontSize, style.fontSize);
                const drawStartY = lineHeight * (outputLayoutData.parsedString.length - 1);
                let firstLinelabelY = style.actualFontSize * (1 - BASELINE_RATIO / 2);
                if (layout.verticalAlign !== VerticalTextAlignment.TOP) {
                  let blank = drawStartY + canvasPadding.height + style.actualFontSize - canvasSize.height;
                  if (layout.verticalAlign === VerticalTextAlignment.BOTTOM) {
                    blank += BASELINE_RATIO / 2 * style.actualFontSize;
                    firstLinelabelY -= blank;
                  } else {
                    firstLinelabelY -= blank / 2;
                  }
                }
                firstLinelabelY += _BASELINE_OFFSET * style.actualFontSize;
                outputLayoutData.startPosition.set(labelX + canvasPadding.x, firstLinelabelY + canvasPadding.y);
              }
              _updateTexture(style, layout, outputLayoutData, outputRenderData) {
                const context = this._context;
                const canvas = this._canvas;
                if (!context || !canvas) {
                  return;
                }
                context.clearRect(0, 0, canvas.width, canvas.height);
                context.font = style.fontDesc;
                this._calculateFillTextStartPosition(style, layout, outputLayoutData);
                const lineHeight = this._getLineHeight(layout.lineHeight, style.actualFontSize, style.fontSize);
                context.lineJoin = 'round';
                if (style.isOutlined) {
                  context.fillStyle = `rgba(${style.outlineColor.r}, ${style.outlineColor.g}, ${style.outlineColor.b}, ${_invisibleAlpha})`;
                  context.fillRect(0, 0, canvas.width, canvas.height);
                } else {
                  context.fillStyle = `rgba(${style.color.r}, ${style.color.g}, ${style.color.b}, ${_invisibleAlpha})`;
                  context.fillRect(0, 0, canvas.width, canvas.height);
                }
                context.fillStyle = `rgb(${style.color.r}, ${style.color.g}, ${style.color.b})`;
                const {
                  startPosition
                } = outputLayoutData;
                const tempPos = new Vec2(startPosition.x, startPosition.y);
                const drawTextPosX = tempPos.x;
                let drawTextPosY = 0;
                this._drawTextEffect(tempPos, lineHeight, style, layout, outputLayoutData);
                const {
                  parsedString
                } = outputLayoutData;
                for (let i = 0; i < parsedString.length; ++i) {
                  drawTextPosY = tempPos.y + i * lineHeight;
                  if (style.hasShadow) {
                    this._setupShadow(style);
                    context.fillText(parsedString[i], drawTextPosX, drawTextPosY);
                  }
                  if (style.isOutlined) {
                    this._setupOutline(style);
                    context.strokeText(parsedString[i], drawTextPosX, drawTextPosY);
                  }
                  if (!style.hasShadow || style.isOutlined) {
                    context.fillText(parsedString[i], drawTextPosX, drawTextPosY);
                  }
                }
                if (style.hasShadow) {
                  context.shadowColor = 'transparent';
                }
                this._uploadTexture(outputRenderData);
              }
              _uploadTexture(outputRenderData) {
                const canvas = this._canvas;
                if (outputRenderData.texture && canvas) {
                  let tex;
                  if (outputRenderData.texture instanceof SpriteFrame) {
                    tex = outputRenderData.texture.texture;
                  } else {
                    tex = outputRenderData.texture;
                  }
                  const uploadAgain = canvas.width !== 0 && canvas.height !== 0;
                  if (uploadAgain) {
                    const oldGfxTexture = tex.getGFXTexture();
                    const oldGfxSampler = tex.getGFXSampler();
                    tex.reset({
                      width: canvas.width,
                      height: canvas.height,
                      mipmapLevel: 1
                    });
                    tex.uploadData(canvas);
                    tex.setWrapMode(WrapMode.CLAMP_TO_EDGE, WrapMode.CLAMP_TO_EDGE);
                    if (outputRenderData.texture instanceof SpriteFrame) {
                      outputRenderData.texture.rect = new Rect(0, 0, canvas.width, canvas.height);
                      outputRenderData.texture._calculateUV();
                    }
                    if (cclegacy.director.root && cclegacy.director.root.batcher2D) {
                      {
                        cclegacy.director.root.batcher2D._releaseDescriptorSetCache(oldGfxTexture, oldGfxSampler);
                      }
                    }
                  }
                }
              }
              _drawTextEffect(startPosition, lineHeight, style, layout, outputLayoutData) {
                if (!style.hasShadow && !style.isOutlined && !style.isUnderline) return;
                const context = this._context;
                const {
                  parsedString
                } = outputLayoutData;
                const isMultiple = parsedString.length > 1 && style.hasShadow;
                const measureText = this._measureText(this._context, style.fontDesc);
                let drawTextPosX = 0;
                let drawTextPosY = 0;
                for (let i = 0; i < parsedString.length; ++i) {
                  drawTextPosX = startPosition.x;
                  drawTextPosY = startPosition.y + i * lineHeight;
                  if (isMultiple) {
                    if (style.hasShadow) {
                      this._setupShadow(style);
                      context.fillText(parsedString[i], drawTextPosX, drawTextPosY);
                    }
                    if (style.isOutlined) {
                      this._setupOutline(style);
                      context.strokeText(parsedString[i], drawTextPosX, drawTextPosY);
                    }
                    if (!style.hasShadow || style.isOutlined) {
                      context.fillText(parsedString[i], drawTextPosX, drawTextPosY);
                    }
                  }
                  if (style.isUnderline) {
                    const _drawUnderlineWidth = measureText(parsedString[i]);
                    const _drawUnderlinePos = new Vec2();
                    if (layout.horizontalAlign === HorizontalTextAlignment.RIGHT) {
                      _drawUnderlinePos.x = startPosition.x - _drawUnderlineWidth;
                    } else if (layout.horizontalAlign === HorizontalTextAlignment.CENTER) {
                      _drawUnderlinePos.x = startPosition.x - _drawUnderlineWidth / 2;
                    } else {
                      _drawUnderlinePos.x = startPosition.x;
                    }
                    _drawUnderlinePos.y = drawTextPosY + style.actualFontSize / 8;
                    context.fillRect(_drawUnderlinePos.x, _drawUnderlinePos.y, _drawUnderlineWidth, style.underlineHeight * this._fontScale);
                  }
                }
                if (isMultiple) {
                  context.shadowColor = 'transparent';
                }
              }
              _setupOutline(style) {
                const context = this._context;
                context.shadowBlur = 0;
                context.shadowOffsetX = 0;
                context.shadowOffsetY = 0;
                context.strokeStyle = `rgba(${style.outlineColor.r}, ${style.outlineColor.g}, ${style.outlineColor.b}, ${style.outlineColor.a / 255})`;
                context.lineWidth = style.outlineWidth * 2 * this._fontScale;
              }
              _setupShadow(style) {
                const context = this._context;
                const fontScale = this._fontScale;
                context.shadowColor = `rgba(${style.shadowColor.r}, ${style.shadowColor.g}, ${style.shadowColor.b}, ${style.shadowColor.a / 255})`;
                context.shadowBlur = style.shadowBlur * fontScale;
                context.shadowOffsetX = style.shadowOffsetX * fontScale;
                context.shadowOffsetY = -style.shadowOffsetY * fontScale;
              }
              generateVertexData(isBmFont, style, layout, outputLayoutData, outputRenderData, inputString, callback) {
                if (!isBmFont) {
                  this.updateQuatCount(outputRenderData);
                  callback(style, outputLayoutData, outputRenderData);
                } else {
                  this._updateQuads(style, layout, outputLayoutData, outputRenderData, inputString, callback);
                }
              }
              updateQuatCount(outputRenderData) {
                const data = outputRenderData.vertexBuffer;
                const count = outputRenderData.quadCount;
                if (data.length !== count) {
                  for (let i = data.length; i < count; i++) {
                    data.push({
                      x: 0,
                      y: 0,
                      z: 0,
                      u: 0,
                      v: 0,
                      color: Color.WHITE.clone()
                    });
                  }
                  data.length = count;
                }
              }
              _setupBMFontOverflowMetrics(layout, outputLayoutData) {
                const {
                  nodeContentSize
                } = outputLayoutData;
                let newWidth = nodeContentSize.width;
                let newHeight = nodeContentSize.height;
                if (layout.overFlow === Overflow$1.RESIZE_HEIGHT) {
                  newHeight = 0;
                }
                if (layout.overFlow === Overflow$1.NONE) {
                  newWidth = 0;
                  newHeight = 0;
                }
                layout.textWidthTemp = newWidth;
                layout.textHeightTemp = newHeight;
                layout.textDimensions.width = newWidth;
                layout.textDimensions.height = newHeight;
                layout.maxLineWidth = newWidth;
              }
              _updateFontScale(style) {
                style.bmfontScale = style.actualFontSize / (style.originFontSize * this._fontScale);
              }
              _computeHorizontalKerningForText(style, layout, inputString) {
                const string = inputString;
                const stringLen = string.length;
                if (!style.fntConfig) return;
                const kerningDict = style.fntConfig.kerningDict;
                const horizontalKerning = layout.horizontalKerning;
                if (!kerningDict || kerningDict.length === 0) {
                  return;
                }
                let prev = -1;
                for (let i = 0; i < stringLen; ++i) {
                  const key = string.charCodeAt(i);
                  const kerningAmount = kerningDict[prev << 16 | key & 0xffff] || 0;
                  if (i < stringLen - 1) {
                    horizontalKerning[i] = kerningAmount;
                  } else {
                    horizontalKerning[i] = 0;
                  }
                  prev = key;
                }
              }
              _alignText(style, layout, outputLayoutData, inputString) {
                this._multilineTextWrap(style, layout, outputLayoutData, inputString, this._getFirstWordLen);
                if (layout.overFlow === Overflow$1.SHRINK) {
                  if (style.fontSize > 0 && this._isVerticalClamp(style, layout, outputLayoutData, inputString, this)) {
                    this._shrinkLabelToContentSize(style, layout, outputLayoutData, inputString, this._isVerticalClamp);
                  }
                  if (style.fontSize > 0 && this._isHorizontalNeedShrink(layout, outputLayoutData)) {
                    this._shrinkLabelToContentSize(style, layout, outputLayoutData, inputString, this._isHorizontalClamp);
                  }
                }
                this._parsedString(outputLayoutData, inputString);
              }
              _parsedString(outputLayoutData, inputString) {
                let _splitStrings = [];
                let textFragment = '';
                const length = getSymbolLength(inputString);
                for (let i = 0, line = 0, l = length; i < l; ++i) {
                  const letterInfo = this._lettersInfo[i];
                  if (!letterInfo.valid) {
                    continue;
                  }
                  if (line === letterInfo.line) {
                    textFragment += letterInfo.char;
                  } else {
                    _splitStrings = _splitStrings.concat(textFragment);
                    line = letterInfo.line;
                    textFragment = '';
                  }
                }
                _splitStrings = _splitStrings.concat(textFragment);
                outputLayoutData.parsedString = _splitStrings;
              }
              _multilineTextWrap(style, layout, outputLayoutData, inputString, nextTokenFunc) {
                layout.linesWidth.length = 0;
                const _string = inputString;
                const textLen = _string.length;
                let lineIndex = 0;
                let nextTokenX = 0;
                let nextTokenY = 0;
                let longestLine = 0;
                let letterRight = 0;
                let highestY = 0;
                let lowestY = 0;
                let letterDef = null;
                const _lineSpacing = 0;
                for (let index = 0; index < textLen;) {
                  let character = getSymbolAt(_string, index);
                  if (character === '\n') {
                    layout.linesWidth.push(letterRight);
                    letterRight = 0;
                    lineIndex++;
                    nextTokenX = 0;
                    nextTokenY -= layout.lineHeight * this._getFontScale(style, layout) + _lineSpacing;
                    this._recordPlaceholderInfo(index, character);
                    index++;
                    continue;
                  }
                  const tokenLen = nextTokenFunc(style, layout, _string, index, textLen);
                  let tokenHighestY = highestY;
                  let tokenLowestY = lowestY;
                  let tokenRight = letterRight;
                  let nextLetterX = nextTokenX;
                  let newLine = false;
                  const letterPosition = new Vec2();
                  for (let tmp = 0; tmp < tokenLen; ++tmp) {
                    const letterIndex = index + tmp;
                    character = getSymbolAt(_string, letterIndex);
                    if (character === '\r') {
                      this._recordPlaceholderInfo(letterIndex, character);
                      continue;
                    }
                    letterDef = shareLabelInfo.fontAtlas.getLetterDefinitionForChar(character, shareLabelInfo);
                    if (!letterDef) {
                      this._recordPlaceholderInfo(letterIndex, character);
                      if (style.fntConfig != null) {
                        logID(16354, style.fntConfig.atlasName, character);
                      } else {
                        logID(16355, style.fontFamily, character);
                      }
                      continue;
                    }
                    const letterX = nextLetterX + letterDef.offsetX * style.bmfontScale - shareLabelInfo.margin;
                    if (layout.wrapping && layout.maxLineWidth > 0 && nextTokenX > 0 && letterX + letterDef.w * style.bmfontScale > layout.maxLineWidth && !isUnicodeSpace(character)) {
                      layout.linesWidth.push(letterRight);
                      letterRight = 0;
                      lineIndex++;
                      nextTokenX = 0;
                      nextTokenY -= layout.lineHeight * this._getFontScale(style, layout) + _lineSpacing;
                      newLine = true;
                      break;
                    } else {
                      letterPosition.x = letterX;
                    }
                    letterPosition.y = nextTokenY - letterDef.offsetY * style.bmfontScale;
                    this._recordLetterInfo(letterPosition, character, letterIndex, lineIndex);
                    if (letterIndex + 1 < layout.horizontalKerning.length && letterIndex < textLen - 1) {
                      nextLetterX += layout.horizontalKerning[letterIndex + 1] * style.bmfontScale;
                    }
                    nextLetterX += letterDef.xAdvance * style.bmfontScale + layout.spacingX;
                    tokenRight = letterPosition.x + letterDef.w * style.bmfontScale;
                    if (tokenHighestY < letterPosition.y) {
                      tokenHighestY = letterPosition.y;
                    }
                    if (tokenLowestY > letterPosition.y - letterDef.h * style.bmfontScale) {
                      tokenLowestY = letterPosition.y - letterDef.h * style.bmfontScale;
                    }
                  }
                  if (newLine) {
                    continue;
                  }
                  nextTokenX = nextLetterX;
                  letterRight = tokenRight;
                  if (highestY < tokenHighestY) {
                    highestY = tokenHighestY;
                  }
                  if (lowestY > tokenLowestY) {
                    lowestY = tokenLowestY;
                  }
                  if (longestLine < letterRight) {
                    longestLine = letterRight;
                  }
                  index += tokenLen;
                }
                layout.linesWidth.push(letterRight);
                layout.numberOfLines = lineIndex + 1;
                layout.textDesiredHeight = layout.numberOfLines * layout.lineHeight * this._getFontScale(style, layout);
                if (layout.numberOfLines > 1) {
                  layout.textDesiredHeight += (layout.numberOfLines - 1) * _lineSpacing;
                }
                const {
                  nodeContentSize
                } = outputLayoutData;
                nodeContentSize.width = layout.textWidthTemp;
                nodeContentSize.height = layout.textHeightTemp;
                if (layout.textWidthTemp <= 0) {
                  nodeContentSize.width = parseFloat(longestLine.toFixed(2)) + shareLabelInfo.margin * 2;
                }
                if (layout.textHeightTemp <= 0) {
                  nodeContentSize.height = parseFloat(layout.textDesiredHeight.toFixed(2)) + shareLabelInfo.margin * 2;
                }
                layout.tailoredTopY = nodeContentSize.height;
                layout.tailoredBottomY = 0;
                if (highestY > 0) {
                  layout.tailoredTopY = nodeContentSize.height + highestY;
                }
                if (lowestY < -layout.textDesiredHeight) {
                  layout.tailoredBottomY = layout.textDesiredHeight + lowestY;
                }
                return true;
              }
              _recordPlaceholderInfo(letterIndex, char) {
                const lettersInfo = this._lettersInfo;
                if (letterIndex >= lettersInfo.length) {
                  const tmpInfo = new LetterInfo();
                  lettersInfo.push(tmpInfo);
                }
                lettersInfo[letterIndex].char = char;
                lettersInfo[letterIndex].hash = `${getSymbolCodeAt(char, 0)}${shareLabelInfo.hash}`;
                lettersInfo[letterIndex].valid = false;
              }
              _recordLetterInfo(letterPosition, character, letterIndex, lineIndex) {
                const lettersInfo = this._lettersInfo;
                if (letterIndex >= lettersInfo.length) {
                  const tmpInfo = new LetterInfo();
                  lettersInfo.push(tmpInfo);
                }
                const char = getSymbolCodeAt(character, 0);
                const key = `${char}${shareLabelInfo.hash}`;
                lettersInfo[letterIndex].line = lineIndex;
                lettersInfo[letterIndex].char = character;
                lettersInfo[letterIndex].hash = key;
                lettersInfo[letterIndex].valid = shareLabelInfo.fontAtlas.getLetter(key).valid;
                lettersInfo[letterIndex].x = letterPosition.x;
                lettersInfo[letterIndex].y = letterPosition.y;
              }
              _getFirstWordLen(style, layout, text, startIndex, textLen) {
                let character = getSymbolAt(text, startIndex);
                if (isUnicodeCJK(character) || character === '\n' || isUnicodeSpace(character)) {
                  return 1;
                }
                const fontAtlas = shareLabelInfo.fontAtlas;
                let len = 1;
                let letterDef = fontAtlas.getLetterDefinitionForChar(character, shareLabelInfo);
                if (!letterDef) {
                  return len;
                }
                let nextLetterX = letterDef.xAdvance * style.bmfontScale + layout.spacingX;
                let letterX = 0;
                for (let index = startIndex + 1; index < textLen; ++index) {
                  character = getSymbolAt(text, index);
                  letterDef = fontAtlas.getLetterDefinitionForChar(character, shareLabelInfo);
                  if (!letterDef) {
                    break;
                  }
                  letterX = nextLetterX + letterDef.offsetX * style.bmfontScale;
                  if (letterX + letterDef.w * style.bmfontScale > layout.maxLineWidth && !isUnicodeSpace(character) && layout.maxLineWidth > 0) {
                    return len;
                  }
                  nextLetterX += letterDef.xAdvance * style.bmfontScale + layout.spacingX;
                  if (character === '\n' || isUnicodeSpace(character) || isUnicodeCJK(character)) {
                    break;
                  }
                  len++;
                }
                return len;
              }
              _computeAlignmentOffset(style, layout, outputLayoutData) {
                const {
                  nodeContentSize
                } = outputLayoutData;
                layout.linesOffsetX.length = 0;
                layout.letterOffsetY = 0;
                switch (layout.horizontalAlign) {
                  case HorizontalTextAlignment.LEFT:
                    for (let i = 0; i < layout.numberOfLines; ++i) {
                      layout.linesOffsetX.push(0);
                    }
                    break;
                  case HorizontalTextAlignment.CENTER:
                    for (let i = 0, l = layout.linesWidth.length; i < l; i++) {
                      layout.linesOffsetX.push((nodeContentSize.width - layout.linesWidth[i]) / 2);
                    }
                    break;
                  case HorizontalTextAlignment.RIGHT:
                    for (let i = 0, l = layout.linesWidth.length; i < l; i++) {
                      layout.linesOffsetX.push(nodeContentSize.width - layout.linesWidth[i]);
                    }
                    break;
                }
                layout.letterOffsetY = nodeContentSize.height;
                if (layout.verticalAlign !== VerticalTextAlignment.TOP) {
                  const blank = nodeContentSize.height - layout.textDesiredHeight + layout.lineHeight * this._getFontScale(style, layout) - style.originFontSize * this._fontScale * style.bmfontScale;
                  if (layout.verticalAlign === VerticalTextAlignment.BOTTOM) {
                    layout.letterOffsetY -= blank;
                  } else {
                    layout.letterOffsetY -= blank / 2;
                  }
                }
              }
              _getFontScale(style, layout) {
                return layout.overFlow === Overflow$1.SHRINK ? style.bmfontScale : 1;
              }
              _isVerticalClamp(style, layout, outputLayoutData, inputString, process) {
                if (layout.textDesiredHeight > outputLayoutData.nodeContentSize.height) {
                  return true;
                } else {
                  return false;
                }
              }
              _isHorizontalClamp(style, layout, outputLayoutData, inputString, process) {
                let letterClamp = false;
                const _string = inputString;
                const _length = getSymbolLength(_string);
                for (let ctr = 0, l = _length; ctr < l; ++ctr) {
                  const letterInfo = process._lettersInfo[ctr];
                  if (letterInfo.valid) {
                    const letterDef = shareLabelInfo.fontAtlas.getLetterDefinitionForChar(letterInfo.char, shareLabelInfo);
                    if (!letterDef) {
                      continue;
                    }
                    const px = letterInfo.x + letterDef.w * style.bmfontScale;
                    const lineIndex = letterInfo.line;
                    if (layout.textWidthTemp > 0) {
                      const {
                        nodeContentSize
                      } = outputLayoutData;
                      if (!layout.wrapping) {
                        if (px > nodeContentSize.width) {
                          letterClamp = true;
                          break;
                        }
                      } else {
                        const wordWidth = layout.linesWidth[lineIndex];
                        if (wordWidth > nodeContentSize.width && (px > nodeContentSize.width || px < 0)) {
                          letterClamp = true;
                          break;
                        }
                      }
                    }
                  }
                }
                return letterClamp;
              }
              _isHorizontalNeedShrink(layout, outputLayoutData) {
                let wordWidth = 0;
                for (let ctr = 0, l = layout.linesWidth.length; ctr < l; ++ctr) {
                  wordWidth = layout.linesWidth[ctr];
                  if (wordWidth > outputLayoutData.nodeContentSize.width) return true;
                }
                return false;
              }
              _shrinkLabelToContentSize(style, layout, outputLayoutData, inputString, lambda) {
                const fontSize = style.actualFontSize;
                let left = 0;
                let right = fontSize | 0;
                let mid = 0;
                while (left < right) {
                  mid = left + right + 1 >> 1;
                  const newFontSize = mid;
                  if (newFontSize <= 0) {
                    break;
                  }
                  style.bmfontScale = newFontSize / (style.originFontSize * this._fontScale);
                  this._multilineTextWrap(style, layout, outputLayoutData, inputString, this._getFirstWordLen);
                  this._computeAlignmentOffset(style, layout, outputLayoutData);
                  if (lambda(style, layout, outputLayoutData, inputString, this)) {
                    right = mid - 1;
                  } else {
                    left = mid;
                  }
                }
                if (left >= 0) {
                  this._scaleFontSizeDown(style, layout, outputLayoutData, inputString, left);
                }
              }
              _scaleFontSizeDown(style, layout, outputLayoutData, inputString, fontSize) {
                let shouldUpdateContent = true;
                if (!fontSize) {
                  fontSize = 0.1;
                  shouldUpdateContent = false;
                }
                style.actualFontSize = fontSize;
                if (shouldUpdateContent) {
                  this._updateFontScale(style);
                  this._multilineTextWrap(style, layout, outputLayoutData, inputString, this._getFirstWordLen);
                }
              }
              _updateQuads(style, layout, outputLayoutData, outputRenderData, inputString, callback) {
                const fontAtlas = shareLabelInfo.fontAtlas;
                const texture = style.spriteFrame ? style.spriteFrame.texture : fontAtlas.getTexture();
                const {
                  nodeContentSize
                } = outputLayoutData;
                const appX = outputRenderData.uiTransAnchorX * nodeContentSize.width;
                const appY = outputRenderData.uiTransAnchorY * nodeContentSize.height;
                const ret = true;
                const _length = getSymbolLength(inputString);
                for (let ctr = 0, l = _length; ctr < l; ++ctr) {
                  const letterInfo = this._lettersInfo[ctr];
                  if (!letterInfo.valid) {
                    continue;
                  }
                  const letterDef = fontAtlas.getLetter(letterInfo.hash);
                  if (!letterDef) {
                    warnID(16353);
                    continue;
                  }
                  const tmpRect = this._tmpRect;
                  tmpRect.height = letterDef.h;
                  tmpRect.width = letterDef.w;
                  tmpRect.x = letterDef.u;
                  tmpRect.y = letterDef.v;
                  let py = letterInfo.y + layout.letterOffsetY;
                  if (layout.textHeightTemp > 0) {
                    if (py > layout.tailoredTopY) {
                      const clipTop = py - layout.tailoredTopY;
                      tmpRect.y += clipTop;
                      tmpRect.height -= clipTop;
                      py -= clipTop;
                    }
                    if (py - tmpRect.height * style.bmfontScale < layout.tailoredBottomY && layout.overFlow === Overflow$1.CLAMP) {
                      tmpRect.height = py < layout.tailoredBottomY ? 0 : (py - layout.tailoredBottomY) / style.bmfontScale;
                    }
                  }
                  const lineIndex = letterInfo.line;
                  const px = letterInfo.x + letterDef.w / 2 * style.bmfontScale + layout.linesOffsetX[lineIndex];
                  if (layout.textWidthTemp > 0) {
                    if (this._isHorizontalClamped(layout, outputLayoutData, px, lineIndex)) {
                      if (layout.overFlow === Overflow$1.CLAMP) {
                        tmpRect.width = 0;
                      }
                    }
                  }
                  if (tmpRect.height > 0 && tmpRect.width > 0) {
                    const isRotated = this._determineRect(style);
                    const letterPositionX = letterInfo.x + layout.linesOffsetX[letterInfo.line];
                    const offset = outputRenderData.quadCount;
                    outputRenderData.quadCount += 4;
                    this.updateQuatCount(outputRenderData);
                    callback(style, outputLayoutData, outputRenderData, offset, texture, tmpRect, isRotated, letterPositionX - appX, py - appY);
                  }
                }
                return ret;
              }
              _isHorizontalClamped(layout, outputLayoutData, px, lineIndex) {
                const {
                  nodeContentSize
                } = outputLayoutData;
                const wordWidth = layout.linesWidth[lineIndex];
                const letterOverClamp = px > nodeContentSize.width || px < 0;
                if (!layout.wrapping) {
                  return letterOverClamp;
                } else {
                  return wordWidth > nodeContentSize.width && letterOverClamp;
                }
              }
              _determineRect(style) {
                const _spriteFrame = style.spriteFrame;
                if (!_spriteFrame) return false;
                const isRotated = _spriteFrame.isRotated();
                const originalSize = _spriteFrame.getOriginalSize();
                const rect = _spriteFrame.getRect();
                const offset = _spriteFrame.getOffset();
                const trimmedLeft = offset.x + (originalSize.width - rect.width) / 2;
                const trimmedTop = offset.y - (originalSize.height - rect.height) / 2;
                const tmpRect = this._tmpRect;
                if (!isRotated) {
                  tmpRect.x += rect.x - trimmedLeft;
                  tmpRect.y += rect.y + trimmedTop;
                } else {
                  const originalX = tmpRect.x;
                  tmpRect.x = rect.x + rect.height - tmpRect.y - tmpRect.height - trimmedTop;
                  tmpRect.y = originalX + rect.y - trimmedLeft;
                  if (tmpRect.y < 0) {
                    tmpRect.height += trimmedTop;
                  }
                }
                return isRotated;
              }
            }
            TextProcessing.instance = undefined;
            TextProcessing.instance = new TextProcessing();

            const _defaultLetterAtlas = new LetterAtlas(64, 64);
            const _defaultFontAtlas = new FontAtlas(null);
            let _comp = null;
            let _uiTrans = null;
            let _fntConfig = null;
            let _spriteFrame = null;
            let QUAD_INDICES$5 = null;
            class BmfontUtils {
              updateProcessingData(style, layout, outputLayoutData, outputRenderData, comp, trans) {
                style.fontSize = comp.fontSize;
                style.actualFontSize = comp.fontSize;
                style.originFontSize = _fntConfig ? _fntConfig.fontSize : comp.fontSize;
                layout.horizontalAlign = comp.horizontalAlign;
                layout.verticalAlign = comp.verticalAlign;
                layout.spacingX = comp.spacingX;
                const overflow = comp.overflow;
                layout.overFlow = overflow;
                layout.lineHeight = comp.lineHeight;
                const nodeContentSize = outputLayoutData.nodeContentSize;
                nodeContentSize.width = trans.width;
                nodeContentSize.height = trans.height;
                if (overflow === Overflow$1.NONE) {
                  layout.wrapping = false;
                  nodeContentSize.width += shareLabelInfo.margin * 2;
                  nodeContentSize.height += shareLabelInfo.margin * 2;
                } else if (overflow === Overflow$1.RESIZE_HEIGHT) {
                  layout.wrapping = true;
                  nodeContentSize.height += shareLabelInfo.margin * 2;
                } else {
                  layout.wrapping = comp.enableWrapText;
                }
                outputRenderData.uiTransAnchorX = trans.anchorX;
                outputRenderData.uiTransAnchorY = trans.anchorY;
                shareLabelInfo.lineHeight = comp.lineHeight;
                shareLabelInfo.fontSize = comp.fontSize;
                style.spriteFrame = _spriteFrame;
                style.fntConfig = _fntConfig;
                style.fontFamily = shareLabelInfo.fontFamily;
                style.color.set(comp.color);
              }
              updateRenderData(comp) {
                if (!comp.renderData) {
                  return;
                }
                if (_comp === comp) {
                  return;
                }
                if (comp.renderData.vertDirty) {
                  _comp = comp;
                  _uiTrans = _comp.node._getUITransformComp();
                  const renderData = comp.renderData;
                  const processing = TextProcessing.instance;
                  const style = comp.textStyle;
                  const layout = comp.textLayout;
                  const outputLayoutData = comp.textLayoutData;
                  const outputRenderData = comp.textRenderData;
                  style.fontScale = view.getScaleX();
                  this._updateFontFamily(comp);
                  this.updateProcessingData(style, layout, outputLayoutData, outputRenderData, comp, _uiTrans);
                  this._updateLabelInfo(comp);
                  style.fontDesc = shareLabelInfo.fontDesc;
                  processing.processingString(true, style, layout, outputLayoutData, comp.string);
                  outputRenderData.quadCount = 0;
                  processing.generateRenderInfo(true, style, layout, outputLayoutData, outputRenderData, comp.string, this.generateVertexData);
                  let isResized = false;
                  if (renderData.dataLength !== outputRenderData.quadCount) {
                    this.resetRenderData(comp);
                    renderData.dataLength = outputRenderData.quadCount;
                    renderData.resize(renderData.dataLength, renderData.dataLength / 2 * 3);
                    isResized = true;
                  }
                  const datalist = renderData.data;
                  for (let i = 0, l = outputRenderData.quadCount; i < l; i++) {
                    datalist[i] = outputRenderData.vertexBuffer[i];
                  }
                  const indexCount = renderData.indexCount;
                  this.createQuadIndices(indexCount);
                  renderData.chunk.setIndexBuffer(QUAD_INDICES$5);
                  _comp.actualFontSize = style.actualFontSize;
                  _uiTrans.setContentSize(outputLayoutData.nodeContentSize);
                  this.updateUVs(comp);
                  if ((_comp.renderEntity.colorDirty || isResized)) {
                    this.updateColor(comp);
                    _comp.node._uiProps.colorDirty = false;
                  }
                  renderData.vertDirty = false;
                  _comp = null;
                  this._resetProperties();
                }
                if (comp.spriteFrame) {
                  const renderData = comp.renderData;
                  renderData.updateRenderData(comp, comp.spriteFrame);
                }
              }
              updateUVs(label) {
                const renderData = label.renderData;
                if (!renderData) return;
                const vData = renderData.chunk.vb;
                const vertexCount = renderData.vertexCount;
                const stride = renderData.floatStride;
                const dataList = renderData.data;
                let vertexOffset = 3;
                for (let i = 0; i < vertexCount; i++) {
                  const vert = dataList[i];
                  vData[vertexOffset] = vert.u;
                  vData[vertexOffset + 1] = vert.v;
                  vertexOffset += stride;
                }
              }
              updateColor(label) {
                const renderData = label.renderData;
                if (renderData) {
                  const vertexCount = renderData.vertexCount;
                  if (vertexCount === 0) return;
                  const vData = renderData.chunk.vb;
                  const stride = renderData.floatStride;
                  let colorOffset = 5;
                  const color = label.color;
                  const colorR = color.r / 255;
                  const colorG = color.g / 255;
                  const colorB = color.b / 255;
                  const colorA = color.a / 255;
                  for (let i = 0; i < vertexCount; i++) {
                    vData[colorOffset] = colorR;
                    vData[colorOffset + 1] = colorG;
                    vData[colorOffset + 2] = colorB;
                    vData[colorOffset + 3] = colorA;
                    colorOffset += stride;
                  }
                }
              }
              resetRenderData(comp) {
                const renderData = comp.renderData;
                if (!renderData) return;
                renderData.dataLength = 0;
                renderData.resize(0, 0);
              }
              generateVertexData(style, outputLayoutData, outputRenderData, offset, spriteFrame, rect, rotated, x, y) {
                const dataOffset = offset;
                const scale = style.bmfontScale;
                const dataList = outputRenderData.vertexBuffer;
                const texW = spriteFrame.width;
                const texH = spriteFrame.height;
                const rectWidth = rect.width;
                const rectHeight = rect.height;
                let l = 0;
                let b = 0;
                let t = 0;
                let r = 0;
                if (!rotated) {
                  l = rect.x / texW;
                  r = (rect.x + rectWidth) / texW;
                  b = (rect.y + rectHeight) / texH;
                  t = rect.y / texH;
                  dataList[dataOffset].u = l;
                  dataList[dataOffset].v = b;
                  dataList[dataOffset + 1].u = r;
                  dataList[dataOffset + 1].v = b;
                  dataList[dataOffset + 2].u = l;
                  dataList[dataOffset + 2].v = t;
                  dataList[dataOffset + 3].u = r;
                  dataList[dataOffset + 3].v = t;
                } else {
                  l = rect.x / texW;
                  r = (rect.x + rectHeight) / texW;
                  b = (rect.y + rectWidth) / texH;
                  t = rect.y / texH;
                  dataList[dataOffset].u = l;
                  dataList[dataOffset].v = t;
                  dataList[dataOffset + 1].u = l;
                  dataList[dataOffset + 1].v = b;
                  dataList[dataOffset + 2].u = r;
                  dataList[dataOffset + 2].v = t;
                  dataList[dataOffset + 3].u = r;
                  dataList[dataOffset + 3].v = b;
                }
                dataList[dataOffset].x = x;
                dataList[dataOffset].y = y - rectHeight * scale;
                dataList[dataOffset + 1].x = x + rectWidth * scale;
                dataList[dataOffset + 1].y = y - rectHeight * scale;
                dataList[dataOffset + 2].x = x;
                dataList[dataOffset + 2].y = y;
                dataList[dataOffset + 3].x = x + rectWidth * scale;
                dataList[dataOffset + 3].y = y;
              }
              _updateFontFamily(comp) {
                const fontAsset = comp.font;
                _spriteFrame = fontAsset.spriteFrame;
                _fntConfig = fontAsset.fntConfig;
                shareLabelInfo.fontAtlas = fontAsset.fontDefDictionary;
                if (!shareLabelInfo.fontAtlas) {
                  if (comp.cacheMode === CacheMode.CHAR) {
                    shareLabelInfo.fontAtlas = _defaultLetterAtlas;
                  } else {
                    shareLabelInfo.fontAtlas = _defaultFontAtlas;
                  }
                }
                dynamicAtlasManager.packToDynamicAtlas(comp, _spriteFrame);
              }
              _updateLabelInfo(comp) {
                shareLabelInfo.hash = '';
                shareLabelInfo.margin = 0;
              }
              _resetProperties() {
                _fntConfig = null;
                _spriteFrame = null;
                shareLabelInfo.hash = '';
                shareLabelInfo.margin = 0;
              }
              createQuadIndices(indexCount) {
                if (indexCount % 6 !== 0) {
                  errorID(16308);
                  return;
                }
                const quadCount = indexCount / 6;
                QUAD_INDICES$5 = new Uint16Array(indexCount);
                let offset = 0;
                for (let i = 0; i < quadCount; i++) {
                  QUAD_INDICES$5[offset++] = 0 + i * 4;
                  QUAD_INDICES$5[offset++] = 1 + i * 4;
                  QUAD_INDICES$5[offset++] = 2 + i * 4;
                  QUAD_INDICES$5[offset++] = 1 + i * 4;
                  QUAD_INDICES$5[offset++] = 3 + i * 4;
                  QUAD_INDICES$5[offset++] = 2 + i * 4;
                }
              }
            }

            const tempColor$1 = new Color(255, 255, 255, 255);
            class Bmfont extends BmfontUtils {
              createData(comp) {
                const renderData = comp.requestRenderData();
                renderData.resize(0, 0);
                return renderData;
              }
              fillBuffers(comp, renderer) {
                const node = comp.node;
                tempColor$1.set(comp.color);
                tempColor$1.a = node._uiProps.opacity * 255;
                fillMeshVertices3D(node, renderer, comp.renderData, tempColor$1);
              }
            }
            const bmfont = new Bmfont();

            const _atlasWidth = 1024;
            const _atlasHeight = 1024;
            let _shareAtlas = null;
            class LetterFont extends BmfontUtils {
              getAssemblerData() {
                if (!_shareAtlas) {
                  _shareAtlas = new LetterAtlas(_atlasWidth, _atlasHeight);
                }
                return _shareAtlas.getTexture();
              }
              _updateFontFamily(comp) {
                shareLabelInfo.fontAtlas = _shareAtlas;
                shareLabelInfo.fontFamily = this._getFontFamily(comp);
                const isOutlined = comp.enableOutline && comp.outlineWidth > 0;
                if (isOutlined) {
                  shareLabelInfo.isOutlined = true;
                  shareLabelInfo.margin = comp.outlineWidth;
                  shareLabelInfo.out = comp.outlineColor.clone();
                  shareLabelInfo.out.a = comp.outlineColor.a * comp.color.a / 255.0;
                } else {
                  shareLabelInfo.isOutlined = false;
                  shareLabelInfo.margin = 0;
                }
              }
              _getFontFamily(comp) {
                let fontFamily = 'Arial';
                if (!comp.useSystemFont) {
                  if (comp.font) {
                    fontFamily = comp.font._nativeAsset || 'Arial';
                  }
                } else {
                  fontFamily = comp.fontFamily || 'Arial';
                }
                return fontFamily;
              }
              _updateLabelInfo(comp) {
                shareLabelInfo.fontDesc = this._getFontDesc();
                shareLabelInfo.color.set(comp.color);
                shareLabelInfo.hash = computeHash(shareLabelInfo);
              }
              _getFontDesc() {
                let fontDesc = `${shareLabelInfo.fontSize.toString()}px `;
                fontDesc += shareLabelInfo.fontFamily;
                return fontDesc;
              }
            }

            const tempColor = new Color(255, 255, 255, 255);
            class Letter extends LetterFont {
              createData(comp) {
                const renderData = comp.requestRenderData();
                renderData.resize(0, 0);
                return renderData;
              }
              fillBuffers(comp, renderer) {
                if (!comp.renderData) {
                  return;
                }
                const node = comp.node;
                tempColor.a = node._uiProps.opacity * 255;
                fillMeshVertices3D(node, renderer, comp.renderData, tempColor);
              }
              updateColor(label) {
                const renderData = label.renderData;
                if (renderData) {
                  const vertexCount = renderData.vertexCount;
                  if (vertexCount === 0) return;
                  const vData = renderData.chunk.vb;
                  const stride = renderData.floatStride;
                  let colorOffset = 5;
                  for (let i = 0; i < vertexCount; i++) {
                    vData[colorOffset] = 1;
                    vData[colorOffset + 1] = 1;
                    vData[colorOffset + 2] = 1;
                    vData[colorOffset + 3] = 1;
                    colorOffset += stride;
                  }
                }
              }
            }
            const letter = new Letter();

            const Overflow = Label.Overflow;
            class TTFUtils {
              updateProcessingData(style, layout, outputLayoutData, outputRenderData, comp, trans) {
                style.isSystemFontUsed = comp.useSystemFont;
                style.fontSize = comp.fontSize;
                outputLayoutData.nodeContentSize.width = outputLayoutData.canvasSize.width = trans.width;
                outputLayoutData.nodeContentSize.height = outputLayoutData.canvasSize.height = trans.height;
                layout.lineHeight = comp.lineHeight;
                layout.overFlow = comp.overflow;
                if (comp.overflow === Overflow.NONE) {
                  layout.wrapping = false;
                } else if (comp.overflow === Overflow.RESIZE_HEIGHT) {
                  layout.wrapping = true;
                } else {
                  layout.wrapping = comp.enableWrapText;
                }
                style.isBold = comp.isBold;
                style.isItalic = comp.isItalic;
                style.isUnderline = comp.isUnderline;
                style.underlineHeight = comp.underlineHeight;
                const isOutlined = comp.enableOutline && comp.outlineWidth > 0;
                if (isOutlined) {
                  style.isOutlined = true;
                  style.outlineColor.set(comp.outlineColor);
                  style.outlineWidth = comp.outlineWidth;
                } else {
                  style.isOutlined = false;
                }
                const isShadow = comp.enableShadow && (comp.shadowBlur > 0 || !approx(comp.shadowOffset.x, 0) || !approx(comp.shadowOffset.y, 0));
                if (isShadow) {
                  style.hasShadow = true;
                  style.shadowColor.set(comp.shadowColor);
                  style.shadowBlur = comp.shadowBlur;
                  style.shadowOffsetX = comp.shadowOffset.x;
                  style.shadowOffsetY = comp.shadowOffset.y;
                } else {
                  style.hasShadow = false;
                }
                style.color.set(comp.color);
                outputRenderData.texture = comp.spriteFrame;
                outputRenderData.uiTransAnchorX = trans.anchorX;
                outputRenderData.uiTransAnchorY = trans.anchorY;
                layout.horizontalAlign = comp.horizontalAlign;
                layout.verticalAlign = comp.verticalAlign;
              }
              getAssemblerData() {
                const sharedLabelData = Label._canvasPool.get();
                sharedLabelData.canvas.width = sharedLabelData.canvas.height = 1;
                return sharedLabelData;
              }
              resetAssemblerData(assemblerData) {
                if (assemblerData) {
                  Label._canvasPool.put(assemblerData);
                }
              }
              updateRenderData(comp) {
                const renderData = comp.renderData;
                if (!renderData) {
                  return;
                }
                if (renderData.vertDirty) {
                  const trans = comp.node._getUITransformComp();
                  const processing = TextProcessing.instance;
                  const style = comp.textStyle;
                  const layout = comp.textLayout;
                  const outputLayoutData = comp.textLayoutData;
                  const outputRenderData = comp.textRenderData;
                  style.fontScale = view.getScaleX();
                  this.updateProcessingData(style, layout, outputLayoutData, outputRenderData, comp, trans);
                  processing.setCanvasUsed(comp.assemblerData.canvas, comp.assemblerData.context);
                  style.fontFamily = this._updateFontFamily(comp);
                  this._resetDynamicAtlas(comp);
                  processing.processingString(false, style, layout, outputLayoutData, comp.string);
                  processing.generateRenderInfo(false, style, layout, outputLayoutData, outputRenderData, comp.string, this.generateVertexData);
                  renderData.textureDirty = true;
                  this._calDynamicAtlas(comp, outputLayoutData);
                  comp.actualFontSize = style.actualFontSize;
                  trans.setContentSize(outputLayoutData.nodeContentSize);
                  const datalist = renderData.data;
                  const vertexBuffer = outputRenderData.vertexBuffer;
                  datalist[0] = vertexBuffer[0];
                  datalist[1] = vertexBuffer[1];
                  datalist[2] = vertexBuffer[2];
                  datalist[3] = vertexBuffer[3];
                  this.updateUVs(comp);
                  renderData.vertDirty = false;
                  comp.contentWidth = outputLayoutData.nodeContentSize.width;
                }
                if (comp.spriteFrame) {
                  const renderData = comp.renderData;
                  renderData.updateRenderData(comp, comp.spriteFrame);
                }
              }
              generateVertexData(style, outputLayoutData, outputRenderData) {
                const data = outputRenderData.vertexBuffer;
                const nodeContentSize = outputLayoutData.nodeContentSize;
                const width = nodeContentSize.width;
                const height = nodeContentSize.height;
                const appX = outputRenderData.uiTransAnchorX * width;
                const appY = outputRenderData.uiTransAnchorY * height;
                data[0].x = -appX;
                data[0].y = -appY;
                data[1].x = width - appX;
                data[1].y = -appY;
                data[2].x = -appX;
                data[2].y = height - appY;
                data[3].x = width - appX;
                data[3].y = height - appY;
              }
              updateVertexData(comp) {}
              updateUVs(comp) {}
              _updateFontFamily(comp) {
                let _fontFamily = '';
                if (!comp.useSystemFont) {
                  if (comp.font) {
                    _fontFamily = comp.font._nativeAsset || 'Arial';
                  } else {
                    _fontFamily = 'Arial';
                  }
                } else {
                  _fontFamily = comp.fontFamily || 'Arial';
                }
                return _fontFamily;
              }
              _calDynamicAtlas(comp, outputLayoutData) {
                if (comp.cacheMode !== CacheMode.BITMAP || outputLayoutData.canvasSize.width <= 0 || outputLayoutData.canvasSize.height <= 0) return;
                const frame = comp.ttfSpriteFrame;
                dynamicAtlasManager.packToDynamicAtlas(comp, frame);
              }
              _resetDynamicAtlas(comp) {
                if (comp.cacheMode !== CacheMode.BITMAP) return;
                const frame = comp.ttfSpriteFrame;
                dynamicAtlasManager.deleteAtlasSpriteFrame(frame);
                frame._resetDynamicAtlasFrame();
              }
            }

            const WHITE = Color.WHITE.clone();
            const QUAD_INDICES$4 = Uint16Array.from([0, 1, 2, 1, 3, 2]);
            class TTF extends TTFUtils {
              createData(comp) {
                const renderData = comp.requestRenderData();
                renderData.dataLength = 4;
                renderData.resize(4, 6);
                comp.textRenderData.quadCount = 4;
                const vData = renderData.chunk.vb;
                const stride = renderData.floatStride;
                const uvs = [{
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
                let uvOffset = 3;
                for (let i = 0, len = renderData.dataLength; i < len; ++i) {
                  vData[uvOffset] = uvs[i].u;
                  vData[uvOffset + 1] = uvs[i].v;
                  uvOffset += stride;
                }
                let offset = 5;
                for (let i = 0; i < renderData.dataLength; i++) {
                  Color.toArray(vData, WHITE, offset);
                  offset += stride;
                }
                renderData.chunk.setIndexBuffer(QUAD_INDICES$4);
                return renderData;
              }
              fillBuffers(comp, renderer) {
                const renderData = comp.renderData;
                if (!renderData) return;
                const chunk = renderData.chunk;
                const dataList = renderData.data;
                const node = comp.node;
                const vData = chunk.vb;
                const m = node.worldMatrix;
                const stride = renderData.floatStride;
                let offset = 0;
                const length = dataList.length;
                for (let i = 0; i < length; i++) {
                  const curData = dataList[i];
                  const x = curData.x;
                  const y = curData.y;
                  let rhw = m.m03 * x + m.m07 * y + m.m15;
                  rhw = rhw ? 1 / rhw : 1;
                  offset = i * stride;
                  vData[offset + 0] = (m.m00 * x + m.m04 * y + m.m12) * rhw;
                  vData[offset + 1] = (m.m01 * x + m.m05 * y + m.m13) * rhw;
                  vData[offset + 2] = (m.m02 * x + m.m06 * y + m.m14) * rhw;
                }
                const vid = chunk.vertexOffset;
                const meshBuffer = chunk.meshBuffer;
                const ib = chunk.meshBuffer.iData;
                let indexOffset = meshBuffer.indexOffset;
                ib[indexOffset++] = vid;
                ib[indexOffset++] = vid + 1;
                ib[indexOffset++] = vid + 2;
                ib[indexOffset++] = vid + 2;
                ib[indexOffset++] = vid + 1;
                ib[indexOffset++] = vid + 3;
                meshBuffer.indexOffset += 6;
              }
              updateVertexData(comp) {
                const renderData = comp.renderData;
                if (!renderData) {
                  return;
                }
                const uiTrans = comp.node._getUITransformComp();
                const width = uiTrans.width;
                const height = uiTrans.height;
                const appX = uiTrans.anchorX * width;
                const appY = uiTrans.anchorY * height;
                const data = renderData.data;
                data[0].x = -appX;
                data[0].y = -appY;
                data[1].x = width - appX;
                data[1].y = -appY;
                data[2].x = -appX;
                data[2].y = height - appY;
                data[3].x = width - appX;
                data[3].y = height - appY;
              }
              updateUVs(comp) {
                const renderData = comp.renderData;
                if (!renderData || !comp.ttfSpriteFrame) {
                  return;
                }
                const vData = renderData.chunk.vb;
                const uv = comp.ttfSpriteFrame.uv;
                const stride = renderData.floatStride;
                let uvOffset = 3;
                for (let i = 0; i < renderData.dataLength; ++i) {
                  const index = i * 2;
                  vData[uvOffset] = uv[index];
                  vData[uvOffset + 1] = uv[index + 1];
                  uvOffset += stride;
                }
              }
              updateColor(comp) {}
            }
            const ttf = new TTF();

            const labelAssembler = exports("labelAssembler", {
              getAssembler(comp) {
                let assembler = ttf;
                if (comp.font instanceof BitmapFont) {
                  assembler = bmfont;
                } else if (comp.cacheMode === CacheMode.CHAR) {
                  assembler = letter;
                }
                return assembler;
              }
            });
            Label.Assembler = labelAssembler;

            const FillType$1 = Sprite.FillType;
            const m$2 = new Mat4();
            const QUAD_INDICES$3 = Uint16Array.from([0, 1, 2, 1, 3, 2]);
            class BarFilled {
              updateRenderData(sprite) {
                const frame = sprite.spriteFrame;
                dynamicAtlasManager.packToDynamicAtlas(sprite, frame);
                const renderData = sprite.renderData;
                if (renderData && frame) {
                  const vertDirty = renderData.vertDirty;
                  if (!vertDirty) {
                    return;
                  }
                  let fillStart = sprite.fillStart;
                  let fillRange = sprite.fillRange;
                  if (fillRange < 0) {
                    fillStart += fillRange;
                    fillRange = -fillRange;
                  }
                  fillRange = fillStart + fillRange;
                  fillStart = fillStart > 1.0 ? 1.0 : fillStart;
                  fillStart = fillStart < 0.0 ? 0.0 : fillStart;
                  fillRange = fillRange > 1.0 ? 1.0 : fillRange;
                  fillRange = fillRange < 0.0 ? 0.0 : fillRange;
                  fillRange -= fillStart;
                  fillRange = fillRange < 0 ? 0 : fillRange;
                  let fillEnd = fillStart + fillRange;
                  fillEnd = fillEnd > 1 ? 1 : fillEnd;
                  this.updateUVs(sprite, fillStart, fillEnd);
                  this.updateVertexData(sprite, fillStart, fillEnd);
                  renderData.updateRenderData(sprite, frame);
                }
              }
              updateUVs(sprite, fillStart, fillEnd) {
                const spriteFrame = sprite.spriteFrame;
                const renderData = sprite.renderData;
                if (!renderData) return;
                const vData = renderData.chunk.vb;
                const atlasWidth = spriteFrame.width;
                const atlasHeight = spriteFrame.height;
                const textureRect = spriteFrame.rect;
                let ul = 0;
                let vb = 0;
                let ur = 0;
                let vt = 0;
                let quadUV0 = 0;
                let quadUV1 = 0;
                let quadUV2 = 0;
                let quadUV3 = 0;
                let quadUV4 = 0;
                let quadUV5 = 0;
                let quadUV6 = 0;
                let quadUV7 = 0;
                if (spriteFrame.isRotated()) {
                  ul = textureRect.x / atlasWidth;
                  vb = (textureRect.y + textureRect.width) / atlasHeight;
                  ur = (textureRect.x + textureRect.height) / atlasWidth;
                  vt = textureRect.y / atlasHeight;
                  quadUV0 = quadUV2 = ul;
                  quadUV4 = quadUV6 = ur;
                  quadUV3 = quadUV7 = vb;
                  quadUV1 = quadUV5 = vt;
                } else {
                  ul = textureRect.x / atlasWidth;
                  vb = (textureRect.y + textureRect.height) / atlasHeight;
                  ur = (textureRect.x + textureRect.width) / atlasWidth;
                  vt = textureRect.y / atlasHeight;
                  quadUV0 = quadUV4 = ul;
                  quadUV2 = quadUV6 = ur;
                  quadUV1 = quadUV3 = vb;
                  quadUV5 = quadUV7 = vt;
                }
                const stride = renderData.floatStride;
                let uvOffset = 3;
                switch (sprite.fillType) {
                  case FillType$1.HORIZONTAL:
                    vData[uvOffset] = quadUV0 + (quadUV2 - quadUV0) * fillStart;
                    vData[uvOffset + 1] = quadUV1 + (quadUV3 - quadUV1) * fillStart;
                    uvOffset += stride;
                    vData[uvOffset] = quadUV0 + (quadUV2 - quadUV0) * fillEnd;
                    vData[uvOffset + 1] = quadUV1 + (quadUV3 - quadUV1) * fillEnd;
                    uvOffset += stride;
                    vData[uvOffset] = quadUV4 + (quadUV6 - quadUV4) * fillStart;
                    vData[uvOffset + 1] = quadUV5 + (quadUV7 - quadUV5) * fillStart;
                    uvOffset += stride;
                    vData[uvOffset] = quadUV4 + (quadUV6 - quadUV4) * fillEnd;
                    vData[uvOffset + 1] = quadUV5 + (quadUV7 - quadUV5) * fillEnd;
                    break;
                  case FillType$1.VERTICAL:
                    vData[uvOffset] = quadUV0 + (quadUV4 - quadUV0) * fillStart;
                    vData[uvOffset + 1] = quadUV1 + (quadUV5 - quadUV1) * fillStart;
                    uvOffset += stride;
                    vData[uvOffset] = quadUV2 + (quadUV6 - quadUV2) * fillStart;
                    vData[uvOffset + 1] = quadUV3 + (quadUV7 - quadUV3) * fillStart;
                    uvOffset += stride;
                    vData[uvOffset] = quadUV0 + (quadUV4 - quadUV0) * fillEnd;
                    vData[uvOffset + 1] = quadUV1 + (quadUV5 - quadUV1) * fillEnd;
                    uvOffset += stride;
                    vData[uvOffset] = quadUV2 + (quadUV6 - quadUV2) * fillEnd;
                    vData[uvOffset + 1] = quadUV3 + (quadUV7 - quadUV3) * fillEnd;
                    break;
                  default:
                    errorID(2626);
                    break;
                }
              }
              updateVertexData(sprite, fillStart, fillEnd) {
                const renderData = sprite.renderData;
                if (!renderData) return;
                const dataList = renderData.data;
                const uiTrans = sprite.node._getUITransformComp();
                const width = uiTrans.width;
                const height = uiTrans.height;
                const appX = uiTrans.anchorX * width;
                const appY = uiTrans.anchorY * height;
                let l = -appX;
                let b = -appY;
                let r = width - appX;
                let t = height - appY;
                let progressStart = 0;
                let progressEnd = 0;
                switch (sprite.fillType) {
                  case FillType$1.HORIZONTAL:
                    progressStart = l + (r - l) * fillStart;
                    progressEnd = l + (r - l) * fillEnd;
                    l = progressStart;
                    r = progressEnd;
                    break;
                  case FillType$1.VERTICAL:
                    progressStart = b + (t - b) * fillStart;
                    progressEnd = b + (t - b) * fillEnd;
                    b = progressStart;
                    t = progressEnd;
                    break;
                  default:
                    errorID(2626);
                    break;
                }
                dataList[0].x = l;
                dataList[0].y = b;
                dataList[1].x = r;
                dataList[1].y = b;
                dataList[2].x = l;
                dataList[2].y = t;
                dataList[3].x = r;
                dataList[3].y = t;
              }
              createData(sprite) {
                const renderData = sprite.requestRenderData();
                renderData.dataLength = 4;
                renderData.resize(4, 6);
                renderData.chunk.setIndexBuffer(QUAD_INDICES$3);
                renderData.data.forEach(data => {
                  data.z = 0;
                });
                return renderData;
              }
              updateWorldVertexData(sprite, chunk) {
                const node = sprite.node;
                node.getWorldMatrix(m$2);
                const renderData = sprite.renderData;
                if (!renderData) return;
                const stride = renderData.floatStride;
                const dataList = sprite.renderData.data;
                const vData = chunk.vb;
                let offset = 0;
                for (let i = 0; i < 4; i++) {
                  const local = dataList[i];
                  const x = local.x;
                  const y = local.y;
                  let rhw = m$2.m03 * x + m$2.m07 * y + m$2.m15;
                  rhw = rhw ? 1 / rhw : 1;
                  offset = i * stride;
                  vData[offset] = (m$2.m00 * x + m$2.m04 * y + m$2.m12) * rhw;
                  vData[offset + 1] = (m$2.m01 * x + m$2.m05 * y + m$2.m13) * rhw;
                  vData[offset + 2] = (m$2.m02 * x + m$2.m06 * y + m$2.m14) * rhw;
                }
              }
              fillBuffers(sprite, renderer) {
                const renderData = sprite.renderData;
                if (!renderData) return;
                const chunk = renderData.chunk;
                if (sprite._flagChangedVersion !== sprite.node.flagChangedVersion || renderData.vertDirty) {
                  this.updateWorldVertexData(sprite, chunk);
                  renderData.vertDirty = false;
                  sprite._flagChangedVersion = sprite.node.flagChangedVersion;
                }
                chunk.bufferId;
                const vid = chunk.vertexOffset;
                const meshBuffer = chunk.meshBuffer;
                const ib = chunk.meshBuffer.iData;
                let indexOffset = meshBuffer.indexOffset;
                ib[indexOffset++] = vid;
                ib[indexOffset++] = vid + 1;
                ib[indexOffset++] = vid + 2;
                ib[indexOffset++] = vid + 2;
                ib[indexOffset++] = vid + 1;
                ib[indexOffset++] = vid + 3;
                meshBuffer.indexOffset += 6;
              }
              updateColor(sprite) {
                const renderData = sprite.renderData;
                if (!renderData) return;
                const vData = renderData.chunk.vb;
                const stride = renderData.floatStride;
                let colorOffset = 5;
                const color = sprite.color;
                const colorR = color.r / 255;
                const colorG = color.g / 255;
                const colorB = color.b / 255;
                const colorA = sprite.node._uiProps.opacity;
                for (let i = 0; i < 4; i++) {
                  vData[colorOffset] = colorR;
                  vData[colorOffset + 1] = colorG;
                  vData[colorOffset + 2] = colorB;
                  vData[colorOffset + 3] = colorA;
                  colorOffset += stride;
                }
              }
            }
            const barFilled = new BarFilled();

            const PI_2 = Math.PI * 2;
            const EPSILON = 1e-6;
            const m$1 = new Mat4();
            const _vertPos = [new Vec2(), new Vec2(), new Vec2(), new Vec2()];
            const _vertices = new Array(4);
            const _uvs = new Array(8);
            const _intersectPoint_1 = [new Vec2(), new Vec2(), new Vec2(), new Vec2()];
            const _intersectPoint_2 = [new Vec2(), new Vec2(), new Vec2(), new Vec2()];
            const _center = new Vec2();
            const _triangles = [new Vec2(), new Vec2(), new Vec2(), new Vec2()];
            let QUAD_INDICES$2 = null;
            function _calcIntersectedPoints(left, right, bottom, top, center, angle, intersectPoints) {
              let sinAngle = Math.sin(angle);
              sinAngle = Math.abs(sinAngle) > EPSILON ? sinAngle : 0;
              let cosAngle = Math.cos(angle);
              cosAngle = Math.abs(cosAngle) > EPSILON ? cosAngle : 0;
              let tanAngle = 0;
              let cotAngle = 0;
              if (cosAngle !== 0) {
                tanAngle = sinAngle / cosAngle;
                if ((left - center.x) * cosAngle > 0) {
                  const yLeft = center.y + tanAngle * (left - center.x);
                  intersectPoints[0].x = left;
                  intersectPoints[0].y = yLeft;
                }
                if ((right - center.x) * cosAngle > 0) {
                  const yRight = center.y + tanAngle * (right - center.x);
                  intersectPoints[2].x = right;
                  intersectPoints[2].y = yRight;
                }
              }
              if (sinAngle !== 0) {
                cotAngle = cosAngle / sinAngle;
                if ((top - center.y) * sinAngle > 0) {
                  const xTop = center.x + cotAngle * (top - center.y);
                  intersectPoints[3].x = xTop;
                  intersectPoints[3].y = top;
                }
                if ((bottom - center.y) * sinAngle > 0) {
                  const xBottom = center.x + cotAngle * (bottom - center.y);
                  intersectPoints[1].x = xBottom;
                  intersectPoints[1].y = bottom;
                }
              }
            }
            function _calculateVertices(sprite) {
              const uiTrans = sprite.node._getUITransformComp();
              const width = uiTrans.width;
              const height = uiTrans.height;
              const appX = uiTrans.anchorX * width;
              const appY = uiTrans.anchorY * height;
              const l = -appX;
              const b = -appY;
              const r = width - appX;
              const t = height - appY;
              const vertices = _vertices;
              vertices[0] = l;
              vertices[1] = b;
              vertices[2] = r;
              vertices[3] = t;
              const fillCenter = sprite.fillCenter;
              const cx = _center.x = Math.min(Math.max(0, fillCenter.x), 1) * (r - l) + l;
              const cy = _center.y = Math.min(Math.max(0, fillCenter.y), 1) * (t - b) + b;
              _vertPos[0].x = _vertPos[3].x = l;
              _vertPos[1].x = _vertPos[2].x = r;
              _vertPos[0].y = _vertPos[1].y = b;
              _vertPos[2].y = _vertPos[3].y = t;
              _triangles.forEach(num => {
                Vec2.set(num, 0, 0);
              });
              if (cx !== vertices[0]) {
                Vec2.set(_triangles[0], 3, 0);
              }
              if (cx !== vertices[2]) {
                Vec2.set(_triangles[2], 1, 2);
              }
              if (cy !== vertices[1]) {
                Vec2.set(_triangles[1], 0, 1);
              }
              if (cy !== vertices[3]) {
                Vec2.set(_triangles[3], 2, 3);
              }
            }
            function _calculateUVs(spriteFrame) {
              const atlasWidth = spriteFrame.width;
              const atlasHeight = spriteFrame.height;
              const textureRect = spriteFrame.getRect();
              let u0 = 0;
              let u1 = 0;
              let v0 = 0;
              let v1 = 0;
              const uvs = _uvs;
              if (spriteFrame.isRotated()) {
                u0 = textureRect.x / atlasWidth;
                u1 = (textureRect.x + textureRect.height) / atlasWidth;
                v0 = textureRect.y / atlasHeight;
                v1 = (textureRect.y + textureRect.width) / atlasHeight;
                uvs[0] = uvs[2] = u0;
                uvs[4] = uvs[6] = u1;
                uvs[3] = uvs[7] = v1;
                uvs[1] = uvs[5] = v0;
              } else {
                u0 = textureRect.x / atlasWidth;
                u1 = (textureRect.x + textureRect.width) / atlasWidth;
                v0 = textureRect.y / atlasHeight;
                v1 = (textureRect.y + textureRect.height) / atlasHeight;
                uvs[0] = uvs[4] = u0;
                uvs[2] = uvs[6] = u1;
                uvs[1] = uvs[3] = v1;
                uvs[5] = uvs[7] = v0;
              }
            }
            function _getVertAngle(start, end) {
              const placementX = end.x - start.x;
              const placementY = end.y - start.y;
              if (placementX === 0 && placementY === 0) {
                return 0;
              } else if (placementX === 0) {
                if (placementY > 0) {
                  return Math.PI * 0.5;
                } else {
                  return Math.PI * 1.5;
                }
              } else {
                let angle = Math.atan(placementY / placementX);
                if (placementX < 0) {
                  angle += Math.PI;
                }
                return angle;
              }
            }
            function _generateTriangle(dataList, offset, vert0, vert1, vert2) {
              const vertices = _vertices;
              const v0x = vertices[0];
              const v0y = vertices[1];
              const v1x = vertices[2];
              const v1y = vertices[3];
              dataList[offset].x = vert0.x;
              dataList[offset].y = vert0.y;
              dataList[offset + 1].x = vert1.x;
              dataList[offset + 1].y = vert1.y;
              dataList[offset + 2].x = vert2.x;
              dataList[offset + 2].y = vert2.y;
              let progressX = 0;
              let progressY = 0;
              progressX = (vert0.x - v0x) / (v1x - v0x);
              progressY = (vert0.y - v0y) / (v1y - v0y);
              _generateUV(progressX, progressY, dataList, offset);
              progressX = (vert1.x - v0x) / (v1x - v0x);
              progressY = (vert1.y - v0y) / (v1y - v0y);
              _generateUV(progressX, progressY, dataList, offset + 1);
              progressX = (vert2.x - v0x) / (v1x - v0x);
              progressY = (vert2.y - v0y) / (v1y - v0y);
              _generateUV(progressX, progressY, dataList, offset + 2);
            }
            function _generateUV(progressX, progressY, data, offset) {
              const uvs = _uvs;
              const px1 = uvs[0] + (uvs[2] - uvs[0]) * progressX;
              const px2 = uvs[4] + (uvs[6] - uvs[4]) * progressX;
              const py1 = uvs[1] + (uvs[3] - uvs[1]) * progressX;
              const py2 = uvs[5] + (uvs[7] - uvs[5]) * progressX;
              const uv = data[offset];
              uv.u = px1 + (px2 - px1) * progressY;
              uv.v = py1 + (py2 - py1) * progressY;
            }
            class RadialFilled {
              createData(sprite) {
                return sprite.requestRenderData();
              }
              updateRenderData(sprite) {
                const frame = sprite.spriteFrame;
                dynamicAtlasManager.packToDynamicAtlas(sprite, frame);
                this.updateUVs(sprite);
                const renderData = sprite.renderData;
                if (renderData && frame) {
                  if (!renderData.vertDirty) {
                    return;
                  }
                  const dataList = renderData.data;
                  let fillStart = sprite.fillStart;
                  let fillRange = sprite.fillRange;
                  if (fillRange < 0) {
                    fillStart += fillRange;
                    fillRange = -fillRange;
                  }
                  while (fillStart >= 1.0) {
                    fillStart -= 1.0;
                  }
                  while (fillStart < 0.0) {
                    fillStart += 1.0;
                  }
                  fillStart *= PI_2;
                  fillRange *= PI_2;
                  const fillEnd = fillStart + fillRange;
                  _calculateVertices(sprite);
                  _calculateUVs(frame);
                  _calcIntersectedPoints(_vertices[0], _vertices[2], _vertices[1], _vertices[3], _center, fillStart, _intersectPoint_1);
                  _calcIntersectedPoints(_vertices[0], _vertices[2], _vertices[1], _vertices[3], _center, fillStart + fillRange, _intersectPoint_2);
                  let offset = 0;
                  for (let triangleIndex = 0; triangleIndex < 4; ++triangleIndex) {
                    const triangle = _triangles[triangleIndex];
                    if (!triangle) {
                      continue;
                    }
                    if (fillRange >= PI_2) {
                      renderData.dataLength = offset + 3;
                      _generateTriangle(dataList, offset, _center, _vertPos[triangle.x], _vertPos[triangle.y]);
                      offset += 3;
                      continue;
                    }
                    let startAngle = _getVertAngle(_center, _vertPos[triangle.x]);
                    let endAngle = _getVertAngle(_center, _vertPos[triangle.y]);
                    if (endAngle < startAngle) {
                      endAngle += PI_2;
                    }
                    startAngle -= PI_2;
                    endAngle -= PI_2;
                    for (let testIndex = 0; testIndex < 3; ++testIndex) {
                      if (startAngle >= fillEnd) ; else if (startAngle >= fillStart) {
                        renderData.dataLength = offset + 3;
                        if (endAngle >= fillEnd) {
                          _generateTriangle(dataList, offset, _center, _vertPos[triangle.x], _intersectPoint_2[triangleIndex]);
                        } else {
                          _generateTriangle(dataList, offset, _center, _vertPos[triangle.x], _vertPos[triangle.y]);
                        }
                        offset += 3;
                      } else if (endAngle > fillStart) {
                        if (endAngle <= fillEnd) {
                          renderData.dataLength = offset + 3;
                          _generateTriangle(dataList, offset, _center, _intersectPoint_1[triangleIndex], _vertPos[triangle.y]);
                          offset += 3;
                        } else {
                          renderData.dataLength = offset + 3;
                          _generateTriangle(dataList, offset, _center, _intersectPoint_1[triangleIndex], _intersectPoint_2[triangleIndex]);
                          offset += 3;
                        }
                      }
                      startAngle += PI_2;
                      endAngle += PI_2;
                    }
                  }
                  if (offset === 0) {
                    renderData.dataLength = 0;
                  }
                  renderData.resize(offset, offset);
                  {
                    const indexCount = renderData.indexCount;
                    this.createQuadIndices(indexCount);
                    renderData.chunk.setIndexBuffer(QUAD_INDICES$2);
                    this.updateWorldUVData(sprite);
                    sprite.renderEntity.colorDirty = true;
                  }
                  renderData.updateRenderData(sprite, frame);
                }
              }
              createQuadIndices(indexCount) {
                QUAD_INDICES$2 = null;
                QUAD_INDICES$2 = new Uint16Array(indexCount);
                let offset = 0;
                for (let i = 0; i < indexCount; i++) {
                  QUAD_INDICES$2[offset++] = i;
                }
              }
              fillBuffers(comp, renderer) {
                const node = comp.node;
                const renderData = comp.renderData;
                if (!renderData) return;
                const chunk = renderData.chunk;
                if (comp._flagChangedVersion !== node.flagChangedVersion || renderData.vertDirty) {
                  this.updateWorldVertexAndUVData(comp, chunk);
                  renderData.vertDirty = false;
                  comp._flagChangedVersion = node.flagChangedVersion;
                }
                this.updateColorLate(comp);
                chunk.bufferId;
                const vid = chunk.vertexOffset;
                const meshBuffer = chunk.meshBuffer;
                const ib = chunk.meshBuffer.iData;
                const indexOffset = meshBuffer.indexOffset;
                for (let i = 0; i < renderData.indexCount; i++) {
                  ib[indexOffset + i] = vid + i;
                }
                meshBuffer.indexOffset += renderData.indexCount;
                meshBuffer.setDirty();
              }
              updateWorldUVData(sprite) {
                const renderData = sprite.renderData;
                if (!renderData) return;
                const stride = renderData.floatStride;
                const dataList = renderData.data;
                const vData = renderData.chunk.vb;
                for (let i = 0; i < dataList.length; i++) {
                  const offset = i * stride;
                  vData[offset + 3] = dataList[i].u;
                  vData[offset + 4] = dataList[i].v;
                }
              }
              updateWorldVertexAndUVData(sprite, chunk) {
                const node = sprite.node;
                node.getWorldMatrix(m$1);
                const renderData = sprite.renderData;
                if (!renderData) return;
                const stride = renderData.floatStride;
                const dataList = sprite.renderData.data;
                const vData = chunk.vb;
                const vertexCount = renderData.vertexCount;
                let vertexOffset = 0;
                for (let i = 0; i < vertexCount; i++) {
                  const vert = dataList[i];
                  const x = vert.x;
                  const y = vert.y;
                  let rhw = m$1.m03 * x + m$1.m07 * y + m$1.m15;
                  rhw = rhw ? 1 / rhw : 1;
                  vData[vertexOffset + 0] = (m$1.m00 * x + m$1.m04 * y + m$1.m12) * rhw;
                  vData[vertexOffset + 1] = (m$1.m01 * x + m$1.m05 * y + m$1.m13) * rhw;
                  vData[vertexOffset + 2] = (m$1.m02 * x + m$1.m06 * y + m$1.m14) * rhw;
                  vData[vertexOffset + 3] = vert.u;
                  vData[vertexOffset + 4] = vert.v;
                  vertexOffset += stride;
                }
              }
              updateUVs(sprite) {
                const renderData = sprite.renderData;
                if (!renderData) return;
                renderData.vertDirty = true;
                sprite._markForUpdateRenderData();
              }
              updateColorLate(sprite) {
                const renderData = sprite.renderData;
                if (!renderData) return;
                const vData = renderData.chunk.vb;
                const stride = renderData.floatStride;
                const vertexCount = renderData.vertexCount;
                let colorOffset = 5;
                const color = sprite.color;
                const colorR = color.r / 255;
                const colorG = color.g / 255;
                const colorB = color.b / 255;
                const colorA = sprite.node._uiProps.opacity;
                for (let i = 0; i < vertexCount; i++) {
                  vData[colorOffset] = colorR;
                  vData[colorOffset + 1] = colorG;
                  vData[colorOffset + 2] = colorB;
                  vData[colorOffset + 3] = colorA;
                  colorOffset += stride;
                }
              }
              updateColor(sprite) {}
            }
            const radialFilled = new RadialFilled();

            const QUAD_INDICES$1 = Uint16Array.from([0, 1, 2, 1, 3, 2]);
            class Simple {
              createData(sprite) {
                const renderData = sprite.requestRenderData();
                renderData.dataLength = 4;
                renderData.resize(4, 6);
                renderData.chunk.setIndexBuffer(QUAD_INDICES$1);
                return renderData;
              }
              updateRenderData(sprite) {
                const frame = sprite.spriteFrame;
                dynamicAtlasManager.packToDynamicAtlas(sprite, frame);
                this.updateUVs(sprite);
                const renderData = sprite.renderData;
                if (renderData && frame) {
                  if (renderData.vertDirty) {
                    this.updateVertexData(sprite);
                  }
                  renderData.updateRenderData(sprite, frame);
                }
              }
              updateWorldVerts(sprite, chunk) {
                const renderData = sprite.renderData;
                if (!renderData) return;
                const vData = chunk.vb;
                const dataList = renderData.data;
                const node = sprite.node;
                const m = node.worldMatrix;
                const m00 = m.m00;
                const m01 = m.m01;
                const m02 = m.m02;
                const m03 = m.m03;
                const m04 = m.m04;
                const m05 = m.m05;
                const m06 = m.m06;
                const m07 = m.m07;
                const m12 = m.m12;
                const m13 = m.m13;
                const m14 = m.m14;
                const m15 = m.m15;
                const stride = renderData.floatStride;
                let offset = 0;
                const length = dataList.length;
                for (let i = 0; i < length; ++i) {
                  const curData = dataList[i];
                  const x = curData.x;
                  const y = curData.y;
                  let rhw = m03 * x + m07 * y + m15;
                  rhw = rhw ? 1 / rhw : 1;
                  offset = i * stride;
                  vData[offset + 0] = (m00 * x + m04 * y + m12) * rhw;
                  vData[offset + 1] = (m01 * x + m05 * y + m13) * rhw;
                  vData[offset + 2] = (m02 * x + m06 * y + m14) * rhw;
                }
              }
              fillBuffers(sprite, renderer) {
                if (sprite === null) {
                  return;
                }
                const renderData = sprite.renderData;
                if (!renderData) return;
                const chunk = renderData.chunk;
                if (sprite._flagChangedVersion !== sprite.node.flagChangedVersion || renderData.vertDirty) {
                  this.updateWorldVerts(sprite, chunk);
                  renderData.vertDirty = false;
                  sprite._flagChangedVersion = sprite.node.flagChangedVersion;
                }
                const vidOrigin = chunk.vertexOffset;
                const meshBuffer = chunk.meshBuffer;
                const ib = chunk.meshBuffer.iData;
                let indexOffset = meshBuffer.indexOffset;
                const vid = vidOrigin;
                ib[indexOffset++] = vid;
                ib[indexOffset++] = vid + 1;
                ib[indexOffset++] = vid + 2;
                ib[indexOffset++] = vid + 1;
                ib[indexOffset++] = vid + 3;
                ib[indexOffset++] = vid + 2;
                meshBuffer.indexOffset += 6;
              }
              updateVertexData(sprite) {
                const renderData = sprite.renderData;
                if (!renderData) {
                  return;
                }
                const uiTrans = sprite.node._getUITransformComp();
                const dataList = renderData.data;
                const cw = uiTrans.width;
                const ch = uiTrans.height;
                const appX = uiTrans.anchorX * cw;
                const appY = uiTrans.anchorY * ch;
                let l = 0;
                let b = 0;
                let r = 0;
                let t = 0;
                if (sprite.trim) {
                  l = -appX;
                  b = -appY;
                  r = cw - appX;
                  t = ch - appY;
                } else {
                  const frame = sprite.spriteFrame;
                  const originSize = frame.originalSize;
                  const ow = originSize.width;
                  const oh = originSize.height;
                  const scaleX = cw / ow;
                  const scaleY = ch / oh;
                  const trimmedBorder = frame.trimmedBorder;
                  l = trimmedBorder.x * scaleX - appX;
                  b = trimmedBorder.z * scaleY - appY;
                  r = cw + trimmedBorder.y * scaleX - appX;
                  t = ch + trimmedBorder.w * scaleY - appY;
                }
                dataList[0].x = l;
                dataList[0].y = b;
                dataList[1].x = r;
                dataList[1].y = b;
                dataList[2].x = l;
                dataList[2].y = t;
                dataList[3].x = r;
                dataList[3].y = t;
                renderData.vertDirty = true;
              }
              updateUVs(sprite) {
                const renderData = sprite.renderData;
                if (!sprite.spriteFrame || !renderData) return;
                const vData = renderData.chunk.vb;
                const uv = sprite.spriteFrame.uv;
                const stride = renderData.floatStride;
                let uvOffset = 3;
                for (let i = 0; i < renderData.dataLength; ++i) {
                  const index = i * 2;
                  vData[uvOffset] = uv[index];
                  vData[uvOffset + 1] = uv[index + 1];
                  uvOffset += stride;
                }
              }
              updateColor(sprite) {
                const renderData = sprite.renderData;
                if (!renderData) return;
                const vData = renderData.chunk.vb;
                let colorOffset = 5;
                const color = sprite.color;
                const colorR = color.r / 255;
                const colorG = color.g / 255;
                const colorB = color.b / 255;
                const colorA = color.a / 255;
                for (let i = 0; i < 4; i++, colorOffset += renderData.floatStride) {
                  vData[colorOffset] = colorR;
                  vData[colorOffset + 1] = colorG;
                  vData[colorOffset + 2] = colorB;
                  vData[colorOffset + 3] = colorA;
                }
              }
            }
            const simple = new Simple();

            const tempRenderData$1 = [];
            for (let i = 0; i < 4; i++) {
              tempRenderData$1.push({
                x: 0,
                y: 0,
                z: 0,
                u: 0,
                v: 0,
                color: new Color()
              });
            }
            class Sliced {
              constructor() {
                this.QUAD_INDICES = undefined;
              }
              createData(sprite) {
                const renderData = sprite.requestRenderData();
                renderData.dataLength = 16;
                renderData.resize(16, 54);
                const quadIndices = this.QUAD_INDICES = new Uint16Array(54);
                this.createQuadIndices(4, 4);
                renderData.chunk.setIndexBuffer(quadIndices);
                return renderData;
              }
              createQuadIndices(vertexRow, vertexCol) {
                let offset = 0;
                const quadIndices = this.QUAD_INDICES;
                for (let curRow = 0; curRow < vertexRow - 1; curRow++) {
                  for (let curCol = 0; curCol < vertexCol - 1; curCol++) {
                    const vid = curRow * vertexCol + curCol;
                    quadIndices[offset++] = vid;
                    quadIndices[offset++] = vid + 1;
                    quadIndices[offset++] = vid + vertexCol;
                    quadIndices[offset++] = vid + 1;
                    quadIndices[offset++] = vid + 1 + vertexCol;
                    quadIndices[offset++] = vid + vertexCol;
                  }
                }
              }
              updateRenderData(sprite) {
                const frame = sprite.spriteFrame;
                dynamicAtlasManager.packToDynamicAtlas(sprite, frame);
                this.updateUVs(sprite);
                const renderData = sprite.renderData;
                if (renderData && frame) {
                  const vertDirty = renderData.vertDirty;
                  if (vertDirty) {
                    this.updateVertexData(sprite);
                  }
                  renderData.updateRenderData(sprite, frame);
                }
              }
              updateVertexData(sprite) {
                const renderData = sprite.renderData;
                if (!renderData) return;
                const dataList = renderData.data;
                const uiTrans = sprite.node._getUITransformComp();
                const width = uiTrans.width;
                const height = uiTrans.height;
                const appX = uiTrans.anchorX * width;
                const appY = uiTrans.anchorY * height;
                const frame = sprite.spriteFrame;
                const leftWidth = frame.insetLeft;
                const rightWidth = frame.insetRight;
                const topHeight = frame.insetTop;
                const bottomHeight = frame.insetBottom;
                let sizableWidth = width - leftWidth - rightWidth;
                let sizableHeight = height - topHeight - bottomHeight;
                let xScale = width / (leftWidth + rightWidth);
                let yScale = height / (topHeight + bottomHeight);
                xScale = Number.isNaN(xScale) || xScale > 1 ? 1 : xScale;
                yScale = Number.isNaN(yScale) || yScale > 1 ? 1 : yScale;
                sizableWidth = sizableWidth < 0 ? 0 : sizableWidth;
                sizableHeight = sizableHeight < 0 ? 0 : sizableHeight;
                tempRenderData$1[0].x = -appX;
                tempRenderData$1[0].y = -appY;
                tempRenderData$1[1].x = leftWidth * xScale - appX;
                tempRenderData$1[1].y = bottomHeight * yScale - appY;
                tempRenderData$1[2].x = tempRenderData$1[1].x + sizableWidth;
                tempRenderData$1[2].y = tempRenderData$1[1].y + sizableHeight;
                tempRenderData$1[3].x = width - appX;
                tempRenderData$1[3].y = height - appY;
                for (let curRow = 0; curRow < 4; curRow++) {
                  for (let curCol = 0; curCol < 4; curCol++) {
                    const curIndex = curRow * 4 + curCol;
                    if (curIndex < renderData.dataLength && curRow < tempRenderData$1.length && curCol < tempRenderData$1.length) {
                      dataList[curIndex].x = tempRenderData$1[curCol].x;
                      dataList[curIndex].y = tempRenderData$1[curRow].y;
                    }
                  }
                }
              }
              fillBuffers(sprite, renderer) {
                const renderData = sprite.renderData;
                if (!renderData) return;
                const chunk = renderData.chunk;
                if (sprite._flagChangedVersion !== sprite.node.flagChangedVersion || renderData.vertDirty) {
                  this.updateWorldVertexData(sprite, chunk);
                  renderData.vertDirty = false;
                  sprite._flagChangedVersion = sprite.node.flagChangedVersion;
                }
                chunk.bufferId;
                const vid = chunk.vertexOffset;
                const meshBuffer = chunk.meshBuffer;
                const ib = chunk.meshBuffer.iData;
                let indexOffset = meshBuffer.indexOffset;
                for (let r = 0; r < 3; ++r) {
                  for (let c = 0; c < 3; ++c) {
                    const start = vid + r * 4 + c;
                    ib[indexOffset++] = start;
                    ib[indexOffset++] = start + 1;
                    ib[indexOffset++] = start + 4;
                    ib[indexOffset++] = start + 1;
                    ib[indexOffset++] = start + 5;
                    ib[indexOffset++] = start + 4;
                  }
                }
                meshBuffer.indexOffset = indexOffset;
              }
              updateWorldVertexData(sprite, chunk) {
                const renderData = sprite.renderData;
                if (!renderData) return;
                const stride = renderData.floatStride;
                const dataList = renderData.data;
                const vData = chunk.vb;
                const node = sprite.node;
                const m = node.worldMatrix;
                const m00 = m.m00;
                const m01 = m.m01;
                const m02 = m.m02;
                const m03 = m.m03;
                const m04 = m.m04;
                const m05 = m.m05;
                const m06 = m.m06;
                const m07 = m.m07;
                const m12 = m.m12;
                const m13 = m.m13;
                const m14 = m.m14;
                const m15 = m.m15;
                let offset = 0;
                for (let row = 0; row < 4; ++row) {
                  const rowD = dataList[row * 4];
                  for (let col = 0; col < 4; ++col) {
                    const colD = dataList[col];
                    const x = colD.x;
                    const y = rowD.y;
                    let rhw = m03 * x + m07 * y + m15;
                    rhw = rhw ? 1 / rhw : 1;
                    offset = (row * 4 + col) * stride;
                    vData[offset + 0] = (m00 * x + m04 * y + m12) * rhw;
                    vData[offset + 1] = (m01 * x + m05 * y + m13) * rhw;
                    vData[offset + 2] = (m02 * x + m06 * y + m14) * rhw;
                  }
                }
              }
              updateUVs(sprite) {
                const renderData = sprite.renderData;
                if (!sprite.spriteFrame || !renderData) return;
                const vData = renderData.chunk.vb;
                const stride = renderData.floatStride;
                const uv = sprite.spriteFrame.uvSliced;
                let uvOffset = 3;
                for (let i = 0; i < 16; i++) {
                  vData[uvOffset] = uv[i].u;
                  vData[uvOffset + 1] = uv[i].v;
                  uvOffset += stride;
                }
              }
              updateColor(sprite) {
                const renderData = sprite.renderData;
                if (!renderData) return;
                const vData = renderData.chunk.vb;
                const stride = renderData.floatStride;
                let colorOffset = 5;
                const color = sprite.color;
                const colorR = color.r / 255;
                const colorG = color.g / 255;
                const colorB = color.b / 255;
                const colorA = sprite.node._uiProps.opacity;
                for (let i = 0; i < 16; i++) {
                  vData[colorOffset] = colorR;
                  vData[colorOffset + 1] = colorG;
                  vData[colorOffset + 2] = colorB;
                  vData[colorOffset + 3] = colorA;
                  colorOffset += stride;
                }
              }
            }
            const sliced = new Sliced();

            const m = new Mat4();
            let origin;
            let leftInner;
            let rightInner;
            let rightOuter;
            let bottomInner;
            let topInner;
            let topOuter;
            let tempRenderDataLength = 0;
            const tempRenderData = [];
            let QUAD_INDICES = null;
            function has9SlicedOffsetVertexCount(spriteFrame) {
              if (spriteFrame) {
                if (spriteFrame.insetTop > 0 || spriteFrame.insetBottom > 0 || spriteFrame.insetLeft > 0 || spriteFrame.insetRight > 0) {
                  return 2;
                }
              }
              return 0;
            }
            class Tiled {
              createData(sprite) {
                return sprite.requestRenderData();
              }
              updateRenderData(sprite) {
                const renderData = sprite.renderData;
                if (!renderData) return;
                const frame = sprite.spriteFrame;
                if (!frame || !renderData) {
                  return;
                }
                dynamicAtlasManager.packToDynamicAtlas(sprite, frame);
                if (!renderData.vertDirty) {
                  return;
                }
                const uiTrans = sprite.node._getUITransformComp();
                const contentWidth = Math.abs(uiTrans.width);
                const contentHeight = Math.abs(uiTrans.height);
                const rect = frame.getRect();
                const leftWidth = frame.insetLeft;
                const rightWidth = frame.insetRight;
                const centerWidth = rect.width - leftWidth - rightWidth;
                const topHeight = frame.insetTop;
                const bottomHeight = frame.insetBottom;
                const centerHeight = rect.height - topHeight - bottomHeight;
                let sizableWidth = contentWidth - leftWidth - rightWidth;
                let sizableHeight = contentHeight - topHeight - bottomHeight;
                sizableWidth = sizableWidth > 0 ? sizableWidth : 0;
                sizableHeight = sizableHeight > 0 ? sizableHeight : 0;
                const hRepeat = centerWidth === 0 ? sizableWidth : sizableWidth / centerWidth;
                const vRepeat = centerHeight === 0 ? sizableHeight : sizableHeight / centerHeight;
                const offsetVertexCount = has9SlicedOffsetVertexCount(frame);
                const row = Math.ceil(vRepeat + offsetVertexCount);
                const col = Math.ceil(hRepeat + offsetVertexCount);
                renderData.dataLength = row * 2 * (col * 2);
                this.updateVerts(sprite, sizableWidth, sizableHeight, row, col);
                if (renderData.vertexCount !== row * col * 4) {
                  sprite.renderEntity.colorDirty = true;
                }
                renderData.resize(row * col * 4, row * col * 6);
                {
                  const indexCount = renderData.indexCount;
                  this.createQuadIndices(indexCount);
                  renderData.chunk.setIndexBuffer(QUAD_INDICES);
                  this.updateWorldUVData(sprite);
                }
                renderData.updateRenderData(sprite, frame);
              }
              createQuadIndices(indexCount) {
                if (indexCount % 6 !== 0) {
                  errorID(16308);
                  return;
                }
                const quadCount = indexCount / 6;
                QUAD_INDICES = new Uint16Array(indexCount);
                let offset = 0;
                for (let i = 0; i < quadCount; i++) {
                  QUAD_INDICES[offset++] = 0 + i * 4;
                  QUAD_INDICES[offset++] = 1 + i * 4;
                  QUAD_INDICES[offset++] = 2 + i * 4;
                  QUAD_INDICES[offset++] = 1 + i * 4;
                  QUAD_INDICES[offset++] = 3 + i * 4;
                  QUAD_INDICES[offset++] = 2 + i * 4;
                }
              }
              updateUVs(sprite) {
                const renderData = sprite.renderData;
                if (!renderData) return;
                renderData.vertDirty = true;
                sprite._markForUpdateRenderData();
              }
              fillBuffers(sprite, renderer) {
                const node = sprite.node;
                const renderData = sprite.renderData;
                if (!renderData) return;
                const chunk = renderData.chunk;
                if (chunk === null) {
                  return;
                }
                if (sprite._flagChangedVersion !== node.flagChangedVersion || renderData.vertDirty) {
                  this.updateWorldVertexAndUVData(sprite, chunk);
                  renderData.vertDirty = false;
                  sprite._flagChangedVersion = node.flagChangedVersion;
                }
                this.updateColorLate(sprite);
                chunk.bufferId;
                let vid = chunk.vertexOffset;
                const meshBuffer = chunk.meshBuffer;
                const ib = chunk.meshBuffer.iData;
                let indexOffset = meshBuffer.indexOffset;
                for (let i = 0; i < renderData.indexCount; i += 6) {
                  ib[indexOffset++] = vid;
                  ib[indexOffset++] = vid + 1;
                  ib[indexOffset++] = vid + 2;
                  ib[indexOffset++] = vid + 1;
                  ib[indexOffset++] = vid + 3;
                  ib[indexOffset++] = vid + 2;
                  vid += 4;
                  meshBuffer.indexOffset += 6;
                }
                meshBuffer.setDirty();
              }
              updateWorldUVData(sprite) {
                const renderData = sprite.renderData;
                if (!renderData) return;
                const stride = renderData.floatStride;
                const dataList = renderData.data;
                const vData = renderData.chunk.vb;
                for (let i = 0; i < dataList.length; i++) {
                  const offset = i * stride;
                  vData[offset + 3] = dataList[i].u;
                  vData[offset + 4] = dataList[i].v;
                }
              }
              updateWorldVertexAndUVData(sprite, chunk) {
                const renderData = sprite.renderData;
                if (!renderData) return;
                const node = sprite.node;
                node.getWorldMatrix(m);
                const stride = renderData.floatStride;
                const dataList = renderData.data;
                const vData = chunk.vb;
                const length = dataList.length;
                for (let i = 0; i < length; i++) {
                  const x = dataList[i].x;
                  const y = dataList[i].y;
                  const z = dataList[i].z;
                  let rhw = m.m03 * x + m.m07 * y + m.m11 * z + m.m15;
                  rhw = rhw ? 1 / rhw : 1;
                  const offset = i * stride;
                  vData[offset] = (m.m00 * x + m.m04 * y + m.m08 * z + m.m12) * rhw;
                  vData[offset + 1] = (m.m01 * x + m.m05 * y + m.m09 * z + m.m13) * rhw;
                  vData[offset + 2] = (m.m02 * x + m.m06 * y + m.m10 * z + m.m14) * rhw;
                }
                this.updateWorldUVData(sprite);
              }
              updateVerts(sprite, sizableWidth, sizableHeight, row, col) {
                const uiTrans = sprite.node._getUITransformComp();
                const renderData = sprite.renderData;
                if (!renderData) return;
                const dataList = renderData.data;
                const frame = sprite.spriteFrame;
                const rect = frame.rect;
                const contentWidth = Math.abs(uiTrans.width);
                const contentHeight = Math.abs(uiTrans.height);
                const appx = uiTrans.anchorX * contentWidth;
                const appy = uiTrans.anchorY * contentHeight;
                const leftWidth = frame.insetLeft;
                const rightWidth = frame.insetRight;
                const centerWidth = rect.width - leftWidth - rightWidth;
                const topHeight = frame.insetTop;
                const bottomHeight = frame.insetBottom;
                const centerHeight = rect.height - topHeight - bottomHeight;
                const xScale = uiTrans.width / (leftWidth + rightWidth) > 1 ? 1 : uiTrans.width / (leftWidth + rightWidth);
                const yScale = uiTrans.height / (topHeight + bottomHeight) > 1 ? 1 : uiTrans.height / (topHeight + bottomHeight);
                let offsetWidth = 0;
                let offsetHeight = 0;
                if (centerWidth > 0) {
                  offsetWidth = Math.floor(sizableWidth * 1000) / 1000 % centerWidth === 0 ? centerWidth : sizableWidth % centerWidth;
                } else {
                  offsetWidth = sizableWidth;
                }
                if (centerHeight > 0) {
                  offsetHeight = Math.floor(sizableHeight * 1000) / 1000 % centerHeight === 0 ? centerHeight : sizableHeight % centerHeight;
                } else {
                  offsetHeight = sizableHeight;
                }
                tempRenderData.length = 0;
                tempRenderDataLength = Math.max(row + 1, col + 1);
                for (let i = 0; i < tempRenderDataLength; i++) {
                  tempRenderData.push({
                    x: 0,
                    y: 0,
                    z: 0,
                    u: 0,
                    v: 0,
                    color: new Color()
                  });
                }
                const offsetVertexCount = has9SlicedOffsetVertexCount(frame);
                if (offsetVertexCount === 0) {
                  for (let i = 0; i < tempRenderDataLength; i++) {
                    if (i >= col) {
                      tempRenderData[i].x = contentWidth - appx;
                    } else {
                      tempRenderData[i].x = -appx + i * centerWidth;
                    }
                    if (i >= row) {
                      tempRenderData[i].y = contentHeight - appy;
                    } else {
                      tempRenderData[i].y = -appy + i * centerHeight;
                    }
                  }
                } else {
                  for (let i = 0; i < tempRenderDataLength; i++) {
                    if (i === 0) {
                      tempRenderData[i].x = -appx;
                    } else if (i === 1) {
                      tempRenderData[i].x = -appx + leftWidth * xScale;
                    } else if (i > 1 && i < col - 1) {
                      if (centerWidth > 0) {
                        tempRenderData[i].x = -appx + leftWidth * xScale + centerWidth * (i - 1);
                      } else {
                        tempRenderData[i].x = leftWidth + sizableWidth - appx;
                      }
                    } else if (i === col - 1) {
                      tempRenderData[i].x = -appx + leftWidth * xScale + offsetWidth + centerWidth * (i - 2);
                    } else if (i >= col) {
                      tempRenderData[i].x = Math.min(leftWidth + sizableWidth + rightWidth, contentWidth) - appx;
                    }
                    if (i === 0) {
                      tempRenderData[i].y = -appy;
                    } else if (i === 1) {
                      tempRenderData[i].y = -appy + bottomHeight * yScale;
                    } else if (i > 1 && i < row - 1) {
                      if (centerHeight > 0) {
                        tempRenderData[i].y = -appy + bottomHeight * yScale + centerHeight * (i - 1);
                      } else {
                        tempRenderData[i].y = bottomHeight + sizableHeight - appy;
                      }
                    } else if (i === row - 1) {
                      tempRenderData[i].y = -appy + bottomHeight * yScale + offsetHeight + centerHeight * (i - 2);
                    } else if (i >= row) {
                      tempRenderData[i].y = Math.min(bottomHeight + sizableHeight + topHeight, contentHeight) - appy;
                    }
                  }
                }
                let x = 0;
                let x1 = 0;
                let y = 0;
                let y1 = 0;
                for (let yIndex = 0; yIndex < row; ++yIndex) {
                  y = tempRenderData[yIndex].y;
                  y1 = tempRenderData[yIndex + 1].y;
                  for (let xIndex = 0; xIndex < col; ++xIndex) {
                    x = tempRenderData[xIndex].x;
                    x1 = tempRenderData[xIndex + 1].x;
                    const curIndex = 4 * (yIndex * col + xIndex);
                    dataList[curIndex].x = x;
                    dataList[curIndex].y = y;
                    dataList[curIndex + 1].x = x1;
                    dataList[curIndex + 1].y = y;
                    dataList[curIndex + 2].x = x;
                    dataList[curIndex + 2].y = y1;
                    dataList[curIndex + 3].x = x1;
                    dataList[curIndex + 3].y = y1;
                  }
                }
                const rotated = frame.rotated;
                frame.uv;
                const uvSliced = frame.uvSliced;
                origin = uvSliced[0];
                leftInner = uvSliced[1];
                rightInner = uvSliced[2];
                rightOuter = uvSliced[3];
                bottomInner = uvSliced[4];
                topInner = uvSliced[8];
                topOuter = uvSliced[12];
                let coefU = 0;
                let coefV = 0;
                const hRepeat = centerWidth === 0 ? sizableWidth : sizableWidth / centerWidth;
                const vRepeat = centerHeight === 0 ? sizableHeight : sizableHeight / centerHeight;
                const tempXVerts = [];
                const tempYVerts = [];
                for (let yIndexUV = 0; yIndexUV < row; ++yIndexUV) {
                  if (sizableHeight > centerHeight) {
                    const curYRectCount = offsetVertexCount > 0 ? yIndexUV : yIndexUV + 1;
                    if (sizableHeight >= curYRectCount * centerHeight) {
                      coefV = 1;
                    } else {
                      coefV = vRepeat % 1;
                    }
                  } else {
                    coefV = vRepeat;
                  }
                  for (let xIndexUV = 0; xIndexUV < col; ++xIndexUV) {
                    if (sizableWidth > centerWidth) {
                      const curXRectCount = offsetVertexCount > 0 ? xIndexUV : xIndexUV + 1;
                      if (sizableWidth >= curXRectCount * centerWidth) {
                        coefU = 1;
                      } else {
                        coefU = hRepeat % 1;
                      }
                    } else {
                      coefU = hRepeat;
                    }
                    if (rotated) {
                      if (offsetVertexCount === 0) {
                        tempXVerts[0] = bottomInner.u;
                        tempXVerts[1] = bottomInner.u;
                        tempXVerts[2] = bottomInner.u + (topInner.u - bottomInner.u) * coefV;
                        tempYVerts[0] = leftInner.v;
                        tempYVerts[1] = leftInner.v + (rightInner.v - leftInner.v) * coefU;
                        tempYVerts[2] = leftInner.v;
                      } else {
                        if (yIndexUV === 0) {
                          tempXVerts[0] = origin.u;
                          tempXVerts[1] = origin.u;
                          tempXVerts[2] = bottomInner.u;
                        } else if (yIndexUV < row - 1) {
                          tempXVerts[0] = bottomInner.u;
                          tempXVerts[1] = bottomInner.u;
                          tempXVerts[2] = bottomInner.u + (topInner.u - bottomInner.u) * coefV;
                        } else if (yIndexUV === row - 1) {
                          tempXVerts[0] = topInner.u;
                          tempXVerts[1] = topInner.u;
                          tempXVerts[2] = topOuter.u;
                        }
                        if (xIndexUV === 0) {
                          tempYVerts[0] = origin.v;
                          tempYVerts[1] = leftInner.v;
                          tempYVerts[2] = origin.v;
                        } else if (xIndexUV < col - 1) {
                          tempYVerts[0] = leftInner.v;
                          tempYVerts[1] = leftInner.v + (rightInner.v - leftInner.v) * coefU;
                          tempYVerts[2] = leftInner.v;
                        } else if (xIndexUV === col - 1) {
                          tempYVerts[0] = rightInner.v;
                          tempYVerts[1] = rightOuter.v;
                          tempYVerts[2] = rightInner.v;
                        }
                      }
                      tempXVerts[3] = tempXVerts[2];
                      tempYVerts[3] = tempYVerts[1];
                    } else {
                      if (offsetVertexCount === 0) {
                        tempXVerts[0] = leftInner.u;
                        tempXVerts[1] = leftInner.u + (rightInner.u - leftInner.u) * coefU;
                        tempXVerts[2] = leftInner.u;
                        tempYVerts[0] = bottomInner.v;
                        tempYVerts[1] = bottomInner.v;
                        tempYVerts[2] = bottomInner.v + (topInner.v - bottomInner.v) * coefV;
                      } else {
                        if (xIndexUV === 0) {
                          tempXVerts[0] = origin.u;
                          tempXVerts[1] = leftInner.u;
                          tempXVerts[2] = origin.u;
                        } else if (xIndexUV < col - 1) {
                          tempXVerts[0] = leftInner.u;
                          tempXVerts[1] = leftInner.u + (rightInner.u - leftInner.u) * coefU;
                          tempXVerts[2] = leftInner.u;
                        } else if (xIndexUV === col - 1) {
                          tempXVerts[0] = rightInner.u;
                          tempXVerts[1] = rightOuter.u;
                          tempXVerts[2] = rightInner.u;
                        }
                        if (yIndexUV === 0) {
                          tempYVerts[0] = origin.v;
                          tempYVerts[1] = origin.v;
                          tempYVerts[2] = bottomInner.v;
                        } else if (yIndexUV < row - 1) {
                          tempYVerts[0] = bottomInner.v;
                          tempYVerts[1] = bottomInner.v;
                          tempYVerts[2] = bottomInner.v + (topInner.v - bottomInner.v) * coefV;
                        } else if (yIndexUV === row - 1) {
                          tempYVerts[0] = topInner.v;
                          tempYVerts[1] = topInner.v;
                          tempYVerts[2] = topOuter.v;
                        }
                      }
                      tempXVerts[3] = tempXVerts[1];
                      tempYVerts[3] = tempYVerts[2];
                    }
                    const curIndex = 4 * (yIndexUV * col + xIndexUV);
                    dataList[curIndex].u = tempXVerts[0];
                    dataList[curIndex].v = tempYVerts[0];
                    dataList[curIndex + 1].u = tempXVerts[1];
                    dataList[curIndex + 1].v = tempYVerts[1];
                    dataList[curIndex + 2].u = tempXVerts[2];
                    dataList[curIndex + 2].v = tempYVerts[2];
                    dataList[curIndex + 3].u = tempXVerts[3];
                    dataList[curIndex + 3].v = tempYVerts[3];
                  }
                }
              }
              updateColorLate(sprite) {
                const renderData = sprite.renderData;
                if (!renderData) return;
                const vData = renderData.chunk.vb;
                const stride = renderData.floatStride;
                const vertexCount = renderData.vertexCount;
                let colorOffset = 5;
                const color = sprite.color;
                const colorR = color.r / 255;
                const colorG = color.g / 255;
                const colorB = color.b / 255;
                const colorA = sprite.node._uiProps.opacity;
                for (let i = 0; i < vertexCount; i++) {
                  vData[colorOffset] = colorR;
                  vData[colorOffset + 1] = colorG;
                  vData[colorOffset + 2] = colorB;
                  vData[colorOffset + 3] = colorA;
                  colorOffset += stride;
                }
              }
              updateColor(sprite) {}
            }
            const tiled = new Tiled();

            const SpriteType = Sprite.Type;
            const FillType = Sprite.FillType;
            const spriteAssembler = exports("spriteAssembler", {
              getAssembler(spriteComp) {
                let util = simple;
                const comp = spriteComp;
                switch (comp.type) {
                  case SpriteType.SLICED:
                    util = sliced;
                    break;
                  case SpriteType.TILED:
                    util = tiled;
                    break;
                  case SpriteType.FILLED:
                    if (comp.fillType === FillType.RADIAL) {
                      util = radialFilled;
                    } else {
                      util = barFilled;
                    }
                    break;
                }
                return util;
              }
            });
            Sprite.Assembler = spriteAssembler;

            const mouseEvents = [InputEventType.MOUSE_DOWN, InputEventType.MOUSE_MOVE, InputEventType.MOUSE_UP, InputEventType.MOUSE_WHEEL, InputEventType.MOUSE_LEAVE, InputEventType.MOUSE_ENTER];
            const touchEvents = [InputEventType.TOUCH_START, InputEventType.TOUCH_MOVE, InputEventType.TOUCH_END, InputEventType.TOUCH_CANCEL];
            const isDestroy = node => !!(node._objFlags & CCObjectFlags.Destroying || node._objFlags & CCObjectFlags.Destroyed);
            class PointerEventDispatcher {
              constructor() {
                this.priority = EventDispatcherPriority.UI;
                this._isListDirty = false;
                this._inDispatchCount = 0;
                this._pointerEventProcessorList = [];
                this._processorListToAdd = [];
                this._processorListToRemove = [];
                input._registerEventDispatcher(this);
                const callbacksInvoker = NodeEventProcessor.callbacksInvoker;
                callbacksInvoker.on(DispatcherEventType.ADD_POINTER_EVENT_PROCESSOR, this.addPointerEventProcessor, this);
                callbacksInvoker.on(DispatcherEventType.REMOVE_POINTER_EVENT_PROCESSOR, this.removePointerEventProcessor, this);
                callbacksInvoker.on(DispatcherEventType.MARK_LIST_DIRTY, this._markListDirty, this);
              }
              onThrowException() {
                this._inDispatchCount = 0;
              }
              dispatchEvent(event) {
                const eventType = event.type;
                if (touchEvents.includes(eventType)) {
                  return this.dispatchEventTouch(event);
                } else if (mouseEvents.includes(eventType)) {
                  return this.dispatchEventMouse(event);
                }
                return true;
              }
              addPointerEventProcessor(pointerEventProcessor) {
                if (this._inDispatchCount === 0) {
                  if (!this._pointerEventProcessorList.includes(pointerEventProcessor)) {
                    this._pointerEventProcessorList.push(pointerEventProcessor);
                    this._isListDirty = true;
                  }
                } else if (!this._processorListToAdd.includes(pointerEventProcessor)) {
                  this._processorListToAdd.push(pointerEventProcessor);
                }
                remove(this._processorListToRemove, pointerEventProcessor);
              }
              removePointerEventProcessor(pointerEventProcessor) {
                if (this._inDispatchCount === 0) {
                  remove(this._pointerEventProcessorList, pointerEventProcessor);
                  this._isListDirty = true;
                } else if (!this._processorListToRemove.includes(pointerEventProcessor)) {
                  this._processorListToRemove.push(pointerEventProcessor);
                }
                remove(this._processorListToAdd, pointerEventProcessor);
              }
              dispatchEventMouse(eventMouse) {
                this._inDispatchCount++;
                this._sortPointerEventProcessorList();
                const pointerEventProcessorList = this._pointerEventProcessorList;
                const length = pointerEventProcessorList.length;
                let dispatchToNextEventDispatcher = true;
                for (let i = 0; i < length; ++i) {
                  const pointerEventProcessor = pointerEventProcessorList[i];
                  if (pointerEventProcessor.isEnabled && pointerEventProcessor.shouldHandleEventMouse && pointerEventProcessor._handleEventMouse(eventMouse)) {
                    dispatchToNextEventDispatcher = false;
                    if (!eventMouse.preventSwallow) {
                      break;
                    } else {
                      eventMouse.preventSwallow = false;
                    }
                  }
                }
                if (--this._inDispatchCount <= 0) {
                  this._updatePointerEventProcessorList();
                }
                return dispatchToNextEventDispatcher;
              }
              dispatchEventTouch(eventTouch) {
                this._inDispatchCount++;
                this._sortPointerEventProcessorList();
                const pointerEventProcessorList = this._pointerEventProcessorList;
                const length = pointerEventProcessorList.length;
                const touch = eventTouch.touch;
                let dispatchToNextEventDispatcher = true;
                for (let i = 0; i < length; ++i) {
                  const pointerEventProcessor = pointerEventProcessorList[i];
                  if (pointerEventProcessor.isEnabled && pointerEventProcessor.shouldHandleEventTouch) {
                    if (eventTouch.type === InputEventType.TOUCH_START) {
                      if (pointerEventProcessor._handleEventTouch(eventTouch)) {
                        if (pointerEventProcessor.isEnabled) {
                          pointerEventProcessor.claimedTouchIdList.push(touch.getID());
                        } else {
                          const cancelEvent = new EventTouch([eventTouch.touch], true, InputEventType.TOUCH_CANCEL);
                          cancelEvent.touch = eventTouch.touch;
                          pointerEventProcessor.dispatchEvent(cancelEvent);
                          pointerEventProcessor.claimedTouchIdList.length = 0;
                        }
                        dispatchToNextEventDispatcher = false;
                        if (!eventTouch.preventSwallow) {
                          break;
                        } else {
                          eventTouch.preventSwallow = false;
                        }
                      }
                    } else if (pointerEventProcessor.claimedTouchIdList.length > 0) {
                      const index = pointerEventProcessor.claimedTouchIdList.indexOf(touch.getID());
                      if (index !== -1) {
                        pointerEventProcessor._handleEventTouch(eventTouch);
                        if (eventTouch.type === InputEventType.TOUCH_END || eventTouch.type === InputEventType.TOUCH_CANCEL) {
                          removeAt(pointerEventProcessor.claimedTouchIdList, index);
                          if (!eventTouch.preventSwallow) {
                            this._removeClaimedTouch(i + 1, touch.getID());
                          }
                        }
                        dispatchToNextEventDispatcher = false;
                        if (!eventTouch.preventSwallow) {
                          break;
                        } else {
                          eventTouch.preventSwallow = false;
                        }
                      }
                    }
                  }
                }
                if (--this._inDispatchCount <= 0) {
                  this._updatePointerEventProcessorList();
                }
                return dispatchToNextEventDispatcher;
              }
              _removeClaimedTouch(eventProcessorIndex, touchID) {
                const pointerEventProcessorList = this._pointerEventProcessorList;
                const length = pointerEventProcessorList.length;
                for (let i = eventProcessorIndex; i < length; ++i) {
                  const pointerEventProcessor = pointerEventProcessorList[i];
                  const touchIndex = pointerEventProcessor.claimedTouchIdList.indexOf(touchID);
                  if (touchIndex !== -1) {
                    removeAt(pointerEventProcessor.claimedTouchIdList, touchIndex);
                  }
                }
              }
              _updatePointerEventProcessorList() {
                const listToAdd = this._processorListToAdd;
                const addLength = listToAdd.length;
                for (let i = 0; i < addLength; ++i) {
                  this.addPointerEventProcessor(listToAdd[i]);
                }
                listToAdd.length = 0;
                const listToRemove = this._processorListToRemove;
                const removeLength = listToRemove.length;
                for (let i = 0; i < removeLength; ++i) {
                  this.removePointerEventProcessor(listToRemove[i]);
                }
                listToRemove.length = 0;
              }
              _sortPointerEventProcessorList() {
                if (!this._isListDirty) {
                  return;
                }
                const pointerEventProcessorList = this._pointerEventProcessorList;
                const length = pointerEventProcessorList.length;
                for (let i = 0; i < length; ++i) {
                  const pointerEventProcessor = pointerEventProcessorList[i];
                  const node = pointerEventProcessor.node;
                  if (node._uiProps) {
                    const trans = node._getUITransformComp();
                    pointerEventProcessor.cachedCameraPriority = trans.cameraPriority;
                  }
                }
                pointerEventProcessorList.sort(this._sortByPriority);
                this._isListDirty = false;
              }
              _sortByPriority(p1, p2) {
                const node1 = p1.node;
                const node2 = p2.node;
                if (!p2 || !node2 || isDestroy(node2) || !node2.activeInHierarchy || !node2._getUITransformComp()) {
                  return -1;
                } else if (!p1 || !node1 || isDestroy(node1) || !node1.activeInHierarchy || !node1._getUITransformComp()) {
                  return 1;
                }
                if (p1.cachedCameraPriority !== p2.cachedCameraPriority) {
                  return p2.cachedCameraPriority - p1.cachedCameraPriority;
                }
                let n1 = node1;
                let n2 = node2;
                let ex = false;
                while (((_parent = n1.parent) == null ? undefined : _parent.uuid) !== ((_parent2 = n2.parent) == null ? undefined : _parent2.uuid)) {
                  var _parent, _parent2, _n, _n$parent, _n2, _n2$parent;
                  n1 = ((_n = n1) == null ? undefined : (_n$parent = _n.parent) == null ? undefined : _n$parent.parent) === null ? (ex = true) && node2 : n1 && n1.parent;
                  n2 = ((_n2 = n2) == null ? undefined : (_n2$parent = _n2.parent) == null ? undefined : _n2$parent.parent) === null ? (ex = true) && node1 : n2 && n2.parent;
                }
                if (n1.uuid === n2.uuid) {
                  if (n1.uuid === node2.uuid) {
                    return -1;
                  }
                  if (n1.uuid === node1.uuid) {
                    return 1;
                  }
                }
                const priority1 = n1 ? n1.siblingIndex : 0;
                const priority2 = n2 ? n2.siblingIndex : 0;
                return ex ? priority1 - priority2 : priority2 - priority1;
              }
              _markListDirty() {
                this._isListDirty = true;
              }
            }
            new PointerEventDispatcher();

            class UIDrawBatch extends DrawBatch2D {} exports("UIDrawBatch", UIDrawBatch);
            markAsWarning(MeshBuffer.prototype, 'MeshBuffer', ['byteStart', 'vertexStart', 'indicesStart', 'request'].map(item => ({
              name: item,
              suggest: `please use meshBuffer.accessor.${item} instead`
            })));
            replaceProperty(MeshBuffer.prototype, 'MeshBuffer', [{
              name: 'indicesOffset',
              newName: 'indexOffset'
            }]);
            removeProperty(MeshBuffer.prototype, 'MeshBuffer', [{
              name: 'vertexBuffers'
            }, {
              name: 'indexBuffer'
            }]);
            replaceProperty(Batcher2D.prototype, 'Batcher2D', [{
              name: 'currBufferBatch',
              newName: 'currBufferAccessor'
            }, {
              name: 'acquireBufferBatch',
              newName: 'switchBufferAccessor'
            }]);
            removeProperty(MeshRenderData.prototype, 'MeshRenderData', [{
              name: 'formatByte'
            }, {
              name: 'byteStart'
            }, {
              name: 'byteCount'
            }]);
            replaceProperty(MeshRenderData.prototype, 'MeshRenderData', [{
              name: 'indicesStart',
              newName: 'indexStart'
            }]);
            class QuadRenderData extends MeshRenderData {
              constructor(vertexFormat) {
                super(vertexFormat);
                warnID(9006);
              }
            } exports("QuadRenderData", QuadRenderData);

            cclegacy.UI = {
              MeshBuffer,
              spriteAssembler,
              labelAssembler,
              RenderData,
              MeshRenderData
            };

        })
    };
}));
