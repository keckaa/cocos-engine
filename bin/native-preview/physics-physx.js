System.register(['./physics-selector-Bxx1aswv.js', './global-exports-h5aS7I8G.js', './index-DuJlV67f.js', './system-info-DPlhJ1GK.js', './physics-enum-BsH--df_.js'], (function (exports) {
    'use strict';
    var selector;
    return {
        setters: [function (module) {
            selector = module.s;
        }, null, null, null, null],
        execute: (function () {

            exports("loadWasmModulePhysX", loadWasmModulePhysX);

            selector.id = 'physx';
            function loadWasmModulePhysX() {
              return Promise.resolve();
            }

        })
    };
}));
