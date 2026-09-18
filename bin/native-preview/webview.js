System.register(['./index-DuJlV67f.js', './global-exports-h5aS7I8G.js', './system-info-DPlhJ1GK.js', './sprite-renderer--Ohe881s.js', './ui-renderer-Cz5uOuyO.js', './prefab-CPcDRscV.js', './layers-YjzJ_euR.js', './find-DruSecV1.js', './node-event-bdeBGzxc.js', './director-C7LA2CyA.js', './deprecated-DBFjT-9T.js', './camera-component-CNk0vynr.js', './render-texture.jsb-BSaEQkqH.js', './asset-enum-TZuqglRl.js', './index.jsb-D91V585t.js', './device-DYzS-TSw.js', './pipeline-sub-state.jsb-BJuV4LAv.js', './asset.jsb-BaKWAoNp.js', './decorators-slbsje9p.js', './define-BElxFVlb.js', './builtin-res-mgr.jsb-DI_DxWAn.js', './sprite-frame-BD0GZRET.js', './create-mesh.jsb-vbFyM5KZ.js', './buffer-BTfyu7KR.js', './deprecated-DS59_Yaw.js', './model-renderer-DZX4Dbig.js', './renderer-D6GBU838.js', './rendering-sub-mesh.jsb-DBGdHOi2.js', './scene-asset.jsb-DPwy4RPu.js', './murmurhash2_gc-CyPc09FF.js', './sorting-layers-CC2tE0Mf.js', './touch-DooqNo90.js', './index.jsb-D7uXUWox.js'], (function (exports) {
    'use strict';
    var mat4, screenAdapter, ccclass, type, applyDecoratedInitializer, requireComponent, serializable, legacyCC, ccwindow, contains, error, warn, UITransform, EventHandler, Component, director, game;
    return {
        setters: [function (module) {
            mat4 = module.N;
            screenAdapter = module.$;
            ccclass = module.c;
            type = module.t;
            applyDecoratedInitializer = module.a;
            requireComponent = module.r;
            serializable = module.s;
        }, function (module) {
            legacyCC = module.l;
            ccwindow = module.a;
        }, function (module) {
            contains = module.M;
            error = module.N;
            warn = module.e;
        }, null, function (module) {
            UITransform = module.j;
        }, null, null, null, function (module) {
            EventHandler = module.E;
            Component = module.C;
        }, function (module) {
            director = module.d;
        }, function (module) {
            game = module.g;
        }, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
        execute: (function () {

            let WebViewEventType;
            (function (WebViewEventType) {
              WebViewEventType["NONE"] = "none";
              WebViewEventType["LOADING"] = "loading";
              WebViewEventType["LOADED"] = "loaded";
              WebViewEventType["ERROR"] = "error";
            })(WebViewEventType || (WebViewEventType = {}));

            class WebViewImpl {
              constructor(component) {
                this._componentEventList = new Map();
                this._state = WebViewEventType.NONE;
                this._wrapper = undefined;
                this._webview = null;
                this._loaded = false;
                this._forceUpdate = false;
                this._component = null;
                this._uiTrans = null;
                this._node = null;
                this._w = 0;
                this._h = 0;
                this._m00 = 0;
                this._m01 = 0;
                this._m04 = 0;
                this._m05 = 0;
                this._m12 = 0;
                this._m13 = 0;
                this._component = component;
                this._node = component.node;
                this._uiTrans = component.node.getComponent(UITransform);
                this.reset();
                this.createWebView();
              }
              reset() {
                this._wrapper = null;
                this._webview = null;
                this._loaded = false;
                this._w = 0;
                this._h = 0;
                this._m00 = 0;
                this._m01 = 0;
                this._m04 = 0;
                this._m05 = 0;
                this._m12 = 0;
                this._m13 = 0;
                this._state = WebViewEventType.NONE;
                this._forceUpdate = false;
              }
              get loaded() {
                return this._loaded;
              }
              get componentEventList() {
                return this._componentEventList;
              }
              get webview() {
                return this._webview;
              }
              get state() {
                return this._state;
              }
              get UICamera() {
                return director.root.batcher2D.getFirstRenderCamera(this._node);
              }
              dispatchEvent(key, ...args) {
                const callback = this._componentEventList.get(key);
                if (callback) {
                  this._state = key;
                  callback.call(this, args);
                }
              }
              destroy() {
                this.removeWebView();
                this._wrapper = null;
                this._webview = null;
                this._loaded = false;
                this._component = null;
                this._uiTrans = null;
                this._forceUpdate = false;
                this._componentEventList.clear();
              }
            }
            legacyCC.internal.WebViewImpl = WebViewImpl;

            const ccdocument = ccwindow.document;
            const _mat4_temp = mat4();
            class WebViewImplWeb extends WebViewImpl {
              constructor(component) {
                super(component);
              }
              _bindDomEvent() {
                if (!this.webview) {
                  return;
                }
                const onLoaded = e => {
                  this._forceUpdate = true;
                  this.dispatchEvent(WebViewEventType.LOADED);
                  const iframe = e.target;
                  const body = iframe.contentDocument && iframe.contentDocument.body;
                  if (body && body.innerHTML.includes('404')) {
                    this.dispatchEvent(WebViewEventType.ERROR, body.innerHTML);
                  }
                };
                this.webview.addEventListener('load', onLoaded);
              }
              loadURL(url) {
                if (this.webview) {
                  this.webview.src = url;
                  this.dispatchEvent(WebViewEventType.LOADING);
                }
              }
              createWebView() {
                const wrapper = ccdocument.createElement('div');
                this._wrapper = wrapper;
                wrapper.id = 'webview-wrapper';
                const wrapperStyle = wrapper.style;
                wrapperStyle['-webkit-overflow'] = 'auto';
                wrapperStyle['-webkit-overflow-scrolling'] = 'touch';
                wrapperStyle.position = 'absolute';
                wrapperStyle.bottom = '0px';
                wrapperStyle.left = '0px';
                wrapperStyle.transformOrigin = '0px 100% 0px';
                wrapperStyle['-webkit-transform-origin'] = '0px 100% 0px';
                game.container.appendChild(wrapper);
                const webview = ccdocument.createElement('iframe');
                this._webview = webview;
                const webviewStyle = webview.style;
                webview.id = 'webview';
                webviewStyle.border = 'none';
                webviewStyle.width = '100%';
                webviewStyle.height = '100%';
                wrapper.appendChild(webview);
                this._bindDomEvent();
              }
              removeWebView() {
                const wrapper = this._wrapper;
                if (contains(game.container, wrapper)) {
                  game.container.removeChild(wrapper);
                }
                this.reset();
              }
              enable() {
                if (this._wrapper) {
                  this._wrapper.style.visibility = 'visible';
                }
              }
              disable() {
                if (this._wrapper) {
                  this._wrapper.style.visibility = 'hidden';
                }
              }
              evaluateJS(str) {
                if (this.webview) {
                  const win = this.webview.contentWindow;
                  if (win) {
                    try {
                      win.eval(str);
                    } catch (e) {
                      this.dispatchEvent(WebViewEventType.ERROR, e);
                      error(e);
                    }
                  }
                }
              }
              setOnJSCallback(callback) {
                warn('The platform does not support');
              }
              setJavascriptInterfaceScheme(scheme) {
                warn('The platform does not support');
              }
              syncMatrix() {
                if (!this._wrapper || !this._uiTrans || !this._component || this._wrapper.style.visibility === 'hidden') return;
                const camera = this.UICamera;
                if (!camera) {
                  return;
                }
                this._component.node.getWorldMatrix(_mat4_temp);
                camera.update(true);
                camera.worldMatrixToScreen(_mat4_temp, _mat4_temp, game.canvas.width, game.canvas.height);
                const {
                  width,
                  height
                } = this._uiTrans.contentSize;
                if (!this._forceUpdate && this._m00 === _mat4_temp.m00 && this._m01 === _mat4_temp.m01 && this._m04 === _mat4_temp.m04 && this._m05 === _mat4_temp.m05 && this._m12 === _mat4_temp.m12 && this._m13 === _mat4_temp.m13 && this._w === width && this._h === height) {
                  return;
                }
                this._m00 = _mat4_temp.m00;
                this._m01 = _mat4_temp.m01;
                this._m04 = _mat4_temp.m04;
                this._m05 = _mat4_temp.m05;
                this._m12 = _mat4_temp.m12;
                this._m13 = _mat4_temp.m13;
                this._w = width;
                this._h = height;
                const dpr = screenAdapter.devicePixelRatio;
                const scaleX = 1 / dpr;
                const scaleY = 1 / dpr;
                const container = game.container;
                const sx = _mat4_temp.m00 * scaleX;
                const b = _mat4_temp.m01;
                const c = _mat4_temp.m04;
                const sy = _mat4_temp.m05 * scaleY;
                this._wrapper.style.width = `${width}px`;
                this._wrapper.style.height = `${height}px`;
                const w = this._w * scaleX;
                const h = this._h * scaleY;
                const appx = w * _mat4_temp.m00 * this._uiTrans.anchorX;
                const appy = h * _mat4_temp.m05 * this._uiTrans.anchorY;
                const offsetX = container && container.style.paddingLeft ? parseInt(container.style.paddingLeft) : 0;
                const offsetY = container && container.style.paddingBottom ? parseInt(container.style.paddingBottom) : 0;
                const tx = _mat4_temp.m12 * scaleX - appx + offsetX;
                const ty = _mat4_temp.m13 * scaleY - appy + offsetY;
                const matrix = `matrix(${sx},${-b},${-c},${sy},${tx},${-ty})`;
                this._wrapper.style.transform = matrix;
                this._wrapper.style['-webkit-transform'] = matrix;
                this._forceUpdate = false;
              }
            }

            class WebViewImplManager {
              static getImpl(component) {
                return new WebViewImplWeb(component);
              }
            }
            legacyCC.internal.WebViewImplManager = WebViewImplManager;

            var _dec, _dec2, _dec3, _class, _class2, _initializer, _initializer2, _class3;
            let WebView = exports("WebView", (_dec = ccclass('cc.WebView'), _dec2 = requireComponent(UITransform), _dec3 = type([EventHandler]), _dec(_class = _dec2(_class = (_class2 = (_class3 = class WebView extends Component {
              constructor() {
                super();
                this._url = _initializer && _initializer();
                this._impl = null;
                this.webviewEvents = _initializer2 && _initializer2();
              }
              get url() {
                return this._url;
              }
              set url(val) {
                this._url = val;
                if (this._impl) {
                  this._impl.loadURL(val);
                }
              }
              get nativeWebView() {
                return this._impl && this._impl.webview || null;
              }
              get state() {
                if (!this._impl) {
                  return WebViewEventType.NONE;
                }
                return this._impl.state;
              }
              setJavascriptInterfaceScheme(scheme) {
                if (this._impl) {
                  this._impl.setJavascriptInterfaceScheme(scheme);
                }
              }
              setOnJSCallback(callback) {
                if (this._impl) {
                  this._impl.setOnJSCallback(callback);
                }
              }
              evaluateJS(str) {
                if (this._impl) {
                  this._impl.evaluateJS(str);
                }
              }
              __preload() {
                this._impl = WebViewImplManager.getImpl(this);
                const {
                  componentEventList
                } = this._impl;
                componentEventList.set(WebViewEventType.LOADING, this.onLoading.bind(this));
                componentEventList.set(WebViewEventType.LOADED, this.onLoaded.bind(this));
                componentEventList.set(WebViewEventType.ERROR, this.onError.bind(this));
                this._impl.loadURL(this._url);
              }
              onLoading() {
                EventHandler.emitEvents(this.webviewEvents, this, WebViewEventType.LOADING);
                this.node.emit(WebViewEventType.LOADING, this);
              }
              onLoaded() {
                EventHandler.emitEvents(this.webviewEvents, this, WebViewEventType.LOADED);
                this.node.emit(WebViewEventType.LOADED, this);
              }
              onError(...args) {
                EventHandler.emitEvents(this.webviewEvents, this, WebViewEventType.ERROR, args);
                this.node.emit(WebViewEventType.ERROR, this, args);
              }
              onEnable() {
                if (this._impl) {
                  this._impl.enable();
                }
              }
              onDisable() {
                if (this._impl) {
                  this._impl.disable();
                }
              }
              onDestroy() {
                if (this._impl) {
                  this._impl.destroy();
                  this._impl = null;
                }
              }
              update(dt) {
                if (this._impl) {
                  this._impl.syncMatrix();
                }
              }
            }, _class3.EventType = WebViewEventType, _class3), (_initializer = applyDecoratedInitializer(_class2.prototype, "_url", [serializable], function () {
              return 'https://cocos.com';
            }), _initializer2 = applyDecoratedInitializer(_class2.prototype, "webviewEvents", [serializable, _dec3], function () {
              return [];
            })), _class2)) || _class) || _class));
            legacyCC.internal.WebView = WebView;

        })
    };
}));
