System.register("q-bundled:///fs/cocos/rendering/custom/web-pipeline-types.js", ["../../core/index.js", "../../gfx/index.js", "../../render-scene/scene/index.js", "../define.js", "../instanced-buffer.js", "../pipeline-state-manager.js", "./types.js", "../../asset/asset-manager/index.js"], function (_export, _context) {
  "use strict";

  var Mat4, RecyclePool, CoreColor, cclegacy, Quat, Vec4, Vec2, Vec3, toRadian, Color, deviceManager, Camera, CSMLevel, LightType, PCFType, ShadowType, SetIndex, supportsR32FloatTexture, InstancedBuffer, instancingCompareFn, PipelineStateManager, SceneFlags, UpdateFrequency, builtinResMgr, _uboVec, _uboVec3, _uboCol, _matView, _mulMatView, DrawInstance, instancePool, CC_USE_RGBE_OUTPUT, ProbeHelperQueue, WebSetter, RenderDrawQueue, RenderInstancingQueue, RenderQueueQuery, RenderQueue;
  function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
  function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
  function _createForOfIteratorHelperLoose(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (it) return (it = it.call(o)).next.bind(it); if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; return function () { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
  function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
  function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
  function setTextureUBOView(setter, cfg, layout) {
    if (layout === void 0) {
      layout = 'default';
    }
    var skybox = cfg.skybox;
    var director = cclegacy.director;
    var root = director.root;
    var pipeline = root.pipeline;
    if (skybox.reflectionMap) {
      var texture = skybox.reflectionMap.getGFXTexture();
      var sampler = root.device.getSampler(skybox.reflectionMap.getSamplerInfo());
      setter.setTexture('cc_environment', texture);
      setter.setSampler('cc_environment', sampler);
    } else {
      var envmap = skybox.envmap ? skybox.envmap : builtinResMgr.get('default-cube-texture');
      if (envmap) {
        var _texture = envmap.getGFXTexture();
        var _sampler = root.device.getSampler(envmap.getSamplerInfo());
        setter.setTexture('cc_environment', _texture);
        setter.setSampler('cc_environment', _sampler);
      }
    }
    var diffuseMap = skybox.diffuseMap ? skybox.diffuseMap : builtinResMgr.get('default-cube-texture');
    if (diffuseMap) {
      var _texture2 = diffuseMap.getGFXTexture();
      var _sampler2 = root.device.getSampler(diffuseMap.getSamplerInfo());
      setter.setTexture('cc_diffuseMap', _texture2);
      setter.setSampler('cc_diffuseMap', _sampler2);
    }
    if (!setter.hasSampler('cc_shadowMap')) {
      setter.setSampler('cc_shadowMap', pipeline.defaultSampler);
    }
    if (!setter.hasTexture('cc_shadowMap')) {
      setter.setTexture('cc_shadowMap', pipeline.defaultShadowTexture);
    }
    if (!setter.hasSampler('cc_spotShadowMap')) {
      setter.setSampler('cc_spotShadowMap', pipeline.defaultSampler);
    }
    if (!setter.hasTexture('cc_spotShadowMap')) {
      setter.setTexture('cc_spotShadowMap', pipeline.defaultShadowTexture);
    }
  }
  function setCameraUBOValues(setter, camera, cfg, scene, layoutName) {
    var _skybox$envmap;
    if (layoutName === void 0) {
      layoutName = 'default';
    }
    var director = cclegacy.director;
    var root = director.root;
    var pipeline = root.pipeline;
    var shadowInfo = cfg.shadows;
    var skybox = cfg.skybox;
    var shadingScale = cfg.shadingScale;
    // Camera
    if (camera) {
      setter.setMat4('cc_matView', camera.matView);
      setter.setMat4('cc_matViewInv', camera.node.worldMatrix);
      setter.setMat4('cc_matProj', camera.matProj);
      setter.setMat4('cc_matProjInv', camera.matProjInv);
      setter.setMat4('cc_matViewProj', camera.matViewProj);
      setter.setMat4('cc_matViewProjInv', camera.matViewProjInv);
      _uboVec.set(camera.surfaceTransform, camera.cameraUsage, Math.cos(toRadian(skybox.getRotationAngle())), Math.sin(toRadian(skybox.getRotationAngle())));
      setter.setVec4('cc_surfaceTransform', _uboVec);
      _uboVec.set(camera.exposure, 1.0 / camera.exposure, cfg.isHDR ? 1.0 : 0.0, 1.0 / Camera.standardExposureValue);
      setter.setVec4('cc_exposure', _uboVec);
    }
    if (camera) {
      _uboVec.set(camera.position.x, camera.position.y, camera.position.z, pipeline.getCombineSignY());
    } else {
      _uboVec.set(0, 0, 0, pipeline.getCombineSignY());
    }
    setter.setVec4('cc_cameraPos', _uboVec);
    _uboVec.set(cfg.shadingScale, cfg.shadingScale, 1.0 / cfg.shadingScale, 1.0 / cfg.shadingScale);
    setter.setVec4('cc_screenScale', _uboVec);
    var mainLight = scene && scene.mainLight;
    if (mainLight) {
      var shadowEnable = mainLight.shadowEnabled && shadowInfo.type === ShadowType.ShadowMap ? 1.0 : 0.0;
      _uboVec.set(mainLight.direction.x, mainLight.direction.y, mainLight.direction.z, shadowEnable);
      setter.setVec4('cc_mainLitDir', _uboVec);
      var r = mainLight.color.x;
      var g = mainLight.color.y;
      var b = mainLight.color.z;
      if (mainLight.useColorTemperature) {
        r *= mainLight.colorTemperatureRGB.x;
        g *= mainLight.colorTemperatureRGB.y;
        b *= mainLight.colorTemperatureRGB.z;
      }
      var w = mainLight.illuminance;
      if (cfg.isHDR && camera) {
        w *= camera.exposure;
      }
      _uboVec.set(r, g, b, w);
      setter.setVec4('cc_mainLitColor', _uboVec);
    } else {
      _uboVec.set(0, 0, 1, 0);
      setter.setVec4('cc_mainLitDir', _uboVec);
      _uboVec.set(0, 0, 0, 0);
      setter.setVec4('cc_mainLitColor', _uboVec);
    }
    var ambient = cfg.ambient;
    var skyColor = ambient.skyColor;
    if (cfg.isHDR) {
      skyColor.w = ambient.skyIllum * (camera ? camera.exposure : 1);
    } else {
      skyColor.w = ambient.skyIllum;
    }
    _uboVec.set(skyColor.x, skyColor.y, skyColor.z, skyColor.w);
    setter.setVec4('cc_ambientSky', _uboVec);
    _uboVec.set(ambient.groundAlbedo.x, ambient.groundAlbedo.y, ambient.groundAlbedo.z, skybox.envmap ? (_skybox$envmap = skybox.envmap) === null || _skybox$envmap === void 0 ? void 0 : _skybox$envmap.mipmapLevel : 1.0);
    setter.setVec4('cc_ambientGround', _uboVec);
    var fog = cfg.fog;
    var colorTempRGB = fog.colorArray;
    _uboVec.set(colorTempRGB.x, colorTempRGB.y, colorTempRGB.z, colorTempRGB.z);
    setter.setVec4('cc_fogColor', _uboVec);
    _uboVec.set(fog.fogStart, fog.fogEnd, fog.fogDensity, 0.0);
    setter.setVec4('cc_fogBase', _uboVec);
    _uboVec.set(fog.fogTop, fog.fogRange, fog.fogAtten, 0.0);
    setter.setVec4('cc_fogAdd', _uboVec);
    if (camera) {
      _uboVec.set(camera.nearClip, camera.farClip, camera.getClipSpaceMinz(), 0.0);
      setter.setVec4('cc_nearFar', _uboVec);
      _uboVec.set(camera.viewport.x, camera.viewport.y, shadingScale * camera.window.width * camera.viewport.z, shadingScale * camera.window.height * camera.viewport.w);
      setter.setVec4('cc_viewPort', _uboVec);
    }
  }
  function getLayoutId(passLayout, phaseLayout) {
    var r = cclegacy.rendering;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return r.getPhaseID(r.getPassID(passLayout), phaseLayout);
  }
  function getPassIndexFromLayout(subModel, phaseLayoutId) {
    var passes = subModel.passes;
    for (var k = 0; k < passes.length; k++) {
      if (passes[k].phaseID === phaseLayoutId) {
        return k;
      }
    }
    return -1;
  }
  function setShadowUBOLightView(setter, camera, light, csmLevel, layout) {
    if (layout === void 0) {
      layout = 'default';
    }
    var director = cclegacy.director;
    var pipeline = director.root.pipeline;
    var device = pipeline.device;
    var sceneData = pipeline.pipelineSceneData;
    var shadowInfo = sceneData.shadows;
    if (shadowInfo.type === ShadowType.Planar) {
      return;
    }
    var csmLayers = sceneData.csmLayers;
    var packing = supportsR32FloatTexture(device) ? 0.0 : 1.0;
    var cap = pipeline.device.capabilities;
    // ShadowMap
    if (shadowInfo.enabled) {
      if (shadowInfo.type === ShadowType.ShadowMap) {
        // update CSM layers
        if (light && light.node && light.type === LightType.DIRECTIONAL) {
          csmLayers.update(sceneData, camera);
        }
      }
    }
    switch (light.type) {
      case LightType.DIRECTIONAL:
        {
          var mainLight = light;
          if (shadowInfo.enabled && mainLight && mainLight.shadowEnabled) {
            if (shadowInfo.type === ShadowType.ShadowMap) {
              var near = 0.1;
              var far = 0;
              var matShadowView;
              var matShadowProj;
              var matShadowViewProj;
              var levelCount = 0;
              if (mainLight.shadowFixedArea || mainLight.csmLevel === CSMLevel.LEVEL_1) {
                matShadowView = csmLayers.specialLayer.matShadowView;
                matShadowProj = csmLayers.specialLayer.matShadowProj;
                matShadowViewProj = csmLayers.specialLayer.matShadowViewProj;
                if (mainLight.shadowFixedArea) {
                  near = mainLight.shadowNear;
                  far = mainLight.shadowFar;
                  levelCount = 0;
                } else {
                  near = 0.1;
                  far = csmLayers.specialLayer.shadowCameraFar;
                  levelCount = 1;
                }
                _uboVec.set(LightType.DIRECTIONAL, packing, mainLight.shadowNormalBias, 0);
                setter.setVec4('cc_shadowLPNNInfo', _uboVec);
              } else {
                var layer = csmLayers.layers[csmLevel];
                matShadowView = layer.matShadowView;
                matShadowProj = layer.matShadowProj;
                matShadowViewProj = layer.matShadowViewProj;
                near = layer.splitCameraNear;
                far = layer.splitCameraFar;
                levelCount = mainLight.csmLevel;
              }
              setter.setMat4('cc_matLightView', matShadowView);
              _uboVec.set(matShadowProj.m10, matShadowProj.m14, matShadowProj.m11, matShadowProj.m15);
              setter.setVec4('cc_shadowProjDepthInfo', _uboVec);
              _uboVec.set(matShadowProj.m00, matShadowProj.m05, 1.0 / matShadowProj.m00, 1.0 / matShadowProj.m05);
              setter.setVec4('cc_shadowProjInfo', _uboVec);
              setter.setMat4('cc_matLightViewProj', matShadowViewProj);
              _uboVec.set(near, far, 0, 1.0 - mainLight.shadowSaturation);
              setter.setVec4('cc_shadowNFLSInfo', _uboVec);
              _uboVec.set(LightType.DIRECTIONAL, packing, mainLight.shadowNormalBias, levelCount);
              setter.setVec4('cc_shadowLPNNInfo', _uboVec);
              _uboVec.set(shadowInfo.size.x, shadowInfo.size.y, mainLight.shadowPcf, mainLight.shadowBias);
              setter.setVec4('cc_shadowWHPBInfo', _uboVec);
            }
          }
          break;
        }
      case LightType.SPOT:
        {
          var spotLight = light;
          if (shadowInfo.enabled && spotLight && spotLight.shadowEnabled) {
            Mat4.invert(_matView, spotLight.node.getWorldMatrix());
            setter.setMat4('cc_matLightView', _matView);
            Mat4.perspective(_mulMatView, spotLight.angle, 1.0, 0.001, spotLight.range, true, cap.clipSpaceMinZ, cap.clipSpaceSignY, 0);
            var matShadowInvProj = _mulMatView.clone().invert();
            var _matShadowProj = _mulMatView.clone();
            Mat4.multiply(_matView, _mulMatView, _matView);
            setter.setMat4('cc_matLightViewProj', _matView);
            _uboVec.set(0.01, light.range, 0.0, 0.0);
            setter.setVec4('cc_shadowNFLSInfo', _uboVec);
            _uboVec.set(shadowInfo.size.x, shadowInfo.size.y, spotLight.shadowPcf, spotLight.shadowBias);
            setter.setVec4('cc_shadowWHPBInfo', _uboVec);
            _uboVec.set(LightType.SPOT, packing, spotLight.shadowNormalBias, 0.0);
            setter.setVec4('cc_shadowLPNNInfo', _uboVec);
            _uboVec.set(_matShadowProj.m10, _matShadowProj.m14, _matShadowProj.m11, _matShadowProj.m15);
            setter.setVec4('cc_shadowProjDepthInfo', _uboVec);
            _uboVec.set(matShadowInvProj.m10, matShadowInvProj.m14, matShadowInvProj.m11, matShadowInvProj.m15);
            setter.setVec4('cc_shadowInvProjDepthInfo', _uboVec);
            _uboVec.set(_matShadowProj.m00, _matShadowProj.m05, 1.0 / _matShadowProj.m00, 1.0 / _matShadowProj.m05);
            setter.setVec4('cc_shadowProjInfo', _uboVec);
          }
          break;
        }
      case LightType.SPHERE:
        {
          _uboVec.set(shadowInfo.size.x, shadowInfo.size.y, 1.0, 0.0);
          setter.setVec4('cc_shadowWHPBInfo', _uboVec);
          _uboVec.set(LightType.SPHERE, packing, 0.0, 0.0);
          setter.setVec4('cc_shadowLPNNInfo', _uboVec);
          break;
        }
      case LightType.POINT:
        {
          _uboVec.set(shadowInfo.size.x, shadowInfo.size.y, 1.0, 0.0);
          setter.setVec4('cc_shadowWHPBInfo', _uboVec);
          _uboVec.set(LightType.POINT, packing, 0.0, 0.0);
          setter.setVec4('cc_shadowLPNNInfo', _uboVec);
          break;
        }
      default:
    }
    _uboCol.set(shadowInfo.shadowColor.x, shadowInfo.shadowColor.y, shadowInfo.shadowColor.z, shadowInfo.shadowColor.w);
    setter.setColor('cc_shadowColor', _uboCol);
  }
  function getPCFRadius(shadowInfo, mainLight) {
    var shadowMapSize = shadowInfo.size.x;
    switch (mainLight.shadowPcf) {
      case PCFType.HARD:
        return 0.0;
      case PCFType.SOFT:
        return 1.0 / (shadowMapSize * 0.5);
      case PCFType.SOFT_2X:
        return 2.0 / (shadowMapSize * 0.5);
      case PCFType.SOFT_4X:
        return 3.0 / (shadowMapSize * 0.5);
      default:
    }
    return 0.0;
  }
  function setShadowUBOView(setter, camera, layout) {
    if (layout === void 0) {
      layout = 'default';
    }
    var director = cclegacy.director;
    var pipeline = director.root.pipeline;
    var device = pipeline.device;
    var scene = director.getScene();
    var mainLight = camera && camera.scene ? camera.scene.mainLight : scene ? scene.renderScene.mainLight : null;
    var sceneData = pipeline.pipelineSceneData;
    var shadowInfo = sceneData.shadows;
    var csmLayers = sceneData.csmLayers;
    var csmSupported = sceneData.csmSupported;
    var packing = supportsR32FloatTexture(device) ? 0.0 : 1.0;
    if (mainLight && shadowInfo.enabled) {
      if (shadowInfo.type === ShadowType.ShadowMap) {
        if (mainLight.shadowEnabled) {
          if (mainLight.shadowFixedArea || mainLight.csmLevel === CSMLevel.LEVEL_1 || !csmSupported) {
            var matShadowView = csmLayers.specialLayer.matShadowView;
            var matShadowProj = csmLayers.specialLayer.matShadowProj;
            var matShadowViewProj = csmLayers.specialLayer.matShadowViewProj;
            var near = mainLight.shadowNear;
            var far = mainLight.shadowFar;
            setter.setMat4('cc_matLightView', matShadowView);
            _uboVec.set(matShadowProj.m10, matShadowProj.m14, matShadowProj.m11, matShadowProj.m15);
            setter.setVec4('cc_shadowProjDepthInfo', _uboVec);
            _uboVec.set(matShadowProj.m00, matShadowProj.m05, 1.0 / matShadowProj.m00, 1.0 / matShadowProj.m05);
            setter.setVec4('cc_shadowProjInfo', _uboVec);
            setter.setMat4('cc_matLightViewProj', matShadowViewProj);
            _uboVec.set(near, far, 0, 1.0 - mainLight.shadowSaturation);
            setter.setVec4('cc_shadowNFLSInfo', _uboVec);
            _uboVec.set(LightType.DIRECTIONAL, packing, mainLight.shadowNormalBias, 0);
            setter.setVec4('cc_shadowLPNNInfo', _uboVec);
          } else {
            var layerThreshold = getPCFRadius(shadowInfo, mainLight);
            for (var i = 0; i < mainLight.csmLevel; i++) {
              var layer = csmLayers.layers[i];
              var _matShadowView = layer.matShadowView;
              _uboVec.set(_matShadowView.m00, _matShadowView.m04, _matShadowView.m08, layerThreshold);
              setter.setVec4('cc_csmViewDir0', _uboVec, i);
              _uboVec.set(_matShadowView.m01, _matShadowView.m05, _matShadowView.m09, layer.splitCameraNear);
              setter.setVec4('cc_csmViewDir1', _uboVec, i);
              _uboVec.set(_matShadowView.m02, _matShadowView.m06, _matShadowView.m10, layer.splitCameraFar);
              setter.setVec4('cc_csmViewDir2', _uboVec, i);
              var csmAtlas = layer.csmAtlas;
              setter.setVec4('cc_csmAtlas', csmAtlas, i);
              var _matShadowViewProj = layer.matShadowViewProj;
              setter.setMat4('cc_matCSMViewProj', _matShadowViewProj, i);
              var _matShadowProj2 = layer.matShadowProj;
              _uboVec.set(_matShadowProj2.m10, _matShadowProj2.m14, _matShadowProj2.m11, _matShadowProj2.m15);
              setter.setVec4('cc_csmProjDepthInfo', _uboVec, i);
              _uboVec.set(_matShadowProj2.m00, _matShadowProj2.m05, 1.0 / _matShadowProj2.m00, 1.0 / _matShadowProj2.m05);
              setter.setVec4('cc_csmProjInfo', _uboVec, i);
            }
            _uboVec.set(mainLight.csmTransitionRange, 0, 0, 0);
            setter.setVec4('cc_csmSplitsInfo', _uboVec);
            _uboVec.set(0.1, mainLight.shadowDistance, 0, 1.0 - mainLight.shadowSaturation);
            setter.setVec4('cc_shadowNFLSInfo', _uboVec);
            _uboVec.set(LightType.DIRECTIONAL, packing, mainLight.shadowNormalBias, mainLight.csmLevel);
            setter.setVec4('cc_shadowLPNNInfo', _uboVec);
          }
          _uboVec.set(shadowInfo.size.x, shadowInfo.size.y, mainLight.shadowPcf, mainLight.shadowBias);
          setter.setVec4('cc_shadowWHPBInfo', _uboVec);
        }
      } else {
        Vec3.normalize(_uboVec3, shadowInfo.normal);
        _uboVec.set(_uboVec3.x, _uboVec3.y, _uboVec3.z, -shadowInfo.distance);
        setter.setVec4('cc_planarNDInfo', _uboVec);
        _uboVec.set(0, 0, 0, shadowInfo.planeBias);
        setter.setVec4('cc_shadowWHPBInfo', _uboVec);
      }
      setter.setMathColor('cc_shadowColor', shadowInfo.shadowColor);
    }
  }
  function recordCommand(cmdBuffer, _renderPass, pass, localDesc, shader, ia) {
    var pso;
    if (shader && ia) {
      pso = PipelineStateManager.getOrCreatePipelineState(deviceManager.gfxDevice, pass, shader, _renderPass, ia);
    }
    if (pso) {
      var _ia = ia;
      cmdBuffer.bindPipelineState(pso);
      cmdBuffer.bindDescriptorSet(SetIndex.MATERIAL, pass.descriptorSet);
      cmdBuffer.bindDescriptorSet(SetIndex.LOCAL, localDesc);
      cmdBuffer.bindInputAssembler(_ia);
      cmdBuffer.draw(_ia);
    }
  }
  _export({
    setTextureUBOView: setTextureUBOView,
    setCameraUBOValues: setCameraUBOValues,
    setShadowUBOLightView: setShadowUBOLightView,
    setShadowUBOView: setShadowUBOView,
    recordCommand: recordCommand
  });
  return {
    setters: [function (_coreIndexJs) {
      Mat4 = _coreIndexJs.Mat4;
      RecyclePool = _coreIndexJs.RecyclePool;
      CoreColor = _coreIndexJs.Color;
      cclegacy = _coreIndexJs.cclegacy;
      Quat = _coreIndexJs.Quat;
      Vec4 = _coreIndexJs.Vec4;
      Vec2 = _coreIndexJs.Vec2;
      Vec3 = _coreIndexJs.Vec3;
      toRadian = _coreIndexJs.toRadian;
    }, function (_gfxIndexJs) {
      Color = _gfxIndexJs.Color;
      deviceManager = _gfxIndexJs.deviceManager;
    }, function (_renderSceneSceneIndexJs) {
      Camera = _renderSceneSceneIndexJs.Camera;
      CSMLevel = _renderSceneSceneIndexJs.CSMLevel;
      LightType = _renderSceneSceneIndexJs.LightType;
      PCFType = _renderSceneSceneIndexJs.PCFType;
      ShadowType = _renderSceneSceneIndexJs.ShadowType;
    }, function (_defineJs) {
      SetIndex = _defineJs.SetIndex;
      supportsR32FloatTexture = _defineJs.supportsR32FloatTexture;
    }, function (_instancedBufferJs) {
      InstancedBuffer = _instancedBufferJs.InstancedBuffer;
      instancingCompareFn = _instancedBufferJs.instancingCompareFn;
    }, function (_pipelineStateManagerJs) {
      PipelineStateManager = _pipelineStateManagerJs.PipelineStateManager;
    }, function (_typesJs) {
      SceneFlags = _typesJs.SceneFlags;
      UpdateFrequency = _typesJs.UpdateFrequency;
    }, function (_assetAssetManagerIndexJs) {
      builtinResMgr = _assetAssetManagerIndexJs.builtinResMgr;
    }],
    execute: function () {
      _uboVec = new Vec4();
      _uboVec3 = new Vec3();
      _uboCol = new Color();
      _matView = new Mat4();
      _mulMatView = new Mat4();
      _export("DrawInstance", DrawInstance = /*#__PURE__*/function () {
        function DrawInstance(subModel, priority, hash, depth, shaderID, passIndex) {
          if (subModel === void 0) {
            subModel = null;
          }
          if (priority === void 0) {
            priority = 0;
          }
          if (hash === void 0) {
            hash = 0;
          }
          if (depth === void 0) {
            depth = 0;
          }
          if (shaderID === void 0) {
            shaderID = 0;
          }
          if (passIndex === void 0) {
            passIndex = 0;
          }
          this.subModel = void 0;
          this.priority = void 0;
          this.hash = void 0;
          this.depth = void 0;
          this.shaderID = void 0;
          this.passIndex = void 0;
          this.subModel = subModel;
          this.priority = priority;
          this.hash = hash;
          this.depth = depth;
          this.shaderID = shaderID;
          this.passIndex = passIndex;
        }
        var _proto = DrawInstance.prototype;
        _proto.update = function update(subModel, priority, hash, depth, shaderID, passIndex) {
          if (subModel === void 0) {
            subModel = null;
          }
          if (priority === void 0) {
            priority = 0;
          }
          if (hash === void 0) {
            hash = 0;
          }
          if (depth === void 0) {
            depth = 0;
          }
          if (shaderID === void 0) {
            shaderID = 0;
          }
          if (passIndex === void 0) {
            passIndex = 0;
          }
          this.subModel = subModel;
          this.priority = priority;
          this.hash = hash;
          this.depth = depth;
          this.shaderID = shaderID;
          this.passIndex = passIndex;
        };
        return DrawInstance;
      }());
      _export("instancePool", instancePool = new RecyclePool(function () {
        return new DrawInstance();
      }, 8));
      CC_USE_RGBE_OUTPUT = 'CC_USE_RGBE_OUTPUT';
      _export("ProbeHelperQueue", ProbeHelperQueue = /*#__PURE__*/function () {
        function ProbeHelperQueue() {
          this.probeMap = new Array();
          this.defaultId = getLayoutId('default', 'default');
        }
        var _proto2 = ProbeHelperQueue.prototype;
        _proto2.clear = function clear() {
          this.probeMap.length = 0;
        };
        _proto2.applyMacro = function applyMacro() {
          for (var _iterator = _createForOfIteratorHelperLoose(this.probeMap), _step; !(_step = _iterator()).done;) {
            var subModel = _step.value;
            var patches = [{
              name: CC_USE_RGBE_OUTPUT,
              value: true
            }];
            if (subModel.patches) {
              patches = patches.concat(subModel.patches);
            }
            subModel.onMacroPatchesStateChanged(patches);
          }
        };
        _proto2.removeMacro = function removeMacro() {
          for (var _iterator2 = _createForOfIteratorHelperLoose(this.probeMap), _step2; !(_step2 = _iterator2()).done;) {
            var subModel = _step2.value;
            if (!subModel.patches) continue;
            var patches = subModel.patches.filter(function (patch) {
              return patch.name !== CC_USE_RGBE_OUTPUT;
            });
            if (patches.length === 0) {
              subModel.onMacroPatchesStateChanged(null);
            } else {
              subModel.onMacroPatchesStateChanged(patches);
            }
          }
        };
        _proto2.addToProbeQueue = function addToProbeQueue(model, probeLayoutId) {
          var subModels = model.subModels;
          for (var j = 0; j < subModels.length; j++) {
            var subModel = subModels[j];

            //Filter transparent objects
            var isTransparent = subModel.passes[0].blendState.targets[0].blend;
            if (isTransparent) {
              continue;
            }
            var passIdx = getPassIndexFromLayout(subModel, probeLayoutId);
            var bUseReflectPass = true;
            if (passIdx < 0) {
              probeLayoutId = this.defaultId;
              passIdx = getPassIndexFromLayout(subModel, probeLayoutId);
              bUseReflectPass = false;
            }
            if (passIdx < 0) {
              continue;
            }
            if (!bUseReflectPass) {
              this.probeMap.push(subModel);
            }
          }
        };
        return ProbeHelperQueue;
      }());
      _export("WebSetter", WebSetter = /*#__PURE__*/function () {
        function WebSetter(data, lg) {
          // protected
          this._data = void 0;
          this._lg = void 0;
          this._vertID = -1;
          this._currBlock = void 0;
          this._currStage = '';
          this._currFrequency = UpdateFrequency.PER_PASS;
          this._currCount = void 0;
          this._currConstant = [];
          this._data = data;
          this._lg = lg;
        }
        var _proto3 = WebSetter.prototype;
        _proto3.setMat4 = function setMat4(name, mat, idx) {
          if (idx === void 0) {
            idx = 0;
          }
          WebSetter.setMat4(this._lg, this._data, name, mat, idx);
        };
        WebSetter.setMat4 = function setMat4(lg, data, name, mat, idx) {
          if (idx === void 0) {
            idx = 0;
          }
          var info = WebSetter.getConstantInfo(lg, data, name);
          Mat4.toArray(info.dataArr, mat, idx * 16);
          data.constants.set(info.constantID, info.dataArr);
        };
        _proto3.setQuaternion = function setQuaternion(name, quat, idx) {
          if (idx === void 0) {
            idx = 0;
          }
          WebSetter.setQuaternion(this._lg, this._data, name, quat, idx);
        };
        WebSetter.setQuaternion = function setQuaternion(lg, data, name, quat, idx) {
          if (idx === void 0) {
            idx = 0;
          }
          var info = WebSetter.getConstantInfo(lg, data, name);
          Quat.toArray(info.dataArr, quat, idx * 4);
          data.constants.set(info.constantID, info.dataArr);
        };
        _proto3.setColor = function setColor(name, color, idx) {
          if (idx === void 0) {
            idx = 0;
          }
          WebSetter.setColor(this._lg, this._data, name, color, idx);
        };
        WebSetter.setColor = function setColor(lg, data, name, color, idx) {
          if (idx === void 0) {
            idx = 0;
          }
          var info = WebSetter.getConstantInfo(lg, data, name);
          var currIdx = idx * 4;
          info.dataArr[0 + currIdx] = color.x;
          info.dataArr[1 + currIdx] = color.y;
          info.dataArr[2 + currIdx] = color.z;
          info.dataArr[3 + currIdx] = color.w;
          data.constants.set(info.constantID, info.dataArr);
        };
        _proto3.setMathColor = function setMathColor(name, color, idx) {
          if (idx === void 0) {
            idx = 0;
          }
          WebSetter.setMathColor(this._lg, this._data, name, color, idx);
        };
        WebSetter.setMathColor = function setMathColor(lg, data, name, color, idx) {
          if (idx === void 0) {
            idx = 0;
          }
          var info = WebSetter.getConstantInfo(lg, data, name);
          CoreColor.toArray(info.dataArr, color, idx * 4);
          data.constants.set(info.constantID, info.dataArr);
        };
        WebSetter.getConstantInfo = function getConstantInfo(lg, data, name) {
          var constantID = lg.constantIndex.get(name);
          if (constantID === undefined) {
            throw new Error("Constant with name " + name + " not found.");
          }
          var dataArr = data.constants.get(constantID) || [];
          return {
            constantID: constantID,
            dataArr: dataArr
          };
        };
        _proto3.setVec4 = function setVec4(name, vec, idx) {
          if (idx === void 0) {
            idx = 0;
          }
          WebSetter.setVec4(this._lg, this._data, name, vec, idx);
        };
        WebSetter.setVec4 = function setVec4(lg, data, name, vec, idx) {
          if (idx === void 0) {
            idx = 0;
          }
          var info = WebSetter.getConstantInfo(lg, data, name);
          Vec4.toArray(info.dataArr, vec, idx * 4);
          data.constants.set(info.constantID, info.dataArr);
        };
        _proto3.setVec2 = function setVec2(name, vec, idx) {
          if (idx === void 0) {
            idx = 0;
          }
          WebSetter.setVec2(this._lg, this._data, name, vec, idx);
        };
        WebSetter.setVec2 = function setVec2(lg, data, name, vec, idx) {
          if (idx === void 0) {
            idx = 0;
          }
          var info = WebSetter.getConstantInfo(lg, data, name);
          Vec2.toArray(info.dataArr, vec, idx * 2);
          data.constants.set(info.constantID, info.dataArr);
        };
        _proto3.setFloat = function setFloat(name, v, idx) {
          if (idx === void 0) {
            idx = 0;
          }
          WebSetter.setFloat(this._lg, this._data, name, v, idx);
        };
        WebSetter.setFloat = function setFloat(lg, data, name, v, idx) {
          if (idx === void 0) {
            idx = 0;
          }
          var info = WebSetter.getConstantInfo(lg, data, name);
          info.dataArr[0 + idx] = v;
          data.constants.set(info.constantID, info.dataArr);
        };
        _proto3.setArrayBuffer = function setArrayBuffer(name, arrayBuffer) {
          WebSetter.setArrayBuffer(this._lg, this._data, name, arrayBuffer);
        };
        WebSetter.setArrayBuffer = function setArrayBuffer(lg, data, name, arrayBuffer) {
          throw new Error('Method not implemented.');
        };
        _proto3.setBuffer = function setBuffer(name, buffer) {
          WebSetter.setBuffer(this._lg, this._data, name, buffer);
        };
        WebSetter.setBuffer = function setBuffer(lg, data, name, buffer) {
          var num = lg.attributeIndex.get(name);
          data.buffers.set(num, buffer);
        };
        _proto3.setTexture = function setTexture(name, texture) {
          WebSetter.setTexture(this._lg, this._data, name, texture);
        };
        WebSetter.setTexture = function setTexture(lg, data, name, texture) {
          var num = lg.attributeIndex.get(name);
          data.textures.set(num, texture);
        };
        _proto3.setReadWriteBuffer = function setReadWriteBuffer(name, buffer) {
          WebSetter.setReadWriteBuffer(this._lg, this._data, name, buffer);
        };
        WebSetter.setReadWriteBuffer = function setReadWriteBuffer(lg, data, name, buffer) {
          var num = lg.attributeIndex.get(name);
          data.buffers.set(num, buffer);
        };
        _proto3.setReadWriteTexture = function setReadWriteTexture(name, texture) {
          WebSetter.setReadWriteTexture(this._lg, this._data, name, texture);
        };
        WebSetter.setReadWriteTexture = function setReadWriteTexture(lg, data, name, texture) {
          var num = lg.attributeIndex.get(name);
          data.textures.set(num, texture);
        };
        _proto3.setSampler = function setSampler(name, sampler) {
          WebSetter.setSampler(this._lg, this._data, name, sampler);
        };
        WebSetter.setSampler = function setSampler(lg, data, name, sampler) {
          var num = lg.attributeIndex.get(name);
          data.samplers.set(num, sampler);
        };
        _proto3.getParentLayout = function getParentLayout() {
          var director = cclegacy.director;
          var root = director.root;
          var pipeline = root.pipeline;
          var parId = pipeline.renderGraph.getParent(this._vertID);
          var layoutName = pipeline.renderGraph.getLayout(parId);
          return layoutName;
        };
        _proto3.getCurrentLayout = function getCurrentLayout() {
          var director = cclegacy.director;
          var root = director.root;
          var pipeline = root.pipeline;
          var layoutName = pipeline.renderGraph.getLayout(this._vertID);
          return layoutName;
        };
        _proto3.setBuiltinCameraConstants = function setBuiltinCameraConstants(camera) {
          var director = cclegacy.director;
          var root = director.root;
          var pipeline = root.pipeline;
          var layoutName = this.getParentLayout();
          setCameraUBOValues(this, camera, pipeline.pipelineSceneData, camera.scene, layoutName);
        };
        _proto3.setBuiltinDirectionalLightFrustumConstants = function setBuiltinDirectionalLightFrustumConstants(camera, light, csmLevel) {
          if (csmLevel === void 0) {
            csmLevel = 0;
          }
          setShadowUBOLightView(this, camera, light, csmLevel);
        };
        _proto3.setBuiltinSpotLightFrustumConstants = function setBuiltinSpotLightFrustumConstants(light) {
          setShadowUBOLightView(this, null, light, 0);
        };
        _proto3.setBuiltinDirectionalLightConstants = function setBuiltinDirectionalLightConstants(light, camera) {
          setShadowUBOView(this, null, this.getParentLayout());
        };
        _proto3.setBuiltinSphereLightConstants = function setBuiltinSphereLightConstants(light, camera) {
          var director = cclegacy.director;
          var pipeline = director.root.pipeline;
          var sceneData = pipeline.pipelineSceneData;
          _uboVec.set(light.position.x, light.position.y, light.position.z, LightType.SPHERE);
          this.setVec4('cc_lightPos', _uboVec);
          _uboVec.set(light.size, light.range, 0.0, 0.0);
          this.setVec4('cc_lightSizeRangeAngle', _uboVec);
          var isHDR = sceneData.isHDR;
          var lightMeterScale = 10000.0;
          _uboVec.set(light.color.x, light.color.y, light.color.z, 0);
          if (light.useColorTemperature) {
            var finalColor = light.finalColor;
            _uboVec.x = finalColor.x;
            _uboVec.y = finalColor.y;
            _uboVec.z = finalColor.z;
          }
          if (isHDR) {
            _uboVec.w = light.luminance * camera.exposure * lightMeterScale;
          } else {
            _uboVec.w = light.luminance;
          }
          this.setVec4('cc_lightColor', _uboVec);
        };
        _proto3.setBuiltinSpotLightConstants = function setBuiltinSpotLightConstants(light, camera) {
          var director = cclegacy.director;
          var pipeline = director.root.pipeline;
          var sceneData = pipeline.pipelineSceneData;
          var shadowInfo = sceneData.shadows;
          _uboVec.set(light.position.x, light.position.y, light.position.z, LightType.SPOT);
          this.setVec4('cc_lightPos', _uboVec);
          _uboVec.set(light.size, light.range, light.spotAngle, shadowInfo.enabled && light.shadowEnabled && shadowInfo.type === ShadowType.ShadowMap ? 1 : 0);
          this.setVec4('cc_lightSizeRangeAngle', _uboVec);
          _uboVec.set(light.direction.x, light.direction.y, light.direction.z, 0);
          this.setVec4('cc_lightDir', _uboVec);
          var isHDR = sceneData.isHDR;
          var lightMeterScale = 10000.0;
          _uboVec.set(light.color.x, light.color.y, light.color.z, 0);
          if (light.useColorTemperature) {
            var finalColor = light.finalColor;
            _uboVec.x = finalColor.x;
            _uboVec.y = finalColor.y;
            _uboVec.z = finalColor.z;
          }
          if (isHDR) {
            _uboVec.w = light.luminance * camera.exposure * lightMeterScale;
          } else {
            _uboVec.w = light.luminance;
          }
          this.setVec4('cc_lightColor', _uboVec);
          _uboVec.set(0, 0, 0, light.angleAttenuationStrength);
          this.setVec4('cc_lightBoundingSizeVS', _uboVec);
        };
        _proto3.setBuiltinPointLightConstants = function setBuiltinPointLightConstants(light, camera) {
          var director = cclegacy.director;
          var pipeline = director.root.pipeline;
          var sceneData = pipeline.pipelineSceneData;
          _uboVec.set(light.position.x, light.position.y, light.position.z, LightType.POINT);
          this.setVec4('cc_lightPos', _uboVec);
          _uboVec.set(0.0, light.range, 0.0, 0.0);
          this.setVec4('cc_lightSizeRangeAngle', _uboVec);
          var isHDR = sceneData.isHDR;
          var lightMeterScale = 10000.0;
          if (light.useColorTemperature) {
            var finalColor = light.finalColor;
            _uboVec.x = finalColor.x;
            _uboVec.y = finalColor.y;
            _uboVec.z = finalColor.z;
          }
          if (isHDR) {
            _uboVec.w = light.luminance * camera.exposure * lightMeterScale;
          } else {
            _uboVec.w = light.luminance;
          }
          _uboVec.set(light.color.x, light.color.y, light.color.z, 0);
          this.setVec4('cc_lightColor', _uboVec);
        };
        _proto3.setBuiltinRangedDirectionalLightConstants = function setBuiltinRangedDirectionalLightConstants(light, camera) {
          var director = cclegacy.director;
          var pipeline = director.root.pipeline;
          var sceneData = pipeline.pipelineSceneData;
          _uboVec.set(light.position.x, light.position.y, light.position.z, LightType.RANGED_DIRECTIONAL);
          this.setVec4('cc_lightPos', _uboVec);
          _uboVec.set(light.right.x, light.right.y, light.right.z, 0.0);
          this.setVec4('cc_lightSizeRangeAngle', _uboVec);
          _uboVec.set(light.direction.x, light.direction.y, light.direction.z, 0);
          this.setVec4('cc_lightDir', _uboVec);
          var scale = light.scale;
          _uboVec.set(scale.x * 0.5, scale.y * 0.5, scale.z * 0.5, 0);
          this.setVec4('cc_lightBoundingSizeVS', _uboVec);
          var isHDR = sceneData.isHDR;
          _uboVec.set(light.color.x, light.color.y, light.color.z, 0);
          if (light.useColorTemperature) {
            var finalColor = light.finalColor;
            _uboVec.x = finalColor.x;
            _uboVec.y = finalColor.y;
            _uboVec.z = finalColor.z;
          }
          if (isHDR) {
            _uboVec.w = light.illuminance * camera.exposure;
          } else {
            _uboVec.w = light.illuminance;
          }
          this.setVec4('cc_lightColor', _uboVec);
        };
        _proto3.hasSampler = function hasSampler(name) {
          var id = this._lg.constantIndex.get(name);
          if (id === undefined) {
            return false;
          }
          return this._data.samplers.has(id);
        };
        _proto3.hasTexture = function hasTexture(name) {
          var id = this._lg.constantIndex.get(name);
          if (id === undefined) {
            return false;
          }
          return this._data.textures.has(id);
        };
        _proto3.setCustomBehavior = function setCustomBehavior(name) {
          throw new Error('Method not implemented.');
        };
        _createClass(WebSetter, [{
          key: "name",
          get: function get() {
            return '';
          },
          set: function set(name) {
            // noop
          }
        }]);
        return WebSetter;
      }());
      _export("RenderDrawQueue", RenderDrawQueue = /*#__PURE__*/function () {
        function RenderDrawQueue() {
          this.instances = new Array();
        }
        var _proto4 = RenderDrawQueue.prototype;
        _proto4.empty = function empty() {
          return this.instances.length === 0;
        };
        _proto4.clear = function clear() {
          this.instances.length = 0;
        };
        _proto4.add = function add(model, depth, subModelIdx, passIdx) {
          var subModel = model.subModels[subModelIdx];
          var pass = subModel.passes[passIdx];
          var passPriority = pass.priority;
          var modelPriority = subModel.priority;
          var shaderId = subModel.shaders[passIdx].typedID;
          var hash = 0 << 30 | passPriority << 16 | modelPriority << 8 | passIdx;
          var priority = model.priority;
          var instance = instancePool.add();
          instance.update(subModel, priority, hash, depth, shaderId, passIdx);
          this.instances.push(instance);
        }
        /**
         * @en Comparison sorting function. Opaque objects are sorted by priority -> depth front to back -> shader ID.
         * @zh 比较排序函数。不透明对象按优先级 -> 深度由前向后 -> Shader ID 顺序排序。
         */;
        _proto4.sortOpaqueOrCutout = function sortOpaqueOrCutout() {
          this.instances.sort(function (lhs, rhs) {
            if (lhs.hash !== rhs.hash) {
              return lhs.hash - rhs.hash;
            }
            if (lhs.depth !== rhs.depth) {
              return lhs.depth - rhs.depth;
            }
            return lhs.shaderID - rhs.shaderID;
          });
        }
        /**
         * @en Comparison sorting function. Transparent objects are sorted by priority -> depth back to front -> shader ID.
         * @zh 比较排序函数。半透明对象按优先级 -> 深度由后向前 -> Shader ID 顺序排序。
         */;
        _proto4.sortTransparent = function sortTransparent() {
          this.instances.sort(function (lhs, rhs) {
            if (lhs.priority !== rhs.priority) {
              return lhs.priority - rhs.priority;
            }
            if (lhs.hash !== rhs.hash) {
              return lhs.hash - rhs.hash;
            }
            if (lhs.depth !== rhs.depth) {
              return rhs.depth - lhs.depth; // 注意此处的差值顺序，为了按照降序排列
            }

            return lhs.shaderID - rhs.shaderID;
          });
        };
        _proto4.recordCommandBuffer = function recordCommandBuffer(device, renderPass, cmdBuffer, ds, offset, dynamicOffsets) {
          if (ds === void 0) {
            ds = null;
          }
          if (offset === void 0) {
            offset = 0;
          }
          if (dynamicOffsets === void 0) {
            dynamicOffsets = null;
          }
          for (var _iterator3 = _createForOfIteratorHelperLoose(this.instances), _step3; !(_step3 = _iterator3()).done;) {
            var instance = _step3.value;
            var subModel = instance.subModel;
            var passIdx = instance.passIndex;
            var inputAssembler = subModel.inputAssembler;
            var pass = subModel.passes[passIdx];
            var shader = subModel.shaders[passIdx];
            var pso = PipelineStateManager.getOrCreatePipelineState(device, pass, shader, renderPass, inputAssembler);
            cmdBuffer.bindPipelineState(pso);
            cmdBuffer.bindDescriptorSet(SetIndex.MATERIAL, pass.descriptorSet);
            if (ds) {
              cmdBuffer.bindDescriptorSet(SetIndex.GLOBAL, ds, [offset]);
            }
            if (dynamicOffsets) {
              cmdBuffer.bindDescriptorSet(SetIndex.LOCAL, subModel.descriptorSet, dynamicOffsets);
            } else {
              cmdBuffer.bindDescriptorSet(SetIndex.LOCAL, subModel.descriptorSet);
            }
            cmdBuffer.bindInputAssembler(inputAssembler);
            cmdBuffer.draw(inputAssembler);
          }
        };
        return RenderDrawQueue;
      }());
      _export("RenderInstancingQueue", RenderInstancingQueue = /*#__PURE__*/function () {
        function RenderInstancingQueue() {
          this.passInstances = new Map();
          this.instanceBuffers = new Array();
        }
        var _proto5 = RenderInstancingQueue.prototype;
        _proto5.empty = function empty() {
          return this.passInstances.size === 0;
        };
        _proto5.add = function add(pass, subModel, passID) {
          var iter = this.passInstances.get(pass);
          if (iter === undefined) {
            var instanceBufferID = this.passInstances.size;
            if (instanceBufferID >= this.instanceBuffers.length) {
              // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
              this.instanceBuffers.push(new InstancedBuffer(pass));
            }
            this.passInstances.set(pass, instanceBufferID);
            var instanceBuffer = this.instanceBuffers[instanceBufferID];
            instanceBuffer.pass = pass;
            var instances = instanceBuffer.instances;
          }
          var instancedBuffer = this.instanceBuffers[this.passInstances.get(pass)];
          instancedBuffer.merge(subModel, passID);
        };
        _proto5.clear = function clear() {
          this.passInstances.clear();
          var instanceBuffers = this.instanceBuffers;
          instanceBuffers.forEach(function (instance) {
            instance.clear();
          });
        };
        _proto5.sort = function sort() {
          this.instanceBuffers = this.instanceBuffers.sort(instancingCompareFn);
        };
        _proto5.uploadBuffers = function uploadBuffers(cmdBuffer) {
          for (var _iterator4 = _createForOfIteratorHelperLoose(this.passInstances.entries()), _step4; !(_step4 = _iterator4()).done;) {
            var _step4$value = _step4.value,
              pass = _step4$value[0],
              bufferID = _step4$value[1];
            var instanceBuffer = this.instanceBuffers[bufferID];
            if (instanceBuffer.hasPendingModels) {
              instanceBuffer.uploadBuffers(cmdBuffer);
            }
          }
        };
        _proto5.recordCommandBuffer = function recordCommandBuffer(renderPass, cmdBuffer, ds, offset, dynamicOffsets) {
          if (ds === void 0) {
            ds = null;
          }
          if (offset === void 0) {
            offset = 0;
          }
          if (dynamicOffsets === void 0) {
            dynamicOffsets = null;
          }
          var renderQueue = this.instanceBuffers;
          for (var _iterator5 = _createForOfIteratorHelperLoose(renderQueue), _step5; !(_step5 = _iterator5()).done;) {
            var instanceBuffer = _step5.value;
            if (!instanceBuffer.hasPendingModels) {
              continue;
            }
            var instances = instanceBuffer.instances;
            var drawPass = instanceBuffer.pass;
            cmdBuffer.bindDescriptorSet(SetIndex.MATERIAL, drawPass.descriptorSet);
            var lastPSO = null;
            for (var _iterator6 = _createForOfIteratorHelperLoose(instances), _step6; !(_step6 = _iterator6()).done;) {
              var instance = _step6.value;
              if (!instance.count) {
                continue;
              }
              var pso = PipelineStateManager.getOrCreatePipelineState(deviceManager.gfxDevice, drawPass, instance.shader, renderPass, instance.ia);
              if (lastPSO !== pso) {
                cmdBuffer.bindPipelineState(pso);
                lastPSO = pso;
              }
              if (ds) {
                cmdBuffer.bindDescriptorSet(SetIndex.GLOBAL, ds, [offset]);
              }
              if (dynamicOffsets) {
                cmdBuffer.bindDescriptorSet(SetIndex.LOCAL, instance.descriptorSet, dynamicOffsets);
              } else {
                cmdBuffer.bindDescriptorSet(SetIndex.LOCAL, instance.descriptorSet, instanceBuffer.dynamicOffsets);
              }
              cmdBuffer.bindInputAssembler(instance.ia);
              cmdBuffer.draw(instance.ia);
            }
          }
        };
        return RenderInstancingQueue;
      }());
      _export("RenderQueueQuery", RenderQueueQuery = /*#__PURE__*/function () {
        function RenderQueueQuery(frustumCulledResultID, lightBoundsCulledResultID, renderQueueTargetIn) {
          if (frustumCulledResultID === void 0) {
            frustumCulledResultID = 0xFFFFFFFF;
          }
          if (lightBoundsCulledResultID === void 0) {
            lightBoundsCulledResultID = 0xFFFFFFFF;
          }
          if (renderQueueTargetIn === void 0) {
            renderQueueTargetIn = 0xFFFFFFFF;
          }
          this.frustumCulledResultID = void 0;
          this.lightBoundsCulledResultID = void 0;
          this.renderQueueTarget = void 0;
          this.frustumCulledResultID = frustumCulledResultID;
          this.lightBoundsCulledResultID = lightBoundsCulledResultID;
          this.renderQueueTarget = renderQueueTargetIn;
        }
        var _proto6 = RenderQueueQuery.prototype;
        _proto6.update = function update(culledSourceIn, lightBoundsCulledResultID, renderQueueTargetIn) {
          if (culledSourceIn === void 0) {
            culledSourceIn = 0xFFFFFFFF;
          }
          if (lightBoundsCulledResultID === void 0) {
            lightBoundsCulledResultID = 0xFFFFFFFF;
          }
          if (renderQueueTargetIn === void 0) {
            renderQueueTargetIn = 0xFFFFFFFF;
          }
          this.frustumCulledResultID = culledSourceIn;
          this.lightBoundsCulledResultID = lightBoundsCulledResultID;
          this.renderQueueTarget = renderQueueTargetIn;
        };
        return RenderQueueQuery;
      }());
      _export("RenderQueue", RenderQueue = /*#__PURE__*/function () {
        function RenderQueue() {
          this.probeQueue = new ProbeHelperQueue();
          this.opaqueQueue = new RenderDrawQueue();
          this.transparentQueue = new RenderDrawQueue();
          this.opaqueInstancingQueue = new RenderInstancingQueue();
          this.transparentInstancingQueue = new RenderInstancingQueue();
          this.camera = null;
          this.sceneFlags = SceneFlags.NONE;
          this.lightByteOffset = 0xFFFFFFFF;
        }
        var _proto7 = RenderQueue.prototype;
        _proto7.sort = function sort() {
          this.opaqueQueue.sortOpaqueOrCutout();
          this.transparentQueue.sortTransparent();
          this.opaqueInstancingQueue.sort();
          this.transparentInstancingQueue.sort();
        };
        _proto7.update = function update() {
          this.probeQueue.clear();
          this.opaqueQueue.clear();
          this.transparentQueue.clear();
          this.opaqueInstancingQueue.clear();
          this.transparentInstancingQueue.clear();
          this.camera = null;
          this.sceneFlags = SceneFlags.NONE;
          this.lightByteOffset = 0xFFFFFFFF;
        };
        _proto7.empty = function empty() {
          return this.opaqueQueue.empty() && this.transparentQueue.empty() && this.opaqueInstancingQueue.empty() && this.transparentInstancingQueue.empty();
        };
        _proto7.recordCommands = function recordCommands(cmdBuffer, renderPass, sceneFlags) {
          var offsets = this.lightByteOffset === 0xFFFFFFFF ? null : [this.lightByteOffset];
          if (sceneFlags & (SceneFlags.OPAQUE | SceneFlags.MASK)) {
            this.opaqueQueue.recordCommandBuffer(deviceManager.gfxDevice, renderPass, cmdBuffer, null, 0, offsets);
            this.opaqueInstancingQueue.recordCommandBuffer(renderPass, cmdBuffer, null, 0, offsets);
          }
          if (sceneFlags & SceneFlags.BLEND) {
            this.transparentInstancingQueue.recordCommandBuffer(renderPass, cmdBuffer, null, 0, offsets);
            this.transparentQueue.recordCommandBuffer(deviceManager.gfxDevice, renderPass, cmdBuffer, null, 0, offsets);
          }
        };
        return RenderQueue;
      }());
    }
  };
});