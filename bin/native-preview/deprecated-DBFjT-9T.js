System.register(['./index-DuJlV67f.js', './director-C7LA2CyA.js', './global-exports-h5aS7I8G.js', './system-info-DPlhJ1GK.js', './builtin-res-mgr.jsb-DI_DxWAn.js', './prefab-CPcDRscV.js', './index.jsb-D91V585t.js', './index.jsb-D7uXUWox.js', './define-BElxFVlb.js', './device-DYzS-TSw.js', './layers-YjzJ_euR.js', './find-DruSecV1.js', './node-event-bdeBGzxc.js'], (function (exports, module) {
    'use strict';
    var size, rect, screen, visibleRect, screenAdapter, Size, Vec2, Rect, System, Mat4, sys, clamp01, cubicOut, preTransforms, markAsWarning, removeProperty, replaceProperty, director, DirectorEvent, Director, cclegacy, ccwindow$1, legacyCC, engineVersion, EDITOR_NOT_IN_PREVIEW, fastRemove, assertIsTrue, macro, Orientation, Eventify, settings, SettingsCategory, errorID, assert, EventTarget, systemInfo, DebugMode, _resetDebugSetting, log, logID, assetManager, builtinResMgr, Material, input, deviceManager, LegacyRenderMode, PipelineStateManager, SetIndex, bindingMappingInfo, Color, Rect$1, BufferInfo, BufferUsageBit, MemoryUsageBit, Attribute, Format, InputAssemblerInfo, SamplerInfo, Address, TextureInfo, TextureType, TextureUsageBit, BufferTextureCopy, garbageCollectionManager, Layers;
    return {
        setters: [function (module) {
            size = module.Q;
            rect = module.O;
            screen = module.K;
            visibleRect = module.a4;
            screenAdapter = module.$;
            Size = module.Y;
            Vec2 = module.V;
            Rect = module.D;
            System = module.S;
            Mat4 = module.M;
            sys = module.f;
            clamp01 = module.aa;
            cubicOut = module.ab;
            preTransforms = module.G;
            markAsWarning = module.J;
            removeProperty = module.A;
            replaceProperty = module.z;
        }, function (module) {
            director = module.d;
            DirectorEvent = module.D;
            Director = module.a;
        }, function (module) {
            cclegacy = module.c;
            ccwindow$1 = module.a;
            legacyCC = module.l;
            engineVersion = module.e;
            EDITOR_NOT_IN_PREVIEW = module.b;
        }, function (module) {
            fastRemove = module.x;
            assertIsTrue = module.k;
            macro = module.y;
            Orientation = module.W;
            Eventify = module.X;
            settings = module.s;
            SettingsCategory = module.S;
            errorID = module.j;
            assert = module.A;
            EventTarget = module.H;
            systemInfo = module.Y;
            DebugMode = module.Z;
            _resetDebugSetting = module._;
            log = module.l;
            logID = module.U;
        }, function (module) {
            assetManager = module.a;
            builtinResMgr = module.b;
        }, function (module) {
            Material = module.M;
            input = module.o;
        }, function (module) {
            deviceManager = module.d;
            LegacyRenderMode = module.L;
        }, function (module) {
            PipelineStateManager = module.P;
        }, function (module) {
            SetIndex = module.S;
            bindingMappingInfo = module.b;
        }, function (module) {
            Color = module.j;
            Rect$1 = module.W;
            BufferInfo = module.K;
            BufferUsageBit = module.L;
            MemoryUsageBit = module.N;
            Attribute = module.J;
            Format = module.F;
            InputAssemblerInfo = module.X;
            SamplerInfo = module.Q;
            Address = module.A;
            TextureInfo = module.T;
            TextureType = module.b;
            TextureUsageBit = module.c;
            BufferTextureCopy = module.B;
            garbageCollectionManager = module.Y;
        }, function (module) {
            Layers = module.L;
        }, null, null],
        execute: (function () {

            class AsyncDelegate {
              constructor() {
                this._delegates = [];
              }
              add(callback) {
                if (!this._delegates.includes(callback)) {
                  this._delegates.push(callback);
                }
              }
              hasListener(callback) {
                return this._delegates.includes(callback);
              }
              remove(callback) {
                fastRemove(this._delegates, callback);
              }
              dispatch(...args) {
                return Promise.all(this._delegates.map(func => func(...arguments)).filter(Boolean));
              }
            } exports("A", AsyncDelegate);

            const ccwindow = typeof globalThis.jsb !== 'undefined' ? typeof jsb.window !== 'undefined' ? jsb.window : window : window;
            const ccdocument = ccwindow.document;
            function findCanvas() {
              const container = ccdocument.createElement('div');
              const frame = ccdocument.documentElement;
              const canvas = ccwindow.__canvas;
              return {
                frame,
                canvas,
                container
              };
            }
            function loadJsFile(path) {
              if (window.oh && window.scriptEngineType === 'napi') {
                window.oh.loadModule(path);
                return Promise.resolve();
              } else {
                {
                  return new Promise((resolve, reject) => {
                    const sourceURL = window.location.href + path;
                    const xhr = new XMLHttpRequest();
                    xhr.onload = () => {
                      if (xhr.status !== 200) {
                        reject(new Error(`load js file failed: ${sourceURL}, error status: ${xhr.status}`));
                        return;
                      }
                      window.eval(`${xhr.response}\n//# sourceURL=${sourceURL}`);
                      resolve();
                    };
                    xhr.onerror = () => {
                      reject(new Error(`load js file failed: ${sourceURL}`));
                    };
                    xhr.open('GET', sourceURL, true);
                    xhr.send(null);
                  });
                }
              }
            }

            class Pacer {
              constructor() {
                this._rafHandle = 0;
                this._onTick = null;
                this._targetFrameRate = 60;
                this._isPlaying = false;
                this._updateCallback = () => {
                  if (this._isPlaying) {
                    this._rafHandle = requestAnimationFrame(this._updateCallback);
                  }
                  if (this._onTick) {
                    this._onTick();
                  }
                };
              }
              get targetFrameRate() {
                return this._targetFrameRate;
              }
              set targetFrameRate(val) {
                if (this._targetFrameRate !== val) {
                  assertIsTrue(val > 0);
                  this._targetFrameRate = val;
                  jsb.setPreferredFramesPerSecond(this._targetFrameRate);
                  if (this._isPlaying) {
                    this.stop();
                    this.start();
                  }
                }
              }
              set onTick(val) {
                this._onTick = val;
              }
              get onTick() {
                return this._onTick;
              }
              start() {
                if (this._isPlaying) return;
                this._rafHandle = requestAnimationFrame(this._updateCallback);
                this._isPlaying = true;
              }
              stop() {
                if (!this._isPlaying) return;
                cancelAnimationFrame(this._rafHandle);
                this._rafHandle = 0;
                this._isPlaying = false;
              }
            }

            let XREye;
            (function (XREye) {
              XREye[XREye["NONE"] = -1] = "NONE";
              XREye[XREye["LEFT"] = 0] = "LEFT";
              XREye[XREye["RIGHT"] = 1] = "RIGHT";
            })(XREye || (XREye = {}));
            let XRConfigKey;
            (function (XRConfigKey) {
              XRConfigKey[XRConfigKey["SESSION_RUNNING"] = 2] = "SESSION_RUNNING";
              XRConfigKey[XRConfigKey["VIEW_COUNT"] = 6] = "VIEW_COUNT";
              XRConfigKey[XRConfigKey["SWAPCHAIN_WIDTH"] = 7] = "SWAPCHAIN_WIDTH";
              XRConfigKey[XRConfigKey["SWAPCHAIN_HEIGHT"] = 8] = "SWAPCHAIN_HEIGHT";
              XRConfigKey[XRConfigKey["DEVICE_IPD"] = 37] = "DEVICE_IPD";
              XRConfigKey[XRConfigKey["SPLIT_AR_GLASSES"] = 42] = "SPLIT_AR_GLASSES";
            })(XRConfigKey || (XRConfigKey = {}));
            let XRPoseType;
            (function (XRPoseType) {
              XRPoseType[XRPoseType["VIEW_LEFT"] = 0] = "VIEW_LEFT";
              XRPoseType[XRPoseType["HAND_LEFT"] = 1] = "HAND_LEFT";
              XRPoseType[XRPoseType["AIM_LEFT"] = 2] = "AIM_LEFT";
              XRPoseType[XRPoseType["VIEW_RIGHT"] = 3] = "VIEW_RIGHT";
              XRPoseType[XRPoseType["HAND_RIGHT"] = 4] = "HAND_RIGHT";
              XRPoseType[XRPoseType["AIM_RIGHT"] = 5] = "AIM_RIGHT";
              XRPoseType[XRPoseType["HEAD_MIDDLE"] = 6] = "HEAD_MIDDLE";
            })(XRPoseType || (XRPoseType = {}));

            const localWinSize = size();
            const orientationMap = {
              [macro.ORIENTATION_AUTO]: Orientation.AUTO,
              [macro.ORIENTATION_LANDSCAPE]: Orientation.LANDSCAPE,
              [macro.ORIENTATION_PORTRAIT]: Orientation.PORTRAIT
            };
            class View extends Eventify(System) {
              constructor() {
                super();
                this._designResolutionSize = size(0, 0);
                this._scaleX = 1;
                this._scaleY = 1;
                this._viewportRect = rect();
                this._visibleRect = rect();
                this._autoFullScreen = false;
                this._retinaEnabled = false;
                this._resizeCallback = null;
                const _strategyer = ContainerStrategy;
                const _strategy = ContentStrategy;
                this._rpExactFit = new ResolutionPolicy(_strategyer.EQUAL_TO_FRAME, _strategy.EXACT_FIT);
                this._rpShowAll = new ResolutionPolicy(_strategyer.EQUAL_TO_FRAME, _strategy.SHOW_ALL);
                this._rpNoBorder = new ResolutionPolicy(_strategyer.EQUAL_TO_FRAME, _strategy.NO_BORDER);
                this._rpFixedHeight = new ResolutionPolicy(_strategyer.EQUAL_TO_FRAME, _strategy.FIXED_HEIGHT);
                this._rpFixedWidth = new ResolutionPolicy(_strategyer.EQUAL_TO_FRAME, _strategy.FIXED_WIDTH);
                this._resolutionPolicy = this._rpShowAll;
              }
              init() {
                const windowSize = screen.windowSize;
                const w = windowSize.width;
                const h = windowSize.height;
                this._designResolutionSize.width = w;
                this._designResolutionSize.height = h;
                this._viewportRect.width = w;
                this._viewportRect.height = h;
                this._visibleRect.width = w;
                this._visibleRect.height = h;
                localWinSize.width = this._visibleRect.width;
                localWinSize.height = this._visibleRect.height;
                {
                  visibleRect.init(this._visibleRect);
                }
                {
                  this.resizeWithBrowserSize(true);
                  const designResolution = settings.querySettings(SettingsCategory.SCREEN, 'designResolution');
                  if (designResolution) {
                    this.setDesignResolutionSize(Number(designResolution.width), Number(designResolution.height), designResolution.policy || ResolutionPolicy.FIXED_HEIGHT);
                  }
                }
                screen.on('window-resize', this._updateAdaptResult, this);
                screen.on('fullscreen-change', this._updateAdaptResult, this);
              }
              resizeWithBrowserSize(enabled) {
                screenAdapter.handleResizeEvent = enabled;
              }
              setResizeCallback(callback) {
                if (typeof callback === 'function' || callback == null) {
                  this._resizeCallback = callback;
                }
              }
              setOrientation(orientation) {
                screenAdapter.orientation = orientationMap[orientation];
              }
              adjustViewportMeta(enabled) {}
              enableRetina(enabled) {
                this._retinaEnabled = !!enabled;
              }
              isRetinaEnabled() {
                return this._retinaEnabled;
              }
              enableAutoFullScreen(enabled) {
                if (enabled === this._autoFullScreen) {
                  return;
                }
                this._autoFullScreen = enabled;
                if (enabled) {
                  screen.requestFullScreen().catch(e => {});
                }
              }
              isAutoFullScreenEnabled() {
                return this._autoFullScreen;
              }
              setCanvasSize(width, height) {
                screenAdapter.resolutionScale = 1;
                const dpr = screenAdapter.devicePixelRatio;
                const windowSize = new Size(width * dpr, height * dpr);
                screen.windowSize = windowSize;
              }
              getCanvasSize() {
                return screen.windowSize;
              }
              getFrameSize() {
                const dpr = screenAdapter.devicePixelRatio;
                const sizeInCssPixels = screen.windowSize;
                sizeInCssPixels.width /= dpr;
                sizeInCssPixels.height /= dpr;
                return sizeInCssPixels;
              }
              setFrameSize(width, height) {
                const dpr = screenAdapter.devicePixelRatio;
                screen.windowSize = new Size(width * dpr, height * dpr);
              }
              getVisibleSize() {
                return new Size(this._visibleRect.width, this._visibleRect.height);
              }
              getVisibleSizeInPixel() {
                return new Size(this._visibleRect.width * this._scaleX, this._visibleRect.height * this._scaleY);
              }
              getVisibleOrigin() {
                return new Vec2(this._visibleRect.x, this._visibleRect.y);
              }
              getVisibleOriginInPixel() {
                return new Vec2(this._visibleRect.x * this._scaleX, this._visibleRect.y * this._scaleY);
              }
              getResolutionPolicy() {
                return this._resolutionPolicy;
              }
              _updateResolutionPolicy(resolutionPolicy) {
                if (resolutionPolicy instanceof ResolutionPolicy) {
                  this._resolutionPolicy = resolutionPolicy;
                } else {
                  const _locPolicy = ResolutionPolicy;
                  if (resolutionPolicy === _locPolicy.EXACT_FIT) {
                    this._resolutionPolicy = this._rpExactFit;
                  }
                  if (resolutionPolicy === _locPolicy.SHOW_ALL) {
                    this._resolutionPolicy = this._rpShowAll;
                  }
                  if (resolutionPolicy === _locPolicy.NO_BORDER) {
                    this._resolutionPolicy = this._rpNoBorder;
                  }
                  if (resolutionPolicy === _locPolicy.FIXED_HEIGHT) {
                    this._resolutionPolicy = this._rpFixedHeight;
                  }
                  if (resolutionPolicy === _locPolicy.FIXED_WIDTH) {
                    this._resolutionPolicy = this._rpFixedWidth;
                  }
                }
              }
              setResolutionPolicy(resolutionPolicy) {
                this._updateResolutionPolicy(resolutionPolicy);
                const designedResolution = view.getDesignResolutionSize();
                view.setDesignResolutionSize(designedResolution.width, designedResolution.height, resolutionPolicy);
              }
              setDesignResolutionSize(width, height, resolutionPolicy) {
                if (!(width > 0 && height > 0)) {
                  errorID(2200);
                  return;
                }
                this._updateResolutionPolicy(resolutionPolicy);
                const policy = this._resolutionPolicy;
                if (policy) {
                  policy.preApply(this);
                }
                this._designResolutionSize.width = width;
                this._designResolutionSize.height = height;
                const result = policy.apply(this, this._designResolutionSize);
                if (result.scale && result.scale.length === 2) {
                  this._scaleX = result.scale[0];
                  this._scaleY = result.scale[1];
                }
                if (result.viewport) {
                  const vp = this._viewportRect;
                  const vb = this._visibleRect;
                  const rv = result.viewport;
                  vp.x = rv.x;
                  vp.y = rv.y;
                  vp.width = rv.width;
                  vp.height = rv.height;
                  vb.x = 0;
                  vb.y = 0;
                  vb.width = rv.width / this._scaleX;
                  vb.height = rv.height / this._scaleY;
                }
                policy.postApply(this);
                localWinSize.width = this._visibleRect.width;
                localWinSize.height = this._visibleRect.height;
                {
                  visibleRect.init(this._visibleRect);
                }
                this.emit('design-resolution-changed');
              }
              getDesignResolutionSize() {
                return new Size(this._designResolutionSize.width, this._designResolutionSize.height);
              }
              setRealPixelResolution(width, height, resolutionPolicy) {
                this.setDesignResolutionSize(width, height, resolutionPolicy);
              }
              getViewportRect() {
                return this._viewportRect;
              }
              getScaleX() {
                return this._scaleX;
              }
              getScaleY() {
                return this._scaleY;
              }
              getDevicePixelRatio() {
                return screenAdapter.devicePixelRatio;
              }
              convertToLocationInView(tx, ty, relatedPos, out = new Vec2()) {
                const x = screenAdapter.devicePixelRatio * (tx - relatedPos.left);
                const y = screenAdapter.devicePixelRatio * (relatedPos.top + relatedPos.height - ty);
                if (screenAdapter.isFrameRotated) {
                  out.x = screen.windowSize.width - y;
                  out.y = x;
                } else {
                  out.x = x;
                  out.y = y;
                }
                return out;
              }
              _convertToUISpace(point) {
                const viewport = this._viewportRect;
                point.x = (point.x - viewport.x) / this._scaleX;
                point.y = (point.y - viewport.y) / this._scaleY;
              }
              _updateAdaptResult(width, height, windowId) {
                cclegacy.director.root.resize(width, height, windowId === undefined || windowId === 0 ? 1 : windowId);
                const designResolutionSize = this._designResolutionSize;
                const w = designResolutionSize.width;
                const h = designResolutionSize.height;
                if (width > 0 && height > 0) {
                  this.setDesignResolutionSize(w, h, this._resolutionPolicy);
                } else {
                  assert(false, '_updateAdaptResult Invalid size.');
                }
                this.emit('canvas-resize');
                if (this._resizeCallback) this._resizeCallback();
              }
            } exports("V", View);
            View.instance = undefined;
            class ContainerStrategy {
              constructor() {
                this.name = 'ContainerStrategy';
              }
              preApply(_view) {}
              apply(_view, designedResolution) {}
              postApply(_view) {}
              _setupCanvas() {
                const locCanvas = cclegacy.game.canvas;
                if (locCanvas) {
                  const windowSize = screen.windowSize;
                  if (locCanvas.width !== windowSize.width) {
                    locCanvas.width = windowSize.width;
                  }
                  if (locCanvas.height !== windowSize.height) {
                    locCanvas.height = windowSize.height;
                  }
                }
              }
            }
            ContainerStrategy.EQUAL_TO_FRAME = undefined;
            ContainerStrategy.PROPORTION_TO_FRAME = undefined;
            class ContentStrategy {
              get strategy() {
                return this._strategy;
              }
              constructor() {
                this.name = 'ContentStrategy';
                this._result = {
                  scale: [1, 1],
                  viewport: null
                };
                this._strategy = ResolutionPolicy.UNKNOWN;
              }
              preApply(_view) {}
              apply(_view, designedResolution) {
                return {
                  scale: [1, 1]
                };
              }
              postApply(_view) {}
              _buildResult(containerW, containerH, contentW, contentH, scaleX, scaleY) {
                if (Math.abs(containerW - contentW) < 2) {
                  contentW = containerW;
                }
                if (Math.abs(containerH - contentH) < 2) {
                  contentH = containerH;
                }
                const viewport = new Rect(Math.round((containerW - contentW) / 2), Math.round((containerH - contentH) / 2), contentW, contentH);
                const result = this._result;
                result.scale = [scaleX, scaleY];
                result.viewport = viewport;
                return result;
              }
            }
            class EqualToFrame extends ContainerStrategy {
              constructor() {
                super();
                this.name = 'EqualToFrame';
              }
              apply(_view, designedResolution) {
                screenAdapter.isProportionalToFrame = false;
                this._setupCanvas();
              }
            }
            class ProportionalToFrame extends ContainerStrategy {
              constructor() {
                super();
                this.name = 'ProportionalToFrame';
              }
              apply(_view, designedResolution) {
                screenAdapter.isProportionalToFrame = true;
                this._setupCanvas();
              }
            }
            ContainerStrategy.EQUAL_TO_FRAME = new EqualToFrame();
            ContainerStrategy.PROPORTION_TO_FRAME = new ProportionalToFrame();
            class ExactFit extends ContentStrategy {
              constructor() {
                super();
                this.name = 'ExactFit';
                this._strategy = ResolutionPolicy.EXACT_FIT;
              }
              apply(_view, designedResolution) {
                const windowSize = screen.windowSize;
                const containerW = windowSize.width;
                const containerH = windowSize.height;
                const scaleX = containerW / designedResolution.width;
                const scaleY = containerH / designedResolution.height;
                return this._buildResult(containerW, containerH, containerW, containerH, scaleX, scaleY);
              }
            }
            class ShowAll extends ContentStrategy {
              constructor() {
                super();
                this.name = 'ShowAll';
                this._strategy = ResolutionPolicy.SHOW_ALL;
              }
              apply(_view, designedResolution) {
                const windowSize = screen.windowSize;
                const containerW = windowSize.width;
                const containerH = windowSize.height;
                const designW = designedResolution.width;
                const designH = designedResolution.height;
                const scaleX = containerW / designW;
                const scaleY = containerH / designH;
                let scale = 0;
                let contentW;
                let contentH;
                if (scaleX < scaleY) {
                  scale = scaleX;
                  contentW = containerW;
                  contentH = designH * scale;
                } else {
                  scale = scaleY;
                  contentW = designW * scale;
                  contentH = containerH;
                }
                return this._buildResult(containerW, containerH, contentW, contentH, scale, scale);
              }
            }
            class NoBorder extends ContentStrategy {
              constructor() {
                super();
                this.name = 'NoBorder';
                this._strategy = ResolutionPolicy.NO_BORDER;
              }
              apply(_view, designedResolution) {
                const windowSize = screen.windowSize;
                const containerW = windowSize.width;
                const containerH = windowSize.height;
                const designW = designedResolution.width;
                const designH = designedResolution.height;
                const scaleX = containerW / designW;
                const scaleY = containerH / designH;
                let scale;
                let contentW;
                let contentH;
                if (scaleX < scaleY) {
                  scale = scaleY;
                  contentW = designW * scale;
                  contentH = containerH;
                } else {
                  scale = scaleX;
                  contentW = containerW;
                  contentH = designH * scale;
                }
                return this._buildResult(containerW, containerH, contentW, contentH, scale, scale);
              }
            }
            class FixedHeight extends ContentStrategy {
              constructor() {
                super();
                this.name = 'FixedHeight';
                this._strategy = ResolutionPolicy.FIXED_HEIGHT;
              }
              apply(_view, designedResolution) {
                const windowSize = screen.windowSize;
                const containerW = windowSize.width;
                const containerH = windowSize.height;
                const designH = designedResolution.height;
                const scale = containerH / designH;
                const contentW = containerW;
                const contentH = containerH;
                return this._buildResult(containerW, containerH, contentW, contentH, scale, scale);
              }
            }
            class FixedWidth extends ContentStrategy {
              constructor() {
                super();
                this.name = 'FixedWidth';
                this._strategy = ResolutionPolicy.FIXED_WIDTH;
              }
              apply(_view, designedResolution) {
                const windowSize = screen.windowSize;
                const containerW = windowSize.width;
                const containerH = windowSize.height;
                const designW = designedResolution.width;
                const scale = containerW / designW;
                const contentW = containerW;
                const contentH = containerH;
                return this._buildResult(containerW, containerH, contentW, contentH, scale, scale);
              }
            }
            class ResolutionPolicy {
              constructor(containerStg, contentStg) {
                this.name = 'ResolutionPolicy';
                this._containerStrategy = containerStg;
                this._contentStrategy = contentStg;
              }
              get canvasSize() {
                return screen.windowSize;
              }
              preApply(_view) {
                this._contentStrategy.preApply(_view);
              }
              apply(_view, designedResolution) {
                this._containerStrategy.apply(_view, designedResolution);
                return this._contentStrategy.apply(_view, designedResolution);
              }
              postApply(_view) {
                this._contentStrategy.postApply(_view);
              }
              setContainerStrategy(containerStg) {
                this._containerStrategy = containerStg;
              }
              setContentStrategy(contentStg) {
                this._contentStrategy = contentStg;
              }
              getContentStrategy() {
                return this._contentStrategy;
              }
            } exports("R", ResolutionPolicy);
            ResolutionPolicy.EXACT_FIT = 0;
            ResolutionPolicy.NO_BORDER = 1;
            ResolutionPolicy.SHOW_ALL = 2;
            ResolutionPolicy.FIXED_HEIGHT = 3;
            ResolutionPolicy.FIXED_WIDTH = 4;
            ResolutionPolicy.UNKNOWN = 5;
            ResolutionPolicy.ContainerStrategy = ContainerStrategy;
            ResolutionPolicy.ContentStrategy = ContentStrategy;
            cclegacy.ResolutionPolicy = ResolutionPolicy;
            ContentStrategy.EXACT_FIT = new ExactFit();
            ContentStrategy.SHOW_ALL = new ShowAll();
            ContentStrategy.NO_BORDER = new NoBorder();
            ContentStrategy.FIXED_HEIGHT = new FixedHeight();
            ContentStrategy.FIXED_WIDTH = new FixedWidth();
            const view = exports("v", View.instance = cclegacy.view = new View());
            director.registerSystem('view', view, 0);
            cclegacy.winSize = localWinSize;

            const v2_0 = new Vec2();
            function setMaterialProperty(mat, key, value, passIdx) {
              mat.setProperty(key, value, passIdx);
            }
            class SplashScreen {
              get isFinished() {
                return this._curTime >= this.settings.totalTime;
              }
              set curTime(val) {
                this._curTime = val;
              }
              get curTime() {
                return this._curTime;
              }
              init() {
                var _policy, _settings$querySettin, _settings$querySettin2, _settings$querySettin3, _settings$querySettin4, _settings$querySettin5, _settings$querySettin6;
                let policy = ResolutionPolicy.SHOW_ALL;
                {
                  const designResolution = settings.querySettings(SettingsCategory.SCREEN, 'designResolution');
                  if (designResolution !== null) {
                    policy = designResolution.policy;
                  }
                }
                this.settings = {
                  policy: (_policy = policy) !== null && _policy !== undefined ? _policy : ResolutionPolicy.SHOW_ALL,
                  displayRatio: (_settings$querySettin = settings.querySettings(SettingsCategory.SPLASH_SCREEN, 'displayRatio')) !== null && _settings$querySettin !== undefined ? _settings$querySettin : 0.4,
                  totalTime: (_settings$querySettin2 = settings.querySettings(SettingsCategory.SPLASH_SCREEN, 'totalTime')) !== null && _settings$querySettin2 !== undefined ? _settings$querySettin2 : 3000,
                  watermarkLocation: (_settings$querySettin3 = settings.querySettings(SettingsCategory.SPLASH_SCREEN, 'watermarkLocation')) !== null && _settings$querySettin3 !== undefined ? _settings$querySettin3 : 'default',
                  autoFit: (_settings$querySettin4 = settings.querySettings(SettingsCategory.SPLASH_SCREEN, 'autoFit')) !== null && _settings$querySettin4 !== undefined ? _settings$querySettin4 : true,
                  logo: (_settings$querySettin5 = settings.querySettings(SettingsCategory.SPLASH_SCREEN, 'logo')) !== null && _settings$querySettin5 !== undefined ? _settings$querySettin5 : undefined,
                  background: (_settings$querySettin6 = settings.querySettings(SettingsCategory.SPLASH_SCREEN, 'background')) !== null && _settings$querySettin6 !== undefined ? _settings$querySettin6 : undefined
                };
                this._curTime = 0;
                if (this.settings.totalTime <= 0 || this.settings.logo === undefined || this.settings.background === undefined) {
                  this.settings.totalTime = 0;
                } else {
                  this.device = cclegacy.director.root.device;
                  this.swapchain = cclegacy.director.root.mainWindow.swapchain;
                  this.preInit();
                  this.initLayout();
                  if (this.settings.logo.type === 'default') {
                    this.initWaterMark();
                  }
                  let bgPromise = Promise.resolve();
                  let logoPromise = Promise.resolve();
                  if (this.settings.background.type === 'custom') {
                    bgPromise = new Promise((resolve, reject) => {
                      this.bgImage = new ccwindow$1.Image();
                      this.bgImage.onload = () => {
                        this.initBG();
                        resolve();
                      };
                      this.bgImage.onerror = () => {
                        reject();
                      };
                      this.bgImage.src = this.settings.background.base64;
                    });
                  }
                  if (this.settings.logo.type !== 'none') {
                    logoPromise = new Promise((resolve, reject) => {
                      this.logoImage = new ccwindow$1.Image();
                      this.logoImage.onload = () => {
                        this.initLogo();
                        resolve();
                      };
                      this.logoImage.onerror = () => {
                        reject();
                      };
                      this.logoImage.src = this.settings.logo.base64;
                    });
                  }
                  return Promise.all([bgPromise, logoPromise]);
                }
                return Promise.resolve([]);
              }
              preInit() {
                var _this$settings$backgr;
                const clearColor = (_this$settings$backgr = this.settings.background) == null ? undefined : _this$settings$backgr.color;
                this.clearColors = clearColor ? [new Color(clearColor.x, clearColor.y, clearColor.z, clearColor.w)] : [new Color(0, 0, 0, 1)];
                const {
                  device,
                  swapchain
                } = this;
                const {
                  capabilities
                } = device;
                this.renderArea = new Rect$1(0, 0, swapchain.width, swapchain.height);
                this.cmdBuff = device.commandBuffer;
                const verts = new Float32Array([0.5, 0.5, 1, 0, -0.5, 0.5, 0, 0, 0.5, -0.5, 1, 1, -0.5, -0.5, 0, 1]);
                const vbStride = Float32Array.BYTES_PER_ELEMENT * 4;
                const vbSize = vbStride * 4;
                this.vertexBuffers = device.createBuffer(new BufferInfo(BufferUsageBit.VERTEX | BufferUsageBit.TRANSFER_DST, MemoryUsageBit.DEVICE, vbSize, vbStride));
                this.vertexBuffers.update(verts);
                const indices = new Uint16Array([0, 1, 2, 1, 3, 2]);
                const ibStride = Uint16Array.BYTES_PER_ELEMENT;
                const ibSize = ibStride * 6;
                this.indicesBuffers = device.createBuffer(new BufferInfo(BufferUsageBit.INDEX | BufferUsageBit.TRANSFER_DST, MemoryUsageBit.DEVICE, ibSize, ibStride));
                this.indicesBuffers.update(indices);
                const attributes = [new Attribute('a_position', Format.RG32F), new Attribute('a_texCoord', Format.RG32F)];
                const IAInfo = new InputAssemblerInfo(attributes, [this.vertexBuffers], this.indicesBuffers);
                this.quadAssmebler = device.createInputAssembler(IAInfo);
                this.projection = new Mat4();
                Mat4.ortho(this.projection, -1, 1, -1, 1, -1, 1, capabilities.clipSpaceMinZ, capabilities.clipSpaceSignY, swapchain.surfaceTransform);
                this.isMobile = sys.isMobile;
              }
              initLayout() {
                if (this.isMobile) {
                  this.bgWidth = 812;
                  this.bgHeight = 375;
                  this.logoWidthTemp = 70;
                  this.logoHeightTemp = 100;
                  this.textSize = 12;
                  this.textHeight = this.textSize + this.textExpandSize;
                  this.textXTrans = 1 / 2;
                  this.textYExtraTrans = 16;
                } else {
                  this.bgWidth = 1920;
                  this.bgHeight = 1080;
                  this.logoWidthTemp = 140;
                  this.logoHeightTemp = 200;
                  this.textSize = 24;
                  this.textHeight = this.textSize + this.textExpandSize;
                  this.textXTrans = 1 / 2;
                  this.textYExtraTrans = 32;
                }
                this.logoXTrans = 1 / 2;
                this.logoYTrans = 1 / 6 + 2.5 / 6;
                this.initScale();
              }
              initScale() {
                const dw = this.swapchain.width;
                const dh = this.swapchain.height;
                let desiredWidth = this.isMobile ? 375 : 1080;
                let desiredHeight = this.isMobile ? 812 : 1920;
                if (dw > dh) {
                  const temp = desiredHeight;
                  desiredHeight = desiredWidth;
                  desiredWidth = temp;
                }
                if (dw / dh > 16 / 9) {
                  this.scaleSize = dh / desiredHeight;
                } else {
                  this.scaleSize = dw / desiredWidth;
                }
              }
              update(deltaTime) {
                const settings = this.settings;
                const {
                  device,
                  swapchain
                } = this;
                const {
                  capabilities
                } = device;
                Mat4.ortho(this.projection, -1, 1, -1, 1, -1, 1, capabilities.clipSpaceMinZ, capabilities.clipSpaceSignY, swapchain.surfaceTransform);
                const dw = swapchain.width;
                const dh = swapchain.height;
                this.initScale();
                this._curTime += deltaTime * 1000;
                const percent = clamp01(this._curTime / settings.totalTime);
                const u_p = cubicOut(percent);
                let scaleX = 1;
                let scaleY = 1;
                const bgImage = this.bgImage;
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
                  const bgMat = this.bgMat;
                  setMaterialProperty(bgMat, 'resolution', v2_0.set(dw, dh), 0);
                  setMaterialProperty(bgMat, 'scale', v2_0.set(scaleX, scaleY), 0);
                  setMaterialProperty(bgMat, 'translate', v2_0.set(dw * 0.5, dh * 0.5), 0);
                  setMaterialProperty(bgMat, 'percent', 1.0);
                  setMaterialProperty(bgMat, 'u_projection', this.projection);
                  bgMat.passes[0].update();
                }
                const logoYTrans = dh * this.logoYTrans;
                if (this.settings.logo.type !== 'none') {
                  scaleY = dh * 0.185 * settings.displayRatio;
                  scaleX = this.logoWidth * (dh * 0.185 / this.logoHeight) * settings.displayRatio;
                  const logoMat = this.logoMat;
                  setMaterialProperty(logoMat, 'resolution', v2_0.set(dw, dh), 0);
                  setMaterialProperty(logoMat, 'scale', v2_0.set(scaleX, scaleY), 0);
                  setMaterialProperty(logoMat, 'translate', v2_0.set(dw * this.logoXTrans, logoYTrans), 0);
                  setMaterialProperty(logoMat, 'percent', u_p);
                  setMaterialProperty(logoMat, 'u_projection', this.projection);
                  logoMat.passes[0].update();
                }
                if (this.settings.logo.type === 'default' && this.watermarkMat) {
                  const watermarkTW = this.watermarkTexture.width;
                  const watermarkTH = this.watermarkTexture.height;
                  scaleX = watermarkTW;
                  scaleY = watermarkTH;
                  const textYTrans = logoYTrans - (this.logoHeight * 0.5 * settings.displayRatio + this.textYExtraTrans) * this.scaleSize - watermarkTH * 0.5;
                  const watermarkMat = this.watermarkMat;
                  setMaterialProperty(watermarkMat, 'resolution', v2_0.set(dw, dh), 0);
                  setMaterialProperty(watermarkMat, 'scale', v2_0.set(scaleX, scaleY), 0);
                  setMaterialProperty(watermarkMat, 'translate', v2_0.set(dw * this.textXTrans, textYTrans), 0);
                  setMaterialProperty(watermarkMat, 'percent', u_p);
                  setMaterialProperty(watermarkMat, 'u_projection', this.projection);
                  watermarkMat.passes[0].update();
                }
                this.frame();
              }
              initBG() {
                const device = this.device;
                this.bgMat = new Material();
                this.bgMat.initialize({
                  effectName: 'util/splash-screen'
                });
                const samplerInfo = new SamplerInfo();
                samplerInfo.addressU = Address.CLAMP;
                samplerInfo.addressV = Address.CLAMP;
                samplerInfo.addressW = Address.CLAMP;
                this.sampler = device.getSampler(samplerInfo);
                this.bgTexture = device.createTexture(new TextureInfo(TextureType.TEX2D, TextureUsageBit.SAMPLED | TextureUsageBit.TRANSFER_DST, Format.RGBA8, this.bgImage.width, this.bgImage.height));
                const pass = this.bgMat.passes[0];
                const binding = pass.getBinding('mainTexture');
                pass.bindTexture(binding, this.bgTexture);
                this.shader = pass.getShaderVariant();
                const descriptorSet = pass.descriptorSet;
                descriptorSet.bindSampler(binding, this.sampler);
                descriptorSet.update();
                const region = new BufferTextureCopy();
                const regionTexExtent = region.texExtent;
                regionTexExtent.width = this.bgImage.width;
                regionTexExtent.height = this.bgImage.height;
                regionTexExtent.depth = 1;
                device.copyTexImagesToTexture([this.bgImage], this.bgTexture, [region]);
              }
              initLogo() {
                const device = this.device;
                this.logoMat = new Material();
                this.logoMat.initialize({
                  effectName: 'util/splash-screen'
                });
                const samplerInfo = new SamplerInfo();
                samplerInfo.addressU = Address.CLAMP;
                samplerInfo.addressV = Address.CLAMP;
                samplerInfo.addressW = Address.CLAMP;
                this.sampler = device.getSampler(samplerInfo);
                this.logoTexture = device.createTexture(new TextureInfo(TextureType.TEX2D, TextureUsageBit.SAMPLED | TextureUsageBit.TRANSFER_DST, Format.RGBA8, this.logoImage.width, this.logoImage.height));
                const pass = this.logoMat.passes[0];
                const binding = pass.getBinding('mainTexture');
                pass.bindTexture(binding, this.logoTexture);
                this.shader = pass.getShaderVariant();
                const descriptorSet = pass.descriptorSet;
                descriptorSet.bindSampler(binding, this.sampler);
                descriptorSet.update();
                const region = new BufferTextureCopy();
                const regionTexExtent = region.texExtent;
                regionTexExtent.width = this.logoImage.width;
                regionTexExtent.height = this.logoImage.height;
                regionTexExtent.depth = 1;
                device.copyTexImagesToTexture([this.logoImage], this.logoTexture, [region]);
                const logoRatio = this.logoImage.width / this.logoImage.height;
                if (logoRatio < 1) {
                  this.logoWidth = this.logoWidthTemp;
                  this.logoHeight = this.logoWidthTemp / logoRatio;
                } else {
                  this.logoWidth = this.logoHeightTemp * logoRatio;
                  this.logoHeight = this.logoHeightTemp;
                }
              }
              initWaterMark() {
                const watermarkImg = ccwindow$1.document.createElement('canvas');
                watermarkImg.height = this.textHeight * this.scaleSize;
                watermarkImg.style.width = `${watermarkImg.width}`;
                watermarkImg.style.height = `${watermarkImg.height}`;
                const text = 'Created with Cocos';
                const ctx = watermarkImg.getContext('2d');
                ctx.font = `${this.textSize * this.scaleSize}px Arial`;
                ctx.textBaseline = 'top';
                ctx.textAlign = 'center';
                ctx.fillStyle = '#707070';
                const textLength = ctx.measureText(text).width + 10;
                watermarkImg.width = textLength;
                ctx.font = `${this.textSize * this.scaleSize}px Arial`;
                ctx.textBaseline = 'top';
                ctx.textAlign = 'center';
                ctx.fillStyle = '#707070';
                ctx.fillText(text, watermarkImg.width / 2, 0);
                const region = new BufferTextureCopy();
                const regionTexExtent = region.texExtent;
                regionTexExtent.width = watermarkImg.width;
                regionTexExtent.height = watermarkImg.height;
                regionTexExtent.depth = 1;
                this.watermarkTexture = this.device.createTexture(new TextureInfo(TextureType.TEX2D, TextureUsageBit.SAMPLED | TextureUsageBit.TRANSFER_DST, Format.RGBA8, watermarkImg.width, watermarkImg.height));
                this.device.copyTexImagesToTexture([watermarkImg], this.watermarkTexture, [region]);
                this.watermarkMat = new Material();
                this.watermarkMat.initialize({
                  effectName: 'util/splash-screen'
                });
                const pass = this.watermarkMat.passes[0];
                const binding = pass.getBinding('mainTexture');
                pass.bindTexture(binding, this.watermarkTexture);
                pass.descriptorSet.update();
              }
              frame() {
                const {
                  device,
                  swapchain,
                  projection,
                  bgMat,
                  logoMat,
                  watermarkMat,
                  settings,
                  quadAssmebler
                } = this;
                const {
                  capabilities
                } = device;
                if (!sys.isXR || xr.entry.isRenderAllowable()) {
                  const renderSize = sys.isXR ? 2 : 1;
                  for (let xrEye = 0; xrEye < renderSize; xrEye++) {
                    if (sys.isXR) {
                      xr.entry.renderLoopStart(xrEye);
                      const xrFov = xr.entry.getEyeFov(xrEye);
                      let radioLeft = 1.0;
                      let radioRight = 1.0;
                      if (xrEye === XREye.LEFT) {
                        radioLeft = Math.abs(Math.tan(xrFov[0])) / Math.abs(Math.tan(xrFov[1]));
                      } else if (xrEye === XREye.RIGHT) {
                        radioRight = Math.abs(Math.tan(xrFov[1])) / Math.abs(Math.tan(xrFov[0]));
                      }
                      Mat4.ortho(projection, -radioLeft, radioRight, -1, 1, -1, 1, capabilities.clipSpaceMinZ, capabilities.clipSpaceSignY, swapchain.surfaceTransform);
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
                    device.enableAutoBarrier(true);
                    device.acquire([swapchain]);
                    const cmdBuff = this.cmdBuff;
                    const framebuffer = cclegacy.director.root.mainWindow.framebuffer;
                    const renderArea = this.renderArea;
                    renderArea.width = swapchain.width;
                    renderArea.height = swapchain.height;
                    cmdBuff.begin();
                    cmdBuff.beginRenderPass(framebuffer.renderPass, framebuffer, renderArea, this.clearColors, 1.0, 0);
                    cclegacy.director.root.pipeline;
                    if (settings.background.type === 'custom') {
                      const bgPass = bgMat.passes[0];
                      const bgPso = PipelineStateManager.getOrCreatePipelineState(device, bgPass, this.shader, framebuffer.renderPass, quadAssmebler);
                      cmdBuff.bindPipelineState(bgPso);
                      cmdBuff.bindDescriptorSet(SetIndex.MATERIAL, bgPass.descriptorSet);
                      cmdBuff.bindInputAssembler(quadAssmebler);
                      cmdBuff.draw(quadAssmebler);
                    }
                    if (settings.logo.type !== 'none') {
                      const logoPass = logoMat.passes[0];
                      const logoPso = PipelineStateManager.getOrCreatePipelineState(device, logoPass, this.shader, framebuffer.renderPass, quadAssmebler);
                      cmdBuff.bindPipelineState(logoPso);
                      cmdBuff.bindDescriptorSet(SetIndex.MATERIAL, logoPass.descriptorSet);
                      cmdBuff.bindInputAssembler(quadAssmebler);
                      cmdBuff.draw(quadAssmebler);
                    }
                    if (settings.logo.type === 'default' && watermarkMat) {
                      const wartermarkPass = this.watermarkMat.passes[0];
                      const watermarkPso = PipelineStateManager.getOrCreatePipelineState(device, wartermarkPass, this.shader, framebuffer.renderPass, quadAssmebler);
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
                    if (sys.isXR) {
                      xr.entry.renderLoopEnd(xrEye);
                    }
                  }
                }
              }
              destroy() {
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
                if (this.watermarkMat) {
                  this.watermarkMat.destroy();
                  this.watermarkMat = null;
                }
                if (this.watermarkTexture) {
                  this.watermarkTexture.destroy();
                  this.watermarkTexture = null;
                }
                this.settings = null;
              }
              static get instance() {
                return SplashScreen._ins;
              }
              static createInstance() {
                SplashScreen._ins = new SplashScreen();
                return SplashScreen._ins;
              }
              static releaseInstance() {
                if (SplashScreen._ins) {
                  SplashScreen._ins.destroy();
                  SplashScreen._ins = null;
                }
              }
              constructor() {
                this.settings = undefined;
                this._curTime = 0;
                this.device = undefined;
                this.swapchain = undefined;
                this.shader = undefined;
                this.sampler = undefined;
                this.cmdBuff = undefined;
                this.quadAssmebler = undefined;
                this.vertexBuffers = undefined;
                this.indicesBuffers = undefined;
                this.renderArea = undefined;
                this.clearColors = undefined;
                this.projection = undefined;
                this.isMobile = false;
                this.bgMat = undefined;
                this.bgImage = undefined;
                this.bgTexture = undefined;
                this.logoMat = undefined;
                this.logoImage = undefined;
                this.logoTexture = undefined;
                this.watermarkMat = undefined;
                this.watermarkTexture = undefined;
                this.bgWidth = 1920;
                this.bgHeight = 1080;
                this.logoWidthTemp = 140;
                this.logoHeightTemp = 200;
                this.logoWidth = 0;
                this.logoHeight = 0;
                this.logoXTrans = 1 / 2;
                this.logoYTrans = 1 / 6 + 2.5 / 6;
                this.textSize = 24;
                this.textHeight = 24;
                this.textXTrans = 1 / 2;
                this.textYExtraTrans = 32;
                this.textExpandSize = 4;
                this.scaleSize = 1;
              }
            }
            SplashScreen._ins = null;
            cclegacy.internal.SplashScreen = SplashScreen;

            class EffectSettings {
              constructor() {
                this._data = null;
              }
              init(path = '') {
                if (!legacyCC.rendering || !legacyCC.rendering.enableEffectImport || !path) {
                  return Promise.resolve();
                }
                return new Promise((resolve, reject) => {
                  if (!path.startsWith('http')) {
                    globalThis.fsUtils.readArrayBuffer(path, (err, arrayBuffer) => {
                      if (err) {
                        reject(err);
                        return;
                      }
                      this._data = arrayBuffer;
                      resolve();
                    });
                  } else {
                    const xhr = new XMLHttpRequest();
                    xhr.open('GET', path);
                    xhr.responseType = 'arraybuffer';
                    xhr.onload = () => {
                      this._data = xhr.response;
                      resolve();
                    };
                    xhr.onerror = () => {
                      reject(new Error('request effect settings failed!'));
                    };
                    xhr.send(null);
                  }
                });
              }
              get data() {
                return this._data;
              }
            }
            const effectSettings = new EffectSettings();
            legacyCC.effectSettings = effectSettings;

            const querySettings = settings.querySettings.bind(settings);
            class Game extends EventTarget {
              constructor() {
                super();
                this.frame = null;
                this.container = null;
                this.canvas = null;
                this.renderType = -1;
                this.eventTargetOn = super.on;
                this.eventTargetOnce = super.once;
                this.config = {};
                this.onStart = null;
                this.frameTime = 1000 / 60;
                this._isCloning = false;
                this._inited = false;
                this._engineInited = false;
                this._rendererInitialized = false;
                this._paused = true;
                this._pausedByEngine = false;
                this._frameRate = 60;
                this._pacer = null;
                this._initTime = 0;
                this._startTime = 0;
                this._deltaTime = 0.0;
                this._useFixedDeltaTime = false;
                this._shouldLoadLaunchScene = true;
                this.onPreBaseInitDelegate = new AsyncDelegate();
                this.onPostBaseInitDelegate = new AsyncDelegate();
                this.onPreInfrastructureInitDelegate = new AsyncDelegate();
                this.onPostInfrastructureInitDelegate = new AsyncDelegate();
                this.onPreSubsystemInitDelegate = new AsyncDelegate();
                this.onPostSubsystemInitDelegate = new AsyncDelegate();
                this.onPreProjectInitDelegate = new AsyncDelegate();
                this.onPostProjectInitDelegate = new AsyncDelegate();
              }
              get inited() {
                return this._inited;
              }
              get frameRate() {
                return this._frameRate;
              }
              set frameRate(frameRate) {
                if (typeof frameRate !== 'number') {
                  frameRate = parseInt(frameRate, 10);
                  if (Number.isNaN(frameRate)) {
                    frameRate = 60;
                  }
                }
                this._frameRate = frameRate;
                this.frameTime = 1000 / frameRate;
                if (this._pacer) this._pacer.targetFrameRate = this._frameRate;
              }
              get deltaTime() {
                return this._useFixedDeltaTime ? this.frameTime / 1000 : this._deltaTime;
              }
              get totalTime() {
                return performance.now() - this._initTime;
              }
              get frameStartTime() {
                return this._startTime;
              }
              setFrameRate(frameRate) {
                this.frameRate = frameRate;
              }
              getFrameRate() {
                return this.frameRate;
              }
              step() {
                director.tick(this._calculateDT(true));
              }
              pauseByEngine() {
                if (this._paused) {
                  return;
                }
                this._pausedByEngine = true;
                this.pause();
              }
              resumeByEngine() {
                if (this._pausedByEngine) {
                  this.resume();
                  this._pausedByEngine = false;
                }
              }
              pause() {
                var _this$_pacer;
                if (this._paused) {
                  return;
                }
                this._paused = true;
                (_this$_pacer = this._pacer) == null ? undefined : _this$_pacer.stop();
                this.emit(Game.EVENT_PAUSE);
              }
              resume() {
                var _this$_pacer2;
                if (!this._paused) {
                  return;
                }
                input._clearEvents();
                this._paused = false;
                (_this$_pacer2 = this._pacer) == null ? undefined : _this$_pacer2.start();
                this.emit(Game.EVENT_RESUME);
              }
              isPaused() {
                return this._paused;
              }
              restart() {
                const endFramePromise = new Promise(resolve => {
                  director.once(DirectorEvent.END_FRAME, () => resolve());
                });
                return endFramePromise.then(() => {
                  director.reset();
                  cclegacy.Object._deferredDestroy();
                  this.pause();
                  this.resume();
                  this._shouldLoadLaunchScene = true;
                }).then(() => {
                  {
                    return SplashScreen.createInstance().init();
                  }
                }).then(() => {
                  this._safeEmit(Game.EVENT_RESTART);
                });
              }
              end() {
                systemInfo.close();
              }
              on(type, callback, target, once) {
                if (this.canRegisterEvent(type)) {
                  callback.call(target);
                }
                return this.eventTargetOn(type, callback, target, once);
              }
              once(type, callback, target) {
                if (this.canRegisterEvent(type)) {
                  return callback.call(target);
                }
                return this.eventTargetOnce(type, callback, target);
              }
              canRegisterEvent(type) {
                return this._engineInited && type === Game.EVENT_ENGINE_INITED || this._inited && type === Game.EVENT_GAME_INITED || this._rendererInitialized && type === Game.EVENT_RENDERER_INITED;
              }
              init(config) {
                this._compatibleWithOldParams(config);
                return Promise.resolve().then(() => {
                  this.emit(Game.EVENT_PRE_BASE_INIT);
                  return this.onPreBaseInitDelegate.dispatch();
                }).then(() => {
                  {
                    console.time('Init Base');
                  }
                  const debugMode = config.debugMode || DebugMode.NONE;
                  _resetDebugSetting(debugMode);
                }).then(() => sys.init()).then(() => {
                  this._initEvents();
                }).then(() => settings.init(config.settingsPath, config.overrideSettings)).then(() => {
                  {
                    console.timeEnd('Init Base');
                  }
                  this.emit(Game.EVENT_POST_BASE_INIT);
                  return this.onPostBaseInitDelegate.dispatch();
                }).then(() => {
                  this.emit(Game.EVENT_PRE_INFRASTRUCTURE_INIT);
                  return this.onPreInfrastructureInitDelegate.dispatch();
                }).then(() => {
                  {
                    console.time('Init Infrastructure');
                  }
                  macro.init();
                  this._initXR();
                  const adapter = findCanvas();
                  {
                    this.canvas = adapter.canvas;
                    this.frame = adapter.frame;
                    this.container = adapter.container;
                  }
                  screen.init();
                  garbageCollectionManager.init();
                  return deviceManager.init(this.canvas, bindingMappingInfo);
                }).then(() => {
                  const usesCustomPipeline = querySettings(SettingsCategory.RENDERING, 'customPipeline');
                  if (usesCustomPipeline) {
                    if (!cclegacy.rendering) {
                      errorID(12109);
                      return;
                    }
                    if (!macro.CUSTOM_PIPELINE_NAME) {
                      macro.CUSTOM_PIPELINE_NAME = 'Builtin';
                    }
                  } else {
                    cclegacy.rendering = undefined;
                  }
                  assetManager.init();
                  builtinResMgr.init();
                  Layers.init();
                  this.initPacer();
                  {
                    console.timeEnd('Init Infrastructure');
                  }
                }).then(() => {
                  this.emit(Game.EVENT_POST_INFRASTRUCTURE_INIT);
                  return this.onPostInfrastructureInitDelegate.dispatch();
                }).then(() => {
                  this.emit(Game.EVENT_PRE_SUBSYSTEM_INIT);
                  return this.onPreSubsystemInitDelegate.dispatch();
                }).then(() => effectSettings.init(querySettings(SettingsCategory.RENDERING, 'effectSettingsPath'))).then(() => {
                  if (!cclegacy.rendering || !cclegacy.rendering.enableEffectImport) {
                    return;
                  }
                  const renderMode = querySettings(SettingsCategory.RENDERING, 'renderMode');
                  if (renderMode === LegacyRenderMode.HEADLESS) {
                    cclegacy.rendering.init(deviceManager.gfxDevice, null);
                    return;
                  }
                  const data = effectSettings.data;
                  if (data === null) {
                    errorID(1102);
                    return;
                  }
                  cclegacy.rendering.init(deviceManager.gfxDevice, data);
                }).then(() => {
                  const scriptPackages = querySettings(SettingsCategory.SCRIPTING, 'scriptPackages');
                  if (scriptPackages) {
                    return Promise.all(scriptPackages.map(pack => module.import(pack)));
                  }
                  return Promise.resolve([]);
                }).then(() => {
                  {
                    console.time('Init SubSystem');
                  }
                  director.init();
                  return builtinResMgr.loadBuiltinAssets();
                }).then(() => {
                  {
                    console.timeEnd('Init SubSystem');
                  }
                  this.emit(Game.EVENT_POST_SUBSYSTEM_INIT);
                  return this.onPostSubsystemInitDelegate.dispatch();
                }).then(() => {
                  log(`Cocos Creator v${engineVersion}`);
                  this.emit(Game.EVENT_ENGINE_INITED);
                  this._engineInited = true;
                }).then(() => {
                  this.emit(Game.EVENT_PRE_PROJECT_INIT);
                  return this.onPreProjectInitDelegate.dispatch();
                }).then(() => {
                  {
                    console.time('Init Project');
                  }
                  const jsList = querySettings(SettingsCategory.PLUGINS, 'jsList');
                  let promise = Promise.resolve();
                  if (jsList) {
                    jsList.forEach(jsListFile => {
                      promise = promise.then(() => loadJsFile(`${'plugins' }/${jsListFile}`));
                    });
                  }
                  return promise;
                }).then(() => this._loadProjectBundles()).then(() => this._loadCCEScripts()).then(() => this._setupRenderPipeline()).then(() => this._loadPreloadAssets()).then(() => {
                  builtinResMgr.compileBuiltinMaterial();
                  return SplashScreen.createInstance().init();
                }).then(() => {
                  {
                    console.timeEnd('Init Project');
                  }
                  this.emit(Game.EVENT_POST_PROJECT_INIT);
                  return this.onPostProjectInitDelegate.dispatch();
                }).then(() => {
                  this._inited = true;
                  this._safeEmit(Game.EVENT_GAME_INITED);
                });
              }
              _initXR() {
                var _querySettings;
                if (typeof globalThis.__globalXR === 'undefined') {
                  globalThis.__globalXR = {};
                }
                const globalXR = globalThis.__globalXR;
                globalXR.webxrCompatible = (_querySettings = querySettings(SettingsCategory.XR, 'webxrCompatible')) !== null && _querySettings !== undefined ? _querySettings : false;
                if (sys.isXR) {
                  var _querySettings2, _querySettings3;
                  xr.entry = xr.XrEntry.getInstance();
                  const xrMSAA = (_querySettings2 = querySettings(SettingsCategory.RENDERING, 'msaa')) !== null && _querySettings2 !== undefined ? _querySettings2 : 1;
                  const xrRenderingScale = (_querySettings3 = querySettings(SettingsCategory.RENDERING, 'renderingScale')) !== null && _querySettings3 !== undefined ? _querySettings3 : 1.0;
                  xr.entry.setMultisamplesRTT(xrMSAA);
                  xr.entry.setRenderingScale(xrRenderingScale);
                }
              }
              _compatibleWithOldParams(config) {
                const overrideSettings = config.overrideSettings = config.overrideSettings || {};
                if ('showFPS' in config) {
                  overrideSettings.profiling = overrideSettings.profiling || {};
                  overrideSettings.profiling.showFPS = config.showFPS;
                }
                if ('frameRate' in config) {
                  overrideSettings.screen = overrideSettings.screen || {};
                  overrideSettings.screen.frameRate = config.frameRate;
                }
                if ('renderMode' in config) {
                  overrideSettings.rendering = overrideSettings.rendering || {};
                  overrideSettings.rendering.renderMode = config.renderMode;
                }
                if ('renderPipeline' in config) {
                  overrideSettings.rendering = overrideSettings.rendering || {};
                  overrideSettings.rendering.renderPipeline = config.renderPipeline;
                }
                if ('assetOptions' in config) {
                  overrideSettings.assets = overrideSettings.assets || {};
                  Object.assign(overrideSettings.assets, config.assetOptions);
                }
                if ('customJointTextureLayouts' in config) {
                  overrideSettings.animation = overrideSettings.animation || {};
                  overrideSettings.animation.customJointTextureLayouts = config.customJointTextureLayouts;
                }
                if ('physics' in config) {
                  overrideSettings.physics = overrideSettings.physics || {};
                  Object.assign(overrideSettings.physics, config.physics);
                }
                if ('orientation' in config) {
                  overrideSettings.screen = overrideSettings.screen || {};
                  overrideSettings.screen.orientation = config.orientation;
                }
                if ('exactFitScreen' in config) {
                  overrideSettings.screen = overrideSettings.screen || {};
                  overrideSettings.screen.exactFitScreen = config.exactFitScreen;
                }
              }
              _loadPreloadAssets() {
                const preloadAssets = querySettings(SettingsCategory.ASSETS, 'preloadAssets');
                if (!preloadAssets) return Promise.resolve([]);
                return Promise.all(preloadAssets.map(uuid => new Promise((resolve, reject) => {
                  assetManager.loadAny(uuid, err => {
                    if (err) {
                      reject(err);
                      return;
                    }
                    resolve();
                  });
                })));
              }
              _loadCCEScripts() {
                return new Promise((resolve, reject) => {
                  {
                    resolve();
                  }
                });
              }
              _loadProjectBundles() {
                const preloadBundles = querySettings(SettingsCategory.ASSETS, 'preloadBundles');
                if (!preloadBundles) return Promise.resolve([]);
                return Promise.all(preloadBundles.map(({
                  bundle,
                  version
                }) => new Promise((resolve, reject) => {
                  const opts = {};
                  if (version) opts.version = version;
                  assetManager.loadBundle(bundle, opts, err => {
                    if (err) {
                      reject(err);
                      return;
                    }
                    resolve();
                  });
                })));
              }
              run(onStart) {
                if (onStart) {
                  this.onStart = onStart;
                }
                if (!this._inited || EDITOR_NOT_IN_PREVIEW) {
                  return;
                }
                this.resume();
              }
              _calculateDT(useFixedDeltaTime) {
                this._useFixedDeltaTime = useFixedDeltaTime;
                if (useFixedDeltaTime) {
                  this._startTime = performance.now();
                  return this.frameTime / 1000;
                }
                const now = performance.now();
                this._deltaTime = now > this._startTime ? (now - this._startTime) / 1000 : 0;
                if (this._deltaTime > Game.DEBUG_DT_THRESHOLD) {
                  this._deltaTime = this.frameTime / 1000;
                }
                this._startTime = now;
                return this._deltaTime;
              }
              _updateCallback() {
                if (!this._inited) return;
                if (SplashScreen.instance && !SplashScreen.instance.isFinished) {
                  SplashScreen.instance.update(this._calculateDT(false));
                } else if (this._shouldLoadLaunchScene) {
                  {
                    SplashScreen.releaseInstance();
                  }
                  this._shouldLoadLaunchScene = false;
                  const launchScene = querySettings(SettingsCategory.LAUNCH, 'launchScene');
                  if (launchScene) {
                    director.loadScene(launchScene, () => {
                      var _this$onStart;
                      logID(1103, launchScene);
                      this._initTime = performance.now();
                      director.startAnimation();
                      (_this$onStart = this.onStart) == null ? undefined : _this$onStart.call(this);
                    });
                  } else {
                    var _this$onStart2;
                    this._initTime = performance.now();
                    director.startAnimation();
                    (_this$onStart2 = this.onStart) == null ? undefined : _this$onStart2.call(this);
                  }
                } else {
                  director.tick(this._calculateDT(false));
                }
              }
              initPacer() {
                var _querySettings4;
                const frameRate = (_querySettings4 = querySettings(SettingsCategory.SCREEN, 'frameRate')) !== null && _querySettings4 !== undefined ? _querySettings4 : 60;
                assert(typeof frameRate === 'number');
                this._pacer = new Pacer();
                this._pacer.onTick = this._updateCallback.bind(this);
                this.frameRate = frameRate;
              }
              _initEvents() {
                systemInfo.on('show', this._onShow, this);
                systemInfo.on('hide', this._onHide, this);
                systemInfo.on('close', this._onClose, this);
              }
              _onHide() {
                this.emit(Game.EVENT_HIDE);
                this.pauseByEngine();
              }
              _onShow() {
                this.emit(Game.EVENT_SHOW);
                this.resumeByEngine();
              }
              _onClose() {
                this.emit(Game.EVENT_CLOSE);
                systemInfo.exit();
              }
              addPersistRootNode(node) {
                director.addPersistRootNode(node);
              }
              removePersistRootNode(node) {
                director.removePersistRootNode(node);
              }
              isPersistRootNode(node) {
                return director.isPersistRootNode(node);
              }
              _setupRenderPipeline() {
                const usesCustomPipeline = querySettings(SettingsCategory.RENDERING, 'customPipeline');
                return this._setRenderPipeline(!!usesCustomPipeline);
              }
              _setRenderPipeline(customPipeline) {
                if (!director.root.setRenderPipeline(customPipeline)) {
                  errorID(1222);
                  return;
                }
                this._rendererInitialized = true;
                this._safeEmit(Game.EVENT_RENDERER_INITED);
              }
              _safeEmit(event) {
                {
                  this.emit(event);
                }
              }
            } exports("G", Game);
            Game.EVENT_HIDE = 'game_on_hide';
            Game.EVENT_SHOW = 'game_on_show';
            Game.EVENT_LOW_MEMORY = 'game_on_low_memory';
            Game.EVENT_GAME_INITED = 'game_inited';
            Game.EVENT_ENGINE_INITED = 'engine_inited';
            Game.EVENT_RENDERER_INITED = 'renderer_inited';
            Game.EVENT_PRE_BASE_INIT = 'pre_base_init';
            Game.EVENT_POST_BASE_INIT = 'post_base_init';
            Game.EVENT_PRE_INFRASTRUCTURE_INIT = 'pre_infrastructure_init';
            Game.EVENT_POST_INFRASTRUCTURE_INIT = 'post_infrastructure_init';
            Game.EVENT_PRE_SUBSYSTEM_INIT = 'pre_subsystem_init';
            Game.EVENT_POST_SUBSYSTEM_INIT = 'post_subsystem_init';
            Game.EVENT_PRE_PROJECT_INIT = 'pre_project_init';
            Game.EVENT_POST_PROJECT_INIT = 'post_project_init';
            Game.EVENT_RESTART = 'game_on_restart';
            Game.EVENT_PAUSE = 'game_on_pause';
            Game.EVENT_RESUME = 'game_on_resume';
            Game.EVENT_CLOSE = 'game_on_close';
            Game.RENDER_TYPE_CANVAS = 0;
            Game.RENDER_TYPE_WEBGL = 1;
            Game.RENDER_TYPE_OPENGL = 2;
            Game.RENDER_TYPE_HEADLESS = 3;
            Game.DEBUG_DT_THRESHOLD = 1;
            cclegacy.Game = Game;
            const game = exports("g", cclegacy.game = new Game());

            markAsWarning(Director.prototype, 'director', [{
              name: 'calculateDeltaTime'
            }, {
              name: 'getDeltaTime',
              suggest: 'Use game.deltaTime instead'
            }, {
              name: 'getTotalTime',
              suggest: 'Use game.totalTime instead'
            }, {
              name: 'getCurrentTime',
              suggest: 'Use game.frameStartTime instead'
            }]);
            removeProperty(Director.prototype, 'director', [{
              name: 'setAnimationInterval',
              suggest: 'please use game.frameRate instead'
            }, {
              name: 'getAnimationInterval',
              suggest: 'please use game.frameRate instead'
            }, {
              name: 'getRunningScene',
              suggest: 'please use getScene instead'
            }, {
              name: 'setDepthTest',
              suggest: 'please use camera API instead'
            }, {
              name: 'setClearColor',
              suggest: 'please use camera API instead'
            }, {
              name: 'getWinSize',
              suggest: 'please use view.getVisibleSize instead'
            }, {
              name: 'getWinSizeInPixels'
            }, {
              name: 'purgeCachedData',
              suggest: 'please use assetManager.releaseAll instead'
            }, {
              name: 'convertToGL'
            }, {
              name: 'convertToUI'
            }]);
            replaceProperty(director, 'director', [{
              name: '_getSceneUuid',
              targetName: 'assetManager.main',
              newName: 'getSceneInfo',
              customFunction: sceneName => {
                if (assetManager.main) {
                  var _assetManager$main$ge;
                  return (_assetManager$main$ge = assetManager.main.getSceneInfo(sceneName)) == null ? undefined : _assetManager$main$ge.uuid;
                }
                return '';
              }
            }]);
            markAsWarning(game, 'game', [{
              name: 'collisionMatrix'
            }, {
              name: 'groupList'
            }]);
            replaceProperty(game, 'game', [{
              name: '_sceneInfos',
              targetName: 'assetManager.main',
              newName: 'getSceneInfo',
              customGetter: () => {
                const scenes = [];
                if (assetManager.main) {
                  assetManager.main.config.scenes.forEach(val => {
                    scenes.push(val);
                  });
                }
                return scenes;
              }
            }]);

        })
    };
}));
