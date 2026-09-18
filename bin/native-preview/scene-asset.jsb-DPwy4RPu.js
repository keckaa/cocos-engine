System.register(['./index-DuJlV67f.js', './decorators-slbsje9p.js', './asset.jsb-BaKWAoNp.js', './global-exports-h5aS7I8G.js'], (function (exports) {
    'use strict';
    var patch_cc_SceneAsset, cclegacy;
    return {
        setters: [null, function (module) {
            patch_cc_SceneAsset = module.b;
        }, null, function (module) {
            cclegacy = module.c;
        }],
        execute: (function () {

            const SceneAsset = exports("S", jsb.SceneAsset);
            cclegacy.SceneAsset = SceneAsset;
            const sceneAssetProto = SceneAsset.prototype;
            Object.defineProperty(sceneAssetProto, 'scene', {
              enumerable: true,
              configurable: true,
              get() {
                if (!this._scene) {
                  this._scene = this.getScene();
                }
                return this._scene;
              },
              set(v) {
                this._scene = v;
                this.setScene(v);
              }
            });
            sceneAssetProto._ctor = function () {
              jsb.Asset.prototype._ctor.apply(this, arguments);
              this._scene = null;
            };
            patch_cc_SceneAsset({
              SceneAsset
            });

        })
    };
}));
