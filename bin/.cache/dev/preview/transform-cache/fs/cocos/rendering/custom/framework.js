System.register("q-bundled:///fs/cocos/rendering/custom/framework.js", ["../define.js", "../../gfx/base/define.js", "../../core/math/color.js"], function (_export, _context) {
  "use strict";

  var supportsR32FloatTexture, Format, editorPipelineSettings, forceResize, _resizedWindows;
  function _createForOfIteratorHelperLoose(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (it) return (it = it.call(o)).next.bind(it); if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; return function () { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
  function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
  function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; } /*
                                                                                                                                                                                       Copyright (c) 2021-2024 Xiamen Yaji Software Co., Ltd.
                                                                                                                                                                                      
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
  function setEditorPipelineSettings(settings) {
    editorPipelineSettings = settings;
    forceResize = true;
  }
  function getEditorPipelineSettings() {
    return editorPipelineSettings;
  }

  //-----------------------------------------------------------------
  // Editor preview end
  //-----------------------------------------------------------------

  function forceResizeAllWindows() {
    forceResize = true;
  }
  function defaultWindowResize(ppl, window, width, height) {
    ppl.addRenderWindow(window.colorName, Format.BGRA8, width, height, window);
    ppl.addDepthStencil(window.depthStencilName, Format.DEPTH_STENCIL, width, height);
    // CSM
    var id = window.renderWindowId;
    var shadowFormat = supportsR32FloatTexture(ppl.device) ? Format.R32F : Format.RGBA8;
    var shadowSize = ppl.pipelineSceneData.shadows.size;
    ppl.addRenderTarget("ShadowMap" + id, shadowFormat, shadowSize.x, shadowSize.y);
    ppl.addDepthStencil("ShadowDepth" + id, Format.DEPTH_STENCIL, shadowSize.x, shadowSize.y);
  }
  function dispatchResizeEvents(cameras, builder, ppl) {
    if (!builder.windowResize) {
      // No game window resize handler defined.
      // Following old prodecure, do nothing
      return;
    }

    // Resize all windows.
    // Notice: A window might be resized multiple times with different cameras.
    // User should avoid resource collision between different cameras.
    for (var _iterator = _createForOfIteratorHelperLoose(cameras), _step; !(_step = _iterator()).done;) {
      var camera = _step.value;
      if (!camera.window.isRenderWindowResized() && !forceResize) {
        continue;
      }
      var width = Math.max(Math.floor(camera.window.width), 1);
      var height = Math.max(Math.floor(camera.window.height), 1);
      builder.windowResize(ppl, camera.window, camera, width, height);
      _resizedWindows.push(camera.window);
    }

    // Reset resize flags
    for (var _iterator2 = _createForOfIteratorHelperLoose(_resizedWindows), _step2; !(_step2 = _iterator2()).done;) {
      var window = _step2.value;
      window.setRenderWindowResizeHandled();
    }

    // Clear resized windows
    _resizedWindows.length = 0;

    // For editor preview
    forceResize = false;
  }
  _export({
    setEditorPipelineSettings: setEditorPipelineSettings,
    getEditorPipelineSettings: getEditorPipelineSettings,
    forceResizeAllWindows: forceResizeAllWindows,
    defaultWindowResize: defaultWindowResize,
    dispatchResizeEvents: dispatchResizeEvents
  });
  return {
    setters: [function (_defineJs) {
      supportsR32FloatTexture = _defineJs.supportsR32FloatTexture;
    }, function (_gfxBaseDefineJs) {
      Format = _gfxBaseDefineJs.Format;
    }, function (_coreMathColorJs) {
      _export("packRGBE", _coreMathColorJs.packRGBE);
    }],
    execute: function () {
      //-----------------------------------------------------------------
      // Editor preview begin
      //-----------------------------------------------------------------
      editorPipelineSettings = null;
      forceResize = false;
      _resizedWindows = [];
    }
  };
});