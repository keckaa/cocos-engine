System.register(['./global-exports-h5aS7I8G.js', './index-DuJlV67f.js', './asset-enum-TZuqglRl.js', './asset.jsb-BaKWAoNp.js', './decorators-slbsje9p.js'], (function (exports) {
    'use strict';
    var cclegacy, TextureFilter, PixelFormat, WrapMode, patch_cc_RenderTexture;
    return {
        setters: [function (module) {
            cclegacy = module.c;
        }, null, function (module) {
            TextureFilter = module.T;
            PixelFormat = module.P;
            WrapMode = module.W;
        }, null, function (module) {
            patch_cc_RenderTexture = module.c;
        }],
        execute: (function () {

            const renderTextureProto = jsb.RenderTexture.prototype;
            const textureBaseProto = jsb.TextureBase.prototype;
            renderTextureProto.createNode = null;
            const RenderTexture = exports("R", jsb.RenderTexture);
            RenderTexture.Filter = TextureFilter;
            RenderTexture.PixelFormat = PixelFormat;
            RenderTexture.WrapMode = WrapMode;
            renderTextureProto._serialize = function (ctxForExporting) {
              return {};
            };
            renderTextureProto._deserialize = function (serializedData, handle) {
              const data = serializedData;
              this._width = data.w;
              this._height = data.h;
              this._name = data.n;
              textureBaseProto._deserialize.call(this, data.base, handle);
            };
            const oldReadPixels = renderTextureProto.readPixels;
            renderTextureProto.readPixels = function readPixels(x, y, width, height, buffer) {
              x = x || 0;
              y = y || 0;
              width = width || this.width;
              height = height || this.height;
              let tmpBuffer = oldReadPixels.call(this, x, y, width, height);
              if (tmpBuffer.length == 0) {
                return null;
              }
              buffer = tmpBuffer;
              return buffer;
            };
            cclegacy.RenderTexture = jsb.RenderTexture;
            patch_cc_RenderTexture({
              RenderTexture
            });

        })
    };
}));
