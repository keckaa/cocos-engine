System.register(['./global-exports-h5aS7I8G.js', './index-DuJlV67f.js', './asset.jsb-BaKWAoNp.js', './system-info-DPlhJ1GK.js', './prefab-CPcDRscV.js', './index.jsb-D91V585t.js', './asset-enum-TZuqglRl.js', './decorators-slbsje9p.js', './device-DYzS-TSw.js'], (function (exports, module) {
    'use strict';
    var cclegacy, ccwindow, XIAOMI, PREVIEW, sys, ccclass, applyDecoratedInitializer, serializable, Cache, normalize, decodeUuid, assets, Asset, isScene, bundles, RequestType, files, basename, BuiltinBundleName, transform, Task, fetchPipeline, parsed, Pipeline, pipeline, transformPipeline, presets, extname, assetsOverrideMap, helper, references, isChildClassOf, getClassById, callInNextTick, isValid, error, errorID, getError, mixin, macro, warnID, getClassId, createMap, assertIsTrue, warn, addon, settings, SettingsCategory, EventTarget, Settings, dependUtil, dependMap, nativeDependMap, decodeCCONBinary, SimpleTexture, TextureBase, unpackJSONs, packCustomObjData, deserializeAsset, onLoadedInvokedMap, DependUtil, deviceManager, PixelFormat, TextureFilter, WrapMode, patch_cc_ImageAsset, patch_cc_BufferAsset, patch_cc_Texture2D, Format, FormatFeatureBit;
    return {
        setters: [function (module) {
            cclegacy = module.c;
            ccwindow = module.a;
            XIAOMI = module.X;
            PREVIEW = module.P;
        }, function (module) {
            sys = module.f;
            ccclass = module.c;
            applyDecoratedInitializer = module.a;
            serializable = module.s;
        }, function (module) {
            Cache = module.C;
            normalize = module.o;
            decodeUuid = module.q;
            assets = module.a;
            Asset = module.A;
            isScene = module.r;
            bundles = module.b;
            RequestType = module.R;
            files = module.v;
            basename = module.h;
            BuiltinBundleName = module.B;
            transform = module.t;
            Task = module.T;
            fetchPipeline = module.f;
            parsed = module.w;
            Pipeline = module.P;
            pipeline = module.p;
            transformPipeline = module.x;
            presets = module.y;
            extname = module.e;
            assetsOverrideMap = module.z;
            helper = module.D;
            references = module.E;
        }, function (module) {
            isChildClassOf = module.ak;
            getClassById = module.al;
            callInNextTick = module.am;
            isValid = module.F;
            error = module.N;
            errorID = module.j;
            getError = module.g;
            mixin = module.ag;
            macro = module.y;
            warnID = module.w;
            getClassId = module.p;
            createMap = module.o;
            assertIsTrue = module.k;
            warn = module.e;
            addon = module.an;
            settings = module.s;
            SettingsCategory = module.S;
            EventTarget = module.H;
            Settings = module.t;
        }, function (module) {
            dependUtil = module.k;
            dependMap = module.ax;
            nativeDependMap = module.ay;
            decodeCCONBinary = module.az;
            SimpleTexture = module.aA;
            TextureBase = module.h;
            unpackJSONs = module.aB;
            packCustomObjData = module.aC;
            deserializeAsset = module.aD;
            onLoadedInvokedMap = module.aE;
            DependUtil = module.aF;
        }, function (module) {
            deviceManager = module.d;
        }, function (module) {
            PixelFormat = module.P;
            TextureFilter = module.T;
            WrapMode = module.W;
        }, function (module) {
            patch_cc_ImageAsset = module.A;
            patch_cc_BufferAsset = module.B;
            patch_cc_Texture2D = module.C;
        }, function (module) {
            Format = module.F;
            FormatFeatureBit = module.t;
        }],
        execute: (function () {

            exports({
                p: parseLoadResArgs,
                s: setDefaultProgressCallback
            });

            const isMatchByWord = (path, test) => {
              if (path.length > test.length) {
                const nextAscii = path.charCodeAt(test.length);
                return nextAscii === 47;
              }
              return true;
            };
            const processOptions = options => {
              let uuids = options.uuids;
              const paths = options.paths;
              const types = options.types;
              const bundles = options.deps;
              const realEntries = options.paths = Object.create(null);
              if (options.debug === false) {
                for (let i = 0, l = uuids.length; i < l; i++) {
                  uuids[i] = decodeUuid(uuids[i]);
                }
                for (const id in paths) {
                  const entry = paths[id];
                  const type = entry[1];
                  entry[1] = types[type];
                }
              } else {
                const out = Object.create(null);
                for (let i = 0, l = uuids.length; i < l; i++) {
                  const uuid = uuids[i];
                  uuids[i] = out[uuid] = decodeUuid(uuid);
                }
                uuids = out;
              }
              for (const id in paths) {
                const entry = paths[id];
                realEntries[uuids[id]] = entry;
              }
              const scenes = options.scenes;
              for (const name in scenes) {
                const uuid = scenes[name];
                scenes[name] = uuids[uuid];
              }
              const packs = options.packs;
              for (const packId in packs) {
                const packedIds = packs[packId];
                for (let j = 0; j < packedIds.length; ++j) {
                  packedIds[j] = uuids[packedIds[j]];
                }
              }
              const versions = options.versions;
              if (versions) {
                for (const folder in versions) {
                  const entries = versions[folder];
                  for (let i = 0; i < entries.length; i += 2) {
                    const uuid = entries[i];
                    entries[i] = uuids[uuid] || uuid;
                  }
                }
              }
              const redirect = options.redirect;
              if (redirect) {
                for (let i = 0; i < redirect.length; i += 2) {
                  redirect[i] = uuids[redirect[i]];
                  redirect[i + 1] = bundles[redirect[i + 1]];
                }
              }
              const extensionMap = options.extensionMap;
              if (extensionMap) {
                for (const ext in options.extensionMap) {
                  if (!Object.prototype.hasOwnProperty.call(options.extensionMap, ext)) {
                    continue;
                  }
                  options.extensionMap[ext].forEach((uuid, index) => {
                    options.extensionMap[ext][index] = uuids[uuid] || uuid;
                  });
                }
              }
            };
            class Config {
              constructor() {
                this.name = '';
                this.base = '';
                this.importBase = '';
                this.nativeBase = '';
                this.deps = null;
                this.assetInfos = new Cache();
                this.scenes = new Cache();
                this.paths = new Cache();
              }
              init(options) {
                processOptions(options);
                this.importBase = options.importBase || '';
                this.nativeBase = options.nativeBase || '';
                this.base = options.base || '';
                this.name = options.name || '';
                this.deps = options.deps || [];
                this._initUuid(options.uuids);
                this._initPath(options.paths);
                this._initScene(options.scenes);
                this._initPackage(options.packs, options.extensionMap['.cconb']);
                this._initVersion(options.versions);
                this._initRedirect(options.redirect);
                for (const ext in options.extensionMap) {
                  if (!Object.prototype.hasOwnProperty.call(options.extensionMap, ext)) {
                    continue;
                  }
                  options.extensionMap[ext].forEach(uuid => {
                    const assetInfo = this.assetInfos.get(uuid);
                    if (assetInfo) {
                      assetInfo.extension = ext;
                    }
                  });
                }
              }
              getInfoWithPath(path, type) {
                if (!path) {
                  return null;
                }
                path = normalize(path);
                const items = this.paths.get(path);
                if (items) {
                  if (type) {
                    for (let i = 0, l = items.length; i < l; i++) {
                      const assetInfo = items[i];
                      if (isChildClassOf(assetInfo.ctor, type)) {
                        return assetInfo;
                      }
                    }
                  } else {
                    return items[0];
                  }
                }
                return null;
              }
              getDirWithPath(path, type, out) {
                path = normalize(path);
                if (path[path.length - 1] === '/') {
                  path = path.slice(0, -1);
                }
                const infos = out || [];
                this.paths.forEach((items, p) => {
                  if (p.startsWith(path) && isMatchByWord(p, path) || !path) {
                    for (let i = 0, l = items.length; i < l; i++) {
                      const entry = items[i];
                      if (!type || isChildClassOf(entry.ctor, type)) {
                        infos.push(entry);
                      }
                    }
                  }
                });
                return infos;
              }
              getAssetInfo(uuid) {
                return this.assetInfos.get(uuid) || null;
              }
              getSceneInfo(name) {
                if (!name.endsWith('.scene')) {
                  name += '.scene';
                }
                if (name[0] !== '/' && !name.startsWith('db://')) {
                  name = `/${name}`;
                }
                const info = this.scenes.find((val, key) => key.endsWith(name));
                return info;
              }
              destroy() {
                this.paths.destroy();
                this.scenes.destroy();
                this.assetInfos.destroy();
              }
              _initUuid(uuidList) {
                if (!uuidList) {
                  return;
                }
                this.assetInfos.clear();
                for (let i = 0, l = uuidList.length; i < l; i++) {
                  const uuid = uuidList[i];
                  this.assetInfos.add(uuid, {
                    uuid
                  });
                }
              }
              _initPath(pathList) {
                if (!pathList) {
                  return;
                }
                const paths = this.paths;
                paths.clear();
                for (const uuid in pathList) {
                  const info = pathList[uuid];
                  const path = info[0];
                  const type = info[1];
                  const isSubAsset = info.length === 3;
                  const assetInfo = this.assetInfos.get(uuid);
                  assetInfo.path = path;
                  assetInfo.ctor = getClassById(type);
                  if (paths.has(path)) {
                    if (isSubAsset) {
                      paths.get(path).push(assetInfo);
                    } else {
                      paths.get(path).unshift(assetInfo);
                    }
                  } else {
                    paths.add(path, [assetInfo]);
                  }
                }
              }
              _initScene(sceneList) {
                if (!sceneList) {
                  return;
                }
                const scenes = this.scenes;
                scenes.clear();
                const assetInfos = this.assetInfos;
                for (const sceneName in sceneList) {
                  const uuid = sceneList[sceneName];
                  const assetInfo = assetInfos.get(uuid);
                  assetInfo.url = sceneName;
                  scenes.add(sceneName, assetInfo);
                }
              }
              _initPackage(packageList, cconbUuids) {
                if (!packageList) {
                  return;
                }
                const assetInfos = this.assetInfos;
                for (const packUuid in packageList) {
                  const uuids = packageList[packUuid];
                  const isCconb = (uuids == null ? undefined : uuids.length) > 0 && (cconbUuids == null ? undefined : cconbUuids.includes(uuids[0]));
                  const ext = isCconb ? '.bin' : '.json';
                  const pack = {
                    uuid: packUuid,
                    packedUuids: uuids,
                    ext
                  };
                  assetInfos.add(packUuid, pack);
                  for (let i = 0, l = uuids.length; i < l; i++) {
                    const uuid = uuids[i];
                    const assetInfo = assetInfos.get(uuid);
                    const assetPacks = assetInfo.packs;
                    if (assetPacks) {
                      if (l === 1) {
                        assetPacks.unshift(pack);
                      } else {
                        assetPacks.push(pack);
                      }
                    } else {
                      assetInfo.packs = [pack];
                    }
                  }
                }
              }
              _initVersion(versions) {
                if (!versions) {
                  return;
                }
                const assetInfos = this.assetInfos;
                let entries = versions.import;
                if (entries) {
                  for (let i = 0, l = entries.length; i < l; i += 2) {
                    const uuid = entries[i];
                    const assetInfo = assetInfos.get(uuid);
                    assetInfo.ver = entries[i + 1];
                  }
                }
                entries = versions.native;
                if (entries) {
                  for (let i = 0, l = entries.length; i < l; i += 2) {
                    const uuid = entries[i];
                    const assetInfo = assetInfos.get(uuid);
                    assetInfo.nativeVer = entries[i + 1];
                  }
                }
              }
              _initRedirect(redirect) {
                if (!redirect) {
                  return;
                }
                const assetInfos = this.assetInfos;
                for (let i = 0, l = redirect.length; i < l; i += 2) {
                  const uuid = redirect[i];
                  const assetInfo = assetInfos.get(uuid);
                  assetInfo.redirect = redirect[i + 1];
                }
              }
            }

            function visitAsset(asset, deps) {
              if (!asset._uuid) {
                return;
              }
              deps.push(asset._uuid);
            }
            function visitComponent(comp, deps) {
              const props = Object.getOwnPropertyNames(comp);
              for (let i = 0; i < props.length; i++) {
                const propName = props[i];
                if (propName === 'node' || propName === '__eventTargets') {
                  continue;
                }
                const value = comp[propName];
                if (typeof value === 'object' && value) {
                  if (Array.isArray(value)) {
                    for (let j = 0; j < value.length; j++) {
                      const val = value[j];
                      if (val instanceof Asset) {
                        visitAsset(val, deps);
                      }
                    }
                  } else if (!value.constructor || value.constructor === Object) {
                    const keys = Object.getOwnPropertyNames(value);
                    for (let j = 0; j < keys.length; j++) {
                      const val = value[keys[j]];
                      if (val instanceof Asset) {
                        visitAsset(val, deps);
                      }
                    }
                  } else if (value instanceof Asset) {
                    visitAsset(value, deps);
                  }
                }
              }
            }
            function visitNode(node, deps) {
              for (let i = 0; i < node._components.length; i++) {
                visitComponent(node._components[i], deps);
              }
              for (let i = 0; i < node._children.length; i++) {
                visitNode(node._children[i], deps);
              }
            }
            function descendOpRef(asset, refs, exclude, op) {
              exclude.push(asset._uuid);
              const depends = dependUtil.getDeps(asset._uuid);
              for (let i = 0, l = depends.length; i < l; i++) {
                const dependAsset = assets.get(depends[i]);
                if (!dependAsset) {
                  continue;
                }
                const uuid = dependAsset._uuid;
                if (!(uuid in refs)) {
                  refs[uuid] = dependAsset.refCount + op;
                } else {
                  refs[uuid] += op;
                }
                if (exclude.includes(uuid)) {
                  continue;
                }
                descendOpRef(dependAsset, refs, exclude, op);
              }
            }
            const _temp = [];
            function checkCircularReference(asset) {
              const refs = Object.create(null);
              refs[asset._uuid] = asset.refCount;
              descendOpRef(asset, refs, _temp, -1);
              _temp.length = 0;
              if (refs[asset._uuid] !== 0) {
                return refs[asset._uuid];
              }
              for (const uuid in refs) {
                if (refs[uuid] !== 0) {
                  descendOpRef(assets.get(uuid), refs, _temp, 1);
                }
              }
              _temp.length = 0;
              return refs[asset._uuid];
            }
            class ReleaseManager {
              constructor() {
                this._persistNodeDeps = new Cache();
                this._toDelete = new Cache();
                this._eventListener = false;
                this._dontDestroyAssets = [];
              }
              addIgnoredAsset(asset) {
                this._dontDestroyAssets.push(asset._uuid);
              }
              init() {
                this._persistNodeDeps.clear();
                this._toDelete.clear();
              }
              _addPersistNodeRef(node) {
                const deps = [];
                visitNode(node, deps);
                for (let i = 0, l = deps.length; i < l; i++) {
                  const dependAsset = assets.get(deps[i]);
                  if (dependAsset) {
                    dependAsset.addRef();
                  }
                }
                this._persistNodeDeps.add(node.uuid, deps);
              }
              _removePersistNodeRef(node) {
                if (!this._persistNodeDeps.has(node.uuid)) {
                  return;
                }
                const deps = this._persistNodeDeps.get(node.uuid);
                for (let i = 0, l = deps.length; i < l; i++) {
                  const dependAsset = assets.get(deps[i]);
                  if (dependAsset) {
                    dependAsset.decRef();
                  }
                }
                this._persistNodeDeps.remove(node.uuid);
              }
              _autoRelease(oldScene, newScene, persistNodes) {
                if (oldScene) {
                  const childs = dependUtil.getDeps(oldScene.uuid);
                  for (let i = 0, l = childs.length; i < l; i++) {
                    const asset = assets.get(childs[i]);
                    if (asset) {
                      asset.decRef(oldScene.autoReleaseAssets);
                    }
                  }
                  const dependencies = dependUtil._depends.get(oldScene.uuid);
                  if (dependencies && dependencies.persistDeps) {
                    const persistDeps = dependencies.persistDeps;
                    for (let i = 0, l = persistDeps.length; i < l; i++) {
                      const asset = assets.get(persistDeps[i]);
                      if (asset) {
                        asset.decRef(oldScene.autoReleaseAssets);
                      }
                    }
                  }
                  if (oldScene.uuid !== newScene.uuid) {
                    dependUtil.remove(oldScene.uuid);
                  }
                }
                const sceneDeps = dependUtil._depends.get(newScene.uuid);
                if (sceneDeps) {
                  sceneDeps.persistDeps = [];
                }
                for (const key in persistNodes) {
                  const node = persistNodes[key];
                  const deps = this._persistNodeDeps.get(node.uuid);
                  for (const dep of deps) {
                    const dependAsset = assets.get(dep);
                    if (dependAsset) {
                      dependAsset.addRef();
                    }
                  }
                  if (!sceneDeps) {
                    continue;
                  }
                  sceneDeps.persistDeps.push(...deps);
                }
              }
              tryRelease(asset, force = false) {
                if (!(asset instanceof Asset)) {
                  return;
                }
                if (force) {
                  this._free(asset, force);
                  return;
                }
                this._toDelete.add(asset._uuid, asset);
                if (!this._eventListener) {
                  this._eventListener = true;
                  callInNextTick(this._freeAssets.bind(this));
                }
              }
              _freeAssets() {
                this._eventListener = false;
                this._toDelete.forEach(asset => {
                  this._free(asset);
                });
                this._toDelete.clear();
              }
              _free(asset, force = false) {
                const uuid = asset._uuid;
                this._toDelete.remove(uuid);
                if (!isValid(asset, true) || this._dontDestroyAssets.indexOf(uuid) !== -1) {
                  return;
                }
                if (!force) {
                  if (asset.refCount > 0) {
                    if (checkCircularReference(asset) > 0) {
                      return;
                    }
                  }
                }
                assets.remove(uuid);
                const depends = dependUtil.getDeps(uuid);
                for (let i = 0, l = depends.length; i < l; i++) {
                  const dependAsset = assets.get(depends[i]);
                  if (dependAsset) {
                    dependAsset.decRef(false);
                    {
                      this._free(dependAsset, false);
                    }
                  }
                }
                {
                  asset.destroy();
                }
                dependUtil.remove(uuid);
              }
            }
            const releaseManager = exports("r", new ReleaseManager());

            let defaultProgressCallback = null;
            function setDefaultProgressCallback(onProgress) {
              defaultProgressCallback = onProgress;
            }
            function clear(task, clearRef) {
              for (let i = 0, l = task.input.length; i < l; i++) {
                const item = task.input[i];
                {
                  if (!item.isNative && item.content instanceof Asset) {
                    item.content.decRef(false);
                  }
                }
                item.recycle();
              }
              task.input = null;
            }
            function urlAppendTimestamp(url, append) {
              if (append) {
                if (/\?/.test(url)) {
                  return `${url}&_t=${Date.now()}`;
                }
                return `${url}?_t=${Date.now()}`;
              }
              return url;
            }
            function retry(process, times, wait, onComplete, index = 0) {
              process(index, (err, result) => {
                index++;
                if (!err || index > times) {
                  if (onComplete) {
                    onComplete(err, result);
                  }
                } else {
                  setTimeout(() => {
                    retry(process, times, wait, onComplete, index);
                  }, wait);
                }
              });
            }
            function getDepends(uuid, data, exclude, depends, config) {
              try {
                const info = dependUtil.parse(uuid, data);
                for (let i = 0, l = info.deps.length; i < l; i++) {
                  const dep = info.deps[i];
                  if (!(dep in exclude)) {
                    exclude[dep] = true;
                    depends.push({
                      uuid: dep,
                      bundle: config && config.name
                    });
                  }
                }
                if (info.nativeDep) {
                  if (config) {
                    info.nativeDep.bundle = config.name;
                  }
                  depends.push({
                    ...info.nativeDep
                  });
                }
              } catch (e) {
                error(e.message, e.stack);
              }
            }
            function cache(id, asset, cacheAsset) {
              if (!asset) {
                return;
              }
              cacheAsset = cacheAsset !== undefined ? cacheAsset : cclegacy.assetManager.cacheAsset;
              if (!isScene(asset) && cacheAsset && !asset.isDefault) {
                assets.add(id, asset);
              }
            }
            function setProperties(uuid, asset, assetsMap) {
              let missingAsset = false;
              const depends = dependMap.get(asset);
              if (depends) {
                for (let i = 0, l = depends.length; i < l; i++) {
                  const depend = depends[i];
                  const dependAsset = assetsMap[`${depend.uuid}@import`];
                  if (!dependAsset) {
                    {
                      errorID(16350, depend.uuid);
                    }
                    cclegacy.assetManager.dispatchAssetMissing(asset, depend.owner, depend.prop, depend.uuid);
                    if (depend.type && depend.type !== Asset) {
                      const placeHolder = new depend.type();
                      placeHolder.initDefault(depend.uuid);
                      depend.owner[depend.prop] = placeHolder;
                    }
                    missingAsset = true;
                  } else {
                    depend.owner[depend.prop] = dependAsset.addRef();
                  }
                }
                dependMap.delete(asset);
              }
              if (nativeDependMap.has(asset)) {
                if (assetsMap[`${uuid}@native`]) {
                  asset._nativeAsset = assetsMap[`${uuid}@native`];
                } else {
                  missingAsset = true;
                  errorID(16351, uuid);
                }
                nativeDependMap.delete(asset);
              }
              return missingAsset;
            }
            function gatherAsset(task) {
              const source = task.source;
              if (!task.options.__outputAsArray__ && source.length === 1) {
                task.output = source[0].content;
              } else {
                const output = task.output = [];
                for (let i = 0, l = source.length; i < l; i++) {
                  output.push(source[i].content);
                }
              }
            }
            function forEach(array, process, onComplete) {
              let count = 0;
              const errs = [];
              const length = array.length;
              if (length === 0 && onComplete) {
                onComplete(errs);
              }
              const cb = err => {
                if (err) {
                  errs.push(err);
                }
                count++;
                if (count === length) {
                  if (onComplete) {
                    onComplete(errs);
                  }
                }
              };
              for (let i = 0; i < length; i++) {
                process(array[i], cb);
              }
            }
            function parseParameters(options, onProgress, onComplete) {
              let optionsOut = options;
              let onProgressOut = onProgress;
              let onCompleteOut = onComplete;
              if (onComplete === undefined) {
                const isCallback = typeof options === 'function';
                if (onProgress) {
                  onCompleteOut = onProgress;
                  if (!isCallback) {
                    onProgressOut = null;
                  }
                } else if (onProgress === undefined && isCallback) {
                  onCompleteOut = options;
                  optionsOut = null;
                  onProgressOut = null;
                }
                if (onProgress !== undefined && isCallback) {
                  onProgressOut = options;
                  optionsOut = null;
                }
              }
              return {
                options: optionsOut || Object.create(null),
                onProgress: onProgressOut,
                onComplete: onCompleteOut
              };
            }
            function parseLoadResArgs(type, onProgress, onComplete) {
              let typeOut = type;
              let onProgressOut = onProgress;
              let onCompleteOut = onComplete;
              if (onComplete === undefined) {
                const isValidType = isChildClassOf(type, Asset);
                if (onProgress) {
                  onCompleteOut = onProgress;
                  if (isValidType) {
                    onProgressOut = null;
                  }
                } else if (onProgress === undefined && !isValidType) {
                  onCompleteOut = type;
                  onProgressOut = null;
                  typeOut = null;
                }
                if (onProgress !== undefined && !isValidType) {
                  onProgressOut = type;
                  typeOut = null;
                }
              }
              return {
                type: typeOut,
                onProgress: onProgressOut || defaultProgressCallback,
                onComplete: onCompleteOut
              };
            }
            function checkCircleReference(owner, uuid, map, checked = {}) {
              const item = map[uuid];
              if (!item || checked[uuid]) {
                return false;
              }
              checked[uuid] = true;
              let result = false;
              const deps = dependUtil.getDeps(uuid);
              if (deps) {
                for (let i = 0, l = deps.length; i < l; i++) {
                  const dep = deps[i];
                  if (dep === owner || checkCircleReference(owner, dep, map, checked)) {
                    result = true;
                    break;
                  }
                }
              }
              return result;
            }
            function asyncify(cb) {
              return (p1, p2) => {
                if (!cb) {
                  return;
                }
                const refs = [];
                if (Array.isArray(p2)) {
                  p2.forEach(x => x instanceof Asset && refs.push(x.addRef()));
                } else if (p2 instanceof Asset) {
                  refs.push(p2.addRef());
                }
                callInNextTick(() => {
                  refs.forEach(x => x.decRef(false));
                  cb(p1, p2);
                });
              };
            }

            class Bundle {
              constructor() {
                this._config = new Config();
              }
              get config() {
                return this._config;
              }
              get name() {
                return this._config.name;
              }
              get deps() {
                return this._config.deps;
              }
              get base() {
                return this._config.base;
              }
              getInfoWithPath(path, type) {
                return this._config.getInfoWithPath(path, type);
              }
              getDirWithPath(path, type, out) {
                return this._config.getDirWithPath(path, type, out);
              }
              getAssetInfo(uuid) {
                return this._config.getAssetInfo(uuid);
              }
              getSceneInfo(name) {
                return this._config.getSceneInfo(name);
              }
              init(options) {
                this._config.init(options);
                bundles.add(options.name, this);
              }
              load(paths, type, onProgress, onComplete) {
                const {
                  type: _type,
                  onProgress: onProg,
                  onComplete: onComp
                } = parseLoadResArgs(type, onProgress, onComplete);
                const options = {
                  __requestType__: RequestType.PATH,
                  type: _type,
                  bundle: this.name,
                  __outputAsArray__: Array.isArray(paths)
                };
                cclegacy.assetManager.loadAny(paths, options, onProg, onComp);
              }
              preload(paths, type, onProgress, onComplete) {
                const {
                  type: _type,
                  onProgress: onProg,
                  onComplete: onComp
                } = parseLoadResArgs(type, onProgress, onComplete);
                cclegacy.assetManager.preloadAny(paths, {
                  __requestType__: RequestType.PATH,
                  type: _type,
                  bundle: this.name
                }, onProg, onComp);
              }
              loadDir(dir, type, onProgress, onComplete) {
                const {
                  type: _type,
                  onProgress: onProg,
                  onComplete: onComp
                } = parseLoadResArgs(type, onProgress, onComplete);
                cclegacy.assetManager.loadAny(dir, {
                  __requestType__: RequestType.DIR,
                  type: _type,
                  bundle: this.name,
                  __outputAsArray__: true
                }, onProg, onComp);
              }
              preloadDir(dir, type, onProgress, onComplete) {
                const {
                  type: _type,
                  onProgress: onProg,
                  onComplete: onComp
                } = parseLoadResArgs(type, onProgress, onComplete);
                cclegacy.assetManager.preloadAny(dir, {
                  __requestType__: RequestType.DIR,
                  type: _type,
                  bundle: this.name
                }, onProg, onComp);
              }
              loadScene(sceneName, options, onProgress, onComplete) {
                const {
                  options: opts,
                  onProgress: onProg,
                  onComplete: onComp
                } = parseParameters(options, onProgress, onComplete);
                opts.preset = opts.preset || 'scene';
                opts.bundle = this.name;
                cclegacy.assetManager.loadAny({
                  scene: sceneName
                }, opts, onProg, (err, sceneAsset) => {
                  if (err) {
                    error(err.message, err.stack);
                  } else if (sceneAsset.scene) {
                    const scene = sceneAsset.scene;
                    scene.id = sceneAsset._uuid;
                    scene.name = sceneAsset.name;
                  } else {
                    err = new Error(`The asset ${sceneAsset._uuid} is not a scene`);
                  }
                  if (onComp) {
                    onComp(err, sceneAsset);
                  }
                });
              }
              preloadScene(sceneName, options, onProgress, onComplete) {
                const {
                  options: opts,
                  onProgress: onProg,
                  onComplete: onComp
                } = parseParameters(options, onProgress, onComplete);
                opts.bundle = this.name;
                cclegacy.assetManager.preloadAny({
                  scene: sceneName
                }, opts, onProg, err => {
                  if (err) {
                    errorID(1210, sceneName, err.message);
                  }
                  if (onComp) {
                    onComp(err);
                  }
                });
              }
              get(path, type) {
                const info = this.getInfoWithPath(path, type);
                if (info) {
                  return assets.get(info.uuid) || null;
                }
                return null;
              }
              release(path, type) {
                const asset = this.get(path, type);
                if (asset) {
                  releaseManager.tryRelease(asset, true);
                }
              }
              releaseUnusedAssets() {
                assets.forEach(asset => {
                  const info = this.getAssetInfo(asset._uuid);
                  if (info && !info.redirect) {
                    releaseManager.tryRelease(asset);
                  }
                });
              }
              releaseAll() {
                assets.forEach(asset => {
                  const info = this.getAssetInfo(asset._uuid);
                  if (info && !info.redirect) {
                    releaseManager.tryRelease(asset, true);
                  }
                });
              }
              _destroy() {
                this._config.destroy();
              }
            }
            const resources = exports("c", new Bundle());
            cclegacy.resources = resources;

            class CacheManager {
              constructor() {
                this.cacheDir = undefined;
                this.cacheEnabled = undefined;
                this.autoClear = undefined;
                this.cacheInterval = undefined;
                this.deleteInterval = undefined;
                this.cachedFiles = undefined;
              }
            }

            function downloadDomImage(url, options, onComplete) {
              const img = new ccwindow.Image();
              if (ccwindow.location.protocol !== 'file:' || XIAOMI) {
                img.crossOrigin = 'anonymous';
              }
              function loadCallback() {
                img.removeEventListener('load', loadCallback);
                img.removeEventListener('error', errorCallback);
                if (onComplete) {
                  onComplete(null, img);
                }
              }
              function errorCallback() {
                img.removeEventListener('load', loadCallback);
                img.removeEventListener('error', errorCallback);
                if (onComplete) {
                  onComplete(new Error(getError(4930, url)));
                }
              }
              img.addEventListener('load', loadCallback);
              img.addEventListener('error', errorCallback);
              img.src = url;
              return img;
            }

            function downloadFile(url, options, onProgress, onComplete) {
              const xhr = new XMLHttpRequest();
              const errInfo = `download failed: ${url}, status: `;
              xhr.open('GET', url, true);
              if (options.xhrResponseType !== undefined) {
                xhr.responseType = options.xhrResponseType;
              }
              if (options.xhrWithCredentials !== undefined) {
                xhr.withCredentials = options.xhrWithCredentials;
              }
              if (options.xhrMimeType !== undefined && xhr.overrideMimeType) {
                xhr.overrideMimeType(options.xhrMimeType);
              }
              if (options.xhrTimeout !== undefined) {
                xhr.timeout = options.xhrTimeout;
              }
              if (options.xhrHeader) {
                for (const header in options.xhrHeader) {
                  xhr.setRequestHeader(header, options.xhrHeader[header]);
                }
              }
              xhr.onload = () => {
                if (xhr.status === 200 || xhr.status === 0) {
                  if (onComplete) {
                    onComplete(null, xhr.response);
                  }
                } else if (onComplete) {
                  onComplete(new Error(`${errInfo}${xhr.status}(no response)`));
                }
              };
              if (onProgress) {
                xhr.onprogress = e => {
                  if (e.lengthComputable) {
                    onProgress(e.loaded, e.total);
                  }
                };
              }
              xhr.onerror = () => {
                if (onComplete) {
                  onComplete(new Error(`${errInfo}${xhr.status}(error)`));
                }
              };
              xhr.ontimeout = () => {
                if (onComplete) {
                  onComplete(new Error(`${errInfo}${xhr.status}(time out)`));
                }
              };
              xhr.onabort = () => {
                if (onComplete) {
                  onComplete(new Error(`${errInfo}${xhr.status}(abort)`));
                }
              };
              xhr.send(null);
              return xhr;
            }

            const ccdocument = ccwindow.document;
            const downloaded = {};
            function downloadScript(url, options, onComplete) {
              if (downloaded[url]) {
                if (onComplete) {
                  onComplete(null);
                }
                return null;
              }
              const script = ccdocument.createElement('script');
              if (ccwindow.location.protocol !== 'file:') {
                script.crossOrigin = 'anonymous';
              }
              script.async = options.scriptAsyncLoading || false;
              script.src = url;
              function loadHandler() {
                script.parentNode.removeChild(script);
                script.removeEventListener('load', loadHandler, false);
                script.removeEventListener('error', errorHandler, false);
                downloaded[url] = true;
                if (onComplete) {
                  onComplete(null);
                }
              }
              function errorHandler() {
                script.parentNode.removeChild(script);
                script.removeEventListener('load', loadHandler, false);
                script.removeEventListener('error', errorHandler, false);
                if (onComplete) {
                  onComplete(new Error(getError(4928, url)));
                }
              }
              script.addEventListener('load', loadHandler, false);
              script.addEventListener('error', errorHandler, false);
              ccdocument.body.appendChild(script);
              return script;
            }

            const REGEX = /^(?:\w+:\/\/|\.+\/).+/;
            const downloadImage = (url, options, onComplete) => {
              const func = sys.hasFeature(sys.Feature.IMAGE_BITMAP) && cclegacy.assetManager.allowImageBitmap ? downloadBlob : downloadDomImage;
              func(url, options, onComplete);
            };
            const downloadBlob = (url, options, onComplete) => {
              options.xhrResponseType = 'blob';
              downloadFile(url, options, options.onFileProgress, onComplete);
            };
            const downloadJson = (url, options, onComplete) => {
              options.xhrResponseType = 'json';
              downloadFile(url, options, options.onFileProgress, onComplete);
            };
            const downloadArrayBuffer = (url, options, onComplete) => {
              options.xhrResponseType = 'arraybuffer';
              downloadFile(url, options, options.onFileProgress, onComplete);
            };
            const downloadCCONB = (url, options, onComplete) => {
              const handleArrayBuffer = (arrayBuffer, onComplete) => {
                try {
                  const ccon = decodeCCONBinary(new Uint8Array(arrayBuffer));
                  onComplete(null, ccon);
                } catch (err) {
                  onComplete(err);
                }
              };
              downloader._downloadArrayBuffer(url.replace('.cconb', '.bin'), options, (err, arrayBuffer) => {
                if (err) {
                  downloader._downloadArrayBuffer(url, options, (err, arrayBuffer) => {
                    if (err) {
                      onComplete(err);
                      return;
                    }
                    handleArrayBuffer(arrayBuffer, onComplete);
                  });
                  return;
                }
                handleArrayBuffer(arrayBuffer, onComplete);
              });
            };
            const downloadText = (url, options, onComplete) => {
              options.xhrResponseType = 'text';
              downloadFile(url, options, options.onFileProgress, onComplete);
            };
            const downloadBundle = (nameOrUrl, options, onComplete) => {
              const bundleName = basename(nameOrUrl);
              let url = nameOrUrl;
              if (!REGEX.test(url)) {
                if (downloader.remoteBundles.indexOf(bundleName) !== -1) {
                  url = `${downloader.remoteServerAddress}remote/${bundleName}`;
                } else {
                  url = `assets/${bundleName}`;
                }
              }
              const version = options.version || downloader.bundleVers[bundleName];
              let count = 0;
              const config = `${url}/config.${version ? `${version}.` : ''}json`;
              let out = null;
              let error = null;
              downloadJson(config, options, (err, response) => {
                error = err || error;
                out = response;
                if (out) {
                  out.base = `${url}/`;
                }
                if (++count === 2) {
                  onComplete(error, out);
                }
              });
              const jspath = `${url}/index.${version ? `${version}.` : ''}js`;
              downloadScript(jspath, options, err => {
                error = err || error;
                if (++count === 2) {
                  onComplete(error, out);
                }
              });
            };
            class Downloader {
              static get instance() {
                if (!Downloader._instance) {
                  Downloader._instance = new Downloader();
                }
                return Downloader._instance;
              }
              get remoteServerAddress() {
                return this._remoteServerAddress;
              }
              init(remoteServerAddress = '', bundleVers = {}, remoteBundles = []) {
                this._downloading.clear();
                this._queue.length = 0;
                this._remoteServerAddress = remoteServerAddress;
                this.bundleVers = bundleVers;
                this.remoteBundles = remoteBundles;
              }
              get handlers() {
                return this._downloaders;
              }
              register(type, handler) {
                if (typeof type === 'object') {
                  mixin(this._downloaders, type);
                } else {
                  this._downloaders[type] = handler;
                }
              }
              download(id, url, type, options, onComplete) {
                const file = files.get(id);
                if (file) {
                  onComplete(null, file);
                  return;
                }
                const downloadCallbacks = this._downloading.get(id);
                if (downloadCallbacks) {
                  downloadCallbacks.push(onComplete);
                  const request = this._queue.find(x => x.id === id);
                  if (!request) {
                    return;
                  }
                  const priority = options.priority || 0;
                  if (request.priority < priority) {
                    request.priority = priority;
                    this._queueDirty = true;
                  }
                  return;
                }
                const maxRetryCount = typeof options.maxRetryCount !== 'undefined' ? options.maxRetryCount : this.maxRetryCount;
                const maxConcurrency = typeof options.maxConcurrency !== 'undefined' ? options.maxConcurrency : this.maxConcurrency;
                const maxRequestsPerFrame = typeof options.maxRequestsPerFrame !== 'undefined' ? options.maxRequestsPerFrame : this.maxRequestsPerFrame;
                const handler = this._downloaders[type] || this._downloaders.default;
                const process = (index, callback) => {
                  if (index === 0) {
                    this._downloading.add(id, [onComplete]);
                  }
                  if (!this.limited) {
                    handler(urlAppendTimestamp(url, this.appendTimeStamp), options, callback);
                    return;
                  }
                  this._updateTime();
                  const done = (err, data) => {
                    this._totalNum--;
                    this._handleQueueInNextFrame(maxConcurrency, maxRequestsPerFrame);
                    callback(err, data);
                  };
                  if (this._totalNum < maxConcurrency && this._totalNumThisPeriod < maxRequestsPerFrame) {
                    handler(urlAppendTimestamp(url, this.appendTimeStamp), options, done);
                    this._totalNum++;
                    this._totalNumThisPeriod++;
                  } else {
                    this._queue.push({
                      id,
                      priority: options.priority || 0,
                      url,
                      options,
                      done,
                      handler
                    });
                    this._queueDirty = true;
                    if (this._totalNum < maxConcurrency) {
                      this._handleQueueInNextFrame(maxConcurrency, maxRequestsPerFrame);
                    }
                  }
                };
                const finale = (err, result) => {
                  if (!err) {
                    files.add(id, result);
                  }
                  const callbacks = this._downloading.remove(id);
                  for (let i = 0, l = callbacks.length; i < l; i++) {
                    callbacks[i](err, result);
                  }
                };
                retry(process, maxRetryCount, this.retryInterval, finale);
              }
              loadSubpackage(name, completeCallback) {
                cclegacy.assetManager.loadBundle(name, null, completeCallback);
              }
              constructor() {
                this.maxConcurrency = 15;
                this.maxRequestsPerFrame = 15;
                this.maxRetryCount = 0;
                this.appendTimeStamp = false;
                this.limited = true;
                this.retryInterval = 2000;
                this.bundleVers = {};
                this.remoteBundles = [];
                this.downloadDomImage = downloadDomImage;
                this.downloadDomAudio = null;
                this.downloadFile = downloadFile;
                this.downloadScript = downloadScript;
                this._downloadArrayBuffer = downloadArrayBuffer;
                this._downloadJson = downloadJson;
                this._downloaders = {
                  '.png': downloadImage,
                  '.jpg': downloadImage,
                  '.bmp': downloadImage,
                  '.jpeg': downloadImage,
                  '.gif': downloadImage,
                  '.ico': downloadImage,
                  '.tiff': downloadImage,
                  '.webp': downloadImage,
                  '.image': downloadImage,
                  '.pvr': downloadArrayBuffer,
                  '.pkm': downloadArrayBuffer,
                  '.astc': downloadArrayBuffer,
                  '.txt': downloadText,
                  '.xml': downloadText,
                  '.vsh': downloadText,
                  '.fsh': downloadText,
                  '.atlas': downloadText,
                  '.tmx': downloadText,
                  '.tsx': downloadText,
                  '.json': downloadJson,
                  '.ExportJson': downloadJson,
                  '.plist': downloadText,
                  '.cconb': downloadCCONB,
                  '.fnt': downloadText,
                  '.binary': downloadArrayBuffer,
                  '.bin': downloadArrayBuffer,
                  '.dbbin': downloadArrayBuffer,
                  '.skel': downloadArrayBuffer,
                  '.js': downloadScript,
                  bundle: downloadBundle,
                  default: downloadText
                };
                this._downloading = new Cache();
                this._queue = [];
                this._queueDirty = false;
                this._totalNum = 0;
                this._totalNumThisPeriod = 0;
                this._lastDate = -1;
                this._checkNextPeriod = false;
                this._remoteServerAddress = '';
                this._maxInterval = 1 / 30;
              }
              _updateTime() {
                const now = performance.now();
                const deltaTime = cclegacy.game.deltaTime;
                const interval = deltaTime > this._maxInterval ? this._maxInterval : deltaTime;
                if (now - this._lastDate > interval * 1000) {
                  this._totalNumThisPeriod = 0;
                  this._lastDate = now;
                }
              }
              _handleQueue(maxConcurrency, maxRequestsPerFrame) {
                this._checkNextPeriod = false;
                this._updateTime();
                while (this._queue.length > 0 && this._totalNum < maxConcurrency && this._totalNumThisPeriod < maxRequestsPerFrame) {
                  if (this._queueDirty) {
                    this._queue.sort((a, b) => a.priority - b.priority);
                    this._queueDirty = false;
                  }
                  const request = this._queue.pop();
                  if (!request) {
                    break;
                  }
                  this._totalNum++;
                  this._totalNumThisPeriod++;
                  request.handler(urlAppendTimestamp(request.url, this.appendTimeStamp), request.options, request.done);
                }
                this._handleQueueInNextFrame(maxConcurrency, maxRequestsPerFrame);
              }
              _handleQueueInNextFrame(maxConcurrency, maxRequestsPerFrame) {
                if (!this._checkNextPeriod && this._queue.length > 0) {
                  callInNextTick(this._handleQueue.bind(this), maxConcurrency, maxRequestsPerFrame);
                  this._checkNextPeriod = true;
                }
              }
            }
            Downloader._instance = undefined;
            const downloader = Downloader.instance;
            var downloader$1 = exports("d", Downloader.instance);

            const ImageAsset$1 = exports("I", jsb.ImageAsset);
            const jsbWindow = jsb.window;
            const extnames = ['.png', '.jpg', '.jpeg', '.bmp', '.webp', '.pvr', '.pkm', '.astc'];
            function isImageBitmap(imageSource) {
              return !!(sys.hasFeature(sys.Feature.IMAGE_BITMAP) && imageSource instanceof ImageBitmap);
            }
            function isNativeImage(imageSource) {
              if (imageSource._compressed === true) {
                return false;
              }
              return imageSource instanceof jsbWindow.HTMLImageElement || imageSource instanceof jsbWindow.HTMLCanvasElement || isImageBitmap(imageSource);
            }
            const imageAssetProto = ImageAsset$1.prototype;
            imageAssetProto._ctor = function (nativeAsset) {
              jsb.Asset.prototype._ctor.apply(this, arguments);
              this._width = 0;
              this._height = 0;
              this._nativeData = {
                _data: null,
                width: 0,
                height: 0,
                format: 0,
                _compressed: false,
                mipmapLevelDataSize: []
              };
              if (nativeAsset !== undefined) {
                this.reset(nativeAsset);
              }
            };
            Object.defineProperty(imageAssetProto, '_nativeAsset', {
              configurable: true,
              enumerable: true,
              get() {
                return this._nativeData;
              },
              set(value) {
                if (!(value instanceof jsbWindow.HTMLElement) && !isImageBitmap(value)) {
                  value.format = value.format || this.format;
                }
                this.reset(value);
              }
            });
            Object.defineProperty(imageAssetProto, 'data', {
              configurable: true,
              enumerable: true,
              get() {
                if (this._nativeData && isNativeImage(this._nativeData)) {
                  return this._nativeData;
                }
                return this._nativeData && this._nativeData._data;
              }
            });
            imageAssetProto._setRawAsset = function (filename, inLibrary = true) {
              if (inLibrary !== false) {
                this._native = filename || '';
              } else {
                this._native = `/${filename}`;
              }
            };
            imageAssetProto.reset = function (data) {
              this._nativeData = data;
              if (data.format !== undefined && !this.isFormatFixed()) {
                this.format = data.format;
              }
              this._syncDataToNative();
            };
            const superDestroy = jsb.Asset.prototype.destroy;
            imageAssetProto.destroy = function () {
              if (this.data && this.data instanceof jsbWindow.HTMLImageElement) {
                this.data.src = '';
                this._setRawAsset('');
                this.data.destroy();
              } else if (isImageBitmap(this.data)) {
                this.data.close && this.data.close();
              }
              return superDestroy.call(this);
            };
            Object.defineProperty(imageAssetProto, 'width', {
              configurable: true,
              enumerable: true,
              get() {
                var _this$_nativeData;
                return ((_this$_nativeData = this._nativeData) == null ? undefined : _this$_nativeData.width) || this._width;
              }
            });
            Object.defineProperty(imageAssetProto, 'height', {
              configurable: true,
              enumerable: true,
              get() {
                var _this$_nativeData2;
                return ((_this$_nativeData2 = this._nativeData) == null ? undefined : _this$_nativeData2.height) || this._height;
              }
            });
            imageAssetProto._syncDataToNative = function () {
              const data = this._nativeData;
              this._width = data.width;
              this._height = data.height;
              this.setWidth(this._width);
              this.setHeight(this._height);
              this.url = this.nativeUrl;
              if (data instanceof jsbWindow.HTMLCanvasElement) {
                this.setData(data._data.data);
              } else if (data instanceof jsbWindow.HTMLImageElement) {
                this.setData(data._data);
                if (data._mipmapLevelDataSize) {
                  this.setMipmapLevelDataSize(data._mipmapLevelDataSize);
                }
              } else {
                if (!this._nativeData._data) {
                  console.error(`[ImageAsset] setData bad argument ${this._nativeData}`);
                  return;
                }
                this.setData(this._nativeData._data);
                if (this._nativeData.mipmapLevelDataSize) {
                  this.setMipmapLevelDataSize(this._nativeData.mipmapLevelDataSize);
                }
              }
            };
            imageAssetProto._serialize = function () {
            };
            imageAssetProto._deserialize = function (data) {
              let fmtStr = '';
              if (typeof data === 'string') {
                fmtStr = data;
              } else {
                this._width = data.w;
                this._height = data.h;
                fmtStr = data.fmt;
              }
              const device = deviceManager.gfxDevice;
              const extensionIDs = fmtStr.split('_');
              let preferedExtensionIndex = Number.MAX_VALUE;
              let format = this.format;
              let ext = '';
              const SupportTextureFormats = macro.SUPPORT_TEXTURE_FORMATS;
              for (const extensionID of extensionIDs) {
                const extFormat = extensionID.split('@');
                const i = parseInt(extFormat[0], undefined);
                const tmpExt = extnames[i] || extFormat[0];
                const index = SupportTextureFormats.indexOf(tmpExt);
                if (index !== -1 && index < preferedExtensionIndex) {
                  const fmt = extFormat[1] ? parseInt(extFormat[1]) : this.format;
                  if (tmpExt === '.astc' && (!device || !(device.getFormatFeatures(Format.ASTC_RGBA_4X4) & FormatFeatureBit.SAMPLED_TEXTURE))) {
                    continue;
                  } else if (tmpExt === '.pvr' && (!device || !(device.getFormatFeatures(Format.PVRTC_RGBA4) & FormatFeatureBit.SAMPLED_TEXTURE))) {
                    continue;
                  } else if ((fmt === PixelFormat.RGB_ETC1 || fmt === PixelFormat.RGBA_ETC1) && (!device || !(device.getFormatFeatures(Format.ETC_RGB8) & FormatFeatureBit.SAMPLED_TEXTURE))) {
                    continue;
                  } else if ((fmt === PixelFormat.RGB_ETC2 || fmt === PixelFormat.RGBA_ETC2) && (!device || !(device.getFormatFeatures(Format.ETC2_RGB8) & FormatFeatureBit.SAMPLED_TEXTURE))) {
                    continue;
                  } else if (tmpExt === '.webp' && !sys.hasFeature(sys.Feature.WEBP)) {
                    continue;
                  }
                  preferedExtensionIndex = index;
                  ext = tmpExt;
                  format = fmt;
                }
              }
              if (ext) {
                this._setRawAsset(ext);
                this.setFixedFormat(format);
              } else {
                warnID(3121);
              }
            };
            cclegacy.ImageAsset = jsb.ImageAsset;
            patch_cc_ImageAsset({
              ImageAsset: ImageAsset$1
            });

            var _dec$1, _class$1, _class2$1, _initializer$1;
            let JsonAsset = exports("J", (_dec$1 = ccclass('cc.JsonAsset'), _dec$1(_class$1 = (_class2$1 = class JsonAsset extends Asset {
              constructor(name) {
                super(name);
                this.json = _initializer$1 && _initializer$1();
              }
            }, (_initializer$1 = applyDecoratedInitializer(_class2$1.prototype, "json", [serializable], function () {
              return null;
            })), _class2$1)) || _class$1));
            cclegacy.JsonAsset = JsonAsset;

            var _dec, _class, _class2, _initializer;
            let TextAsset = exports("g", (_dec = ccclass('cc.TextAsset'), _dec(_class = (_class2 = class TextAsset extends Asset {
              toString() {
                return this.text;
              }
              constructor(name) {
                super(name);
                this.text = _initializer && _initializer();
              }
            }, (_initializer = applyDecoratedInitializer(_class2.prototype, "text", [serializable], function () {
              return '';
            })), _class2)) || _class));
            cclegacy.TextAsset = TextAsset;

            const BufferAsset = exports("B", jsb.BufferAsset);
            cclegacy.BufferAsset = jsb.BufferAsset;
            patch_cc_BufferAsset({
              BufferAsset
            });

            function createImageAsset(id, data, options, onComplete) {
              let out = null;
              let err = null;
              try {
                out = new ImageAsset$1();
                out._nativeUrl = id;
                out._nativeAsset = data;
              } catch (e) {
                err = e;
              }
              onComplete(err, out);
            }
            function createJsonAsset(id, data, options, onComplete) {
              const out = new JsonAsset();
              out.json = data;
              onComplete(null, out);
            }
            function createTextAsset(id, data, options, onComplete) {
              const out = new TextAsset();
              out.text = data;
              onComplete(null, out);
            }
            function createBufferAsset(id, data, options, onComplete) {
              const out = new BufferAsset();
              out._nativeUrl = id;
              out._nativeAsset = data;
              onComplete(null, out);
            }
            function createAsset(id, data, options, onComplete) {
              const out = new Asset();
              out._nativeUrl = id;
              out._nativeAsset = data;
              onComplete(null, out);
            }
            function createBundle(id, data, options, onComplete) {
              let bundle = bundles.get(data.name);
              if (!bundle) {
                bundle = data.name === BuiltinBundleName.RESOURCES ? resources : new Bundle();
                data.base = data.base || `${id}/`;
                bundle.init(data);
              }
              {
                module.import(`virtual:///prerequisite-imports/${bundle.name}`).then(() => {
                  onComplete(null, bundle);
                }).catch(onComplete);
              }
            }
            class Factory {
              constructor() {
                this._creating = new Cache();
                this._producers = {
                  '.png': createImageAsset,
                  '.jpg': createImageAsset,
                  '.bmp': createImageAsset,
                  '.jpeg': createImageAsset,
                  '.gif': createImageAsset,
                  '.ico': createImageAsset,
                  '.tiff': createImageAsset,
                  '.webp': createImageAsset,
                  '.image': createImageAsset,
                  '.pvr': createImageAsset,
                  '.pkm': createImageAsset,
                  '.astc': createImageAsset,
                  '.txt': createTextAsset,
                  '.xml': createTextAsset,
                  '.vsh': createTextAsset,
                  '.fsh': createTextAsset,
                  '.atlas': createTextAsset,
                  '.tmx': createTextAsset,
                  '.tsx': createTextAsset,
                  '.fnt': createTextAsset,
                  '.json': createJsonAsset,
                  '.ExportJson': createJsonAsset,
                  '.binary': createBufferAsset,
                  '.bin': createBufferAsset,
                  '.dbbin': createBufferAsset,
                  '.skel': createBufferAsset,
                  bundle: createBundle,
                  default: createAsset
                };
              }
              register(type, handler) {
                if (typeof type === 'object') {
                  mixin(this._producers, type);
                } else {
                  this._producers[type] = handler;
                }
              }
              create(id, data, type, options, onComplete) {
                const handler = this._producers[type] || this._producers.default;
                const asset = assets.get(id);
                if (!options.reloadAsset && asset) {
                  onComplete(null, asset);
                  return;
                }
                const creating = this._creating.get(id);
                if (creating) {
                  creating.push(onComplete);
                  return;
                }
                this._creating.add(id, [onComplete]);
                handler(id, data, options, (err, result) => {
                  if (!err && result instanceof Asset) {
                    result._uuid = id;
                    cache(id, result, options.cacheAsset);
                  }
                  const callbacks = this._creating.remove(id);
                  for (let i = 0, l = callbacks.length; i < l; i++) {
                    callbacks[i](err, result);
                  }
                });
              }
            }
            var factory = exports("f", new Factory());

            const texture2DProto = jsb.Texture2D.prototype;
            texture2DProto.createNode = null;
            const Texture2D$1 = exports("T", jsb.Texture2D);
            Texture2D$1.Filter = TextureFilter;
            Texture2D$1.PixelFormat = PixelFormat;
            Texture2D$1.WrapMode = WrapMode;
            texture2DProto._ctor = function () {
              SimpleTexture.prototype._ctor.apply(this, arguments);
              this._mipmaps = [];
            };
            texture2DProto._serialize = function (ctxForExporting) {
              return null;
            };
            texture2DProto._deserialize = function (serializedData, handle) {
              const data = serializedData;
              TextureBase.prototype._deserialize.call(this, data.base, undefined);
              this._mipmaps = new Array(data.mipmaps.length);
              for (let i = 0; i < data.mipmaps.length; ++i) {
                this._mipmaps[i] = new ImageAsset$1();
                if (!data.mipmaps[i]) {
                  continue;
                }
                const mipmapUUID = data.mipmaps[i];
                handle.result.push(this._mipmaps, `${i}`, mipmapUUID, getClassId(ImageAsset$1));
              }
            };
            const oldOnLoaded = texture2DProto.onLoaded;
            texture2DProto.onLoaded = function () {
              this.syncMipmapsForJS(this._mipmaps);
              oldOnLoaded.call(this);
            };
            Object.defineProperty(texture2DProto, 'image', {
              configurable: true,
              enumerable: true,
              get() {
                return this._mipmaps.length === 0 ? null : this._mipmaps[0];
              },
              set(value) {
                this.mipmaps = value ? [value] : [];
              }
            });
            Object.defineProperty(texture2DProto, 'mipmaps', {
              configurable: true,
              enumerable: true,
              get() {
                return this._mipmaps;
              },
              set(arr) {
                for (let i = 0, len = arr.length; i < len; ++i) {
                  arr[i]._syncDataToNative();
                }
                this._mipmaps = arr;
                this.setMipmaps(arr);
              }
            });
            cclegacy.Texture2D = jsb.Texture2D;
            patch_cc_Texture2D({
              Texture2D: Texture2D$1,
              ImageAsset: ImageAsset$1
            });

            const PACK_BIN_TYPE = 'BINP';
            const VERSION = 2;
            const UNIT_SIZE = 4;
            const LITTLE_ENDIAN = true;
            function binPackageUnpack(arrayBuffer) {
              const dataView = new DataView(arrayBuffer, 0, arrayBuffer.byteLength);
              const packBinType = String.fromCharCode(...new Uint8Array(arrayBuffer.slice(0, UNIT_SIZE)));
              if (packBinType !== PACK_BIN_TYPE) {
                throw new Error('Invalid bin package format');
              }
              const version = dataView.getUint32(UNIT_SIZE, LITTLE_ENDIAN);
              if (version !== VERSION) {
                return compatibleOlderVersion(arrayBuffer, dataView, version);
              }
              const filesCount = dataView.getUint32(UNIT_SIZE * 2, LITTLE_ENDIAN);
              const filesPosition = [];
              const headOffset = UNIT_SIZE * (3 + filesCount * 2);
              for (let i = 0; i < filesCount; i++) {
                const offset = dataView.getUint32(UNIT_SIZE * (3 + i * 2), LITTLE_ENDIAN) + headOffset;
                const size = dataView.getUint32(UNIT_SIZE * (3 + i * 2 + 1), LITTLE_ENDIAN);
                filesPosition.push({
                  offset,
                  size
                });
              }
              return filesPosition.map(({
                offset,
                size
              }) => new Uint8Array(arrayBuffer, offset, size));
            }
            function compatibleOlderVersion(arrayBuffer, dataView, version) {
              const map = {
                1: unpack_v1
              };
              return map[version](arrayBuffer, dataView);
            }
            function unpack_v1(arrayBuffer, dataView) {
              const filesCount = dataView.getUint32(UNIT_SIZE * 2, LITTLE_ENDIAN);
              const filesPosition = [];
              let offset = UNIT_SIZE * (3 + filesCount);
              for (let i = 0; i < filesCount; i++) {
                const size = dataView.getUint32(UNIT_SIZE * (3 + i), LITTLE_ENDIAN);
                filesPosition.push({
                  offset,
                  size
                });
                offset += size;
              }
              return filesPosition.map(({
                offset,
                size
              }) => new Uint8Array(arrayBuffer, offset, size));
            }

            class PackManager {
              constructor() {
                this._loading = new Cache();
                this._unpackers = {
                  '.json': this.unpackJson,
                  '.bin': this.unpackBin
                };
              }
              unpackJson(pack, json, options, onComplete) {
                const out = createMap(true);
                let err = null;
                if (Array.isArray(json)) {
                  json = unpackJSONs(json);
                  if (json.length !== pack.length) {
                    errorID(4915);
                  }
                  for (let i = 0; i < pack.length; i++) {
                    out[`${pack[i]}@import`] = json[i];
                  }
                } else {
                  const textureType = getClassId(Texture2D$1);
                  const imageAssetType = getClassId(ImageAsset$1);
                  if (json.type === textureType && json.data) {
                    const datas = json.data;
                    if (datas.length !== pack.length) {
                      errorID(4915);
                    }
                    for (let i = 0; i < pack.length; i++) {
                      out[`${pack[i]}@import`] = packCustomObjData(textureType, {
                        base: datas[i][0],
                        mipmaps: datas[i][1]
                      });
                    }
                  } else if (json.type === imageAssetType && json.data) {
                    const datas = json.data;
                    if (datas.length !== pack.length) {
                      errorID(4915);
                    }
                    for (let i = 0; i < pack.length; i++) {
                      out[`${pack[i]}@import`] = datas[i];
                    }
                  } else {
                    err = new Error('unmatched type pack!');
                    onComplete(err, null);
                    return;
                  }
                }
                onComplete(err, out);
              }
              unpackBin(pack, buffer, options, onComplete) {
                const out = createMap(true);
                let err = null;
                try {
                  const uint8Arrays = binPackageUnpack(buffer);
                  pack.forEach((uuid, index) => out[`${uuid}@import`] = decodeCCONBinary(uint8Arrays[index]));
                } catch (e) {
                  err = e;
                }
                onComplete(err, out);
              }
              init() {
                this._loading.clear();
              }
              register(type, handler) {
                if (typeof type === 'object') {
                  mixin(this._unpackers, type);
                } else {
                  this._unpackers[type] = handler;
                }
              }
              unpack(pack, data, type, options, onComplete) {
                if (!data) {
                  onComplete(new Error('package data is wrong!'));
                  return;
                }
                const unpacker = this._unpackers[type];
                unpacker(pack, data, options, onComplete);
              }
              load(item, options, onComplete) {
                if (item.isNative || !item.info || !item.info.packs) {
                  downloader$1.download(item.id, item.url, item.ext, item.options, onComplete);
                  return;
                }
                if (files.has(item.id)) {
                  onComplete(null, files.get(item.id));
                  return;
                }
                const packs = item.info.packs;
                const loadingPack = packs.find(val => this._loading.has(val.uuid));
                if (loadingPack) {
                  const req = this._loading.get(loadingPack.uuid);
                  assertIsTrue(req);
                  req.push({
                    onComplete,
                    id: item.id
                  });
                  return;
                }
                const pack = packs[0];
                this._loading.add(pack.uuid, [{
                  onComplete,
                  id: item.id
                }]);
                assertIsTrue(item.config);
                const url = transform(pack.uuid, {
                  ext: pack.ext,
                  bundle: item.config.name
                });
                const done = (err, data) => {
                  files.remove(pack.uuid);
                  if (err) {
                    error(err.message, err.stack);
                  }
                  this.unpack(pack.packedUuids, data, pack.ext, item.options, (err2, result) => {
                    if (!err2) {
                      for (const id in result) {
                        files.add(id, result[id]);
                      }
                    }
                    const callbacks = this._loading.remove(pack.uuid);
                    assertIsTrue(callbacks);
                    for (let i = 0, l = callbacks.length; i < l; i++) {
                      const cb = callbacks[i];
                      if (err || err2) {
                        cb.onComplete(err || err2);
                        continue;
                      }
                      const unpackedData = result[cb.id];
                      if (!unpackedData) {
                        cb.onComplete(new Error('can not retrieve data from package'));
                      } else {
                        cb.onComplete(null, unpackedData);
                      }
                    }
                  });
                };
                if (pack.ext === '.bin') {
                  downloader$1._downloadArrayBuffer(url, item.options, done);
                } else if (pack.ext === '.json') {
                  downloader$1.download(pack.uuid, url, pack.ext, item.options, done);
                } else {
                  errorID(4916, pack.ext);
                }
              }
            }
            var packManager = new PackManager();

            function fetch(task, done) {
              let firstTask = false;
              if (!task.progress) {
                task.progress = {
                  finish: 0,
                  total: task.input.length,
                  canInvoke: true
                };
                firstTask = true;
              }
              const {
                options,
                progress
              } = task;
              const depends = [];
              const total = progress.total;
              const exclude = options.__exclude__ = options.__exclude__ || Object.create(null);
              task.output = [];
              forEach(task.input, (item, cb) => {
                if (!item.isNative && assets.has(item.uuid)) {
                  const asset = assets.get(item.uuid);
                  item.content = asset.addRef();
                  task.output.push(item);
                  if (progress.canInvoke) {
                    task.dispatch('progress', ++progress.finish, progress.total, item);
                  }
                  cb();
                  return;
                }
                packManager.load(item, task.options, (err, data) => {
                  if (err) {
                    if (!task.isFinished) {
                      if (!cclegacy.assetManager.force || firstTask) {
                        error(err.message, err.stack);
                        progress.canInvoke = false;
                        done(err);
                      } else {
                        task.output.push(item);
                        if (progress.canInvoke) {
                          task.dispatch('progress', ++progress.finish, progress.total, item);
                        }
                      }
                    }
                  } else if (!task.isFinished) {
                    item.file = data;
                    task.output.push(item);
                    if (!item.isNative) {
                      exclude[item.uuid] = true;
                      getDepends(item.uuid, data, exclude, depends, item.config);
                      progress.total = total + depends.length;
                    }
                    if (progress.canInvoke) {
                      task.dispatch('progress', ++progress.finish, progress.total, item);
                    }
                  }
                  cb();
                });
              }, () => {
                if (task.isFinished) {
                  clear(task);
                  task.dispatch('error');
                  return;
                }
                if (depends.length > 0) {
                  const subTask = Task.create({
                    input: depends,
                    progress,
                    options,
                    onProgress: task.onProgress,
                    onError: Task.prototype.recycle,
                    onComplete: err => {
                      if (!err) {
                        task.output.push(...subTask.output);
                        subTask.recycle();
                      }
                      if (firstTask) {
                        decreaseRef(task);
                      }
                      done(err);
                    }
                  });
                  fetchPipeline.async(subTask);
                  return;
                }
                if (firstTask) {
                  decreaseRef(task);
                }
                done();
              });
            }
            function decreaseRef(task) {
              const output = task.output;
              for (let i = 0, l = output.length; i < l; i++) {
                if (output[i].content) {
                  output[i].content.decRef(false);
                }
              }
            }

            class SAXParser {
              constructor() {
                this._parser = null;
                if (globalThis.DOMParser) {
                  this._parser = new DOMParser();
                }
              }
              parse(xmlTxt) {
                return this._parseXML(xmlTxt);
              }
              _parseXML(textxml) {
                if (this._parser) {
                  return this._parser.parseFromString(textxml, 'text/xml');
                }
                throw new Error('Dom parser is not supported in this platform!');
              }
            } exports("S", SAXParser);
            class PlistParser extends SAXParser {
              parse(xmlTxt) {
                const xmlDoc = this._parseXML(xmlTxt);
                const plist = xmlDoc.documentElement;
                if (plist.tagName !== 'plist') {
                  warnID(5100);
                  return {};
                }
                let node = null;
                for (let i = 0, len = plist.childNodes.length; i < len; i++) {
                  node = plist.childNodes[i];
                  if (node.nodeType === 1) {
                    break;
                  }
                }
                return this._parseNode(node);
              }
              _parseNode(node) {
                let data = null;
                const tagName = node.tagName;
                if (tagName === 'dict') {
                  data = this._parseDict(node);
                } else if (tagName === 'array') {
                  data = this._parseArray(node);
                } else if (tagName === 'string') {
                  if (node.childNodes.length === 1) {
                    data = node.firstChild.nodeValue;
                  } else {
                    data = '';
                    for (let i = 0; i < node.childNodes.length; i++) {
                      data += node.childNodes[i].nodeValue;
                    }
                  }
                } else if (tagName === 'false') {
                  data = false;
                } else if (tagName === 'true') {
                  data = true;
                } else if (tagName === 'real') {
                  data = parseFloat(node.firstChild.nodeValue);
                } else if (tagName === 'integer') {
                  data = parseInt(node.firstChild.nodeValue, 10);
                }
                return data;
              }
              _parseArray(node) {
                const data = [];
                for (let i = 0, len = node.childNodes.length; i < len; i++) {
                  const child = node.childNodes[i];
                  if (child.nodeType !== 1) {
                    continue;
                  }
                  data.push(this._parseNode(child));
                }
                return data;
              }
              _parseDict(node) {
                const data = {};
                let key = '';
                for (let i = 0, len = node.childNodes.length; i < len; i++) {
                  const child = node.childNodes[i];
                  if (child.nodeType !== 1) {
                    continue;
                  }
                  if (child.tagName === 'key') {
                    key = child.firstChild.nodeValue;
                  } else {
                    data[key] = this._parseNode(child);
                  }
                }
                return data;
              }
            }
            const plistParser = new PlistParser();

            class Parser {
              static get instance() {
                if (!this._instance) {
                  this._instance = new Parser();
                }
                return this._instance;
              }
              constructor() {
                this._parsing = new Cache();
                this._parsers = {
                  '.png': this.parseImage,
                  '.jpg': this.parseImage,
                  '.bmp': this.parseImage,
                  '.jpeg': this.parseImage,
                  '.gif': this.parseImage,
                  '.ico': this.parseImage,
                  '.tiff': this.parseImage,
                  '.webp': this.parseImage,
                  '.image': this.parseImage,
                  '.pvr': this.parsePVRTex,
                  '.pkm': this.parsePKMTex,
                  '.astc': this.parseASTCTex,
                  '.plist': this.parsePlist,
                  import: this.parseImport,
                  '.ccon': this.parseImport,
                  '.cconb': this.parseImport
                };
              }
              parseImage(file, options, onComplete) {
                if (file instanceof HTMLImageElement) {
                  onComplete(null, file);
                  return;
                }
                createImageBitmap(file, {
                  premultiplyAlpha: 'none'
                }).then(result => {
                  onComplete(null, result);
                }, err => {
                  onComplete(err, null);
                });
              }
              parsePVRTex(file, options, onComplete) {
                let err = null;
                let out = null;
                try {
                  out = ImageAsset$1.parseCompressedTextures(file, 0);
                } catch (e) {
                  err = e;
                  warn(err);
                }
                onComplete(err, out);
              }
              parsePKMTex(file, options, onComplete) {
                let err = null;
                let out = null;
                try {
                  out = ImageAsset$1.parseCompressedTextures(file, 1);
                } catch (e) {
                  err = e;
                  warn(err);
                }
                onComplete(err, out);
              }
              parseASTCTex(file, options, onComplete) {
                let err = null;
                let out = null;
                try {
                  out = ImageAsset$1.parseCompressedTextures(file, 2);
                } catch (e) {
                  err = e;
                  warn(err);
                }
                onComplete(err, out);
              }
              parsePlist(file, options, onComplete) {
                let err = null;
                const result = plistParser.parse(file);
                if (!result) {
                  err = new Error('parse failed');
                }
                onComplete(err, result);
              }
              parseImport(file, options, onComplete) {
                if (!file) {
                  onComplete(new Error(getError(3702, options.__uuid__)));
                  return;
                }
                let result = null;
                let err = null;
                try {
                  result = deserializeAsset(file, options);
                } catch (e) {
                  err = e;
                }
                onComplete(err, result);
              }
              init() {
                this._parsing.clear();
              }
              register(type, handler) {
                if (typeof type === 'object') {
                  mixin(this._parsers, type);
                } else {
                  this._parsers[type] = handler;
                }
              }
              parse(id, file, type, options, onComplete) {
                const parsedAsset = parsed.get(id);
                if (parsedAsset) {
                  onComplete(null, parsedAsset);
                  return;
                }
                const parsing = this._parsing.get(id);
                if (parsing) {
                  parsing.push(onComplete);
                  return;
                }
                const parseHandler = this._parsers[type];
                if (!parseHandler) {
                  onComplete(null, file);
                  return;
                }
                this._parsing.add(id, [onComplete]);
                parseHandler(file, options, (err, data) => {
                  if (err) {
                    files.remove(id);
                  } else if (!isScene(data)) {
                    parsed.add(id, data);
                  }
                  const callbacks = this._parsing.remove(id);
                  for (let i = 0, l = callbacks.length; i < l; i++) {
                    callbacks[i](err, data);
                  }
                });
              }
            }
            Parser._instance = undefined;
            var parser = exports("e", Parser.instance);

            function load(task, done) {
              let firstTask = false;
              if (!task.progress) {
                task.progress = {
                  finish: 0,
                  total: task.input.length,
                  canInvoke: true
                };
                firstTask = true;
              }
              const {
                options,
                progress
              } = task;
              options.__exclude__ = options.__exclude__ || Object.create(null);
              task.output = [];
              forEach(task.input, (item, cb) => {
                const subTask = Task.create({
                  input: item,
                  onProgress: task.onProgress,
                  options,
                  progress,
                  onComplete: (err, result) => {
                    if (err && !task.isFinished) {
                      if (!cclegacy.assetManager.force || firstTask) {
                        progress.canInvoke = false;
                        done(err);
                      } else if (progress.canInvoke) {
                        task.dispatch('progress', ++progress.finish, progress.total, item);
                      }
                    }
                    task.output.push(result);
                    subTask.recycle();
                    cb(null);
                  }
                });
                loadOneAssetPipeline.async(subTask);
              }, () => {
                options.__exclude__ = null;
                if (task.isFinished) {
                  clear(task);
                  task.dispatch('error');
                  return;
                }
                gatherAsset(task);
                clear(task);
                done();
              });
            }
            const loadOneAssetPipeline = new Pipeline('loadOneAsset', [function fetch(task, done) {
              const item = task.output = task.input;
              const {
                options,
                isNative,
                uuid,
                file
              } = item;
              const {
                reloadAsset
              } = options;
              if (file || !reloadAsset && !isNative && assets.has(uuid)) {
                done();
                return;
              }
              packManager.load(item, task.options, (err, data) => {
                item.file = data;
                done(err);
              });
            }, function parse(task, done) {
              const item = task.output = task.input;
              const progress = task.progress;
              const exclude = task.options.__exclude__;
              const {
                id,
                file,
                options
              } = item;
              if (item.isNative) {
                parser.parse(id, file, item.ext, options, (err, asset) => {
                  if (err) {
                    done(err);
                    return;
                  }
                  item.content = asset;
                  if (progress.canInvoke) {
                    task.dispatch('progress', ++progress.finish, progress.total, item);
                  }
                  files.remove(id);
                  parsed.remove(id);
                  done();
                });
              } else {
                const {
                  uuid
                } = item;
                if (uuid in exclude) {
                  const {
                    finish,
                    content,
                    err,
                    callbacks
                  } = exclude[uuid];
                  if (progress.canInvoke) {
                    task.dispatch('progress', ++progress.finish, progress.total, item);
                  }
                  if (finish || checkCircleReference(uuid, uuid, exclude)) {
                    if (content) {
                      content.addRef();
                    }
                    item.content = content;
                    done(err);
                  } else {
                    callbacks.push({
                      done,
                      item
                    });
                  }
                } else if (!options.reloadAsset && assets.has(uuid)) {
                  const asset = assets.get(uuid);
                  item.content = asset.addRef();
                  if (progress.canInvoke) {
                    task.dispatch('progress', ++progress.finish, progress.total, item);
                  }
                  done();
                } else {
                  options.__uuid__ = uuid;
                  parser.parse(id, file, 'import', options, (err, asset) => {
                    if (err) {
                      done(err);
                      return;
                    }
                    loadDepends(task, asset, done);
                  });
                }
              }
            }]);
            function loadDepends(task, asset, done) {
              const {
                input: item,
                progress
              } = task;
              const {
                uuid,
                id,
                options,
                config
              } = item;
              const {
                cacheAsset
              } = options;
              const depends = [];
              if (asset.addRef) {
                asset.addRef();
              }
              getDepends(uuid, asset, Object.create(null), depends, config);
              if (progress.canInvoke) {
                task.dispatch('progress', ++progress.finish, progress.total += depends.length, item);
              }
              const repeatItem = task.options.__exclude__[uuid] = {
                content: asset,
                finish: false,
                callbacks: [{
                  done,
                  item
                }]
              };
              const subTask = Task.create({
                input: depends,
                options: task.options,
                onProgress: task.onProgress,
                onError: Task.prototype.recycle,
                progress,
                onComplete: err => {
                  if (asset.decRef) {
                    asset.decRef(false);
                  }
                  repeatItem.finish = true;
                  repeatItem.err = err;
                  if (!err) {
                    const output = Array.isArray(subTask.output) ? subTask.output : [subTask.output];
                    const map = Object.create(null);
                    for (const dependAsset of output) {
                      if (!dependAsset) {
                        continue;
                      }
                      map[dependAsset instanceof Asset ? `${dependAsset._uuid}@import` : `${uuid}@native`] = dependAsset;
                    }
                    setProperties(uuid, asset, map);
                    try {
                      if (typeof asset.onLoaded === 'function' && !onLoadedInvokedMap.has(asset) && !nativeDependMap.has(asset)) {
                        asset.onLoaded();
                        onLoadedInvokedMap.add(asset);
                      }
                    } catch (e) {
                      errorID(16352, uuid, e.message, e.stack);
                      {
                        if (asset instanceof Asset) {
                          asset.initDefault();
                        } else {
                          cclegacy.SceneAsset.prototype.initDefault.call(asset);
                        }
                      }
                    }
                    files.remove(id);
                    parsed.remove(id);
                    if (asset.validate && !asset.validate()) {
                      error(`The asset ${uuid} is invalid for some reason and will be reverted to default asset, please check it out!`);
                      asset.initDefault();
                    }
                    cache(uuid, asset, cacheAsset);
                    subTask.recycle();
                  }
                  const callbacks = repeatItem.callbacks;
                  for (let i = 0, l = callbacks.length; i < l; i++) {
                    const cb = callbacks[i];
                    if (asset.addRef) {
                      asset.addRef();
                    }
                    cb.item.content = asset;
                    cb.done(err);
                  }
                  callbacks.length = 0;
                }
              });
              pipeline.async(subTask);
            }

            function preprocess(task, done) {
              const options = task.options;
              const subOptions = Object.create(null);
              const leftOptions = Object.create(null);
              for (const op in options) {
                switch (op) {
                  case RequestType.PATH:
                  case RequestType.UUID:
                  case RequestType.DIR:
                  case RequestType.SCENE:
                  case RequestType.URL:
                    break;
                  case '__requestType__':
                  case '__isNative__':
                  case 'ext':
                  case 'type':
                  case '__nativeName__':
                  case 'audioLoadMode':
                  case 'bundle':
                    subOptions[op] = options[op];
                    break;
                  case '__exclude__':
                  case '__outputAsArray__':
                    leftOptions[op] = options[op];
                    break;
                  default:
                    subOptions[op] = options[op];
                    leftOptions[op] = options[op];
                    break;
                }
              }
              task.options = leftOptions;
              const subTask = Task.create({
                input: task.input,
                options: subOptions
              });
              let err = null;
              try {
                task.output = task.source = transformPipeline.sync(subTask);
              } catch (e) {
                err = e;
                for (let i = 0, l = subTask.output.length; i < l; i++) {
                  subTask.output[i].recycle();
                }
              }
              subTask.recycle();
              done(err);
            }

            class RequestItem {
              constructor() {
                this.uuid = '';
                this.overrideUuid = '';
                this.url = '';
                this.ext = '.json';
                this.content = null;
                this.file = null;
                this.info = null;
                this.config = null;
                this.isNative = false;
                this.options = Object.create(null);
                this._id = '';
              }
              get id() {
                if (!this._id) {
                  this._id = `${this.overrideUuid || this.uuid}@${this.isNative ? 'native' : 'import'}`;
                }
                return this._id;
              }
              static create() {
                let out;
                if (RequestItem._deadPool.length !== 0) {
                  out = RequestItem._deadPool.pop();
                } else {
                  out = new RequestItem();
                }
                return out;
              }
              recycle() {
                if (RequestItem._deadPool.length === RequestItem.MAX_DEAD_NUM) {
                  return;
                }
                this._id = '';
                this.uuid = '';
                this.overrideUuid = '';
                this.url = '';
                this.ext = '.json';
                this.content = null;
                this.file = null;
                this.info = null;
                this.config = null;
                this.isNative = false;
                this.options = Object.create(null);
                RequestItem._deadPool.push(this);
              }
            }
            RequestItem.MAX_DEAD_NUM = 500;
            RequestItem._deadPool = [];

            const infos = [];
            function parse(task) {
              var _info2;
              const options = task.options;
              const input = Array.isArray(task.input) ? task.input : [task.input];
              task.output = [];
              for (let i = 0; i < input.length; i++) {
                let item = input[i];
                let out = RequestItem.create();
                let config = null;
                let info = null;
                if (typeof item === 'string') {
                  item = Object.create(null);
                  item[options.__requestType__ || RequestType.UUID] = input[i];
                }
                if (typeof item === 'object') {
                  addon(item, options);
                  if (item.preset) {
                    addon(item, presets[item.preset]);
                  }
                  for (const key in item) {
                    switch (key) {
                      case RequestType.UUID:
                        {
                          var _info;
                          const uuid = out.uuid = decodeUuid(item.uuid);
                          if (!item.bundle) {
                            const bundle = bundles.find(bundle => !!bundle.getAssetInfo(uuid));
                            item.bundle = bundle && bundle.name;
                          }
                          if (bundles.has(item.bundle)) {
                            config = bundles.get(item.bundle).config;
                            info = config.getAssetInfo(uuid);
                            if (info && info.redirect) {
                              if (!bundles.has(info.redirect)) {
                                throw new Error(`Please load bundle ${info.redirect} first`);
                              }
                              config = bundles.get(info.redirect).config;
                              info = config.getAssetInfo(uuid);
                            }
                            out.config = config;
                            out.info = info;
                          }
                          out.ext = item.ext || ((_info = info) == null ? undefined : _info.extension) || '.json';
                          break;
                        }
                      case '__requestType__':
                      case 'ext':
                      case 'bundle':
                      case 'preset':
                      case 'type':
                        break;
                      case RequestType.DIR:
                        if (bundles.has(item.bundle)) {
                          bundles.get(item.bundle).config.getDirWithPath(item.dir, item.type, infos);
                          for (const assetInfo of infos) {
                            input.push({
                              uuid: assetInfo.uuid,
                              __isNative__: false,
                              ext: assetInfo.extension || '.json',
                              bundle: item.bundle
                            });
                          }
                          infos.length = 0;
                        }
                        out.recycle();
                        out = null;
                        break;
                      case RequestType.PATH:
                        if (bundles.has(item.bundle)) {
                          config = bundles.get(item.bundle).config;
                          info = config.getInfoWithPath(item.path, item.type);
                          if (info && info.redirect) {
                            if (!bundles.has(info.redirect)) {
                              throw new Error(`you need to load bundle ${info.redirect} first`);
                            }
                            config = bundles.get(info.redirect).config;
                            info = config.getAssetInfo(info.uuid);
                          }
                          if (!info) {
                            out.recycle();
                            throw new Error(`Bundle ${item.bundle} doesn't contain ${item.path}`);
                          }
                          out.config = config;
                          out.uuid = info.uuid;
                          out.info = info;
                        }
                        out.ext = item.ext || ((_info2 = info) == null ? undefined : _info2.extension) || '.json';
                        break;
                      case RequestType.SCENE:
                        if (!item.bundle) {
                          const bundle = bundles.find(bundle => !!bundle.getSceneInfo(item.scene));
                          item.bundle = bundle && bundle.name;
                        }
                        if (bundles.has(item.bundle)) {
                          config = bundles.get(item.bundle).config;
                          info = config.getSceneInfo(item.scene);
                          if (info && info.redirect) {
                            if (!bundles.has(info.redirect)) {
                              throw new Error(`you need to load bundle ${info.redirect} first`);
                            }
                            config = bundles.get(info.redirect).config;
                            info = config.getAssetInfo(info.uuid);
                          }
                          if (!info) {
                            out.recycle();
                            throw new Error(`Bundle ${config.name} doesn't contain scene ${item.scene}`);
                          }
                          out.config = config;
                          out.uuid = info.uuid;
                          out.info = info;
                        }
                        break;
                      case '__isNative__':
                        out.isNative = item.__isNative__;
                        break;
                      case RequestType.URL:
                        out.url = item.url;
                        out.uuid = item.uuid || item.url;
                        out.ext = item.ext || extname(item.url);
                        out.isNative = item.__isNative__ !== undefined ? item.__isNative__ : true;
                        break;
                      default:
                        out.options[key] = item[key];
                    }
                    if (!out) {
                      break;
                    }
                  }
                }
                if (!out) {
                  continue;
                }
                task.output.push(out);
                if (!out.uuid && !out.url) {
                  throw new Error(`Can not parse this input:${JSON.stringify(item)}`);
                }
              }
              return null;
            }
            function replaceOverrideAsset(task) {
              const input = task.output = task.input;
              for (let i = 0; i < input.length; i++) {
                const item = input[i];
                if (assetsOverrideMap.has(item.uuid)) {
                  const uuid = assetsOverrideMap.get(item.uuid);
                  {
                    item.overrideUuid = uuid;
                    item.ext = item.isNative ? item.ext : '.json';
                    continue;
                  }
                }
              }
            }
            function combine(task) {
              const input = task.output = task.input;
              for (let i = 0; i < input.length; i++) {
                const item = input[i];
                if (item.url) {
                  continue;
                }
                let url = '';
                let base = '';
                const config = item.config;
                if (item.isNative) {
                  base = config && config.nativeBase ? config.base + config.nativeBase : cclegacy.assetManager.generalNativeBase;
                } else {
                  base = config && config.importBase ? config.base + config.importBase : cclegacy.assetManager.generalImportBase;
                }
                const uuid = item.overrideUuid || item.uuid;
                let ver = '';
                if (item.info) {
                  if (item.isNative) {
                    ver = item.info.nativeVer ? `.${item.info.nativeVer}` : '';
                  } else {
                    ver = item.info.ver ? `.${item.info.ver}` : '';
                  }
                }
                if (item.ext === '.ttf') {
                  url = `${base}/${uuid.slice(0, 2)}/${uuid}${ver}/${item.options.__nativeName__}`;
                } else {
                  url = `${base}/${uuid.slice(0, 2)}/${uuid}${ver}${item.ext}`;
                }
                item.url = url;
              }
              return null;
            }

            const querySettings = settings.querySettings.bind(settings);
            const SETTINGS_CATEGORY_ASSETS = SettingsCategory.ASSETS;
            const EVENT_ASSET_MISSING = 'asset-missing';
            class AssetManager {
              static get instance() {
                if (!this._instance) {
                  this._instance = new AssetManager();
                }
                return this._instance;
              }
              constructor() {
                this.pipeline = pipeline.append(preprocess).append(load);
                this.fetchPipeline = fetchPipeline.append(preprocess).append(fetch);
                this.transformPipeline = transformPipeline.append(parse).append(replaceOverrideAsset).append(combine);
                this.bundles = bundles;
                this.assets = assets;
                this.assetsOverrideMap = assetsOverrideMap;
                this.generalImportBase = '';
                this.generalNativeBase = '';
                this.dependUtil = dependUtil;
                this.force = PREVIEW;
                this.allowImageBitmap = false;
                this.utils = helper;
                this.downloader = downloader$1;
                this.parser = parser;
                this.packManager = packManager;
                this.cacheAsset = true;
                this.cacheManager = null;
                this.presets = presets;
                this.factory = factory;
                this.preprocessPipe = preprocess;
                this.fetchPipe = fetch;
                this.loadPipe = load;
                this.references = references;
                this._releaseManager = releaseManager;
                this._files = files;
                this._parsed = parsed;
                this._parsePipeline = new Pipeline('parse existing json', [this.loadPipe]);
                this._projectBundles = [];
                this._eventTarget = new EventTarget();
              }
              get files() {
                return this._files;
              }
              getReleaseManager() {
                return this._releaseManager;
              }
              get main() {
                return bundles.get(BuiltinBundleName.MAIN) || null;
              }
              get resources() {
                return bundles.get(BuiltinBundleName.RESOURCES) || null;
              }
              onAssetMissing(func, target) {
                this._eventTarget.on(EVENT_ASSET_MISSING, func, target);
              }
              offAssetMissing(func, target) {
                this._eventTarget.off(EVENT_ASSET_MISSING, func, target);
              }
              dispatchAssetMissing(parentAsset, owner, propName, uuid) {
                this._eventTarget.emit(EVENT_ASSET_MISSING, parentAsset, owner, propName, uuid);
              }
              init(options = {}) {
                const server = options.server || querySettings(SETTINGS_CATEGORY_ASSETS, 'server') || '';
                const bundleVers = options.bundleVers || querySettings(SETTINGS_CATEGORY_ASSETS, 'bundleVers') || {};
                const remoteBundles = options.remoteBundles || querySettings(SETTINGS_CATEGORY_ASSETS, 'remoteBundles') || [];
                const downloadMaxConcurrency = options.downloadMaxConcurrency || querySettings(SETTINGS_CATEGORY_ASSETS, 'downloadMaxConcurrency');
                if (downloadMaxConcurrency && downloadMaxConcurrency > 0) {
                  this.downloader.maxConcurrency = downloadMaxConcurrency;
                }
                this._files.clear();
                this._parsed.clear();
                this._releaseManager.init();
                this.assets.clear();
                this.bundles.clear();
                this.packManager.init();
                this.downloader.init(server, bundleVers, remoteBundles);
                this.parser.init();
                this.dependUtil.init();
                let importBase = options.importBase || querySettings(SETTINGS_CATEGORY_ASSETS, 'importBase') || '';
                if (importBase && importBase.endsWith('/')) {
                  importBase = importBase.substring(0, importBase.length - 1);
                }
                let nativeBase = options.nativeBase || querySettings(SETTINGS_CATEGORY_ASSETS, 'nativeBase') || '';
                if (nativeBase && nativeBase.endsWith('/')) {
                  nativeBase = nativeBase.substring(0, nativeBase.length - 1);
                }
                this.generalImportBase = importBase;
                this.generalNativeBase = nativeBase;
                this._projectBundles = querySettings(SETTINGS_CATEGORY_ASSETS, 'projectBundles') || [];
                const assetsOverride = querySettings(SETTINGS_CATEGORY_ASSETS, 'assetsOverrides') || {};
                for (const key in assetsOverride) {
                  this.assetsOverrideMap.set(key, assetsOverride[key]);
                }
              }
              getBundle(name) {
                return bundles.get(name) || null;
              }
              removeBundle(bundle) {
                bundle._destroy();
                bundles.remove(bundle.name);
              }
              loadAny(requests, options, onProgress, onComplete) {
                const {
                  options: opts,
                  onProgress: onProg,
                  onComplete: onComp
                } = parseParameters(options, onProgress, onComplete);
                opts.preset = opts.preset || 'default';
                requests = Array.isArray(requests) ? requests.slice() : requests;
                const task = Task.create({
                  input: requests,
                  onProgress: onProg,
                  onComplete: asyncify(onComp),
                  options: opts
                });
                pipeline.async(task);
              }
              preloadAny(requests, options, onProgress, onComplete) {
                const {
                  options: opts,
                  onProgress: onProg,
                  onComplete: onComp
                } = parseParameters(options, onProgress, onComplete);
                opts.preset = opts.preset || 'preload';
                requests = Array.isArray(requests) ? requests.slice() : requests;
                const task = Task.create({
                  input: requests,
                  onProgress: onProg,
                  onComplete: asyncify(onComp),
                  options: opts
                });
                fetchPipeline.async(task);
              }
              loadRemote(url, options, onComplete) {
                const {
                  options: opts,
                  onComplete: onComp
                } = parseParameters(options, undefined, onComplete);
                if (!opts.reloadAsset && this.assets.has(url)) {
                  asyncify(onComp)(null, this.assets.get(url));
                  return;
                }
                opts.__isNative__ = true;
                opts.preset = opts.preset || 'remote';
                this.loadAny({
                  url
                }, opts, null, (err, data) => {
                  if (err) {
                    error(err.message, err.stack);
                    if (onComp) {
                      onComp(err, data);
                    }
                  } else {
                    factory.create(url, data, opts.ext || extname(url), opts, (p1, p2) => {
                      if (onComp) {
                        onComp(p1, p2);
                      }
                    });
                  }
                });
              }
              loadBundle(nameOrUrl, options, onComplete) {
                const {
                  options: opts,
                  onComplete: onComp
                } = parseParameters(options, undefined, onComplete);
                const bundleName = basename(nameOrUrl);
                if (this.bundles.has(bundleName)) {
                  asyncify(onComp)(null, this.getBundle(bundleName));
                  return;
                }
                opts.preset = opts.preset || 'bundle';
                opts.ext = 'bundle';
                opts.__isNative__ = true;
                this.loadAny({
                  url: nameOrUrl
                }, opts, null, (err, data) => {
                  if (err) {
                    error(err.message, err.stack);
                    if (onComp) {
                      onComp(err, data);
                    }
                  } else {
                    factory.create(nameOrUrl, data, 'bundle', opts, (p1, p2) => {
                      if (onComp) {
                        onComp(p1, p2);
                      }
                    });
                  }
                });
              }
              releaseAsset(asset) {
                releaseManager.tryRelease(asset, true);
              }
              releaseUnusedAssets() {
                assets.forEach(asset => {
                  releaseManager.tryRelease(asset);
                });
              }
              releaseAll() {
                assets.forEach(asset => {
                  releaseManager.tryRelease(asset, true);
                });
              }
              loadWithJson(json, options, onProgress, onComplete) {
                const {
                  options: opts,
                  onProgress: onProg,
                  onComplete: onComp
                } = parseParameters(options, onProgress, onComplete);
                const item = RequestItem.create();
                item.isNative = false;
                item.uuid = opts.assetId || `${new Date().getTime()}${Math.random()}`;
                item.file = json;
                item.ext = '.json';
                const task = Task.create({
                  input: [item],
                  onProgress: onProg,
                  options: opts,
                  onComplete: asyncify((err, data) => {
                    if (!err) {
                      if (!opts.assetId) {
                        data._uuid = '';
                      }
                    }
                    if (onComp) {
                      onComp(err, data);
                    }
                  })
                });
                this._parsePipeline.async(task);
              }
            } exports("A", AssetManager);
            AssetManager._instance = undefined;
            AssetManager.Pipeline = Pipeline;
            AssetManager.Task = Task;
            AssetManager.Cache = Cache;
            AssetManager.RequestItem = RequestItem;
            AssetManager.Bundle = Bundle;
            AssetManager.BuiltinBundleName = BuiltinBundleName;
            AssetManager.CacheManager = CacheManager;
            AssetManager.Downloader = Downloader;
            AssetManager.Parser = Parser;
            AssetManager.DependUtil = DependUtil;
            const assetManager = exports("a", cclegacy.assetManager = AssetManager.instance);
            cclegacy.AssetManager = AssetManager;

            const Texture2D = jsb.Texture2D;
            const ImageAsset = jsb.ImageAsset;
            const BuiltinResMgr = jsb.BuiltinResMgr;
            const builtinResMgrProto = BuiltinResMgr.prototype;
            builtinResMgrProto.init = function () {
              this._resources = {};
              this._materialsToBeCompiled = [];
              const resources = this._resources;
              const len = 2;
              const numChannels = 4;
              const blackValueView = new Uint8Array(len * len * numChannels);
              for (let i = 0; i < len * len; i++) {
                const offset = i * numChannels;
                blackValueView[offset] = 0;
                blackValueView[offset + 1] = 0;
                blackValueView[offset + 2] = 0;
                blackValueView[offset + 3] = 255;
              }
              const blackMemImageSource = {
                width: len,
                height: len,
                _data: blackValueView,
                _compressed: false,
                format: PixelFormat.RGBA8888
              };
              const imgAsset = new ImageAsset(blackMemImageSource);
              const blackTexture = new Texture2D();
              blackTexture._uuid = 'black-texture';
              blackTexture.image = imgAsset;
              resources[blackTexture._uuid] = blackTexture;
              if (cclegacy.SpriteFrame) {
                const spriteFrame = new cclegacy.SpriteFrame();
                const image = imgAsset;
                const texture = new Texture2D();
                texture.image = image;
                spriteFrame.texture = texture;
                spriteFrame._uuid = 'default-spriteframe';
                resources[spriteFrame._uuid] = spriteFrame;
              }
              this.initBuiltinRes();
            };
            builtinResMgrProto.get = function (uuid) {
              const res = this._resources[uuid];
              return res || this.getAsset(uuid);
            };
            builtinResMgrProto.compileBuiltinMaterial = function () {
              for (let i = 0; i < this._materialsToBeCompiled.length; ++i) {
                const mat = this._materialsToBeCompiled[i];
                for (let j = 0; j < mat.passes.length; ++j) {
                  mat.passes[j].tryCompile();
                }
              }
              this._materialsToBeCompiled.length = 0;
            };
            builtinResMgrProto.loadBuiltinAssets = function () {
              const builtinAssets = settings.querySettings(Settings.Category.ENGINE, 'builtinAssets');
              if (!builtinAssets) return Promise.resolve();
              const resources = this._resources;
              return new Promise((resolve, reject) => {
                assetManager.loadBundle(BuiltinBundleName.INTERNAL, (err, bundle) => {
                  if (err) {
                    reject(err);
                    return;
                  }
                  assetManager.loadAny(builtinAssets, (err, assets) => {
                    if (err) {
                      reject(err);
                    } else {
                      assets.forEach(asset => {
                        resources[asset.name] = asset;
                        asset.nativeUrl;
                        releaseManager.addIgnoredAsset(asset);
                        this.addAsset(asset.name, asset);
                        if (asset instanceof cclegacy.Material) {
                          this._materialsToBeCompiled.push(asset);
                        }
                      });
                      resolve();
                    }
                  });
                });
              });
            };
            const builtinResMgr = exports("b", cclegacy.builtinResMgr = BuiltinResMgr.getInstance());

        })
    };
}));
