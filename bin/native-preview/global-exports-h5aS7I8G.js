System.register([], (function (exports) {
    'use strict';
    return {
        execute: (function () {

            function tryDefineGlobal (name, value) {
                const _global = typeof window === 'undefined' ? global : window;
                if (typeof _global[name] === 'undefined') {
                    return (_global[name] = value);
                } else {
                    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
                    return _global[name];
                }
            }

            const NATIVE = exports("N", true);
            tryDefineGlobal('CC_WECHAT', false);

            const WECHAT_MINI_PROGRAM = exports("W", false);

            const XIAOMI = exports("X", false);
            tryDefineGlobal('CC_XIAOMI', false);
            tryDefineGlobal('CC_ALIPAY', false);

            const BYTEDANCE = exports("B", false);
            tryDefineGlobal('CC_BYTEDANCE', false);
            tryDefineGlobal('CC_OPPO', false);
            tryDefineGlobal('CC_VIVO', false);
            tryDefineGlobal('CC_HUAWEI', false);
            tryDefineGlobal('CC_MIGU', false);
            tryDefineGlobal('CC_HONOR', false);
            tryDefineGlobal('CC_COCOS_RUNTIME', false);

            const EDITOR = exports("E", false);
            tryDefineGlobal('CC_EDITOR', false);

            const EDITOR_NOT_IN_PREVIEW = exports("b", false);

            const PREVIEW = exports("P", true);
            tryDefineGlobal('CC_PREVIEW', true);
            tryDefineGlobal('CC_BUILD', false);
            tryDefineGlobal('CC_TEST', false);
            tryDefineGlobal('CC_DEBUG', true);

            const DEV = exports("D", true);
            tryDefineGlobal('CC_DEV', true);
            tryDefineGlobal('CC_MINIGAME', false);
            tryDefineGlobal('CC_RUNTIME_BASED', false);
            tryDefineGlobal('CC_SUPPORT_JIT', true);
            tryDefineGlobal('CC_JSB', true);

            const USE_XR = exports("U", true);

            const _global = typeof window === 'undefined' ? global : window;
            const cclegacy = exports("c", {
              _global
            });
            const legacyCC = exports("l", cclegacy);
            cclegacy.internal = {};
            {
              cclegacy._Test = {};
            }
            const engineVersion = exports("e", '3.8.8');
            _global.CocosEngine = legacyCC.ENGINE_VERSION = engineVersion;
            _global.cc = legacyCC;
            const ccwindow = exports("a", typeof globalThis.jsb !== 'undefined' ? typeof jsb.window !== 'undefined' ? jsb.window : globalThis : globalThis);
            _global.ccwindow = ccwindow;

        })
    };
}));
