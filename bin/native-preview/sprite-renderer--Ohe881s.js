System.register(['./index-DuJlV67f.js', './global-exports-h5aS7I8G.js', './system-info-DPlhJ1GK.js', './node-event-bdeBGzxc.js', './ui-renderer-Cz5uOuyO.js', './camera-component-CNk0vynr.js', './deprecated-DBFjT-9T.js', './builtin-res-mgr.jsb-DI_DxWAn.js', './director-C7LA2CyA.js', './define-BElxFVlb.js', './prefab-CPcDRscV.js', './sprite-frame-BD0GZRET.js', './deprecated-DS59_Yaw.js', './model-renderer-DZX4Dbig.js', './renderer-D6GBU838.js'], (function (exports) {
    'use strict';
    var deprecateModuleExportedName, ccclass, disallowMultiple, executionOrder, requireComponent, Vec3, type, applyDecoratedInitializer, visibleRect, screen, serializable, removeProperty, replaceProperty, Color, markAsWarning, Vec2, cclegacy, setClassAlias, Component, _applyDecoratedDescriptor, UITransform, Stage, UIRenderer, Camera, CameraEvent, view, builtinResMgr, ModelLocalBindings, Model, TransformBit, SpriteFrame, ModelRenderer;
    return {
        setters: [function (module) {
            deprecateModuleExportedName = module.a3;
            ccclass = module.c;
            disallowMultiple = module.d;
            executionOrder = module.E;
            requireComponent = module.r;
            Vec3 = module.g;
            type = module.t;
            applyDecoratedInitializer = module.a;
            visibleRect = module.a4;
            screen = module.K;
            serializable = module.s;
            removeProperty = module.A;
            replaceProperty = module.z;
            Color = module.C;
            markAsWarning = module.J;
            Vec2 = module.V;
        }, function (module) {
            cclegacy = module.c;
        }, function (module) {
            setClassAlias = module.r;
        }, function (module) {
            Component = module.C;
            _applyDecoratedDescriptor = module._;
        }, function (module) {
            UITransform = module.j;
            Stage = module.b;
            UIRenderer = module.U;
        }, function (module) {
            Camera = module.C;
            CameraEvent = module.a;
        }, function (module) {
            view = module.v;
        }, function (module) {
            builtinResMgr = module.b;
        }, null, function (module) {
            ModelLocalBindings = module.M;
        }, function (module) {
            Model = module.i;
            TransformBit = module.T;
        }, function (module) {
            SpriteFrame = module.S;
        }, null, function (module) {
            ModelRenderer = module.M;
        }, null],
        execute: (function () {

            deprecateModuleExportedName({
              RenderComponent: {
                newName: 'UIRenderer',
                since: '1.2.0',
                removed: true
              },
              UITransformComponent: {
                newName: 'UITransform',
                since: '1.2.0',
                removed: false
              },
              CanvasComponent: {
                newName: 'Canvas',
                since: '1.2.0',
                removed: false
              }
            });

            deprecateModuleExportedName({
              UIRenderable: {
                newName: 'UIRenderer',
                since: '3.0.0',
                removed: true
              }
            });

            deprecateModuleExportedName({
              Renderable2D: {
                newName: 'UIRenderer',
                since: '3.6.0',
                removed: false
              }
            });

            var _dec$3, _dec2$3, _dec3$3, _class$3;
            let RenderRoot2D = exports("R", (_dec$3 = ccclass('cc.RenderRoot2D'), _dec2$3 = executionOrder(100), _dec3$3 = requireComponent(UITransform), _dec$3(_class$3 = _dec2$3(_class$3 = _dec3$3(_class$3 = disallowMultiple(_class$3 = class RenderRoot2D extends Component {
              onEnable() {
                cclegacy.director.root.batcher2D.addScreen(this);
              }
              onDisable() {
                cclegacy.director.root.batcher2D.removeScreen(this);
              }
              onDestroy() {
                cclegacy.director.root.batcher2D.removeScreen(this);
              }
            }) || _class$3) || _class$3) || _class$3) || _class$3));

            var _dec$2, _dec2$2, _dec3$2, _dec4, _class$2, _class2$1, _initializer$1, _initializer2$1;
            const _worldPos = new Vec3();
            var CanvasRenderMode;
            (function (CanvasRenderMode) {
              CanvasRenderMode[CanvasRenderMode["OVERLAY"] = 0] = "OVERLAY";
              CanvasRenderMode[CanvasRenderMode["INTERSPERSE"] = 1] = "INTERSPERSE";
            })(CanvasRenderMode || (CanvasRenderMode = {}));
            let Canvas = exports("C", (_dec$2 = ccclass('cc.Canvas'), _dec2$2 = executionOrder(100), _dec3$2 = type(Camera), _dec4 = type(Camera), _dec$2(_class$2 = _dec2$2(_class$2 = disallowMultiple(_class$2 = (_class2$1 = class Canvas extends RenderRoot2D {
              get renderMode() {
                return this._renderMode;
              }
              set renderMode(val) {
                this._renderMode = val;
                if (this._cameraComponent) {
                  this._cameraComponent.priority = this._getViewPriority();
                }
              }
              get cameraComponent() {
                return this._cameraComponent;
              }
              set cameraComponent(value) {
                if (this._cameraComponent === value) {
                  return;
                }
                this._cameraComponent = value;
                this._onResizeCamera();
              }
              get alignCanvasWithScreen() {
                return this._alignCanvasWithScreen;
              }
              set alignCanvasWithScreen(value) {
                this._alignCanvasWithScreen = value;
                this._onResizeCamera();
              }
              constructor() {
                super();
                this._cameraComponent = _initializer$1 && _initializer$1();
                this._alignCanvasWithScreen = _initializer2$1 && _initializer2$1();
                this._pos = new Vec3();
                this._renderMode = CanvasRenderMode.OVERLAY;
                this._thisOnCameraResized = this._onResizeCamera.bind(this);
              }
              __preload() {
                const widget = this.getComponent('cc.Widget');
                if (widget) {
                  widget.updateAlignment();
                }
                {
                  if (this._cameraComponent) {
                    this._cameraComponent._createCamera();
                    this._cameraComponent.node.on(CameraEvent.TARGET_TEXTURE_CHANGE, this._thisOnCameraResized);
                  }
                }
                this._onResizeCamera();
                {
                  view.on('canvas-resize', this._thisOnCameraResized, this);
                  view.on('design-resolution-changed', this._thisOnCameraResized, this);
                }
              }
              onEnable() {
                super.onEnable();
                if (this._cameraComponent) {
                  this._cameraComponent.node.on(CameraEvent.TARGET_TEXTURE_CHANGE, this._thisOnCameraResized);
                }
              }
              onDisable() {
                super.onDisable();
                if (this._cameraComponent) {
                  this._cameraComponent.node.off(CameraEvent.TARGET_TEXTURE_CHANGE, this._thisOnCameraResized);
                }
              }
              onDestroy() {
                super.onDestroy();
                view.off('canvas-resize', this._thisOnCameraResized, this);
                view.off('design-resolution-changed', this._thisOnCameraResized, this);
              }
              _onResizeCamera() {
                if (this._cameraComponent && this._alignCanvasWithScreen) {
                  if (this._cameraComponent.targetTexture) {
                    this._cameraComponent.orthoHeight = visibleRect.height / 2;
                  } else {
                    const size = screen.windowSize;
                    this._cameraComponent.orthoHeight = size.height / view.getScaleY() / 2;
                  }
                  this.node.getWorldPosition(_worldPos);
                  this._cameraComponent.node.setWorldPosition(_worldPos.x, _worldPos.y, 1000);
                }
              }
              _getViewPriority() {
                if (this._cameraComponent) {
                  var _this$cameraComponent;
                  let priority = (_this$cameraComponent = this.cameraComponent) == null ? undefined : _this$cameraComponent.priority;
                  priority = this._renderMode === CanvasRenderMode.OVERLAY ? priority | 1 << 30 : priority & -1073741825;
                  return priority;
                }
                return 0;
              }
            }, (_applyDecoratedDescriptor(_class2$1.prototype, "cameraComponent", [_dec3$2], Object.getOwnPropertyDescriptor(_class2$1.prototype, "cameraComponent"), _class2$1.prototype), _initializer$1 = applyDecoratedInitializer(_class2$1.prototype, "_cameraComponent", [_dec4], function () {
              return null;
            }), _initializer2$1 = applyDecoratedInitializer(_class2$1.prototype, "_alignCanvasWithScreen", [serializable], function () {
              return true;
            })), _class2$1)) || _class$2) || _class$2) || _class$2));
            cclegacy.Canvas = Canvas;

            var _dec$1, _dec2$1, _dec3$1, _class$1;
            let UIComponent = exports("U", (_dec$1 = ccclass('cc.UIComponent'), _dec2$1 = requireComponent(UITransform), _dec3$1 = executionOrder(110), _dec$1(_class$1 = _dec2$1(_class$1 = _dec3$1(_class$1 = disallowMultiple(_class$1 = class UIComponent extends Component {
              constructor() {
                super();
                this._lastParent = null;
                this.stencilStage = Stage.DISABLED;
              }
              __preload() {
                this.node._uiProps.uiComp = this;
              }
              onEnable() {}
              onDisable() {}
              onDestroy() {
                const uiProps = this.node._uiProps;
                if (uiProps.uiComp === this) {
                  uiProps.uiComp = null;
                }
              }
              postUpdateAssembler(render) {}
              markForUpdateRenderData(enable = true) {}
              setNodeDirty() {}
              setTextureDirty() {}
            }) || _class$1) || _class$1) || _class$1) || _class$1));

            removeProperty(UIComponent.prototype, 'UIComponent', [{
              name: '_visibility'
            }, {
              name: 'setVisibility'
            }]);
            replaceProperty(Canvas.prototype, 'Canvas.prototype', [{
              name: 'camera',
              newName: 'cameraComponent.camera',
              customGetter() {
                var _this$_cameraComponen;
                return (_this$_cameraComponen = this._cameraComponent) == null ? undefined : _this$_cameraComponen.camera;
              }
            }, {
              name: 'clearFlag',
              newName: 'cameraComponent.clearFlags',
              customGetter() {
                return this._cameraComponent ? this._cameraComponent.clearFlags : 0;
              },
              customSetter(val) {
                if (this._cameraComponent) this._cameraComponent.clearFlags = val;
              }
            }, {
              name: 'color',
              newName: 'cameraComponent.clearColor',
              customGetter() {
                return this._cameraComponent ? this._cameraComponent.clearColor : Color.BLACK;
              },
              customSetter(val) {
                if (this._cameraComponent) this._cameraComponent.clearColor = val;
              }
            }, {
              name: 'priority',
              newName: 'cameraComponent.priority',
              customGetter() {
                return this._cameraComponent ? this._cameraComponent.priority : 0;
              },
              customSetter(val) {
                if (this._cameraComponent) this._cameraComponent.priority = val;
              }
            }, {
              name: 'targetTexture',
              newName: 'cameraComponent.targetTexture',
              customGetter() {
                return this._cameraComponent ? this._cameraComponent.targetTexture : null;
              },
              customSetter(value) {
                if (this._cameraComponent) this._cameraComponent.targetTexture = value;
              }
            }, {
              name: 'visibility',
              newName: 'cameraComponent.visibility',
              customGetter() {
                return this._cameraComponent ? this._cameraComponent.visibility : 0;
              }
            }]);
            markAsWarning(UITransform.prototype, 'UITransform.prototype', [{
              name: 'priority',
              suggest: `Please use setSiblingIndex to change index of the current node in its parent's children array.`
            }]);
            cclegacy.UITransformComponent = UITransform;
            setClassAlias(UITransform, 'cc.UITransformComponent');
            setClassAlias(UIRenderer, 'cc.RenderComponent');
            cclegacy.CanvasComponent = Canvas;
            setClassAlias(Canvas, 'cc.CanvasComponent');
            cclegacy.internal.Renderable2D = UIRenderer;
            setClassAlias(UIRenderer, 'cc.Renderable2D');

            var _dec, _dec2, _dec3, _class, _class2, _initializer, _initializer2, _initializer3, _initializer4, _initializer5, _initializer6;
            var SpriteMode;
            (function (SpriteMode) {
              SpriteMode[SpriteMode["SIMPLE"] = 0] = "SIMPLE";
              SpriteMode[SpriteMode["SLICED"] = 1] = "SLICED";
              SpriteMode[SpriteMode["TILED"] = 2] = "TILED";
            })(SpriteMode || (SpriteMode = {}));
            let SpriteRenderer = exports("S", (_dec = ccclass('cc.SpriteRenderer'), _dec2 = executionOrder(100), _dec3 = type(SpriteFrame), _dec(_class = _dec2(_class = (_class2 = class SpriteRenderer extends ModelRenderer {
              constructor() {
                super();
                this._spriteFrame = _initializer && _initializer();
                this._mode = _initializer2 && _initializer2();
                this._color = _initializer3 && _initializer3();
                this._flipX = _initializer4 && _initializer4();
                this._flipY = _initializer5 && _initializer5();
                this._size = _initializer6 && _initializer6();
                this._model = null;
              }
              get spriteFrame() {
                return this._spriteFrame;
              }
              set spriteFrame(value) {
                if (this._spriteFrame === value) {
                  return;
                }
                this._spriteFrame;
                this._spriteFrame = value;
                if (this._spriteFrame) {
                  this._spriteFrame.ensureMeshData();
                  const mesh = this._spriteFrame.mesh;
                  mesh.initialize();
                }
                this._updateModels();
                if (this.enabledInHierarchy) {
                  this._attachToScene();
                }
              }
              get model() {
                return this._model;
              }
              onLoad() {
                if (this._spriteFrame) {
                  if (!this._spriteFrame.mesh) {
                    this._spriteFrame.ensureMeshData();
                  }
                  this._spriteFrame.mesh.initialize();
                }
                this._updateModels();
              }
              onRestore() {
                this._updateModels();
                if (this.enabledInHierarchy) {
                  this._attachToScene();
                }
              }
              onEnable() {
                super.onEnable();
                if (!this._model) {
                  this._updateModels();
                }
                this._attachToScene();
              }
              onDisable() {
                if (this._model) {
                  this._detachFromScene();
                }
              }
              onDestroy() {
                if (this._model) {
                  cclegacy.director.root.destroyModel(this._model);
                  this._model = null;
                  this._models.length = 0;
                }
              }
              _updateModels() {
                if (!this._spriteFrame) {
                  return;
                }
                const model = this._model;
                if (model) {
                  model.destroy();
                  model.initialize();
                  model.node = model.transform = this.node;
                } else {
                  this._createModel();
                }
                if (this._model) {
                  const mesh = this._spriteFrame.mesh;
                  this._model.createBoundingShape(mesh.struct.minPosition, mesh.struct.maxPosition);
                  this._updateModelParams();
                  this._onUpdateLocalDescriptorSet();
                }
              }
              _createModel() {
                const model = this._model = cclegacy.director.root.createModel(Model);
                model.visFlags = this.visibility;
                model.node = model.transform = this.node;
                this._models.length = 0;
                this._models.push(this._model);
              }
              _updateModelParams() {
                if (!this._spriteFrame || !this._model) {
                  return;
                }
                this._spriteFrame.ensureMeshData();
                const mesh = this._spriteFrame.mesh;
                this.node.hasChangedFlags |= TransformBit.POSITION;
                this._model.transform.hasChangedFlags |= TransformBit.POSITION;
                const renderingMesh = mesh ? mesh.renderingSubMeshes : null;
                if (renderingMesh) {
                  const meshCount = renderingMesh.length;
                  for (let i = 0; i < meshCount; ++i) {
                    let material = this.getRenderMaterial(i);
                    if (material && !material.isValid) {
                      material = null;
                    }
                    const subMeshData = renderingMesh[i];
                    if (subMeshData) {
                      this._model.initSubModel(i, subMeshData, material || this._getBuiltinMaterial());
                    }
                  }
                }
                this._model.enabled = true;
              }
              _getBuiltinMaterial() {
                return builtinResMgr.get('missing-material');
              }
              _onMaterialModified(idx, material) {
                super._onMaterialModified(idx, material);
                if (!this._spriteFrame || !this._model || !this._model.inited) {
                  return;
                }
                this._onRebuildPSO(idx, material || this._getBuiltinMaterial());
              }
              _onRebuildPSO(idx, material) {
                if (!this._model || !this._model.inited) {
                  return;
                }
                this._model.setSubModelMaterial(idx, material);
                this._onUpdateLocalDescriptorSet();
              }
              _onUpdateLocalDescriptorSet() {
                if (!this._spriteFrame || !this._model || !this._model.inited) {
                  return;
                }
                const texture = this._spriteFrame.getGFXTexture();
                const sampler = this._spriteFrame.getGFXSampler();
                const subModels = this._model.subModels;
                const binding = ModelLocalBindings.SAMPLER_SPRITE;
                for (let i = 0; i < subModels.length; i++) {
                  const {
                    descriptorSet
                  } = subModels[i];
                  descriptorSet.bindTexture(binding, texture);
                  descriptorSet.bindSampler(binding, sampler);
                  descriptorSet.update();
                }
              }
              _attachToScene() {
                if (!this.node.scene || !this._model) {
                  return;
                }
                const renderScene = this._getRenderScene();
                if (this._model.scene !== null) {
                  this._detachFromScene();
                }
                renderScene.addModel(this._model);
              }
              _detachFromScene() {
                if (this._model && this._model.scene) {
                  this._model.scene.removeModel(this._model);
                }
              }
            }, (_applyDecoratedDescriptor(_class2.prototype, "spriteFrame", [_dec3], Object.getOwnPropertyDescriptor(_class2.prototype, "spriteFrame"), _class2.prototype), _initializer = applyDecoratedInitializer(_class2.prototype, "_spriteFrame", [serializable], function () {
              return null;
            }), _initializer2 = applyDecoratedInitializer(_class2.prototype, "_mode", [serializable], function () {
              return SpriteMode.SIMPLE;
            }), _initializer3 = applyDecoratedInitializer(_class2.prototype, "_color", [serializable], function () {
              return Color.WHITE.clone();
            }), _initializer4 = applyDecoratedInitializer(_class2.prototype, "_flipX", [serializable], function () {
              return false;
            }), _initializer5 = applyDecoratedInitializer(_class2.prototype, "_flipY", [serializable], function () {
              return false;
            }), _initializer6 = applyDecoratedInitializer(_class2.prototype, "_size", [serializable], function () {
              return new Vec2();
            })), _class2)) || _class) || _class));

        })
    };
}));
