System.register(['./global-exports-h5aS7I8G.js'], (function (exports, module) {
    'use strict';
    var ccwindow, legacyCC, DEV;
    return {
        setters: [function (module) {
            ccwindow = module.a;
            legacyCC = module.l;
            DEV = module.D;
        }],
        execute: (function () {

            exports({
                A: assert,
                B: BitMask,
                E: Enum,
                F: isValid,
                J: getClassName,
                K: assertID,
                M: contains,
                N: error,
                O: fastRemoveAt$1,
                U: logID,
                X: Eventify,
                _: _resetDebugSetting,
                a: assertsArrayIndex,
                a0: _throw,
                a5: CCClass,
                a6: debugID,
                a7: isDisplayStats,
                a8: setDisplayStats,
                a9: setPropertyEnumType,
                aA: obsolete,
                aD: doValidateMethodWithProps_DEV,
                aF: getFullFormOfProperty,
                aG: popCount,
                aa: setPropertyEnumTypeOnAttrs,
                ae: assertIsNonNullable,
                ag: mixin,
                ah: nextPow2,
                ai: remove,
                ak: isChildClassOf,
                al: getClassById,
                am: callInNextTick,
                an: addon,
                ao: removeIf,
                ap: contains$1,
                aq: sign,
                as: degreesToRadians,
                au: getClassByName,
                aw: getSuper,
                ay: removeAt,
                az: isEmptyObject,
                d: debug,
                e: warn,
                f: isDomNode,
                g: getError,
                h: isCCClassOrFastDefined,
                i: isCCObject,
                j: errorID,
                k: assertIsTrue,
                l: log,
                m: log2,
                o: createMap,
                p: getClassId,
                q: ccenum,
                r: setClassAlias,
                w: warnID,
                x: fastRemove,
                z: fillItems
            });

            var debugInfos = {
            	"1006": "[Action step]. override me",
            	"1007": "[Action update]. override me",
            	"1008": "[Action reverse]. override me",
            	"1031": "Set `setter` to boolean is deprecated. Please don not use like this again.",
            	"1100": "Expected 'data' dict, but not found. Config file: %s",
            	"1101": "Please load the resource first : %s",
            	"1102": "Effect settings not found, effects will not be imported.",
            	"1103": "Success to load scene: %s",
            	"1200": "cocos2d: Director: Error in gettimeofday",
            	"1204": "Running scene should not be null",
            	"1205": "The scene should not be null",
            	"1206": "loadScene: The scene index to load (%s) is out of range.",
            	"1207": "loadScene: Unknown name type to load: '%s'",
            	"1208": "loadScene: Failed to load scene '%s' because '%s' is already being loaded.",
            	"1209": "loadScene: Can not load the scene '%s' because it was not in the build settings before playing.",
            	"1210": "Failed to preload '%s', %s",
            	"1211": "loadScene: The scene index to load (%s) is out of range.",
            	"1212": "loadScene: Unknown name type to load: '%s'",
            	"1213": "loadScene: Failed to load scene '%s' because '%s' is already loading",
            	"1214": "loadScene: Can not load the scene '%s' because it was not in the build settings before playing.",
            	"1215": "Failed to preload '%s', %s",
            	"1216": "Director.runSceneImmediate: scene is not valid",
            	"1217": "Director._initOnEngineInitialized: renderer root initialization failed",
            	"1218": "Forward render pipeline initialized.",
            	"1219": "Deferred render pipeline initialized. Note that non-transparent materials with no lighting will not be rendered, such as builtin-unlit.",
            	"1220": "Failed to set shading scale, pipelineSceneData is invalid.",
            	"1221": "Setting orientation is not supported yet.",
            	"1222": "Failed to initialize render pipeline.",
            	"1223": "Custom pipeline and legacy pipeline are all culled.",
            	"1300": "%s is not in the model pool and cannot be destroyed by destroyModel.",
            	"1400": "'%s' is deprecated, please use '%s' instead.",
            	"1404": "cc.spriteFrameCache is removed, please use cc.loader to load and cache sprite frames of atlas format.",
            	"1406": "'%s.%s' is removed",
            	"1408": "'%s' is removed",
            	"1409": "element type is wrong!",
            	"1502": "cc.scheduler.scheduleCallbackForTarget(): target should be non-null.",
            	"1503": "cc.Scheduler.pauseTarget():target should be non-null",
            	"1504": "cc.Scheduler.resumeTarget():target should be non-null",
            	"1505": "cc.Scheduler.isTargetPaused():target should be non-null",
            	"1506": "warning: you CANNOT change update priority in scheduled function",
            	"1507": "scheduler#scheduleSelector. Selector already scheduled. Updating interval from: %.4f to %.4f",
            	"1508": "Argument callback must not be empty",
            	"1509": "Argument target must be non-nullptr",
            	"1510": "cc.Scheduler: Illegal target which doesn't have id, you should do Scheduler.enableForTarget(target) before all scheduler API usage on target",
            	"1511": "cc.Scheduler: pause state of the scheduled task doesn't match the element pause state in Scheduler, the given paused state will be ignored.",
            	"1513": "cc.Scheduler: scheduler stopped using `__instanceId` as id since v2.0, you should do Scheduler.enableForTarget(target) before all scheduler API usage on target",
            	"1514": "since v3.8.0, `Scheduler.schedule(target, callback, interval)` is deprecated, please use `Scheduler.schedule(callback, target, interval)` instead.",
            	"1607": "removeFromParentAndCleanup is deprecated. Use removeFromParent instead",
            	"1619": "callback function must be non-null",
            	"1620": "interval must be positive",
            	"1623": "Set '%s' to normal node (not persist root node).",
            	"1624": "Replacing with the same sgNode",
            	"1625": "The replacement sgNode should not contain any child.",
            	"1626": "Should not set alpha via 'color', set 'opacity' please.",
            	"1627": "Not support for asynchronous creating node in SG",
            	"1632": "Node name can not include '/'.",
            	"1633": "Internal error, should not remove unknown node from parent.",
            	"1635": "reorderChild: this child is not in children list.",
            	"1636": "Node's zIndex value can't be greater than cc.macro.MAX_ZINDEX, setting to the maximum value",
            	"1637": "Node's zIndex value can't be smaller than cc.macro.MIN_ZINDEX, setting to the minimum value",
            	"1638": "Private node's zIndex can't be set, it will keep cc.macro.MIN_ZINDEX as its value",
            	"1640": "Node %s(%s) has not attached to a scene.",
            	"1800": "cc._EventListenerKeyboard.checkAvailable(): Invalid EventListenerKeyboard!",
            	"1801": "cc._EventListenerTouchOneByOne.checkAvailable(): Invalid EventListenerTouchOneByOne!",
            	"1802": "cc._EventListenerTouchAllAtOnce.checkAvailable(): Invalid EventListenerTouchAllAtOnce!",
            	"1803": "cc._EventListenerAcceleration.checkAvailable():_onAccelerationEvent must be non-nil",
            	"1900": "Invalid parameter.",
            	"2104": "Layer collision. The name of layer (%s) is collided with the name or value of some layer",
            	"2200": "Design resolution not valid",
            	"2201": "should set resolutionPolicy",
            	"2300": "The touches is more than MAX_TOUCHES.",
            	"2301": "Cannot create the same touch object.",
            	"2302": "The touches is more than MAX_TOUCHES, release touch id %s.",
            	"2402": "Forward pipeline startup failed!",
            	"3103": "cc.Texture.addImage(): path should be non-null",
            	"3119": "Lazy init texture with image element failed due to image loading failure: %s",
            	"3120": "Loading texture with unsupported type: '%s'. Add '%s' into 'cc.macro.SUPPORT_TEXTURE_FORMATS' please.",
            	"3121": "Can't find a texture format supported by the current platform! Please add a fallback format in the editor.",
            	"3122": "Error Texture in %s.",
            	"3123": "Set same texture %s.",
            	"3124": "Texture: setMipRange failed because base level is larger than max level",
            	"3300": "Rect width exceeds maximum margin: %s",
            	"3301": "Rect height exceeds maximum margin: %s",
            	"3500": "0 priority is forbidden for fixed priority since it's used for scene graph based priority.",
            	"3501": "Invalid listener type!",
            	"3502": "Can't set fixed priority with scene graph based listener.",
            	"3503": "Invalid parameters.",
            	"3504": "listener must be a cc.EventListener object when adding a fixed priority listener",
            	"3505": "The listener has been registered, please don't register it again.",
            	"3506": "Unsupported listener target.",
            	"3507": "Invalid scene graph priority!",
            	"3508": "If program goes here, there should be event in dispatch.",
            	"3509": "_inDispatch should be 1 here.",
            	"3510": "%s's scene graph node not contains in the parent's children",
            	"3511": "event is undefined",
            	"3512": "Event manager only support scene graph priority for ui nodes which contain UIComponent",
            	"3520": "Device Motion Event request permission: %s",
            	"3521": "Device Motion Event request permission failed: %s",
            	"3601": "The editor property 'playOnFocus' should be used with 'executeInEditMode' in class '%s'",
            	"3602": "Unknown editor property '%s' in class '%s'.",
            	"3603": "Use 'cc.Float' or 'cc.Integer' instead of 'cc.Number' please.",
            	"3604": "Can only indicate one type attribute for %s.",
            	"3605": "The default value of %s is not instance of %s.",
            	"3606": "No needs to indicate the '%s' attribute for %s, which its default value is type of %s.",
            	"3607": "The default value of %s must be an empty string.",
            	"3608": "The type of %s must be CCString, not String.",
            	"3609": "The type of %s must be CCBoolean, not Boolean.",
            	"3610": "The type of %s must be CCFloat or CCInteger, not Number.",
            	"3611": "Can not indicate the '%s' attribute for %s, which its default value is type of %s.",
            	"3612": "%s Just set the default value to 'new %s()' and it will be handled properly.",
            	"3613": "'No need to use 'serializable: false' or 'editorOnly: true' for the getter of '%s.%s', every getter is actually non-serialized.",
            	"3614": "Should not define constructor for cc.Component %s.",
            	"3615": "Each script can have at most one Component.",
            	"3616": "Should not specify class name %s for Component which defines in project.",
            	"3618": "ctor of '%s' can not be another CCClass",
            	"3623": "Can not use 'editor' attribute, '%s' not inherits from Components.",
            	"3625": "[isChildClassOf] superclass should be function type, not",
            	"3626": "Can't remove '%s' because '%s' depends on it.",
            	"3627": "Should not add renderer component (%s) to a Canvas node.",
            	"3628": "Should not add %s to a node which size is already used by its other component.",
            	"3633": "Properties function of '%s' should return an object!",
            	"3634": "Disallow to use '.' in property name",
            	"3637": "Can not declare %s.%s, it is already defined in the prototype of %s",
            	"3639": "Can not apply the specified attribute to the getter of '%s.%s', attribute index: %s",
            	"3640": "'%s': the setter of '%s' is already defined!",
            	"3641": "Can not construct %s because it contains object property.",
            	"3644": "Please define 'type' parameter of %s.%s as the actual constructor.",
            	"3645": "Please define 'type' parameter of %s.%s as the constructor of %s.",
            	"3646": "Unknown 'type' parameter of %s.%s：%s",
            	"3647": "The length of range array must be equal or greater than 2",
            	"3648": "Can not declare %s.%s method, it is already defined in the properties of %s.",
            	"3652": "Failed to `new %s()` under the hood, %s\nIt is used for getting default values declared in TypeScript in the first place.\nPlease ensure the constructor can be called during the script's initialization.",
            	"3653": "Please do not specify \"default\" attribute in decorator of \"%s\" property in \"%s\" class.\nDefault value must be initialized at their declaration:\n\n \n// Before:\n@property({\n  type: cc.SpriteFrame\n  default: null  // <--\n})\nmyProp;\n// After:\n@property({\n  type: cc.SpriteFrame\n})\nmyProp = null;   // <--",
            	"3654": "Please specify a default value for \"%s.%s\" property at its declaration:\n\n \n// Before:\n@property(...)\nmyProp;\n// After:\n@property(...)\nmyProp = 0;",
            	"3655": "Can not specify \"get\" or \"set\"  attribute in decorator for \"%s\" property in \"%s\" class.\nPlease use:\n\n \n@property(...)\nget %s () {\n    ...\n}\n@property\nset %s (value) {\n    ...\n}",
            	"3659": "Violation error: extending enumerations shall have non-overlaped member names or member values",
            	"3660": "You are explicitly specifying `undefined` type to cc property \"%s\" of cc class \"%s\".\nIs this intended? If not, this may indicate a circular reference.\nFor example:\n\n \n// foo.ts\nimport { _decorator } from 'cc';\nimport { Bar } from './bar';  // Given that './bar' also reference 'foo.ts'.\n                              // When importing './bar', execution of './bar' is hung on to wait execution of 'foo.ts',\n                              // the `Bar` imported here is `undefined` until './bar' finish its execution.\n                              // It leads to that\n@_decorator.ccclass           //  ↓\nexport class Foo {            //  ↓\n    @_decorator.type(Bar)     //  → is equivalent to `@_decorator.type(undefined)`\n    public bar: Bar;          // To eliminate this error, either:\n                              // - Refactor your module structure(recommended), or\n                              // - specify the type as cc class name: `@_decorator.type('Bar'/* or any name you specified for `Bar` */)`\n}",
            	"3700": "internal error: _prefab is undefined",
            	"3701": "Failed to load prefab asset for node '%s'",
            	"3702": "The json file of asset %s is empty or missing.",
            	"3800": "The target can not be made persist because it's not a cc.Node or it doesn't have _id property.",
            	"3801": "The node can not be made persist because it's not under root node.",
            	"3802": "The node can not be made persist because it's not in current scene.",
            	"3803": "The target can not be made persist because it's not a cc.Node or it doesn't have _id property.",
            	"3804": "getComponent: Type must be non-nil",
            	"3805": "Can't add component '%s' because %s already contains the same component.",
            	"3806": "Can't add component '%s' to %s because it conflicts with the existing '%s' derived component.",
            	"3807": "addComponent: Failed to get class '%s'",
            	"3808": "addComponent: Should not add component ('%s') when the scripts are still loading.",
            	"3809": "addComponent: The component to add must be a constructor",
            	"3810": "addComponent: The component to add must be child class of cc.Component",
            	"3811": "_addComponentAt: The component to add must be a constructor",
            	"3812": "_addComponentAt: Index out of range",
            	"3813": "removeComponent: Component must be non-nil",
            	"3814": "Argument must be non-nil",
            	"3815": "Component not owned by this entity",
            	"3816": "Node '%s' is already activating",
            	"3817": "Sorry, the component of '%s' which with an index of %s is corrupted! It has been removed.",
            	"3818": "Failed to read or parse project.json",
            	"3819": "Warning: target element is not a DIV or CANVAS",
            	"3820": "The renderer doesn't support the renderMode %s",
            	"3821": "Cannot change hierarchy while activating or deactivating the parent.",
            	"3822": "addComponent: Cannot add any component to the scene.",
            	"3823": "The enabled component (id: %s, name: %s) doesn't have a valid node",
            	"3900": "Invalid clip to add",
            	"3901": "Invalid clip to remove",
            	"3902": "clip is defaultClip, set force to true to force remove clip and animation state",
            	"3903": "animation state is playing, set force to true to force stop and remove clip and animation state",
            	"3904": "motion path of target [%s] in prop [%s] frame [%s] is not valid",
            	"3905": "sprite frames must be an Array.",
            	"3906": "Can't find easing type [%s]",
            	"3907": "Animation state is not playing or already removed",
            	"3912": "already-playing",
            	"3920": "Current context does not allow root motion.",
            	"3921": "You provided a ill-formed track path. The last component of track path should be property key, or the setter should not be empty.",
            	"3923": "Root motion is ignored since root bone could not be located in animation.",
            	"3924": "Root motion is ignored since the root bone could not be located in scene.",
            	"3925": "Target of hierarchy path should be of type Node.",
            	"3926": "Node \"%s\" has no path \"%s\".",
            	"3927": "Target of component path should be of type Node.",
            	"3928": "Node \"%s\" has no component \"%s\".",
            	"3929": "Target object has no property \"%s\".",
            	"3930": "Can not decide type for untyped track: runtime binding does not provide a getter.",
            	"3931": "Can not decide type for untyped track: got a unsupported value from runtime binding.",
            	"3932": "Common targets should only target Vectors/`Size`/`Color`.",
            	"3933": "Each curve that has common target should be numeric curve and targets string property.",
            	"3934": "Misconfigured legacy curve: the first keyframe value is number but others aren't.",
            	"3935": "We don't currently support conversion of \\`CubicSplineQuatValue\\`.",
            	"3936": "Instancing/Batching enabled for non-baked skinning model or used AnimationController '%s', this may result in unexpected rendering artifacts. Consider turning it off in the material if you do not intend to do this.",
            	"3937": "Previous error occurred when instantiating animation clip %s on node %s.",
            	"3938": "'%s' is not found from '%s'. It's specified as the root node to play animation clip '%s'.",
            	"3940": "Error when animation attempted to bind material uniform target: target %s is not a material.",
            	"3941": "Error when animation attempted to bind material uniform target: material %s has no recorded pass %s.",
            	"3942": "Error when animation attempted to bind material uniform target: material %s at pass %s has no recorded uniform %s.",
            	"3943": "Error when animation attempted to bind material uniform target: material %s at pass %s's uniform %s has no recorded channel %s.",
            	"4003": "Label font size can't be shirnked less than 0!",
            	"4004": "force notify all fonts loaded!",
            	"4011": "Property spriteFrame of Font '%s' is invalid. Using system font instead.",
            	"4012": "The texture of Font '%s' must be already loaded on JSB. Using system font instead.",
            	"4013": "Sorry, lineHeight of system font not supported on JSB.",
            	"4200": "MaskType: IMAGE_STENCIL only support WebGL mode.",
            	"4201": "The alphaThreshold invalid in Canvas Mode.",
            	"4202": "The inverted invalid in Canvas Mode.",
            	"4300": "Can not found the %s page.",
            	"4301": "Can not add a page without UITransform.",
            	"4302": "Can not set the scroll view content when it hasn't UITransform or its parent hasn't UITransform.",
            	"4303": "The %s scrollBar on the '%s' node is not available, please check it.",
            	"4400": "Invalid RichText img tag! The sprite frame name can't be found in the ImageAtlas!",
            	"4500": "Graphics: There is no model in %s.",
            	"4501": "Graphics feature is not enabled in 'Project Settings -> Feature Cropping', %s",
            	"4600": "Script attached to '%s' is missing or invalid.",
            	"4601": "Failed to load wasm module, WebAssembly is not supported on this platform, but as a fallback Asm.js module is culled by mistake.",
            	"4700": "The dom control is not created!",
            	"4800": "unknown asset type",
            	"4901": "loadRes: should not specify the extname in %s %s",
            	"4902": "No need to release non-cached asset.",
            	"4914": "Resources url '%s' does not exist.",
            	"4915": "Pack indices and data do not match in size",
            	"4916": "Failed to download package for %s",
            	"4921": "Invalid pipe or invalid index provided!",
            	"4922": "The pipe to be inserted is already in the pipeline!",
            	"4923": "Uuid Loader: Parse asset [ %s ] failed : %s",
            	"4924": "JSON Loader: Input item doesn't contain string content",
            	"4925": "Uuid Loader: Deserialize asset [ %s ] failed : %s",
            	"4926": "Audio Downloader: no web audio context.",
            	"4927": "Audio Downloader: audio not supported on this browser!",
            	"4928": "Load %s failed!",
            	"4929": "Load Webp ( %s ) failed",
            	"4930": "Load image ( %s ) failed",
            	"4932": "Since v1.10, for any atlas (\"%s\") in the \"resources\" directory, it is not possible to find the contained SpriteFrames via `loadRes`, `getRes` or `releaseRes`. Load the SpriteAtlas first and then use `spriteAtlas.getSpriteFrame(name)` instead please.",
            	"4933": "Download Font [ %s ] failed, using Arial or system default font instead",
            	"4934": "Please assure that the full path of sub asset is correct!",
            	"4935": "Failed to skip prefab asset while deserializing PrefabInfo",
            	"5000": "You are trying to destroy a object twice or more.",
            	"5001": "object not yet destroyed",
            	"5100": "Not a plist file!",
            	"5200": "Warning: localStorage isn't enabled. Please confirm browser cookie or privacy option",
            	"5201": "browser don't support web audio",
            	"5202": "This feature supports WebGL render mode only.",
            	"5203": "Audio buffer cache %s has not been added.",
            	"5204": "Audio buffer %s has been cached.",
            	"5300": "Type of target to deserialize not matched with data: target is %s, data is %s",
            	"5301": "Can not find script '%s'",
            	"5302": "Can not find class '%s'",
            	"5303": "Failed to deserialize %s, missing _deserialize function.",
            	"5304": "Unable to deserialize version %s data.",
            	"5402": "cc.js.addon called on non-object:",
            	"5403": "cc.js.mixin: arguments must be type object:",
            	"5404": "The base class to extend from must be non-nil",
            	"5405": "The class to extend must be non-nil",
            	"5406": "Class should be extended before assigning any prototype members.",
            	"5500": "'notify' can not be used in 'get/set' !",
            	"5501": "'notify' must be used with 'default' !",
            	"5507": "The 'default' attribute of '%s.%s' must be an array",
            	"5508": "Invalid type of %s.%s",
            	"5510": "The 'type' attribute of '%s.%s' can not be 'Number', use cc.Float or cc.Integer instead please.",
            	"5511": "The 'type' attribute of '%s.%s' is undefined when loading script",
            	"5512": "Can not serialize '%s.%s' because the specified type is anonymous, please provide a class name or set the 'serializable' attribute of '%s.%s' to 'false'.",
            	"5513": "The 'default' value of '%s.%s' should not be used with a 'get' function.",
            	"5514": "The 'default' value of '%s.%s' should not be used with a 'set' function.",
            	"5515": "The 'default' value of '%s.%s' can not be an constructor. Set default to null please.",
            	"5517": "'%s.%s' hides inherited property '%s.%s'. To make the current property override that implementation, add the `override: true` attribute please.",
            	"5601": "Can not get current scene.",
            	"5602": "Scene is destroyed",
            	"5603": "reference node is destroyed",
            	"5700": "no %s or %s on %s",
            	"5800": "%s.lerp not yet implemented.",
            	"5801": "%s.clone not yet implemented.",
            	"5802": "%s.equals not yet implemented.",
            	"5900": "MotionStreak only support WebGL mode.",
            	"5901": "cc.MotionStreak.getOpacity has not been supported.",
            	"5902": "cc.MotionStreak.setOpacity has not been supported.",
            	"6000": "Custom should not be false if file is not specified.",
            	"6001": "The new %s must not be NaN",
            	"6017": "Incomplete or corrupt PNG file",
            	"6018": "Invalid filter algorithm: %s",
            	"6019": "Invalid byte order value.",
            	"6020": "You forgot your towel!",
            	"6021": "Unknown Field Tag: %s",
            	"6022": "Too many bits requested",
            	"6023": "No bits requested",
            	"6024": "Cannot recover from missing StripByteCounts",
            	"6025": "Cannot handle sub-byte bits per sample",
            	"6026": "Cannot handle sub-byte bits per pixel",
            	"6027": "Palette image missing color map",
            	"6028": "Unknown Photometric Interpretation: %s",
            	"6029": "Unkown error",
            	"6030": "cc.ParticleSystem: error decoding or ungzipping textureImageData",
            	"6031": "cc.ParticleSystem: unknown image format with Data",
            	"6032": "cc.ParticleSystem.initWithDictionary() : error loading the texture",
            	"6033": "cc.ParticleSystem: not allowing create to be invoked twice with different particle system",
            	"6034": "cc.ParticleSystem: shouldn't be initialized repetitively, otherwise there will be potential leak",
            	"6035": "cc.ParticleSystem: change material failed, please use proper particle material",
            	"6036": "cc.ParticleSystem: life time should bigger than 1 or buffer will be insufficient",
            	"6400": "asset.url is not usable in core process",
            	"6402": "AssetLibrary has already been initialized!",
            	"6500": "Widget target must be one of the parent nodes of it",
            	"6600": "collider not added or already removed",
            	"6601": "Can't find testFunc for (%s, $s).",
            	"6700": "Can't init canvas '%s' because it conflicts with the existing '%s', the scene should only have one active canvas at the same time.",
            	"6705": "Argument must be non-nil",
            	"6706": "Priority can't be set in RenderRoot2D node",
            	"6800": "Callback of event must be non-nil",
            	"6801": "The message must be provided",
            	"6900": "The thing you want to instantiate must be an object",
            	"6901": "The thing you want to instantiate is nil",
            	"6902": "The thing you want to instantiate is destroyed",
            	"6903": "The instantiate method for given asset do not implemented",
            	"6904": "Can not instantiate array",
            	"6905": "Can not instantiate DOM element",
            	"7100": "%s already defined in Enum.",
            	"7101": "Sorry, 'cc.Enum' not available on this platform, please report this error here: <https://github.com/cocos-creator/engine/issues/new>",
            	"7200": "Method 'initWithTMXFile' is no effect now, please set property 'tmxAsset' instead.",
            	"7201": "Method 'initWithXML' is no effect now, please set property 'tmxAsset' instead.",
            	"7202": "Add component TiledLayer into node failed.",
            	"7203": "Property 'mapLoaded' is unused now. Please write the logic to the callback 'start'.",
            	"7210": "TMX Hexa zOrder not supported",
            	"7211": "TMX invalid value",
            	"7215": "cocos2d: Warning: TMX Layer %s has no tiles",
            	"7216": "cocos2d: TMXFormat: Unsupported TMX version: %s",
            	"7217": "cocos2d: TMXFomat: Unsupported orientation: %s",
            	"7218": "cc.TMXMapInfo.parseXMLFile(): unsupported compression method",
            	"7219": "cc.TMXMapInfo.parseXMLFile(): Only base64 and/or gzip/zlib maps are supported",
            	"7221": "cc.TMXMapInfo.parseXMLFile(): Texture '%s' not found.",
            	"7222": "Parse %s failed.",
            	"7236": "cc.TMXLayer.getTileAt(): TMXLayer: the tiles map has been released",
            	"7237": "cc.TMXLayer.getTileGIDAt(): TMXLayer: the tiles map has been released",
            	"7238": "cc.TMXLayer.setTileGID(): TMXLayer: the tiles map has been released",
            	"7239": "cc.TMXLayer.setTileGID(): invalid gid: %s",
            	"7240": "cc.TMXLayer.getTileFlagsAt(): TMXLayer: the tiles map has been released",
            	"7241": "cc.TiledMap.initWithXML(): Map not found. Please check the filename.",
            	"7242": "TiledLayer.addUserNode node has been added.",
            	"7243": "TiledLayer.removeUserNode node is not exist",
            	"7401": "Failed to set _defaultArmatureIndex for '%s' because the index is out of range.",
            	"7402": "Failed to set _animationIndex for '%s' because the index is out of range.",
            	"7501": "Failed to set _defaultSkinIndex for '%s' because the index is out of range.",
            	"7502": "Failed to set _animationIndex for '%s' because its skeletonData is invalid.",
            	"7503": "Failed to set _animationIndex for '%s' because the index is out of range.",
            	"7504": "Can not render dynamic created SkeletonData",
            	"7506": "Failed to load spine atlas '$s'",
            	"7507": "Please re-import '%s' because its textures is not initialized! (This workflow will be improved in the future.)",
            	"7508": "The atlas asset of '%s' is not exists!",
            	"7509": "Spine: Animation not found: %s",
            	"7510": "Spine: Animation not found: %s",
            	"7511": "Spine: Invalid input!",
            	"7600": "The context of RenderTexture is invalid.",
            	"7601": "cc.RenderTexture._initWithWidthAndHeightForWebGL() : only RGB and RGBA formats are valid for a render texture;",
            	"7602": "Could not attach texture to the framebuffer",
            	"7603": "clearDepth isn't supported on Cocos2d-Html5",
            	"7604": "saveToFile isn't supported on Cocos2d-Html5",
            	"7605": "newCCImage isn't supported on Cocos2d-Html5",
            	"7606": "GFXTexture is null",
            	"7607": "readPixels buffer size smaller than %d",
            	"7700": "On the web is always keep the aspect ratio",
            	"7701": "Can't know status",
            	"7702": "Video player's duration is not ready to get now!",
            	"7703": "Video Downloader: video not supported on this browser!",
            	"7800": "Web does not support loading",
            	"7801": "Web does not support query history",
            	"7802": "Web does not support query history",
            	"7803": "The current browser does not support the GoBack",
            	"7804": "The current browser does not support the GoForward",
            	"7805": "Web does not support zoom",
            	"7900": "cc.math.Matrix3.assign(): current matrix equals matIn",
            	"7901": "cc.math.mat4Assign(): pOut equals pIn",
            	"7902": "cc.mat.Matrix4.assignFrom(): mat4 equals current matrix",
            	"7903": "cc.math.Matrix4 equal: pMat1 and pMat2 are same object.",
            	"7904": "cc.math.Matrix4.extractPlane: Invalid plane index",
            	"7905": "cc.math.mat4Assign(): pOut equals pIn",
            	"7906": "cc.mat.Matrix4.assignFrom(): mat4 equals current matrix",
            	"7907": "cc.math.Matrix4 equals: pMat1 and pMat2 are same object.",
            	"7908": "Invalid matrix mode specified",
            	"7909": "current quaternion is an invalid value",
            	"8000": "Can't handle this field type or size",
            	"8001": "No bytes requested",
            	"8002": "Too many bytes requested",
            	"8003": "Missing StripByteCounts!",
            	"8100": "cocos2d: ERROR: Failed to compile shader:\n %s",
            	"8101": "cocos2d: ERROR: Failed to compile vertex shader",
            	"8102": "cocos2d: ERROR: Failed to compile fragment shader",
            	"8103": "cc.GLProgram.link(): Cannot link invalid program",
            	"8104": "cocos2d: ERROR: Failed to link program: %s",
            	"8105": "cocos2d: cc.shaderCache._loadDefaultShader, error shader type",
            	"8106": "Please load the resource firset : %s",
            	"8107": "cc.GLProgram.getUniformLocationForName(): uniform name should be non-null",
            	"8108": "cc.GLProgram.getUniformLocationForName(): Invalid operation. Cannot get uniform location when program is not initialized",
            	"8109": "modelView matrix is undefined.",
            	"8200": "Please set node's active instead of rigidbody's enabled.",
            	"8300": "Should only one camera exists, please check your project.",
            	"8301": "Camera does not support Canvas Mode.",
            	"8302": "Camera.viewport is deprecated, please use setViewportInOrientedSpace instead.",
            	"8400": "Wrong type arguments, 'filePath' must be a String.",
            	"9000": "Stencil manager does not support level bigger than %d in this device.",
            	"9001": "Stencil manager is already empty, cannot pop any mask",
            	"9002": "Failed to request any buffer from a mesh buffer without accessor",
            	"9003": "The internal state of LinearBufferAccessor have severe issue and irreversible, please check the reason",
            	"9004": "Failed to allocate chunk in StaticVBAccessor, the requested buffer might be too large: %d bytes",
            	"9005": "BATCHER2D_MEM_INCREMENT is too large, the Max value for BATCHER2D_MEM_INCREMENT is 2303KB (smaller than 65536 *9* 4 / 1024 = 2304KB)",
            	"9006": "QuadRenderData is removed, please use MeshRenderData instead.",
            	"9007": "Since v3.6, Because mask changes the inheritance relationship, you can directly manipulate the rendering components under the same node to complete the operation.",
            	"9008": "request fullscreen is not supported on this platform.",
            	"9009": "exit fullscreen is not supported on this platform.",
            	"9100": "texture size exceeds current device limits %d/%d",
            	"9101": "The length of the TypedArrayBuffer must be an integer.",
            	"9201": "Cannot access game frame or container.",
            	"9202": "Setting window size is not supported.",
            	"9300": "The current buffer beyond the limit in ui static component, please reduce the amount",
            	"9301": "The UI has not been initialized",
            	"9302": "Can't getGFXSampler with out device",
            	"9600": "[Physics]: please check to see if physics modules are included",
            	"9610": "[Physics]: cannon.js physics system doesn't support capsule collider",
            	"9611": "[Physics]: builtin physics system doesn't support mesh collider",
            	"9612": "[Physics]: builtin physics system doesn't support cylinder collider",
            	"9613": "[Physics]: cannon.js physics system doesn't support hinge drive and angular limit",
            	"9620": "[Physics][Ammo]: changing the mesh is not supported after the initialization is completed",
            	"9630": "[Physics]: A dynamic rigid body can not have the following collider shapes: Terrain, Plane and Non-convex Mesh. Node name: %s",
            	"9640": "[Physics][builtin]: sweep functions are not supported in builtin",
            	"9641": "[Physics][cannon.js]: sweep functions are not supported in cannon.js",
            	"9642": "[Physics] PhysicsSystem initDefaultMaterial() Failed to load builtinMaterial.",
            	"9643": "[Physics] Failed to load user customized default physics material: %s, will fallback to built-in default physics material",
            	"9644": "[Physics] Failed to find ear. There might be self-intersection in the polygon.",
            	"10001": "The sub-mesh contains %d vertices, which beyonds the capability (%d vertices most) of renderer of your platform.",
            	"10002": "Sub-mesh may include at most %d morph targets, but you specified %d.",
            	"11000": "WebGL context lost.",
            	"12001": "BlendFactors are disabled when using custom material, please modify the blend state in the material instead.",
            	"12002": "Can't add renderable component to this node because it already have one.",
            	"12004": "SubModel can only support %d passes.",
            	"12005": "Material already initialized, request aborted.",
            	"12006": "Pass already destroyed.",
            	"12007": "This is old usage, please swap the parameters.",
            	"12008": "GeometryRenderer: too many lines.",
            	"12009": "GeometryRenderer: too many triangles.",
            	"12010": "PassUtils: illegal uniform handle, accessing uniform at offset %d",
            	"12011": "Pass: setUniform is invoked with incompatible uniform data type for binding %d, expected type is %s",
            	"12012": "Can't set a material instance to a sharedMaterial slot",
            	"12100": "The font size is too big to be fitted into texture atlas. Please switch to other label cache modes or choose a smaller font size.",
            	"12101": "The asset %s has been destroyed!",
            	"12102": "Base pass cannot override states, please use pass instance instead.",
            	"12103": "Custom pipeline create shader %s failed. Please reimport all effects (Menu->Developer->Refresh All Effect) and restart creator.",
            	"12104": "Create shader %s failed.",
            	"12105": "Pass resources incomplete.",
            	"12106": "Cannot patch non-builtin macros.",
            	"12107": "Custom pipeline invalid render pass, program: %s. Please reimport all effects (Menu->Developer->Refresh All Effect) and restart creator.",
            	"12108": "Custom pipeline invalid render phase, program: %s. Please reimport all effects (Menu->Developer->Refresh All Effect) and restart creator.",
            	"12109": "custom-pipeline module not available.",
            	"12110": "MaterialPass passID in legacy pipeline is wrongly initialized.",
            	"13100": "Incorrect CCON magic.",
            	"13101": "Unknown CCON version number: %d.",
            	"13102": "CCON Format error.",
            	"13103": "Can not encode CCON binary: lack of text encoder.",
            	"13104": "Can not decode CCON binary: lack of text decoder.",
            	"14000": "State machine matched too many transitions(greater than %s) during this frame: %s.",
            	"14100": "Pool.destroy no longer take a function as parameter, Please specify destruct function in the construction of Pool instead",
            	"14200": "Can not update a static mesh.",
            	"14201": "The primitiveIndex is out of range.",
            	"14202": "meshopt asm decoder initialized",
            	"14203": "meshopt wasm decoder initialized",
            	"14204": "meshopt decoder error: %d",
            	"14300": "Can not keep world transform due to the zero scaling of parent node",
            	"14400": "Spline error: less than 2 knots.",
            	"14401": "Spline error: less than 4 knots or not a multiple of 4.\n\n<!-- Rendering algorithm reserved: 15000 - 16000 -->",
            	"15000": "Can not find corresponding diffuse map for environment lighting, use hemisphere diffuse instead, change environment lighting type to regenerate diffuse map",
            	"15001": "Can not find environment map, disable IBL lighting",
            	"15002": "Diffuse map resource is missing, please change environment lighting type to regenerate resource",
            	"15003": "The shadow visible distance is so small that CSM stratification is not effective, Please change the value of shadowDistance so that it is 10 times greater than 0.1",
            	"15004": "The native folder may be generated from older versions, please refer <https://docs.cocos.com/creator/manual/en/release-notes/> to upgrade.",
            	"15100": "Camera '%s' clear flag is skybox, but skybox is disabled,  may cause strange background effect, please set camera clear flag to solid color.",
            	"16000": "'%s' is deprecated since v%s.",
            	"16001": "'%s' is deprecated since v%s, please use '%s' instead.",
            	"16002": "'%s' is removed since v%s.",
            	"16003": "'%s' is removed since v%s, please use '%s' instead.",
            	"16101": "The effect('%s') you are looking for does not exist, please confirm the effect name in the editor. NOTE: Since 3.6, the name of the built-in effect has been changed to its name in the editor, please check it out. More information please refer to <https://docs.cocos.com/creator/manual/en/shader/effect-inspector.html>",
            	"16201": "The asset replacing failed, can not found override asset('%s') for '%s'",
            	"16300": "node '%s' doesn't have any UIRenderer component, this component will not work. please add UIRenderer component first",
            	"16301": "node '%s' doesn't have any ModelRenderer component, this component will not work. please add ModelRenderer component first",
            	"16302": "There is no reflection probe in the scene or no probe is near the current object. No reflection probe will take effect on this object. Please create a new reflection probe or move existing ones closer.",
            	"16303": "Skin material needs floating-point render target, please check ENABLE_FLOAT_OUTPUT define in Project Settings--Macro",
            	"16304": "Skin material may need more accurate calculations, please select a head model of standard size, check the isGlobalStandardSkinObject option in the MeshRender component.",
            	"16305": "failed to stop accelerometer",
            	"16306": "The data must have positions field",
            	"16307": "please change type to sprite_stencil first",
            	"16308": "illegal index count!",
            	"16309": "Unsupported Format, convert to WebGL internal format failed.",
            	"16310": "Unsupported Format, convert to WebGL format failed.",
            	"16311": "Unsupported GLType, convert to GL type failed.",
            	"16312": "Unsupported GLType, convert to TypedArrayConstructor failed.",
            	"16313": "Unsupported GLType, convert to Type failed.",
            	"16314": "Unsupported GLType, get type failed.",
            	"16315": "Unsupported BufferType, create buffer failed.",
            	"16316": "Unsupported BufferType, update buffer failed.",
            	"16317": "Unsupported TextureType, create texture failed.",
            	"16318": "glCheckFramebufferStatus() - FRAMEBUFFER_INCOMPLETE_ATTACHMENT",
            	"16319": "glCheckFramebufferStatus() - FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT",
            	"16320": "glCheckFramebufferStatus() - FRAMEBUFFER_INCOMPLETE_DIMENSIONS",
            	"16321": "glCheckFramebufferStatus() - FRAMEBUFFER_UNSUPPORTED",
            	"16322": "Unsupported ShaderType.",
            	"16323": "%s in '%s' compilation failed.",
            	"16324": "Shader source dump: %s",
            	"16325": "Shader '%s' compilation succeeded.",
            	"16326": "Failed to link shader: %s",
            	"16327": "Unsupported GL texture type, copy buffer to texture failed.",
            	"16328": "Command 'draw' must be recorded inside a render pass.",
            	"16329": "Command 'updateBuffer' must be recorded outside a render pass.",
            	"16330": "Command 'copyBufferToTexture' must be recorded outside a render pass.",
            	"16331": "InputAssemblerInfo.vertexBuffers is null.",
            	"16332": "Illegal index buffer stride.",
            	"16333": "This device does not support WebGL.",
            	"16334": "A Class already exists with the same %s : %s. %s",
            	"16335": "\"%s\" has already been set as name or alias of another class.",
            	"16336": "\"%s\" has already been set as id or alias of another class.",
            	"16337": "can not support canvas rendering in 3D",
            	"16338": "The '_$erialized' prop in MissingScript is missing. Please contact jare.",
            	"16339": "Error props: ['%s']",
            	"16340": "Error when checking MissingScript 5, %s",
            	"16341": "The '_$erialized' prop of MissingScript is missing. Will force the raw data to be save.",
            	"16342": "Error props: ['%s']. Please contact jare.",
            	"16343": "Unable to stash previously serialized data. %s",
            	"16344": "Error when checking MissingScript 6, %s",
            	"16345": "uniform '%s' must have a count",
            	"16346": "Invalid GFX API!",
            	"16347": "The number of mipmaps of each face is different.",
            	"16348": "builtin UBO '%s' not available!",
            	"16349": "builtin samplerTexture '%s' not available!",
            	"16350": "The asset %s is missing!",
            	"16351": "the native asset of %s is missing!",
            	"16352": "The asset %s is invalid for some reason, detail message: %s, stack: %s",
            	"16353": "Can't find letter in this bitmap-font",
            	"16354": "Can't find letter definition in texture atlas %s for letter:%s",
            	"16355": "Can't find letter definition in font family %s for letter: %s",
            	"16356": "wrong format of version when compare version",
            	"16357": "should use Vec3.multiply for vector * vector operation",
            	"16358": "should use Vec3.scale for vector * scalar operation",
            	"16359": "should use Vec2.multiply for vector * vector operation",
            	"16360": "should use Vec2.scale for vector * scalar operation",
            	"16361": "should use Vec4.multiply for vector * vector operation",
            	"16362": "should use Vec4.scale for vector * scalar operation",
            	"16363": "Unable to get device",
            	"16364": "bitNum can't be undefined",
            	"16365": "maximum layers reached.",
            	"16366": "do not change buildin layers.",
            	"16367": "name can't be undefined",
            	"16368": "Unable to access unknown layer.",
            	"16369": "unknown define type '%s'",
            	"16370": "Shaders in material asset '%s' cannot be modified at runtime, please instantiate the material first.",
            	"16371": "Pipeline states in material asset '%s' cannot be modified at runtime, please instantiate the material first.",
            	"16372": "illegal pass index: %s.",
            	"16373": "illegal property name: %s.",
            	"16374": "Unexpected attribute!",
            	"16375": "Unexpected: failed to create morph texture?",
            	"16376": "The fnt config is not exists!",
            	"16377": "SpriteAtlas is null.",
            	"16378": "node '%s' doesn't have any renderable component",
            	"16379": "cannot resize buffer views!",
            	"16380": "cannot update through buffer views!",
            	"16381": "Profiler._stats is deprecated, please use Profiler.stats instead.",
            	"16382": "reverse: could not reverse a non-relative action",
            	"16383": "Need 'clone' for custom prop '%s'",
            	"16384": "Need 'add' for custom prop '%s'",
            	"16385": "Need 'sub' for custom prop '%s' in reverse mode",
            	"16386": "TweenAction: '%s' can't be converted to number",
            	"16387": "Wrong return type for 'progress', number or string needed",
            	"16388": "reverse: current tween could not be reversed, empty actions",
            	"16389": "pause: tween wasn't started, can't pause",
            	"16390": "resume: tween wasn't started, can't resume",
            	"16391": "reverse: could not find action id %s",
            	"16392": "Please set target to tween first",
            	"16393": "start: no actions in Tween",
            	"16394": "repeatForever: the last action is not ActionInterval",
            	"16395": "reverseTime: the last action is not ActionInterval",
            	"16396": "tweenUtil' is deprecated, please use 'tween' instead",
            	"16397": "ProgressBar FILLED mode only works when barSprite's Type is FILLED!",
            	"16398": "ProgressBar non-FILLED mode only works when barSprite's Type is non-FILLED!",
            	"16399": "CopyTextureToBuffers: not supported texture target.",
            	"16400": "Limit values to be greater than 0",
            	"16401": "beginRenderPass: Only primary command buffer is supported.",
            	"16402": "execute is not supported.",
            	"16403": "GPU memory alias is not supported",
            	"16404": "Block '%s' does not bound",
            	"16405": "This device does not support WebGL2",
            	"16406": "Can't find the spriteFrame of tilesets %s",
            	"16407": "Spline error: invalid mode",
            	"16408": "[Physics2D] b2PolygonShape failed to decompose polygon into convex polygons, node name: %s",
            	"16409": "setVertexEffectDelegate is deprecated since spine 4.2.",
            	"16410": "Debug bones or slots is invalid in cached mode.",
            	"16411": "Slots visible range can not be modified in cached mode.",
            	"16412": "Track index can not greater than 0 in cached mode.",
            	"16413": "Track index can not greater than 0 in cached mode.",
            	"16414": "'getCurrent' interface can not be invoked in cached mode.",
            	"16415": "cached mode not support setMix!!!",
            	"16416": "'clearTracks' interface can not be invoked in cached mode.",
            	"16417": "'clearTrack' interface can not be invoked in cached mode.",
            	"16418": "Debug bones or slots is invalid in cached mode.",
            	"16419": "Spine version not supported.",
            	"0100": "%s not yet implemented.",
            	"0200": "You should specify a valid DOM canvas element."
            };

            const ccdocument = ccwindow.document;
            let logList = null;
            let ccLog = console.log.bind(console);
            let ccWarn = ccLog;
            let ccError = ccLog;
            let ccAssert = (condition, message, ...optionalParams) => {
              if (!condition) {
                console.log(`ASSERT: ${formatString(message, ...optionalParams)}`);
              }
            };
            let ccDebug = ccLog;
            function formatString(...data) {
              return legacyCC.js.formatStr.apply(null, data);
            }
            function log(...data) {
              return ccLog(...data);
            }
            function warn(...data) {
              return ccWarn(...data);
            }
            function error(...data) {
              return ccError(...data);
            }
            function assert(condition, message, ...optionalParams) {
              return ccAssert(condition, message, ...optionalParams);
            }
            function debug(...data) {
              return ccDebug(...data);
            }
            function _resetDebugSetting(mode) {
              ccLog = ccWarn = ccError = ccAssert = ccDebug = () => {};
              if (mode === DebugMode.NONE) {
                return;
              }
              if (mode > DebugMode.ERROR) {
                const logToWebPage = msg => {
                  if (!legacyCC.game.canvas) {
                    return;
                  }
                  if (!logList) {
                    const logDiv = ccdocument.createElement('Div');
                    logDiv.setAttribute('id', 'logInfoDiv');
                    logDiv.setAttribute('width', '200');
                    const height = legacyCC.game.canvas.height;
                    logDiv.setAttribute('height', `${height}`);
                    const logDivStyle = logDiv.style;
                    logDivStyle.zIndex = '99999';
                    logDivStyle.position = 'absolute';
                    logDivStyle.top = logDivStyle.left = '0';
                    logList = ccdocument.createElement('textarea');
                    logList.setAttribute('rows', '20');
                    logList.setAttribute('cols', '30');
                    logList.setAttribute('disabled', 'true');
                    const logListStyle = logList.style;
                    logListStyle.backgroundColor = 'transparent';
                    logListStyle.borderBottom = '1px solid #cccccc';
                    logListStyle.borderTopWidth = logListStyle.borderLeftWidth = logListStyle.borderRightWidth = '0px';
                    logListStyle.borderTopStyle = logListStyle.borderLeftStyle = logListStyle.borderRightStyle = 'none';
                    logListStyle.padding = '0px';
                    logListStyle.margin = '0px';
                    logDiv.appendChild(logList);
                    legacyCC.game.canvas.parentNode.appendChild(logDiv);
                  }
                  logList.value = `${logList.value + msg}\r\n`;
                  logList.scrollTop = logList.scrollHeight;
                };
                ccError = (...data) => {
                  logToWebPage(`ERROR :  ${formatString(...data)}`);
                };
                ccAssert = (condition, message, ...optionalParams) => {
                  if (!condition) {
                    logToWebPage(`ASSERT: ${formatString(message, ...optionalParams)}`);
                  }
                };
                if (mode !== DebugMode.ERROR_FOR_WEB_PAGE) {
                  ccWarn = (...data) => {
                    logToWebPage(`WARN :  ${formatString(...data)}`);
                  };
                }
                if (mode === DebugMode.INFO_FOR_WEB_PAGE) {
                  ccLog = (...data) => {
                    logToWebPage(formatString(...data));
                  };
                }
              } else if (console) {
                if (!console.error) {
                  console.error = console.log;
                }
                if (!console.warn) {
                  console.warn = console.log;
                }
                if (console.error.bind) {
                  ccError = console.error.bind(console);
                } else {
                  ccError = console.error ;
                }
                ccAssert = (condition, message, ...optionalParams) => {
                  if (!condition) {
                    const errorText = formatString(message, ...optionalParams);
                    {
                      console.error(errorText);
                    }
                  }
                };
              }
              if (mode !== DebugMode.ERROR) {
                if (console.warn.bind) {
                  ccWarn = console.warn.bind(console);
                } else {
                  ccWarn = console.warn ;
                }
              }
              if (mode <= DebugMode.INFO) {
                {
                  ccLog = console.log;
                }
              }
              if (mode <= DebugMode.VERBOSE) {
                if (typeof console.debug === 'function') {
                  const vendorDebug = console.debug.bind(console);
                  ccDebug = (...data) => vendorDebug(...data);
                }
              }
            }
            function _throw(error_) {
              {
                const stack = error_.stack;
                if (stack) {
                  error(`${error_}\n${stack}` );
                } else {
                  error(error_);
                }
                return undefined;
              }
            }
            function getTypedFormatter(type) {
              return (id, ...args) => {
                const msg = debugInfos[id] || 'unknown id' ;
                if (args.length === 0) {
                  return msg;
                }
                return formatString(msg, ...args) ;
              };
            }
            const logFormatter = getTypedFormatter();
            function logID(id, ...optionalParams) {
              log(logFormatter(id, ...optionalParams));
            }
            const debugFormatter = getTypedFormatter();
            function debugID(id, ...optionalParams) {
              debug(debugFormatter(id, ...optionalParams));
            }
            const warnFormatter = getTypedFormatter();
            function warnID(id, ...optionalParams) {
              warn(warnFormatter(id, ...optionalParams));
            }
            const errorFormatter = getTypedFormatter();
            function errorID(id, ...optionalParams) {
              error(errorFormatter(id, ...optionalParams));
            }
            const assertFormatter = getTypedFormatter();
            function assertID(condition, id, ...optionalParams) {
              if (condition) {
                return;
              }
              assert(false, assertFormatter(id, ...optionalParams));
            }
            let DebugMode; exports("Z", DebugMode);
            (function (DebugMode) {
              DebugMode[DebugMode["NONE"] = 0] = "NONE";
              DebugMode[DebugMode["VERBOSE"] = 1] = "VERBOSE";
              DebugMode[DebugMode["INFO"] = 2] = "INFO";
              DebugMode[DebugMode["WARN"] = 3] = "WARN";
              DebugMode[DebugMode["ERROR"] = 4] = "ERROR";
              DebugMode[DebugMode["INFO_FOR_WEB_PAGE"] = 5] = "INFO_FOR_WEB_PAGE";
              DebugMode[DebugMode["WARN_FOR_WEB_PAGE"] = 6] = "WARN_FOR_WEB_PAGE";
              DebugMode[DebugMode["ERROR_FOR_WEB_PAGE"] = 7] = "ERROR_FOR_WEB_PAGE";
            })(DebugMode || (exports("Z", DebugMode = {})));
            function getError(errorId, ...param) {
              return errorFormatter(errorId, ...param);
            }
            function isDisplayStats() {
              return legacyCC.profiler ? legacyCC.profiler.isShowingStats() : false;
            }
            function setDisplayStats(displayStats) {
              if (legacyCC.profiler) {
                displayStats ? legacyCC.profiler.showStats() : legacyCC.profiler.hideStats();
              }
            }

            var debug$1 = /*#__PURE__*/Object.freeze({
                __proto__: null,
                get DebugMode () { return DebugMode; },
                _resetDebugSetting: _resetDebugSetting,
                _throw: _throw,
                assert: assert,
                assertID: assertID,
                debug: debug,
                debugID: debugID,
                error: error,
                errorID: errorID,
                getError: getError,
                isDisplayStats: isDisplayStats,
                log: log,
                logID: logID,
                setDisplayStats: setDisplayStats,
                warn: warn,
                warnID: warnID
            });
            exports("a1", debug$1);

            const INT_BITS = 32;
            const INT_MAX = exports("ar", 0x7fffffff);
            const INT_MIN = -1 << INT_BITS - 1;
            function sign(v) {
              return (v > 0) - (v < 0);
            }
            function abs(v) {
              const mask = v >> INT_BITS - 1;
              return (v ^ mask) - mask;
            }
            function min(x, y) {
              return y ^ (x ^ y) & -(x < y);
            }
            function max(x, y) {
              return x ^ (x ^ y) & -(x < y);
            }
            function isPow2(v) {
              return !(v & v - 1) && !!v;
            }
            function log2(v) {
              let r;
              let shift;
              r = (v > 0xFFFF) << 4;
              v >>>= r;
              shift = (v > 0xFF) << 3;
              v >>>= shift;
              r |= shift;
              shift = (v > 0xF) << 2;
              v >>>= shift;
              r |= shift;
              shift = (v > 0x3) << 1;
              v >>>= shift;
              r |= shift;
              return r | v >> 1;
            }
            function log10(v) {
              return v >= 1000000000 ? 9 : v >= 100000000 ? 8 : v >= 10000000 ? 7 : v >= 1000000 ? 6 : v >= 100000 ? 5 : v >= 10000 ? 4 : v >= 1000 ? 3 : v >= 100 ? 2 : v >= 10 ? 1 : 0;
            }
            function popCount(v) {
              v -= v >>> 1 & 0x55555555;
              v = (v & 0x33333333) + (v >>> 2 & 0x33333333);
              return (v + (v >>> 4) & 0xF0F0F0F) * 0x1010101 >>> 24;
            }
            function countTrailingZeros(v) {
              let c = 32;
              v &= -v;
              if (v) {
                c--;
              }
              if (v & 0x0000FFFF) {
                c -= 16;
              }
              if (v & 0x00FF00FF) {
                c -= 8;
              }
              if (v & 0x0F0F0F0F) {
                c -= 4;
              }
              if (v & 0x33333333) {
                c -= 2;
              }
              if (v & 0x55555555) {
                c -= 1;
              }
              return c;
            }
            function nextPow2(v) {
              --v;
              v |= v >>> 1;
              v |= v >>> 2;
              v |= v >>> 4;
              v |= v >>> 8;
              v |= v >>> 16;
              return v + 1;
            }
            function prevPow2(v) {
              v |= v >>> 1;
              v |= v >>> 2;
              v |= v >>> 4;
              v |= v >>> 8;
              v |= v >>> 16;
              return v - (v >>> 1);
            }
            function parity(v) {
              v ^= v >>> 16;
              v ^= v >>> 8;
              v ^= v >>> 4;
              v &= 0xf;
              return 0x6996 >>> v & 1;
            }
            const REVERSE_TABLE = new Array(256);
            (tab => {
              for (let i = 0; i < 256; ++i) {
                let v = i;
                let r = i;
                let s = 7;
                for (v >>>= 1; v; v >>>= 1) {
                  r <<= 1;
                  r |= v & 1;
                  --s;
                }
                tab[i] = r << s & 0xff;
              }
            })(REVERSE_TABLE);
            function reverse(v) {
              return REVERSE_TABLE[v & 0xff] << 24 | REVERSE_TABLE[v >>> 8 & 0xff] << 16 | REVERSE_TABLE[v >>> 16 & 0xff] << 8 | REVERSE_TABLE[v >>> 24 & 0xff];
            }
            function interleave2(x, y) {
              x &= 0xFFFF;
              x = (x | x << 8) & 0x00FF00FF;
              x = (x | x << 4) & 0x0F0F0F0F;
              x = (x | x << 2) & 0x33333333;
              x = (x | x << 1) & 0x55555555;
              y &= 0xFFFF;
              y = (y | y << 8) & 0x00FF00FF;
              y = (y | y << 4) & 0x0F0F0F0F;
              y = (y | y << 2) & 0x33333333;
              y = (y | y << 1) & 0x55555555;
              return x | y << 1;
            }
            function deinterleave2(v, n) {
              v = v >>> n & 0x55555555;
              v = (v | v >>> 1) & 0x33333333;
              v = (v | v >>> 2) & 0x0F0F0F0F;
              v = (v | v >>> 4) & 0x00FF00FF;
              v = (v | v >>> 16) & 0x000FFFF;
              return v << 16 >> 16;
            }
            function interleave3(x, y, z) {
              x &= 0x3FF;
              x = (x | x << 16) & 4278190335;
              x = (x | x << 8) & 251719695;
              x = (x | x << 4) & 3272356035;
              x = (x | x << 2) & 1227133513;
              y &= 0x3FF;
              y = (y | y << 16) & 4278190335;
              y = (y | y << 8) & 251719695;
              y = (y | y << 4) & 3272356035;
              y = (y | y << 2) & 1227133513;
              x |= y << 1;
              z &= 0x3FF;
              z = (z | z << 16) & 4278190335;
              z = (z | z << 8) & 251719695;
              z = (z | z << 4) & 3272356035;
              z = (z | z << 2) & 1227133513;
              return x | z << 2;
            }
            function deinterleave3(v, n) {
              v = v >>> n & 1227133513;
              v = (v | v >>> 2) & 3272356035;
              v = (v | v >>> 4) & 251719695;
              v = (v | v >>> 8) & 4278190335;
              v = (v | v >>> 16) & 0x3FF;
              return v << 22 >> 22;
            }
            function nextCombination(v) {
              const t = v | v - 1;
              return t + 1 | (~t & -~t) - 1 >>> countTrailingZeros(v) + 1;
            }

            var bits = /*#__PURE__*/Object.freeze({
                __proto__: null,
                INT_BITS: INT_BITS,
                INT_MAX: INT_MAX,
                INT_MIN: INT_MIN,
                abs: abs,
                countTrailingZeros: countTrailingZeros,
                deinterleave2: deinterleave2,
                deinterleave3: deinterleave3,
                interleave2: interleave2,
                interleave3: interleave3,
                isPow2: isPow2,
                log10: log10,
                log2: log2,
                max: max,
                min: min,
                nextCombination: nextCombination,
                nextPow2: nextPow2,
                parity: parity,
                popCount: popCount,
                prevPow2: prevPow2,
                reverse: reverse,
                sign: sign
            });
            exports("a2", bits);

            class MutableForwardIterator {
              constructor(array) {
                this.i = 0;
                this.array = array;
              }
              get length() {
                return this.array.length;
              }
              set length(value) {
                this.array.length = value;
                if (this.i >= value) {
                  this.i = value - 1;
                }
              }
              remove(value) {
                const index = this.array.indexOf(value);
                if (index >= 0) {
                  this.removeAt(index);
                }
              }
              removeAt(i) {
                this.array.splice(i, 1);
                if (i <= this.i) {
                  --this.i;
                }
              }
              fastRemove(value) {
                const index = this.array.indexOf(value);
                if (index >= 0) {
                  this.fastRemoveAt(index);
                }
              }
              fastRemoveAt(i) {
                const array = this.array;
                array[i] = array[array.length - 1];
                --array.length;
                if (i <= this.i) {
                  --this.i;
                }
              }
              push(item) {
                this.array.push(item);
              }
            } exports("aj", MutableForwardIterator);
            function removeAt(array, index) {
              array.splice(index, 1);
            }
            function fastRemoveAt$1(array, index) {
              const length = array.length;
              if (index < 0 || index >= length) {
                return;
              }
              array[index] = array[length - 1];
              array.length = length - 1;
            }
            function remove(array, value) {
              const index = array.indexOf(value);
              if (index >= 0) {
                removeAt(array, index);
                return true;
              } else {
                return false;
              }
            }
            function fastRemove(array, value) {
              const index = array.indexOf(value);
              if (index >= 0) {
                array[index] = array[array.length - 1];
                --array.length;
              }
            }
            function removeIf(array, predicate) {
              const index = array.findIndex(predicate);
              if (index >= 0) {
                const value = array[index];
                removeAt(array, index);
                return value;
              }
              return undefined;
            }
            function verifyType(array, type) {
              if (array && array.length > 0) {
                for (const item of array) {
                  if (!(item instanceof type)) {
                    logID(1300);
                    return false;
                  }
                }
              }
              return true;
            }
            function removeArray(array, removals) {
              for (let i = 0, l = removals.length; i < l; i++) {
                remove(array, removals[i]);
              }
            }
            function appendObjectsAt(array, objects, index) {
              array.splice.apply(array, [index, 0, ...objects]);
              return array;
            }
            function contains$1(array, value) {
              return array.indexOf(value) >= 0;
            }
            function copy(array) {
              const len = array.length;
              const cloned = new Array(len);
              for (let i = 0; i < len; i += 1) {
                cloned[i] = array[i];
              }
              return cloned;
            }
            function fillItems(array, ...items) {
              for (let i = 0, len = items.length; i < len; ++i) {
                array[i] = items[i];
              }
            }

            var array = /*#__PURE__*/Object.freeze({
                __proto__: null,
                MutableForwardIterator: MutableForwardIterator,
                appendObjectsAt: appendObjectsAt,
                contains: contains$1,
                copy: copy,
                fastRemove: fastRemove,
                fastRemoveAt: fastRemoveAt$1,
                fillItems: fillItems,
                remove: remove,
                removeArray: removeArray,
                removeAt: removeAt,
                removeIf: removeIf,
                verifyType: verifyType
            });

            class ScalableContainer {
              constructor() {
                this._poolHandle = -1;
                scalableContainerManager.addContainer(this);
              }
              destroy() {
                scalableContainerManager.removeContainer(this);
              }
            } exports("n", ScalableContainer);
            class ScalableContainerManager {
              constructor() {
                this._pools = [];
                this._lastShrinkPassed = 0;
                this.shrinkTimeSpan = 5;
              }
              addContainer(pool) {
                if (pool._poolHandle !== -1) return;
                pool._poolHandle = this._pools.length;
                this._pools.push(pool);
              }
              removeContainer(pool) {
                if (pool._poolHandle === -1) return;
                this._pools[this._pools.length - 1]._poolHandle = pool._poolHandle;
                fastRemoveAt$1(this._pools, pool._poolHandle);
                pool._poolHandle = -1;
              }
              tryShrink() {
                for (let i = 0; i < this._pools.length; i++) {
                  this._pools[i].tryShrink();
                }
              }
              update(dt) {
                this._lastShrinkPassed += dt;
                if (this._lastShrinkPassed > this.shrinkTimeSpan) {
                  this.tryShrink();
                  this._lastShrinkPassed -= this.shrinkTimeSpan;
                }
              }
            }
            const scalableContainerManager = exports("Q", new ScalableContainerManager());

            let Pool$1 = class Pool extends ScalableContainer {
              constructor(ctor, elementsPerBatch, dtor, shrinkThreshold) {
                super();
                this._freePool = [];
                this._ctor = ctor;
                this._dtor = dtor || null;
                this._elementsPerBatch = Math.max(elementsPerBatch, 1);
                this._shrinkThreshold = shrinkThreshold ? max(shrinkThreshold, 1) : this._elementsPerBatch;
                this._nextAvail = this._elementsPerBatch - 1;
                for (let i = 0; i < this._elementsPerBatch; ++i) {
                  this._freePool.push(ctor());
                }
              }
              alloc() {
                if (this._nextAvail < 0) {
                  this._freePool.length = this._elementsPerBatch;
                  for (let i = 0; i < this._elementsPerBatch; i++) {
                    this._freePool[i] = this._ctor();
                  }
                  this._nextAvail = this._elementsPerBatch - 1;
                }
                return this._freePool[this._nextAvail--];
              }
              free(obj) {
                this._freePool[++this._nextAvail] = obj;
              }
              freeArray(objs) {
                this._freePool.length = this._nextAvail + 1;
                Array.prototype.push.apply(this._freePool, objs);
                this._nextAvail += objs.length;
              }
              tryShrink() {
                const freeObjectNumber = this._nextAvail + 1;
                if (freeObjectNumber <= this._shrinkThreshold) {
                  return;
                }
                let objectNumberToShrink = 0;
                if (freeObjectNumber >> 1 >= this._shrinkThreshold) {
                  objectNumberToShrink = freeObjectNumber >> 1;
                } else {
                  objectNumberToShrink = Math.floor((freeObjectNumber - this._shrinkThreshold + 1) / 2);
                }
                if (this._dtor) {
                  for (let i = this._nextAvail - objectNumberToShrink + 1; i <= this._nextAvail; ++i) {
                    this._dtor(this._freePool[i]);
                  }
                }
                this._nextAvail -= objectNumberToShrink;
                this._freePool.length = this._nextAvail + 1;
              }
              destroy() {
                const dtor = arguments.length > 0 ? arguments[0] : null;
                if (dtor) {
                  warnID(14100);
                }
                const readDtor = dtor || this._dtor;
                if (readDtor) {
                  for (let i = 0; i <= this._nextAvail; i++) {
                    readDtor(this._freePool[i]);
                  }
                }
                this._freePool.length = 0;
                this._nextAvail = -1;
                super.destroy();
              }
            }; exports("P", Pool$1);

            var _class;
            const NonUuidMark = '.';
            class IDGenerator {
              constructor(category) {
                this.id = 0 | Math.random() * 998;
                this.prefix = category ? category + NonUuidMark : '';
              }
              getNewId() {
                return this.prefix + (++this.id).toString();
              }
            } exports("L", IDGenerator);
            _class = IDGenerator;
            IDGenerator.global = new _class('global');

            const tempCIDGenerator = new IDGenerator('TmpCId.');
            const aliasesTag = typeof Symbol === 'undefined' ? '__aliases__' : Symbol('[[Aliases]]');
            const classNameTag = '__classname__';
            const classIdTag = '__cid__';
            function isNumber(object) {
              return typeof object === 'number' || object instanceof Number;
            }
            function isString(object) {
              return typeof object === 'string' || object instanceof String;
            }
            function isEmptyObject(obj) {
              for (const key in obj) {
                return false;
              }
              return true;
            }
            const value = exports("v", (() => {
              const descriptor = {
                value: undefined,
                enumerable: false,
                writable: false,
                configurable: true
              };
              return (object, propertyName, value_, writable, enumerable) => {
                descriptor.value = value_;
                descriptor.writable = writable;
                descriptor.enumerable = enumerable;
                Object.defineProperty(object, propertyName, descriptor);
                descriptor.value = undefined;
              };
            })());
            const getset = (() => {
              const descriptor = {
                get: undefined,
                set: undefined,
                enumerable: false
              };
              return (object, propertyName, getter, setter, enumerable = false, configurable = false) => {
                if (typeof setter === 'boolean') {
                  logID(1031);
                  enumerable = setter;
                  setter = undefined;
                }
                descriptor.get = getter;
                descriptor.set = setter;
                descriptor.enumerable = enumerable;
                descriptor.configurable = configurable;
                Object.defineProperty(object, propertyName, descriptor);
                descriptor.get = undefined;
                descriptor.set = undefined;
              };
            })();
            const get = exports("at", (() => {
              const descriptor = {
                get: undefined,
                enumerable: false,
                configurable: false
              };
              return (object, propertyName, getter, enumerable, configurable) => {
                descriptor.get = getter;
                descriptor.enumerable = enumerable;
                descriptor.configurable = configurable;
                Object.defineProperty(object, propertyName, descriptor);
                descriptor.get = undefined;
              };
            })());
            const set = (() => {
              const descriptor = {
                set: undefined,
                enumerable: false,
                configurable: false
              };
              return (object, propertyName, setter, enumerable, configurable) => {
                descriptor.set = setter;
                descriptor.enumerable = enumerable;
                descriptor.configurable = configurable;
                Object.defineProperty(object, propertyName, descriptor);
                descriptor.set = undefined;
              };
            })();
            function createMap(forceDictMode) {
              const map = Object.create(null);
              if (forceDictMode) {
                const INVALID_IDENTIFIER_1 = '.';
                const INVALID_IDENTIFIER_2 = '/';
                map[INVALID_IDENTIFIER_1] = 1;
                map[INVALID_IDENTIFIER_2] = 1;
                delete map[INVALID_IDENTIFIER_1];
                delete map[INVALID_IDENTIFIER_2];
              }
              return map;
            }
            function getClassName(objOrCtor) {
              if (typeof objOrCtor === 'function') {
                const prototype = objOrCtor.prototype;
                if (prototype && prototype.hasOwnProperty(classNameTag) && prototype[classNameTag]) {
                  return prototype[classNameTag];
                }
                let ret = '';
                if (objOrCtor.name) {
                  ret = objOrCtor.name;
                } else if (objOrCtor.toString) {
                  let arr;
                  const str = objOrCtor.toString();
                  if (str.charAt(0) === '[') {
                    arr = /\[\w+\s*(\w+)\]/.exec(str);
                  } else {
                    arr = /^function\s*(\w+)/.exec(str);
                  }
                  if (arr && arr.length === 2) {
                    ret = arr[1];
                  }
                }
                return ret !== 'Object' ? ret : '';
              } else if (objOrCtor && objOrCtor.constructor) {
                return getClassName(objOrCtor.constructor);
              }
              return '';
            }
            function obsolete(object, obsoleted, newExpr, writable) {
              const extractPropName = /([^.]+)$/;
              const oldProp = extractPropName.exec(obsoleted)[0];
              const newProp = extractPropName.exec(newExpr)[0];
              function getter() {
                {
                  warnID(5400, obsoleted, newExpr);
                }
                return this[newProp];
              }
              function setter(value_) {
                {
                  warnID(5401, obsoleted, newExpr);
                }
                this[newProp] = value_;
              }
              if (writable) {
                getset(object, oldProp, getter, setter);
              } else {
                get(object, oldProp, getter);
              }
            }
            function obsoletes(obj, objName, props, writable) {
              for (const obsoleted in props) {
                const newName = props[obsoleted];
                obsolete(obj, `${objName}.${obsoleted}`, newName, writable);
              }
            }
            const REGEXP_NUM_OR_STR = /(%d)|(%s)/;
            const REGEXP_STR = /%s/;
            function formatStr(msg, ...subst) {
              if (arguments.length === 0) {
                return '';
              }
              if (subst.length === 0) {
                return `${msg}`;
              }
              const hasSubstitution = typeof msg === 'string' && REGEXP_NUM_OR_STR.test(msg);
              if (hasSubstitution) {
                for (const arg of subst) {
                  const regExpToTest = typeof arg === 'number' ? REGEXP_NUM_OR_STR : REGEXP_STR;
                  if (regExpToTest.test(msg)) {
                    const notReplaceFunction = `${arg}`;
                    msg = msg.replace(regExpToTest, notReplaceFunction);
                  } else {
                    msg += ` ${arg}`;
                  }
                }
              } else {
                for (const arg of subst) {
                  msg += ` ${arg}`;
                }
              }
              return msg;
            }
            function shiftArguments() {
              const len = arguments.length - 1;
              const args = new Array(len);
              for (let i = 0; i < len; ++i) {
                args[i] = arguments[i + 1];
              }
              return args;
            }
            function getPropertyDescriptor(object, propertyName) {
              while (object) {
                const pd = Object.getOwnPropertyDescriptor(object, propertyName);
                if (pd) {
                  return pd;
                }
                object = Object.getPrototypeOf(object);
              }
              return null;
            }
            function _copyProp(name, source, target) {
              const pd = getPropertyDescriptor(source, name);
              if (pd) {
                Object.defineProperty(target, name, pd);
              }
            }
            function copyAllProperties(source, target, excepts) {
              const propertyNames = Object.getOwnPropertyNames(source);
              for (let i = 0, len = propertyNames.length; i < len; ++i) {
                const propertyName = propertyNames[i];
                if (excepts.indexOf(propertyName) !== -1) {
                  continue;
                }
                _copyProp(propertyName, source, target);
              }
            }
            function addon(object, ...sources) {
              object = object || {};
              for (let i = 0; i < sources.length; ++i) {
                const source = sources[i];
                if (source) {
                  if (typeof source !== 'object') {
                    errorID(5402, source);
                    continue;
                  }
                  for (const name in source) {
                    if (!(name in object)) {
                      _copyProp(name, source, object);
                    }
                  }
                }
              }
              return object;
            }
            function mixin(object, ...sources) {
              object = object || {};
              for (let i = 0; i < sources.length; ++i) {
                const source = sources[i];
                if (source) {
                  if (typeof source !== 'object') {
                    errorID(5403, source);
                    continue;
                  }
                  for (const name in source) {
                    _copyProp(name, source, object);
                  }
                }
              }
              return object;
            }
            function extend(cls, base) {
              {
                if (!base) {
                  errorID(5404);
                  return;
                }
                if (!cls) {
                  errorID(5405);
                  return;
                }
                if (Object.keys(cls.prototype).length > 0) {
                  errorID(5406);
                }
              }
              for (const p in base) {
                if (base.hasOwnProperty(p)) {
                  cls[p] = base[p];
                }
              }
              cls.prototype = Object.create(base.prototype, {
                constructor: {
                  value: cls,
                  writable: true,
                  configurable: true
                }
              });
              return cls;
            }
            function getSuper(constructor) {
              const proto = constructor.prototype;
              const dunderProto = proto && Object.getPrototypeOf(proto);
              return dunderProto && dunderProto.constructor;
            }
            function isChildClassOf(subclass, superclass) {
              if (subclass && superclass) {
                if (typeof subclass !== 'function') {
                  return false;
                }
                if (typeof superclass !== 'function') {
                  {
                    warnID(3625, superclass);
                  }
                  return false;
                }
                if (subclass === superclass) {
                  return true;
                }
                for (;;) {
                  subclass = getSuper(subclass);
                  if (!subclass) {
                    return false;
                  }
                  if (subclass === superclass) {
                    return true;
                  }
                }
              }
              return false;
            }
            function clear(object) {
              for (const key of Object.keys(object)) {
                delete object[key];
              }
            }
            function isTempClassId(id) {
              return typeof id !== 'string' || id.startsWith(tempCIDGenerator.prefix);
            }
            const _idToClass = createMap(true);
            const _nameToClass = createMap(true);
            function setup(tag, table, allowExist) {
              return function (id, constructor) {
                if (constructor.prototype.hasOwnProperty(tag)) {
                  delete table[constructor.prototype[tag]];
                }
                value(constructor.prototype, tag, id);
                if (id) {
                  const registered = table[id];
                  if (!allowExist && registered && registered !== constructor) {
                    let detail = '';
                    errorID(16334, tag, id, detail);
                  } else {
                    table[id] = constructor;
                  }
                }
              };
            }
            const _setClassId = setup('__cid__', _idToClass, false);
            const doSetClassName = setup('__classname__', _nameToClass, true);
            function setClassName(className, constructor) {
              doSetClassName(className, constructor);
              if (!constructor.prototype.hasOwnProperty(classIdTag)) {
                const id = className || tempCIDGenerator.getNewId();
                if (id) {
                  _setClassId(id, constructor);
                }
              }
            }
            function setClassAlias(target, alias) {
              const nameRegistry = _nameToClass[alias];
              const idRegistry = _idToClass[alias];
              let ok = true;
              if (nameRegistry && nameRegistry !== target) {
                errorID(16335, alias);
                ok = false;
              }
              if (idRegistry && idRegistry !== target) {
                errorID(16336, alias);
                ok = false;
              }
              if (ok) {
                let classAliases = target[aliasesTag];
                if (!classAliases) {
                  classAliases = [];
                  target[aliasesTag] = classAliases;
                }
                classAliases.push(alias);
                _nameToClass[alias] = target;
                _idToClass[alias] = target;
              }
            }
            function unregisterClass(...constructors) {
              for (const constructor of constructors) {
                const p = constructor.prototype;
                const classId = p[classIdTag];
                if (classId) {
                  delete _idToClass[classId];
                }
                const classname = p[classNameTag];
                if (classname) {
                  delete _nameToClass[classname];
                }
                const aliases = p[aliasesTag];
                if (aliases) {
                  for (let iAlias = 0; iAlias < aliases.length; ++iAlias) {
                    const alias = aliases[iAlias];
                    delete _nameToClass[alias];
                    delete _idToClass[alias];
                  }
                }
              }
            }
            function _getClassById(classId) {
              return getClassById(classId);
            }
            function getClassById(classId) {
              return _idToClass[classId];
            }
            function getClassByName(classname) {
              return _nameToClass[classname];
            }
            function _getClassId(obj, allowTempId) {
              return getClassId(obj, allowTempId);
            }
            function getClassId(obj, allowTempId) {
              allowTempId = typeof allowTempId !== 'undefined' ? allowTempId : true;
              let res;
              if (typeof obj === 'function' && obj.prototype.hasOwnProperty(classIdTag)) {
                res = obj.prototype[classIdTag];
                if (!allowTempId && (DEV) && isTempClassId(res)) {
                  return '';
                }
                return res;
              }
              if (obj && obj.constructor) {
                const prototype = obj.constructor.prototype;
                if (prototype && prototype.hasOwnProperty(classIdTag)) {
                  res = obj[classIdTag];
                  if (!allowTempId && (DEV) && isTempClassId(res)) {
                    return '';
                  }
                  return res;
                }
              }
              return '';
            }

            class Pool {
              get() {
                return this._get();
              }
              constructor(_0, _1) {
                this.count = 0;
                const size = _1 === undefined ? _0 : _1;
                const cleanupFunc = _1 === undefined ? null : _0;
                this._pool = new Array(size);
                this._cleanup = cleanupFunc;
              }
              _get() {
                if (this.count > 0) {
                  --this.count;
                  const cache = this._pool[this.count];
                  this._pool[this.count] = null;
                  return cache;
                }
                return null;
              }
              put(obj) {
                const pool = this._pool;
                if (this.count < pool.length) {
                  if (this._cleanup && this._cleanup(obj) === false) {
                    return;
                  }
                  pool[this.count] = obj;
                  ++this.count;
                }
              }
              resize(length) {
                if (length >= 0) {
                  this._pool.length = length;
                  if (this.count > length) {
                    this.count = length;
                  }
                }
              }
            } exports("T", Pool);

            const js = {
              IDGenerator,
              Pool,
              array,
              isNumber,
              isString,
              isEmptyObject,
              getPropertyDescriptor,
              addon,
              mixin,
              extend,
              getSuper,
              isChildClassOf,
              clear,
              value,
              getset,
              get,
              set,
              unregisterClass,
              getClassName,
              setClassName,
              setClassAlias,
              getClassByName,
              getClassById,
              get _registeredClassNames() {
                return {
                  ..._nameToClass
                };
              },
              set _registeredClassNames(value) {
                clear(_nameToClass);
                Object.assign(_nameToClass, value);
              },
              get _registeredClassIds() {
                return {
                  ..._idToClass
                };
              },
              set _registeredClassIds(value) {
                clear(_idToClass);
                Object.assign(_idToClass, value);
              },
              _getClassId,
              getClassId,
              _setClassId,
              _getClassById,
              obsolete,
              obsoletes,
              formatStr,
              shiftArguments,
              createMap
            };
            legacyCC.js = js;

            var js$1 = /*#__PURE__*/Object.freeze({
                __proto__: null,
                IDGenerator: IDGenerator,
                Pool: Pool,
                _getClassById: _getClassById,
                _getClassId: _getClassId,
                _idToClass: _idToClass,
                _nameToClass: _nameToClass,
                _setClassId: _setClassId,
                addon: addon,
                array: array,
                clear: clear,
                copyAllProperties: copyAllProperties,
                createMap: createMap,
                extend: extend,
                formatStr: formatStr,
                get: get,
                getClassById: getClassById,
                getClassByName: getClassByName,
                getClassId: getClassId,
                getClassName: getClassName,
                getPropertyDescriptor: getPropertyDescriptor,
                getSuper: getSuper,
                getset: getset,
                isChildClassOf: isChildClassOf,
                isEmptyObject: isEmptyObject,
                isNumber: isNumber,
                isString: isString,
                js: js,
                mixin: mixin,
                obsolete: obsolete,
                obsoletes: obsoletes,
                set: set,
                setClassAlias: setClassAlias,
                setClassName: setClassName,
                shiftArguments: shiftArguments,
                unregisterClass: unregisterClass,
                value: value
            });
            exports("a3", js$1);

            function BitMask(obj) {
              if ('__bitmask__' in obj) {
                return obj;
              }
              value(obj, '__bitmask__', null, true);
              let lastIndex = -1;
              const keys = Object.keys(obj);
              for (let i = 0; i < keys.length; i++) {
                const key = keys[i];
                let val = obj[key];
                if (val === -1) {
                  val = ++lastIndex;
                  obj[key] = val;
                } else if (typeof val === 'number') {
                  lastIndex = val;
                } else if (typeof val === 'string' && Number.isInteger(parseFloat(key))) {
                  continue;
                }
                const reverseKey = `${val}`;
                if (key !== reverseKey) {
                  value(obj, reverseKey, key);
                }
              }
              return obj;
            }
            BitMask.isBitMask = BitMaskType => BitMaskType && Object.prototype.hasOwnProperty.call(BitMaskType, '__bitmask__');
            BitMask.getList = BitMaskDef => {
              if (BitMaskDef.__bitmask__) {
                return BitMaskDef.__bitmask__;
              }
              return BitMask.update(BitMaskDef);
            };
            BitMask.update = BitMaskDef => {
              if (!Array.isArray(BitMaskDef.__bitmask__)) {
                BitMaskDef.__bitmask__ = [];
              }
              const bitList = BitMaskDef.__bitmask__;
              bitList.length = 0;
              for (const name in BitMaskDef) {
                const v = BitMaskDef[name];
                if (Number.isInteger(v)) {
                  bitList.push({
                    name,
                    value: v
                  });
                }
              }
              bitList.sort((a, b) => a.value - b.value);
              return bitList;
            };
            legacyCC.BitMask = BitMask;

            function assertIsNonNullable(expr, message) {
              assertIsTrue(!(expr === null || expr === undefined), message);
            }
            function assertIsTrue(expr, message) {
              if (!expr) {
                throw new Error(`Assertion failed: ${message !== null && message !== undefined ? message : '<no-message>'}`);
              }
            }
            function assertsArrayIndex(array, index) {
              assertIsTrue(index >= 0 && index < array.length, `Array index ${index} out of bounds: [0, ${array.length})`);
            }

            const hasOwnPropertyProto = Object.prototype.hasOwnProperty;
            function Enum(obj) {
              if ('__enums__' in obj) {
                return obj;
              }
              value(obj, '__enums__', null, true);
              return Enum.update(obj);
            }
            Enum.update = obj => {
              let lastIndex = -1;
              const keys = Object.keys(obj);
              for (let i = 0; i < keys.length; i++) {
                const key = keys[i];
                let val = obj[key];
                if (val === -1) {
                  val = ++lastIndex;
                  obj[key] = val;
                } else if (typeof val === 'number') {
                  lastIndex = val;
                } else if (typeof val === 'string' && Number.isInteger(parseFloat(key))) {
                  continue;
                }
                const reverseKey = `${val}`;
                if (key !== reverseKey) {
                  value(obj, reverseKey, key);
                }
              }
              if (Array.isArray(obj.__enums__)) {
                updateList(obj);
              }
              return obj;
            };
            Enum.isEnum = enumType => enumType && hasOwnPropertyProto.call(enumType, '__enums__');
            function assertIsEnum(enumType) {
              assertIsTrue(hasOwnPropertyProto.call(enumType, '__enums__'));
            }
            Enum.getList = enumType => {
              assertIsEnum(enumType);
              if (enumType.__enums__) {
                return enumType.__enums__;
              }
              return updateList(enumType);
            };
            function updateList(enumType) {
              assertIsEnum(enumType);
              const enums = enumType.__enums__ || [];
              enums.length = 0;
              let isAllInteger = true;
              for (const name in enumType) {
                const v = enumType[name];
                const isIntegerValue = Number.isInteger(v);
                if (!isIntegerValue) {
                  isAllInteger = false;
                }
                if (isIntegerValue || typeof v === 'string' && enumType[v] !== Number.parseInt(name)) {
                  enums.push({
                    name,
                    value: v
                  });
                }
              }
              if (isAllInteger) {
                enums.sort((a, b) => a.value - b.value);
              }
              enumType.__enums__ = enums;
              return enums;
            }
            Enum.sortList = (enumType, compareFn) => {
              assertIsEnum(enumType);
              if (!Array.isArray(enumType.__enums__)) {
                return;
              }
              enumType.__enums__.sort(compareFn);
            };
            {
              const _TestEnum = Enum({
                ZERO: -1,
                ONE: -1,
                TWO: -1,
                THREE: -1
              });
              if (_TestEnum.ZERO !== 0 || _TestEnum.ONE !== 1 || _TestEnum.THREE !== 3) {
                errorID(7101);
              }
            }
            function ccenum(enumType) {
              if (!('__enums__' in enumType)) {
                value(enumType, '__enums__', null, true);
              }
            }
            legacyCC.Enum = Enum;

            class ValueType {
              constructor() {}
              clone() {
                errorID(100, `${getClassName(this)}.clone`);
                return this;
              }
              equals(other) {
                return false;
              }
              set(other) {
                errorID(100, `${getClassName(this)}.set`);
              }
              toString() {
                return `${''}`;
              }
            } exports("V", ValueType);
            setClassName('cc.ValueType', ValueType);
            legacyCC.ValueType = ValueType;

            let SettingsCategory; exports("S", SettingsCategory);
            (function (SettingsCategory) {
              SettingsCategory["PATH"] = "path";
              SettingsCategory["ENGINE"] = "engine";
              SettingsCategory["ASSETS"] = "assets";
              SettingsCategory["SCRIPTING"] = "scripting";
              SettingsCategory["PHYSICS"] = "physics";
              SettingsCategory["RENDERING"] = "rendering";
              SettingsCategory["LAUNCH"] = "launch";
              SettingsCategory["SCREEN"] = "screen";
              SettingsCategory["SPLASH_SCREEN"] = "splashScreen";
              SettingsCategory["ANIMATION"] = "animation";
              SettingsCategory["PROFILING"] = "profiling";
              SettingsCategory["PLUGINS"] = "plugins";
              SettingsCategory["XR"] = "xr";
            })(SettingsCategory || (exports("S", SettingsCategory = {})));
            class Settings {
              constructor() {
                this._settings = {};
                this._override = {};
              }
              init(path = '', overrides = {}) {
                for (const categoryName in overrides) {
                  const category = overrides[categoryName];
                  if (category) {
                    for (const name in category) {
                      this.overrideSettings(categoryName, name, category[name]);
                    }
                  }
                }
                if (!path) return Promise.resolve();
                {
                  if (window.oh && window.scriptEngineType === 'napi') {
                    return new Promise((resolve, reject) => {
                      const settingsModule = '../settings.js';
                      module.import(settingsModule).then(res => {
                        this._settings = res.default;
                        resolve();
                      }).catch(e => reject(e));
                    });
                  }
                }
                return new Promise((resolve, reject) => {
                  if (!path.startsWith('http')) {
                    {
                      const result = fsUtils.readJsonSync(path);
                      if (result instanceof Error) {
                        reject(result);
                      } else {
                        this._settings = result;
                        resolve();
                      }
                    }
                  } else {
                    const xhr = new XMLHttpRequest();
                    xhr.open('GET', path);
                    xhr.responseType = 'text';
                    xhr.onload = () => {
                      this._settings = JSON.parse(xhr.response);
                      resolve();
                    };
                    xhr.onerror = () => {
                      reject(new Error('request settings failed!'));
                    };
                    xhr.send(null);
                  }
                });
              }
              overrideSettings(category, name, value) {
                if (!(category in this._override)) {
                  this._override[category] = {};
                }
                this._override[category][name] = value;
              }
              querySettings(category, name) {
                if (category in this._override) {
                  const categorySettings = this._override[category];
                  if (categorySettings && name in categorySettings) {
                    return categorySettings[name];
                  }
                }
                if (category in this._settings) {
                  const categorySettings = this._settings[category];
                  if (categorySettings && name in categorySettings) {
                    return categorySettings[name];
                  }
                }
                return null;
              }
            } exports("t", Settings);
            Settings.Category = SettingsCategory;
            const settings = exports("s", new Settings());
            legacyCC.settings = settings;

            let Orientation; exports("W", Orientation);
            (function (Orientation) {
              Orientation[Orientation["PORTRAIT"] = 1] = "PORTRAIT";
              Orientation[Orientation["PORTRAIT_UPSIDE_DOWN"] = 2] = "PORTRAIT_UPSIDE_DOWN";
              Orientation[Orientation["LANDSCAPE_LEFT"] = 4] = "LANDSCAPE_LEFT";
              Orientation[Orientation["LANDSCAPE_RIGHT"] = 8] = "LANDSCAPE_RIGHT";
              Orientation[Orientation["LANDSCAPE"] = 12] = "LANDSCAPE";
              Orientation[Orientation["AUTO"] = 13] = "AUTO";
            })(Orientation || (exports("W", Orientation = {})));

            const SUPPORT_TEXTURE_FORMATS = ['.astc', '.pkm', '.pvr', '.webp', '.jpg', '.jpeg', '.bmp', '.png'];
            const KEY = {
              none: 0,
              back: 6,
              menu: 18,
              backspace: 8,
              tab: 9,
              enter: 13,
              shift: 16,
              ctrl: 17,
              alt: 18,
              pause: 19,
              capslock: 20,
              escape: 27,
              space: 32,
              pageup: 33,
              pagedown: 34,
              end: 35,
              home: 36,
              left: 37,
              up: 38,
              right: 39,
              down: 40,
              select: 41,
              insert: 45,
              Delete: 46,
              0: 48,
              1: 49,
              2: 50,
              3: 51,
              4: 52,
              5: 53,
              6: 54,
              7: 55,
              8: 56,
              9: 57,
              a: 65,
              b: 66,
              c: 67,
              d: 68,
              e: 69,
              f: 70,
              g: 71,
              h: 72,
              i: 73,
              j: 74,
              k: 75,
              l: 76,
              m: 77,
              n: 78,
              o: 79,
              p: 80,
              q: 81,
              r: 82,
              s: 83,
              t: 84,
              u: 85,
              v: 86,
              w: 87,
              x: 88,
              y: 89,
              z: 90,
              num0: 96,
              num1: 97,
              num2: 98,
              num3: 99,
              num4: 100,
              num5: 101,
              num6: 102,
              num7: 103,
              num8: 104,
              num9: 105,
              '*': 106,
              '+': 107,
              '-': 109,
              numdel: 110,
              '/': 111,
              f1: 112,
              f2: 113,
              f3: 114,
              f4: 115,
              f5: 116,
              f6: 117,
              f7: 118,
              f8: 119,
              f9: 120,
              f10: 121,
              f11: 122,
              f12: 123,
              numlock: 144,
              scrolllock: 145,
              ';': 186,
              semicolon: 186,
              equal: 187,
              '=': 187,
              ',': 188,
              comma: 188,
              dash: 189,
              '.': 190,
              period: 190,
              forwardslash: 191,
              grave: 192,
              '[': 219,
              openbracket: 219,
              backslash: 220,
              ']': 221,
              closebracket: 221,
              quote: 222,
              dpadLeft: 1000,
              dpadRight: 1001,
              dpadUp: 1003,
              dpadDown: 1004,
              dpadCenter: 1005
            };
            const macro = exports("y", {
              SUPPORT_TEXTURE_FORMATS,
              KEY,
              RAD: Math.PI / 180,
              DEG: 180 / Math.PI,
              REPEAT_FOREVER: Number.MAX_VALUE - 1,
              FLT_EPSILON: 0.0000001192092896,
              ORIENTATION_PORTRAIT: Orientation.PORTRAIT,
              ORIENTATION_PORTRAIT_UPSIDE_DOWN: Orientation.PORTRAIT_UPSIDE_DOWN,
              ORIENTATION_LANDSCAPE: Orientation.LANDSCAPE,
              ORIENTATION_LANDSCAPE_LEFT: Orientation.LANDSCAPE_LEFT,
              ORIENTATION_LANDSCAPE_RIGHT: Orientation.LANDSCAPE_RIGHT,
              ORIENTATION_AUTO: Orientation.AUTO,
              ENABLE_TILEDMAP_CULLING: true,
              TOUCH_TIMEOUT: 5000,
              ENABLE_TRANSPARENT_CANVAS: false,
              ENABLE_WEBGL_ANTIALIAS: true,
              ENABLE_FLOAT_OUTPUT: false,
              CLEANUP_IMAGE_CACHE: false,
              ENABLE_MULTI_TOUCH: true,
              MAX_LABEL_CANVAS_POOL_SIZE: 20,
              ENABLE_WEBGL_HIGHP_STRUCT_VALUES: false,
              BATCHER2D_MEM_INCREMENT: 144,
              CUSTOM_PIPELINE_NAME: 'Builtin',
              init() {
                {
                  this.CLEANUP_IMAGE_CACHE = true;
                }
                const defaultValues = settings.querySettings(SettingsCategory.ENGINE, 'macros');
                if (defaultValues) {
                  for (const key in defaultValues) {
                    macro[key] = defaultValues[key];
                  }
                }
                {
                  this.ENABLE_WEBGL_ANTIALIAS = true;
                }
              }
            });
            legacyCC.macro = macro;

            function setTimeoutRAF(callback, delay, ...args) {
              var _globalThis$__globalX;
              const start = performance.now();
              const raf = requestAnimationFrame || window.requestAnimationFrame || window.webkitRequestAnimationFrame || window.mozRequestAnimationFrame || window.oRequestAnimationFrame || window.msRequestAnimationFrame;
              if (raf === undefined || (_globalThis$__globalX = globalThis.__globalXR) != null && _globalThis$__globalX.isWebXR) {
                return setTimeout(callback, delay, ...args);
              }
              const handleRAF = () => {
                if (performance.now() - start < delay) {
                  raf(handleRAF);
                } else {
                  callback(...args);
                }
              };
              return raf(handleRAF);
            }

            const BUILTIN_CLASSID_RE = exports("av", /^(?:cc|dragonBones|sp|ccsg)\..+/);
            const BASE64_KEYS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
            const values = new Array(123);
            for (let i = 0; i < 123; ++i) {
              values[i] = 64;
            }
            for (let i = 0; i < 64; ++i) {
              values[BASE64_KEYS.charCodeAt(i)] = i;
            }
            const BASE64_VALUES = exports("af", values);
            function propertyDefine(ctor, sameNameGetSets, diffNameGetSets) {
              function define(np, propName, getter, setter) {
                const pd = Object.getOwnPropertyDescriptor(np, propName);
                if (pd) {
                  if (pd.get && getter) {
                    np[getter] = pd.get;
                  }
                  if (pd.set && setter) {
                    np[setter] = pd.set;
                  }
                } else {
                  const getterFunc = np[getter];
                  if (!getterFunc) {
                    const clsName = legacyCC.Class._isCCClass(ctor) && getClassName(ctor) || ctor.name || '(anonymous class)';
                    warnID(5700, propName, getter, clsName);
                  } else {
                    getset(np, propName, getterFunc, np[setter]);
                  }
                }
              }
              let propName;
              const np = ctor.prototype;
              for (let i = 0, len = sameNameGetSets.length; i < len; ++i) {
                propName = sameNameGetSets[i];
                const suffix = propName[0].toUpperCase() + propName.slice(1);
                define(np, propName, `get${suffix}`, `set${suffix}`);
              }
              for (propName in diffNameGetSets) {
                const gs = diffNameGetSets[propName];
                define(np, propName, gs[0], gs[1]);
              }
            }
            function pushToMap(map, key, value, pushFront) {
              const exists = map[key];
              if (exists) {
                if (Array.isArray(exists)) {
                  if (pushFront) {
                    exists.push(exists[0]);
                    exists[0] = value;
                  } else {
                    exists.push(value);
                  }
                } else {
                  map[key] = pushFront ? [value, exists] : [exists, value];
                }
              } else {
                map[key] = value;
              }
            }
            function contains(refNode, otherNode) {
              if (typeof refNode.contains === 'function') {
                return refNode.contains(otherNode);
              } else if (typeof refNode.compareDocumentPosition === 'function') {
                return !!(refNode.compareDocumentPosition(otherNode) & 16);
              } else {
                let node = otherNode.parentNode;
                if (node) {
                  do {
                    if (node === refNode) {
                      return true;
                    } else {
                      node = node.parentNode;
                    }
                  } while (node !== null);
                }
                return false;
              }
            }
            function isDomNode(node) {
              if (typeof window === 'object' && typeof Node === 'function') {
                return node instanceof Node;
              } else {
                return !!node && typeof node === 'object' && typeof node.nodeType === 'number' && typeof node.nodeName === 'string';
              }
            }
            function callInNextTick(callback, ...args) {
              if (callback) {
                setTimeoutRAF(() => {
                  callback(...args);
                }, 0);
              }
            }
            function tryCatchFunctor_EDITOR(funcName) {
              return Function('target', `${'try {\n' + '  target.'}${funcName}();\n` + `}\n` + `catch (e) {\n` + `  cc._throw(e);\n` + `}`);
            }
            function isPlainEmptyObj_DEV(obj) {
              if (!obj || obj.constructor !== Object) {
                return false;
              }
              return isEmptyObject(obj);
            }
            function clampf(value, min_inclusive, max_inclusive) {
              if (min_inclusive > max_inclusive) {
                const temp = min_inclusive;
                min_inclusive = max_inclusive;
                max_inclusive = temp;
              }
              return value < min_inclusive ? min_inclusive : value < max_inclusive ? value : max_inclusive;
            }
            function degreesToRadians(angle) {
              return angle * macro.RAD;
            }
            function radiansToDegrees(angle) {
              return angle * macro.DEG;
            }
            legacyCC.misc = {
              BUILTIN_CLASSID_RE,
              BASE64_VALUES,
              propertyDefine,
              pushToMap,
              contains,
              isDomNode,
              callInNextTick,
              isPlainEmptyObj_DEV,
              clampf,
              degreesToRadians,
              radiansToDegrees
            };

            var misc = /*#__PURE__*/Object.freeze({
                __proto__: null,
                BASE64_VALUES: BASE64_VALUES,
                BUILTIN_CLASSID_RE: BUILTIN_CLASSID_RE,
                callInNextTick: callInNextTick,
                clampf: clampf,
                contains: contains,
                degreesToRadians: degreesToRadians,
                isDomNode: isDomNode,
                isPlainEmptyObj_DEV: isPlainEmptyObj_DEV,
                propertyDefine: propertyDefine,
                pushToMap: pushToMap,
                radiansToDegrees: radiansToDegrees,
                tryCatchFunctor_EDITOR: tryCatchFunctor_EDITOR
            });
            exports("a4", misc);

            const DELIMETER$1 = '$_$';
            function createAttrsSingle(owner, superAttrs) {
              const attrs = superAttrs ? Object.create(superAttrs) : {};
              value(owner, '__attrs__', attrs);
              return attrs;
            }
            function createAttrs(subclass) {
              if (typeof subclass !== 'function') {
                const instance = subclass;
                return createAttrsSingle(instance, getClassAttrs(instance.constructor));
              }
              let superClass;
              const chains = legacyCC.Class.getInheritanceChain(subclass);
              for (let i = chains.length - 1; i >= 0; i--) {
                const cls = chains[i];
                const attrs = cls.hasOwnProperty('__attrs__') && cls.__attrs__;
                if (!attrs) {
                  superClass = chains[i + 1];
                  createAttrsSingle(cls, superClass && superClass.__attrs__);
                }
              }
              superClass = chains[0];
              createAttrsSingle(subclass, superClass && superClass.__attrs__);
              return subclass.__attrs__;
            }
            function attr(constructor, propertyName) {
              const attrs = getClassAttrs(constructor);
              const prefix = propertyName + DELIMETER$1;
              const ret = {};
              for (const key in attrs) {
                if (key.startsWith(prefix)) {
                  ret[key.slice(prefix.length)] = attrs[key];
                }
              }
              return ret;
            }
            function getClassAttrs(constructor) {
              return constructor.hasOwnProperty('__attrs__') && constructor.__attrs__ || createAttrs(constructor);
            }
            function setClassAttr(ctor, propName, key, value) {
              getClassAttrs(ctor)[propName + DELIMETER$1 + key] = value;
            }
            class PrimitiveType {
              constructor(name, defaultValue) {
                this.name = name;
                this.default = defaultValue;
              }
              toString() {
                return this.name;
              }
            }
            const CCInteger = exports("G", new PrimitiveType('Integer', 0));
            legacyCC.Integer = CCInteger;
            legacyCC.CCInteger = CCInteger;
            const CCFloat = exports("D", new PrimitiveType('Float', 0.0));
            legacyCC.Float = CCFloat;
            legacyCC.CCFloat = CCFloat;
            const CCBoolean = exports("C", new PrimitiveType('Boolean', false));
            legacyCC.Boolean = CCBoolean;
            legacyCC.CCBoolean = CCBoolean;
            const CCString = exports("b", new PrimitiveType('String', ''));
            legacyCC.String = CCString;
            legacyCC.CCString = CCString;
            function getTypeChecker_ET(type, attributeName) {
              return function (constructor, mainPropertyName) {
                const propInfo = `"${getClassName(constructor)}.${mainPropertyName}"`;
                const mainPropAttrs = attr(constructor, mainPropertyName);
                let mainPropAttrsType = mainPropAttrs.type;
                if (mainPropAttrsType === CCInteger || mainPropAttrsType === CCFloat) {
                  mainPropAttrsType = 'Number';
                } else if (mainPropAttrsType === CCString || mainPropAttrsType === CCBoolean) {
                  mainPropAttrsType = `${mainPropAttrsType}`;
                }
                if (mainPropAttrsType !== type) {
                  warnID(3604, propInfo);
                  return;
                }
                if (!mainPropAttrs.hasOwnProperty('default')) {
                  return;
                }
                const defaultVal = mainPropAttrs.default;
                if (typeof defaultVal === 'undefined') {
                  return;
                }
                const isContainer = Array.isArray(defaultVal) || isPlainEmptyObj_DEV(defaultVal);
                if (isContainer) {
                  return;
                }
                const defaultType = typeof defaultVal;
                const type_lowerCase = type.toLowerCase();
                if (defaultType === type_lowerCase) {
                  if (type_lowerCase === 'object') {
                    if (defaultVal && !(defaultVal instanceof mainPropAttrs.ctor)) {
                      warnID(3605, propInfo, getClassName(mainPropAttrs.ctor));
                    } else {
                      return;
                    }
                  } else if (type !== 'Number') {
                    warnID(3606, attributeName, propInfo, type);
                  }
                } else if (defaultType !== 'function') {
                  if (type === CCString.default && defaultVal == null) {
                    warnID(3607, propInfo);
                  } else {
                    warnID(3611, attributeName, propInfo, defaultType);
                  }
                } else {
                  return;
                }
                delete mainPropAttrs.type;
              };
            }
            function getObjTypeChecker_ET(typeCtor) {
              return function (classCtor, mainPropName) {
                getTypeChecker_ET('Object', 'type')(classCtor, mainPropName);
                const defaultDef = getClassAttrs(classCtor)[`${mainPropName + DELIMETER$1}default`];
                const defaultVal = legacyCC.Class.getDefault(defaultDef);
                if (!Array.isArray(defaultVal) && isChildClassOf(typeCtor, legacyCC.ValueType)) {
                  const typename = getClassName(typeCtor);
                  const info = formatStr('No need to specify the "type" of "%s.%s" because %s is a child class of ValueType.', getClassName(classCtor), mainPropName, typename);
                  if (defaultDef) {
                    log(info);
                  } else {
                    warnID(3612, info, typename, getClassName(classCtor), mainPropName, typename);
                  }
                }
              };
            }

            var attributeUtils = /*#__PURE__*/Object.freeze({
                __proto__: null,
                CCBoolean: CCBoolean,
                CCFloat: CCFloat,
                CCInteger: CCInteger,
                CCString: CCString,
                DELIMETER: DELIMETER$1,
                PrimitiveType: PrimitiveType,
                attr: attr,
                createAttrs: createAttrs,
                createAttrsSingle: createAttrsSingle,
                getClassAttrs: getClassAttrs,
                getObjTypeChecker_ET: getObjTypeChecker_ET,
                getTypeChecker_ET: getTypeChecker_ET,
                setClassAttr: setClassAttr
            });

            function parseType(val, type, className, propName) {
              if (Array.isArray(type)) {
                if (type.length > 0) {
                  val.type = type = type[0];
                } else {
                  return errorID(5508, className, propName);
                }
              }
              if (typeof type === 'function') {
                if (type === String) {
                  val.type = legacyCC.String;
                } else if (type === Boolean) {
                  val.type = legacyCC.Boolean;
                } else if (type === Number) {
                  val.type = legacyCC.Float;
                }
              }
            }
            function getBaseClassWherePropertyDefined_DEV(propName, cls) {
              {
                let res;
                for (; cls && cls.__props__ && cls.__props__.indexOf(propName) !== -1; cls = cls.$super) {
                  res = cls;
                }
                if (!res) {
                  error('unknown error');
                }
                return res;
              }
            }
            function _wrapOptions(isGetset, _default, type) {
              const res = isGetset || typeof _default === 'undefined' ? {
                _short: true
              } : {
                _short: true,
                default: _default
              };
              if (type) {
                res.type = type;
              }
              return res;
            }
            function getFullFormOfProperty(options, isGetset) {
              const isLiteral = options && options.constructor === Object;
              if (!isLiteral) {
                if (Array.isArray(options) && options.length > 0) {
                  return _wrapOptions(isGetset, [], options);
                } else if (typeof options === 'function') {
                  const type = options;
                  return _wrapOptions(isGetset, isChildClassOf(type, legacyCC.ValueType) ? new type() : null, type);
                } else if (options instanceof PrimitiveType) {
                  return _wrapOptions(isGetset, undefined, options);
                } else {
                  return _wrapOptions(isGetset, options);
                }
              }
              return null;
            }
            function preprocessAttrs(properties, className, cls) {
              for (const propName in properties) {
                let val = properties[propName];
                const fullForm = getFullFormOfProperty(val, false);
                if (fullForm) {
                  val = properties[propName] = fullForm;
                }
                if (val) {
                  if (!val.override && cls.__props__.indexOf(propName) !== -1) {
                    const baseClass = getClassName(getBaseClassWherePropertyDefined_DEV(propName, cls));
                    warnID(5517, className, propName, baseClass, propName);
                  }
                  const notify = val.notify;
                  if (notify) {
                    {
                      error('not yet support notify attributes.');
                    }
                  }
                  if ('type' in val) {
                    parseType(val, val.type, className, propName);
                  }
                }
              }
            }
            const CALL_SUPER_DESTROY_REG_DEV = /\b\._super\b|destroy.*\.call\s*\(\s*\w+\s*[,|)]/;
            function doValidateMethodWithProps_DEV(func, funcName, className, cls, base) {
              if (cls.__props__ && cls.__props__.indexOf(funcName) >= 0) {
                const baseClassName = getClassName(getBaseClassWherePropertyDefined_DEV(funcName, cls));
                errorID(3648, className, funcName, baseClassName);
                return false;
              }
              if (funcName === 'destroy' && isChildClassOf(base, legacyCC.Component) && !CALL_SUPER_DESTROY_REG_DEV.test(func)) {
                error(`Overwriting '${funcName}' function in '${className}' class without calling super is not allowed. Call the super function in '${funcName}' please.`);
              }
            }

            let requiringFrames = [];
            function push(module, uuid, script, importMeta) {
              if (script === undefined) {
                script = uuid;
                uuid = '';
              }
              requiringFrames.push({
                uuid,
                script,
                module,
                exports: module.exports,
                beh: null,
                importMeta
              });
            }
            function pop() {
              const frameInfo = requiringFrames.pop();
              const module = frameInfo.module;
              let exports = module.exports;
              if (exports === frameInfo.exports) {
                for (const anykey in exports) {
                  return;
                }
                module.exports = exports = frameInfo.cls;
              }
            }
            function peek() {
              return requiringFrames[requiringFrames.length - 1];
            }
            legacyCC._RF = {
              push,
              pop,
              peek
            };

            let PropertyStashInternalFlag; exports("aE", PropertyStashInternalFlag);
            (function (PropertyStashInternalFlag) {
              PropertyStashInternalFlag[PropertyStashInternalFlag["STANDALONE"] = 1] = "STANDALONE";
              PropertyStashInternalFlag[PropertyStashInternalFlag["IMPLICIT_VISIBLE"] = 2] = "IMPLICIT_VISIBLE";
              PropertyStashInternalFlag[PropertyStashInternalFlag["IMPLICIT_SERIALIZABLE"] = 4] = "IMPLICIT_SERIALIZABLE";
            })(PropertyStashInternalFlag || (exports("aE", PropertyStashInternalFlag = {})));

            function setPropertyEnumType(objectOrConstructor, propertyName, enumType) {
              setPropertyEnumTypeOnAttrs(getClassAttrs(objectOrConstructor), propertyName, enumType);
            }
            function setPropertyEnumTypeOnAttrs(attrs, propertyName, enumType) {
              attrs[`${propertyName}${DELIMETER$1}type`] = 'Enum';
              attrs[`${propertyName}${DELIMETER$1}enumList`] = Enum.getList(enumType);
            }

            const DELIMETER = DELIMETER$1;
            const CCCLASS_TAG = '__ctors__';
            const ENUM_TAG = exports("ab", 'Enum');
            const BITMASK_TAG = exports("ac", 'BitMask');
            function pushUnique(array, item) {
              if (array.indexOf(item) < 0) {
                array.push(item);
              }
            }
            function appendProp(cls, name) {
              {
                if (name.indexOf('.') !== -1) {
                  errorID(3634);
                  return;
                }
              }
              pushUnique(cls.__props__, name);
            }
            function defineProp(cls, className, propName, val) {
              {
                if (CCClass.getInheritanceChain(cls).some(x => x.prototype.hasOwnProperty(propName))) {
                  errorID(3637, className, propName, className);
                  return;
                }
              }
              appendProp(cls, propName);
              parseAttributes(cls, val, className, propName, false);
            }
            function defineGetSet(cls, name, propName, val) {
              const getter = val.get;
              const setter = val.set;
              if (getter) {
                parseAttributes(cls, val, name, propName, true);
                setClassAttr(cls, propName, 'serializable', false);
                {
                  appendProp(cls, propName);
                }
                {
                  setClassAttr(cls, propName, 'hasGetter', true);
                }
              }
              if (setter) {
                {
                  setClassAttr(cls, propName, 'hasSetter', true);
                }
              }
            }
            function getDefault(defaultVal) {
              if (typeof defaultVal === 'function') {
                {
                  return defaultVal();
                }
              }
              return defaultVal;
            }
            function doDefine(className, baseClass, options) {
              const ctor = options.ctor;
              {
                if (CCClass._isCCClass(ctor)) {
                  errorID(3618, className);
                }
              }
              value(ctor, CCCLASS_TAG, true, true);
              ctor.prototype;
              if (baseClass) {
                ctor.$super = baseClass;
              }
              setClassName(className, ctor);
              return ctor;
            }
            function define(className, baseClass, options) {
              const Component = legacyCC.Component;
              const frame = peek();
              if (frame && isChildClassOf(baseClass, Component)) {
                if (isChildClassOf(frame.cls, Component)) {
                  errorID(3615);
                  return null;
                }
                if (frame.uuid && className) ;
                className = className || frame.script;
              }
              const cls = doDefine(className, baseClass, options);
              if (frame) {
                if (isChildClassOf(baseClass, Component)) {
                  const uuid = frame.uuid;
                  if (uuid) {
                    _setClassId(uuid, cls);
                  }
                  frame.cls = cls;
                } else if (!isChildClassOf(frame.cls, Component)) {
                  frame.cls = cls;
                }
              }
              return cls;
            }
            function getNewValueTypeCodeJit(value) {
              const clsName = getClassName(value);
              const type = value.constructor;
              let res = `new ${clsName}(`;
              for (let i = 0; i < type.__props__.length; i++) {
                const prop = type.__props__[i];
                const propVal = value[prop];
                if (typeof propVal === 'object') {
                  errorID(3641, clsName);
                  return `new ${clsName}()`;
                }
                res += propVal;
                if (i < type.__props__.length - 1) {
                  res += ',';
                }
              }
              return `${res})`;
            }
            function escapeForJS(s) {
              return JSON.stringify(s).replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
            }
            const IDENTIFIER_RE = /^[A-Za-z_$][0-9A-Za-z_$]*$/;
            function declareProperties(cls, className, properties, baseClass) {
              cls.__props__ = [];
              if (baseClass && baseClass.__props__) {
                cls.__props__ = baseClass.__props__.slice();
              }
              if (properties) {
                preprocessAttrs(properties, className, cls);
                for (const propName in properties) {
                  const val = properties[propName];
                  if (!val.get && !val.set) {
                    defineProp(cls, className, propName, val);
                  } else {
                    defineGetSet(cls, className, propName, val);
                  }
                }
              }
              const attrs = getClassAttrs(cls);
              cls.__values__ = cls.__props__.filter(prop => attrs[`${prop}${DELIMETER}serializable`] !== false);
            }
            function CCClass(options) {
              let name = options.name;
              const base = options.extends;
              const cls = define(name, base, options);
              if (!name) {
                name = legacyCC.js.getClassName(cls);
              }
              cls._sealed = true;
              if (base) {
                base._sealed = false;
              }
              const properties = options.properties;
              declareProperties(cls, name, properties, base);
              const editor = options.editor;
              if (editor) {
                if (isChildClassOf(base, legacyCC.Component)) {
                  legacyCC.Component._registerEditorProps(cls, editor);
                } else {
                  warnID(3623, name);
                }
              }
              return cls;
            }
            CCClass._isCCClass = function isCCClass(constructor) {
              return constructor == null ? undefined : constructor.hasOwnProperty == null ? undefined : constructor.hasOwnProperty(CCCLASS_TAG);
            };
            CCClass.fastDefine = function (className, constructor, serializableFields) {
              setClassName(className, constructor);
              const props = constructor.__props__ = constructor.__values__ = Object.keys(serializableFields);
              const attrs = getClassAttrs(constructor);
              for (let i = 0; i < props.length; i++) {
                const key = props[i];
                attrs[`${key + DELIMETER}visible`] = false;
                attrs[`${key + DELIMETER}default`] = serializableFields[key];
              }
            };
            CCClass.Attr = attributeUtils;
            CCClass.attr = attr;
            function isCCClassOrFastDefined(constructor) {
              return constructor == null ? undefined : constructor.hasOwnProperty == null ? undefined : constructor.hasOwnProperty('__values__');
            }
            CCClass.isCCClassOrFastDefined = isCCClassOrFastDefined;
            function getInheritanceChain(constructor) {
              const chain = [];
              for (;;) {
                constructor = getSuper(constructor);
                if (!constructor) {
                  break;
                }
                if (constructor !== Object) {
                  chain.push(constructor);
                }
              }
              return chain;
            }
            CCClass.getInheritanceChain = getInheritanceChain;
            const PrimitiveTypes = {
              Integer: 'Number',
              Float: 'Number',
              Boolean: 'Boolean',
              String: 'String'
            };
            function parseAttributes(constructor, attributes, className, propertyName, usedInGetter) {
              const ERR_Type = 'The %s of %s must be type %s' ;
              let attrs = null;
              let propertyNamePrefix = '';
              function initAttrs() {
                propertyNamePrefix = propertyName + DELIMETER;
                return attrs = getClassAttrs(constructor);
              }
              if ('type' in attributes && typeof attributes.type === 'undefined') {
                warnID(3660, propertyName, className);
              }
              const type = attributes.type;
              if (type) {
                const primitiveType = PrimitiveTypes[type];
                if (primitiveType) {
                  (attrs || initAttrs())[`${propertyNamePrefix}type`] = type;
                } else if (type === 'Object') {
                  {
                    errorID(3644, className, propertyName);
                  }
                } else if (typeof type === 'object') {
                  if (Enum.isEnum(type)) {
                    setPropertyEnumTypeOnAttrs(attrs || initAttrs(), propertyName, type);
                  } else if (BitMask.isBitMask(type)) {
                    (attrs || initAttrs())[`${propertyNamePrefix}type`] = BITMASK_TAG;
                    attrs[`${propertyNamePrefix}bitmaskList`] = BitMask.getList(type);
                  } else {
                    errorID(3645, className, propertyName, type);
                  }
                } else if (typeof type === 'function') {
                  (attrs || initAttrs())[`${propertyNamePrefix}type`] = 'Object';
                  attrs[`${propertyNamePrefix}ctor`] = type;
                } else {
                  errorID(3646, className, propertyName, type);
                }
              }
              if ('default' in attributes) {
                (attrs || initAttrs())[`${propertyNamePrefix}default`] = attributes.default;
              }
              const parseSimpleAttribute = (attributeName, expectType) => {
                if (attributeName in attributes) {
                  const val = attributes[attributeName];
                  if (typeof val === expectType) {
                    (attrs || initAttrs())[propertyNamePrefix + attributeName] = val;
                  } else {
                    error(ERR_Type, attributeName, className, propertyName, expectType);
                  }
                }
              };
              if (attributes.editorOnly) {
                if (usedInGetter) {
                  errorID(3613, 'editorOnly', className, propertyName);
                } else {
                  (attrs || initAttrs())[`${propertyNamePrefix}editorOnly`] = true;
                }
              }
              {
                parseSimpleAttribute('displayName', 'string');
                parseSimpleAttribute('displayOrder', 'number');
                parseSimpleAttribute('multiline', 'boolean');
                parseSimpleAttribute('radian', 'boolean');
                if (attributes.readonly) {
                  (attrs || initAttrs())[`${propertyNamePrefix}readonly`] = attributes.readonly;
                }
                parseSimpleAttribute('tooltip', 'string');
                if (attributes.group) {
                  (attrs || initAttrs())[`${propertyNamePrefix}group`] = attributes.group;
                }
                parseSimpleAttribute('slide', 'boolean');
                parseSimpleAttribute('unit', 'string');
                parseSimpleAttribute('radioGroup', 'boolean');
              }
              const isStandaloneMode = attributes.__internalFlags & PropertyStashInternalFlag.STANDALONE;
              let normalizedSerializable;
              if (isStandaloneMode) {
                normalizedSerializable = attributes.serializable === true || (attributes.__internalFlags & PropertyStashInternalFlag.IMPLICIT_SERIALIZABLE) !== 0;
              } else if (attributes.serializable === false) {
                normalizedSerializable = false;
                if (usedInGetter) {
                  errorID(3613, 'serializable', className, propertyName);
                }
              }
              if (typeof normalizedSerializable !== 'undefined') {
                (attrs || initAttrs())[`${propertyNamePrefix}serializable`] = normalizedSerializable;
              }
              parseSimpleAttribute('formerlySerializedAs', 'string');
              {
                if ('animatable' in attributes) {
                  (attrs || initAttrs())[`${propertyNamePrefix}animatable`] = attributes.animatable;
                }
              }
              {
                const visible = attributes.visible;
                let normalizedVisible;
                switch (typeof visible) {
                  case 'boolean':
                  case 'function':
                    normalizedVisible = visible;
                    break;
                  default:
                    {
                      if (isStandaloneMode) {
                        normalizedVisible = (attributes.__internalFlags & PropertyStashInternalFlag.IMPLICIT_VISIBLE) !== 0;
                      } else {
                        const startsWithUS = propertyName.charCodeAt(0) === 95;
                        if (startsWithUS) {
                          normalizedVisible = false;
                        }
                      }
                    }
                }
                if (typeof normalizedVisible !== 'undefined') {
                  (attrs || initAttrs())[`${propertyNamePrefix}visible`] = normalizedVisible;
                }
              }
              const range = attributes.range;
              if (range) {
                if (Array.isArray(range)) {
                  if (range.length >= 2) {
                    (attrs || initAttrs())[`${propertyNamePrefix}min`] = range[0];
                    attrs[`${propertyNamePrefix}max`] = range[1];
                    if (range.length > 2) {
                      attrs[`${propertyNamePrefix}step`] = range[2];
                    }
                  } else {
                    errorID(3647);
                  }
                } else {
                  error(ERR_Type, 'range', className, propertyName, 'array');
                }
              }
              {
                const parseReturnNumberFuncAttribute = attributeName => {
                  const value = attributes[attributeName];
                  if (value === undefined) {
                    return;
                  }
                  if (typeof value === 'number' || typeof value === 'function') {
                    (attrs || initAttrs())[`${propertyNamePrefix}${attributeName}`] = value;
                  } else {
                    error(ERR_Type, attributeName, className, propertyName, 'number | function');
                  }
                };
                parseReturnNumberFuncAttribute('min');
                parseReturnNumberFuncAttribute('max');
              }
              parseSimpleAttribute('step', 'number');
              parseSimpleAttribute('userData', 'object');
            }
            CCClass.isArray = function (defaultVal) {
              defaultVal = getDefault(defaultVal);
              return Array.isArray(defaultVal);
            };
            CCClass.getDefault = getDefault;
            CCClass.escapeForJS = escapeForJS;
            CCClass.IDENTIFIER_RE = IDENTIFIER_RE;
            CCClass.getNewValueTypeCode = getNewValueTypeCodeJit;
            legacyCC.Class = CCClass;

            let CCObjectFlags; exports("c", CCObjectFlags);
            (function (CCObjectFlags) {
              CCObjectFlags[CCObjectFlags["Destroyed"] = 1] = "Destroyed";
              CCObjectFlags[CCObjectFlags["RealDestroyed"] = 2] = "RealDestroyed";
              CCObjectFlags[CCObjectFlags["ToDestroy"] = 4] = "ToDestroy";
              CCObjectFlags[CCObjectFlags["DontSave"] = 8] = "DontSave";
              CCObjectFlags[CCObjectFlags["EditorOnly"] = 16] = "EditorOnly";
              CCObjectFlags[CCObjectFlags["Dirty"] = 32] = "Dirty";
              CCObjectFlags[CCObjectFlags["DontDestroy"] = 64] = "DontDestroy";
              CCObjectFlags[CCObjectFlags["Destroying"] = 128] = "Destroying";
              CCObjectFlags[CCObjectFlags["Deactivating"] = 256] = "Deactivating";
              CCObjectFlags[CCObjectFlags["LockedInEditor"] = 512] = "LockedInEditor";
              CCObjectFlags[CCObjectFlags["HideInHierarchy"] = 1024] = "HideInHierarchy";
              CCObjectFlags[CCObjectFlags["IsOnEnableCalled"] = 2048] = "IsOnEnableCalled";
              CCObjectFlags[CCObjectFlags["IsEditorOnEnableCalled"] = 4096] = "IsEditorOnEnableCalled";
              CCObjectFlags[CCObjectFlags["IsPreloadStarted"] = 8192] = "IsPreloadStarted";
              CCObjectFlags[CCObjectFlags["IsOnLoadCalled"] = 16384] = "IsOnLoadCalled";
              CCObjectFlags[CCObjectFlags["IsOnLoadStarted"] = 32768] = "IsOnLoadStarted";
              CCObjectFlags[CCObjectFlags["IsStartCalled"] = 65536] = "IsStartCalled";
              CCObjectFlags[CCObjectFlags["IsRotationLocked"] = 131072] = "IsRotationLocked";
              CCObjectFlags[CCObjectFlags["IsScaleLocked"] = 262144] = "IsScaleLocked";
              CCObjectFlags[CCObjectFlags["IsAnchorLocked"] = 524288] = "IsAnchorLocked";
              CCObjectFlags[CCObjectFlags["IsSizeLocked"] = 1048576] = "IsSizeLocked";
              CCObjectFlags[CCObjectFlags["IsPositionLocked"] = 2097152] = "IsPositionLocked";
              CCObjectFlags[CCObjectFlags["IsSkipTransformUpdate"] = 16777216] = "IsSkipTransformUpdate";
              CCObjectFlags[CCObjectFlags["PersistentMask"] = -4192741] = "PersistentMask";
              CCObjectFlags[CCObjectFlags["AllHideMasks"] = 1560] = "AllHideMasks";
            })(CCObjectFlags || (exports("c", CCObjectFlags = {})));
            const objectsToDestroy = [];
            function compileDestruct(obj, ctor) {
              const shouldSkipId = obj instanceof legacyCC.Node || obj instanceof legacyCC.Component;
              const idToSkip = shouldSkipId ? '_id' : null;
              let key;
              const propsToReset = {};
              for (key in obj) {
                if (obj.hasOwnProperty(key)) {
                  if (key === idToSkip) {
                    continue;
                  }
                  switch (typeof obj[key]) {
                    case 'string':
                      propsToReset[key] = '';
                      break;
                    case 'object':
                    case 'function':
                      propsToReset[key] = null;
                      break;
                  }
                }
              }
              if (CCClass._isCCClass(ctor)) {
                const attrs = legacyCC.Class.Attr.getClassAttrs(ctor);
                const propList = ctor.__props__;
                for (let i = 0; i < propList.length; i++) {
                  key = propList[i];
                  const attrKey = `${key}`;
                  if (attrKey in attrs) {
                    if (shouldSkipId && key === '_id') {
                      continue;
                    }
                    switch (typeof attrs[attrKey]) {
                      case 'string':
                        propsToReset[key] = '';
                        break;
                      case 'object':
                      case 'function':
                        propsToReset[key] = null;
                        break;
                      case 'undefined':
                        propsToReset[key] = undefined;
                        break;
                    }
                  }
                }
              }
              {
                let func = '';
                for (key in propsToReset) {
                  let statement;
                  if (CCClass.IDENTIFIER_RE.test(key)) {
                    statement = `o.${key}=`;
                  } else {
                    statement = `o[${CCClass.escapeForJS(key)}]=`;
                  }
                  let val = propsToReset[key];
                  if (val === '') {
                    val = '""';
                  }
                  func += `${statement + val};\n`;
                }
                return Function('o', func);
              }
            }
            class CCObject {
              static _deferredDestroy() {
                const deleteCount = objectsToDestroy.length;
                for (let i = 0; i < deleteCount; ++i) {
                  const obj = objectsToDestroy[i];
                  if (!(obj._objFlags & CCObjectFlags.Destroyed)) {
                    obj._destroyImmediate();
                  }
                }
                if (deleteCount === objectsToDestroy.length) {
                  objectsToDestroy.length = 0;
                } else {
                  objectsToDestroy.splice(0, deleteCount);
                }
              }
              constructor(name = '') {
                this._objFlags = 0;
                this._name = name;
              }
              get name() {
                return this._name;
              }
              set name(value) {
                this._name = value;
              }
              set hideFlags(hideFlags) {
                const flags = hideFlags & CCObjectFlags.AllHideMasks;
                this._objFlags = this._objFlags & ~CCObjectFlags.AllHideMasks | flags;
              }
              get hideFlags() {
                return this._objFlags & CCObjectFlags.AllHideMasks;
              }
              get isValid() {
                return !(this._objFlags & CCObjectFlags.Destroyed);
              }
              destroy() {
                if (this._objFlags & CCObjectFlags.Destroyed) {
                  warnID(5000);
                  return false;
                }
                if (this._objFlags & CCObjectFlags.ToDestroy) {
                  return false;
                }
                this._objFlags |= CCObjectFlags.ToDestroy;
                objectsToDestroy.push(this);
                {
                  this._destroy();
                }
                return true;
              }
              _destruct() {
                const ctor = this.constructor;
                let destruct;
                if (Object.prototype.hasOwnProperty.call(ctor, '__destruct__')) {
                  destruct = ctor.__destruct__;
                } else {
                  destruct = compileDestruct(this, ctor);
                  value(ctor, '__destruct__', destruct, true);
                }
                destruct(this);
              }
              _destroyImmediate() {
                var _onPreDestroy, _ref;
                if (this._objFlags & CCObjectFlags.Destroyed) {
                  errorID(5000);
                  return;
                }
                (_onPreDestroy = (_ref = this)._onPreDestroy) == null ? undefined : _onPreDestroy.call(_ref);
                {
                  if (this.destruct) {
                    this.destruct();
                  }
                  this._destruct();
                }
                this._objFlags |= CCObjectFlags.Destroyed;
              }
            } exports("I", CCObject);
            const prototype = CCObject.prototype;
            prototype._deserialize = null;
            {
              CCClass.fastDefine('cc.Object', CCObject, {
                _name: '',
                _objFlags: 0
              });
            }
            const CCObjectFlagsEnum = {};
            for (const key in CCObjectFlags) {
              if (typeof key === 'string' && typeof CCObjectFlags[key] === 'number') {
                CCObjectFlagsEnum[key] = CCObjectFlags[key];
              }
            }
            value(CCObject, 'Flags', CCObjectFlagsEnum);
            function isCCObject(object) {
              return object instanceof CCObject;
            }
            function isValid(value, strictMode) {
              if (typeof value === 'object') {
                return !!value && !(value._objFlags & (strictMode ? CCObjectFlags.Destroyed | CCObjectFlags.ToDestroy : CCObjectFlags.Destroyed));
              } else {
                return typeof value !== 'undefined';
              }
            }
            legacyCC.isValid = isValid;
            {
              copyAllProperties(CCObject, jsb.CCObject, ['prototype', 'length', 'name']);
              copyAllProperties(CCObject.prototype, jsb.CCObject.prototype, ['constructor', 'name', 'hideFlags', 'isValid']);
              exports("I", CCObject = jsb.CCObject);
            }
            legacyCC.Object = CCObject;

            const fastRemoveAt = fastRemoveAt$1;
            function empty() {}
            class CallbackInfo {
              constructor() {
                this.callback = empty;
                this.target = undefined;
                this.once = false;
              }
              set(callback, target, once) {
                this.callback = callback || empty;
                this.target = target;
                this.once = !!once;
              }
              reset() {
                this.target = undefined;
                this.callback = empty;
                this.once = false;
              }
              check() {
                if (isCCObject(this.target) && !isValid(this.target, true)) {
                  return false;
                } else {
                  return true;
                }
              }
            }
            const callbackInfoPool = new Pool$1(() => new CallbackInfo(), 32);
            class CallbackList {
              constructor() {
                this.callbackInfos = [];
                this.isInvoking = false;
                this.containCanceled = false;
              }
              removeByCallback(cb) {
                for (let i = 0; i < this.callbackInfos.length; ++i) {
                  const info = this.callbackInfos[i];
                  if (info && info.callback === cb) {
                    info.reset();
                    callbackInfoPool.free(info);
                    fastRemoveAt(this.callbackInfos, i);
                    --i;
                  }
                }
              }
              removeByTarget(target) {
                for (let i = 0; i < this.callbackInfos.length; ++i) {
                  const info = this.callbackInfos[i];
                  if (info && info.target === target) {
                    info.reset();
                    callbackInfoPool.free(info);
                    fastRemoveAt(this.callbackInfos, i);
                    --i;
                  }
                }
              }
              cancel(index) {
                const info = this.callbackInfos[index];
                if (info) {
                  info.reset();
                  if (this.isInvoking) {
                    this.callbackInfos[index] = null;
                  } else {
                    fastRemoveAt(this.callbackInfos, index);
                  }
                  callbackInfoPool.free(info);
                }
                this.containCanceled = true;
              }
              cancelAll() {
                for (let i = 0; i < this.callbackInfos.length; i++) {
                  const info = this.callbackInfos[i];
                  if (info) {
                    info.reset();
                    callbackInfoPool.free(info);
                    this.callbackInfos[i] = null;
                  }
                }
                this.containCanceled = true;
              }
              purgeCanceled() {
                for (let i = this.callbackInfos.length - 1; i >= 0; --i) {
                  const info = this.callbackInfos[i];
                  if (!info) {
                    fastRemoveAt(this.callbackInfos, i);
                  }
                }
                this.containCanceled = false;
              }
              clear() {
                this.cancelAll();
                this.callbackInfos.length = 0;
                this.isInvoking = false;
                this.containCanceled = false;
              }
            }
            const MAX_SIZE = 16;
            const callbackListPool = new Pool$1(() => new CallbackList(), MAX_SIZE);
            class CallbacksInvoker {
              constructor() {
                this._callbackTable = createMap(true);
                this._offCallback = undefined;
              }
              on(key, callback, target, once) {
                if (!this.hasEventListener(key, callback, target)) {
                  let list = this._callbackTable[key];
                  if (!list) {
                    list = this._callbackTable[key] = callbackListPool.alloc();
                  }
                  const info = callbackInfoPool.alloc();
                  info.set(callback, target, once);
                  list.callbackInfos.push(info);
                }
                return callback;
              }
              hasEventListener(key, callback, target) {
                const list = this._callbackTable && this._callbackTable[key];
                if (!list) {
                  return false;
                }
                const infos = list.callbackInfos;
                if (!callback) {
                  if (list.isInvoking) {
                    for (let i = 0; i < infos.length; ++i) {
                      if (infos[i]) {
                        return true;
                      }
                    }
                    return false;
                  } else {
                    return infos.length > 0;
                  }
                }
                for (let i = 0; i < infos.length; ++i) {
                  const info = infos[i];
                  if (info && info.check() && info.callback === callback && info.target === target) {
                    return true;
                  }
                }
                return false;
              }
              removeAll(keyOrTarget) {
                const type = typeof keyOrTarget;
                if (type === 'string' || type === 'number') {
                  const list = this._callbackTable && this._callbackTable[keyOrTarget];
                  if (list) {
                    if (list.isInvoking) {
                      list.cancelAll();
                    } else {
                      list.clear();
                      callbackListPool.free(list);
                      delete this._callbackTable[keyOrTarget];
                    }
                  }
                } else if (keyOrTarget) {
                  for (const key in this._callbackTable) {
                    const list = this._callbackTable[key];
                    if (list.isInvoking) {
                      const infos = list.callbackInfos;
                      for (let i = 0; i < infos.length; ++i) {
                        const info = infos[i];
                        if (info && info.target === keyOrTarget) {
                          list.cancel(i);
                        }
                      }
                    } else {
                      list.removeByTarget(keyOrTarget);
                    }
                  }
                }
              }
              off(key, callback, target) {
                var _this$_offCallback;
                const list = this._callbackTable && this._callbackTable[key];
                if (list) {
                  const infos = list.callbackInfos;
                  if (callback) {
                    for (let i = 0; i < infos.length; ++i) {
                      const info = infos[i];
                      if (info && info.callback === callback && info.target === target) {
                        list.cancel(i);
                        break;
                      }
                    }
                  } else {
                    this.removeAll(key);
                  }
                }
                (_this$_offCallback = this._offCallback) == null ? undefined : _this$_offCallback.call(this);
              }
              emit(key, arg0, arg1, arg2, arg3, arg4) {
                const list = this._callbackTable && this._callbackTable[key];
                if (list) {
                  const rootInvoker = !list.isInvoking;
                  list.isInvoking = true;
                  const infos = list.callbackInfos;
                  for (let i = 0, len = infos.length; i < len; ++i) {
                    const info = infos[i];
                    if (info) {
                      const callback = info.callback;
                      const target = info.target;
                      if (info.once) {
                        this.off(key, callback, target);
                      }
                      if (!info.check()) {
                        this.off(key, callback, target);
                      } else if (target) {
                        callback.call(target, arg0, arg1, arg2, arg3, arg4);
                      } else {
                        callback(arg0, arg1, arg2, arg3, arg4);
                      }
                    }
                  }
                  if (rootInvoker) {
                    list.isInvoking = false;
                    if (list.containCanceled) {
                      list.purgeCanceled();
                    }
                  }
                }
              }
              clear() {
                for (const key in this._callbackTable) {
                  const list = this._callbackTable[key];
                  if (list) {
                    list.clear();
                    callbackListPool.free(list);
                    delete this._callbackTable[key];
                  }
                }
              }
              _registerOffCallback(cb) {
                this._offCallback = cb;
              }
            } exports("ad", CallbacksInvoker);

            function Eventify(base) {
              class Eventified extends base {
                constructor(...args) {
                  super(...args);
                  this._callbackTable = createMap(true);
                }
                once(type, callback, target) {
                  return this.on(type, callback, target, true);
                }
                targetOff(typeOrTarget) {
                  this.removeAll(typeOrTarget);
                }
              }
              const callbacksInvokerPrototype = CallbacksInvoker.prototype;
              const propertyKeys = Object.getOwnPropertyNames(callbacksInvokerPrototype).concat(Object.getOwnPropertySymbols(callbacksInvokerPrototype));
              for (let iPropertyKey = 0; iPropertyKey < propertyKeys.length; ++iPropertyKey) {
                const propertyKey = propertyKeys[iPropertyKey];
                if (!(propertyKey in Eventified.prototype)) {
                  const propertyDescriptor = Object.getOwnPropertyDescriptor(callbacksInvokerPrototype, propertyKey);
                  if (propertyDescriptor) {
                    Object.defineProperty(Eventified.prototype, propertyKey, propertyDescriptor);
                  }
                }
              }
              return Eventified;
            }

            class Empty {}
            const EventTarget = exports("H", Eventify(Empty));
            legacyCC.EventTarget = EventTarget;

            let BrowserType; exports("u", BrowserType);
            (function (BrowserType) {
              BrowserType["UNKNOWN"] = "unknown";
              BrowserType["WECHAT"] = "wechat";
              BrowserType["ANDROID"] = "androidbrowser";
              BrowserType["IE"] = "ie";
              BrowserType["EDGE"] = "edge";
              BrowserType["QQ"] = "qqbrowser";
              BrowserType["MOBILE_QQ"] = "mqqbrowser";
              BrowserType["UC"] = "ucbrowser";
              BrowserType["UCBS"] = "ucbs";
              BrowserType["BROWSER_360"] = "360browser";
              BrowserType["BAIDU_APP"] = "baiduboxapp";
              BrowserType["BAIDU"] = "baidubrowser";
              BrowserType["MAXTHON"] = "maxthon";
              BrowserType["OPERA"] = "opera";
              BrowserType["OUPENG"] = "oupeng";
              BrowserType["MIUI"] = "miuibrowser";
              BrowserType["FIREFOX"] = "firefox";
              BrowserType["SAFARI"] = "safari";
              BrowserType["CHROME"] = "chrome";
              BrowserType["LIEBAO"] = "liebao";
              BrowserType["QZONE"] = "qzone";
              BrowserType["SOUGOU"] = "sogou";
              BrowserType["HUAWEI"] = "huawei";
            })(BrowserType || (exports("u", BrowserType = {})));

            let Language; exports("aC", Language);
            (function (Language) {
              Language["UNKNOWN"] = "unknown";
              Language["ENGLISH"] = "en";
              Language["CHINESE"] = "zh";
              Language["FRENCH"] = "fr";
              Language["ITALIAN"] = "it";
              Language["GERMAN"] = "de";
              Language["SPANISH"] = "es";
              Language["DUTCH"] = "du";
              Language["RUSSIAN"] = "ru";
              Language["KOREAN"] = "ko";
              Language["JAPANESE"] = "ja";
              Language["HUNGARIAN"] = "hu";
              Language["PORTUGUESE"] = "pt";
              Language["ARABIC"] = "ar";
              Language["NORWEGIAN"] = "no";
              Language["POLISH"] = "pl";
              Language["TURKISH"] = "tr";
              Language["UKRAINIAN"] = "uk";
              Language["ROMANIAN"] = "ro";
              Language["BULGARIAN"] = "bg";
              Language["HINDI"] = "hi";
            })(Language || (exports("aC", Language = {})));

            let NetworkType; exports("aB", NetworkType);
            (function (NetworkType) {
              NetworkType[NetworkType["NONE"] = 0] = "NONE";
              NetworkType[NetworkType["LAN"] = 1] = "LAN";
              NetworkType[NetworkType["WWAN"] = 2] = "WWAN";
            })(NetworkType || (exports("aB", NetworkType = {})));

            let OS; exports("R", OS);
            (function (OS) {
              OS["UNKNOWN"] = "Unknown";
              OS["IOS"] = "iOS";
              OS["ANDROID"] = "Android";
              OS["WINDOWS"] = "Windows";
              OS["LINUX"] = "Linux";
              OS["OSX"] = "OS X";
              OS["OHOS"] = "OHOS";
              OS["OPENHARMONY"] = "OpenHarmony";
            })(OS || (exports("R", OS = {})));

            let Platform; exports("$", Platform);
            (function (Platform) {
              Platform["UNKNOWN"] = "UNKNOWN";
              Platform["EDITOR_PAGE"] = "EDITOR_PAGE";
              Platform["EDITOR_CORE"] = "EDITOR_CORE";
              Platform["MOBILE_BROWSER"] = "MOBILE_BROWSER";
              Platform["DESKTOP_BROWSER"] = "DESKTOP_BROWSER";
              Platform["WIN32"] = "WIN32";
              Platform["ANDROID"] = "ANDROID";
              Platform["IOS"] = "IOS";
              Platform["MACOS"] = "MACOS";
              Platform["OHOS"] = "OHOS";
              Platform["OPENHARMONY"] = "OPENHARMONY";
              Platform["WECHAT_GAME"] = "WECHAT_GAME";
              Platform["WECHAT_MINI_PROGRAM"] = "WECHAT_MINI_PROGRAM";
              Platform["XIAOMI_QUICK_GAME"] = "XIAOMI_QUICK_GAME";
              Platform["ALIPAY_MINI_GAME"] = "ALIPAY_MINI_GAME";
              Platform["TAOBAO_CREATIVE_APP"] = "TAOBAO_CREATIVE_APP";
              Platform["TAOBAO_MINI_GAME"] = "TAOBAO_MINI_GAME";
              Platform["BYTEDANCE_MINI_GAME"] = "BYTEDANCE_MINI_GAME";
              Platform["OPPO_MINI_GAME"] = "OPPO_MINI_GAME";
              Platform["VIVO_MINI_GAME"] = "VIVO_MINI_GAME";
              Platform["HUAWEI_QUICK_GAME"] = "HUAWEI_QUICK_GAME";
              Platform["MIGU_MINI_GAME"] = "MIGU_MINI_GAME";
              Platform["HONOR_MINI_GAME"] = "HONOR_MINI_GAME";
            })(Platform || (exports("$", Platform = {})));

            let Feature; exports("ax", Feature);
            (function (Feature) {
              Feature["WEBP"] = "WEBP";
              Feature["IMAGE_BITMAP"] = "IMAGE_BITMAP";
              Feature["WEB_VIEW"] = "WEB_VIEW";
              Feature["VIDEO_PLAYER"] = "VIDEO_PLAYER";
              Feature["SAFE_AREA"] = "SAFE_AREA";
              Feature["HPE"] = "HPE";
              Feature["INPUT_TOUCH"] = "INPUT_TOUCH";
              Feature["EVENT_KEYBOARD"] = "EVENT_KEYBOARD";
              Feature["EVENT_MOUSE"] = "EVENT_MOUSE";
              Feature["EVENT_TOUCH"] = "EVENT_TOUCH";
              Feature["EVENT_ACCELEROMETER"] = "EVENT_ACCELEROMETER";
              Feature["EVENT_GAMEPAD"] = "EVENT_GAMEPAD";
              Feature["EVENT_HANDLE"] = "EVENT_HANDLE";
              Feature["EVENT_HMD"] = "EVENT_HMD";
              Feature["EVENT_HANDHELD"] = "EVENT_HANDHELD";
              Feature["WASM"] = "WASM";
            })(Feature || (exports("ax", Feature = {})));

            const networkTypeMap = {
              0: NetworkType.NONE,
              1: NetworkType.LAN,
              2: NetworkType.WWAN
            };
            const platformMap = {
              0: Platform.WIN32,
              2: Platform.MACOS,
              3: Platform.ANDROID,
              4: Platform.IOS,
              5: Platform.IOS,
              6: Platform.OHOS,
              7: Platform.OPENHARMONY
            };
            class SystemInfo extends EventTarget {
              get networkType() {
                return networkTypeMap[jsb.device.getNetworkType()];
              }
              constructor() {
                super();
                this._initPromise = [];
                this.isNative = true;
                this.isBrowser = false;
                this.platform = platformMap[__getPlatform()];
                this.isMobile = this.platform === Platform.ANDROID || this.platform === Platform.IOS || this.platform === Platform.OHOS || this.platform === Platform.OPENHARMONY;
                this.isLittleEndian = (() => {
                  const buffer = new ArrayBuffer(2);
                  new DataView(buffer).setInt16(0, 256, true);
                  return new Int16Array(buffer)[0] === 256;
                })();
                const currLanguage = __getCurrentLanguageCode();
                this.nativeLanguage = currLanguage ? currLanguage.toLowerCase() : Language.UNKNOWN;
                this.language = __getCurrentLanguage();
                this.os = __getOS();
                this.osVersion = __getOSVersion();
                this.osMainVersion = parseInt(this.osVersion);
                this.browserType = BrowserType.UNKNOWN;
                this.browserVersion = '';
                this.isXR = typeof xr !== 'undefined' && typeof xr.XrEntry !== 'undefined';
                const isHPE = typeof __supportHPE === 'function' ? __supportHPE() : false;
                const isHarmonyOSNext = this.platform === Platform.OPENHARMONY;
                this._featureMap = {
                  [Feature.WEBP]: true,
                  [Feature.IMAGE_BITMAP]: false,
                  [Feature.WEB_VIEW]: this.isMobile,
                  [Feature.VIDEO_PLAYER]: this.isMobile,
                  [Feature.SAFE_AREA]: this.isMobile,
                  [Feature.HPE]: isHPE,
                  [Feature.INPUT_TOUCH]: this.isMobile,
                  [Feature.EVENT_KEYBOARD]: true,
                  [Feature.EVENT_MOUSE]: isHPE || !this.isMobile || isHarmonyOSNext,
                  [Feature.EVENT_TOUCH]: true,
                  [Feature.EVENT_ACCELEROMETER]: this.isMobile,
                  [Feature.EVENT_GAMEPAD]: true,
                  [Feature.EVENT_HANDLE]: this.isXR,
                  [Feature.EVENT_HMD]: this.isXR,
                  [Feature.EVENT_HANDHELD]: typeof xr !== 'undefined' && typeof xr.ARModule !== 'undefined',
                  [Feature.WASM]: true
                };
                this._registerEvent();
              }
              _registerEvent() {
                jsb.onPause = () => {
                  this.emit('hide');
                };
                jsb.onResume = () => {
                  this.emit('show');
                };
                jsb.onClose = () => {
                  this.emit('close');
                };
              }
              _setFeature(feature, value) {
                return this._featureMap[feature] = value;
              }
              init() {
                return Promise.all(this._initPromise);
              }
              hasFeature(feature) {
                return this._featureMap[feature];
              }
              getBatteryLevel() {
                return jsb.device.getBatteryLevel();
              }
              triggerGC() {
                jsb.garbageCollect();
              }
              openURL(url) {
                jsb.openURL(url);
              }
              now() {
                if (Date.now) {
                  return Date.now();
                }
                return +new Date();
              }
              restartJSVM() {
                __restartVM();
              }
              close() {
                __close();
              }
              exit() {
                __exit();
              }
            }
            const systemInfo = exports("Y", new SystemInfo());

        })
    };
}));
