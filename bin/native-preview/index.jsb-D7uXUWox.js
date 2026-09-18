System.register(['./define-BElxFVlb.js', './director-C7LA2CyA.js'], (function (exports) {
    'use strict';
    return {
        setters: [null, null],
        execute: (function () {

            const InstancedBuffer = exports("I", nr.InstancedBuffer);
            const PipelineStateManager = exports("P", nr.PipelineStateManager);
            let getOrCreatePipelineState = nr.PipelineStateManager.getOrCreatePipelineState;
            nr.PipelineStateManager.getOrCreatePipelineState = function (device, pass, shader, renderPass, ia) {
              return getOrCreatePipelineState(pass, shader, renderPass, ia);
            };

        })
    };
}));
