System.register("q-bundled:///fs/pal/minigame/wechat.js", ["../integrity-check.js", "../screen-adapter/enum-type/index.js", "../utils.js"], function (_export, _context) {
  "use strict";

  var checkPalIntegrity, withImpl, Orientation, cloneObject, createInnerAudioContextPolyfill, versionCompare, _wx$onKeyDown, _wx$onKeyUp, _wx$onMouseDown, _wx$onMouseMove, _wx$onMouseUp, _wx$onWheel, minigame, devideInfo, landscapeOrientation, _accelerometerCb, appBaseInfo, locCanvas, webglRC, originalUseProgram;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
  return {
    setters: [function (_integrityCheckJs) {
      checkPalIntegrity = _integrityCheckJs.checkPalIntegrity;
      withImpl = _integrityCheckJs.withImpl;
    }, function (_screenAdapterEnumTypeIndexJs) {
      Orientation = _screenAdapterEnumTypeIndexJs.Orientation;
    }, function (_utilsJs) {
      cloneObject = _utilsJs.cloneObject;
      createInnerAudioContextPolyfill = _utilsJs.createInnerAudioContextPolyfill;
      versionCompare = _utilsJs.versionCompare;
    }],
    execute: function () {
      _export("minigame", minigame = {});
      cloneObject(minigame, wx);

      // #region platform related
      minigame.wx = {};
      minigame.wx.onKeyDown = (_wx$onKeyDown = wx.onKeyDown) === null || _wx$onKeyDown === void 0 ? void 0 : _wx$onKeyDown.bind(wx);
      minigame.wx.onKeyUp = (_wx$onKeyUp = wx.onKeyUp) === null || _wx$onKeyUp === void 0 ? void 0 : _wx$onKeyUp.bind(wx);
      minigame.wx.onMouseDown = (_wx$onMouseDown = wx.onMouseDown) === null || _wx$onMouseDown === void 0 ? void 0 : _wx$onMouseDown.bind(wx);
      minigame.wx.onMouseMove = (_wx$onMouseMove = wx.onMouseMove) === null || _wx$onMouseMove === void 0 ? void 0 : _wx$onMouseMove.bind(wx);
      minigame.wx.onMouseUp = (_wx$onMouseUp = wx.onMouseUp) === null || _wx$onMouseUp === void 0 ? void 0 : _wx$onMouseUp.bind(wx);
      minigame.wx.onWheel = (_wx$onWheel = wx.onWheel) === null || _wx$onWheel === void 0 ? void 0 : _wx$onWheel.bind(wx);
      // #endregion platform related

      // This interface is not supported in versions below 2.25.3.
      if (minigame.getSystemSetting === undefined) {
        minigame.getSystemSetting = function () {
          var systemInfo = minigame.getSystemInfoSync();
          return {
            bluetoothEnabled: systemInfo.bluetoothEnabled,
            locationEnabled: systemInfo.locationEnabled,
            wifiEnabled: systemInfo.wifiEnabled,
            deviceOrientation: systemInfo.deviceOrientation
          };
        };
      }
      if (minigame.getAppAuthorizeSetting === undefined) {
        minigame.getAppAuthorizeSetting = function () {
          var systemInfo = minigame.getSystemInfoSync();
          return {
            albumAuthorized: systemInfo.albumAuthorized === undefined ? undefined : systemInfo.albumAuthorized ? 'authorized' : 'denied',
            bluetoothAuthorized: systemInfo.bluetoothAuthorized === undefined ? undefined : systemInfo.bluetoothAuthorized ? 'authorized' : 'denied',
            cameraAuthorized: systemInfo.cameraAuthorized === undefined ? undefined : systemInfo.cameraAuthorized ? 'authorized' : 'denied',
            locationAuthorized: systemInfo.locationAuthorized === undefined ? undefined : systemInfo.locationAuthorized ? 'authorized' : 'denied',
            locationReducedAccuracy: systemInfo.locationReducedAccuracy === undefined ? undefined : systemInfo.locationReducedAccuracy,
            microphoneAuthorized: systemInfo.microphoneAuthorized === undefined ? undefined : systemInfo.microphoneAuthorized ? 'authorized' : 'denied',
            notificationAuthorized: systemInfo.notificationAuthorized === undefined ? undefined : systemInfo.notificationAuthorized ? 'authorized' : 'denied',
            notificationAlertAuthorized: systemInfo.notificationAlertAuthorized === undefined ? undefined : systemInfo.notificationAlertAuthorized ? 'authorized' : 'denied',
            notificationBadgeAuthorized: systemInfo.notificationBadgeAuthorized === undefined ? undefined : systemInfo.notificationBadgeAuthorized ? 'authorized' : 'denied',
            notificationSoundAuthorized: systemInfo.notificationSoundAuthorized === undefined ? undefined : systemInfo.notificationSoundAuthorized ? 'authorized' : 'denied',
            phoneCalendarAuthorized: systemInfo.phoneCalendarAuthorized === undefined ? undefined : systemInfo.phoneCalendarAuthorized ? 'authorized' : 'denied'
          };
        };
      }
      if (minigame.getDeviceInfo === undefined) {
        minigame.getDeviceInfo = function () {
          var systemInfo = minigame.getSystemInfoSync();
          return {
            abi: systemInfo.abi,
            deviceAbi: systemInfo.deviceAbi,
            benchmarkLevel: systemInfo.benchmarkLevel,
            brand: systemInfo.brand,
            model: systemInfo.model,
            system: systemInfo.system,
            platform: systemInfo.platform,
            cpuType: systemInfo.cpuType,
            memorySize: systemInfo.memorySize
          };
        };
      }
      if (minigame.getWindowInfo === undefined) {
        minigame.getWindowInfo = function () {
          var systemInfo = minigame.getSystemInfoSync();
          return {
            pixelRatio: systemInfo.pixelRatio,
            screenWidth: systemInfo.screenWidth,
            screenHeight: systemInfo.screenHeight,
            windowWidth: systemInfo.windowWidth,
            windowHeight: systemInfo.windowHeight,
            statusBarHeight: systemInfo.statusBarHeight,
            safeArea: systemInfo.safeArea,
            screenTop: systemInfo.screenTop
          };
        };
      }
      if (minigame.getAppBaseInfo === undefined) {
        minigame.getAppBaseInfo = function () {
          var systemInfo = minigame.getSystemInfoSync();
          return {
            SDKVersion: systemInfo.SDKVersion,
            enableDebug: systemInfo.enableDebug,
            host: systemInfo.host,
            // not
            language: systemInfo.language,
            version: systemInfo.version,
            theme: systemInfo.theme,
            mode: systemInfo.mode,
            fontSizeScaleFactor: systemInfo.fontSizeScaleFactor,
            fontSizeSetting: systemInfo.fontSizeSetting
          };
        };
      }
      devideInfo = minigame.getDeviceInfo();
      minigame.isDevTool = devideInfo.platform === 'devtools';
      // NOTE: size and orientation info is wrong at the init phase, especially on iOS device
      Object.defineProperty(minigame, 'isLandscape', {
        get: function get() {
          var locSystemInfo = wx.getSystemInfoSync();
          if (typeof locSystemInfo.deviceOrientation === 'string') {
            return locSystemInfo.deviceOrientation.startsWith('landscape');
          } else {
            return locSystemInfo.screenWidth > locSystemInfo.screenHeight;
          }
        }
      });
      // init landscapeOrientation as LANDSCAPE_RIGHT
      landscapeOrientation = Orientation.LANDSCAPE_RIGHT;
      if (devideInfo.platform.toLocaleLowerCase() !== 'android') {
        // onDeviceOrientationChange doesn't work well on Android.
        // see this issue: https://developers.weixin.qq.com/community/minigame/doc/000482138dc460e56cfaa5cb15bc00
        wx.onDeviceOrientationChange(function (res) {
          if (res.value === 'landscape') {
            landscapeOrientation = Orientation.LANDSCAPE_RIGHT;
          } else if (res.value === 'landscapeReverse') {
            landscapeOrientation = Orientation.LANDSCAPE_LEFT;
          }
        });
      }
      Object.defineProperty(minigame, 'orientation', {
        get: function get() {
          return minigame.isLandscape ? landscapeOrientation : Orientation.PORTRAIT;
        }
      });
      // #endregion SystemInfo

      // #region Accelerometer

      minigame.onAccelerometerChange = function (cb) {
        minigame.offAccelerometerChange();
        // onAccelerometerChange would start accelerometer
        // so we won't call this method here
        _accelerometerCb = function _accelerometerCb(res) {
          var x = res.x;
          var y = res.y;
          if (minigame.isLandscape) {
            var orientationFactor = landscapeOrientation === Orientation.LANDSCAPE_RIGHT ? 1 : -1;
            var tmp = x;
            x = -y * orientationFactor;
            y = tmp * orientationFactor;
          }
          var resClone = {
            x: x,
            y: y,
            z: res.z
          };
          cb(resClone);
        };
      };
      minigame.offAccelerometerChange = function (cb) {
        if (_accelerometerCb) {
          wx.offAccelerometerChange(_accelerometerCb);
          _accelerometerCb = undefined;
        }
      };
      minigame.startAccelerometer = function (res) {
        if (_accelerometerCb) {
          wx.onAccelerometerChange(_accelerometerCb);
        }
        wx.startAccelerometer(res);
      };
      // #endregion Accelerometer

      minigame.createInnerAudioContext = createInnerAudioContextPolyfill(wx, {
        onPlay: true,
        onPause: true,
        onStop: true,
        onSeek: false
      }, true);

      // #region SafeArea
      // FIX_ME: wrong safe area when orientation is landscape left
      minigame.getSafeArea = function () {
        var windowInfo = minigame.getWindowInfo();
        var safeArea = windowInfo.safeArea;
        if (!safeArea) {
          safeArea = {
            left: 0,
            top: 0,
            bottom: windowInfo.screenHeight,
            right: windowInfo.screenWidth,
            width: windowInfo.screenWidth,
            height: windowInfo.screenHeight
          };
        }
        return safeArea;
      };
      // #endregion SafeArea
      // defined in global
      // HACK: adapt GL.useProgram: use program not supported to unbind program on pc end
      appBaseInfo = minigame.getAppBaseInfo();
      if (devideInfo.platform === 'windows' && versionCompare(appBaseInfo.SDKVersion, '2.16.0') < 0) {
        locCanvas = canvas;
        if (locCanvas) {
          webglRC = locCanvas.getContext('webgl');
          originalUseProgram = webglRC.useProgram.bind(webglRC);
          webglRC.useProgram = function (program) {
            if (program) {
              originalUseProgram(program);
            }
          };
        }
      }
      checkPalIntegrity(withImpl());
    }
  };
});