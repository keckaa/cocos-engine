System.register("q-bundled:///fs/cocos/web-view/web-view-enums.js", [], function (_export, _context) {
  "use strict";

  var WebViewEventType;
  _export("WebViewEventType", void 0);
  return {
    setters: [],
    execute: function () {
      (function (WebViewEventType) {
        WebViewEventType["NONE"] = "none";
        WebViewEventType["LOADING"] = "loading";
        WebViewEventType["LOADED"] = "loaded";
        WebViewEventType["ERROR"] = "error";
      })(WebViewEventType || _export("WebViewEventType", WebViewEventType = {}));
    }
  };
});