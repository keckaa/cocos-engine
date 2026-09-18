System.register(['./system-info-DPlhJ1GK.js', './global-exports-h5aS7I8G.js', './index-DuJlV67f.js'], (function (exports) {
    'use strict';
    var Enum, BitMask, settings, SettingsCategory, warnID, assertIsTrue, getError, value, log2, legacyCC;
    return {
        setters: [function (module) {
            Enum = module.E;
            BitMask = module.B;
            settings = module.s;
            SettingsCategory = module.S;
            warnID = module.w;
            assertIsTrue = module.k;
            getError = module.g;
            value = module.v;
            log2 = module.m;
        }, function (module) {
            legacyCC = module.l;
        }, null],
        execute: (function () {

            const layerList = {
              NONE: 0,
              IGNORE_RAYCAST: 1 << 20,
              GIZMOS: 1 << 21,
              EDITOR: 1 << 22,
              UI_3D: 1 << 23,
              SCENE_GIZMO: 1 << 24,
              UI_2D: 1 << 25,
              PROFILER: 1 << 28,
              DEFAULT: 1 << 30,
              ALL: 0xffffffff
            };
            class Layers {
              constructor() {}
              static init() {
                const userLayers = settings.querySettings(SettingsCategory.ENGINE, 'customLayers');
                if (!userLayers) return;
                for (let i = 0; i < userLayers.length; i++) {
                  const layer = userLayers[i];
                  Layers.addLayer(layer.name, layer.bit);
                }
              }
              static makeMaskInclude(includes) {
                return includes.reduce((mask, inc) => mask | inc, 0);
              }
              static makeMaskExclude(excludes) {
                return ~Layers.makeMaskInclude(excludes);
              }
              static addLayer(name, bitNum) {
                if (bitNum === undefined) {
                  warnID(16364);
                  return;
                }
                if (bitNum > 19 || bitNum < 0) {
                  warnID(16365);
                  return;
                }
                const val = 1 << bitNum;
                assertIsTrue(!Layers.Enum[name], getError(2104, name));
                Layers.Enum[name] = val;
                value(Layers.Enum, String(val), name);
                Layers.BitMask[name] = val;
                value(Layers.BitMask, String(val), name);
                BitMask.update(Layers.BitMask);
                Enum.update(Layers.Enum);
              }
              static deleteLayer(bitNum) {
                if (bitNum > 19 || bitNum < 0) {
                  warnID(16366);
                  return;
                }
                const val = 1 << bitNum;
                delete Layers.Enum[Layers.Enum[val]];
                delete Layers.Enum[val];
                delete Layers.BitMask[Layers.BitMask[val]];
                delete Layers.BitMask[val];
                BitMask.update(Layers.BitMask);
                Enum.update(Layers.Enum);
              }
              static nameToLayer(name) {
                if (name === undefined) {
                  warnID(16367);
                  return -1;
                }
                return log2(Layers.Enum[name]);
              }
              static layerToName(bitNum) {
                if (bitNum > 31 || bitNum < 0) {
                  warnID(16368);
                  return '';
                }
                return Layers.Enum[1 << bitNum];
              }
            } exports("L", Layers);
            Layers.Enum = Enum(layerList);
            Layers.BitMask = BitMask({
              ...layerList
            });
            legacyCC.Layers = Layers;

        })
    };
}));
