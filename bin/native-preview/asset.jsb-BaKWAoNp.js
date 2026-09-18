System.register(['./index-DuJlV67f.js', './global-exports-h5aS7I8G.js', './system-info-DPlhJ1GK.js', './decorators-slbsje9p.js'], (function (exports) {
    'use strict';
    var cclegacy, systemInfo, OS, createMap, warnID, BASE64_VALUES, error, CallbacksInvoker, patch_cc_Asset;
    return {
        setters: [null, function (module) {
            cclegacy = module.c;
        }, function (module) {
            systemInfo = module.Y;
            OS = module.R;
            createMap = module.o;
            warnID = module.w;
            BASE64_VALUES = module.af;
            error = module.N;
            CallbacksInvoker = module.ad;
        }, function (module) {
            patch_cc_Asset = module.z;
        }],
        execute: (function () {

            exports({
                F: syncNodeValues,
                _: _normalize,
                c: changeExtname,
                d: dirname,
                e: extname,
                g: getUuidFromURL,
                h: basename,
                i: changeBasename,
                j: join,
                k: getSeperator,
                m: mainFileName,
                n: applyMixins,
                o: normalize,
                q: decodeUuid,
                r: isScene,
                s: stripSep,
                t: transform,
                u: updateChildrenForDeserialize
            });

            const EXTNAME_RE = /(\.[^./?\\]*)(\?.*)?$/;
            const DIRNAME_RE = /((.*)(\/|\\|\\\\))?(.*?\..*$)?/;
            const NORMALIZE_RE = /[^./]+\/\.\.\//;
            function join(...segments) {
              let result = '';
              segments.forEach(segment => {
                result = (result + (result === '' ? '' : '/') + segment).replace(/(\/|\\\\)$/, '');
              });
              return result;
            }
            function extname(path) {
              const temp = EXTNAME_RE.exec(path);
              return temp ? temp[1] : '';
            }
            function mainFileName(fileName) {
              if (fileName) {
                const idx = fileName.lastIndexOf('.');
                if (idx !== -1) {
                  return fileName.substring(0, idx);
                }
              }
              return fileName;
            }
            function basename(path, extName) {
              const index = path.indexOf('?');
              if (index > 0) {
                path = path.substring(0, index);
              }
              const reg = /(\/|\\)([^/\\]+)$/g;
              const result = reg.exec(path.replace(/(\/|\\)$/, ''));
              if (!result) {
                return path;
              }
              const baseName = result[2];
              if (extName && path.substring(path.length - extName.length).toLowerCase() === extName.toLowerCase()) {
                return baseName.substring(0, baseName.length - extName.length);
              }
              return baseName;
            }
            function dirname(path) {
              const temp = DIRNAME_RE.exec(path);
              return temp ? temp[2] : '';
            }
            function changeExtname(path, extName) {
              extName = extName || '';
              let index = path.indexOf('?');
              let tempStr = '';
              if (index > 0) {
                tempStr = path.substring(index);
                path = path.substring(0, index);
              }
              index = path.lastIndexOf('.');
              if (index < 0) {
                return path + extName + tempStr;
              }
              return path.substring(0, index) + extName + tempStr;
            }
            function changeBasename(path, newBaseName, keepExt) {
              if (newBaseName.indexOf('.') === 0) {
                return changeExtname(path, newBaseName);
              }
              let index = path.indexOf('?');
              let tempStr = '';
              const ext = keepExt ? extname(path) : '';
              if (index > 0) {
                tempStr = path.substring(index);
                path = path.substring(0, index);
              }
              index = path.lastIndexOf('/');
              index = index <= 0 ? 0 : index + 1;
              return path.substring(0, index) + newBaseName + ext + tempStr;
            }
            function _normalize(url) {
              let oldUrl = url = String(url);
              do {
                oldUrl = url;
                url = url.replace(NORMALIZE_RE, '');
              } while (oldUrl.length !== url.length);
              return url;
            }
            function stripSep(path) {
              return path.replace(/[/\\]$/, '');
            }
            function getSeperator() {
              return systemInfo.os === OS.WINDOWS ? '\\' : '/';
            }

            var path = /*#__PURE__*/Object.freeze({
                __proto__: null,
                _normalize: _normalize,
                basename: basename,
                changeBasename: changeBasename,
                changeExtname: changeExtname,
                dirname: dirname,
                extname: extname,
                getSeperator: getSeperator,
                join: join,
                mainFileName: mainFileName,
                stripSep: stripSep
            });
            exports("l", path);

            function applyMixins(derivedCtor, baseCtors) {
              baseCtors.forEach(baseCtor => {
                Object.getOwnPropertyNames(baseCtor.prototype).forEach(name => {
                  if (name !== 'constructor') {
                    Object.defineProperty(derivedCtor.prototype, name, Object.getOwnPropertyDescriptor(baseCtor.prototype, name));
                  }
                });
              });
            }

            class Cache {
              get map() {
                return this._map;
              }
              constructor(map) {
                this._map = null;
                this._count = 0;
                if (map) {
                  this._map = map;
                  this._count = Object.keys(map).length;
                } else {
                  this._map = createMap(true);
                  this._count = 0;
                }
              }
              add(key, val) {
                if (!(key in this._map)) {
                  this._count++;
                }
                return this._map[key] = val;
              }
              get(key) {
                return this._map[key];
              }
              has(key) {
                return key in this._map;
              }
              remove(key) {
                const out = this._map[key];
                if (key in this._map) {
                  delete this._map[key];
                  this._count--;
                }
                return out;
              }
              clear() {
                if (this._count !== 0) {
                  this._map = createMap(true);
                  this._count = 0;
                }
              }
              forEach(func) {
                for (const key in this._map) {
                  func(this._map[key], key);
                }
              }
              find(predicate) {
                for (const key in this._map) {
                  if (predicate(this._map[key], key)) {
                    return this._map[key];
                  }
                }
                return null;
              }
              get count() {
                return this._count;
              }
              destroy() {
                this._map = null;
              }
            } exports("C", Cache);

            class Pipeline {
              constructor(name, funcs) {
                this.id = Pipeline._pipelineId++;
                this.name = '';
                this.pipes = [];
                this.name = name;
                for (let i = 0, l = funcs.length; i < l; i++) {
                  this.pipes.push(funcs[i]);
                }
              }
              insert(func, index) {
                if (index > this.pipes.length) {
                  warnID(4921);
                  return this;
                }
                this.pipes.splice(index, 0, func);
                return this;
              }
              append(func) {
                this.pipes.push(func);
                return this;
              }
              remove(index) {
                this.pipes.splice(index, 1);
                return this;
              }
              sync(task) {
                const pipes = this.pipes;
                if (pipes.length === 0) {
                  return null;
                }
                task.isFinished = false;
                for (let i = 0, l = pipes.length; i < l;) {
                  const pipe = pipes[i];
                  const result = pipe(task);
                  if (result) {
                    task.isFinished = true;
                    return result;
                  }
                  i++;
                  if (i !== l) {
                    task.input = task.output;
                    task.output = null;
                  }
                }
                task.isFinished = true;
                return task.output;
              }
              async(task) {
                const pipes = this.pipes;
                if (pipes.length === 0) {
                  return;
                }
                task.isFinished = false;
                this._flow(0, task);
              }
              _flow(index, task) {
                const pipe = this.pipes[index];
                pipe(task, result => {
                  if (result) {
                    task.isFinished = true;
                    task.dispatch('complete', result);
                  } else {
                    index++;
                    if (index < this.pipes.length) {
                      task.input = task.output;
                      task.output = null;
                      this._flow(index, task);
                    } else {
                      task.isFinished = true;
                      task.dispatch('complete', result, task.output);
                    }
                  }
                });
              }
            } exports("P", Pipeline);
            Pipeline._pipelineId = 0;

            const assets = exports("a", new Cache());
            const files = exports("v", new Cache());
            const parsed = exports("w", new Cache());
            const bundles = exports("b", new Cache());
            const pipeline = exports("p", new Pipeline('normal load', []));
            const fetchPipeline = exports("f", new Pipeline('fetch', []));
            const transformPipeline = exports("x", new Pipeline('transform url', []));
            const references = exports("E", null);
            const assetsOverrideMap = exports("z", new Map());
            let RequestType; exports("R", RequestType);
            (function (RequestType) {
              RequestType["UUID"] = "uuid";
              RequestType["PATH"] = "path";
              RequestType["DIR"] = "dir";
              RequestType["URL"] = "url";
              RequestType["SCENE"] = "scene";
            })(RequestType || (exports("R", RequestType = {})));
            const presets = exports("y", {
              default: {
                priority: 0
              },
              preload: {
                maxConcurrency: 6,
                maxRequestsPerFrame: 2,
                priority: -1
              },
              scene: {
                maxConcurrency: 20,
                maxRequestsPerFrame: 20,
                priority: 1
              },
              bundle: {
                maxConcurrency: 20,
                maxRequestsPerFrame: 20,
                priority: 2
              },
              remote: {
                maxRetryCount: 4
              }
            });
            let BuiltinBundleName; exports("B", BuiltinBundleName);
            (function (BuiltinBundleName) {
              BuiltinBundleName["INTERNAL"] = "internal";
              BuiltinBundleName["RESOURCES"] = "resources";
              BuiltinBundleName["MAIN"] = "main";
              BuiltinBundleName["START_SCENE"] = "start-scene";
            })(BuiltinBundleName || (exports("B", BuiltinBundleName = {})));

            class Task {
              static create(options) {
                let out;
                if (Task._deadPool.length !== 0) {
                  out = Task._deadPool.pop();
                  out.set(options);
                } else {
                  out = new Task(options);
                }
                return out;
              }
              get isFinish() {
                return this.isFinished;
              }
              set isFinish(val) {
                this.isFinished = val;
              }
              constructor(options) {
                this.id = Task._taskId++;
                this.onComplete = null;
                this.onProgress = null;
                this.onError = null;
                this.source = null;
                this.output = null;
                this.input = null;
                this.progress = null;
                this.options = null;
                this.isFinished = true;
                this.set(options);
              }
              set(options = Object.create(null)) {
                this.onComplete = options.onComplete || null;
                this.onProgress = options.onProgress || null;
                this.onError = options.onError || null;
                this.source = this.input = options.input;
                this.output = null;
                this.progress = options.progress;
                this.options = options.options || Object.create(null);
              }
              dispatch(event, param1, param2, param3, param4) {
                switch (event) {
                  case 'complete':
                    if (this.onComplete) {
                      this.onComplete(param1, param2);
                    }
                    break;
                  case 'progress':
                    if (this.onProgress) {
                      this.onProgress(param1, param2, param3, param4);
                    }
                    break;
                  case 'error':
                    if (this.onError) {
                      this.onError(param1, param2, param3, param4);
                    }
                    break;
                  default:
                    {
                      const str = `on${event[0].toUpperCase()}${event.substring(1)}`;
                      if (typeof this[str] === 'function') {
                        this[str](param1, param2, param3, param4);
                      }
                      break;
                    }
                }
              }
              recycle() {
                if (Task._deadPool.length === Task.MAX_DEAD_NUM) {
                  return;
                }
                this.onComplete = null;
                this.onProgress = null;
                this.onError = null;
                this.source = this.output = this.input = null;
                this.progress = null;
                this.options = null;
                Task._deadPool.push(this);
              }
            } exports("T", Task);
            Task.MAX_DEAD_NUM = 500;
            Task._taskId = 0;
            Task._deadPool = [];

            const separator = '@';
            const HexChars = '0123456789abcdef'.split('');
            const _t = ['', '', '', ''];
            const UuidTemplate = _t.concat(_t, '-', _t, '-', _t, '-', _t, '-', _t, _t, _t);
            const Indices = UuidTemplate.map((x, i) => x === '-' ? NaN : i).filter(Number.isFinite);
            function decodeUuid(base64) {
              const strs = base64.split(separator);
              const uuid = strs[0];
              if (uuid.length !== 22) {
                return base64;
              }
              UuidTemplate[0] = base64[0];
              UuidTemplate[1] = base64[1];
              for (let i = 2, j = 2; i < 22; i += 2) {
                const lhs = BASE64_VALUES[base64.charCodeAt(i)];
                const rhs = BASE64_VALUES[base64.charCodeAt(i + 1)];
                UuidTemplate[Indices[j++]] = HexChars[lhs >> 2];
                UuidTemplate[Indices[j++]] = HexChars[(lhs & 3) << 2 | rhs >> 4];
                UuidTemplate[Indices[j++]] = HexChars[rhs & 0xF];
              }
              return base64.replace(uuid, UuidTemplate.join(''));
            }

            const _uuidRegex = /.*[/\\][0-9a-fA-F]{2}[/\\]([0-9a-fA-F-@]{8,}).*/;
            function getUuidFromURL(url) {
              const matches = _uuidRegex.exec(url);
              if (matches) {
                return matches[1];
              }
              return '';
            }
            function getUrlWithUuid(uuid, options) {
              options = options || Object.create(null);
              options.__isNative__ = options.isNative;
              if (options.nativeExt) {
                options.ext = options.nativeExt;
              }
              const bundle = bundles.find(b => !!b.getAssetInfo(uuid));
              if (bundle) {
                options.bundle = bundle.name;
              }
              return transform(uuid, options);
            }
            function isScene(asset) {
              return !!asset && (asset instanceof cclegacy.SceneAsset || asset instanceof cclegacy.Scene);
            }
            function normalize(url) {
              if (url) {
                if (url.charCodeAt(0) === 46 && url.charCodeAt(1) === 47) {
                  url = url.slice(2);
                } else if (url.charCodeAt(0) === 47) {
                  url = url.slice(1);
                }
              }
              return url;
            }
            function transform(input, options) {
              const subTask = Task.create({
                input,
                options
              });
              const urls = [];
              try {
                const result = transformPipeline.sync(subTask);
                for (const requestItem of result) {
                  const url = requestItem.url;
                  requestItem.recycle();
                  urls.push(url);
                }
              } catch (e) {
                for (const item of subTask.output) {
                  item.recycle();
                }
                error(e.message, e.stack);
              }
              subTask.recycle();
              return urls.length > 1 ? urls : urls[0];
            }

            var helper = /*#__PURE__*/Object.freeze({
                __proto__: null,
                decodeUuid: decodeUuid,
                getUrlWithUuid: getUrlWithUuid,
                getUuidFromURL: getUuidFromURL,
                isScene: isScene,
                normalize: normalize,
                transform: transform
            });
            exports("D", helper);

            function syncNodeValues(node) {
              const lpos = node._lpos;
              node.setPositionForJS(lpos.x, lpos.y, lpos.z);
              const lscale = node._lscale;
              node.setScaleForJS(lscale.x, lscale.y, lscale.z);
              const lrot = node._lrot;
              node.setRotationForJS(lrot.x, lrot.y, lrot.z, lrot.w);
              const euler = node._euler;
              node.setRotationFromEulerForJS(euler.x, euler.y, euler.z);
            }
            function updateChildrenForDeserialize(node) {
              if (!node) {
                return;
              }
              const children = node.children;
              if (!children) {
                return;
              }
              const len = children.length;
              if (!len) {
                return;
              }
              node._setChildren(children);
              for (let i = 0; i < len; ++i) {
                const child = children[i];
                updateChildrenForDeserialize(child);
              }
            }
            function ExtraEventMethods() {}
            ExtraEventMethods.prototype.once = function once(type, callback, target) {
              return this.on(type, callback, target, true);
            };
            ExtraEventMethods.prototype.targetOff = function targetOff(typeOrTarget) {
              this.removeAll(typeOrTarget);
            };

            applyMixins(jsb.Asset, [CallbacksInvoker, ExtraEventMethods]);
            const assetProto = jsb.Asset.prototype;
            assetProto._ctor = function () {
              this.loaded = true;
              this._ref = 0;
              this.__nativeRefs = {};
              this.__jsb_ref_id = undefined;
              this._iN$t = null;
              this.__editorExtras__ = {
                editorOnly: true
              };
              this._callbackTable = createMap(true);
              this._file = null;
            };
            Object.defineProperty(assetProto, '_nativeAsset', {
              get() {
                return this._file;
              },
              set(obj) {
                this._file = obj;
              }
            });
            Object.defineProperty(assetProto, 'nativeUrl', {
              get() {
                if (!this._nativeUrl) {
                  if (!this._native) return '';
                  const name = this._native;
                  if (name.charCodeAt(0) === 47) {
                    return name.slice(1);
                  }
                  if (name.charCodeAt(0) === 46) {
                    this._nativeUrl = getUrlWithUuid(this._uuid, {
                      nativeExt: name,
                      isNative: true
                    });
                  } else {
                    this._nativeUrl = getUrlWithUuid(this._uuid, {
                      __nativeName__: name,
                      nativeExt: extname(name),
                      isNative: true
                    });
                  }
                }
                return this._nativeUrl;
              }
            });
            Object.defineProperty(assetProto, 'refCount', {
              configurable: true,
              enumerable: true,
              get() {
                return this._ref;
              }
            });
            assetProto.addRef = function () {
              this._ref++;
              this.addAssetRef();
              return this;
            };
            assetProto.decRef = function (autoRelease = true) {
              this.decAssetRef();
              if (this._ref > 0) {
                this._ref--;
              }
              if (autoRelease) {
                cclegacy.assetManager.getReleaseManager().tryRelease(this);
              }
              return this;
            };
            assetProto.toString = function () {
              return this.nativeUrl;
            };
            assetProto.createNode = null;
            const Asset = exports("A", jsb.Asset);
            cclegacy.Asset = jsb.Asset;
            patch_cc_Asset({
              Asset
            });

        })
    };
}));
