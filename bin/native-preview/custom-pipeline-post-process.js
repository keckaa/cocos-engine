System.register(['./index.jsb-Buh19jXX.js', './global-exports-h5aS7I8G.js', './prefab-CPcDRscV.js', './index.jsb-D91V585t.js', './deprecated-DSPG3jOD.js', './index-DuJlV67f.js', './define-BElxFVlb.js', './system-info-DPlhJ1GK.js', './device-DYzS-TSw.js', './rendering-sub-mesh.jsb-DBGdHOi2.js', './asset.jsb-BaKWAoNp.js', './builtin-res-mgr.jsb-DI_DxWAn.js', './node-event-bdeBGzxc.js', './scene-asset.jsb-DPwy4RPu.js', './render-texture.jsb-BSaEQkqH.js', './deprecated-DBFjT-9T.js', './director-C7LA2CyA.js', './layers-YjzJ_euR.js', './find-DruSecV1.js', './camera-component-CNk0vynr.js', './deprecated-DS59_Yaw.js', './model-renderer-DZX4Dbig.js', './renderer-D6GBU838.js', './asset-enum-TZuqglRl.js', './zlib.min-S4zJeyMC.js', './touch-DooqNo90.js', './decorators-slbsje9p.js', './pipeline-sub-state.jsb-BJuV4LAv.js', './index.jsb-D7uXUWox.js'], (function (exports) {
    'use strict';
    var ResourceResidency, QueueHint, SceneFlags, LightInfo, setCustomPipeline, cclegacy, SkyBoxFlagValue, Material, ShadowType$1, FOG_TYPE_NONE, CameraProjection, CSMLevel, ShadowType, AABB, Sphere, intersect, Vec4, ccclass, requireComponent, disallowMultiple, applyDecoratedInitializer, property, serializable, Vec2, Mat4, type, clamp, Vec3, v3, toRadian, RecyclePool, supportsR32FloatTexture, supportsRGBA16HalfFloatTexture, macro, warn, CCFloat, CCBoolean, CCInteger, warnID, Rect, Format, Viewport, LoadOp, StoreOp, Color, ClearFlagBit, SamplerInfo, Filter, Address, builtinResMgr, Texture2D, ImageAsset, Component, _applyDecoratedDescriptor, RenderTexture, game, director, PipelineEventType, PostProcess, Camera, MaterialInstance, PixelFormat, TextureFilter, WrapMode;
    return {
        setters: [function (module) {
            ResourceResidency = module.k;
            QueueHint = module.Q;
            SceneFlags = module.S;
            LightInfo = module.L;
            setCustomPipeline = module.W;
        }, function (module) {
            cclegacy = module.c;
        }, function (module) {
            SkyBoxFlagValue = module.S;
            Material = module.M;
            ShadowType$1 = module.W;
            FOG_TYPE_NONE = module.F;
            CameraProjection = module.C;
        }, null, function (module) {
            CSMLevel = module.z;
            ShadowType = module.S;
        }, function (module) {
            AABB = module.a1;
            Sphere = module.a8;
            intersect = module.I;
            Vec4 = module.U;
            ccclass = module.c;
            requireComponent = module.r;
            disallowMultiple = module.d;
            applyDecoratedInitializer = module.a;
            property = module.p;
            serializable = module.s;
            Vec2 = module.V;
            Mat4 = module.M;
            type = module.t;
            clamp = module.b;
            Vec3 = module.g;
            v3 = module.L;
            toRadian = module.B;
        }, function (module) {
            RecyclePool = module.R;
            supportsR32FloatTexture = module.s;
            supportsRGBA16HalfFloatTexture = module.c;
        }, function (module) {
            macro = module.y;
            warn = module.e;
            CCFloat = module.D;
            CCBoolean = module.C;
            CCInteger = module.G;
            warnID = module.w;
        }, function (module) {
            Rect = module.W;
            Format = module.F;
            Viewport = module.b2;
            LoadOp = module.av;
            StoreOp = module.aP;
            Color = module.j;
            ClearFlagBit = module.m;
            SamplerInfo = module.Q;
            Filter = module.k;
            Address = module.A;
        }, null, null, function (module) {
            builtinResMgr = module.b;
            Texture2D = module.T;
            ImageAsset = module.I;
        }, function (module) {
            Component = module.C;
            _applyDecoratedDescriptor = module._;
        }, null, function (module) {
            RenderTexture = module.R;
        }, function (module) {
            game = module.g;
        }, function (module) {
            director = module.d;
            PipelineEventType = module.P;
        }, null, null, function (module) {
            PostProcess = module.P;
            Camera = module.C;
        }, null, null, function (module) {
            MaterialInstance = module.M;
        }, function (module) {
            PixelFormat = module.P;
            TextureFilter = module.T;
            WrapMode = module.W;
        }, null, null, null, null, null],
        execute: (function () {

            let LightType;
            (function (LightType) {
              LightType[LightType["DIRECTIONAL"] = 0] = "DIRECTIONAL";
              LightType[LightType["SPHERE"] = 1] = "SPHERE";
              LightType[LightType["SPOT"] = 2] = "SPOT";
              LightType[LightType["POINT"] = 3] = "POINT";
              LightType[LightType["RANGED_DIRECTIONAL"] = 4] = "RANGED_DIRECTIONAL";
              LightType[LightType["UNKNOWN"] = 5] = "UNKNOWN";
            })(LightType || (LightType = {}));

            const _rangedDirLightBoundingBox = new AABB(0.0, 0.0, 0.0, 0.5, 0.5, 0.5);
            const _tmpBoundingBox = new AABB();
            let AntiAliasing;
            (function (AntiAliasing) {
              AntiAliasing[AntiAliasing["NONE"] = 0] = "NONE";
              AntiAliasing[AntiAliasing["FXAA"] = 1] = "FXAA";
              AntiAliasing[AntiAliasing["FXAAHQ"] = 2] = "FXAAHQ";
            })(AntiAliasing || (AntiAliasing = {}));
            function validPunctualLightsCulling(pipeline, camera) {
              const sceneData = pipeline.pipelineSceneData;
              const validPunctualLights = sceneData.validPunctualLights;
              validPunctualLights.length = 0;
              const _sphere = Sphere.create(0, 0, 0, 1);
              const {
                spotLights
              } = camera.scene;
              const disableLightmap = camera.node.scene.globals.disableLightmap;
              for (let i = 0; i < spotLights.length; i++) {
                const light = spotLights[i];
                if (light.baked && !disableLightmap) {
                  continue;
                }
                Sphere.set(_sphere, light.position.x, light.position.y, light.position.z, light.range);
                if (intersect.sphereFrustum(_sphere, camera.frustum)) {
                  validPunctualLights.push(light);
                }
              }
              const {
                sphereLights
              } = camera.scene;
              for (let i = 0; i < sphereLights.length; i++) {
                const light = sphereLights[i];
                if (light.baked && !disableLightmap) {
                  continue;
                }
                Sphere.set(_sphere, light.position.x, light.position.y, light.position.z, light.range);
                if (intersect.sphereFrustum(_sphere, camera.frustum)) {
                  validPunctualLights.push(light);
                }
              }
              const {
                pointLights
              } = camera.scene;
              for (let i = 0; i < pointLights.length; i++) {
                const light = pointLights[i];
                if (light.baked) {
                  continue;
                }
                Sphere.set(_sphere, light.position.x, light.position.y, light.position.z, light.range);
                if (intersect.sphereFrustum(_sphere, camera.frustum)) {
                  validPunctualLights.push(light);
                }
              }
              const {
                rangedDirLights
              } = camera.scene;
              for (let i = 0; i < rangedDirLights.length; i++) {
                const light = rangedDirLights[i];
                AABB.transform(_tmpBoundingBox, _rangedDirLightBoundingBox, light.node.getWorldMatrix());
                if (intersect.aabbFrustum(_tmpBoundingBox, camera.frustum)) {
                  validPunctualLights.push(light);
                }
              }
              sceneData.validPunctualLights = validPunctualLights;
            }
            function getCameraUniqueID(camera) {
              return camera.cameraId;
            }
            function getRenderArea(camera, width, height, light = null, level = 0, out = undefined) {
              out = out || new Rect();
              const vp = camera ? camera.viewport : new Rect(0, 0, 1, 1);
              const w = width;
              const h = height;
              out.x = vp.x * w;
              out.y = vp.y * h;
              out.width = vp.width * w;
              out.height = vp.height * h;
              if (light) {
                switch (light.type) {
                  case LightType.DIRECTIONAL:
                    {
                      const mainLight = light;
                      if (mainLight.shadowFixedArea || mainLight.csmLevel === CSMLevel.LEVEL_1) {
                        out.x = 0;
                        out.y = 0;
                        out.width = w;
                        out.height = h;
                      } else {
                        const screenSpaceSignY = cclegacy.director.root.device.capabilities.screenSpaceSignY;
                        out.x = level % 2 * 0.5 * w;
                        if (screenSpaceSignY > 0) {
                          out.y = (1 - Math.floor(level / 2)) * 0.5 * h;
                        } else {
                          out.y = Math.floor(level / 2) * 0.5 * h;
                        }
                        out.width = 0.5 * w;
                        out.height = 0.5 * h;
                      }
                      break;
                    }
                  case LightType.SPOT:
                    {
                      out.x = 0;
                      out.y = 0;
                      out.width = w;
                      out.height = h;
                      break;
                    }
                }
              }
              return out;
            }
            let shadowPass;
            function buildShadowPass(passName, ppl, camera, light, level, width, height) {
              const fboW = width;
              const fboH = height;
              const area = getRenderArea(camera, width, height, light, level);
              width = area.width;
              height = area.height;
              const device = ppl.device;
              const shadowMapName = passName;
              if (!ppl.containsResource(shadowMapName)) {
                const format = supportsR32FloatTexture(device) ? Format.R32F : Format.RGBA8;
                ppl.addRenderTarget(shadowMapName, format, fboW, fboH, ResourceResidency.MANAGED);
                ppl.addDepthStencil(`${shadowMapName}Depth`, Format.DEPTH_STENCIL, fboW, fboH, ResourceResidency.MANAGED);
              }
              ppl.updateRenderTarget(shadowMapName, fboW, fboH);
              ppl.updateDepthStencil(`${shadowMapName}Depth`, fboW, fboH);
              if (!level) {
                shadowPass = ppl.addRenderPass(width, height, 'default');
                shadowPass.name = passName;
                shadowPass.setViewport(new Viewport(0, 0, fboW, fboH));
                shadowPass.addRenderTarget(shadowMapName, LoadOp.CLEAR, StoreOp.STORE, new Color(1, 1, 1, camera.clearColor.w));
                shadowPass.addDepthStencil(`${shadowMapName}Depth`, LoadOp.CLEAR, StoreOp.DISCARD, camera.clearDepth, camera.clearStencil, ClearFlagBit.DEPTH_STENCIL);
              }
              const queue = shadowPass.addQueue(QueueHint.RENDER_OPAQUE, 'shadow-caster');
              queue.addScene(camera, SceneFlags.SHADOW_CASTER | SceneFlags.OPAQUE_OBJECT | SceneFlags.MASK).useLightFrustum(light, light.type !== LightType.DIRECTIONAL ? 0 : level);
              queue.setViewport(new Viewport(area.x, area.y, area.width, area.height));
            }
            class ShadowInfo {
              constructor() {
                this.shadowEnabled = false;
                this.mainLightShadowNames = [];
                this.spotLightShadowNames = [];
                this.validLights = [];
              }
              reset() {
                this.shadowEnabled = false;
                this.mainLightShadowNames.length = 0;
                this.spotLightShadowNames.length = 0;
                this.validLights.length = 0;
              }
            }
            function buildShadowPasses(cameraName, camera, ppl) {
              validPunctualLightsCulling(ppl, camera);
              const pipeline = ppl;
              const shadow = pipeline.pipelineSceneData.shadows;
              const validPunctualLights = ppl.pipelineSceneData.validPunctualLights;
              shadowInfo.reset();
              const shadows = ppl.pipelineSceneData.shadows;
              if (!shadow.enabled || shadow.type !== ShadowType.ShadowMap) {
                return shadowInfo;
              }
              shadowInfo.shadowEnabled = true;
              let n = 0;
              let m = 0;
              for (; n < shadow.maxReceived && m < validPunctualLights.length;) {
                const light = validPunctualLights[m];
                if (light.type === LightType.SPOT) {
                  const spotLight = light;
                  if (spotLight.shadowEnabled) {
                    shadowInfo.validLights.push(light);
                    n++;
                  }
                }
                m++;
              }
              const {
                mainLight
              } = camera.scene;
              const mapWidth = shadows.size.x;
              const mapHeight = shadows.size.y;
              if (mainLight && mainLight.shadowEnabled) {
                shadowInfo.mainLightShadowNames[0] = `MainLightShadow${cameraName}`;
                if (mainLight.shadowFixedArea) {
                  buildShadowPass(shadowInfo.mainLightShadowNames[0], ppl, camera, mainLight, 0, mapWidth, mapHeight);
                } else {
                  const csmLevel = pipeline.pipelineSceneData.csmSupported ? mainLight.csmLevel : 1;
                  shadowInfo.mainLightShadowNames[0] = `MainLightShadow${cameraName}`;
                  for (let i = 0; i < csmLevel; i++) {
                    buildShadowPass(shadowInfo.mainLightShadowNames[0], ppl, camera, mainLight, i, mapWidth, mapHeight);
                  }
                }
              }
              for (let l = 0; l < shadowInfo.validLights.length; l++) {
                const light = shadowInfo.validLights[l];
                const passName = `SpotLightShadow${l.toString()}${cameraName}`;
                shadowInfo.spotLightShadowNames[l] = passName;
                buildShadowPass(passName, ppl, camera, light, 0, mapWidth, mapHeight);
              }
              return shadowInfo;
            }
            const shadowInfo = new ShadowInfo();
            class RenderPassMergeInfo {
              constructor(combineHash = 0, needBeginRP = true, needEndRP = true) {
                this.combineHash = combineHash;
                this.needBeginRP = needBeginRP;
                this.needEndRP = needEndRP;
              }
              init(combineHash, needBeginRP = true, needEndRP = true) {
                this.combineHash = combineHash;
                this.needBeginRP = needBeginRP;
                this.needEndRP = needEndRP;
              }
            }
            new RecyclePool(() => new RenderPassMergeInfo(), 16);

            const sphere = Sphere.create(0, 0, 0, 1);
            const boundingBox = new AABB();
            const rangedDirLightBoundingBox = new AABB(0.0, 0.0, 0.0, 0.5, 0.5, 0.5);
            class PassContext {
              constructor() {
                this.clearFlag = ClearFlagBit.COLOR;
                this.clearColor = new Color();
                this.clearDepthColor = new Color();
                this.ppl = undefined;
                this.camera = undefined;
                this.material = undefined;
                this.pass = undefined;
                this.rasterWidth = 0;
                this.rasterHeight = 0;
                this.layoutName = '';
                this.shadingScale = 1;
                this.viewport = new Rect();
                this.passViewport = new Rect();
                this.passPathName = '';
                this.passVersion = 0;
                this.isFinalCamera = false;
                this.isFinalPass = false;
                this.depthSlotName = '';
                this.shadowPass = undefined;
                this.forwardPass = undefined;
                this.postProcess = undefined;
                this.maxSpotLights = 0xFFFFFFFF;
                this.maxSphereLights = 0xFFFFFFFF;
                this.maxPointLights = 0xFFFFFFFF;
                this.maxRangedDirLights = 0xFFFFFFFF;
              }
              setClearFlag(clearFlag) {
                this.clearFlag = clearFlag;
                return this;
              }
              setClearColor(x, y, z, w) {
                Vec4.set(this.clearColor, x, y, z, w);
                return this;
              }
              setClearDepthColor(x, y, z, w) {
                Vec4.set(this.clearDepthColor, x, y, z, w);
                return this;
              }
              version() {
                {
                  this.passPathName += `_${this.pass.name}_${this.layoutName}`;
                  this.pass.setVersion(this.passPathName, this.passVersion);
                }
                return this;
              }
              clearBlack() {
                this.clearFlag = ClearFlagBit.COLOR;
                Vec4.set(passContext.clearColor, 0, 0, 0, 1);
              }
              addRenderPass(layoutName, passName) {
                const passViewport = this.passViewport;
                const pass = this.ppl.addRenderPass(passViewport.width, passViewport.height, layoutName);
                pass.name = passName;
                this.pass = pass;
                this.layoutName = layoutName;
                this.rasterWidth = passViewport.width;
                this.rasterHeight = passViewport.height;
                pass.setViewport(new Viewport(passViewport.x, passViewport.y, passViewport.width, passViewport.height));
                return this;
              }
              addSceneLights(queue, camera, flags = SceneFlags.BLEND) {
                if (this.maxPointLights === 0 && this.maxSphereLights === 0 && this.maxSpotLights === 0 && this.maxRangedDirLights === 0) {
                  return;
                }
                const scene = camera.scene;
                const spotLights = scene.spotLights;
                const sphereLights = scene.sphereLights;
                const pointLights = scene.pointLights;
                const rangedDirLights = scene.rangedDirLights;
                const numSpotLights = Math.min(spotLights.length, this.maxSpotLights);
                const numSphereLights = Math.min(sphereLights.length, this.maxSphereLights);
                const numPointLights = Math.min(pointLights.length, this.maxPointLights);
                const numRangedDirLights = Math.min(rangedDirLights.length, this.maxRangedDirLights);
                for (let i = 0; i < numSpotLights; i++) {
                  const light = spotLights[i];
                  if (light.baked) {
                    continue;
                  }
                  Sphere.set(sphere, light.position.x, light.position.y, light.position.z, light.range);
                  if (intersect.sphereFrustum(sphere, camera.frustum)) {
                    queue.addSceneOfCamera(camera, new LightInfo(light), flags);
                  }
                }
                for (let i = 0; i < numSphereLights; i++) {
                  const light = sphereLights[i];
                  if (light.baked) {
                    continue;
                  }
                  Sphere.set(sphere, light.position.x, light.position.y, light.position.z, light.range);
                  if (intersect.sphereFrustum(sphere, camera.frustum)) {
                    queue.addSceneOfCamera(camera, new LightInfo(light), flags);
                  }
                }
                for (let i = 0; i < numPointLights; i++) {
                  const light = pointLights[i];
                  if (light.baked) {
                    continue;
                  }
                  Sphere.set(sphere, light.position.x, light.position.y, light.position.z, light.range);
                  if (intersect.sphereFrustum(sphere, camera.frustum)) {
                    queue.addSceneOfCamera(camera, new LightInfo(light), flags);
                  }
                }
                for (let i = 0; i < numRangedDirLights; i++) {
                  const light = rangedDirLights[i];
                  AABB.transform(boundingBox, rangedDirLightBoundingBox, light.node.getWorldMatrix());
                  if (intersect.aabbFrustum(boundingBox, camera.frustum)) {
                    queue.addSceneOfCamera(camera, new LightInfo(light), flags);
                  }
                }
              }
              updateViewPort() {
                const camera = this.camera;
                if (!camera) {
                  return;
                }
                let shadingScale = 1;
                if (this.postProcess && (true)) {
                  shadingScale *= this.postProcess.shadingScale;
                }
                this.shadingScale = shadingScale;
                const area = getRenderArea(camera, camera.window.width * shadingScale, camera.window.height * shadingScale, null, 0, this.viewport);
                area.width = Math.floor(area.width);
                area.height = Math.floor(area.height);
              }
              updatePassViewPort(shadingScale = 1, offsetScale = 0) {
                this.passViewport.width = this.viewport.width * shadingScale;
                this.passViewport.height = this.viewport.height * shadingScale;
                this.passViewport.x = this.viewport.x * offsetScale;
                this.passViewport.y = this.viewport.y * offsetScale;
                return this;
              }
              addRasterView(name, format, offscreen = true, residency = ResourceResidency.MANAGED) {
                const ppl = this.ppl;
                const camera = this.camera;
                const pass = this.pass;
                if (!ppl || !camera || !pass) {
                  return this;
                }
                if (!ppl.containsResource(name)) {
                  if (format === Format.DEPTH_STENCIL) {
                    ppl.addDepthStencil(name, format, this.rasterWidth, this.rasterHeight, ResourceResidency.MANAGED);
                  } else if (offscreen) {
                    ppl.addRenderTarget(name, format, this.rasterWidth, this.rasterHeight, residency || ResourceResidency.MANAGED);
                  } else {
                    ppl.addRenderWindow(name, format, this.rasterWidth, this.rasterHeight, camera.window);
                  }
                }
                if (format !== Format.DEPTH_STENCIL) {
                  if (!offscreen) {
                    ppl.updateRenderWindow(name, camera.window);
                  } else {
                    ppl.updateRenderTarget(name, this.rasterWidth, this.rasterHeight);
                  }
                } else {
                  ppl.updateDepthStencil(name, this.rasterWidth, this.rasterHeight);
                }
                if (format === Format.DEPTH_STENCIL) {
                  const clearFlag = this.clearFlag & ClearFlagBit.DEPTH_STENCIL;
                  let loadOp = LoadOp.CLEAR;
                  if (clearFlag === ClearFlagBit.NONE) {
                    loadOp = LoadOp.LOAD;
                  }
                  pass.addDepthStencil(name, loadOp, StoreOp.STORE, this.clearDepthColor.x, this.clearDepthColor.y, clearFlag);
                } else {
                  const clearColor = new Color();
                  clearColor.copy(this.clearColor);
                  const clearFlag = this.clearFlag & ClearFlagBit.COLOR;
                  let loadOp = LoadOp.CLEAR;
                  if (clearFlag === ClearFlagBit.NONE && !(this.clearFlag & SkyBoxFlagValue.VALUE)) {
                    loadOp = LoadOp.LOAD;
                  } else if (this.clearFlag & SkyBoxFlagValue.VALUE) {
                    clearColor.set(0, 0, 0, 1);
                  }
                  pass.addRenderTarget(name, loadOp, StoreOp.STORE, clearColor);
                }
                return this;
              }
              setPassInput(inputName, shaderName) {
                if (this.ppl.containsResource(inputName)) {
                  this.pass.addTexture(inputName, shaderName);
                }
                return this;
              }
              blitScreen(passIdx = 0) {
                this.pass.addQueue(QueueHint.RENDER_TRANSPARENT).addCameraQuad(this.camera, this.material, passIdx, SceneFlags.NONE);
                return this;
              }
            }
            const passContext = new PassContext();

            let _BasePassID = 0;
            let _pointSampler = null;
            const _samplerPointInfo = new SamplerInfo(Filter.POINT, Filter.POINT, Filter.NONE, Address.CLAMP, Address.CLAMP, Address.CLAMP);
            function getRTFormatBeforeToneMapping(ppl) {
              const useFloatOutput = ppl.getMacroBool('CC_USE_FLOAT_OUTPUT');
              return ppl.pipelineSceneData.isHDR && useFloatOutput && supportsRGBA16HalfFloatTexture(ppl.device) ? Format.RGBA16F : Format.RGBA8;
            }
            function forceEnableFloatOutput(ppl) {
              let enabled = ppl.getMacroBool('CC_USE_FLOAT_OUTPUT');
              if (ppl.pipelineSceneData.isHDR && !enabled) {
                const supportFloatOutput = supportsRGBA16HalfFloatTexture(ppl.device);
                ppl.setMacroBool('CC_USE_FLOAT_OUTPUT', supportFloatOutput);
                macro.ENABLE_FLOAT_OUTPUT = supportFloatOutput;
                enabled = supportFloatOutput;
              }
              return enabled;
            }
            function disablePostProcessForDebugView() {
              const debugView = cclegacy.director.root.debugView;
              return debugView.singleMode > 0;
            }
            function getShadowMapSampler() {
              if (!_pointSampler) {
                const director = cclegacy.director;
                const pipeline = director.root.pipeline;
                const device = pipeline.device;
                _pointSampler = device.getSampler(_samplerPointInfo);
              }
              return _pointSampler || undefined;
            }
            class BasePass {
              constructor() {
                this.name = undefined;
                this.effectName = 'pipeline/post-process/blit-screen';
                this._id = 0;
                this.context = passContext;
                this.getCameraUniqueID = getCameraUniqueID;
                this._material = undefined;
                this.enable = true;
                this.outputNames = [];
                this.lastPass = undefined;
                this.enableInAllEditorCamera = false;
                this._id = _BasePassID++;
              }
              get material() {
                const effectReloaded = false;
                if (!this._material || effectReloaded) {
                  const mat = new Material();
                  mat._uuid = `${this.name}-${this.effectName}-material`;
                  mat.initialize({
                    effectName: this.effectName
                  });
                  this._material = mat;
                }
                let material;
                return material || this._material;
              }
              slotName(camera, index = 0) {
                const name = this.outputNames[index] + this.name;
                return `${name}_${this._id}_${getCameraUniqueID(camera)}`;
              }
              checkEnable(camera) {
                return this.enable;
              }
              renderProfiler(camera) {
                if (passContext.isFinalCamera && true) {
                  passContext.pass.showStatistics = true;
                }
              }
            }

            class ForwardFinalPass extends BasePass {
              constructor(...args) {
                super(...args);
                this.name = 'ForwardFinalPass';
                this.outputNames = ['ForwardFinalColor'];
                this.enableInAllEditorCamera = true;
              }
              render(camera, ppl) {
                if (!this.lastPass) {
                  return;
                }
                passContext.clearFlag = camera.clearFlag & ClearFlagBit.COLOR | camera.clearFlag & SkyBoxFlagValue.VALUE;
                Vec4.set(passContext.clearColor, camera.clearColor.x, camera.clearColor.y, camera.clearColor.z, camera.clearColor.w);
                passContext.material = this.material;
                const cameraID = getCameraUniqueID(camera);
                const input0 = this.lastPass.slotName(camera, 0);
                const slot0 = this.slotName(camera, 0);
                const isOffScreen = false;
                const fb = camera.window.framebuffer;
                const ct = fb && fb.colorTextures[0];
                const format = ct ? ct.format : Format.RGBA8;
                const shadingScale = passContext.shadingScale;
                passContext.updatePassViewPort(1 / shadingScale, 1 / shadingScale).addRenderPass('post-process', `${this.name}${cameraID}`).setPassInput(input0, 'inputTexture').addRasterView(slot0, format, isOffScreen).blitScreen(0);
                this.renderProfiler(camera);
              }
            }

            class ForwardPass extends BasePass {
              constructor(...args) {
                super(...args);
                this.name = 'ForwardPass';
                this.outputNames = ['ForwardColor', 'ForwardDS'];
                this.enableInAllEditorCamera = true;
                this.depthBufferShadingScale = 1;
              }
              calcDepthSlot(camera) {
                const depthSlotName = !!passContext.depthSlotName;
                let canUsePrevDepth = !(camera.clearFlag & ClearFlagBit.DEPTH_STENCIL);
                canUsePrevDepth = canUsePrevDepth && passContext.shadingScale === this.depthBufferShadingScale;
                if (canUsePrevDepth) {
                  if (!depthSlotName) passContext.depthSlotName = super.slotName(camera, 1);
                  return;
                }
                this.depthBufferShadingScale = passContext.shadingScale;
                passContext.depthSlotName = super.slotName(camera, 1);
              }
              slotName(camera, index = 0) {
                if (index === 1) {
                  return passContext.depthSlotName;
                }
                return super.slotName(camera, index);
              }
              render(camera, ppl) {
                var _camera$scene;
                passContext.clearFlag = ClearFlagBit.COLOR | camera.clearFlag & ClearFlagBit.DEPTH_STENCIL | camera.clearFlag & SkyBoxFlagValue.VALUE;
                Vec4.set(passContext.clearColor, 0, 0, 0, 0);
                Vec4.set(passContext.clearDepthColor, camera.clearDepth, camera.clearStencil, 0, 0);
                this.calcDepthSlot(camera);
                const slot0 = this.slotName(camera, 0);
                const slot1 = this.slotName(camera, 1);
                const cameraID = getCameraUniqueID(camera);
                const isOffScreen = true;
                passContext.updatePassViewPort().addRenderPass('default', `${this.name}_${cameraID}`).addRasterView(slot0, getRTFormatBeforeToneMapping(ppl), isOffScreen).addRasterView(slot1, Format.DEPTH_STENCIL, isOffScreen).version();
                const pass = passContext.pass;
                const shadowPass = passContext.shadowPass;
                if (shadowPass) {
                  for (const dirShadowName of shadowPass.mainLightShadows) {
                    if (ppl.containsResource(dirShadowName)) {
                      pass.addTexture(dirShadowName, 'cc_shadowMap', getShadowMapSampler());
                    }
                  }
                  for (const spotShadowName of shadowPass.spotLightShadows) {
                    if (ppl.containsResource(spotShadowName)) {
                      pass.addTexture(spotShadowName, 'cc_spotShadowMap', getShadowMapSampler());
                    }
                  }
                }
                const forwardQueue = pass.addQueue(QueueHint.RENDER_OPAQUE);
                forwardQueue.addSceneOfCamera(camera, new LightInfo(), SceneFlags.OPAQUE_OBJECT | SceneFlags.CUTOUT_OBJECT | SceneFlags.GEOMETRY);
                const forwardAddQueue = pass.addQueue(QueueHint.RENDER_TRANSPARENT, 'forward-add');
                passContext.addSceneLights(forwardAddQueue, camera);
                const shadowInfo = ppl.pipelineSceneData.shadows;
                if ((_camera$scene = camera.scene) != null && _camera$scene.mainLight && shadowInfo.enabled && shadowInfo.type === ShadowType$1.Planar) {
                  var _camera$scene2;
                  pass.addQueue(QueueHint.RENDER_TRANSPARENT, 'planar-shadow').addSceneOfCamera(camera, new LightInfo((_camera$scene2 = camera.scene) == null ? undefined : _camera$scene2.mainLight), SceneFlags.TRANSPARENT_OBJECT | SceneFlags.SHADOW_CASTER | SceneFlags.GEOMETRY);
                }
                passContext.forwardPass = this;
              }
            }

            var _dec$9, _dec2$7, _class$9;
            let PostProcessSetting = (_dec$9 = ccclass('cc.PostProcessSetting'), _dec2$7 = requireComponent(PostProcess), _dec$9(_class$9 = _dec2$7(_class$9 = class PostProcessSetting extends Component {
              onEnable() {
                const pp = this.getComponent(PostProcess);
                pp == null ? undefined : pp.addSetting(this);
              }
              onDisable() {
                const pp = this.getComponent(PostProcess);
                pp == null ? undefined : pp.removeSetting(this);
              }
            }) || _class$9) || _class$9);

            var _dec$8, _class$8, _class2$7, _initializer$7, _initializer2$5;
            let TAA = (_dec$8 = ccclass('cc.TAA'), _dec$8(_class$8 = disallowMultiple(_class$8 = (_class2$7 = class TAA extends PostProcessSetting {
              constructor(...args) {
                super(...args);
                this._sampleScale = _initializer$7 && _initializer$7();
                this._feedback = _initializer2$5 && _initializer2$5();
              }
              get sampleScale() {
                return this._sampleScale;
              }
              set sampleScale(v) {
                this._sampleScale = v;
              }
              get feedback() {
                return this._feedback;
              }
              set feedback(v) {
                this._feedback = v;
              }
            }, (_initializer$7 = applyDecoratedInitializer(_class2$7.prototype, "_sampleScale", [serializable], function () {
              return 1;
            }), _applyDecoratedDescriptor(_class2$7.prototype, "sampleScale", [property], Object.getOwnPropertyDescriptor(_class2$7.prototype, "sampleScale"), _class2$7.prototype), _initializer2$5 = applyDecoratedInitializer(_class2$7.prototype, "_feedback", [serializable], function () {
              return 0.95;
            }), _applyDecoratedDescriptor(_class2$7.prototype, "feedback", [property], Object.getOwnPropertyDescriptor(_class2$7.prototype, "feedback"), _class2$7.prototype)), _class2$7)) || _class$8) || _class$8);

            var _dec$7, _dec2$6, _class$7, _class2$6, _initializer$6;
            let TAAMask = (_dec$7 = ccclass('TAAMask'), _dec2$6 = property(Camera), _dec$7(_class$7 = (_class2$6 = class TAAMask extends Component {
              constructor(...args) {
                super(...args);
                this.maskCamera = _initializer$6 && _initializer$6();
                this._mask = undefined;
              }
              get mask() {
                if (!this.maskCamera || !this.maskCamera.enabledInHierarchy) {
                  return undefined;
                }
                if (!this.enabledInHierarchy) {
                  return undefined;
                }
                return this._mask;
              }
              start() {
                if (!this.maskCamera) {
                  warn('Can not find a Camera for TAAMask');
                  return;
                }
                const tex = new RenderTexture();
                tex.reset({
                  width: game.canvas.width,
                  height: game.canvas.height
                });
                this._mask = tex;
                this.maskCamera.targetTexture = tex;
              }
            }, (_initializer$6 = applyDecoratedInitializer(_class2$6.prototype, "maskCamera", [_dec2$6], null)), _class2$6)) || _class$7);

            function getSetting(settingClass) {
              const cls = settingClass;
              const setting = passContext.postProcess && passContext.postProcess.getSetting(cls);
              return setting;
            }
            class SettingPass extends BasePass {
              constructor(...args) {
                super(...args);
                this.getSetting = getSetting;
              }
              get setting() {
                return this.getSetting(PostProcessSetting);
              }
              checkEnable(camera) {
                const enable = super.checkEnable(camera);
                const setting = this.setting;
                return enable && !!setting && setting.enabledInHierarchy;
              }
            }

            const tempVec4$1 = new Vec4();
            const halton8 = [new Vec2(0.5, 1.0 / 3), new Vec2(0.25, 2.0 / 3), new Vec2(0.75, 1.0 / 9), new Vec2(0.125, 4.0 / 9), new Vec2(0.625, 7.0 / 9), new Vec2(0.375, 2.0 / 9), new Vec2(0.875, 5.0 / 9), new Vec2(0.0625, 8.0 / 9)];
            halton8.forEach(v => {
              v.x -= 0.5;
              v.y -= 0.5;
            });
            const SampleOffsets = {
              x2: [new Vec2(-4 / 16.0, -4 / 16.0), new Vec2(4.0 / 16.0, 4.0 / 16.0)],
              x3: [new Vec2(-2 / 3.0, -2 / 3.0), new Vec2(2 / 3, 0 / 3), new Vec2(0 / 3, 2 / 3)],
              x4: [new Vec2(-2 / 16, -6 / 16), new Vec2(6 / 16, -2 / 16), new Vec2(2 / 16, 6 / 16), new Vec2(-6 / 16, 2 / 16)],
              x5: [new Vec2(0, -1 / 2), new Vec2(1 / 2, 0), new Vec2(0, 1 / 2), new Vec2(-1 / 2, 0)],
              halton8
            };
            class TAAPass extends SettingPass {
              constructor(...args) {
                super(...args);
                this.name = 'TAAPass';
                this.effectName = 'pipeline/post-process/taa';
                this.outputNames = ['TAA_First', 'TAA_Second'];
                this.prevMatViewProj = new Mat4();
                this.taaTextureIndex = -2;
                this.samples = SampleOffsets.halton8;
                this.sampleIndex = -1;
                this.sampleOffset = new Vec2();
                this.forceRender = true;
                this.dirty = false;
                this.taaMaskMaterial = undefined;
                this.firstRender = true;
              }
              get setting() {
                return getSetting(TAA);
              }
              checkEnable(camera) {
                let enable = super.checkEnable(camera);
                if (disablePostProcessForDebugView()) {
                  enable = false;
                }
                return enable;
              }
              slotName(camera, index = 0) {
                if (!this.checkEnable(camera)) {
                  return this.lastPass.slotName(camera, index);
                }
                if (this.taaTextureIndex < 0) {
                  return super.slotName(camera, 0);
                }
                return super.slotName(camera, (this.taaTextureIndex + 1) % 2);
              }
              applyCameraJitter(camera) {
                camera._isProjDirty = true;
                camera.update(true);
                camera.matProj.m12 += this.sampleOffset.x;
                camera.matProj.m13 += this.sampleOffset.y;
                Mat4.invert(camera.matProjInv, camera.matProj);
                Mat4.multiply(camera.matViewProj, camera.matProj, camera.matView);
                Mat4.invert(camera.matViewProjInv, camera.matViewProj);
                camera.frustum.update(camera.matViewProj, camera.matViewProjInv);
              }
              updateSample() {
                if (this.dirty || this.forceRender) {
                  this.sampleIndex++;
                  this.taaTextureIndex++;
                  this.dirty = false;
                }
                let offset = this.samples[this.sampleIndex % this.samples.length];
                if (this.sampleIndex === -1) {
                  offset = Vec2.ZERO;
                }
                const setting = this.setting;
                this.sampleOffset.x = offset.x * setting.sampleScale / game.canvas.width;
                this.sampleOffset.y = offset.y * setting.sampleScale / game.canvas.height;
              }
              render(camera, ppl) {
                const cameraID = getCameraUniqueID(camera);
                passContext.clearFlag = ClearFlagBit.COLOR;
                Vec4.set(passContext.clearColor, 0, 0, 0, 1);
                const firstRender = this.firstRender;
                if (firstRender) {
                  this.prevMatViewProj.set(camera.matViewProj);
                  this.firstRender = false;
                }
                const setting = this.setting;
                passContext.updatePassViewPort();
                const width = passContext.passViewport.width;
                const height = passContext.passViewport.height;
                let material = this.material;
                const taaMask = camera.node.getComponent(TAAMask);
                let maskTex;
                if (taaMask && taaMask.enabledInHierarchy) {
                  maskTex = taaMask.mask;
                }
                if (maskTex) {
                  if (!this.taaMaskMaterial) {
                    const mi = new MaterialInstance({
                      parent: material
                    });
                    mi.recompileShaders({
                      USE_TAA_MASK: true
                    });
                    this.taaMaskMaterial = mi;
                  }
                  material = this.taaMaskMaterial;
                  material.setProperty('motionMaskTex', maskTex);
                } else {
                  const black = builtinResMgr.get('black-texture');
                  maskTex = black;
                  material.setProperty('motionMaskTex', maskTex);
                }
                material.setProperty('taaParams1', tempVec4$1.set(this.sampleOffset.x, this.sampleOffset.y, setting.feedback, 0));
                material.setProperty('taaTextureSize', tempVec4$1.set(1 / width, 1 / height, 1 / width, 1 / height));
                material.setProperty('taaPrevViewProj', this.prevMatViewProj);
                this.prevMatViewProj.set(camera.matViewProj);
                passContext.material = material;
                const input0 = this.lastPass.slotName(camera, 0);
                let historyTexture = super.slotName(camera, this.taaTextureIndex % 2);
                if (firstRender) {
                  historyTexture = input0;
                }
                const slot0 = this.slotName(camera, 0);
                const depthTex = passContext.depthSlotName;
                const layoutName = `DeferredTAA${this.taaTextureIndex < 0 ? -1 : this.taaTextureIndex % 2}`;
                passContext.addRenderPass(layoutName, `CameraTAAPass${cameraID}`).setPassInput(input0, 'inputTexture').setPassInput(depthTex, 'depthTex').setPassInput(historyTexture, 'taaPrevTexture').addRasterView(slot0, Format.RGBA16F, true, ResourceResidency.PERSISTENT).blitScreen(0).version();
              }
            }

            var _dec$6, _dec2$5, _class$6, _class2$5, _initializer$5;
            let FSR = (_dec$6 = ccclass('cc.FSR'), _dec2$5 = type(CCFloat), _dec$6(_class$6 = disallowMultiple(_class$6 = (_class2$5 = class FSR extends PostProcessSetting {
              constructor(...args) {
                super(...args);
                this._sharpness = _initializer$5 && _initializer$5();
              }
              get sharpness() {
                return this._sharpness;
              }
              set sharpness(v) {
                this._sharpness = v;
              }
            }, (_initializer$5 = applyDecoratedInitializer(_class2$5.prototype, "_sharpness", [serializable], function () {
              return 0.8;
            }), _applyDecoratedDescriptor(_class2$5.prototype, "sharpness", [_dec2$5], Object.getOwnPropertyDescriptor(_class2$5.prototype, "sharpness"), _class2$5.prototype)), _class2$5)) || _class$6) || _class$6);

            const tempVec4 = new Vec4();
            class FSRPass extends SettingPass {
              constructor(...args) {
                super(...args);
                this.name = 'FSRPass';
                this.effectName = 'pipeline/post-process/fsr';
                this.outputNames = ['FSRColor'];
              }
              get setting() {
                return getSetting(FSR);
              }
              checkEnable(camera) {
                let enable = super.checkEnable(camera);
                return enable;
              }
              render(camera, ppl) {
                const cameraID = getCameraUniqueID(camera);
                passContext.material = this.material;
                passContext.clearBlack();
                passContext.updatePassViewPort(1 / passContext.shadingScale, 0);
                const inputWidth = Math.floor(passContext.passViewport.width * passContext.shadingScale);
                const inputHeight = Math.floor(passContext.passViewport.height * passContext.shadingScale);
                const outWidth = Math.floor(passContext.passViewport.width);
                const outHeight = Math.floor(passContext.passViewport.height);
                const setting = this.setting;
                this.material.setProperty('fsrParams', tempVec4.set(clamp(1.0 - setting.sharpness, 0.02, 0.98), 0, 0, 0));
                this.material.setProperty('texSize', tempVec4.set(inputWidth, inputHeight, outWidth, outHeight));
                const input0 = this.lastPass.slotName(camera, 0);
                const easu = `FSR_EASU${cameraID}`;
                passContext.addRenderPass('post-process', `CameraFSR_EASU_Pass${cameraID}`).setPassInput(input0, 'outputResultMap').addRasterView(easu, Format.RGBA8).blitScreen(0).version();
                const slot0 = this.slotName(camera, 0);
                passContext.addRenderPass('post-process', `CameraFSR_RCAS_Pass${cameraID}`).setPassInput(easu, 'outputResultMap').addRasterView(slot0, Format.RGBA8).blitScreen(1).version();
              }
            }

            var _dec$5, _dec2$4, _dec3$4, _dec4$3, _class$5, _class2$4, _initializer$4, _initializer2$4, _dec5$2, _dec6$2, _dec7, _dec8, _dec9, _class4, _class5, _initializer3$3, _initializer4$2;
            let BlitScreenMaterial = (_dec$5 = ccclass('cc.BlitScreenMaterial'), _dec2$4 = property(Material), _dec3$4 = property(Material), _dec4$3 = property({
              serializable: true
            }), _dec$5(_class$5 = (_class2$4 = class BlitScreenMaterial {
              constructor() {
                this._material = _initializer$4 && _initializer$4();
                this.enable = _initializer2$4 && _initializer2$4();
              }
              get material() {
                return this._material;
              }
              set material(v) {
                this._material = v;
              }
            }, (_initializer$4 = applyDecoratedInitializer(_class2$4.prototype, "_material", [_dec2$4, serializable], null), _applyDecoratedDescriptor(_class2$4.prototype, "material", [_dec3$4], Object.getOwnPropertyDescriptor(_class2$4.prototype, "material"), _class2$4.prototype), _initializer2$4 = applyDecoratedInitializer(_class2$4.prototype, "enable", [_dec4$3], function () {
              return true;
            })), _class2$4)) || _class$5);
            let BlitScreen = (_dec5$2 = ccclass('cc.BlitScreen'), _dec6$2 = property(Material), _dec7 = property({
              type: Material,
              visible: false
            }), _dec8 = property(BlitScreenMaterial), _dec9 = property(BlitScreenMaterial), _dec5$2(_class4 = disallowMultiple(_class4 = (_class5 = class BlitScreen extends PostProcessSetting {
              constructor(...args) {
                super(...args);
                this._activeMaterials = _initializer3$3 && _initializer3$3();
                this._materials = _initializer4$2 && _initializer4$2();
              }
              get activeMaterials() {
                return this._activeMaterials;
              }
              set activeMaterials(v) {
                this._activeMaterials = v;
                for (let i = 0; i < this._materials.length; i++) {
                  for (let j = 0; j < v.length; j++) {
                    if (this._materials[i] && v[j]) {
                      var _this$_materials$i$ma;
                      if (((_this$_materials$i$ma = this._materials[i].material) == null ? undefined : _this$_materials$i$ma.uuid) === v[j].uuid) {
                        this._materials[i].material = v[j];
                      }
                    }
                  }
                }
              }
              get materials() {
                return this._materials;
              }
              set materials(v) {
                this._materials = v;
                this.updateActiveMaterials();
              }
              updateActiveMaterials() {
                const materials = this._materials;
                this._activeMaterials.length = 0;
                for (let i = 0; i < materials.length; i++) {
                  const m = materials[i];
                  if (m.enable && m.material) {
                    this._activeMaterials.push(m.material);
                  }
                }
              }
              onLoad() {
                this.updateActiveMaterials();
              }
            }, (_initializer3$3 = applyDecoratedInitializer(_class5.prototype, "_activeMaterials", [_dec6$2, serializable], function () {
              return [];
            }), _applyDecoratedDescriptor(_class5.prototype, "activeMaterials", [_dec7], Object.getOwnPropertyDescriptor(_class5.prototype, "activeMaterials"), _class5.prototype), _initializer4$2 = applyDecoratedInitializer(_class5.prototype, "_materials", [_dec8, serializable], function () {
              return [];
            }), _applyDecoratedDescriptor(_class5.prototype, "materials", [_dec9], Object.getOwnPropertyDescriptor(_class5.prototype, "materials"), _class5.prototype)), _class5)) || _class4) || _class4);

            const outputNames = ['BlitScreenColor0', 'BlitScreenColor1'];
            class BlitScreenPass extends SettingPass {
              constructor(...args) {
                super(...args);
                this.name = 'BlitScreenPass';
                this.effectName = 'pipeline/post-process/blit-screen';
                this.outputName = outputNames[0];
              }
              get setting() {
                return getSetting(BlitScreen);
              }
              slotName(camera, index = 0) {
                return this.outputName;
              }
              checkEnable(camera) {
                const enable = super.checkEnable(camera);
                const setting = this.setting;
                return enable && setting.activeMaterials.length > 0;
              }
              render(camera, ppl) {
                const cameraID = getCameraUniqueID(camera);
                passContext.clearBlack();
                let input0 = this.lastPass.slotName(camera, 0);
                let slotIdx = 0;
                const materials = this.setting.activeMaterials;
                for (let i = 0; i < materials.length; i++) {
                  const material = materials[i];
                  passContext.material = material;
                  const slotName = `${outputNames[slotIdx]}${cameraID}`;
                  slotIdx = ++slotIdx % 2;
                  passContext.updatePassViewPort().addRenderPass('post-process', `${this.name}${cameraID}${slotIdx}`).setPassInput(input0, 'inputTexture').addRasterView(slotName, Format.RGBA8).blitScreen(0).version();
                  input0 = slotName;
                }
                this.outputName = input0;
              }
            }

            class ShadowPass extends BasePass {
              constructor(...args) {
                super(...args);
                this.name = 'ShadowPass';
                this.mainLightShadows = [];
                this.spotLightShadows = [];
              }
              render(camera, ppl) {
                passContext.shadowPass = this;
                const cameraID = getCameraUniqueID(camera);
                const cameraName = `Camera${cameraID}`;
                const shadowInfo = buildShadowPasses(cameraName, camera, ppl);
                this.mainLightShadows = shadowInfo.mainLightShadowNames;
                this.spotLightShadows = shadowInfo.spotLightShadowNames;
              }
            }

            var _dec$4, _dec2$3, _dec3$3, _class$4, _class2$3, _initializer$3, _initializer2$3;
            let ColorGrading = (_dec$4 = ccclass('cc.ColorGrading'), _dec2$3 = type(CCFloat), _dec3$3 = type(Texture2D), _dec$4(_class$4 = disallowMultiple(_class$4 = (_class2$3 = class ColorGrading extends PostProcessSetting {
              constructor(...args) {
                super(...args);
                this._contribute = _initializer$3 && _initializer$3();
                this._colorGradingMap = _initializer2$3 && _initializer2$3();
              }
              set contribute(value) {
                this._contribute = value;
              }
              get contribute() {
                return this._contribute;
              }
              set colorGradingMap(val) {
                this._colorGradingMap = val;
              }
              get colorGradingMap() {
                return this._colorGradingMap;
              }
            }, (_initializer$3 = applyDecoratedInitializer(_class2$3.prototype, "_contribute", [serializable], function () {
              return 0.0;
            }), _initializer2$3 = applyDecoratedInitializer(_class2$3.prototype, "_colorGradingMap", [serializable], function () {
              return null;
            }), _applyDecoratedDescriptor(_class2$3.prototype, "contribute", [_dec2$3], Object.getOwnPropertyDescriptor(_class2$3.prototype, "contribute"), _class2$3.prototype), _applyDecoratedDescriptor(_class2$3.prototype, "colorGradingMap", [_dec3$3], Object.getOwnPropertyDescriptor(_class2$3.prototype, "colorGradingMap"), _class2$3.prototype)), _class2$3)) || _class$4) || _class$4);

            var _dec$3, _dec2$2, _dec3$2, _dec4$2, _dec5$1, _dec6$1, _class$3, _class2$2, _initializer$2, _initializer2$2, _initializer3$2, _initializer4$1, _initializer5$1;
            let Bloom = (_dec$3 = ccclass('cc.Bloom'), _dec2$2 = type(CCBoolean), _dec3$2 = type(CCBoolean), _dec4$2 = type(CCFloat), _dec5$1 = type(CCInteger), _dec6$1 = type(CCFloat), _dec$3(_class$3 = disallowMultiple(_class$3 = (_class2$2 = class Bloom extends PostProcessSetting {
              constructor(...args) {
                super(...args);
                this._enableAlphaMask = _initializer$2 && _initializer$2();
                this._useHdrIlluminance = _initializer2$2 && _initializer2$2();
                this._threshold = _initializer3$2 && _initializer3$2();
                this._iterations = _initializer4$1 && _initializer4$1();
                this._intensity = _initializer5$1 && _initializer5$1();
              }
              set enableAlphaMask(value) {
                this._enableAlphaMask = value;
              }
              get enableAlphaMask() {
                return this._enableAlphaMask;
              }
              set useHdrIlluminance(value) {
                this._useHdrIlluminance = value;
              }
              get useHdrIlluminance() {
                return this._useHdrIlluminance;
              }
              set threshold(value) {
                this._threshold = value;
              }
              get threshold() {
                return this._threshold;
              }
              set iterations(value) {
                this._iterations = value;
              }
              get iterations() {
                return this._iterations;
              }
              set intensity(value) {
                this._intensity = value;
              }
              get intensity() {
                return this._intensity;
              }
            }, (_initializer$2 = applyDecoratedInitializer(_class2$2.prototype, "_enableAlphaMask", [serializable], function () {
              return false;
            }), _initializer2$2 = applyDecoratedInitializer(_class2$2.prototype, "_useHdrIlluminance", [serializable], function () {
              return false;
            }), _initializer3$2 = applyDecoratedInitializer(_class2$2.prototype, "_threshold", [serializable], function () {
              return 0.8;
            }), _initializer4$1 = applyDecoratedInitializer(_class2$2.prototype, "_iterations", [serializable], function () {
              return 3;
            }), _initializer5$1 = applyDecoratedInitializer(_class2$2.prototype, "_intensity", [serializable], function () {
              return 2.3;
            }), _applyDecoratedDescriptor(_class2$2.prototype, "enableAlphaMask", [_dec2$2], Object.getOwnPropertyDescriptor(_class2$2.prototype, "enableAlphaMask"), _class2$2.prototype), _applyDecoratedDescriptor(_class2$2.prototype, "useHdrIlluminance", [_dec3$2], Object.getOwnPropertyDescriptor(_class2$2.prototype, "useHdrIlluminance"), _class2$2.prototype), _applyDecoratedDescriptor(_class2$2.prototype, "threshold", [_dec4$2], Object.getOwnPropertyDescriptor(_class2$2.prototype, "threshold"), _class2$2.prototype), _applyDecoratedDescriptor(_class2$2.prototype, "iterations", [_dec5$1], Object.getOwnPropertyDescriptor(_class2$2.prototype, "iterations"), _class2$2.prototype), _applyDecoratedDescriptor(_class2$2.prototype, "intensity", [_dec6$1], Object.getOwnPropertyDescriptor(_class2$2.prototype, "intensity"), _class2$2.prototype)), _class2$2)) || _class$3) || _class$3);

            var _dec$2, _dec2$1, _dec3$1, _dec4$1, _dec5, _dec6, _class$2, _class2$1, _initializer$1, _initializer2$1, _initializer3$1, _initializer4, _initializer5;
            let HBAO = (_dec$2 = ccclass('cc.HBAO'), _dec2$1 = type(CCFloat), _dec3$1 = type(CCFloat), _dec4$1 = type(CCInteger), _dec5 = type(CCFloat), _dec6 = type(CCBoolean), _dec$2(_class$2 = disallowMultiple(_class$2 = (_class2$1 = class HBAO extends PostProcessSetting {
              constructor(...args) {
                super(...args);
                this._radiusScale = _initializer$1 && _initializer$1();
                this._angleBiasDegree = _initializer2$1 && _initializer2$1();
                this._blurSharpness = _initializer3$1 && _initializer3$1();
                this._aoSaturation = _initializer4 && _initializer4();
                this._needBlur = _initializer5 && _initializer5();
              }
              set radiusScale(value) {
                this._radiusScale = value;
              }
              get radiusScale() {
                return this._radiusScale;
              }
              set angleBiasDegree(value) {
                this._angleBiasDegree = value;
              }
              get angleBiasDegree() {
                return this._angleBiasDegree;
              }
              set blurSharpness(value) {
                this._blurSharpness = value;
              }
              get blurSharpness() {
                return this._blurSharpness;
              }
              set aoSaturation(value) {
                this._aoSaturation = value;
              }
              get aoSaturation() {
                return this._aoSaturation;
              }
              set needBlur(value) {
                this._needBlur = value;
              }
              get needBlur() {
                return this._needBlur;
              }
            }, (_initializer$1 = applyDecoratedInitializer(_class2$1.prototype, "_radiusScale", [serializable], function () {
              return 1.0;
            }), _initializer2$1 = applyDecoratedInitializer(_class2$1.prototype, "_angleBiasDegree", [serializable], function () {
              return 10.0;
            }), _initializer3$1 = applyDecoratedInitializer(_class2$1.prototype, "_blurSharpness", [serializable], function () {
              return 3;
            }), _initializer4 = applyDecoratedInitializer(_class2$1.prototype, "_aoSaturation", [serializable], function () {
              return 1.0;
            }), _initializer5 = applyDecoratedInitializer(_class2$1.prototype, "_needBlur", [serializable], function () {
              return true;
            }), _applyDecoratedDescriptor(_class2$1.prototype, "radiusScale", [_dec2$1], Object.getOwnPropertyDescriptor(_class2$1.prototype, "radiusScale"), _class2$1.prototype), _applyDecoratedDescriptor(_class2$1.prototype, "angleBiasDegree", [_dec3$1], Object.getOwnPropertyDescriptor(_class2$1.prototype, "angleBiasDegree"), _class2$1.prototype), _applyDecoratedDescriptor(_class2$1.prototype, "blurSharpness", [_dec4$1], Object.getOwnPropertyDescriptor(_class2$1.prototype, "blurSharpness"), _class2$1.prototype), _applyDecoratedDescriptor(_class2$1.prototype, "aoSaturation", [_dec5], Object.getOwnPropertyDescriptor(_class2$1.prototype, "aoSaturation"), _class2$1.prototype), _applyDecoratedDescriptor(_class2$1.prototype, "needBlur", [_dec6], Object.getOwnPropertyDescriptor(_class2$1.prototype, "needBlur"), _class2$1.prototype)), _class2$1)) || _class$2) || _class$2);

            var _dec$1, _dec2, _dec3, _dec4, _class$1, _class2, _initializer, _initializer2, _initializer3;
            let DOF = (_dec$1 = ccclass('cc.DOF'), _dec2 = type(CCFloat), _dec3 = type(CCFloat), _dec4 = type(CCFloat), _dec$1(_class$1 = disallowMultiple(_class$1 = (_class2 = class DOF extends PostProcessSetting {
              constructor(...args) {
                super(...args);
                this._focusDistance = _initializer && _initializer();
                this._focusRange = _initializer2 && _initializer2();
                this._bokehRadius = _initializer3 && _initializer3();
              }
              set focusDistance(value) {
                this._focusDistance = value;
              }
              get focusDistance() {
                return this._focusDistance;
              }
              set focusRange(value) {
                this._focusRange = value;
              }
              get focusRange() {
                return this._focusRange;
              }
              set bokehRadius(value) {
                this._bokehRadius = value;
              }
              get bokehRadius() {
                return this._bokehRadius;
              }
            }, (_initializer = applyDecoratedInitializer(_class2.prototype, "_focusDistance", [serializable], function () {
              return 0.0;
            }), _initializer2 = applyDecoratedInitializer(_class2.prototype, "_focusRange", [serializable], function () {
              return 0.0;
            }), _initializer3 = applyDecoratedInitializer(_class2.prototype, "_bokehRadius", [serializable], function () {
              return 1.0;
            }), _applyDecoratedDescriptor(_class2.prototype, "focusDistance", [_dec2], Object.getOwnPropertyDescriptor(_class2.prototype, "focusDistance"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "focusRange", [_dec3], Object.getOwnPropertyDescriptor(_class2.prototype, "focusRange"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "bokehRadius", [_dec4], Object.getOwnPropertyDescriptor(_class2.prototype, "bokehRadius"), _class2.prototype)), _class2)) || _class$1) || _class$1);

            const DebugViewSingleType = {
              NONE: 0,
              VERTEX_COLOR: 1,
              VERTEX_NORMAL: 2,
              VERTEX_TANGENT: 3,
              WORLD_POS: 4,
              VERTEX_MIRROR: 5,
              FACE_SIDE: 6,
              UV0: 7,
              UV1: 8,
              UV_LIGHTMAP: 9,
              PROJ_DEPTH: 10,
              LINEAR_DEPTH: 11,
              FRAGMENT_NORMAL: 12,
              FRAGMENT_TANGENT: 13,
              FRAGMENT_BINORMAL: 14,
              BASE_COLOR: 15,
              DIFFUSE_COLOR: 16,
              SPECULAR_COLOR: 17,
              TRANSPARENCY: 18,
              METALLIC: 19,
              ROUGHNESS: 20,
              SPECULAR_INTENSITY: 21,
              IOR: 22,
              DIRECT_DIFFUSE: 23,
              DIRECT_SPECULAR: 24,
              DIRECT_ALL: 25,
              ENV_DIFFUSE: 26,
              ENV_SPECULAR: 27,
              ENV_ALL: 28,
              EMISSIVE: 29,
              LIGHT_MAP: 30,
              SHADOW: 31,
              AO: 32,
              FRESNEL: 33,
              DIRECT_TRANSMIT_DIFFUSE: 34,
              DIRECT_TRANSMIT_SPECULAR: 35,
              ENV_TRANSMIT_DIFFUSE: 36,
              ENV_TRANSMIT_SPECULAR: 37,
              TRANSMIT_ALL: 38,
              DIRECT_TRT: 39,
              ENV_TRT: 40,
              TRT_ALL: 41,
              FOG: 42
            };
            const DebugViewCompositeType = {
              DIRECT_DIFFUSE: 0,
              DIRECT_SPECULAR: 1,
              ENV_DIFFUSE: 2,
              ENV_SPECULAR: 3,
              EMISSIVE: 4,
              LIGHT_MAP: 5,
              SHADOW: 6,
              AO: 7,
              NORMAL_MAP: 8,
              FOG: 9,
              TONE_MAPPING: 10,
              GAMMA_CORRECTION: 11,
              FRESNEL: 12,
              TRANSMIT_DIFFUSE: 13,
              TRANSMIT_SPECULAR: 14,
              TRT: 15,
              TT: 16,
              MAX_BIT_COUNT: 17
            };

            const vec2 = new Vec2();
            class HBAOParams {
              get uvDepthToEyePosParams() {
                return this._uvDepthToEyePosParams;
              }
              get radiusParam() {
                return this._radiusParam;
              }
              get miscParam() {
                return this._miscParam;
              }
              get blurParam() {
                return this._blurParam;
              }
              set depthTexFullResolution(val) {
                this._depthTexFullResolution.set(val);
              }
              set depthTexResolution(val) {
                this._depthTexResolution.set(val);
              }
              set sceneScale(val) {
                this._sceneScale = val;
              }
              set cameraFov(val) {
                this._cameraFov = val;
              }
              set radiusScale(val) {
                this._radiusScale = val;
              }
              set angleBiasDegree(val) {
                this._angleBiasDegree = val;
              }
              set aoStrength(val) {
                this._aoStrength = val;
              }
              set blurSharpness(val) {
                this._blurSharpness = val;
              }
              set aoSaturation(val) {
                this._aoSaturation = val;
              }
              _init() {
                const width = 4;
                const height = 4;
                const pixelFormat = PixelFormat.RGBA8888;
                const arrayBuffer = new Uint8Array(width * height * 4);
                for (let i = 0; i < this._randomDirAndJitter.length; i++) {
                  arrayBuffer[i] = this._randomDirAndJitter[i];
                }
                const image = new ImageAsset({
                  width,
                  height,
                  _data: arrayBuffer,
                  _compressed: false,
                  format: pixelFormat
                });
                this.randomTexture = new Texture2D();
                this.randomTexture.setFilters(TextureFilter.NEAREST, TextureFilter.NEAREST);
                this.randomTexture.setMipFilter(TextureFilter.NONE);
                this.randomTexture.setWrapMode(WrapMode.REPEAT, WrapMode.REPEAT, WrapMode.REPEAT);
                this.randomTexture.image = image;
              }
              update() {
                const HALF_KERNEL_RADIUS = 4;
                const INV_LN2 = 1.44269504;
                const SQRT_LN2 = 0.8325546;
                const gR = this._radiusScale * this._sceneScale;
                const gR2 = gR * gR;
                const gNegInvR2 = -1 / gR2;
                const gMaxRadiusPixels = 0.1 * Math.min(this._depthTexFullResolution.x, this._depthTexFullResolution.y);
                this._radiusParam.set(gR, gR2, gNegInvR2, gMaxRadiusPixels);
                const vec2 = new Vec2(this._depthTexResolution.y / this._depthTexResolution.x, 1.0);
                const gFocalLen = new Vec2(vec2.x / Math.tan(this._cameraFov * 0.5), vec2.y / Math.tan(this._cameraFov * 0.5));
                const gTanAngleBias = Math.tan(toRadian(this._angleBiasDegree));
                const gStrength = this._aoStrength;
                this._miscParam.set(gFocalLen.x, gFocalLen.y, gTanAngleBias, gStrength);
                const gUVToViewA = new Vec2(2.0 / gFocalLen.x, -2 / gFocalLen.y);
                const gUVToViewB = new Vec2(-1 / gFocalLen.x, 1.0 / gFocalLen.y);
                this._uvDepthToEyePosParams.set(gUVToViewA.x, gUVToViewA.y, gUVToViewB.x, gUVToViewB.y);
                const BlurSigma = (HALF_KERNEL_RADIUS + 1.0) * 0.5;
                const gBlurFallOff = INV_LN2 / (2.0 * BlurSigma * BlurSigma);
                const gBlurDepthThreshold = 2.0 * SQRT_LN2 * (this._sceneScale / this._blurSharpness);
                this._blurParam.set(gBlurFallOff, gBlurDepthThreshold, this._blurSharpness / 8.0, this._aoSaturation);
              }
              constructor() {
                this._uvDepthToEyePosParams = new Vec4();
                this._radiusParam = new Vec4();
                this._miscParam = new Vec4();
                this._blurParam = new Vec4();
                this._depthTexFullResolution = new Vec2(1024);
                this._depthTexResolution = new Vec2(1024);
                this._sceneScale = 1.0;
                this._cameraFov = toRadian(45.0);
                this._radiusScale = 1.0;
                this._angleBiasDegree = 10.0;
                this._aoStrength = 1.0;
                this._blurSharpness = 8;
                this._aoSaturation = 1.0;
                this._randomDirAndJitter = [238, 91, 87, 255, 251, 44, 119, 255, 247, 64, 250, 255, 232, 5, 225, 255, 253, 177, 140, 255, 250, 51, 84, 255, 243, 76, 97, 255, 252, 36, 232, 255, 235, 100, 24, 255, 252, 36, 158, 255, 254, 20, 142, 255, 245, 135, 124, 255, 251, 43, 121, 255, 253, 31, 145, 255, 235, 98, 160, 255, 240, 146, 198, 255];
                this._init();
                this.update();
              }
            }
            class HBAOPass extends SettingPass {
              constructor(...args) {
                super(...args);
                this.HBAO_PASS_INDEX = 0;
                this.HBAO_BLUR_X_PASS_INDEX = 1;
                this.HBAO_BLUR_Y_PASS_INDEX = 2;
                this.HBAO_COMBINED_PASS_INDEX = 3;
                this._hbaoParams = null;
                this._initialize = false;
                this.averageObjectSize = new Map();
                this.name = 'HBAOPass';
                this.effectName = 'pipeline/post-process/hbao';
                this.outputNames = ['hbaoRTName', 'hbaoBluredRTName'];
              }
              get setting() {
                return getSetting(HBAO);
              }
              checkEnable(camera) {
                let enable = super.checkEnable(camera);
                return enable;
              }
              onGlobalPipelineStateChanged() {
                passContext.material = this.material;
                const passes = passContext.material.passes;
                for (let i = 0; i < passes.length; i++) {
                  const pass = passes[i];
                  pass.beginChangeStatesSilently();
                  pass.tryCompile();
                  pass.endChangeStatesSilently();
                }
              }
              getSceneScale(camera) {
                let sceneScale = camera.nearClip;
                if (!this.averageObjectSize.has(camera.node.scene)) {
                  this._calculateObjectSize(camera.node.scene, camera.visibility);
                }
                if (this.averageObjectSize.has(camera.node.scene)) {
                  const objectSize = this.averageObjectSize.get(camera.node.scene);
                  sceneScale = objectSize * 0.1;
                }
                return sceneScale;
              }
              render(camera, ppl) {
                passContext.updatePassViewPort();
                const width = passContext.passViewport.width;
                const height = passContext.passViewport.height;
                if (!this._hbaoParams) {
                  this._hbaoParams = new HBAOParams();
                }
                const setting = this.setting;
                if (!this._initialize) {
                  passContext.material = this.material;
                  this.material.setProperty('RandomTex', this._hbaoParams.randomTexture, 0);
                }
                const aoStrength = 1.0;
                const sceneScale = this.getSceneScale(camera);
                this._hbaoParams.depthTexFullResolution = vec2.set(width, height);
                this._hbaoParams.depthTexResolution = vec2.set(width, height);
                this._hbaoParams.sceneScale = sceneScale;
                this._hbaoParams.cameraFov = camera.fov;
                this._hbaoParams.radiusScale = setting.radiusScale;
                this._hbaoParams.angleBiasDegree = setting.angleBiasDegree;
                this._hbaoParams.aoStrength = aoStrength;
                this._hbaoParams.blurSharpness = setting.blurSharpness;
                this._hbaoParams.aoSaturation = setting.aoSaturation;
                this._hbaoParams.update();
                const director = cclegacy.director;
                const root = director.root;
                if (root.debugView) {
                  if (root.debugView.isEnabled() && (root.debugView.singleMode !== DebugViewSingleType.NONE && root.debugView.singleMode !== DebugViewSingleType.AO || !root.debugView.isCompositeModeEnabled(DebugViewCompositeType.AO))) {
                    return;
                  }
                }
                const inputRT = this.lastPass.slotName(camera, 0);
                const inputDS = this.lastPass.slotName(camera, 1);
                const hbaoInfo = this._renderHBAOPass(camera, inputDS);
                let hbaoCombinedInputRTName = hbaoInfo.rtName;
                if (this.setting.needBlur) {
                  const haboBlurInfoX = this._renderHBAOBlurPass(camera, hbaoInfo.rtName, inputDS, false);
                  const haboBlurInfoY = this._renderHBAOBlurPass(camera, haboBlurInfoX.rtName, inputDS, true);
                  hbaoCombinedInputRTName = haboBlurInfoY.rtName;
                }
                this._renderHBAOCombinedPass(camera, hbaoCombinedInputRTName, inputRT);
              }
              _renderHBAOPass(camera, inputDS) {
                const cameraID = getCameraUniqueID(camera);
                const passIdx = this.HBAO_PASS_INDEX;
                this.material.setProperty('uvDepthToEyePosParams', this._hbaoParams.uvDepthToEyePosParams, passIdx);
                this.material.setProperty('radiusParam', this._hbaoParams.radiusParam, passIdx);
                this.material.setProperty('miscParam', this._hbaoParams.miscParam, passIdx);
                this.material.setProperty('randomTexSize', new Vec4(this._hbaoParams.randomTexture.width, this._hbaoParams.randomTexture.height, 1.0 / this._hbaoParams.randomTexture.width, 1.0 / this._hbaoParams.randomTexture.height), passIdx);
                this.material.setProperty('blurParam', this._hbaoParams.blurParam, passIdx);
                passContext.clearBlack();
                const outputRT = super.slotName(camera, 0);
                const layoutName = 'hbao-pass';
                const passName = `CameraHBAOPass${cameraID}`;
                passContext.addRenderPass(layoutName, passName).setPassInput(inputDS, 'DepthTex').addRasterView(outputRT, Format.RGBA8).blitScreen(passIdx).version();
                return {
                  rtName: outputRT,
                  dsName: inputDS
                };
              }
              _renderHBAOBlurPass(camera, inputRT, inputDS, isYPass) {
                const cameraID = getCameraUniqueID(camera);
                passContext.clearBlack();
                const passIdx = isYPass ? this.HBAO_BLUR_Y_PASS_INDEX : this.HBAO_BLUR_X_PASS_INDEX;
                passContext.material = this.material;
                this.material.setProperty('uvDepthToEyePosParams', this._hbaoParams.uvDepthToEyePosParams, passIdx);
                this.material.setProperty('radiusParam', this._hbaoParams.radiusParam, passIdx);
                this.material.setProperty('miscParam', this._hbaoParams.miscParam, passIdx);
                this.material.setProperty('randomTexSize', new Vec4(this._hbaoParams.randomTexture.width, this._hbaoParams.randomTexture.height, 1.0 / this._hbaoParams.randomTexture.width, 1.0 / this._hbaoParams.randomTexture.height), passIdx);
                this.material.setProperty('blurParam', this._hbaoParams.blurParam, passIdx);
                let outputRT = super.slotName(camera, 1);
                let layoutName = 'blurx-pass';
                let passName = `CameraHBAOBluredXPass${cameraID}`;
                if (isYPass) {
                  outputRT = super.slotName(camera, 0);
                  layoutName = 'blury-pass';
                  passName = `CameraHBAOBluredYPass${cameraID}`;
                }
                passContext.addRenderPass(layoutName, passName).setPassInput(inputRT, 'AOTexNearest').setPassInput(inputDS, 'DepthTex').addRasterView(outputRT, Format.RGBA8).blitScreen(passIdx).version();
                return {
                  rtName: outputRT,
                  dsName: inputDS
                };
              }
              _renderHBAOCombinedPass(camera, inputRT, outputRT) {
                const cameraID = getCameraUniqueID(camera);
                const passIdx = this.HBAO_COMBINED_PASS_INDEX;
                passContext.material = this.material;
                this.material.setProperty('uvDepthToEyePosParams', this._hbaoParams.uvDepthToEyePosParams, passIdx);
                this.material.setProperty('radiusParam', this._hbaoParams.radiusParam, passIdx);
                this.material.setProperty('miscParam', this._hbaoParams.miscParam, passIdx);
                this.material.setProperty('randomTexSize', new Vec4(this._hbaoParams.randomTexture.width, this._hbaoParams.randomTexture.height, 1.0 / this._hbaoParams.randomTexture.width, 1.0 / this._hbaoParams.randomTexture.height), passIdx);
                this.material.setProperty('blurParam', this._hbaoParams.blurParam, passIdx);
                passContext.clearFlag = ClearFlagBit.NONE;
                const layoutName = 'combine-pass';
                const passName = `CameraHBAOCombinedPass${cameraID}`;
                passContext.addRenderPass(layoutName, passName).setPassInput(inputRT, 'AOTexNearest').addRasterView(outputRT, Format.RGBA8).blitScreen(passIdx).version();
              }
              _calculateObjectSize(scene, visibility) {
                if (!scene || !scene.renderScene) {
                  return;
                }
                const sumSize = new Vec3(0);
                let modelCount = 0;
                const models = scene.renderScene.models;
                for (let i = 0; i < models.length; i++) {
                  const model = models[i];
                  if (!model.node || !model.worldBounds) continue;
                  if (model.node.layer & visibility) {
                    sumSize.add(model.worldBounds.halfExtents);
                    modelCount++;
                  }
                }
                if (modelCount > 0) {
                  sumSize.divide(v3(modelCount));
                  const scale = Math.min(sumSize.x, sumSize.y, sumSize.z);
                  this.averageObjectSize.set(scene, scale);
                }
              }
              slotName(camera, index = 0) {
                return this.lastPass.slotName(camera, index);
              }
            }

            class ColorGradingPass extends SettingPass {
              constructor(...args) {
                super(...args);
                this.name = 'ColorGradingPass';
                this.effectName = 'pipeline/post-process/color-grading';
                this.outputNames = ['ColorGrading'];
              }
              get setting() {
                return getSetting(ColorGrading);
              }
              checkEnable(camera) {
                let enable = super.checkEnable(camera);
                if (disablePostProcessForDebugView()) {
                  enable = false;
                }
                return enable;
              }
              render(camera, ppl) {
                const cameraID = getCameraUniqueID(camera);
                passContext.clearFlag = ClearFlagBit.COLOR;
                Vec4.set(passContext.clearColor, 0, 0, 0, 1);
                passContext.material = this.material;
                const setting = this.setting;
                this.material.setProperty('colorGradingMap', setting.colorGradingMap);
                this.material.setProperty('contribute', setting.contribute);
                const textureSize = setting.colorGradingMap ? new Vec2(setting.colorGradingMap.width, setting.colorGradingMap.height) : new Vec2(1.0, 1.0);
                this.material.setProperty('lutTextureSize', textureSize);
                const input = this.lastPass.slotName(camera, 0);
                const slot = this.slotName(camera, 0);
                const isSquareMap = setting.colorGradingMap && setting.colorGradingMap.width === setting.colorGradingMap.height;
                const passName = isSquareMap ? 'color-grading-8x8' : 'color-grading-nx1';
                const passIndx = isSquareMap ? 1 : 0;
                passContext.updatePassViewPort().addRenderPass(passName, `color-grading${cameraID}`).setPassInput(input, 'sceneColorMap').addRasterView(slot, Format.RGBA8).blitScreen(passIndx).version();
              }
            }

            const MAX_BLOOM_FILTER_PASS_NUM = 6;
            const BLOOM_DOWNSAMPLEPASS_INDEX = 1;
            const BLOOM_UPSAMPLEPASS_INDEX = BLOOM_DOWNSAMPLEPASS_INDEX + MAX_BLOOM_FILTER_PASS_NUM;
            const BLOOM_COMBINEPASS_INDEX = BLOOM_UPSAMPLEPASS_INDEX + MAX_BLOOM_FILTER_PASS_NUM;
            class BloomPass extends SettingPass {
              constructor(...args) {
                super(...args);
                this.name = 'BloomPass';
                this.effectName = 'pipeline/post-process/bloom';
                this.outputNames = ['BloomColor'];
                this._hdrInputName = '';
              }
              get setting() {
                return getSetting(Bloom);
              }
              checkEnable(camera) {
                let enable = super.checkEnable(camera);
                if (disablePostProcessForDebugView()) {
                  enable = false;
                }
                return enable;
              }
              set hdrInputName(name) {
                this._hdrInputName = name;
              }
              render(camera, ppl) {
                const cameraID = getCameraUniqueID(camera);
                const cameraName = `Camera${cameraID}`;
                const passViewport = passContext.passViewport;
                passContext.clearBlack();
                passContext.material = this.material;
                const setting = this.setting;
                const input = this.lastPass.slotName(camera, 0);
                const output = `BLOOM_PREFILTER_COLOR${cameraID}`;
                let shadingScale = 1 / 2;
                const enableAlphaMask = setting.enableAlphaMask;
                const useHDRIntensity = setting.useHdrIlluminance;
                passContext.material.setProperty('texSize', new Vec4(useHDRIntensity, 0, setting.threshold, enableAlphaMask), 0);
                passContext.updatePassViewPort(shadingScale).addRenderPass('bloom-prefilter', `bloom-prefilter${cameraID}`).setPassInput(input, 'outputResultMap').setPassInput(this._hdrInputName, 'hdrInputMap').addRasterView(output, Format.RGBA8).blitScreen(0).version();
                for (let i = 0; i < setting.iterations; ++i) {
                  const texSize = new Vec4(passViewport.width, passViewport.height, 0, 0);
                  const bloomPassDownSampleRTName = `dsBloomPassDownSampleColor${cameraName}${i}`;
                  const downSamplerInput = i === 0 ? output : `dsBloomPassDownSampleColor${cameraName}${i - 1}`;
                  passContext.material.setProperty('texSize', texSize, BLOOM_DOWNSAMPLEPASS_INDEX + i);
                  shadingScale /= 2;
                  passContext.updatePassViewPort(shadingScale).addRenderPass(`bloom-upsample${i}`, `bloom-upsample${i}${cameraID}`).setPassInput(downSamplerInput, 'bloomTexture').addRasterView(bloomPassDownSampleRTName, Format.RGBA8).blitScreen(BLOOM_DOWNSAMPLEPASS_INDEX + i).version();
                }
                for (let i = 0; i < setting.iterations; ++i) {
                  const texSize = new Vec4(passViewport.width, passViewport.height, 0, 0);
                  const bloomPassUpSampleRTName = `dsBloomPassUpSampleColor${cameraName}${setting.iterations - 1 - i}`;
                  const upSamplerInput = i === 0 ? `dsBloomPassDownSampleColor${cameraName}${setting.iterations - 1}` : `dsBloomPassUpSampleColor${cameraName}${setting.iterations - i}`;
                  passContext.material.setProperty('texSize', texSize, BLOOM_UPSAMPLEPASS_INDEX + i);
                  shadingScale *= 2;
                  passContext.updatePassViewPort(shadingScale).addRenderPass(`bloom-downsample${i}`, `bloom-downsample${i}${cameraID}`).setPassInput(upSamplerInput, 'bloomTexture').addRasterView(bloomPassUpSampleRTName, Format.RGBA8).blitScreen(BLOOM_UPSAMPLEPASS_INDEX + i).version();
                }
                passContext.material.setProperty('texSize', new Vec4(0, 0, 0, setting.intensity), BLOOM_COMBINEPASS_INDEX);
                passContext.updatePassViewPort().addRenderPass(`bloom-combine`, `bloom-combine${cameraID}`).setPassInput(input, 'outputResultMap').setPassInput(`dsBloomPassUpSampleColor${cameraName}${0}`, 'bloomTexture').addRasterView(this.slotName(camera, 0), Format.RGBA8).blitScreen(BLOOM_COMBINEPASS_INDEX).version();
              }
            }

            var _dec, _class;
            let FXAA = (_dec = ccclass('cc.FXAA'), _dec(_class = disallowMultiple(_class = class FXAA extends PostProcessSetting {}) || _class) || _class);

            class FxaaPass extends SettingPass {
              constructor(...args) {
                super(...args);
                this.name = 'FxaaPass';
                this.effectName = 'pipeline/post-process/fxaa-hq';
                this.outputNames = ['FxaaColor'];
              }
              get setting() {
                return getSetting(FXAA);
              }
              render(camera, ppl) {
                const cameraID = getCameraUniqueID(camera);
                passContext.clearBlack();
                passContext.material = this.material;
                this.setting;
                const input = this.lastPass.slotName(camera, 0);
                const output = this.slotName(camera);
                passContext.updatePassViewPort();
                const width = passContext.passViewport.width;
                const height = passContext.passViewport.height;
                passContext.material.setProperty('texSize', new Vec4(width, height, 1.0 / width, 1.0 / height), 0);
                passContext.addRenderPass('fxaa', `fxaa${cameraID}`).setPassInput(input, 'sceneColorMap').addRasterView(output, Format.RGBA8).blitScreen(0).version();
              }
            }

            class FloatOutputProcessPass extends SettingPass {
              constructor(...args) {
                super(...args);
                this.name = 'FloatOutputProcessPass';
                this.effectName = 'pipeline/float-output-process';
                this.outputNames = ['FloatOutputProcess'];
                this.hdrInputName = '';
                this.enableInAllEditorCamera = true;
                this.enable = true;
              }
              checkEnable(camera) {
                const ppl = cclegacy.director.root.pipeline;
                return ppl.getMacroBool('CC_USE_FLOAT_OUTPUT');
              }
              getHDRInputName() {
                return this.hdrInputName;
              }
              onGlobalPipelineStateChanged() {
                passContext.material = this.material;
                const passes = passContext.material.passes;
                for (let i = 0; i < passes.length; i++) {
                  const pass = passes[i];
                  pass.beginChangeStatesSilently();
                  pass.tryCompile();
                  pass.endChangeStatesSilently();
                }
              }
              needDepthInput(ppl) {
                return ppl.pipelineSceneData.fog.type !== FOG_TYPE_NONE;
              }
              render(camera, ppl) {
                const cameraID = getCameraUniqueID(camera);
                passContext.material = this.material;
                let copyDS = '';
                let passIndx = 0;
                const inputDS = passContext.depthSlotName;
                if (this.needDepthInput(ppl)) {
                  copyDS = 'floatOutputProcessCopyDS';
                  const copyInputDSPassLayoutName = 'copy-pass';
                  const copyInputDSPass = `floatOutputProcessCopyDS-pass${cameraID}`;
                  passContext.updatePassViewPort().addRenderPass(copyInputDSPassLayoutName, copyInputDSPass).setClearFlag(ClearFlagBit.COLOR).setClearColor(1.0, 0, 0, 0).setPassInput(inputDS, 'depthRaw').addRasterView(copyDS, Format.RGBA8).blitScreen(passIndx).version();
                }
                passIndx = 1;
                this.hdrInputName = this.lastPass.slotName(camera, 0);
                const output = this.slotName(camera, 0);
                const layoutName = 'tone-mapping';
                const passName = `tone-mapping${cameraID}`;
                passContext.clearFlag = ClearFlagBit.COLOR;
                Vec4.set(passContext.clearColor, camera.clearColor.x, camera.clearColor.y, camera.clearColor.z, camera.clearColor.w);
                passContext.updatePassViewPort().addRenderPass(layoutName, passName).setPassInput(this.hdrInputName, 'u_texSampler').setPassInput(copyDS, 'DepthTex').addRasterView(output, Format.RGBA8).blitScreen(passIndx).version();
              }
            }

            class ForwardTransparencyPass extends BasePass {
              constructor(...args) {
                super(...args);
                this.name = 'ForwardTransparencyPass';
                this.enableInAllEditorCamera = true;
                this.depthBufferShadingScale = 1;
              }
              slotName(camera, index = 0) {
                return this.lastPass.slotName(camera, index);
              }
              render(camera, ppl) {
                passContext.clearFlag = ClearFlagBit.NONE;
                const output = this.lastPass.slotName(camera, 0);
                const outputDS = passContext.depthSlotName;
                const cameraID = getCameraUniqueID(camera);
                const isOffScreen = true;
                passContext.updatePassViewPort().addRenderPass('default', `${this.name}_${cameraID}`).addRasterView(output, getRTFormatBeforeToneMapping(ppl), isOffScreen).addRasterView(outputDS, Format.DEPTH_STENCIL, isOffScreen).version();
                const pass = passContext.pass;
                const shadowPass = passContext.shadowPass;
                if (shadowPass) {
                  for (const dirShadowName of shadowPass.mainLightShadows) {
                    if (ppl.containsResource(dirShadowName)) {
                      pass.addTexture(dirShadowName, 'cc_shadowMap', getShadowMapSampler());
                    }
                  }
                  for (const spotShadowName of shadowPass.spotLightShadows) {
                    if (ppl.containsResource(spotShadowName)) {
                      pass.addTexture(spotShadowName, 'cc_spotShadowMap', getShadowMapSampler());
                    }
                  }
                }
                pass.addQueue(QueueHint.RENDER_TRANSPARENT).addSceneOfCamera(camera, new LightInfo(), SceneFlags.UI | SceneFlags.TRANSPARENT_OBJECT | SceneFlags.GEOMETRY);
              }
            }

            class ForwardTransparencySimplePass extends BasePass {
              constructor(...args) {
                super(...args);
                this.name = 'ForwardTransparencySimplePass';
              }
              slotName(camera, index = 0) {
                return passContext.forwardPass.slotName(camera, index);
              }
              render(camera, ppl) {
                const pass = passContext.pass;
                pass.addQueue(QueueHint.RENDER_TRANSPARENT).addSceneOfCamera(camera, new LightInfo(), SceneFlags.UI | SceneFlags.TRANSPARENT_OBJECT | SceneFlags.GEOMETRY);
              }
            }

            const COPY_INPUT_DS_PASS_INDEX = 0;
            const SSSS_BLUR_X_PASS_INDEX = 1;
            const SSSS_BLUR_Y_PASS_INDEX = 2;
            function hasSkinObject(ppl) {
              const sceneData = ppl.pipelineSceneData;
              return sceneData.skin.enabled && sceneData.skinMaterialModel !== null;
            }
            const _varianceArray = [0.0484, 0.187, 0.567, 1.99, 7.41];
            const _strengthParameterArray = [0.100, 0.118, 0.113, 0.358, 0.078];
            const _vec3Temp = new Vec3();
            const _vec3Temp2 = new Vec3();
            const _vec4Temp = new Vec4();
            const _vec4Temp2 = new Vec4();
            const EXPONENT = 2.0;
            const I_SAMPLES_COUNT = 25;
            class SSSSBlurData {
              get ssssStrength() {
                return this._v3SSSSStrength;
              }
              set ssssStrength(val) {
                this._v3SSSSStrength = val;
                this._updateSampleCount();
              }
              get ssssFallOff() {
                return this._v3SSSSFallOff;
              }
              set ssssFallOff(val) {
                this._v3SSSSFallOff = val;
                this._updateSampleCount();
              }
              get kernel() {
                return this._kernel;
              }
              _gaussian(out, variance, r) {
                const xx = r / (0.001 + this._v3SSSSFallOff.x);
                out.x = Math.exp(-(xx * xx) / (2.0 * variance)) / (2.0 * 3.14 * variance);
                const yy = r / (0.001 + this._v3SSSSFallOff.y);
                out.y = Math.exp(-(yy * yy) / (2.0 * variance)) / (2.0 * 3.14 * variance);
                const zz = r / (0.001 + this._v3SSSSFallOff.z);
                out.z = Math.exp(-(zz * zz) / (2.0 * variance)) / (2.0 * 3.14 * variance);
              }
              _profile(out, val) {
                for (let i = 0; i < 5; i++) {
                  this._gaussian(_vec3Temp2, _varianceArray[i], val);
                  _vec3Temp2.multiplyScalar(_strengthParameterArray[i]);
                  out.add(_vec3Temp2);
                }
              }
              _updateSampleCount() {
                const strength = this._v3SSSSStrength;
                const nSamples = I_SAMPLES_COUNT;
                const range = 3.0 ;
                const step = 2.0 * range / (nSamples - 1);
                for (let i = 0; i < nSamples; i++) {
                  const o = -3 + i * step;
                  const sign = o < 0.0 ? -1 : 1.0;
                  this._kernel[i].w = range * sign * Math.abs(o ** EXPONENT) / range ** EXPONENT;
                }
                for (let i = 0; i < nSamples; i++) {
                  const w0 = i > 0 ? Math.abs(this._kernel[i].w - this._kernel[i - 1].w) : 0.0;
                  const w1 = i < nSamples - 1 ? Math.abs(this._kernel[i].w - this._kernel[i + 1].w) : 0.0;
                  const area = (w0 + w1) / 2.0;
                  _vec3Temp.set(0);
                  this._profile(_vec3Temp, this._kernel[i].w);
                  _vec3Temp.multiplyScalar(area);
                  this._kernel[i].x = _vec3Temp.x;
                  this._kernel[i].y = _vec3Temp.y;
                  this._kernel[i].z = _vec3Temp.z;
                }
                const remainder = nSamples % 2;
                _vec4Temp.set(this._kernel[(nSamples - remainder) / 2]);
                for (let i = (nSamples - remainder) / 2; i > 0; i--) {
                  _vec4Temp2.set(this._kernel[i - 1]);
                  this._kernel[i].set(_vec4Temp2);
                }
                this._kernel[0].set(_vec4Temp);
                _vec3Temp.set(0.0);
                for (let i = 0; i < nSamples; i++) {
                  _vec3Temp.add3f(this._kernel[i].x, this._kernel[i].y, this._kernel[i].z);
                }
                for (let i = 0; i < nSamples; i++) {
                  this._kernel[i].x /= _vec3Temp.x;
                  this._kernel[i].y /= _vec3Temp.y;
                  this._kernel[i].z /= _vec3Temp.z;
                }
                this._kernel[0].x = (1.0 - strength.x) * 1.0 + strength.x * this._kernel[0].x;
                this._kernel[0].y = (1.0 - strength.y) * 1.0 + strength.y * this._kernel[0].y;
                this._kernel[0].z = (1.0 - strength.z) * 1.0 + strength.z * this._kernel[0].z;
                for (let i = 1; i < nSamples; i++) {
                  this._kernel[i].x *= strength.x;
                  this._kernel[i].y *= strength.y;
                  this._kernel[i].z *= strength.z;
                }
              }
              _init() {
                for (let i = 0; i < I_SAMPLES_COUNT; i++) {
                  this._kernel[i] = new Vec4();
                }
                this._updateSampleCount();
              }
              constructor() {
                this._v3SSSSStrength = new Vec3(0.48, 0.41, 0.28);
                this._v3SSSSFallOff = new Vec3(1.0, 0.37, 0.3);
                this._kernel = [];
                this._init();
              }
            }
            class SkinPass extends SettingPass {
              constructor(...args) {
                super(...args);
                this.name = 'SkinPass';
                this.effectName = 'pipeline/ssss-blur';
                this.outputNames = ['SSSSBlur', 'SSSSBlurDS'];
                this.ssssBlurData = new SSSSBlurData();
                this._activate = false;
                this.enableInAllEditorCamera = true;
              }
              checkEnable(camera) {
                const ppl = cclegacy.director.root.pipeline;
                let enable = hasSkinObject(ppl);
                if (enable) {
                  if (!this._activate) {
                    if (!ppl.getMacroBool('CC_USE_FLOAT_OUTPUT')) {
                      warnID(16303);
                    }
                    if (!ppl.pipelineSceneData.standardSkinModel) {
                      warnID(16304);
                    }
                    this._activate = true;
                  }
                  enable = forceEnableFloatOutput(ppl);
                }
                return enable;
              }
              render(camera, ppl) {
                var _this$lastPass;
                passContext.material = this.material;
                const inputRT = (_this$lastPass = this.lastPass) == null ? undefined : _this$lastPass.slotName(camera, 0);
                const inputDS = passContext.depthSlotName;
                this._buildSSSSBlurPass(camera, ppl, inputRT, inputDS);
                this._buildSpecularPass(camera, ppl, inputRT, inputDS);
              }
              _buildSSSSBlurPass(camera, ppl, inputRT, inputDS) {
                const cameraID = getCameraUniqueID(camera);
                const pipelineSceneData = ppl.pipelineSceneData;
                let halfExtents = new Vec3(0.2, 0.2, 0.2);
                const standardSkinModel = pipelineSceneData.standardSkinModel;
                const skinMaterialModel = pipelineSceneData.skinMaterialModel;
                if (standardSkinModel && standardSkinModel.worldBounds) {
                  halfExtents = standardSkinModel.worldBounds.halfExtents;
                } else if (skinMaterialModel && skinMaterialModel.worldBounds) {
                  halfExtents = skinMaterialModel.worldBounds.halfExtents;
                }
                const boundingBox = Math.min(halfExtents.x, halfExtents.y, halfExtents.z) * 2.0;
                const skin = pipelineSceneData.skin;
                const ssssBlurRTName = super.slotName(camera, 0);
                const ssssBlurDSName = super.slotName(camera, 1);
                const copyInputDSPassLayoutName = 'copy-pass';
                const copyInputDSPass = `copyDS-pass${cameraID}`;
                let passIdx = COPY_INPUT_DS_PASS_INDEX;
                passContext.updatePassViewPort().addRenderPass(copyInputDSPassLayoutName, copyInputDSPass).setClearFlag(ClearFlagBit.COLOR).setClearColor(1.0, 0, 0, 0).setPassInput(inputDS, 'depthRaw').addRasterView(ssssBlurDSName, Format.RGBA8).blitScreen(passIdx).version();
                passIdx = SSSS_BLUR_X_PASS_INDEX;
                const ssssblurXPassLayoutName = 'ssss-blurX';
                const ssssblurXPassPassName = `ssss-blurX${cameraID}`;
                this.material.setProperty('blurInfo', new Vec4(camera.fov, skin.blurRadius, boundingBox, skin.sssIntensity), passIdx);
                this.material.setProperty('kernel', this.ssssBlurData.kernel, passIdx);
                passContext.updatePassViewPort().addRenderPass(ssssblurXPassLayoutName, ssssblurXPassPassName).setPassInput(inputRT, 'colorTex').setPassInput(ssssBlurDSName, 'depthTex').setClearFlag(ClearFlagBit.COLOR).setClearColor(0, 0, 0, 1).addRasterView(ssssBlurRTName, getRTFormatBeforeToneMapping(ppl)).blitScreen(passIdx).version();
                passIdx = SSSS_BLUR_Y_PASS_INDEX;
                const ssssblurYPassLayoutName = 'ssss-blurY';
                const ssssblurYPassPassName = `ssss-blurY${cameraID}`;
                this.material.setProperty('blurInfo', new Vec4(camera.fov, skin.blurRadius, boundingBox, skin.sssIntensity), passIdx);
                this.material.setProperty('kernel', this.ssssBlurData.kernel, passIdx);
                passContext.updatePassViewPort().addRenderPass(ssssblurYPassLayoutName, ssssblurYPassPassName).setPassInput(ssssBlurRTName, 'colorTex').setPassInput(ssssBlurDSName, 'depthTex').setClearFlag(ClearFlagBit.NONE).setClearColor(0, 0, 0, 1).addRasterView(inputRT, getRTFormatBeforeToneMapping(ppl)).blitScreen(passIdx).version();
              }
              _buildSpecularPass(camera, ppl, inputRT, inputDS) {
                const cameraID = getCameraUniqueID(camera);
                const layoutName = 'specular-pass';
                const passName = `specular-pass${cameraID}`;
                passContext.updatePassViewPort().addRenderPass(layoutName, passName).setClearFlag(ClearFlagBit.NONE).setClearColor(0, 0, 0, 1).addRasterView(inputRT, getRTFormatBeforeToneMapping(ppl), true).setClearFlag(ClearFlagBit.NONE).setClearDepthColor(camera.clearDepth, camera.clearStencil, 0, 1).addRasterView(inputDS, Format.DEPTH_STENCIL, true).version();
                const pass = passContext.pass;
                const shadowPass = passContext.shadowPass;
                if (shadowPass) {
                  for (const dirShadowName of shadowPass.mainLightShadows) {
                    if (ppl.containsResource(dirShadowName)) {
                      pass.addTexture(dirShadowName, 'cc_shadowMap', getShadowMapSampler());
                    }
                  }
                  for (const spotShadowName of shadowPass.spotLightShadows) {
                    if (ppl.containsResource(spotShadowName)) {
                      pass.addTexture(spotShadowName, 'cc_spotShadowMap', getShadowMapSampler());
                    }
                  }
                }
                pass.addQueue(QueueHint.RENDER_OPAQUE, 'default').addSceneOfCamera(camera, new LightInfo(), SceneFlags.TRANSPARENT_OBJECT | SceneFlags.CUTOUT_OBJECT);
                pass.addQueue(QueueHint.RENDER_TRANSPARENT, 'forward-add').addSceneOfCamera(camera, new LightInfo(), SceneFlags.TRANSPARENT_OBJECT | SceneFlags.CUTOUT_OBJECT);
              }
              slotName(camera, index = 0) {
                return this.lastPass.slotName(camera, index);
              }
            }

            class PostFinalPass extends BasePass {
              constructor(...args) {
                super(...args);
                this.name = 'PostFinalPass';
                this.outputNames = ['PostFinalColor'];
                this.effectName = 'pipeline/post-process/post-final';
                this.enableInAllEditorCamera = true;
              }
              render(camera, ppl) {
                if (!this.lastPass) {
                  return;
                }
                passContext.clearFlag = camera.clearFlag & ClearFlagBit.COLOR;
                Vec4.set(passContext.clearColor, camera.clearColor.x, camera.clearColor.y, camera.clearColor.z, camera.clearColor.w);
                passContext.material = this.material;
                const cameraID = getCameraUniqueID(camera);
                const input0 = this.lastPass.slotName(camera, 0);
                const slot0 = this.slotName(camera, 0);
                const isOffScreen = false;
                const fb = camera.window.framebuffer;
                const ct = fb && fb.colorTextures[0];
                const format = ct ? ct.format : Format.RGBA8;
                const shadingScale = passContext.shadingScale;
                passContext.updatePassViewPort(1 / shadingScale, 1 / shadingScale).addRenderPass('post-final', `${this.name}${cameraID}`).setPassInput(input0, 'inputTexture').addRasterView(slot0, format, isOffScreen).blitScreen(0);
                this.renderProfiler(camera);
              }
            }

            class DofPass extends SettingPass {
              constructor(...args) {
                super(...args);
                this.name = 'DOFPass';
                this.effectName = 'pipeline/post-process/dof';
                this.outputNames = ['DOFColor'];
              }
              get setting() {
                return getSetting(DOF);
              }
              checkEnable(camera) {
                let enable = super.checkEnable(camera);
                if (disablePostProcessForDebugView()) {
                  enable = false;
                }
                return enable;
              }
              render(camera, ppl) {
                const cameraID = getCameraUniqueID(camera);
                passContext.clearFlag = ClearFlagBit.COLOR;
                Vec4.set(passContext.clearColor, 0, 0, 0, 1);
                const passViewport = passContext.passViewport;
                passContext.material = this.material;
                const setting = this.setting;
                const width = passViewport.width;
                const height = passViewport.height;
                const cocParams = new Vec4(setting.focusDistance, setting.focusRange, setting.bokehRadius, 0.0);
                const mainTexTexelSize = new Vec4(1.0 / width, 1.0 / height, width, height);
                this.material.setProperty('cocParams', cocParams);
                this.material.setProperty('mainTexTexelSize', mainTexTexelSize);
                const slot = this.slotName(camera, 0);
                const colorTex = this.lastPass.slotName(camera, 0);
                const depthTex = this.lastPass.slotName(camera, 1);
                const outputCOC = `DOF_CIRCLE_OF_CONFUSION${cameraID}`;
                passContext.updatePassViewPort().addRenderPass('dof-coc', `dof-coc${cameraID}`).setPassInput(depthTex, 'DepthTex').addRasterView(outputCOC, Format.RGBA8).blitScreen(0).version();
                const outputPrefilter = `DOF_PREFILTER${cameraID}`;
                passContext.updatePassViewPort(0.5).addRenderPass('dof-prefilter', `dof-prefilter${cameraID}`).setPassInput(colorTex, 'colorTex').setPassInput(outputCOC, 'cocTex').addRasterView(outputPrefilter, Format.RGBA8).blitScreen(1).version();
                const outputBokeh = `DOF_BOKEH${cameraID}`;
                passContext.updatePassViewPort(0.5).addRenderPass('dof-bokeh', `dof-bokeh${cameraID}`).setPassInput(outputPrefilter, 'prefilterTex').addRasterView(outputBokeh, Format.RGBA8).blitScreen(2).version();
                const outputFilter = `DOF_FILTER${cameraID}`;
                passContext.updatePassViewPort(0.5).addRenderPass('dof-filter', `dof-filter${cameraID}`).setPassInput(outputBokeh, 'bokehTex').addRasterView(outputFilter, Format.RGBA8).blitScreen(3).version();
                passContext.updatePassViewPort().addRenderPass('dof-combine', `dof-combine${cameraID}`).setPassInput(outputFilter, 'filterTex').setPassInput(outputCOC, 'cocTex').setPassInput(colorTex, 'colorTex').addRasterView(slot, Format.RGBA8).blitScreen(4).version();
              }
            }

            class PostProcessBuilder {
              constructor() {
                this.pipelines = new Map();
                this.init();
              }
              onGlobalPipelineStateChanged() {
                const passes = this.pipelines.get('forward');
                if (passes !== undefined) {
                  for (let i = 0; i < passes.length; i++) {
                    const pass = passes[i];
                    if (typeof pass.onGlobalPipelineStateChanged === 'function') {
                      pass.onGlobalPipelineStateChanged();
                    }
                  }
                }
              }
              init() {
                const forward = new ForwardPass();
                const forwardFinal = new ForwardFinalPass();
                const shadowPass = new ShadowPass();
                this.addPass(shadowPass, 'default');
                this.addPass(forward, 'default');
                this.addPass(new ForwardTransparencySimplePass(), 'default');
                this.addPass(forwardFinal, 'default');
                this.addPass(shadowPass);
                this.addPass(forward);
                this.addPass(new SkinPass());
                this.addPass(new HBAOPass());
                this.addPass(new FloatOutputProcessPass());
                this.addPass(new ForwardTransparencyPass());
                this.addPass(new DofPass());
                this.addPass(new TAAPass());
                this.addPass(new FxaaPass());
                this.addPass(new ColorGradingPass());
                this.addPass(new BlitScreenPass());
                this.addPass(new BloomPass());
                this.addPass(new FSRPass());
                this.addPass(new PostFinalPass());
              }
              getPass(passClass, pipelineName = 'forward') {
                const pp = this.pipelines.get(pipelineName);
                return pp && pp.find(p => p instanceof passClass);
              }
              addPass(pass, pipelineName = 'forward') {
                let pp = this.pipelines.get(pipelineName);
                if (!pp) {
                  pp = [];
                  this.pipelines.set(pipelineName, pp);
                }
                const oldIdx = pp.findIndex(p => p.name === pass.name);
                if (oldIdx !== -1) {
                  pp.splice(oldIdx, 1);
                }
                pp.push(pass);
              }
              insertPass(pass, passClass, pipelineName = 'forward') {
                const pp = this.pipelines.get(pipelineName);
                if (pp) {
                  const oldIdx = pp.findIndex(p => p.name === pass.name);
                  if (oldIdx !== -1) {
                    pp.splice(oldIdx, 1);
                  }
                  const idx = pp.findIndex(p => p instanceof passClass);
                  if (idx !== -1) {
                    pp.splice(idx + 1, 0, pass);
                  }
                }
              }
              initEditor() {
                director.root.cameraList.forEach(cam => {
                  if (cam.name === 'Editor Camera') {
                    cam.usePostProcess = cam.projectionType === CameraProjection.PERSPECTIVE;
                  }
                });
              }
              applyPreviewCamera(camera) {
                if (!camera.node.parent) return;
                const camComp = camera.node.parent.getComponent(Camera);
                const oriCamera = camComp && camComp.camera;
                if (oriCamera) {
                  camera.postProcess = oriCamera.postProcess;
                  camera.usePostProcess = oriCamera.usePostProcess;
                }
              }
              resortEditorCameras(cameras) {
                const newCameras = [];
                for (let i = 0; i < cameras.length; i++) {
                  const c = cameras[i];
                  if (c.name === 'Editor Camera' || c.name === 'Editor UIGizmoCamera' || c.name === 'Scene Gizmo Camera') {
                    newCameras.push(c);
                  }
                }
                for (let i = 0; i < cameras.length; i++) {
                  const c = cameras[i];
                  if (newCameras.indexOf(c) === -1) {
                    newCameras.push(c);
                  }
                }
                return newCameras;
              }
              setup(cameras, ppl) {
                passContext.ppl = ppl;
                passContext.shadowPass = undefined;
                passContext.forwardPass = undefined;
                passContext.depthSlotName = '';
                passContext.isFinalCamera = false;
                passContext.isFinalPass = false;
                let globalPP;
                for (let i = 0; i < PostProcess.all.length; i++) {
                  const pp = PostProcess.all[i];
                  if (pp.global) {
                    globalPP = pp;
                  }
                }
                for (let i = 0; i < cameras.length; i++) {
                  const camera = cameras[i];
                  if (!camera.scene) {
                    continue;
                  }
                  ppl.update(camera);
                  if (i === cameras.length - 1) {
                    passContext.isFinalCamera = true;
                  }
                  ppl.addBuiltinReflectionProbePass(camera);
                  passContext.postProcess = camera.postProcess || globalPP;
                  director.root.pipelineEvent.emit(PipelineEventType.RENDER_CAMERA_BEGIN, camera);
                  this.renderCamera(camera, ppl);
                }
              }
              getCameraPipelineName(camera) {
                let pipelineName = camera.pipeline;
                if (!pipelineName && camera.usePostProcess) {
                  pipelineName = 'forward';
                } else {
                  pipelineName = 'default';
                }
                return pipelineName;
              }
              getCameraPasses(camera) {
                const pipelineName = this.getCameraPipelineName(camera);
                return this.pipelines.get(pipelineName) || [];
              }
              renderCamera(camera, ppl) {
                passContext.passPathName = `${getCameraUniqueID(camera)}`;
                passContext.camera = camera;
                passContext.updateViewPort();
                const passes = this.getCameraPasses(camera);
                const taaPass = passes.find(p => p instanceof TAAPass);
                if (taaPass && taaPass.checkEnable(camera)) {
                  taaPass.applyCameraJitter(camera);
                  taaPass.updateSample();
                }
                const floatOutputPass = passes.find(p => p instanceof FloatOutputProcessPass);
                let lastPass;
                for (let i = 0; i < passes.length; i++) {
                  const pass = passes[i];
                  if (!pass.checkEnable(camera)) {
                    continue;
                  }
                  if (i === passes.length - 1) {
                    passContext.isFinalPass = true;
                  }
                  if (pass.name === 'BloomPass') {
                    pass.hdrInputName = floatOutputPass === undefined || floatOutputPass === null ? '' : floatOutputPass.getHDRInputName();
                  }
                  pass.lastPass = lastPass;
                  pass.render(camera, ppl);
                  lastPass = pass;
                }
              }
            }

            setCustomPipeline('Forward', new PostProcessBuilder());
            setCustomPipeline('Custom', new PostProcessBuilder());

            var index = /*#__PURE__*/Object.freeze({
                __proto__: null,
                BasePass: BasePass,
                BlitScreen: BlitScreen,
                BlitScreenPass: BlitScreenPass,
                Bloom: Bloom,
                BloomPass: BloomPass,
                COPY_INPUT_DS_PASS_INDEX: COPY_INPUT_DS_PASS_INDEX,
                ColorGrading: ColorGrading,
                ColorGradingPass: ColorGradingPass,
                DOF: DOF,
                DofPass: DofPass,
                EXPONENT: EXPONENT,
                FSR: FSR,
                FSRPass: FSRPass,
                FloatOutputProcessPass: FloatOutputProcessPass,
                ForwardFinalPass: ForwardFinalPass,
                ForwardPass: ForwardPass,
                ForwardTransparencyPass: ForwardTransparencyPass,
                ForwardTransparencySimplePass: ForwardTransparencySimplePass,
                FxaaPass: FxaaPass,
                HBAO: HBAO,
                I_SAMPLES_COUNT: I_SAMPLES_COUNT,
                PostFinalPass: PostFinalPass,
                PostProcess: PostProcess,
                PostProcessBuilder: PostProcessBuilder,
                PostProcessSetting: PostProcessSetting,
                SSSSBlurData: SSSSBlurData,
                SSSS_BLUR_X_PASS_INDEX: SSSS_BLUR_X_PASS_INDEX,
                SSSS_BLUR_Y_PASS_INDEX: SSSS_BLUR_Y_PASS_INDEX,
                SettingPass: SettingPass,
                ShadowPass: ShadowPass,
                SkinPass: SkinPass,
                TAA: TAA,
                TAAPass: TAAPass,
                disablePostProcessForDebugView: disablePostProcessForDebugView,
                forceEnableFloatOutput: forceEnableFloatOutput,
                getRTFormatBeforeToneMapping: getRTFormatBeforeToneMapping,
                getShadowMapSampler: getShadowMapSampler
            });
            exports("postProcess", index);

        })
    };
}));
