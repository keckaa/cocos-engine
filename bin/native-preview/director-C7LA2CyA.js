System.register(['./global-exports-h5aS7I8G.js', './scene-asset.jsb-DPwy4RPu.js', './index-DuJlV67f.js', './prefab-CPcDRscV.js', './index.jsb-D91V585t.js', './system-info-DPlhJ1GK.js', './layers-YjzJ_euR.js', './find-DruSecV1.js', './node-event-bdeBGzxc.js', './builtin-res-mgr.jsb-DI_DxWAn.js', './asset.jsb-BaKWAoNp.js'], (function (exports) {
    'use strict';
    var cclegacy, EDITOR, NATIVE, SceneAsset, replaceProperty, removeProperty, Scheduler, System, dependUtil, ComponentScheduler, NodeActivator, Scene, input, Node, deviceManager, EventTarget, settings, Settings, Pool, warnID, macro, log, assert, fastRemoveAt, fastRemove, SettingsCategory, getError, isValid, assertID, CCObjectFlags, CCObject, error, errorID, scalableContainerManager, NodeEventType, assetManager, AssetManager, downloader, releaseManager, parseLoadResArgs, factory, resources, parser, setDefaultProgressCallback, pipeline, fetchPipeline, transform, changeExtname, BuiltinBundleName, extname, assets, Cache, Asset, getUuidFromURL, bundles, dirname, basename;
    return {
        setters: [function (module) {
            cclegacy = module.c;
            EDITOR = module.E;
            NATIVE = module.N;
        }, function (module) {
            SceneAsset = module.S;
        }, function (module) {
            replaceProperty = module.z;
            removeProperty = module.A;
            Scheduler = module.a2;
            System = module.S;
        }, function (module) {
            dependUtil = module.k;
            ComponentScheduler = module.l;
            NodeActivator = module.m;
            Scene = module.n;
            input = module.o;
            Node = module.N;
        }, function (module) {
            deviceManager = module.d;
        }, function (module) {
            EventTarget = module.H;
            settings = module.s;
            Settings = module.t;
            Pool = module.P;
            warnID = module.w;
            macro = module.y;
            log = module.l;
            assert = module.A;
            fastRemoveAt = module.O;
            fastRemove = module.x;
            SettingsCategory = module.S;
            getError = module.g;
            isValid = module.F;
            assertID = module.K;
            CCObjectFlags = module.c;
            CCObject = module.I;
            error = module.N;
            errorID = module.j;
            scalableContainerManager = module.Q;
        }, null, null, function (module) {
            NodeEventType = module.N;
        }, function (module) {
            assetManager = module.a;
            AssetManager = module.A;
            downloader = module.d;
            releaseManager = module.r;
            parseLoadResArgs = module.p;
            factory = module.f;
            resources = module.c;
            parser = module.e;
            setDefaultProgressCallback = module.s;
        }, function (module) {
            pipeline = module.p;
            fetchPipeline = module.f;
            transform = module.t;
            changeExtname = module.c;
            BuiltinBundleName = module.B;
            extname = module.e;
            assets = module.a;
            Cache = module.C;
            Asset = module.A;
            getUuidFromURL = module.g;
            bundles = module.b;
            dirname = module.d;
            basename = module.h;
        }],
        execute: (function () {

            let PipelineEventType; exports("P", PipelineEventType);
            (function (PipelineEventType) {
              PipelineEventType["RENDER_FRAME_BEGIN"] = "render-frame-begin";
              PipelineEventType["RENDER_FRAME_END"] = "render-frame-end";
              PipelineEventType["RENDER_CAMERA_BEGIN"] = "render-camera-begin";
              PipelineEventType["RENDER_CAMERA_END"] = "render-camera-end";
              PipelineEventType["ATTACHMENT_SCALE_CAHNGED"] = "attachment-scale-changed";
            })(PipelineEventType || (exports("P", PipelineEventType = {})));
            class PipelineEventProcessor extends EventTarget {
              constructor() {
                super();
                this.eventTargetOn = super.on;
                this.eventTargetOnce = super.once;
              }
              on(type, callback, target, once) {
                return this.eventTargetOn(type, callback, target, once);
              }
              once(type, callback, target) {
                return this.eventTargetOnce(type, callback, target);
              }
            }

            const Root = exports("R", jsb.Root);
            var LightType;
            (function (LightType) {
              LightType[LightType["DIRECTIONAL"] = 0] = "DIRECTIONAL";
              LightType[LightType["SPHERE"] = 1] = "SPHERE";
              LightType[LightType["SPOT"] = 2] = "SPOT";
              LightType[LightType["POINT"] = 3] = "POINT";
              LightType[LightType["RANGED_DIRECTIONAL"] = 4] = "RANGED_DIRECTIONAL";
              LightType[LightType["UNKNOWN"] = 5] = "UNKNOWN";
            })(LightType || (LightType = {}));
            const rootProto = Root.prototype;
            rootProto._createBatcher2D = function () {
              if (!this._batcher && cclegacy.internal.Batcher2D) {
                this._batcher = new cclegacy.internal.Batcher2D(this);
                if (!this._batcher.initialize()) {
                  this._batcher = null;
                  this.destroy();
                  return;
                }
                this._batcher._nativeObj = this.getBatcher2D();
              }
            };
            Object.defineProperty(rootProto, 'batcher2D', {
              configurable: true,
              enumerable: true,
              get() {
                return this._batcher;
              }
            });
            Object.defineProperty(rootProto, 'dataPoolManager', {
              configurable: true,
              enumerable: true,
              get() {
                return this._dataPoolMgr;
              }
            });
            Object.defineProperty(rootProto, 'pipelineEvent', {
              configurable: true,
              enumerable: true,
              get() {
                return this._pipelineEvent;
              }
            });
            rootProto._ctor = function (device) {
              this._device = device;
              this._dataPoolMgr = cclegacy.internal.DataPoolManager && new cclegacy.internal.DataPoolManager(device);
              this._modelPools = new Map();
              this._lightPools = new Map();
              this._batcher = null;
              this._pipelineEvent = new PipelineEventProcessor();
              this._registerListeners();
            };
            rootProto.initialize = function (info) {
              var _this$_dataPoolMgr;
              this._initialize(deviceManager.swapchain);
              const customJointTextureLayouts = settings.querySettings(Settings.Category.ANIMATION, 'customJointTextureLayouts') || [];
              (_this$_dataPoolMgr = this._dataPoolMgr) == null ? undefined : _this$_dataPoolMgr.jointTexturePool.registerCustomTextureLayouts(customJointTextureLayouts);
            };
            rootProto.createModel = function (ModelCtor) {
              let p = this._modelPools.get(ModelCtor);
              if (!p) {
                this._modelPools.set(ModelCtor, new Pool(() => new ModelCtor(), 10, obj => obj.destroy()));
                p = this._modelPools.get(ModelCtor);
              }
              const model = p.alloc();
              model.initialize();
              return model;
            };
            jsb.buildRenderPipeline = function () {
              const director = cclegacy.director;
              director.buildRenderPipeline();
            };
            rootProto.destroyModel = function (m) {
              const p = this._modelPools.get(m.constructor);
              if (p) {
                p.free(m);
                if (m.scene) {
                  m.scene.removeModel(m);
                }
              } else {
                warnID(1300, m.constructor.name);
              }
              m.destroy();
            };
            rootProto.createLight = function (LightCtor) {
              let l = this._lightPools.get(LightCtor);
              if (!l) {
                this._lightPools.set(LightCtor, new Pool(() => new LightCtor(), 4, obj => obj.destroy()));
                l = this._lightPools.get(LightCtor);
              }
              const light = l.alloc();
              light.initialize();
              return light;
            };
            rootProto.destroyLight = function (l) {
              if (l.scene) {
                switch (l.type) {
                  case LightType.DIRECTIONAL:
                    l.scene.removeDirectionalLight(l);
                    break;
                  case LightType.SPHERE:
                    l.scene.removeSphereLight(l);
                    break;
                  case LightType.SPOT:
                    l.scene.removeSpotLight(l);
                    break;
                  case LightType.POINT:
                    l.scene.removePointLight(l);
                    break;
                  case LightType.RANGED_DIRECTIONAL:
                    l.scene.removeRangedDirLight(l);
                    break;
                }
              }
              l.destroy();
            };
            rootProto.recycleLight = function (l) {
              const p = this._lightPools.get(l.constructor);
              if (p) {
                p.free(l);
                if (l.scene) {
                  switch (l.type) {
                    case LightType.DIRECTIONAL:
                      l.scene.removeDirectionalLight(l);
                      break;
                    case LightType.SPHERE:
                      l.scene.removeSphereLight(l);
                      break;
                    case LightType.SPOT:
                      l.scene.removeSpotLight(l);
                      break;
                    case LightType.POINT:
                      l.scene.removePointLight(l);
                      break;
                    case LightType.RANGED_DIRECTIONAL:
                      l.scene.removeRangedDirLight(l);
                      break;
                  }
                }
              }
            };
            rootProto._onDirectorBeforeCommit = function () {
              cclegacy.director.emit(cclegacy.Director.EVENT_BEFORE_COMMIT);
            };
            rootProto._onDirectorBeforeRender = function () {
              cclegacy.director.emit(cclegacy.Director.EVENT_BEFORE_RENDER);
            };
            rootProto._onDirectorAfterRender = function () {
              cclegacy.director.emit(cclegacy.Director.EVENT_AFTER_RENDER);
            };
            rootProto._onDirectorPipelineChanged = function () {
              const scene = cclegacy.director.getScene();
              if (scene) {
                scene._activate();
              }
            };
            const oldOnGlobalPipelineStateChanged = rootProto.onGlobalPipelineStateChanged;
            rootProto.onGlobalPipelineStateChanged = function () {
              oldOnGlobalPipelineStateChanged.call(this);
              const builder = cclegacy.rendering.getCustomPipeline(macro.CUSTOM_PIPELINE_NAME);
              if (builder) {
                if (typeof builder.onGlobalPipelineStateChanged === 'function') {
                  builder.onGlobalPipelineStateChanged();
                }
                cclegacy.rendering.forceResizeAllWindows();
              }
            };
            const oldFrameMove = rootProto.frameMove;
            rootProto.frameMove = function (deltaTime) {
              oldFrameMove.call(this, deltaTime, cclegacy.director.getTotalFrames());
            };
            const oldSetPipeline = rootProto.setRenderPipeline;
            rootProto.setRenderPipeline = function (customPipeline) {
              let ppl;
              if (customPipeline) {
                cclegacy.rendering.createCustomPipeline();
                ppl = oldSetPipeline.call(this, null);
                log(`Using custom pipeline: ${macro.CUSTOM_PIPELINE_NAME}`);
              } else {
                if (cclegacy.legacy_rendering) {
                  const pipeline = cclegacy.legacy_rendering.createDefaultPipeline();
                  pipeline.init();
                  ppl = oldSetPipeline.call(this, pipeline);
                } else {
                  log(`No render pipeline: legacy-pipeline is not available`);
                }
              }
              this._createBatcher2D();
              return ppl;
            };
            rootProto.addBatch = function (batch) {
              console.error('The Draw Batch class is implemented differently in the native platform and does not support this interface.');
            };
            rootProto.removeBatch = function (batch) {
              console.error('The Draw Batch class is implemented differently in the native platform and does not support this interface.');
            };
            rootProto.removeBatches = function () {
              console.error('The Draw Batch class is implemented differently in the native platform and does not support this interface.');
            };

            class UIRendererManager {
              constructor() {
                this._allRenderers = [];
                this._dirtyRenderers = [];
                this._dirtyVersion = 0;
              }
              addRenderer(uiRenderer) {
                if (uiRenderer._internalId === -1) {
                  uiRenderer._internalId = this._allRenderers.length;
                  this._allRenderers.push(uiRenderer);
                }
              }
              removeRenderer(uiRenderer) {
                if (uiRenderer._internalId !== -1) {
                  {
                    assert(this._allRenderers[uiRenderer._internalId] === uiRenderer);
                  }
                  const id = uiRenderer._internalId;
                  this._allRenderers[this._allRenderers.length - 1]._internalId = id;
                  fastRemoveAt(this._allRenderers, id);
                  uiRenderer._internalId = -1;
                  if (uiRenderer._dirtyVersion === this._dirtyVersion) {
                    fastRemove(this._dirtyRenderers, uiRenderer);
                    uiRenderer._dirtyVersion = -1;
                  }
                }
              }
              markDirtyRenderer(uiRenderer) {
                if (uiRenderer._dirtyVersion !== this._dirtyVersion && uiRenderer._internalId !== -1) {
                  this._dirtyRenderers.push(uiRenderer);
                  uiRenderer._dirtyVersion = this._dirtyVersion;
                }
              }
              updateAllDirtyRenderers() {
                const dirtyRenderers = this._dirtyRenderers;
                for (let i = 0; i < this._dirtyRenderers.length; i++) {
                  {
                    assert(dirtyRenderers[i]._internalId !== -1);
                  }
                  dirtyRenderers[i].updateRenderer();
                }
                this._dirtyRenderers.length = 0;
                this._dirtyVersion++;
              }
            }
            const uiRendererManager = exports("b", new UIRendererManager());

            {
              const cache = {};
              const resolveMap = {};
              const replaceExtension = (task, done) => {
                task.output = task.input;
                (async () => {
                  for (let i = 0; i < task.input.length; i++) {
                    const item = task.input[i];
                    if (!item.uuid || item.isNative) {
                      continue;
                    }
                    try {
                      const extension = await queryExtension(item.overrideUuid || item.uuid);
                      if (extension) {
                        item.ext = extension;
                        item.url = item.url.replace('.json', extension);
                      }
                    } catch (err) {
                      continue;
                    }
                  }
                })().then(() => {
                  done(null, null);
                }).catch(reason => {
                  done(reason, null);
                });
              };
              const fetchText = url => new Promise((resolve, reject) => {
                const xhr = new XMLHttpRequest();
                xhr.open('GET', url, true);
                xhr.onload = () => {
                  if (xhr.status !== 200) {
                    reject();
                    return;
                  }
                  resolve(xhr.response);
                };
                xhr.send(null);
              });
              const queryExtension = async uuid => {
                if (uuid in cache) {
                  if (cache[uuid] !== null) {
                    return cache[uuid];
                  }
                  return new Promise(resolve => {
                    resolveMap[uuid] = resolveMap[uuid] || [];
                    resolveMap[uuid].push(resolve);
                  });
                }
                cache[uuid] = null;
                try {
                  let text = '';
                  if (EDITOR) ; else {
                    let previewServer = '';
                    if (NATIVE) {
                      previewServer = settings.querySettings(SettingsCategory.PATH, 'previewServer') || '';
                      assert(Boolean(previewServer));
                    }
                    text = await fetchText(`${previewServer}/query-extname/${uuid}`);
                  }
                  cache[uuid] = text;
                  if (resolveMap[uuid]) {
                    resolveMap[uuid].forEach(func => func(text));
                    resolveMap[uuid] = [];
                  }
                  return text;
                } catch (error) {
                  console.error(error);
                  cache[uuid] = '';
                  return '';
                }
              };
              pipeline.insert(replaceExtension, 1);
              fetchPipeline.insert(replaceExtension, 1);
            }

            const ImageFmts = ['.png', '.jpg', '.bmp', '.jpeg', '.gif', '.ico', '.tiff', '.webp', '.image', '.pvr', '.pkm', '.astc'];
            const AudioFmts = ['.mp3', '.ogg', '.wav', '.m4a'];
            function GetTrue() {
              return true;
            }
            const md5Pipe = {
              transformURL(url) {
                const uuid = getUuidFromURL(url);
                if (!uuid) {
                  return url;
                }
                const bundle = bundles.find(b => !!b.getAssetInfo(uuid));
                if (!bundle) {
                  return url;
                }
                let hashValue = '';
                const info = bundle.getAssetInfo(uuid);
                if (url.startsWith(bundle.base + bundle.config.nativeBase)) {
                  hashValue = info.nativeVer || '';
                } else {
                  hashValue = info.ver || '';
                }
                if (!hashValue || url.indexOf(hashValue) !== -1) {
                  return url;
                }
                let hashPatchInFolder = false;
                if (extname(url) === '.ttf') {
                  hashPatchInFolder = true;
                }
                if (hashPatchInFolder) {
                  const dirname$1 = dirname(url);
                  const basename$1 = basename(url);
                  url = `${dirname$1}.${hashValue}/${basename$1}`;
                } else {
                  url = url.replace(/.*[/\\][0-9a-fA-F]{2}[/\\]([0-9a-fA-F-@]{8,})/, (match, uuid) => `${match}.${hashValue}`);
                }
                return url;
              }
            };
            class CCLoader {
              constructor() {
                this._autoReleaseSetting = Object.create(null);
                this._parseLoadResArgs = parseLoadResArgs;
              }
              set onProgress(val) {
                setDefaultProgressCallback(val);
              }
              get _cache() {
                if (assets instanceof Cache) {
                  return assets.map;
                } else {
                  const map = {};
                  assets.forEach((val, key) => {
                    map[key] = val;
                  });
                  return map;
                }
              }
              load(res, progressCallback, completeCallback) {
                if (completeCallback === undefined) {
                  if (progressCallback !== undefined) {
                    completeCallback = progressCallback;
                    progressCallback = null;
                  }
                }
                const requests = Array.isArray(res) ? res : [res];
                for (let i = 0; i < requests.length; i++) {
                  const item = requests[i];
                  if (typeof item === 'string') {
                    requests[i] = {
                      url: item,
                      __isNative__: true
                    };
                  } else {
                    if (item.type) {
                      item.ext = `.${item.type}`;
                      item.type = undefined;
                    }
                    if (item.url) {
                      item.__isNative__ = true;
                    }
                  }
                }
                const images = [];
                const audios = [];
                assetManager.loadAny(requests, null, (finish, total, item) => {
                  if (item.content) {
                    if (ImageFmts.includes(item.ext)) {
                      images.push(item.content);
                    } else if (AudioFmts.includes(item.ext)) {
                      audios.push(item.content);
                    }
                  }
                  if (progressCallback) {
                    progressCallback(finish, total, item);
                  }
                }, (err, native) => {
                  let out = null;
                  if (!err) {
                    native = Array.isArray(native) ? native : [native];
                    for (let i = 0; i < native.length; i++) {
                      const item = native[i];
                      if (!(item instanceof Asset)) {
                        let asset = item;
                        const url = requests[i].url;
                        if (images.includes(asset)) {
                          factory.create(url, item, '.png', {}, (err, image) => {
                            asset = native[i] = image;
                          });
                        } else if (audios.includes(asset)) {
                          factory.create(url, item, '.mp3', {}, (err, audio) => {
                            asset = native[i] = audio;
                          });
                        }
                        assets.add(url, asset);
                      }
                    }
                    if (native.length > 1) {
                      const map = Object.create(null);
                      native.forEach(asset => {
                        map[asset._uuid] = asset;
                      });
                      out = {
                        isCompleted: GetTrue,
                        _map: map
                      };
                    } else {
                      out = native[0];
                    }
                  }
                  if (completeCallback) {
                    completeCallback(err, out);
                  }
                });
              }
              getXMLHttpRequest() {
                return new XMLHttpRequest();
              }
              getItem(id) {
                return assetManager.assets.has(id) ? {
                  content: assetManager.assets.get(id)
                } : null;
              }
              loadRes(url, type, progressCallback, completeCallback) {
                const {
                  type: _type,
                  onProgress,
                  onComplete
                } = this._parseLoadResArgs(type, progressCallback, completeCallback);
                const extname$1 = extname(url);
                if (extname$1 && !resources.getInfoWithPath(url, _type)) {
                  url = url.slice(0, -extname$1.length);
                }
                resources.load(url, _type, onProgress, onComplete);
              }
              loadResArray(urls, type, progressCallback, completeCallback) {
                const {
                  type: _type,
                  onProgress,
                  onComplete
                } = this._parseLoadResArgs(type, progressCallback, completeCallback);
                urls.forEach((url, i) => {
                  const extname$1 = extname(url);
                  if (extname$1 && !resources.getInfoWithPath(url, _type)) {
                    urls[i] = url.slice(0, -extname$1.length);
                  }
                });
                resources.load(urls, _type, onProgress, onComplete);
              }
              loadResDir(url, type, progressCallback, completeCallback) {
                const {
                  type: _type,
                  onProgress,
                  onComplete
                } = this._parseLoadResArgs(type, progressCallback, completeCallback);
                resources.loadDir(url, _type, onProgress, (err, out) => {
                  let urls = [];
                  if (!err) {
                    const infos = resources.getDirWithPath(url, _type);
                    urls = infos.map(info => info.path);
                  }
                  if (onComplete) {
                    onComplete(err, out, urls);
                  }
                });
              }
              getRes(url, type) {
                return assets.has(url) ? assets.get(url) : resources.get(url, type);
              }
              getResCount() {
                return assets.count;
              }
              getDependsRecursively(owner) {
                if (!owner) {
                  return [];
                }
                const uuid = typeof owner === 'string' ? owner : owner._uuid;
                return dependUtil.getDepsRecursively(uuid).concat([uuid]);
              }
              get md5Pipe() {
                return md5Pipe;
              }
              get downloader() {
                return downloader;
              }
              get loader() {
                return assetManager.parser;
              }
              addDownloadHandlers(extMap) {
                const handler = Object.create(null);
                for (const type in extMap) {
                  const func = extMap[type];
                  handler[`.${type}`] = (url, options, onComplete) => {
                    func({
                      url
                    }, onComplete);
                  };
                }
                downloader.register(handler);
              }
              addLoadHandlers(extMap) {
                const handler = Object.create(null);
                for (const type in extMap) {
                  const func = extMap[type];
                  handler[`.${type}`] = (file, options, onComplete) => {
                    func({
                      content: file
                    }, onComplete);
                  };
                }
                parser.register(handler);
              }
              release(asset) {
                if (Array.isArray(asset)) {
                  for (let i = 0; i < asset.length; i++) {
                    let key = asset[i];
                    if (typeof key === 'string') {
                      key = assets.get(key);
                    }
                    assetManager.releaseAsset(key);
                  }
                } else if (asset) {
                  if (typeof asset === 'string') {
                    asset = assets.get(asset);
                  }
                  assetManager.releaseAsset(asset);
                }
              }
              releaseAsset(asset) {
                assetManager.releaseAsset(asset);
              }
              releaseRes(res, type) {
                resources.release(res, type);
              }
              releaseAll() {
                assetManager.releaseAll();
                assets.clear();
              }
              removeItem(id) {
                return !!assets.remove(id);
              }
              setAutoRelease(asset, autoRelease) {
                if (typeof asset === 'object') {
                  asset = asset._uuid;
                }
                this._autoReleaseSetting[asset] = !!autoRelease;
              }
              setAutoReleaseRecursively(asset, autoRelease) {
                if (typeof asset === 'object') {
                  asset = asset._uuid;
                }
                autoRelease = !!autoRelease;
                this._autoReleaseSetting[asset] = autoRelease;
                const depends = dependUtil.getDepsRecursively(asset);
                for (let i = 0; i < depends.length; i++) {
                  this._autoReleaseSetting[depends[i]] = autoRelease;
                }
              }
              isAutoRelease(asset) {
                if (typeof asset === 'object') {
                  asset = asset._uuid;
                }
                return !!this._autoReleaseSetting[asset];
              }
            } exports("C", CCLoader);
            const loader = exports("l", new CCLoader());
            const AssetLibrary = exports("A", {
              init(options) {
                options.importBase = options.libraryPath;
                options.nativeBase = options.libraryPath;
                assetManager.init(options);
                if (options.rawAssets) {
                  resources.init({
                    base: '',
                    deps: [],
                    scenes: {},
                    redirect: [],
                    debug: true,
                    packs: {},
                    types: [],
                    versions: {
                      import: [],
                      native: []
                    },
                    name: BuiltinBundleName.RESOURCES,
                    importBase: options.importBase,
                    nativeBase: options.nativeBase,
                    paths: options.rawAssets.assets,
                    uuids: Object.keys(options.rawAssets.assets),
                    extensionMap: {}
                  });
                }
              },
              loadAsset(uuid, callback, options) {
                assetManager.loadAny(uuid, callback);
              }
            });
            const url = exports("u", {});
            replaceProperty(url, 'url', [{
              name: 'normalize',
              target: assetManager.utils,
              targetName: 'assetManager.utils',
              newName: 'normalize'
            }, {
              name: 'raw',
              targetName: 'Asset.prototype',
              newName: 'nativeUrl',
              customFunction: url => {
                if (url.startsWith('resources/')) {
                  return transform({
                    path: changeExtname(url.substring(10)),
                    bundle: BuiltinBundleName.RESOURCES,
                    __isNative__: true,
                    ext: extname(url)
                  });
                }
                return '';
              }
            }]);
            removeProperty(AssetLibrary, 'AssetLibrary', [{
              name: 'getLibUrlNoExt',
              suggest: 'AssetLibrary.getLibUrlNoExt was removed, if you want to transform url, please use assetManager.utils.getUrlWithUuid instead'
            }, {
              name: 'queryAssetInfo',
              suggest: 'AssetLibrary.queryAssetInfo was removed'
            }]);
            removeProperty(loader, 'loader', [{
              name: 'releaseResDir',
              suggest: 'loader.releaseResDir was removed, please use assetManager.releaseAsset instead'
            }, {
              name: 'flowInDeps',
              suggest: 'loader.flowInDeps was removed'
            }, {
              name: 'assetLoader',
              suggest: 'loader.assetLoader was removed, assetLoader and md5Pipe were merged into assetManager.transformPipeline'
            }]);
            replaceProperty(cclegacy, 'cc', [{
              name: 'loader',
              newName: 'assetManager',
              logTimes: 1,
              customGetter: () => loader
            }, {
              name: 'AssetLibrary',
              newName: 'assetManager',
              logTimes: 1,
              customGetter: () => AssetLibrary
            }, {
              name: 'Pipeline',
              target: AssetManager,
              targetName: 'AssetManager',
              newName: 'Pipeline',
              logTimes: 1
            }, {
              name: 'url',
              targetName: 'assetManager',
              newName: 'utils',
              logTimes: 1,
              customGetter: () => url
            }]);
            removeProperty(cclegacy, 'cc', [{
              name: 'LoadingItems',
              suggest: getError(1400, 'LoadingItems', 'AssetManager.Task')
            }]);
            replaceProperty(macro, 'macro', [{
              name: 'DOWNLOAD_MAX_CONCURRENT',
              target: downloader,
              targetName: 'assetManager.downloader',
              newName: 'maxConcurrency'
            }]);
            const _autoRelease = releaseManager._autoRelease;
            releaseManager._autoRelease = function (oldScene, newScene, persistNodes) {
              _autoRelease.call(releaseManager, oldScene, newScene, persistNodes);
              const releaseSettings = loader._autoReleaseSetting;
              const keys = Object.keys(releaseSettings);
              for (let i = 0; i < keys.length; i++) {
                const key = keys[i];
                if (releaseSettings[key] === true) {
                  const asset = assets.get(key);
                  if (asset) {
                    releaseManager.tryRelease(asset);
                  }
                }
              }
            };

            let DirectorEvent; exports("D", DirectorEvent);
            (function (DirectorEvent) {
              DirectorEvent["INIT"] = "director_init";
              DirectorEvent["RESET"] = "director_reset";
              DirectorEvent["BEFORE_SCENE_LOADING"] = "director_before_scene_loading";
              DirectorEvent["BEFORE_SCENE_LAUNCH"] = "director_before_scene_launch";
              DirectorEvent["AFTER_SCENE_LAUNCH"] = "director_after_scene_launch";
              DirectorEvent["BEFORE_UPDATE"] = "director_before_update";
              DirectorEvent["AFTER_UPDATE"] = "director_after_update";
              DirectorEvent["BEFORE_DRAW"] = "director_before_draw";
              DirectorEvent["AFTER_DRAW"] = "director_after_draw";
              DirectorEvent["BEFORE_COMMIT"] = "director_before_commit";
              DirectorEvent["BEFORE_RENDER"] = "director_before_render";
              DirectorEvent["AFTER_RENDER"] = "director_after_render";
              DirectorEvent["BEFORE_PHYSICS"] = "director_before_physics";
              DirectorEvent["AFTER_PHYSICS"] = "director_after_physics";
              DirectorEvent["BEGIN_FRAME"] = "director_begin_frame";
              DirectorEvent["END_FRAME"] = "director_end_frame";
            })(DirectorEvent || (exports("D", DirectorEvent = {})));
            class Director extends EventTarget {
              constructor() {
                super();
                this._compScheduler = new ComponentScheduler();
                this._nodeActivator = new NodeActivator();
                this._invalid = false;
                this._paused = false;
                this._root = null;
                this._loadingScene = '';
                this._scene = null;
                this._totalFrames = 0;
                this._scheduler = new Scheduler();
                this._systems = [];
                this._persistRootNodes = {};
              }
              end() {
                this.once(DirectorEvent.END_FRAME, () => {
                  this.purgeDirector();
                });
              }
              pause() {
                this._paused = true;
              }
              purgeDirector() {
                this._scheduler.unscheduleAll();
                this._compScheduler.unscheduleAll();
                this._nodeActivator.reset();
                {
                  if (isValid(this._scene)) {
                    this._scene.destroy();
                  }
                  this._scene = null;
                }
                this.stopAnimation();
                assetManager.releaseAll();
              }
              reset() {
                this.purgeDirector();
                for (const id in this._persistRootNodes) {
                  this.removePersistRootNode(this._persistRootNodes[id]);
                }
                const scene = this.getScene();
                if (scene) {
                  scene.destroy();
                }
                this.emit(DirectorEvent.RESET);
                this.startAnimation();
              }
              runSceneImmediate(scene, onBeforeLoadScene, onLaunched) {
                if (scene instanceof SceneAsset) scene = scene.scene;
                assertID(scene instanceof Scene, 1216);
                scene._load();
                const persistNodeList = Object.keys(this._persistRootNodes).map(x => this._persistRootNodes[x]);
                for (let i = 0; i < persistNodeList.length; i++) {
                  const node = persistNodeList[i];
                  node.emit(NodeEventType.SCENE_CHANGED_FOR_PERSISTS, scene.renderScene);
                  const existNode = scene.uuid === node._originalSceneId && scene.getChildByUuid(node.uuid);
                  if (existNode) {
                    const index = existNode.siblingIndex;
                    node.hideFlags &= ~CCObjectFlags.DontSave;
                    node.hideFlags |= CCObjectFlags.DontSave & existNode.hideFlags;
                    existNode._destroyImmediate();
                    scene.insertChild(node, index);
                  } else {
                    node.hideFlags |= CCObjectFlags.DontSave;
                    node.parent = scene;
                  }
                }
                const oldScene = this._scene;
                if (isValid(oldScene)) {
                  oldScene.destroy();
                }
                {
                  releaseManager._autoRelease(oldScene, scene, this._persistRootNodes);
                }
                this._scene = null;
                CCObject._deferredDestroy();
                if (onBeforeLoadScene) {
                  onBeforeLoadScene();
                }
                this.emit(DirectorEvent.BEFORE_SCENE_LAUNCH, scene);
                this._scene = scene;
                scene._activate();
                if (this._root) {
                  this._root.resetCumulativeTime();
                }
                this.startAnimation();
                if (onLaunched) {
                  onLaunched(null, scene);
                }
                this.emit(DirectorEvent.AFTER_SCENE_LAUNCH, scene);
              }
              runScene(scene, onBeforeLoadScene, onLaunched) {
                if (scene instanceof SceneAsset) scene = scene.scene;
                assertID(Boolean(scene), 1205);
                assertID(scene instanceof Scene, 1216);
                this.once(DirectorEvent.END_FRAME, () => {
                  this.runSceneImmediate(scene, onBeforeLoadScene, onLaunched);
                });
              }
              loadScene(sceneName, onLaunched, onUnloaded) {
                if (this._loadingScene) {
                  warnID(1208, sceneName, this._loadingScene);
                  return false;
                }
                const bundle = assetManager.bundles.find(bundle => !!bundle.getSceneInfo(sceneName));
                if (bundle) {
                  this.emit(DirectorEvent.BEFORE_SCENE_LOADING, sceneName);
                  this._loadingScene = sceneName;
                  console.time(`LoadScene ${sceneName}`);
                  bundle.loadScene(sceneName, (err, scene) => {
                    console.timeEnd(`LoadScene ${sceneName}`);
                    this._loadingScene = '';
                    if (err) {
                      error(err);
                      if (onLaunched) {
                        onLaunched(err);
                      }
                    } else {
                      this.runSceneImmediate(scene, onUnloaded, onLaunched);
                    }
                  });
                  return true;
                } else {
                  errorID(1209, sceneName);
                  return false;
                }
              }
              preloadScene(sceneName, onProgress, onLoaded) {
                const bundle = assetManager.bundles.find(bundle => !!bundle.getSceneInfo(sceneName));
                if (bundle) {
                  bundle.preloadScene(sceneName, null, onProgress, onLoaded);
                } else {
                  const err = `Can not preload the scene "${sceneName}" because it is not in the build settings.`;
                  if (onLoaded) {
                    onLoaded(new Error(err));
                  }
                  error(`preloadScene: ${err}`);
                }
              }
              resume() {
                this._paused = false;
              }
              get root() {
                return this._root;
              }
              getScene() {
                return this._scene;
              }
              getDeltaTime() {
                return cclegacy.game.deltaTime;
              }
              getTotalTime() {
                return cclegacy.game.totalTime;
              }
              getCurrentTime() {
                return cclegacy.game.frameStartTime;
              }
              getTotalFrames() {
                return this._totalFrames;
              }
              isPaused() {
                return this._paused;
              }
              getScheduler() {
                return this._scheduler;
              }
              setScheduler(scheduler) {
                if (this._scheduler !== scheduler) {
                  this.unregisterSystem(this._scheduler);
                  this._scheduler = scheduler;
                  this.registerSystem(Scheduler.ID, scheduler, 200);
                }
              }
              registerSystem(name, sys, priority) {
                sys.id = name;
                sys.priority = priority;
                this._systems.push(sys);
                this._systems.sort(System.sortByPriority);
              }
              unregisterSystem(sys) {
                fastRemove(this._systems, sys);
                this._systems.sort(System.sortByPriority);
              }
              getSystem(name) {
                return this._systems.find(sys => sys.id === name);
              }
              getAnimationManager() {
                return this.getSystem(cclegacy.AnimationManager.ID);
              }
              startAnimation() {
                this._invalid = false;
              }
              stopAnimation() {
                this._invalid = true;
              }
              mainLoop(now) {
                let dt;
                {
                  dt = cclegacy.game._calculateDT(false);
                }
                this.tick(dt);
              }
              tick(dt) {
                if (!this._invalid) {
                  this.emit(DirectorEvent.BEGIN_FRAME);
                  {
                    input._frameDispatchEvents();
                  }
                  if (!this._paused) {
                    this.emit(DirectorEvent.BEFORE_UPDATE);
                    this._compScheduler.startPhase();
                    this._compScheduler.updatePhase(dt);
                    for (let i = 0; i < this._systems.length; ++i) {
                      this._systems[i].update(dt);
                    }
                    this._compScheduler.lateUpdatePhase(dt);
                    this.emit(DirectorEvent.AFTER_UPDATE);
                    CCObject._deferredDestroy();
                    for (let i = 0; i < this._systems.length; ++i) {
                      this._systems[i].postUpdate(dt);
                    }
                  }
                  this.emit(DirectorEvent.BEFORE_DRAW);
                  uiRendererManager.updateAllDirtyRenderers();
                  this._root.frameMove(dt);
                  this.emit(DirectorEvent.AFTER_DRAW);
                  Node.resetHasChangedFlags();
                  Node.clearNodeArray();
                  scalableContainerManager.update(dt);
                  this.emit(DirectorEvent.END_FRAME);
                  this._totalFrames++;
                }
              }
              buildRenderPipeline() {
                if (!this._root) {
                  return;
                }
                const ppl = this._root.customPipeline;
                const cameras = this._root.cameraList;
                ppl.beginSetup();
                const builder = cclegacy.rendering.getCustomPipeline(macro.CUSTOM_PIPELINE_NAME);
                cclegacy.rendering.dispatchResizeEvents(cameras, builder, ppl);
                builder.setup(cameras, ppl);
                ppl.endSetup();
              }
              setupRenderPipelineBuilder() {
                if (macro.CUSTOM_PIPELINE_NAME !== '' && cclegacy.rendering && this._root && this._root.usesCustomPipeline) {
                  this.on(DirectorEvent.BEFORE_SCENE_LAUNCH, cclegacy.rendering.forceResizeAllWindows, cclegacy.rendering);
                }
              }
              init() {
                this._totalFrames = 0;
                this._paused = false;
                this.registerSystem(Scheduler.ID, this._scheduler, 200);
                this._root = new Root(deviceManager.gfxDevice);
                const rootInfo = {};
                this._root.initialize(rootInfo);
                this.setupRenderPipelineBuilder();
                for (let i = 0; i < this._systems.length; i++) {
                  this._systems[i].init();
                }
                this.emit(DirectorEvent.INIT);
              }
              addPersistRootNode(node) {
                if (!Node.isNode(node) || !node.uuid) {
                  warnID(3800);
                  return;
                }
                const id = node.uuid;
                if (!this._persistRootNodes[id]) {
                  const scene = this._scene;
                  if (isValid(scene)) {
                    if (!node.parent) {
                      node.parent = scene;
                      node._originalSceneId = scene.uuid;
                    } else if (!(node.parent instanceof Scene)) {
                      warnID(3801);
                      return;
                    } else if (node.parent !== scene) {
                      warnID(3802);
                      return;
                    } else {
                      node._originalSceneId = scene.uuid;
                    }
                  }
                  this._persistRootNodes[id] = node;
                  node._persistNode = true;
                  releaseManager._addPersistNodeRef(node);
                }
              }
              removePersistRootNode(node) {
                const id = node.uuid || '';
                if (node === this._persistRootNodes[id]) {
                  delete this._persistRootNodes[id];
                  node._persistNode = false;
                  node._originalSceneId = '';
                  releaseManager._removePersistNodeRef(node);
                }
              }
              isPersistRootNode(node) {
                return !!node._persistNode;
              }
            } exports("a", Director);
            Director.EVENT_INIT = DirectorEvent.INIT;
            Director.EVENT_RESET = DirectorEvent.RESET;
            Director.EVENT_BEFORE_SCENE_LOADING = DirectorEvent.BEFORE_SCENE_LOADING;
            Director.EVENT_BEFORE_SCENE_LAUNCH = DirectorEvent.BEFORE_SCENE_LAUNCH;
            Director.EVENT_AFTER_SCENE_LAUNCH = DirectorEvent.AFTER_SCENE_LAUNCH;
            Director.EVENT_BEFORE_UPDATE = DirectorEvent.BEFORE_UPDATE;
            Director.EVENT_AFTER_UPDATE = DirectorEvent.AFTER_UPDATE;
            Director.EVENT_BEFORE_DRAW = DirectorEvent.BEFORE_DRAW;
            Director.EVENT_AFTER_DRAW = DirectorEvent.AFTER_DRAW;
            Director.EVENT_BEFORE_COMMIT = DirectorEvent.BEFORE_COMMIT;
            Director.EVENT_BEFORE_RENDER = DirectorEvent.BEFORE_RENDER;
            Director.EVENT_AFTER_RENDER = DirectorEvent.AFTER_RENDER;
            Director.EVENT_BEFORE_PHYSICS = DirectorEvent.BEFORE_PHYSICS;
            Director.EVENT_AFTER_PHYSICS = DirectorEvent.AFTER_PHYSICS;
            Director.EVENT_BEGIN_FRAME = DirectorEvent.BEGIN_FRAME;
            Director.EVENT_END_FRAME = DirectorEvent.END_FRAME;
            Director.instance = undefined;
            cclegacy.Director = Director;
            cclegacy.DirectorEvent = DirectorEvent;
            const director = exports("d", Director.instance = cclegacy.director = new Director());

        })
    };
}));
