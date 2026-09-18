System.register("q-bundled:///fs/pal/system-info/minigame/system-info.js", ["../../../../virtual/internal%253Aconstants.js", "pal/minigame", "../../../cocos/core/event/index.js", "../../integrity-check.js", "../enum-type/index.js", "../../../cocos/core/platform/debug.js", "../../utils.js"], function (_export, _context) {
  "use strict";

  var ALIPAY, BYTEDANCE, HUAWEI, OPPO, RUNTIME_BASED, VIVO, MIGU, HONOR, WECHAT, XIAOMI, DEBUG, TEST, TAOBAO, TAOBAO_MINIGAME, WECHAT_MINI_PROGRAM, minigame, EventTarget, checkPalIntegrity, withImpl, BrowserType, NetworkType, OS, Platform, Feature, warn, versionCompare, _minigame$onWindowRes, currentPlatform, isVersionGreaterOrEqualTo, originalGetSystemInfoSync, _cachedSystemInfo, SystemInfo, systemInfo;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
  function _inheritsLoose(subClass, superClass) { subClass.prototype = Object.create(superClass.prototype); subClass.prototype.constructor = subClass; _setPrototypeOf(subClass, superClass); }
  function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }
  function testAndUpdateSystemInfoCache(testAmount, testInterval) {
    var successfullyTestTimes = 0;
    var intervalTimer = null;
    function testCachedSystemInfo() {
      var currentSystemInfo = originalGetSystemInfoSync.call(minigame);
      if (_cachedSystemInfo.screenWidth === currentSystemInfo.screenWidth && _cachedSystemInfo.screenHeight === currentSystemInfo.screenHeight) {
        if (++successfullyTestTimes >= testAmount && intervalTimer !== null) {
          clearInterval(intervalTimer);
          intervalTimer = null;
        }
      } else {
        successfullyTestTimes = 0;
      }
      _cachedSystemInfo = currentSystemInfo;
    }
    intervalTimer = setInterval(testCachedSystemInfo, testInterval);
  }
  return {
    setters: [function (_virtualInternal253AconstantsJs) {
      ALIPAY = _virtualInternal253AconstantsJs.ALIPAY;
      BYTEDANCE = _virtualInternal253AconstantsJs.BYTEDANCE;
      HUAWEI = _virtualInternal253AconstantsJs.HUAWEI;
      OPPO = _virtualInternal253AconstantsJs.OPPO;
      RUNTIME_BASED = _virtualInternal253AconstantsJs.RUNTIME_BASED;
      VIVO = _virtualInternal253AconstantsJs.VIVO;
      MIGU = _virtualInternal253AconstantsJs.MIGU;
      HONOR = _virtualInternal253AconstantsJs.HONOR;
      WECHAT = _virtualInternal253AconstantsJs.WECHAT;
      XIAOMI = _virtualInternal253AconstantsJs.XIAOMI;
      DEBUG = _virtualInternal253AconstantsJs.DEBUG;
      TEST = _virtualInternal253AconstantsJs.TEST;
      TAOBAO = _virtualInternal253AconstantsJs.TAOBAO;
      TAOBAO_MINIGAME = _virtualInternal253AconstantsJs.TAOBAO_MINIGAME;
      WECHAT_MINI_PROGRAM = _virtualInternal253AconstantsJs.WECHAT_MINI_PROGRAM;
    }, function (_palMinigame) {
      minigame = _palMinigame.minigame;
    }, function (_cocosCoreEventIndexJs) {
      EventTarget = _cocosCoreEventIndexJs.EventTarget;
    }, function (_integrityCheckJs) {
      checkPalIntegrity = _integrityCheckJs.checkPalIntegrity;
      withImpl = _integrityCheckJs.withImpl;
    }, function (_enumTypeIndexJs) {
      BrowserType = _enumTypeIndexJs.BrowserType;
      NetworkType = _enumTypeIndexJs.NetworkType;
      OS = _enumTypeIndexJs.OS;
      Platform = _enumTypeIndexJs.Platform;
      Feature = _enumTypeIndexJs.Feature;
    }, function (_cocosCorePlatformDebugJs) {
      warn = _cocosCorePlatformDebugJs.warn;
    }, function (_utilsJs) {
      versionCompare = _utilsJs.versionCompare;
    }],
    execute: function () {
      if (WECHAT) {
        currentPlatform = Platform.WECHAT_GAME;
      } else if (WECHAT_MINI_PROGRAM) {
        currentPlatform = Platform.WECHAT_MINI_PROGRAM;
      } else if (XIAOMI) {
        currentPlatform = Platform.XIAOMI_QUICK_GAME;
      } else if (ALIPAY) {
        currentPlatform = Platform.ALIPAY_MINI_GAME;
      } else if (TAOBAO) {
        currentPlatform = Platform.TAOBAO_CREATIVE_APP;
      } else if (TAOBAO_MINIGAME) {
        currentPlatform = Platform.TAOBAO_MINI_GAME;
      } else if (BYTEDANCE) {
        currentPlatform = Platform.BYTEDANCE_MINI_GAME;
      } else if (OPPO) {
        currentPlatform = Platform.OPPO_MINI_GAME;
      } else if (VIVO) {
        currentPlatform = Platform.VIVO_MINI_GAME;
      } else if (HUAWEI) {
        currentPlatform = Platform.HUAWEI_QUICK_GAME;
      } else if (MIGU) {
        currentPlatform = Platform.MIGU_MINI_GAME;
      } else if (HONOR) {
        currentPlatform = Platform.HONOR_MINI_GAME;
      }
      if (BYTEDANCE) {
        isVersionGreaterOrEqualTo = function isVersionGreaterOrEqualTo(versionA, versionB) {
          if (!versionA || !versionB) {
            return false;
          }
          // Split the version number string into an array of integers
          function parseVersion(version) {
            return version.split('.').map(function (part) {
              return parseInt(part, 10);
            });
          }

          // Parse the version number strings into arrays
          var versionArrayA = parseVersion(versionA);
          var versionArrayB = parseVersion(versionB);
          if (versionArrayA.length !== versionArrayB.length) {
            return false;
          }

          // Compare versions level by level
          for (var i = 0; i < versionArrayA.length; i++) {
            if (versionArrayA[i] > versionArrayB[i]) {
              // versionA > versionB
              return true;
            } else if (versionArrayA[i] < versionArrayB[i]) {
              // versionA < versionB
              return false;
            }
          }

          // versionA === versionB
          return true;
        };
      }
      originalGetSystemInfoSync = minigame.getSystemInfoSync;
      _cachedSystemInfo = originalGetSystemInfoSync.call(minigame);
      if (WECHAT && versionCompare(minigame.getAppBaseInfo().SDKVersion, '2.25.3') < 0) {
        testAndUpdateSystemInfoCache(10, 500);
      }
      (_minigame$onWindowRes = minigame.onWindowResize) === null || _minigame$onWindowRes === void 0 ? void 0 : _minigame$onWindowRes.call(minigame, function () {
        // update cached system info
        _cachedSystemInfo = originalGetSystemInfoSync.call(minigame);
      });
      minigame.getSystemInfoSync = function () {
        return _cachedSystemInfo;
      };
      SystemInfo = /*#__PURE__*/function (_EventTarget) {
        _inheritsLoose(SystemInfo, _EventTarget);
        function SystemInfo() {
          var _this$_featureMap;
          var _this;
          _this = _EventTarget.call(this) || this;
          _this._initPromise = [];
          var minigameSysInfo = minigame.getSystemInfoSync();
          _this.networkType = NetworkType.LAN; // TODO
          _this.isNative = false;
          _this.isBrowser = false;

          // init isLittleEndian
          _this.isLittleEndian = function () {
            var buffer = new ArrayBuffer(2);
            new DataView(buffer).setInt16(0, 256, true);
            // Int16Array uses the platform's endianness.
            return new Int16Array(buffer)[0] === 256;
          }();

          // init languageCode and language
          _this.nativeLanguage = minigameSysInfo.language;
          _this.language = minigameSysInfo.language.substring(0, 2);

          // init os, osVersion and osMainVersion
          var minigamePlatform = minigameSysInfo.platform.toLocaleLowerCase();
          switch (minigamePlatform) {
            case 'android':
              _this.os = OS.ANDROID;
              break;
            case 'ios':
              _this.os = OS.IOS;
              break;
            case 'windows':
              _this.os = OS.WINDOWS;
              break;
            case 'mac':
              _this.os = OS.OSX;
              break;
            default:
              _this.os = OS.UNKNOWN;
              break;
          }
          var minigameSystem = minigameSysInfo.system.toLowerCase();
          // Adaptation to Android P
          if (minigameSystem === 'android p') {
            minigameSystem = 'android p 9.0';
          }
          var version = /[\d.]+/.exec(minigameSystem);
          _this.osVersion = version ? version[0] : minigameSystem;
          _this.osMainVersion = parseInt(_this.osVersion);

          // init isMobile and platform
          _this.platform = currentPlatform;
          // Some minigame platforms don't support getting the platform, such as runtime and Xiaomi, so this.os returns UNKNOWN.
          // Most platforms are mobile, so set UNKNOWN to mobile.
          _this.isMobile = _this.os === OS.ANDROID || _this.os === OS.IOS || _this.os === OS.UNKNOWN;

          // init browserType and browserVersion
          _this.browserType = BrowserType.UNKNOWN;
          _this.browserVersion = '';
          _this.isXR = false;
          var isPCWechat = WECHAT && _this.os === OS.WINDOWS && !minigame.isDevTool;
          var supportWasm = function () {
            if (WECHAT) {
              return true;
            }
            if (BYTEDANCE) {
              var minSDKVersionSupportWasm = '';
              if (_this.os === OS.ANDROID) {
                minSDKVersionSupportWasm = '3.9.0';
              } else if (_this.os === OS.IOS) {
                minSDKVersionSupportWasm = '3.8.0';
              }
              // eslint-disable-next-line @typescript-eslint/ban-ts-comment
              // @ts-expect-error TTWebAssembly is defined if bytedance client supports wasm.
              if (isVersionGreaterOrEqualTo(minigameSysInfo.SDKVersion, minSDKVersionSupportWasm) && typeof TTWebAssembly === 'object') {
                return true;
              }
            }
            if (RUNTIME_BASED) {
              // eslint-disable-next-line @typescript-eslint/ban-ts-comment
              // @ts-expect-error ral.WebAssembly is defined if runtime based platform supports wasm.
              if (typeof ral.WebAssembly === 'object') {
                return true;
              }
            }
            return false;
          }();
          _this._featureMap = (_this$_featureMap = {}, _this$_featureMap[Feature.WEBP] = false, _this$_featureMap[Feature.IMAGE_BITMAP] = false, _this$_featureMap[Feature.WEB_VIEW] = false, _this$_featureMap[Feature.VIDEO_PLAYER] = WECHAT || WECHAT_MINI_PROGRAM || OPPO, _this$_featureMap[Feature.SAFE_AREA] = WECHAT || WECHAT_MINI_PROGRAM || BYTEDANCE, _this$_featureMap[Feature.HPE] = false, _this$_featureMap[Feature.INPUT_TOUCH] = !isPCWechat, _this$_featureMap[Feature.EVENT_KEYBOARD] = isPCWechat, _this$_featureMap[Feature.EVENT_MOUSE] = isPCWechat, _this$_featureMap[Feature.EVENT_TOUCH] = true, _this$_featureMap[Feature.EVENT_ACCELEROMETER] = !isPCWechat, _this$_featureMap[Feature.EVENT_GAMEPAD] = false, _this$_featureMap[Feature.EVENT_HANDLE] = _this.isXR, _this$_featureMap[Feature.EVENT_HMD] = _this.isXR, _this$_featureMap[Feature.EVENT_HANDHELD] = false, _this$_featureMap[Feature.WASM] = supportWasm, _this$_featureMap);
          _this._initPromise.push(_this._supportsWebpPromise());
          _this._registerEvent();
          return _this;
        }
        var _proto = SystemInfo.prototype;
        _proto._supportsWebpPromise = function _supportsWebpPromise() {
          var _this2 = this;
          if (!TEST) {
            return this._supportsWebp().then(function (isSupport) {
              _this2._setFeature(Feature.WEBP, isSupport);
            });
          }
          return Promise.resolve();
        };
        _proto._supportsWebp = function _supportsWebp() {
          var _this3 = this;
          return new Promise(function (resolve, reject) {
            if (WECHAT_MINI_PROGRAM) {
              resolve(true);
              return;
            }
            // HACK: webp base64 doesn't support on Wechat Android, which reports some internal error log.
            if (WECHAT && _this3.os === OS.ANDROID) {
              resolve(false);
              return;
            }
            try {
              var img = document.createElement('img');
              var timer = setTimeout(function () {
                resolve(false);
              }, 500);
              img.onload = function onload() {
                clearTimeout(timer);
                var result = img.width > 0 && img.height > 0;
                resolve(result);
              };
              img.onerror = function onerror(err) {
                clearTimeout(timer);
                if (DEBUG) {
                  // eslint-disable-next-line @typescript-eslint/no-base-to-string
                  warn('Create Webp image failed, message: '.concat(err.toString()));
                }
                resolve(false);
              };
              img.src = 'data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA';
            } catch (error) {
              resolve(false);
            }
          });
        };
        _proto._registerEvent = function _registerEvent() {
          var _this4 = this;
          minigame.onHide(function () {
            _this4.emit('hide');
          });
          minigame.onShow(function () {
            _this4.emit('show');
          });
        };
        _proto._setFeature = function _setFeature(feature, value) {
          return this._featureMap[feature] = value;
        };
        _proto.init = function init() {
          return Promise.all(this._initPromise);
        };
        _proto.hasFeature = function hasFeature(feature) {
          return this._featureMap[feature];
        };
        _proto.getBatteryLevel = function getBatteryLevel() {
          return minigame.getBatteryInfoSync().level / 100;
        };
        _proto.triggerGC = function triggerGC() {
          var _minigame$triggerGC;
          (_minigame$triggerGC = minigame.triggerGC) === null || _minigame$triggerGC === void 0 ? void 0 : _minigame$triggerGC.call(minigame);
        };
        _proto.openURL = function openURL(url) {
          if (DEBUG) {
            warn('openURL is not supported');
          }
        };
        _proto.now = function now() {
          if (Date.now) {
            return Date.now();
          }
          return +new Date();
        };
        _proto.restartJSVM = function restartJSVM() {
          if (DEBUG) {
            warn('restartJSVM is not supported.');
          }
        };
        _proto.exit = function exit() {
          var _minigame$exitMiniPro;
          (_minigame$exitMiniPro = minigame.exitMiniProgram) === null || _minigame$exitMiniPro === void 0 ? void 0 : _minigame$exitMiniPro.call(minigame);
        };
        _proto.close = function close() {
          // TODO(qgh):The minigame platform does not have an exit interface,
          // so there is no need to send a close message to the engine to release resources.
          // this.emit('close');
          this.exit();
        };
        return SystemInfo;
      }(EventTarget);
      _export("systemInfo", systemInfo = new SystemInfo());
      checkPalIntegrity(withImpl());
    }
  };
});