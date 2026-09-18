System.register(['./global-exports-h5aS7I8G.js', './director-C7LA2CyA.js', './deprecated-DBFjT-9T.js', './system-info-DPlhJ1GK.js'], (function (exports) {
    'use strict';
    var game, Game, errorID, settings, SettingsCategory, Enum;
    return {
        setters: [null, null, function (module) {
            game = module.g;
            Game = module.G;
        }, function (module) {
            errorID = module.j;
            settings = module.s;
            SettingsCategory = module.S;
            Enum = module.E;
        }],
        execute: (function () {

            const SortingLayer = {
              default: 0
            };
            game.on(Game.EVENT_POST_SUBSYSTEM_INIT, () => {
              SortingLayers.init();
            });
            class SortingLayers {
              static getSortingPriority(layer = 0, order = 0) {
                return (layer + (1 << 15) << 16 | order + (1 << 15)) >>> 0;
              }
              static getDefaultPriority() {
                return this.getSortingPriority(SortingLayer.default, 0);
              }
              static getLayerIndex(layer = 0) {
                let index = 0;
                if (this.indexMap.has(layer)) {
                  index = this.indexMap.get(layer);
                } else {
                  errorID(2105);
                }
                return index;
              }
              static getLayerIndexByName(name) {
                const id = this.getLayerByName(name);
                return this.getLayerIndex(id);
              }
              static getLayerName(layer = 0) {
                let name = '';
                if (this.nameMap.has(layer)) {
                  name = this.nameMap.get(layer);
                } else {
                  errorID(2105);
                }
                return name;
              }
              static getLayerByName(name) {
                const count = this.nameMap.size;
                const keyIterator = this.nameMap.keys();
                let key = 0;
                for (let i = 0; i < count; i++) {
                  key = keyIterator.next().value;
                  if (this.nameMap.get(key) === name) return key;
                }
                errorID(2106);
                return 0;
              }
              static isLayerValid(id) {
                if (this.indexMap.has(id)) {
                  return true;
                } else {
                  errorID(2105);
                  return false;
                }
              }
              static getBuiltinLayers() {
                return [{
                  id: 0,
                  name: 'default',
                  value: 0
                }];
              }
              static init() {
                let sortingLayers = settings.querySettings(SettingsCategory.ENGINE, 'sortingLayers');
                if (!sortingLayers || sortingLayers.length === 0) {
                  sortingLayers = this.getBuiltinLayers();
                }
                SortingLayers.resetState();
                for (let i = 0; i < sortingLayers.length; i++) {
                  const layer = sortingLayers[i];
                  SortingLayers.setLayer(layer.id, layer.name, layer.value);
                  SortingLayers.Enum[layer.name] = layer.id;
                }
                Enum.update(SortingLayers.Enum);
                Enum.sortList(SortingLayers.Enum, (a, b) => SortingLayers.getLayerIndex(a.value) - SortingLayers.getLayerIndex(b.value));
              }
              static setLayer(layer, layerName, layerIndex) {
                this.nameMap.set(layer, layerName);
                this.indexMap.set(layer, layerIndex);
              }
              static resetState() {
                const oldItem = Object.keys(SortingLayers.Enum);
                for (let i = 0; i < oldItem.length; i++) {
                  delete SortingLayers.Enum[SortingLayers.Enum[oldItem[i]]];
                  delete SortingLayers.Enum[oldItem[i]];
                }
                SortingLayers.indexMap.clear();
                SortingLayers.nameMap.clear();
              }
            } exports("S", SortingLayers);
            SortingLayers.nameMap = new Map();
            SortingLayers.indexMap = new Map();
            SortingLayers.Enum = Enum(SortingLayer);

        })
    };
}));
