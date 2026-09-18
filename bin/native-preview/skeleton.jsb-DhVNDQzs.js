System.register(['./index-DuJlV67f.js', './asset.jsb-BaKWAoNp.js', './decorators-slbsje9p.js', './global-exports-h5aS7I8G.js', './system-info-DPlhJ1GK.js'], (function (exports) {
    'use strict';
    var Mat4, Asset, patch_cc_Skeleton, cclegacy, CCString;
    return {
        setters: [function (module) {
            Mat4 = module.M;
        }, function (module) {
            Asset = module.A;
        }, function (module) {
            patch_cc_Skeleton = module.p;
        }, function (module) {
            cclegacy = module.c;
        }, function (module) {
            CCString = module.b;
        }],
        execute: (function () {

            const Skeleton = exports("S", jsb.Skeleton);
            cclegacy.Skeleton = Skeleton;
            const skeletonProto = Skeleton.prototype;
            Object.defineProperty(skeletonProto, 'bindposes', {
              enumerable: true,
              configurable: true,
              get() {
                return this._bindposes;
              },
              set(v) {
                this._bindposes = v;
                this._setBindposes(v);
              }
            });
            skeletonProto._ctor = function () {
              jsb.Asset.prototype._ctor.apply(this, arguments);
              this._bindposes = [];
            };
            skeletonProto.destroy = function () {
              var _cclegacy$director$ro, _cclegacy$director$ro2;
              (_cclegacy$director$ro = cclegacy.director.root) == null ? undefined : (_cclegacy$director$ro2 = _cclegacy$director$ro.dataPoolManager) == null ? undefined : _cclegacy$director$ro2.releaseSkeleton(this);
              return Asset.prototype.destroy.call(this);
            };
            const oldSkeletonProtoOnLoaded = skeletonProto.onLoaded;
            skeletonProto.onLoaded = function () {
              this._setBindposes(this._bindposes);
              oldSkeletonProtoOnLoaded.call(this);
            };
            patch_cc_Skeleton({
              Skeleton,
              CCString,
              Mat4
            });

        })
    };
}));
