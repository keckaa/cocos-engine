System.register("q-bundled:///fs/cocos/game/splash-screen.js", ["../../../virtual/internal%253Aconstants.js", "../asset/assets/material.js", "../core/index.js", "../gfx/index.js", "../rendering/index.js", "../rendering/define.js", "../core/global-exports.js", "../xr/xr-enums.js", "../ui/view.js"], function (_export, _context) {
  "use strict";

  var EDITOR, USE_XR, Material, clamp01, Mat4, Vec2, settings, sys, cclegacy, easing, preTransforms, SettingsCategory, SamplerInfo, TextureInfo, InputAssemblerInfo, Attribute, BufferInfo, Rect, Color, BufferTextureCopy, BufferUsageBit, Format, MemoryUsageBit, TextureType, TextureUsageBit, Address, PipelineStateManager, SetIndex, ccwindow, legacyCC, XREye, ResolutionPolicy, v2_0, SplashScreen;
  function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
  function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); } /*
                                                                                                                                                                                                                                                                                                                                                                                             Copyright (c) 2020-2023 Xiamen Yaji Software Co., Ltd.
                                                                                                                                                                                                                                                                                                                                                                                            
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
  function setMaterialProperty(mat, key, value, passIdx) {
    mat.setProperty(key, value, passIdx);
  }
  return {
    setters: [function (_virtualInternal253AconstantsJs) {
      EDITOR = _virtualInternal253AconstantsJs.EDITOR;
      USE_XR = _virtualInternal253AconstantsJs.USE_XR;
    }, function (_assetAssetsMaterialJs) {
      Material = _assetAssetsMaterialJs.Material;
    }, function (_coreIndexJs) {
      clamp01 = _coreIndexJs.clamp01;
      Mat4 = _coreIndexJs.Mat4;
      Vec2 = _coreIndexJs.Vec2;
      settings = _coreIndexJs.settings;
      sys = _coreIndexJs.sys;
      cclegacy = _coreIndexJs.cclegacy;
      easing = _coreIndexJs.easing;
      preTransforms = _coreIndexJs.preTransforms;
      SettingsCategory = _coreIndexJs.SettingsCategory;
    }, function (_gfxIndexJs) {
      SamplerInfo = _gfxIndexJs.SamplerInfo;
      TextureInfo = _gfxIndexJs.TextureInfo;
      InputAssemblerInfo = _gfxIndexJs.InputAssemblerInfo;
      Attribute = _gfxIndexJs.Attribute;
      BufferInfo = _gfxIndexJs.BufferInfo;
      Rect = _gfxIndexJs.Rect;
      Color = _gfxIndexJs.Color;
      BufferTextureCopy = _gfxIndexJs.BufferTextureCopy;
      BufferUsageBit = _gfxIndexJs.BufferUsageBit;
      Format = _gfxIndexJs.Format;
      MemoryUsageBit = _gfxIndexJs.MemoryUsageBit;
      TextureType = _gfxIndexJs.TextureType;
      TextureUsageBit = _gfxIndexJs.TextureUsageBit;
      Address = _gfxIndexJs.Address;
    }, function (_renderingIndexJs) {
      PipelineStateManager = _renderingIndexJs.PipelineStateManager;
    }, function (_renderingDefineJs) {
      SetIndex = _renderingDefineJs.SetIndex;
    }, function (_coreGlobalExportsJs) {
      ccwindow = _coreGlobalExportsJs.ccwindow;
      legacyCC = _coreGlobalExportsJs.legacyCC;
    }, function (_xrXrEnumsJs) {
      XREye = _xrXrEnumsJs.XREye;
    }, function (_uiViewJs) {
      ResolutionPolicy = _uiViewJs.ResolutionPolicy;
    }],
    execute: function () {
      v2_0 = new Vec2();
      /** @mangle */
      _export("SplashScreen", SplashScreen = /*#__PURE__*/function () {
        var _proto = SplashScreen.prototype;
        _proto.init = function init() {
          var _policy,
            _settings$querySettin,
            _settings$querySettin2,
            _settings$querySettin3,
            _settings$querySettin4,
            _settings$querySettin5,
            _settings$querySettin6,
            _this = this;
          var policy = ResolutionPolicy.SHOW_ALL;
          if (!EDITOR) {
            var designResolution = settings.querySettings(SettingsCategory.SCREEN, 'designResolution');
            if (designResolution !== null) {
              policy = designResolution.policy;
            }
          }
          this.settings = {
            policy: (_policy = policy) !== null && _policy !== void 0 ? _policy : ResolutionPolicy.SHOW_ALL,
            displayRatio: (_settings$querySettin = settings.querySettings(SettingsCategory.SPLASH_SCREEN, 'displayRatio')) !== null && _settings$querySettin !== void 0 ? _settings$querySettin : 0.4,
            totalTime: (_settings$querySettin2 = settings.querySettings(SettingsCategory.SPLASH_SCREEN, 'totalTime')) !== null && _settings$querySettin2 !== void 0 ? _settings$querySettin2 : 3000,
            watermarkLocation: (_settings$querySettin3 = settings.querySettings(SettingsCategory.SPLASH_SCREEN, 'watermarkLocation')) !== null && _settings$querySettin3 !== void 0 ? _settings$querySettin3 : 'default',
            autoFit: (_settings$querySettin4 = settings.querySettings(SettingsCategory.SPLASH_SCREEN, 'autoFit')) !== null && _settings$querySettin4 !== void 0 ? _settings$querySettin4 : true,
            logo: (_settings$querySettin5 = settings.querySettings(SettingsCategory.SPLASH_SCREEN, 'logo')) !== null && _settings$querySettin5 !== void 0 ? _settings$querySettin5 : undefined,
            background: (_settings$querySettin6 = settings.querySettings(SettingsCategory.SPLASH_SCREEN, 'background')) !== null && _settings$querySettin6 !== void 0 ? _settings$querySettin6 : undefined
          };
          this._curTime = 0;
          if (EDITOR || this.settings.totalTime <= 0 || this.settings.logo === undefined || this.settings.background === undefined) {
            this.settings.totalTime = 0;
          } else {
            this.device = cclegacy.director.root.device;
            this.swapchain = cclegacy.director.root.mainWindow.swapchain;
            this.preInit();
            this.initLayout();
            if (this.settings.logo.type === 'default') {
              this.initWaterMark();
            }
            var bgPromise = Promise.resolve();
            var logoPromise = Promise.resolve();
            if (this.settings.background.type === 'custom') {
              bgPromise = new Promise(function (resolve, reject) {
                _this.bgImage = new ccwindow.Image();
                _this.bgImage.onload = function () {
                  _this.initBG();
                  resolve();
                };
                _this.bgImage.onerror = function () {
                  reject();
                };
                _this.bgImage.src = _this.settings.background.base64;
              });
            }
            if (this.settings.logo.type !== 'none') {
              logoPromise = new Promise(function (resolve, reject) {
                _this.logoImage = new ccwindow.Image();
                _this.logoImage.onload = function () {
                  _this.initLogo();
                  resolve();
                };
                _this.logoImage.onerror = function () {
                  reject();
                };
                _this.logoImage.src = _this.settings.logo.base64;
              });
            }
            return Promise.all([bgPromise, logoPromise]);
          }
          return Promise.resolve([]);
        };
        _proto.preInit = function preInit() {
          var _this$settings$backgr;
          var clearColor = (_this$settings$backgr = this.settings.background) === null || _this$settings$backgr === void 0 ? void 0 : _this$settings$backgr.color;
          this.clearColors = clearColor ? [new Color(clearColor.x, clearColor.y, clearColor.z, clearColor.w)] : [new Color(0, 0, 0, 1)];
          var device = this.device,
            swapchain = this.swapchain;
          var capabilities = device.capabilities;
          this.renderArea = new Rect(0, 0, swapchain.width, swapchain.height);
          this.cmdBuff = device.commandBuffer;

          // create input assembler
          // create vertex buffer
          var verts = new Float32Array([0.5, 0.5, 1, 0, -0.5, 0.5, 0, 0, 0.5, -0.5, 1, 1, -0.5, -0.5, 0, 1]);
          var vbStride = Float32Array.BYTES_PER_ELEMENT * 4;
          var vbSize = vbStride * 4;
          this.vertexBuffers = device.createBuffer(new BufferInfo(BufferUsageBit.VERTEX | BufferUsageBit.TRANSFER_DST, MemoryUsageBit.DEVICE, vbSize, vbStride));
          this.vertexBuffers.update(verts);

          // create index buffer
          var indices = new Uint16Array([0, 1, 2, 1, 3, 2]);
          var ibStride = Uint16Array.BYTES_PER_ELEMENT;
          var ibSize = ibStride * 6;
          this.indicesBuffers = device.createBuffer(new BufferInfo(BufferUsageBit.INDEX | BufferUsageBit.TRANSFER_DST, MemoryUsageBit.DEVICE, ibSize, ibStride));
          this.indicesBuffers.update(indices);
          var attributes = [new Attribute('a_position', Format.RG32F), new Attribute('a_texCoord', Format.RG32F)];
          var IAInfo = new InputAssemblerInfo(attributes, [this.vertexBuffers], this.indicesBuffers);
          this.quadAssmebler = device.createInputAssembler(IAInfo);
          this.projection = new Mat4();
          Mat4.ortho(this.projection, -1, 1, -1, 1, -1, 1, capabilities.clipSpaceMinZ, capabilities.clipSpaceSignY, swapchain.surfaceTransform);
          this.isMobile = sys.isMobile;
        };
        _proto.initLayout = function initLayout() {
          if (this.isMobile) {
            this.bgWidth = 812;
            this.bgHeight = 375;
            this.logoWidthTemp = 70;
            this.logoHeightTemp = 100;
            this.textSize = 12; // font size
            this.textHeight = this.textSize + this.textExpandSize; // line height
            this.textXTrans = 1 / 2; // Percent
            this.textYExtraTrans = 16; // px
          } else {
            this.bgWidth = 1920;
            this.bgHeight = 1080;
            this.logoWidthTemp = 140;
            this.logoHeightTemp = 200;
            this.textSize = 24; // font size
            this.textHeight = this.textSize + this.textExpandSize; // line height
            this.textXTrans = 1 / 2; // Percent
            this.textYExtraTrans = 32; // px
          }

          this.logoXTrans = 1 / 2; // Percent
          this.logoYTrans = 1 / 6 + 2.5 / 6; // Percent
          this.initScale();
        };
        _proto.initScale = function initScale() {
          var dw = this.swapchain.width;
          var dh = this.swapchain.height;
          var desiredWidth = this.isMobile ? 375 : 1080;
          var desiredHeight = this.isMobile ? 812 : 1920;
          if (dw > dh) {
            var temp = desiredHeight;
            desiredHeight = desiredWidth;
            desiredWidth = temp;
          }
          if (dw / dh > 16 / 9) {
            this.scaleSize = dh / desiredHeight;
          } else {
            this.scaleSize = dw / desiredWidth;
          }
        };
        _proto.update = function update(deltaTime) {
          var settings = this.settings;
          var device = this.device,
            swapchain = this.swapchain;
          var capabilities = device.capabilities;
          Mat4.ortho(this.projection, -1, 1, -1, 1, -1, 1, capabilities.clipSpaceMinZ, capabilities.clipSpaceSignY, swapchain.surfaceTransform);
          var dw = swapchain.width;
          var dh = swapchain.height;
          this.initScale();
          this._curTime += deltaTime * 1000;
          var percent = clamp01(this._curTime / settings.totalTime);
          var u_p = easing.cubicOut(percent);
          var scaleX = 1;
          var scaleY = 1;
          var bgImage = this.bgImage;
          // update bg uniform
          if (settings.background.type === 'custom') {
            if (settings.policy === ResolutionPolicy.FIXED_WIDTH) {
              scaleX = dw;
              scaleY = dw / bgImage.width * bgImage.height;
            } else if (settings.policy === ResolutionPolicy.FIXED_HEIGHT) {
              scaleX = dh / bgImage.height * bgImage.width;
              scaleY = dh;
            } else if (settings.policy === ResolutionPolicy.SHOW_ALL) {
              if (bgImage.width / this.bgHeight > dw / dh) {
                scaleX = dw;
                scaleY = dw / bgImage.width * bgImage.height;
              } else {
                scaleX = dh / bgImage.height * bgImage.width;
                scaleY = dh;
              }
            } else if (settings.policy === ResolutionPolicy.NO_BORDER) {
              if (bgImage.width / bgImage.height > dw / dh) {
                scaleX = dh / bgImage.height * bgImage.width;
                scaleY = dh;
              } else {
                scaleX = dw;
                scaleY = dw / bgImage.width * bgImage.height;
              }
            } else {
              scaleX = dw;
              scaleY = dh;
            }
            var bgMat = this.bgMat;
            setMaterialProperty(bgMat, 'resolution', v2_0.set(dw, dh), 0);
            setMaterialProperty(bgMat, 'scale', v2_0.set(scaleX, scaleY), 0);
            setMaterialProperty(bgMat, 'translate', v2_0.set(dw * 0.5, dh * 0.5), 0);
            setMaterialProperty(bgMat, 'percent', 1.0);
            setMaterialProperty(bgMat, 'u_projection', this.projection);
            bgMat.passes[0].update();
          }
          // update logo uniform
          var logoYTrans = dh * this.logoYTrans;
          if (this.settings.logo.type !== 'none') {
            // Product design is 0.185 of the height of the screen resolution as the display height of the logo.
            scaleY = dh * 0.185 * settings.displayRatio;
            scaleX = this.logoWidth * (dh * 0.185 / this.logoHeight) * settings.displayRatio;
            var logoMat = this.logoMat;
            setMaterialProperty(logoMat, 'resolution', v2_0.set(dw, dh), 0);
            setMaterialProperty(logoMat, 'scale', v2_0.set(scaleX, scaleY), 0);
            setMaterialProperty(logoMat, 'translate', v2_0.set(dw * this.logoXTrans, logoYTrans), 0);
            setMaterialProperty(logoMat, 'percent', u_p);
            setMaterialProperty(logoMat, 'u_projection', this.projection);
            logoMat.passes[0].update();
          }

          // update watermark uniform
          if (this.settings.logo.type === 'default' && this.watermarkMat) {
            var watermarkTW = this.watermarkTexture.width;
            var watermarkTH = this.watermarkTexture.height;
            scaleX = watermarkTW;
            scaleY = watermarkTH;
            var textYTrans = logoYTrans - (this.logoHeight * 0.5 * settings.displayRatio + this.textYExtraTrans) * this.scaleSize - watermarkTH * 0.5;
            var watermarkMat = this.watermarkMat;
            setMaterialProperty(watermarkMat, 'resolution', v2_0.set(dw, dh), 0);
            setMaterialProperty(watermarkMat, 'scale', v2_0.set(scaleX, scaleY), 0);
            setMaterialProperty(watermarkMat, 'translate', v2_0.set(dw * this.textXTrans, textYTrans), 0);
            setMaterialProperty(watermarkMat, 'percent', u_p);
            setMaterialProperty(watermarkMat, 'u_projection', this.projection);
            watermarkMat.passes[0].update();
          }
          this.frame();
        };
        _proto.initBG = function initBG() {
          var device = this.device;
          this.bgMat = new Material();
          this.bgMat.initialize({
            effectName: 'util/splash-screen'
          });
          var samplerInfo = new SamplerInfo();
          samplerInfo.addressU = Address.CLAMP;
          samplerInfo.addressV = Address.CLAMP;
          samplerInfo.addressW = Address.CLAMP;
          this.sampler = device.getSampler(samplerInfo);
          this.bgTexture = device.createTexture(new TextureInfo(TextureType.TEX2D, TextureUsageBit.SAMPLED | TextureUsageBit.TRANSFER_DST, Format.RGBA8, this.bgImage.width, this.bgImage.height));
          var pass = this.bgMat.passes[0];
          var binding = pass.getBinding('mainTexture');
          pass.bindTexture(binding, this.bgTexture);
          this.shader = pass.getShaderVariant();
          var descriptorSet = pass.descriptorSet;
          descriptorSet.bindSampler(binding, this.sampler);
          descriptorSet.update();
          var region = new BufferTextureCopy();
          var regionTexExtent = region.texExtent;
          regionTexExtent.width = this.bgImage.width;
          regionTexExtent.height = this.bgImage.height;
          regionTexExtent.depth = 1;
          device.copyTexImagesToTexture([this.bgImage], this.bgTexture, [region]);
        };
        _proto.initLogo = function initLogo() {
          var device = this.device;
          this.logoMat = new Material();
          this.logoMat.initialize({
            effectName: 'util/splash-screen'
          });
          var samplerInfo = new SamplerInfo();
          samplerInfo.addressU = Address.CLAMP;
          samplerInfo.addressV = Address.CLAMP;
          samplerInfo.addressW = Address.CLAMP;
          this.sampler = device.getSampler(samplerInfo);
          this.logoTexture = device.createTexture(new TextureInfo(TextureType.TEX2D, TextureUsageBit.SAMPLED | TextureUsageBit.TRANSFER_DST, Format.RGBA8, this.logoImage.width, this.logoImage.height));
          var pass = this.logoMat.passes[0];
          var binding = pass.getBinding('mainTexture');
          pass.bindTexture(binding, this.logoTexture);
          this.shader = pass.getShaderVariant();
          var descriptorSet = pass.descriptorSet;
          descriptorSet.bindSampler(binding, this.sampler);
          descriptorSet.update();
          var region = new BufferTextureCopy();
          var regionTexExtent = region.texExtent;
          regionTexExtent.width = this.logoImage.width;
          regionTexExtent.height = this.logoImage.height;
          regionTexExtent.depth = 1;
          device.copyTexImagesToTexture([this.logoImage], this.logoTexture, [region]);
          var logoRatio = this.logoImage.width / this.logoImage.height;
          if (logoRatio < 1) {
            this.logoWidth = this.logoWidthTemp;
            this.logoHeight = this.logoWidthTemp / logoRatio;
          } else {
            this.logoWidth = this.logoHeightTemp * logoRatio;
            this.logoHeight = this.logoHeightTemp;
          }
        };
        _proto.initWaterMark = function initWaterMark() {
          // create texture from image
          var watermarkImg = ccwindow.document.createElement('canvas');
          watermarkImg.height = this.textHeight * this.scaleSize;
          watermarkImg.style.width = "" + watermarkImg.width;
          watermarkImg.style.height = "" + watermarkImg.height;
          var text = 'Created with Cocos';
          var ctx = watermarkImg.getContext('2d');
          ctx.font = this.textSize * this.scaleSize + "px Arial";
          ctx.textBaseline = 'top';
          ctx.textAlign = 'center';
          ctx.fillStyle = '#707070';
          var textLength = ctx.measureText(text).width + 10;
          watermarkImg.width = textLength; // Tips: Set canvas width will clean context style
          ctx.font = this.textSize * this.scaleSize + "px Arial";
          ctx.textBaseline = 'top';
          ctx.textAlign = 'center';
          ctx.fillStyle = '#707070';
          ctx.fillText(text, watermarkImg.width / 2, 0);
          var region = new BufferTextureCopy();
          var regionTexExtent = region.texExtent;
          regionTexExtent.width = watermarkImg.width;
          regionTexExtent.height = watermarkImg.height;
          regionTexExtent.depth = 1;
          this.watermarkTexture = this.device.createTexture(new TextureInfo(TextureType.TEX2D, TextureUsageBit.SAMPLED | TextureUsageBit.TRANSFER_DST, Format.RGBA8, watermarkImg.width, watermarkImg.height));
          this.device.copyTexImagesToTexture([watermarkImg], this.watermarkTexture, [region]);
          // create material
          this.watermarkMat = new Material();
          this.watermarkMat.initialize({
            effectName: 'util/splash-screen'
          });
          var pass = this.watermarkMat.passes[0];
          var binding = pass.getBinding('mainTexture');
          pass.bindTexture(binding, this.watermarkTexture);
          pass.descriptorSet.update();
        };
        _proto.frame = function frame() {
          var device = this.device,
            swapchain = this.swapchain,
            projection = this.projection,
            bgMat = this.bgMat,
            logoMat = this.logoMat,
            watermarkMat = this.watermarkMat,
            settings = this.settings,
            quadAssmebler = this.quadAssmebler;
          var capabilities = device.capabilities;
          if (!sys.isXR || xr.entry.isRenderAllowable()) {
            var renderSize = sys.isXR ? 2 : 1;
            for (var xrEye = 0; xrEye < renderSize; xrEye++) {
              if (USE_XR && sys.isXR) {
                xr.entry.renderLoopStart(xrEye);
                var xrFov = xr.entry.getEyeFov(xrEye);
                // device's fov may be asymmetry
                var radioLeft = 1.0;
                var radioRight = 1.0;
                if (xrEye === XREye.LEFT) {
                  radioLeft = Math.abs(Math.tan(xrFov[0])) / Math.abs(Math.tan(xrFov[1]));
                } else if (xrEye === XREye.RIGHT) {
                  radioRight = Math.abs(Math.tan(xrFov[1])) / Math.abs(Math.tan(xrFov[0]));
                }
                Mat4.ortho(projection, -radioLeft, radioRight, -1, 1, -1, 1, capabilities.clipSpaceMinZ, capabilities.clipSpaceSignY, swapchain.surfaceTransform);
                // keep scale to [-1, 1] only use offset
                projection.m00 = preTransforms[swapchain.surfaceTransform][0];
                projection.m05 = preTransforms[swapchain.surfaceTransform][3] * capabilities.clipSpaceSignY;
                if (settings.background.type === 'custom') {
                  setMaterialProperty(bgMat, 'u_projection', projection);
                  bgMat.passes[0].update();
                }
                if (settings.logo.type !== 'none') {
                  setMaterialProperty(logoMat, 'u_projection', projection);
                  logoMat.passes[0].update();
                }
                if (settings.logo.type === 'default' && watermarkMat) {
                  setMaterialProperty(watermarkMat, 'u_projection', projection);
                  watermarkMat.passes[0].update();
                }
              }

              // for legacy pipeline
              device.enableAutoBarrier(true);
              device.acquire([swapchain]);
              // record command
              var cmdBuff = this.cmdBuff;
              var framebuffer = cclegacy.director.root.mainWindow.framebuffer;
              var renderArea = this.renderArea;
              renderArea.width = swapchain.width;
              renderArea.height = swapchain.height;
              cmdBuff.begin();
              cmdBuff.beginRenderPass(framebuffer.renderPass, framebuffer, renderArea, this.clearColors, 1.0, 0);
              var pipeline = cclegacy.director.root.pipeline;
              if (settings.background.type === 'custom') {
                var bgPass = bgMat.passes[0];
                var bgPso = PipelineStateManager.getOrCreatePipelineState(device, bgPass, this.shader, framebuffer.renderPass, quadAssmebler);
                cmdBuff.bindPipelineState(bgPso);
                cmdBuff.bindDescriptorSet(SetIndex.MATERIAL, bgPass.descriptorSet);
                cmdBuff.bindInputAssembler(quadAssmebler);
                cmdBuff.draw(quadAssmebler);
              }
              if (settings.logo.type !== 'none') {
                var logoPass = logoMat.passes[0];
                var logoPso = PipelineStateManager.getOrCreatePipelineState(device, logoPass, this.shader, framebuffer.renderPass, quadAssmebler);
                cmdBuff.bindPipelineState(logoPso);
                cmdBuff.bindDescriptorSet(SetIndex.MATERIAL, logoPass.descriptorSet);
                cmdBuff.bindInputAssembler(quadAssmebler);
                cmdBuff.draw(quadAssmebler);
              }
              if (settings.logo.type === 'default' && watermarkMat) {
                var wartermarkPass = this.watermarkMat.passes[0];
                var watermarkPso = PipelineStateManager.getOrCreatePipelineState(device, wartermarkPass, this.shader, framebuffer.renderPass, quadAssmebler);
                cmdBuff.bindPipelineState(watermarkPso);
                cmdBuff.bindDescriptorSet(SetIndex.MATERIAL, wartermarkPass.descriptorSet);
                cmdBuff.bindInputAssembler(quadAssmebler);
                cmdBuff.draw(quadAssmebler);
              }
              cmdBuff.endRenderPass();
              cmdBuff.end();
              device.flushCommands([cmdBuff]);
              device.queue.submit([cmdBuff]);
              device.present();
              device.enableAutoBarrier(!legacyCC.rendering);
              if (USE_XR && sys.isXR) {
                xr.entry.renderLoopEnd(xrEye);
              }
            }
          }
        };
        _proto.destroy = function destroy() {
          this.device = null;
          this.swapchain = null;
          this.clearColors = null;
          if (this.bgImage) {
            if (this.bgImage.destroy) this.bgImage.destroy();
            this.bgImage = null;
          }
          if (this.bgMat) {
            this.bgMat.destroy();
            this.bgMat = null;
          }
          if (this.bgTexture) {
            this.bgTexture.destroy();
            this.bgTexture = null;
          }
          if (this.logoImage) {
            if (this.logoImage.destroy) this.logoImage.destroy();
            this.logoImage = null;
          }
          if (this.logoMat) {
            this.logoMat.destroy();
            this.logoMat = null;
          }
          if (this.logoTexture) {
            this.logoTexture.destroy();
            this.logoTexture = null;
          }
          this.renderArea = null;
          this.cmdBuff = null;
          this.shader = null;
          if (this.quadAssmebler) {
            this.quadAssmebler.destroy();
            this.quadAssmebler = null;
          }
          if (this.vertexBuffers) {
            this.vertexBuffers.destroy();
            this.vertexBuffers = null;
          }
          if (this.indicesBuffers) {
            this.indicesBuffers.destroy();
            this.indicesBuffers = null;
          }
          this.sampler = null;

          /** text */
          if (this.watermarkMat) {
            this.watermarkMat.destroy();
            this.watermarkMat = null;
          }
          if (this.watermarkTexture) {
            this.watermarkTexture.destroy();
            this.watermarkTexture = null;
          }
          this.settings = null;
        };
        SplashScreen.createInstance = function createInstance() {
          SplashScreen._ins = new SplashScreen();
          return SplashScreen._ins;
        };
        SplashScreen.releaseInstance = function releaseInstance() {
          if (SplashScreen._ins) {
            SplashScreen._ins.destroy();
            SplashScreen._ins = null;
          }
        }

        // eslint-disable-next-line no-empty-function
        ;
        function SplashScreen() {
          this.settings = void 0;
          this._curTime = 0;
          this.device = void 0;
          this.swapchain = void 0;
          this.shader = void 0;
          this.sampler = void 0;
          this.cmdBuff = void 0;
          this.quadAssmebler = void 0;
          this.vertexBuffers = void 0;
          this.indicesBuffers = void 0;
          this.renderArea = void 0;
          this.clearColors = void 0;
          this.projection = void 0;
          this.isMobile = false;
          this.bgMat = void 0;
          this.bgImage = void 0;
          this.bgTexture = void 0;
          this.logoMat = void 0;
          this.logoImage = void 0;
          this.logoTexture = void 0;
          this.watermarkMat = void 0;
          this.watermarkTexture = void 0;
          // layout
          this.bgWidth = 1920;
          this.bgHeight = 1080;
          this.logoWidthTemp = 140;
          this.logoHeightTemp = 200;
          this.logoWidth = 0;
          this.logoHeight = 0;
          this.logoXTrans = 1 / 2;
          // Percent
          this.logoYTrans = 1 / 6 + 2.5 / 6;
          // Percent
          this.textSize = 24;
          // font size
          this.textHeight = 24;
          // line height
          this.textXTrans = 1 / 2;
          // Percent
          this.textYExtraTrans = 32;
          // px
          this.textExpandSize = 4;
          // px
          this.scaleSize = 1;
        }
        _createClass(SplashScreen, [{
          key: "isFinished",
          get: function get() {
            return this._curTime >= this.settings.totalTime;
          }
        }, {
          key: "curTime",
          get: function get() {
            return this._curTime;
          },
          set: function set(val) {
            this._curTime = val;
          }
        }], [{
          key: "instance",
          get: function get() {
            return SplashScreen._ins;
          }
        }]);
        return SplashScreen;
      }());
      SplashScreen._ins = null;
      cclegacy.internal.SplashScreen = SplashScreen;
    }
  };
});