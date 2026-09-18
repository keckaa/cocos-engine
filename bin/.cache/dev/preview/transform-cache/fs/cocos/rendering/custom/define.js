System.register("q-bundled:///fs/cocos/rendering/custom/define.js", ["../../gfx/index.js", "../../render-scene/scene/camera.js", "../../render-scene/scene/shadows.js", "../../render-scene/scene/light.js", "../define.js", "./types.js", "../../core/index.js", "../../core/geometry/index.js", "./utils.js"], function (_export, _context) {
  "use strict";

  var BufferInfo, Buffer, BufferUsageBit, ClearFlagBit, Color, LoadOp, Format, Rect, Sampler, StoreOp, Texture, Viewport, MemoryUsageBit, Camera, SkyBoxFlagValue, CSMLevel, ShadowType, LightType, UBOForwardLightEnum, supportsR32FloatTexture, supportsRGBA16HalfFloatTexture, AttachmentType, LightInfo, QueueHint, ResourceResidency, SceneFlags, UpdateFrequency, Vec4, geometry, toRadian, cclegacy, RecyclePool, AABB, getUBOTypeCount, _rangedDirLightBoundingBox, _tmpBoundingBox, AntiAliasing, shadowPass, ShadowInfo, shadowInfo, DescBuffManager, buffsMap, currBindBuffs, layouts, uniformBlockMap, ConstantBlockInfo, constantBlockMap, kLightMeterScale, RenderPassMergeInfo, passOrders, rpCombineMap, rpMergeInfos, rpMergeInfoPool;
  function _createForOfIteratorHelperLoose(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (it) return (it = it.call(o)).next.bind(it); if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; return function () { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
  function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
  function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); } /* eslint-disable @typescript-eslint/ban-ts-comment */ /*
                                                                                                                                                                                                                                                                                                                                                                                                                                                    Copyright (c) 2022-2023 Xiamen Yaji Software Co., Ltd.
                                                                                                                                                                                                                                                                                                                                                                                                                                                   
                                                                                                                                                                                                                                                                                                                                                                                                                                                    https://www.cocos.com/
                                                                                                                                                                                                                                                                                                                                                                                                                                                   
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
  function getRTFormatBeforeToneMapping(ppl) {
    var useFloatOutput = ppl.getMacroBool('CC_USE_FLOAT_OUTPUT');
    return ppl.pipelineSceneData.isHDR && useFloatOutput && supportsRGBA16HalfFloatTexture(ppl.device) ? Format.RGBA16F : Format.RGBA8;
  }
  function validPunctualLightsCulling(pipeline, camera) {
    var sceneData = pipeline.pipelineSceneData;
    var validPunctualLights = sceneData.validPunctualLights;
    validPunctualLights.length = 0;
    var _sphere = geometry.Sphere.create(0, 0, 0, 1);
    var _ref = camera.scene,
      spotLights = _ref.spotLights;
    var disableLightmap = camera.node.scene.globals.disableLightmap;
    for (var i = 0; i < spotLights.length; i++) {
      var light = spotLights[i];
      if (light.baked && !disableLightmap) {
        continue;
      }
      geometry.Sphere.set(_sphere, light.position.x, light.position.y, light.position.z, light.range);
      if (geometry.intersect.sphereFrustum(_sphere, camera.frustum)) {
        validPunctualLights.push(light);
      }
    }
    var _ref2 = camera.scene,
      sphereLights = _ref2.sphereLights;
    for (var _i = 0; _i < sphereLights.length; _i++) {
      var _light = sphereLights[_i];
      if (_light.baked && !disableLightmap) {
        continue;
      }
      geometry.Sphere.set(_sphere, _light.position.x, _light.position.y, _light.position.z, _light.range);
      if (geometry.intersect.sphereFrustum(_sphere, camera.frustum)) {
        validPunctualLights.push(_light);
      }
    }
    var _ref3 = camera.scene,
      pointLights = _ref3.pointLights;
    for (var _i2 = 0; _i2 < pointLights.length; _i2++) {
      var _light2 = pointLights[_i2];
      if (_light2.baked) {
        continue;
      }
      geometry.Sphere.set(_sphere, _light2.position.x, _light2.position.y, _light2.position.z, _light2.range);
      if (geometry.intersect.sphereFrustum(_sphere, camera.frustum)) {
        validPunctualLights.push(_light2);
      }
    }
    var _ref4 = camera.scene,
      rangedDirLights = _ref4.rangedDirLights;
    for (var _i3 = 0; _i3 < rangedDirLights.length; _i3++) {
      var _light3 = rangedDirLights[_i3];
      AABB.transform(_tmpBoundingBox, _rangedDirLightBoundingBox, _light3.node.getWorldMatrix());
      if (geometry.intersect.aabbFrustum(_tmpBoundingBox, camera.frustum)) {
        validPunctualLights.push(_light3);
      }
    }
    // in jsb, std::vector is not synchronized, so we need to assign it manually
    sceneData.validPunctualLights = validPunctualLights;
  }
  function getCameraUniqueID(camera) {
    return camera.cameraId;
  }
  function getLoadOpOfClearFlag(clearFlag, attachment) {
    var loadOp = LoadOp.CLEAR;
    if (!(clearFlag & ClearFlagBit.COLOR) && attachment === AttachmentType.RENDER_TARGET) {
      if (clearFlag & SkyBoxFlagValue.VALUE) {
        loadOp = LoadOp.CLEAR;
      } else {
        loadOp = LoadOp.LOAD;
      }
    }
    if ((clearFlag & ClearFlagBit.DEPTH_STENCIL) !== ClearFlagBit.DEPTH_STENCIL && attachment === AttachmentType.DEPTH_STENCIL) {
      if (!(clearFlag & ClearFlagBit.DEPTH)) loadOp = LoadOp.LOAD;
      if (!(clearFlag & ClearFlagBit.STENCIL)) loadOp = LoadOp.LOAD;
    }
    return loadOp;
  }
  function getRenderArea(camera, width, height, light, level, out) {
    if (light === void 0) {
      light = null;
    }
    if (level === void 0) {
      level = 0;
    }
    if (out === void 0) {
      out = undefined;
    }
    out = out || new Rect();
    var vp = camera ? camera.viewport : new Rect(0, 0, 1, 1);
    var w = width;
    var h = height;
    out.x = vp.x * w;
    out.y = vp.y * h;
    out.width = vp.width * w;
    out.height = vp.height * h;
    if (light) {
      switch (light.type) {
        case LightType.DIRECTIONAL:
          {
            var mainLight = light;
            if (mainLight.shadowFixedArea || mainLight.csmLevel === CSMLevel.LEVEL_1) {
              out.x = 0;
              out.y = 0;
              out.width = w;
              out.height = h;
            } else {
              var screenSpaceSignY = cclegacy.director.root.device.capabilities.screenSpaceSignY;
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
        default:
      }
    }
    return out;
  }
  function buildShadowPass(passName, ppl, camera, light, level, width, height) {
    var fboW = width;
    var fboH = height;
    var area = getRenderArea(camera, width, height, light, level);
    width = area.width;
    height = area.height;
    var device = ppl.device;
    var shadowMapName = passName;
    if (!ppl.containsResource(shadowMapName)) {
      var format = supportsR32FloatTexture(device) ? Format.R32F : Format.RGBA8;
      ppl.addRenderTarget(shadowMapName, format, fboW, fboH, ResourceResidency.MANAGED);
      ppl.addDepthStencil(shadowMapName + "Depth", Format.DEPTH_STENCIL, fboW, fboH, ResourceResidency.MANAGED);
    }
    ppl.updateRenderTarget(shadowMapName, fboW, fboH);
    ppl.updateDepthStencil(shadowMapName + "Depth", fboW, fboH);
    if (!level) {
      shadowPass = ppl.addRenderPass(width, height, 'default');
      shadowPass.name = passName;
      shadowPass.setViewport(new Viewport(0, 0, fboW, fboH));
      shadowPass.addRenderTarget(shadowMapName, LoadOp.CLEAR, StoreOp.STORE, new Color(1, 1, 1, camera.clearColor.w));
      shadowPass.addDepthStencil(shadowMapName + "Depth", LoadOp.CLEAR, StoreOp.DISCARD, camera.clearDepth, camera.clearStencil, ClearFlagBit.DEPTH_STENCIL);
    }
    var queue = shadowPass.addQueue(QueueHint.RENDER_OPAQUE, 'shadow-caster');
    queue.addScene(camera, SceneFlags.SHADOW_CASTER | SceneFlags.OPAQUE_OBJECT | SceneFlags.MASK).useLightFrustum(light, light.type !== LightType.DIRECTIONAL ? 0 : level);
    queue.setViewport(new Viewport(area.x, area.y, area.width, area.height));
  }
  function buildReflectionProbePass(camera, ppl, probe, renderWindow, faceIdx) {
    var cameraName = "Camera" + faceIdx;
    var area = probe.renderArea();
    var width = area.x;
    var height = area.y;
    var probeCamera = probe.camera;
    var probePassRTName = "reflectionProbePassColor" + cameraName;
    var probePassDSName = "reflectionProbePassDS" + cameraName;
    if (!ppl.containsResource(probePassRTName)) {
      ppl.addRenderWindow(probePassRTName, Format.RGBA8, width, height, renderWindow);
      ppl.addDepthStencil(probePassDSName, Format.DEPTH_STENCIL, width, height, ResourceResidency.EXTERNAL);
    }
    ppl.updateRenderWindow(probePassRTName, renderWindow);
    ppl.updateDepthStencil(probePassDSName, width, height);
    var probePass = ppl.addRenderPass(width, height, 'default');
    probePass.name = "ReflectionProbePass" + faceIdx;
    probePass.setViewport(new Viewport(0, 0, width, height));
    probePass.addRenderTarget(probePassRTName, getLoadOpOfClearFlag(probeCamera.clearFlag, AttachmentType.RENDER_TARGET), StoreOp.STORE, new Color(probeCamera.clearColor.x, probeCamera.clearColor.y, probeCamera.clearColor.z, probeCamera.clearColor.w));
    probePass.addDepthStencil(probePassDSName, getLoadOpOfClearFlag(probeCamera.clearFlag, AttachmentType.DEPTH_STENCIL), StoreOp.STORE, probeCamera.clearDepth, probeCamera.clearStencil, probeCamera.clearFlag);
    var passBuilder = probePass.addQueue(QueueHint.RENDER_OPAQUE, 'reflect-map');
    var lightInfo = new LightInfo();
    lightInfo.probe = probe;
    passBuilder.addSceneOfCamera(camera, lightInfo, SceneFlags.REFLECTION_PROBE | SceneFlags.OPAQUE_OBJECT);
    updateCameraUBO(passBuilder, probeCamera, ppl);
  }
  function buildShadowPasses(cameraName, camera, ppl) {
    validPunctualLightsCulling(ppl, camera);
    var pipeline = ppl;
    var shadow = pipeline.pipelineSceneData.shadows;
    var validPunctualLights = ppl.pipelineSceneData.validPunctualLights;
    shadowInfo.reset();
    var shadows = ppl.pipelineSceneData.shadows;
    if (!shadow.enabled || shadow.type !== ShadowType.ShadowMap) {
      return shadowInfo;
    }
    shadowInfo.shadowEnabled = true;
    var n = 0;
    var m = 0;
    for (; n < shadow.maxReceived && m < validPunctualLights.length;) {
      var light = validPunctualLights[m];
      if (light.type === LightType.SPOT) {
        var spotLight = light;
        if (spotLight.shadowEnabled) {
          shadowInfo.validLights.push(light);
          n++;
        }
      }
      m++;
    }
    var _ref5 = camera.scene,
      mainLight = _ref5.mainLight;
    // build shadow map
    var mapWidth = shadows.size.x;
    var mapHeight = shadows.size.y;
    if (mainLight && mainLight.shadowEnabled) {
      shadowInfo.mainLightShadowNames[0] = "MainLightShadow" + cameraName;
      if (mainLight.shadowFixedArea) {
        buildShadowPass(shadowInfo.mainLightShadowNames[0], ppl, camera, mainLight, 0, mapWidth, mapHeight);
      } else {
        var csmLevel = pipeline.pipelineSceneData.csmSupported ? mainLight.csmLevel : 1;
        shadowInfo.mainLightShadowNames[0] = "MainLightShadow" + cameraName;
        for (var i = 0; i < csmLevel; i++) {
          buildShadowPass(shadowInfo.mainLightShadowNames[0], ppl, camera, mainLight, i, mapWidth, mapHeight);
        }
      }
    }
    for (var l = 0; l < shadowInfo.validLights.length; l++) {
      var _light4 = shadowInfo.validLights[l];
      var passName = "SpotLightShadow" + l.toString() + cameraName;
      shadowInfo.spotLightShadowNames[l] = passName;
      buildShadowPass(passName, ppl, camera, _light4, 0, mapWidth, mapHeight);
    }
    return shadowInfo;
  }
  function updateCameraUBO(setter, camera, ppl) {
    var pipeline = cclegacy.director.root.pipeline;
    var sceneData = ppl.pipelineSceneData;
    var skybox = sceneData.skybox;
    // setter.addConstant('CCCamera');
    setter.setMat4('cc_matView', camera.matView);
    setter.setMat4('cc_matViewInv', camera.node.worldMatrix);
    setter.setMat4('cc_matProj', camera.matProj);
    setter.setMat4('cc_matProjInv', camera.matProjInv);
    setter.setMat4('cc_matViewProj', camera.matViewProj);
    setter.setMat4('cc_matViewProjInv', camera.matViewProjInv);
    setter.setVec4('cc_cameraPos', new Vec4(camera.position.x, camera.position.y, camera.position.z, pipeline.getCombineSignY()));
    // eslint-disable-next-line max-len
    setter.setVec4('cc_surfaceTransform', new Vec4(camera.surfaceTransform, 0.0, Math.cos(toRadian(skybox.getRotationAngle())), Math.sin(toRadian(skybox.getRotationAngle()))));
    // eslint-disable-next-line max-len
    setter.setVec4('cc_screenScale', new Vec4(sceneData.shadingScale, sceneData.shadingScale, 1.0 / sceneData.shadingScale, 1.0 / sceneData.shadingScale));
    setter.setVec4('cc_exposure', new Vec4(camera.exposure, 1.0 / camera.exposure, sceneData.isHDR ? 1.0 : 0.0, 1.0 / Camera.standardExposureValue));
  }
  function bindDescValue(desc, binding, value) {
    if (value instanceof Buffer) {
      desc.bindBuffer(binding, value);
    } else if (value instanceof Texture) {
      desc.bindTexture(binding, value);
    } else if (value instanceof Sampler) {
      desc.bindSampler(binding, value);
    }
  }
  function bindGlobalDesc(desc, binding, value) {
    bindDescValue(desc, binding, value);
  }
  function getDescBinding(descId, descData) {
    var layoutData = descData;
    // find descriptor binding
    for (var _iterator = _createForOfIteratorHelperLoose(layoutData.descriptorSetLayoutData.descriptorBlocks), _step; !(_step = _iterator()).done;) {
      var block = _step.value;
      for (var i = 0; i !== block.descriptors.length; ++i) {
        if (descId === block.descriptors[i].descriptorID) {
          return block.offset + i;
        }
      }
    }
    return -1;
  }
  function getDescBindingFromName(bindingName) {
    var pipeline = cclegacy.director.root.pipeline;
    var layoutGraph = pipeline.layoutGraph;
    var vertIds = layoutGraph.v();
    var descId = layoutGraph.attributeIndex.get(bindingName);
    var currDesData;
    for (var _iterator2 = _createForOfIteratorHelperLoose(vertIds), _step2; !(_step2 = _iterator2()).done;) {
      var i = _step2.value;
      var layout = layoutGraph.getLayout(i);
      var sets = layout.getSets();
      for (var _iterator3 = _createForOfIteratorHelperLoose(sets), _step3; !(_step3 = _iterator3()).done;) {
        var _step3$value = _step3.value,
          k = _step3$value[0],
          descData = _step3$value[1];
        var layoutData = descData.descriptorSetLayoutData;
        var blocks = layoutData.descriptorBlocks;
        for (var _iterator4 = _createForOfIteratorHelperLoose(blocks), _step4; !(_step4 = _iterator4()).done;) {
          var b = _step4.value;
          for (var _iterator5 = _createForOfIteratorHelperLoose(b.descriptors), _step5; !(_step5 = _iterator5()).done;) {
            var ds = _step5.value;
            if (ds.descriptorID === descId) {
              currDesData = descData;
              return getDescBinding(descId, currDesData);
            }
          }
        }
      }
    }
    return -1;
  }
  function getDescriptorSetDataFromLayout(layoutName) {
    var descLayout = layouts.get(layoutName);
    if (descLayout) {
      return descLayout;
    }
    var webPip = cclegacy.director.root.pipeline;
    var stageId = webPip.layoutGraph.locateChild(webPip.layoutGraph.N, layoutName);
    var layout = webPip.layoutGraph.getLayout(stageId);
    var layoutData = layout.getSet(UpdateFrequency.PER_PASS);
    layouts.set(layoutName, layoutData);
    return layoutData;
  }
  function getDescriptorSetDataFromLayoutId(id) {
    var webPip = cclegacy.director.root.pipeline;
    var layout = webPip.layoutGraph.getLayout(id);
    var layoutData = layout.getSet(UpdateFrequency.PER_PASS);
    return layoutData;
  }
  function updateGlobalDescBinding(data, sceneId, idxRD, layoutName) {
    if (layoutName === void 0) {
      layoutName = 'default';
    }
    updatePerPassUBO(layoutName, sceneId, idxRD, data);
  }
  function getUniformBlock(block, layoutName) {
    var webPip = cclegacy.director.root.pipeline;
    var lg = webPip.layoutGraph;
    var nodeId = lg.locateChild(0xFFFFFFFF, layoutName);
    var ppl = lg.getLayout(nodeId);
    var layout = ppl.getSet(UpdateFrequency.PER_PASS).descriptorSetLayoutData;
    var nameID = lg.attributeIndex.get(block);
    return layout.uniformBlocks.get(nameID);
  }
  function getUniformOffset(uniform, block, layout) {
    var uniformBlock = getUniformBlock(block, layout);
    if (!uniformBlock) return -1;
    var offset = 0;
    for (var _iterator6 = _createForOfIteratorHelperLoose(uniformBlock.members), _step6; !(_step6 = _iterator6()).done;) {
      var currUniform = _step6.value;
      var currCount = getUBOTypeCount(currUniform.type);
      if (currUniform.name === uniform) {
        return offset;
      }
      offset += currCount * currUniform.count;
    }
    return -1;
  }
  function copyToConstantBuffer(target, val, offset) {
    var isImparity = false;
    if (offset < 0 || offset > target.length) {
      return isImparity;
    }
    var length = Math.min(val.length, target.length - offset);
    for (var i = 0; i < length; i++) {
      if (target[offset + i] !== val[i]) {
        target[offset + i] = val[i];
        isImparity = true;
      }
    }
    return isImparity;
  }
  function addConstantBuffer(block, layout) {
    var buffers = uniformBlockMap.get(block);
    if (buffers) {
      return buffers;
    }
    buffers = [];
    var webPip = cclegacy.director.root.pipeline;
    var lg = webPip.layoutGraph;
    var currCount = 0;
    var currBlock = getUniformBlock(block, layout);
    if (!currBlock) return null;
    for (var _iterator7 = _createForOfIteratorHelperLoose(currBlock.members), _step7; !(_step7 = _iterator7()).done;) {
      var uniform = _step7.value;
      currCount += getUBOTypeCount(uniform.type) * uniform.count;
    }
    buffers.length = currCount;
    buffers.fill(0);
    uniformBlockMap.set(block, buffers);
    return buffers;
  }
  function updateGlobalDescBuffer(descKey, vals) {
    var currDescBuff = buffsMap.get(descKey);
    if (!currDescBuff) {
      buffsMap.set(descKey, new DescBuffManager(vals.length * 4, 2));
      currDescBuff = buffsMap.get(descKey);
    }
    currDescBuff.updateData(vals);
  }
  function updateConstantBlock(constantBuff, data, descriptorSetData, sceneId, idxRD) {
    var blockId = constantBuff.blockId;
    var buffer = constantBuff.buffer;
    var isImparity = copyToConstantBuffer(buffer, data, constantBuff.offset);
    var bindId = getDescBinding(blockId, descriptorSetData);
    var desc = descriptorSetData.descriptorSet;
    if (isImparity || !desc.getBuffer(bindId) && bindId !== -1) {
      var descKey = "" + blockId + bindId + idxRD + sceneId;
      currBindBuffs.set(descKey, bindId);
      updateGlobalDescBuffer(descKey, buffer);
    }
  }
  function updateDefaultConstantBlock(blockId, sceneId, idxRD, vals, setData) {
    var bindId = getDescBinding(blockId, setData);
    if (bindId === -1) {
      return;
    }
    var descKey = "" + blockId + bindId + idxRD + sceneId;
    currBindBuffs.set(descKey, bindId);
    updateGlobalDescBuffer(descKey, vals);
  }
  function updatePerPassUBO(layout, sceneId, idxRD, user) {
    var constants = user.constants,
      samplers = user.samplers,
      textures = user.textures,
      buffers = user.buffers;
    var webPip = cclegacy.director.root.pipeline;
    var lg = webPip.layoutGraph;
    var descriptorSetData = getDescriptorSetDataFromLayout(layout);
    currBindBuffs.clear();
    var _loop = function _loop() {
      var _step8$value = _step8.value,
        key = _step8$value[0],
        data = _step8$value[1];
      var constantBlock = constantBlockMap.get(key);
      if (!constantBlock) {
        var currMemKey = Array.from(lg.constantIndex).find(function (_ref6) {
          var _ = _ref6[0],
            v = _ref6[1];
          return v === key;
        })[0];
        for (var _iterator13 = _createForOfIteratorHelperLoose(lg.attributeIndex), _step13; !(_step13 = _iterator13()).done;) {
          var _step13$value = _step13.value,
            block = _step13$value[0],
            blockId = _step13$value[1];
          var constantBuff = addConstantBuffer(block, layout);
          if (!constantBuff) continue;
          var offset = getUniformOffset(currMemKey, block, layout);
          // not found
          if (offset === -1) {
            // Although the current uniformMem does not belong to the current uniform block,
            // it does not mean that it should not be bound to the corresponding descriptor.
            updateDefaultConstantBlock(blockId, sceneId, idxRD, constantBuff, descriptorSetData);
            continue;
          }
          constantBlockMap.set(key, new ConstantBlockInfo());
          constantBlock = constantBlockMap.get(key);
          constantBlock.buffer = constantBuff;
          constantBlock.blockId = blockId;
          constantBlock.offset = offset;
          updateConstantBlock(constantBlock, data, descriptorSetData, sceneId, idxRD);
        }
      } else {
        updateConstantBlock(constantBlock, data, descriptorSetData, sceneId, idxRD);
      }
    };
    for (var _iterator8 = _createForOfIteratorHelperLoose(constants), _step8; !(_step8 = _iterator8()).done;) {
      _loop();
    }
    var descriptorSet = descriptorSetData.descriptorSet;
    for (var _iterator9 = _createForOfIteratorHelperLoose(textures), _step9; !(_step9 = _iterator9()).done;) {
      var _step9$value = _step9.value,
        key = _step9$value[0],
        value = _step9$value[1];
      var bindId = getDescBinding(key, descriptorSetData);
      if (bindId === -1) {
        continue;
      }
      var tex = descriptorSet.getTexture(bindId);
      if (value !== tex
      // @ts-ignore
      || !tex.gpuTexture && !(tex.gpuTextureView && tex.gpuTextureView.gpuTexture)) {
        bindGlobalDesc(descriptorSet, bindId, value);
      }
    }
    for (var _iterator10 = _createForOfIteratorHelperLoose(samplers), _step10; !(_step10 = _iterator10()).done;) {
      var _step10$value = _step10.value,
        _key = _step10$value[0],
        _value = _step10$value[1];
      var _bindId = getDescBinding(_key, descriptorSetData);
      if (_bindId === -1) {
        continue;
      }
      var sampler = descriptorSet.getSampler(_bindId);
      if (sampler !== _value) {
        bindGlobalDesc(descriptorSet, _bindId, _value);
      }
    }
    for (var _iterator11 = _createForOfIteratorHelperLoose(currBindBuffs), _step11; !(_step11 = _iterator11()).done;) {
      var _step11$value = _step11.value,
        _key2 = _step11$value[0],
        _value2 = _step11$value[1];
      var buffManager = buffsMap.get(_key2);
      buffManager.updateBuffer(_value2, descriptorSetData);
    }
    for (var _iterator12 = _createForOfIteratorHelperLoose(buffers), _step12; !(_step12 = _iterator12()).done;) {
      var _step12$value = _step12.value,
        _key3 = _step12$value[0],
        _value3 = _step12$value[1];
      var _bindId2 = getDescBinding(_key3, descriptorSetData);
      if (_bindId2 === -1) {
        continue;
      }
      var buffer = descriptorSet.getBuffer(_bindId2);
      if (!buffer) {
        bindGlobalDesc(descriptorSet, _bindId2, _value3);
      }
    }
  }
  function hashCombineKey(val) {
    return val + "-";
  }
  function hashCombineStr(str) {
    // DJB2 HASH
    var hash = 0;
    for (var i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash |= 0; // Convert to 32bit integer
    }

    return hash;
  }
  function bool(val) {
    return !!val;
  }
  function AlignUp(value, alignment) {
    return value + (alignment - 1) & ~(alignment - 1);
  }
  function SetLightUBO(light, bHDR, exposure, shadowInfo, buffer, offset, elemSize) {
    var vec4Array = new Float32Array(4);
    var size = 0.0;
    var range = 0.0;
    var luminanceHDR = 0.0;
    var luminanceLDR = 0.0;
    if (light && light.type === LightType.SPHERE) {
      var sphereLight = light;
      vec4Array[0] = sphereLight.position.x;
      vec4Array[1] = sphereLight.position.y;
      vec4Array[2] = sphereLight.position.z;
      vec4Array[3] = LightType.SPHERE;
      size = sphereLight.size;
      range = sphereLight.range;
      luminanceHDR = sphereLight.luminanceHDR;
      luminanceLDR = sphereLight.luminanceLDR;
    } else if (light && light.type === LightType.SPOT) {
      var spotLight = light;
      vec4Array[0] = spotLight.position.x;
      vec4Array[1] = spotLight.position.y;
      vec4Array[2] = spotLight.position.z;
      vec4Array[3] = LightType.SPOT;
      size = spotLight.size;
      range = spotLight.range;
      luminanceHDR = spotLight.luminanceHDR;
      luminanceLDR = spotLight.luminanceLDR;
    } else if (light && light.type === LightType.POINT) {
      var pointLight = light;
      vec4Array[0] = pointLight.position.x;
      vec4Array[1] = pointLight.position.y;
      vec4Array[2] = pointLight.position.z;
      vec4Array[3] = LightType.POINT;
      size = 0.0;
      range = pointLight.range;
      luminanceHDR = pointLight.luminanceHDR;
      luminanceLDR = pointLight.luminanceLDR;
    } else if (light && light.type === LightType.RANGED_DIRECTIONAL) {
      var rangedDirLight = light;
      vec4Array[0] = rangedDirLight.position.x;
      vec4Array[1] = rangedDirLight.position.y;
      vec4Array[2] = rangedDirLight.position.z;
      vec4Array[3] = LightType.RANGED_DIRECTIONAL;
      size = 0.0;
      range = 0.0;
      luminanceHDR = rangedDirLight.illuminanceHDR;
      luminanceLDR = rangedDirLight.illuminanceLDR;
    }
    var index = offset + UBOForwardLightEnum.LIGHT_POS_OFFSET;
    buffer.set(vec4Array, index);
    index = offset + UBOForwardLightEnum.LIGHT_SIZE_RANGE_ANGLE_OFFSET;
    vec4Array.set([size, range, 0, 0]);
    buffer.set(vec4Array, index);
    index = offset + UBOForwardLightEnum.LIGHT_COLOR_OFFSET;
    var color = light ? light.color : new Color();
    if (light && light.useColorTemperature) {
      var tempRGB = light.colorTemperatureRGB;
      buffer[index++] = color.x * tempRGB.x;
      buffer[index++] = color.y * tempRGB.y;
      buffer[index++] = color.z * tempRGB.z;
    } else {
      buffer[index++] = color.x;
      buffer[index++] = color.y;
      buffer[index++] = color.z;
    }
    if (bHDR) {
      buffer[index] = luminanceHDR * exposure * kLightMeterScale;
    } else {
      buffer[index] = luminanceLDR;
    }
    switch (light ? light.type : LightType.UNKNOWN) {
      case LightType.SPHERE:
        buffer[offset + UBOForwardLightEnum.LIGHT_SIZE_RANGE_ANGLE_OFFSET + 2] = 0;
        buffer[offset + UBOForwardLightEnum.LIGHT_SIZE_RANGE_ANGLE_OFFSET + 3] = 0;
        break;
      case LightType.SPOT:
        {
          var _spotLight = light;
          buffer[offset + UBOForwardLightEnum.LIGHT_SIZE_RANGE_ANGLE_OFFSET + 2] = _spotLight.spotAngle;
          buffer[offset + UBOForwardLightEnum.LIGHT_SIZE_RANGE_ANGLE_OFFSET + 3] = shadowInfo && shadowInfo.enabled && _spotLight.shadowEnabled && shadowInfo.type === ShadowType.ShadowMap ? 1.0 : 0.0;
          index = offset + UBOForwardLightEnum.LIGHT_DIR_OFFSET;
          var direction = _spotLight.direction;
          buffer[index++] = direction.x;
          buffer[index++] = direction.y;
          buffer[index] = direction.z;
          buffer[offset + UBOForwardLightEnum.LIGHT_BOUNDING_SIZE_VS_OFFSET + 0] = 0;
          buffer[offset + UBOForwardLightEnum.LIGHT_BOUNDING_SIZE_VS_OFFSET + 1] = 0;
          buffer[offset + UBOForwardLightEnum.LIGHT_BOUNDING_SIZE_VS_OFFSET + 2] = 0;
          buffer[offset + UBOForwardLightEnum.LIGHT_BOUNDING_SIZE_VS_OFFSET + 3] = _spotLight.angleAttenuationStrength;
        }
        break;
      case LightType.POINT:
        buffer[offset + UBOForwardLightEnum.LIGHT_SIZE_RANGE_ANGLE_OFFSET + 2] = 0;
        buffer[offset + UBOForwardLightEnum.LIGHT_SIZE_RANGE_ANGLE_OFFSET + 3] = 0;
        break;
      case LightType.RANGED_DIRECTIONAL:
        {
          var _rangedDirLight = light;
          var right = _rangedDirLight.right;
          buffer[offset + UBOForwardLightEnum.LIGHT_SIZE_RANGE_ANGLE_OFFSET + 0] = right.x;
          buffer[offset + UBOForwardLightEnum.LIGHT_SIZE_RANGE_ANGLE_OFFSET + 1] = right.y;
          buffer[offset + UBOForwardLightEnum.LIGHT_SIZE_RANGE_ANGLE_OFFSET + 2] = right.z;
          buffer[offset + UBOForwardLightEnum.LIGHT_SIZE_RANGE_ANGLE_OFFSET + 3] = 0;
          var _direction = _rangedDirLight.direction;
          buffer[offset + UBOForwardLightEnum.LIGHT_DIR_OFFSET + 0] = _direction.x;
          buffer[offset + UBOForwardLightEnum.LIGHT_DIR_OFFSET + 1] = _direction.y;
          buffer[offset + UBOForwardLightEnum.LIGHT_DIR_OFFSET + 2] = _direction.z;
          buffer[offset + UBOForwardLightEnum.LIGHT_DIR_OFFSET + 3] = 0;
          var scale = _rangedDirLight.scale;
          buffer[offset + UBOForwardLightEnum.LIGHT_BOUNDING_SIZE_VS_OFFSET + 0] = scale.x * 0.5;
          buffer[offset + UBOForwardLightEnum.LIGHT_BOUNDING_SIZE_VS_OFFSET + 1] = scale.y * 0.5;
          buffer[offset + UBOForwardLightEnum.LIGHT_BOUNDING_SIZE_VS_OFFSET + 2] = scale.z * 0.5;
          buffer[offset + UBOForwardLightEnum.LIGHT_BOUNDING_SIZE_VS_OFFSET + 3] = 0;
        }
        break;
      default:
        break;
    }
  }
  function getSubpassOrPassID(sceneId, rg, lg) {
    var queueId = rg.getParent(sceneId);
    var subpassOrPassID = rg.getParent(queueId);
    var passId = rg.getParent(subpassOrPassID);
    var layoutId = lg.N;
    // single render pass
    if (passId === rg.N) {
      var layoutName = rg.getLayout(subpassOrPassID);
      layoutId = lg.locateChild(lg.N, layoutName);
    } else {
      var passLayoutName = rg.getLayout(passId);
      var passLayoutId = lg.locateChild(lg.N, passLayoutName);
      var subpassLayoutName = rg.getLayout(subpassOrPassID);
      if (subpassLayoutName.length === 0) {
        layoutId = passLayoutId;
      } else {
        var subpassLayoutId = lg.locateChild(passLayoutId, subpassLayoutName);
        layoutId = subpassLayoutId;
      }
    }
    return layoutId;
  }
  function resetPassMGState() {
    rpMergeInfoPool.reset();
    rpMergeInfos.clear();
    rpCombineMap.clear();
    passOrders.length = 0;
  }
  function processPassMG(pass) {
    var currCHash = rpCombineMap.get(pass);
    var currRPInfo = rpMergeInfoPool.add();
    if (!rpMergeInfos.has(pass)) {
      rpMergeInfos.set(pass, currRPInfo);
    }
    currRPInfo.init(currCHash);
    var poLen = passOrders.length;
    if (poLen !== 0) {
      var isLoadOP = false;
      for (var _iterator14 = _createForOfIteratorHelperLoose(pass.rasterViews), _step14; !(_step14 = _iterator14()).done;) {
        var _step14$value = _step14.value,
          _ = _step14$value[0],
          raster = _step14$value[1];
        if (raster.loadOp === LoadOp.LOAD) {
          isLoadOP = true;
          break;
        }
      }
      var prevPass = passOrders[poLen - 1];
      if (isLoadOP && rpCombineMap.get(prevPass) === currCHash) {
        var prevInfo = rpMergeInfos.get(prevPass);
        prevInfo.needEndRP = false;
        currRPInfo.needBeginRP = false;
      }
    }
    passOrders.push(pass);
  }
  function genHashValue(pass) {
    var hashCodeParts = [];
    var combineHashParts = [];
    for (var _iterator15 = _createForOfIteratorHelperLoose(pass.rasterViews), _step15; !(_step15 = _iterator15()).done;) {
      var _step15$value = _step15.value,
        name = _step15$value[0],
        raster = _step15$value[1];
      var commonParts = [hashCombineKey(name), hashCombineKey(raster.slotName), hashCombineKey(raster.accessType), hashCombineKey(raster.attachmentType), hashCombineKey(raster.storeOp), hashCombineKey(raster.clearFlags), hashCombineKey(raster.slotID), hashCombineKey(raster.shaderStageFlags)];
      var extraParts = [hashCombineKey(raster.loadOp), hashCombineKey(raster.clearColor.x), hashCombineKey(raster.clearColor.y), hashCombineKey(raster.clearColor.z), hashCombineKey(raster.clearColor.w)];
      var fullHash = commonParts.concat(extraParts).join('');
      var _combineHash = commonParts.join('');
      hashCodeParts.push(fullHash);
      combineHashParts.push(_combineHash);
    }
    var subpassGraph = pass.subpassGraph;
    var subpasses = subpassGraph._subpasses;
    for (var _iterator16 = _createForOfIteratorHelperLoose(subpasses), _step16; !(_step16 = _iterator16()).done;) {
      var subpass = _step16.value;
      var resolvePairs = subpass.resolvePairs;
      for (var _iterator17 = _createForOfIteratorHelperLoose(resolvePairs), _step17; !(_step17 = _iterator17()).done;) {
        var resolve = _step17.value;
        var _commonParts = [hashCombineKey(resolve.source), hashCombineKey(resolve.target)];
        var _combineHash2 = _commonParts.join('');
        combineHashParts.push(_combineHash2);
      }
    }
    pass.hashValue = hashCombineStr(hashCodeParts.join(''));
    rpCombineMap.set(pass, hashCombineStr(combineHashParts.join('')));
    processPassMG(pass);
  }
  _export({
    getRTFormatBeforeToneMapping: getRTFormatBeforeToneMapping,
    validPunctualLightsCulling: validPunctualLightsCulling,
    getCameraUniqueID: getCameraUniqueID,
    getLoadOpOfClearFlag: getLoadOpOfClearFlag,
    getRenderArea: getRenderArea,
    buildShadowPass: buildShadowPass,
    buildReflectionProbePass: buildReflectionProbePass,
    buildShadowPasses: buildShadowPasses,
    updateCameraUBO: updateCameraUBO,
    getDescBinding: getDescBinding,
    getDescBindingFromName: getDescBindingFromName,
    getDescriptorSetDataFromLayout: getDescriptorSetDataFromLayout,
    getDescriptorSetDataFromLayoutId: getDescriptorSetDataFromLayoutId,
    updateGlobalDescBinding: updateGlobalDescBinding,
    updatePerPassUBO: updatePerPassUBO,
    hashCombineKey: hashCombineKey,
    hashCombineStr: hashCombineStr,
    bool: bool,
    AlignUp: AlignUp,
    SetLightUBO: SetLightUBO,
    getSubpassOrPassID: getSubpassOrPassID,
    resetPassMGState: resetPassMGState,
    processPassMG: processPassMG,
    genHashValue: genHashValue,
    AntiAliasing: void 0
  });
  return {
    setters: [function (_gfxIndexJs) {
      BufferInfo = _gfxIndexJs.BufferInfo;
      Buffer = _gfxIndexJs.Buffer;
      BufferUsageBit = _gfxIndexJs.BufferUsageBit;
      ClearFlagBit = _gfxIndexJs.ClearFlagBit;
      Color = _gfxIndexJs.Color;
      LoadOp = _gfxIndexJs.LoadOp;
      Format = _gfxIndexJs.Format;
      Rect = _gfxIndexJs.Rect;
      Sampler = _gfxIndexJs.Sampler;
      StoreOp = _gfxIndexJs.StoreOp;
      Texture = _gfxIndexJs.Texture;
      Viewport = _gfxIndexJs.Viewport;
      MemoryUsageBit = _gfxIndexJs.MemoryUsageBit;
    }, function (_renderSceneSceneCameraJs) {
      Camera = _renderSceneSceneCameraJs.Camera;
      SkyBoxFlagValue = _renderSceneSceneCameraJs.SkyBoxFlagValue;
    }, function (_renderSceneSceneShadowsJs) {
      CSMLevel = _renderSceneSceneShadowsJs.CSMLevel;
      ShadowType = _renderSceneSceneShadowsJs.ShadowType;
    }, function (_renderSceneSceneLightJs) {
      LightType = _renderSceneSceneLightJs.LightType;
    }, function (_defineJs) {
      UBOForwardLightEnum = _defineJs.UBOForwardLightEnum;
      supportsR32FloatTexture = _defineJs.supportsR32FloatTexture;
      supportsRGBA16HalfFloatTexture = _defineJs.supportsRGBA16HalfFloatTexture;
    }, function (_typesJs) {
      AttachmentType = _typesJs.AttachmentType;
      LightInfo = _typesJs.LightInfo;
      QueueHint = _typesJs.QueueHint;
      ResourceResidency = _typesJs.ResourceResidency;
      SceneFlags = _typesJs.SceneFlags;
      UpdateFrequency = _typesJs.UpdateFrequency;
    }, function (_coreIndexJs) {
      Vec4 = _coreIndexJs.Vec4;
      geometry = _coreIndexJs.geometry;
      toRadian = _coreIndexJs.toRadian;
      cclegacy = _coreIndexJs.cclegacy;
      RecyclePool = _coreIndexJs.RecyclePool;
    }, function (_coreGeometryIndexJs) {
      AABB = _coreGeometryIndexJs.AABB;
    }, function (_utilsJs) {
      getUBOTypeCount = _utilsJs.getUBOTypeCount;
    }],
    execute: function () {
      _rangedDirLightBoundingBox = new AABB(0.0, 0.0, 0.0, 0.5, 0.5, 0.5);
      _tmpBoundingBox = new AABB(); // Anti-aliasing type, other types will be gradually added in the future
      (function (AntiAliasing) {
        AntiAliasing[AntiAliasing["NONE"] = 0] = "NONE";
        AntiAliasing[AntiAliasing["FXAA"] = 1] = "FXAA";
        AntiAliasing[AntiAliasing["FXAAHQ"] = 2] = "FXAAHQ";
      })(AntiAliasing || _export("AntiAliasing", AntiAliasing = {}));
      _export("ShadowInfo", ShadowInfo = /*#__PURE__*/function () {
        function ShadowInfo() {
          this.shadowEnabled = false;
          this.mainLightShadowNames = [];
          this.spotLightShadowNames = [];
          this.validLights = [];
        }
        var _proto = ShadowInfo.prototype;
        _proto.reset = function reset() {
          this.shadowEnabled = false;
          this.mainLightShadowNames.length = 0;
          this.spotLightShadowNames.length = 0;
          this.validLights.length = 0;
        };
        return ShadowInfo;
      }());
      shadowInfo = new ShadowInfo();
      DescBuffManager = /*#__PURE__*/function () {
        function DescBuffManager(bufferSize, numBuffers) {
          if (numBuffers === void 0) {
            numBuffers = 2;
          }
          this.buffers = [];
          this.currBuffIdx = 0;
          this.device = void 0;
          this.currUniform = void 0;
          this._root = void 0;
          var root = this._root = cclegacy.director.root;
          var device = root.device;
          this.device = device;
          this.currUniform = new Float32Array(bufferSize / 4);
          for (var i = 0; i < numBuffers; i++) {
            var bufferInfo = new BufferInfo(BufferUsageBit.UNIFORM | BufferUsageBit.TRANSFER_DST, MemoryUsageBit.HOST | MemoryUsageBit.DEVICE, bufferSize, bufferSize);
            this.buffers.push(this.device.createBuffer(bufferInfo));
          }
        }
        var _proto2 = DescBuffManager.prototype;
        _proto2.getCurrentBuffer = function getCurrentBuffer() {
          var director = cclegacy.director;
          this.currBuffIdx = director.getTotalFrames() % this.buffers.length;
          return this.buffers[this.currBuffIdx];
        };
        _proto2.updateData = function updateData(vals) {
          this.currUniform.set(vals);
        };
        _proto2.updateBuffer = function updateBuffer(bindId, setData) {
          var descriptorSet = setData.descriptorSet;
          var buffer = this.getCurrentBuffer();
          buffer.update(this.currUniform);
          bindGlobalDesc(descriptorSet, bindId, buffer);
        };
        return DescBuffManager;
      }();
      buffsMap = new Map();
      currBindBuffs = new Map();
      layouts = new Map();
      uniformBlockMap = new Map();
      ConstantBlockInfo = function ConstantBlockInfo() {
        this.offset = -1;
        this.buffer = [];
        this.blockId = -1;
      };
      constantBlockMap = new Map();
      kLightMeterScale = 10000;
      _export("RenderPassMergeInfo", RenderPassMergeInfo = /*#__PURE__*/function () {
        function RenderPassMergeInfo(combineHash, needBeginRP, needEndRP) {
          if (combineHash === void 0) {
            combineHash = 0;
          }
          if (needBeginRP === void 0) {
            needBeginRP = true;
          }
          if (needEndRP === void 0) {
            needEndRP = true;
          }
          this.combineHash = combineHash;
          this.needBeginRP = needBeginRP;
          this.needEndRP = needEndRP;
        }
        var _proto3 = RenderPassMergeInfo.prototype;
        _proto3.init = function init(combineHash, needBeginRP, needEndRP) {
          if (needBeginRP === void 0) {
            needBeginRP = true;
          }
          if (needEndRP === void 0) {
            needEndRP = true;
          }
          this.combineHash = combineHash;
          this.needBeginRP = needBeginRP;
          this.needEndRP = needEndRP;
        };
        return RenderPassMergeInfo;
      }());
      passOrders = [];
      rpCombineMap = new Map();
      _export("rpMergeInfos", rpMergeInfos = new Map());
      rpMergeInfoPool = new RecyclePool(function () {
        return new RenderPassMergeInfo();
      }, 16);
    }
  };
});