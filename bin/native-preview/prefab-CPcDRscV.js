System.register(['./index-DuJlV67f.js', './node-event-bdeBGzxc.js', './system-info-DPlhJ1GK.js', './global-exports-h5aS7I8G.js', './layers-YjzJ_euR.js', './touch-DooqNo90.js', './asset.jsb-BaKWAoNp.js', './asset-enum-TZuqglRl.js', './index.jsb-D91V585t.js', './decorators-slbsje9p.js', './device-DYzS-TSw.js'], (function (exports) {
    'use strict';
    var Mat4, Vec3, Vec2, Vec4, Color, Mat3, Quat, serializeTag, editorExtrasTag, ccclass, applyDecoratedInitializer, serializable, editorOnly, deserializeTag, sys, Size, Rect, deprecateModuleExportedName, screenAdapter, replaceProperty, markAsWarning, removeProperty, type, NodeEventType, Component, EventHandler, Enum, warnID, CCObjectFlags, get, Pool, CallbacksInvoker, mixin, getClassByName, errorID, getError, isChildClassOf, CCClass, getClassById, assertIsTrue, value, error, getClassName, BUILTIN_CLASSID_RE, getClassId, ENUM_TAG, BITMASK_TAG, Pool$1, getSuper, Platform, assertIsNonNullable, macro, fastRemoveAt$1, CCInteger, CCFloat, EventTarget, Orientation, systemInfo, OS, Feature, logID, CCString, CCObject, ValueType, MutableForwardIterator, warn, isValid, assert, log, removeAt, createMap, isCCObject, isCCClassOrFastDefined, isEmptyObject, obsolete, cclegacy, legacyCC, EDITOR, Layers, Event, EventTouch, InputEventType, EventAcceleration, KeyCode, EventKeyboard, EventMouse, Touch, SystemEventType, syncNodeValues, decodeUuid, Cache, parsed, files, updateChildrenForDeserialize, Asset, PixelFormat, TextureFilter, WrapMode, deviceManager, Texture, patch_cc_EffectAsset, patch_cc_TextureBase, patch_cc_Material, patch_cc_Node, patch_cc_SimpleTexture, patch_cc_TextureCube, patch_cc_SceneGlobals, patch_cc_OctreeInfo, patch_cc_ShadowsInfo, patch_cc_FogInfo, patch_cc_SkyboxInfo, patch_cc_AmbientInfo, patch_cc_LightProbeInfo, patch_cc_SkinInfo, patch_cc_PostSettingsInfo, patch_cc_Scene, ClearFlagBit;
    return {
        setters: [function (module) {
            Mat4 = module.M;
            Vec3 = module.g;
            Vec2 = module.V;
            Vec4 = module.U;
            Color = module.C;
            Mat3 = module.Z;
            Quat = module.a0;
            serializeTag = module.aJ;
            editorExtrasTag = module.e;
            ccclass = module.c;
            applyDecoratedInitializer = module.a;
            serializable = module.s;
            editorOnly = module.n;
            deserializeTag = module.aI;
            sys = module.f;
            Size = module.Y;
            Rect = module.D;
            deprecateModuleExportedName = module.a3;
            screenAdapter = module.$;
            replaceProperty = module.z;
            markAsWarning = module.J;
            removeProperty = module.A;
            type = module.t;
        }, function (module) {
            NodeEventType = module.N;
            Component = module.C;
            EventHandler = module.E;
        }, function (module) {
            Enum = module.E;
            warnID = module.w;
            CCObjectFlags = module.c;
            get = module.at;
            Pool = module.P;
            CallbacksInvoker = module.ad;
            mixin = module.ag;
            getClassByName = module.au;
            errorID = module.j;
            getError = module.g;
            isChildClassOf = module.ak;
            CCClass = module.a5;
            getClassById = module.al;
            assertIsTrue = module.k;
            value = module.v;
            error = module.N;
            getClassName = module.J;
            BUILTIN_CLASSID_RE = module.av;
            getClassId = module.p;
            ENUM_TAG = module.ab;
            BITMASK_TAG = module.ac;
            Pool$1 = module.T;
            getSuper = module.aw;
            Platform = module.$;
            assertIsNonNullable = module.ae;
            macro = module.y;
            fastRemoveAt$1 = module.O;
            CCInteger = module.G;
            CCFloat = module.D;
            EventTarget = module.H;
            Orientation = module.W;
            systemInfo = module.Y;
            OS = module.R;
            Feature = module.ax;
            logID = module.U;
            CCString = module.b;
            CCObject = module.I;
            ValueType = module.V;
            MutableForwardIterator = module.aj;
            warn = module.e;
            isValid = module.F;
            assert = module.A;
            log = module.l;
            removeAt = module.ay;
            createMap = module.o;
            isCCObject = module.i;
            isCCClassOrFastDefined = module.h;
            isEmptyObject = module.az;
            obsolete = module.aA;
        }, function (module) {
            cclegacy = module.c;
            legacyCC = module.l;
            EDITOR = module.E;
        }, function (module) {
            Layers = module.L;
        }, function (module) {
            Event = module.E;
            EventTouch = module.d;
            InputEventType = module.I;
            EventAcceleration = module.a;
            KeyCode = module.K;
            EventKeyboard = module.b;
            EventMouse = module.c;
            Touch = module.T;
            SystemEventType = module.S;
        }, function (module) {
            syncNodeValues = module.F;
            decodeUuid = module.q;
            Cache = module.C;
            parsed = module.w;
            files = module.v;
            updateChildrenForDeserialize = module.u;
            Asset = module.A;
        }, function (module) {
            PixelFormat = module.P;
            TextureFilter = module.T;
            WrapMode = module.W;
        }, function (module) {
            deviceManager = module.d;
            Texture = module.T;
        }, function (module) {
            patch_cc_EffectAsset = module.D;
            patch_cc_TextureBase = module.E;
            patch_cc_Material = module.F;
            patch_cc_Node = module.G;
            patch_cc_SimpleTexture = module.H;
            patch_cc_TextureCube = module.I;
            patch_cc_SceneGlobals = module.J;
            patch_cc_OctreeInfo = module.K;
            patch_cc_ShadowsInfo = module.L;
            patch_cc_FogInfo = module.M;
            patch_cc_SkyboxInfo = module.N;
            patch_cc_AmbientInfo = module.O;
            patch_cc_LightProbeInfo = module.P;
            patch_cc_SkinInfo = module.Q;
            patch_cc_PostSettingsInfo = module.R;
            patch_cc_Scene = module.S;
        }, function (module) {
            ClearFlagBit = module.m;
        }],
        execute: (function () {

            exports({
                a3: flattenCodeArray,
                aB: unpackJSONs,
                aC: packCustomObjData,
                aD: deserializeAsset,
                am: deserialize,
                az: decodeCCONBinary,
                t: ColorTemperatureToRGB
            });

            function deepFlatten(strList, array) {
              for (const item of array) {
                if (Array.isArray(item)) {
                  deepFlatten(strList, item);
                } else {
                  strList.push(item);
                }
              }
            }
            function flattenCodeArray(array) {
              const separator = '\n' ;
              const strList = [];
              deepFlatten(strList, array);
              return strList.join(separator);
            }

            let ModelType; exports("G", ModelType);
            (function (ModelType) {
              ModelType[ModelType["DEFAULT"] = 0] = "DEFAULT";
              ModelType[ModelType["SKINNING"] = 1] = "SKINNING";
              ModelType[ModelType["BAKED_SKINNING"] = 2] = "BAKED_SKINNING";
              ModelType[ModelType["BATCH_2D"] = 3] = "BATCH_2D";
              ModelType[ModelType["PARTICLE_BATCH"] = 4] = "PARTICLE_BATCH";
              ModelType[ModelType["LINE"] = 5] = "LINE";
            })(ModelType || (exports("G", ModelType = {})));
            const Model = exports("i", jsb.Model);
            const modelProto = Model.prototype;
            modelProto._ctor = function () {
              this._device = deviceManager.gfxDevice;
            };
            const oldCreateBoundingShape = modelProto.createBoundingShape;
            modelProto.createBoundingShape = function (minPos, maxPos) {
              if (!minPos || !maxPos) {
                return;
              }
              oldCreateBoundingShape.call(this, minPos, maxPos);
            };

            const SubModel = exports("a0", jsb.SubModel);

            const _tempFloatArray = new Float32Array(jsb.createExternalArrayBuffer(20 * 4));
            const fillMat4WithTempFloatArray = function fillMat4WithTempFloatArray(out) {
              Mat4.set(out, _tempFloatArray[0], _tempFloatArray[1], _tempFloatArray[2], _tempFloatArray[3], _tempFloatArray[4], _tempFloatArray[5], _tempFloatArray[6], _tempFloatArray[7], _tempFloatArray[8], _tempFloatArray[9], _tempFloatArray[10], _tempFloatArray[11], _tempFloatArray[12], _tempFloatArray[13], _tempFloatArray[14], _tempFloatArray[15]);
            };

            let CameraFOVAxis; exports("b", CameraFOVAxis);
            (function (CameraFOVAxis) {
              CameraFOVAxis[CameraFOVAxis["VERTICAL"] = 0] = "VERTICAL";
              CameraFOVAxis[CameraFOVAxis["HORIZONTAL"] = 1] = "HORIZONTAL";
            })(CameraFOVAxis || (exports("b", CameraFOVAxis = {})));
            let CameraProjection; exports("C", CameraProjection);
            (function (CameraProjection) {
              CameraProjection[CameraProjection["ORTHO"] = 0] = "ORTHO";
              CameraProjection[CameraProjection["PERSPECTIVE"] = 1] = "PERSPECTIVE";
            })(CameraProjection || (exports("C", CameraProjection = {})));
            let CameraAperture; exports("c", CameraAperture);
            (function (CameraAperture) {
              CameraAperture[CameraAperture["F1_8"] = 0] = "F1_8";
              CameraAperture[CameraAperture["F2_0"] = 1] = "F2_0";
              CameraAperture[CameraAperture["F2_2"] = 2] = "F2_2";
              CameraAperture[CameraAperture["F2_5"] = 3] = "F2_5";
              CameraAperture[CameraAperture["F2_8"] = 4] = "F2_8";
              CameraAperture[CameraAperture["F3_2"] = 5] = "F3_2";
              CameraAperture[CameraAperture["F3_5"] = 6] = "F3_5";
              CameraAperture[CameraAperture["F4_0"] = 7] = "F4_0";
              CameraAperture[CameraAperture["F4_5"] = 8] = "F4_5";
              CameraAperture[CameraAperture["F5_0"] = 9] = "F5_0";
              CameraAperture[CameraAperture["F5_6"] = 10] = "F5_6";
              CameraAperture[CameraAperture["F6_3"] = 11] = "F6_3";
              CameraAperture[CameraAperture["F7_1"] = 12] = "F7_1";
              CameraAperture[CameraAperture["F8_0"] = 13] = "F8_0";
              CameraAperture[CameraAperture["F9_0"] = 14] = "F9_0";
              CameraAperture[CameraAperture["F10_0"] = 15] = "F10_0";
              CameraAperture[CameraAperture["F11_0"] = 16] = "F11_0";
              CameraAperture[CameraAperture["F13_0"] = 17] = "F13_0";
              CameraAperture[CameraAperture["F14_0"] = 18] = "F14_0";
              CameraAperture[CameraAperture["F16_0"] = 19] = "F16_0";
              CameraAperture[CameraAperture["F18_0"] = 20] = "F18_0";
              CameraAperture[CameraAperture["F20_0"] = 21] = "F20_0";
              CameraAperture[CameraAperture["F22_0"] = 22] = "F22_0";
            })(CameraAperture || (exports("c", CameraAperture = {})));
            let CameraISO; exports("e", CameraISO);
            (function (CameraISO) {
              CameraISO[CameraISO["ISO100"] = 0] = "ISO100";
              CameraISO[CameraISO["ISO200"] = 1] = "ISO200";
              CameraISO[CameraISO["ISO400"] = 2] = "ISO400";
              CameraISO[CameraISO["ISO800"] = 3] = "ISO800";
            })(CameraISO || (exports("e", CameraISO = {})));
            let CameraShutter; exports("d", CameraShutter);
            (function (CameraShutter) {
              CameraShutter[CameraShutter["D1"] = 0] = "D1";
              CameraShutter[CameraShutter["D2"] = 1] = "D2";
              CameraShutter[CameraShutter["D4"] = 2] = "D4";
              CameraShutter[CameraShutter["D8"] = 3] = "D8";
              CameraShutter[CameraShutter["D15"] = 4] = "D15";
              CameraShutter[CameraShutter["D30"] = 5] = "D30";
              CameraShutter[CameraShutter["D60"] = 6] = "D60";
              CameraShutter[CameraShutter["D125"] = 7] = "D125";
              CameraShutter[CameraShutter["D250"] = 8] = "D250";
              CameraShutter[CameraShutter["D500"] = 9] = "D500";
              CameraShutter[CameraShutter["D1000"] = 10] = "D1000";
              CameraShutter[CameraShutter["D2000"] = 11] = "D2000";
              CameraShutter[CameraShutter["D4000"] = 12] = "D4000";
            })(CameraShutter || (exports("d", CameraShutter = {})));
            let CameraType; exports("f", CameraType);
            (function (CameraType) {
              CameraType[CameraType["DEFAULT"] = -1] = "DEFAULT";
              CameraType[CameraType["LEFT_EYE"] = 0] = "LEFT_EYE";
              CameraType[CameraType["RIGHT_EYE"] = 1] = "RIGHT_EYE";
              CameraType[CameraType["MAIN"] = 2] = "MAIN";
            })(CameraType || (exports("f", CameraType = {})));
            let TrackingType; exports("g", TrackingType);
            (function (TrackingType) {
              TrackingType[TrackingType["NO_TRACKING"] = 0] = "NO_TRACKING";
              TrackingType[TrackingType["POSITION_AND_ROTATION"] = 1] = "POSITION_AND_ROTATION";
              TrackingType[TrackingType["POSITION"] = 2] = "POSITION";
              TrackingType[TrackingType["ROTATION"] = 3] = "ROTATION";
            })(TrackingType || (exports("g", TrackingType = {})));
            let CameraUsage; exports("s", CameraUsage);
            (function (CameraUsage) {
              CameraUsage[CameraUsage["EDITOR"] = 0] = "EDITOR";
              CameraUsage[CameraUsage["GAME_VIEW"] = 1] = "GAME_VIEW";
              CameraUsage[CameraUsage["SCENE_VIEW"] = 2] = "SCENE_VIEW";
              CameraUsage[CameraUsage["PREVIEW"] = 3] = "PREVIEW";
              CameraUsage[CameraUsage["GAME"] = 100] = "GAME";
            })(CameraUsage || (exports("s", CameraUsage = {})));
            let SkyBoxFlagValue; exports("S", SkyBoxFlagValue);
            (function (SkyBoxFlagValue) {
              SkyBoxFlagValue[SkyBoxFlagValue["VALUE"] = ClearFlagBit.STENCIL << 1] = "VALUE";
            })(SkyBoxFlagValue || (exports("S", SkyBoxFlagValue = {})));
            const SKYBOX_FLAG = exports("U", SkyBoxFlagValue.VALUE);
            const Camera = exports("r", jsb.Camera);
            const cameraProto = jsb.Camera.prototype;
            Object.defineProperty(Camera, "standardExposureValue", {
              configurable: true,
              enumerable: true,
              get() {
                return Camera.getStandardExposureValue();
              }
            });
            Object.defineProperty(Camera, "standardLightMeterScale", {
              configurable: true,
              enumerable: true,
              get() {
                return Camera.getStandardLightMeterScale();
              }
            });
            Object.defineProperty(cameraProto, 'matView', {
              configurable: true,
              enumerable: true,
              get() {
                this.getMatView();
                fillMat4WithTempFloatArray(this._matView);
                return this._matView;
              }
            });
            Object.defineProperty(cameraProto, 'matProj', {
              configurable: true,
              enumerable: true,
              get() {
                this.getMatProj();
                fillMat4WithTempFloatArray(this._matProj);
                return this._matProj;
              }
            });
            Object.defineProperty(cameraProto, 'matProjInv', {
              configurable: true,
              enumerable: true,
              get() {
                this.getMatProjInv();
                fillMat4WithTempFloatArray(this._matProjInv);
                return this._matProjInv;
              }
            });
            Object.defineProperty(cameraProto, 'matViewProj', {
              configurable: true,
              enumerable: true,
              get() {
                this.getMatViewProj();
                fillMat4WithTempFloatArray(this._matViewProj);
                return this._matViewProj;
              }
            });
            Object.defineProperty(cameraProto, 'matViewProjInv', {
              configurable: true,
              enumerable: true,
              get() {
                this.getMatViewProjInv();
                fillMat4WithTempFloatArray(this._matViewProjInv);
                return this._matViewProjInv;
              }
            });
            const oldInitialize = cameraProto.initialize;
            cameraProto.initialize = function initialize() {
              oldInitialize.apply(this, arguments);
              this._matView = new Mat4();
              this._matProj = new Mat4();
              this._matProjInv = new Mat4();
              this._matViewProj = new Mat4();
              this._matViewProjInv = new Mat4();
            };
            const oldScreenPointToRay = cameraProto.screenPointToRay;
            const oldScreenToWorld = cameraProto.screenToWorld;
            const oldWorldToScreen = cameraProto.worldToScreen;
            const oldWorldMatrixToScreen = cameraProto.worldMatrixToScreen;
            cameraProto.screenPointToRay = function screenPointToRay(out, x, y) {
              _tempFloatArray[0] = x;
              _tempFloatArray[1] = y;
              oldScreenPointToRay.call(this);
              out.o.x = _tempFloatArray[0];
              out.o.y = _tempFloatArray[1];
              out.o.z = _tempFloatArray[2];
              out.d.x = _tempFloatArray[3];
              out.d.y = _tempFloatArray[4];
              out.d.z = _tempFloatArray[5];
              return out;
            };
            cameraProto.screenToWorld = function screenToWorld(out, screenPos) {
              _tempFloatArray[0] = screenPos.x;
              _tempFloatArray[1] = screenPos.y;
              _tempFloatArray[2] = screenPos.z;
              oldScreenToWorld.call(this);
              Vec3.set(out, _tempFloatArray[0], _tempFloatArray[1], _tempFloatArray[2]);
              return out;
            };
            cameraProto.worldToScreen = function worldToScreen(out, worldPos) {
              _tempFloatArray[0] = worldPos.x;
              _tempFloatArray[1] = worldPos.y;
              _tempFloatArray[2] = worldPos.z;
              oldWorldToScreen.call(this);
              Vec3.set(out, _tempFloatArray[0], _tempFloatArray[1], _tempFloatArray[2]);
              return out;
            };
            cameraProto.worldMatrixToScreen = function worldMatrixToScreen(out, worldMatrix, width, height) {
              _tempFloatArray[0] = worldMatrix.m00;
              _tempFloatArray[1] = worldMatrix.m01;
              _tempFloatArray[2] = worldMatrix.m02;
              _tempFloatArray[3] = worldMatrix.m03;
              _tempFloatArray[4] = worldMatrix.m04;
              _tempFloatArray[5] = worldMatrix.m05;
              _tempFloatArray[6] = worldMatrix.m06;
              _tempFloatArray[7] = worldMatrix.m07;
              _tempFloatArray[8] = worldMatrix.m08;
              _tempFloatArray[9] = worldMatrix.m09;
              _tempFloatArray[10] = worldMatrix.m10;
              _tempFloatArray[11] = worldMatrix.m11;
              _tempFloatArray[12] = worldMatrix.m12;
              _tempFloatArray[13] = worldMatrix.m13;
              _tempFloatArray[14] = worldMatrix.m14;
              _tempFloatArray[15] = worldMatrix.m15;
              _tempFloatArray[16] = width;
              _tempFloatArray[17] = height;
              oldWorldMatrixToScreen.call(this);
              fillMat4WithTempFloatArray(out);
              return out;
            };

            let ProbeClearFlag; exports("K", ProbeClearFlag);
            (function (ProbeClearFlag) {
              ProbeClearFlag[ProbeClearFlag["SKYBOX"] = SKYBOX_FLAG | ClearFlagBit.DEPTH_STENCIL] = "SKYBOX";
              ProbeClearFlag[ProbeClearFlag["SOLID_COLOR"] = ClearFlagBit.ALL] = "SOLID_COLOR";
            })(ProbeClearFlag || (exports("K", ProbeClearFlag = {})));
            let ProbeType; exports("O", ProbeType);
            (function (ProbeType) {
              ProbeType[ProbeType["CUBE"] = 0] = "CUBE";
              ProbeType[ProbeType["PLANAR"] = 1] = "PLANAR";
            })(ProbeType || (exports("O", ProbeType = {})));
            const ReflectionProbe = exports("Q", jsb.ReflectionProbe);
            const reflectionProbeProto = jsb.ReflectionProbe.prototype;
            reflectionProbeProto._ctor = function (id) {
              this._probeId = id;
            };

            const LODData = exports("L", jsb.LODData);
            const LODGroup = exports("y", jsb.LODGroup);
            const Ambient = exports("A", jsb.Ambient);
            cclegacy.Ambient = Ambient;
            Ambient.SUN_ILLUM = 65000.0;
            Ambient.SKY_ILLUM = 20000.0;
            function ColorTemperatureToRGB(rgb, kelvin) {
              if (kelvin < 1000.0) {
                kelvin = 1000.0;
              } else if (kelvin > 15000.0) {
                kelvin = 15000.0;
              }
              const kSqr = kelvin * kelvin;
              const u = (0.860117757 + 1.54118254e-4 * kelvin + 1.28641212e-7 * kSqr) / (1.0 + 8.42420235e-4 * kelvin + 7.08145163e-7 * kSqr);
              const v = (0.317398726 + 4.22806245e-5 * kelvin + 4.20481691e-8 * kSqr) / (1.0 - 2.89741816e-5 * kelvin + 1.61456053e-7 * kSqr);
              const d = 2.0 * u - 8.0 * v + 4.0;
              const x = 3.0 * u / d;
              const y = 2.0 * v / d;
              const z = 1.0 - x - y;
              const X = 1.0 / y * x;
              const Z = 1.0 / y * z;
              rgb.x = 3.2404542 * X + -1.5371385 + -0.4985314 * Z;
              rgb.y = -0.969266 * X + 1.8760108 + 0.0415560 * Z;
              rgb.z = 0.0556434 * X + -0.2040259 + 1.0572252 * Z;
            }
            let LightType; exports("B", LightType);
            (function (LightType) {
              LightType[LightType["DIRECTIONAL"] = 0] = "DIRECTIONAL";
              LightType[LightType["SPHERE"] = 1] = "SPHERE";
              LightType[LightType["SPOT"] = 2] = "SPOT";
              LightType[LightType["POINT"] = 3] = "POINT";
              LightType[LightType["RANGED_DIRECTIONAL"] = 4] = "RANGED_DIRECTIONAL";
              LightType[LightType["UNKNOWN"] = 5] = "UNKNOWN";
            })(LightType || (exports("B", LightType = {})));
            const nt2lm = exports("a2", size => 4 * Math.PI * Math.PI * size * size);
            const Light = exports("z", jsb.Light);
            cclegacy.Light = jsb.Light;
            const DirectionalLight = exports("D", jsb.DirectionalLight);
            cclegacy.DirectionalLight = jsb.DirectionalLight;
            const SpotLight = exports("$", jsb.SpotLight);
            cclegacy.SpotLight = jsb.SpotLight;
            const SphereLight = exports("_", jsb.SphereLight);
            cclegacy.SphereLight = jsb.SphereLight;
            const PointLight = exports("I", jsb.PointLight);
            cclegacy.PointLight = jsb.PointLight;
            const RangedDirectionalLight = exports("R", jsb.RangedDirectionalLight);
            cclegacy.RangedDirectionalLight = jsb.RangedDirectionalLight;
            const FogType$1 = exports("x", Enum({
              LINEAR: 0,
              EXP: 1,
              EXP_SQUARED: 2,
              LAYERED: 3
            }));
            const FOG_TYPE_NONE = exports("F", FogType$1.LAYERED + 1);
            const FogInfo$1 = exports("w", jsb.FogInfo);
            const Fog = exports("v", jsb.Fog);
            cclegacy.Fog = Fog;
            const ShadowSize$1 = exports("V", Enum({
              Low_256x256: 256,
              Medium_512x512: 512,
              High_1024x1024: 1024,
              Ultra_2048x2048: 2048
            }));
            const ShadowType$1 = exports("W", Enum({
              Planar: 0,
              ShadowMap: 1
            }));
            const PCFType = exports("H", Enum({
              HARD: 0,
              SOFT: 1,
              SOFT_2X: 2,
              SOFT_4X: 3
            }));
            const CSMLevel = exports("p", Enum({
              LEVEL_1: 1,
              LEVEL_2: 2,
              LEVEL_3: 3,
              LEVEL_4: 4
            }));
            const CSMOptimizationMode = exports("q", Enum({
              NONE: 1,
              RemoveDuplicates: 2,
              DisableRotationFix: 3
            }));
            const EnvironmentLightingType = exports("u", Enum({
              HEMISPHERE_DIFFUSE: 0,
              AUTOGEN_HEMISPHERE_DIFFUSE_WITH_REFLECTION: 1,
              DIFFUSEMAP_WITH_REFLECTION: 2
            }));
            const ToneMappingType = exports("a1", Enum({
              DEFAULT: 0,
              LINEAR: 1
            }));
            const ShadowsInfo$1 = exports("Y", jsb.ShadowsInfo);
            const Shadows = exports("X", jsb.Shadows);
            cclegacy.Shadows = Shadows;
            Object.defineProperty(Shadows, "MAX_FAR", {
              configurable: true,
              enumerable: true,
              get() {
                return 2000.0;
              }
            });
            const COEFFICIENT_OF_EXPANSION = 2.0 * Math.sqrt(3.0);
            Object.defineProperty(Shadows, 'COEFFICIENT_OF_EXPANSION', {
              configurable: true,
              enumerable: true,
              get() {
                return COEFFICIENT_OF_EXPANSION;
              }
            });
            const Skybox = exports("Z", jsb.Skybox);
            cclegacy.Skybox = Skybox;
            const PostSettings = exports("J", jsb.PostSettings);
            cclegacy.PostSettings = PostSettings;

            const EffectAsset = exports("E", jsb.EffectAsset);
            cclegacy.EffectAsset = EffectAsset;
            const effectAssetProto = EffectAsset.prototype;
            effectAssetProto._ctor = function () {
              jsb.Asset.prototype._ctor.apply(this, arguments);
              this.hideInEditor = false;
            };
            patch_cc_EffectAsset({
              EffectAsset
            });

            const textureBaseProto = jsb.TextureBase.prototype;
            textureBaseProto._serialize = function (ctxForExporting) {
              return '';
            };
            textureBaseProto._deserialize = function (serializedData, handle) {
              const data = serializedData;
              const fields = data.split(',');
              fields.unshift('');
              if (fields.length >= 5) {
                this.setFilters(parseInt(fields[1]), parseInt(fields[2]));
                this.setWrapMode(parseInt(fields[3]), parseInt(fields[4]));
              }
              if (fields.length >= 7) {
                this.setMipFilter(parseInt(fields[5]));
                this.setAnisotropy(parseInt(fields[6]));
              }
            };
            textureBaseProto._getGFXDevice = function () {
              return deviceManager.gfxDevice;
            };
            textureBaseProto._getGFXFormat = function () {
              return this._getGFXPixelFormat(this.format);
            };
            textureBaseProto._setGFXFormat = function (format) {
              this.format = format === undefined ? PixelFormat.RGBA8888 : format;
            };
            textureBaseProto._getGFXPixelFormat = function (format) {
              if (format === PixelFormat.RGBA_ETC1) {
                format = PixelFormat.RGB_ETC1;
              } else if (format === PixelFormat.RGB_A_PVRTC_4BPPV1) {
                format = PixelFormat.RGB_PVRTC_4BPPV1;
              } else if (format === PixelFormat.RGB_A_PVRTC_2BPPV1) {
                format = PixelFormat.RGB_PVRTC_2BPPV1;
              }
              return format;
            };
            textureBaseProto.createNode = null;
            const TextureBase = exports("h", jsb.TextureBase);
            TextureBase.Filter = TextureFilter;
            TextureBase.PixelFormat = PixelFormat;
            TextureBase.WrapMode = WrapMode;
            textureBaseProto._ctor = function () {
              jsb.Asset.prototype._ctor.apply(this, arguments);
              this._gfxSampler = null;
              this._samplerInfo = null;
              this._textureHash = 0;
              this._registerGFXSamplerUpdatedListener();
            };
            const oldGetGFXSampler = textureBaseProto.getGFXSampler;
            textureBaseProto.getGFXSampler = function () {
              if (!this._gfxSampler) {
                this._gfxSampler = oldGetGFXSampler.call(this);
              }
              return this._gfxSampler;
            };
            const oldGetHash = textureBaseProto.getHash;
            textureBaseProto.getHash = function () {
              if (this._textureHash === 0) {
                this._textureHash = oldGetHash.call(this);
              }
              return this._textureHash;
            };
            const oldGetSamplerInfo = textureBaseProto.getSamplerInfo;
            textureBaseProto.getSamplerInfo = function () {
              if (!this._samplerInfo) {
                this._samplerInfo = oldGetSamplerInfo.call(this);
              }
              return this._samplerInfo;
            };
            const oldDestroy = textureBaseProto.destroy;
            textureBaseProto.destroy = function () {
              var _cclegacy$director$ro;
              if ((_cclegacy$director$ro = cclegacy.director.root) != null && _cclegacy$director$ro.batcher2D) {
                cclegacy.director.root.batcher2D._releaseDescriptorSetCache(this.getGFXTexture(), this.getGFXSampler());
              }
              return oldDestroy.call(this);
            };
            textureBaseProto._onGFXSamplerUpdated = function (gfxSampler, samplerInfo) {
              this._gfxSampler = gfxSampler;
              this._samplerInfo = samplerInfo;
            };
            cclegacy.TextureBase = jsb.TextureBase;
            patch_cc_TextureBase({
              TextureBase,
              TextureFilter,
              WrapMode,
              PixelFormat
            });

            const matProto = jsb.Material.prototype;
            function wrapSetProperty(cb, target, name, val, passIdx) {
              if (passIdx != undefined) {
                cb.call(target, name, val, passIdx);
              } else {
                cb.call(target, name, val);
              }
            }
            var MathType;
            (function (MathType) {
              MathType[MathType["VEC2"] = 0] = "VEC2";
              MathType[MathType["VEC3"] = 1] = "VEC3";
              MathType[MathType["VEC4"] = 2] = "VEC4";
              MathType[MathType["QUATERNION"] = 3] = "QUATERNION";
              MathType[MathType["MAT3"] = 4] = "MAT3";
              MathType[MathType["MAT4"] = 5] = "MAT4";
              MathType[MathType["SIZE"] = 6] = "SIZE";
              MathType[MathType["RECT"] = 7] = "RECT";
              MathType[MathType["COLOR"] = 8] = "COLOR";
            })(MathType || (MathType = {}));
            matProto.setProperty = function (name, val, passIdx) {
              if (Array.isArray(val)) {
                const first = val[0];
                if (typeof first === 'number') {
                  if (Number.isInteger(first)) {
                    wrapSetProperty(this.setPropertyInt32Array, this, name, val, passIdx);
                  } else {
                    wrapSetProperty(this.setPropertyFloat32Array, this, name, val, passIdx);
                  }
                } else if (first instanceof Vec2) {
                  wrapSetProperty(this.setPropertyVec2Array, this, name, val, passIdx);
                } else if (first instanceof Vec3) {
                  wrapSetProperty(this.setPropertyVec3Array, this, name, val, passIdx);
                } else if (first instanceof Vec4) {
                  wrapSetProperty(this.setPropertyVec4Array, this, name, val, passIdx);
                } else if (first instanceof Color) {
                  wrapSetProperty(this.setPropertyColorArray, this, name, val, passIdx);
                } else if (first instanceof Mat3) {
                  wrapSetProperty(this.setPropertyMat3Array, this, name, val, passIdx);
                } else if (first instanceof Mat4) {
                  wrapSetProperty(this.setPropertyMat4Array, this, name, val, passIdx);
                } else if (first instanceof Quat) {
                  wrapSetProperty(this.setPropertyQuatArray, this, name, val, passIdx);
                } else if (first instanceof TextureBase) {
                  wrapSetProperty(this.setPropertyTextureBaseArray, this, name, val, passIdx);
                } else if (first instanceof Texture) {
                  wrapSetProperty(this.setPropertyGFXTextureArray, this, name, val, passIdx);
                } else {
                  cclegacy.error(`Material.setProperty Unknown type: ${val}`);
                }
              } else if (typeof val === 'number') {
                if (Number.isInteger(val)) {
                  wrapSetProperty(this.setPropertyInt32, this, name, val, passIdx);
                } else {
                  wrapSetProperty(this.setPropertyFloat32, this, name, val, passIdx);
                }
              } else if (val instanceof Vec2) {
                wrapSetProperty(this.setPropertyVec2, this, name, val, passIdx);
              } else if (val instanceof Vec3) {
                wrapSetProperty(this.setPropertyVec3, this, name, val, passIdx);
              } else if (val instanceof Vec4) {
                wrapSetProperty(this.setPropertyVec4, this, name, val, passIdx);
              } else if (val instanceof Color) {
                wrapSetProperty(this.setPropertyColor, this, name, val, passIdx);
              } else if (val instanceof Mat3) {
                wrapSetProperty(this.setPropertyMat3, this, name, val, passIdx);
              } else if (val instanceof Mat4) {
                wrapSetProperty(this.setPropertyMat4, this, name, val, passIdx);
              } else if (val instanceof Quat) {
                wrapSetProperty(this.setPropertyQuat, this, name, val, passIdx);
              } else if (val instanceof TextureBase) {
                wrapSetProperty(this.setPropertyTextureBase, this, name, val, passIdx);
              } else if (val instanceof Texture) {
                wrapSetProperty(this.setPropertyGFXTexture, this, name, val, passIdx);
              } else if (val === null) {
                if (passIdx) {
                  this.setPropertyNull(name, passIdx);
                } else {
                  this.setPropertyNull(name);
                }
              } else {
                cclegacy.error(`Material.setProperty Unknown type: ${val}`);
              }
            };
            matProto.getProperty = function (name, passIdx) {
              let val;
              if (passIdx !== undefined) {
                val = this._getProperty(name, passIdx);
              } else {
                val = this._getProperty(name);
              }
              if (Array.isArray(val)) {
                const first = val[0];
                const arr = [];
                if (first instanceof jsb.Vec2 || first.type === MathType.VEC2) {
                  for (let i = 0, len = val.length; i < len; ++i) {
                    const e = val[i];
                    arr.push(new Vec2(e.x, e.y));
                  }
                } else if (first.type === MathType.VEC3) {
                  for (let i = 0, len = val.length; i < len; ++i) {
                    const e = val[i];
                    arr.push(new Vec3(e.x, e.y, e.z));
                  }
                } else if (first.type === MathType.VEC4) {
                  for (let i = 0, len = val.length; i < len; ++i) {
                    const e = val[i];
                    arr.push(new Vec4(e.x, e.y, e.z, e.w));
                  }
                } else if (first instanceof jsb.Color) {
                  for (let i = 0, len = val.length; i < len; ++i) {
                    const e = val[i];
                    arr.push(new Color(e.r, e.g, e.b, e.a));
                  }
                } else if (first.type === MathType.MAT3) {
                  for (let i = 0, len = val.length; i < len; ++i) {
                    const e = val[i];
                    arr.push(new Mat3(e[0], e[1], e[2], e[3], e[4], e[5], e[6], e[7], e[8]));
                  }
                } else if (first.type === MathType.MAT4) {
                  for (let i = 0, len = val.length; i < len; ++i) {
                    const e = val[i];
                    arr.push(new Mat4(e[0], e[1], e[2], e[3], e[4], e[5], e[6], e[7], e[8], e[9], e[10], e[11], e[12], e[13], e[14], e[15]));
                  }
                } else if (first.type === MathType.QUATERNION) {
                  for (let i = 0, len = val.length; i < len; ++i) {
                    const e = val[i];
                    arr.push(new Quat(e.x, e.y, e.z, e.w));
                  }
                }
                return arr || val;
              } else if (val === null || val === undefined) {
                return null;
              }
              let ret;
              const e = val;
              if (val instanceof jsb.Vec2 || val.type === MathType.VEC2) {
                ret = new Vec3(e.x, e.y);
              } else if (val.type === MathType.VEC3) {
                ret = new Vec3(e.x, e.y, e.z);
              } else if (val.type === MathType.VEC4) {
                ret = new Vec4(e.x, e.y, e.z, e.w);
              } else if (val instanceof jsb.Color) {
                ret = new Color(e.r, e.g, e.b, e.a);
              } else if (val.type === MathType.MAT3) {
                ret = new Mat3(e[0], e[1], e[2], e[3], e[4], e[5], e[6], e[7], e[8]);
              } else if (val.type === MathType.MAT4) {
                ret = new Mat4(e[0], e[1], e[2], e[3], e[4], e[5], e[6], e[7], e[8], e[9], e[10], e[11], e[12], e[13], e[14], e[15]);
              } else if (val.type === MathType.QUATERNION) {
                ret = new Quat(e.x, e.y, e.z, e.w);
              }
              return ret || val;
            };
            const Material = exports("M", jsb.Material);
            cclegacy.Material = Material;
            const materialProto = Material.prototype;
            materialProto._ctor = function () {
              jsb.Asset.prototype._ctor.apply(this, arguments);
              this._props = [];
              this._passes = [];
              this._registerPassesUpdatedListener();
              this._isCtorCalled = true;
            };
            const oldOnLoaded$1 = materialProto.onLoaded;
            materialProto.onLoaded = function () {
              this._propsInternal = this._props;
              oldOnLoaded$1.call(this);
            };
            materialProto._onPassesUpdated = function () {
              this._passes = this.getPasses();
            };
            Object.defineProperty(materialProto, 'passes', {
              enumerable: true,
              configurable: true,
              get() {
                if (!this._isCtorCalled) {
                  this._ctor();
                  this._passes = this.getPasses();
                }
                return this._passes;
              }
            });
            patch_cc_Material({
              Material,
              EffectAsset
            });

            class NodeUIProperties {
              get uiTransformComp() {
                if (!this._uiTransformComp) {
                  this._uiTransformComp = this._node.getComponent('cc.UITransform');
                }
                return this._uiTransformComp;
              }
              set uiTransformComp(value) {
                this._uiTransformComp = value;
              }
              get uiComp() {
                return this._uiComp;
              }
              set uiComp(comp) {
                if (this._uiComp && comp) {
                  warnID(12002);
                  return;
                }
                this._uiComp = comp;
              }
              setOpacity(v) {
                this._opacity = v;
              }
              get opacity() {
                {
                  this._opacity = this._node._getFinalOpacity();
                }
                return this._opacity;
              }
              get localOpacity() {
                return this._localOpacity;
              }
              set localOpacity(val) {
                this._localOpacity = val;
                this.colorDirty = true;
                {
                  const node = this._node;
                  node._colorDirty = true;
                  node._setLocalOpacity(val);
                }
              }
              constructor(node) {
                this._uiComp = null;
                this._opacity = 1;
                this._localOpacity = 1;
                this.colorDirty = true;
                this._uiTransformComp = null;
                this._uiSkewComp = null;
                this._node = node;
              }
              applyOpacity(effectOpacity) {
                this._opacity = this._localOpacity * effectOpacity;
              }
              static markOpacityTree(node, isDirty = true) {}
            }

            let NodeSpace; exports("a4", NodeSpace);
            (function (NodeSpace) {
              NodeSpace[NodeSpace["LOCAL"] = 0] = "LOCAL";
              NodeSpace[NodeSpace["WORLD"] = 1] = "WORLD";
            })(NodeSpace || (exports("a4", NodeSpace = {})));
            let TransformBit; exports("T", TransformBit);
            (function (TransformBit) {
              TransformBit[TransformBit["NONE"] = 0] = "NONE";
              TransformBit[TransformBit["POSITION"] = 1] = "POSITION";
              TransformBit[TransformBit["ROTATION"] = 2] = "ROTATION";
              TransformBit[TransformBit["SCALE"] = 4] = "SCALE";
              TransformBit[TransformBit["SKEW"] = 8] = "SKEW";
              TransformBit[TransformBit["RS"] = TransformBit.ROTATION | TransformBit.SCALE] = "RS";
              TransformBit[TransformBit["RSS"] = TransformBit.ROTATION | TransformBit.SCALE | TransformBit.SKEW] = "RSS";
              TransformBit[TransformBit["TRS"] = TransformBit.POSITION | TransformBit.ROTATION | TransformBit.SCALE] = "TRS";
              TransformBit[TransformBit["TRS_MASK"] = ~TransformBit.TRS] = "TRS_MASK";
            })(TransformBit || (exports("T", TransformBit = {})));
            legacyCC.internal.TransformBit = TransformBit;
            const MobilityMode = exports("j", Enum({
              Static: 0,
              Stationary: 1,
              Movable: 2
            }));

            CCObjectFlags.Destroying;
            !!legacyCC.GAME_VIEW;
            function nodePolyfill(Node) {
              {
                get(Node.prototype, ' INFO ', function () {
                  let path = '';
                  let node = this;
                  while (node && !(node instanceof legacyCC.Scene)) {
                    if (path) {
                      path = `${node.name}/${path}`;
                    } else {
                      path = node.name;
                    }
                    node = node._parent;
                  }
                  return `${this.name}, path: ${path}`;
                });
              }
            }

            class EventGamepad extends Event {
              constructor(type, gamepad) {
                super(type, false);
                this.gamepad = gamepad;
              }
            } exports("ap", EventGamepad);

            class EventHandle extends Event {
              constructor(eventType, handleInputDevice) {
                super(eventType, false);
                this.handleInputDevice = handleInputDevice;
              }
            } exports("aq", EventHandle);

            class EventHMD extends Event {
              constructor(eventType, hmdInputDevice) {
                super(eventType, false);
                this.hmdInputDevice = hmdInputDevice;
              }
            } exports("ar", EventHMD);

            class EventHandheld extends Event {
              constructor(eventType, handheldInputDevice) {
                super(eventType, false);
                this.handheldInputDevice = handheldInputDevice;
              }
            } exports("as", EventHandheld);

            class Acceleration {
              constructor(x = 0, y = 0, z = 0, timestamp = 0) {
                this.x = x;
                this.y = y;
                this.z = z;
                this.timestamp = timestamp;
              }
            } exports("at", Acceleration);

            const _arrayPool = new Pool(() => new Array(16), 3);
            let _currentHovered = null;
            const pos = new Vec2();
            const _touchEvents = [NodeEventType.TOUCH_START, NodeEventType.TOUCH_MOVE, NodeEventType.TOUCH_END, NodeEventType.TOUCH_CANCEL];
            const _mouseEvents = [NodeEventType.MOUSE_DOWN, NodeEventType.MOUSE_ENTER, NodeEventType.MOUSE_MOVE, NodeEventType.MOUSE_LEAVE, NodeEventType.MOUSE_UP, NodeEventType.MOUSE_WHEEL];
            let DispatcherEventType; exports("aI", DispatcherEventType);
            (function (DispatcherEventType) {
              DispatcherEventType[DispatcherEventType["ADD_POINTER_EVENT_PROCESSOR"] = 0] = "ADD_POINTER_EVENT_PROCESSOR";
              DispatcherEventType[DispatcherEventType["REMOVE_POINTER_EVENT_PROCESSOR"] = 1] = "REMOVE_POINTER_EVENT_PROCESSOR";
              DispatcherEventType[DispatcherEventType["MARK_LIST_DIRTY"] = 2] = "MARK_LIST_DIRTY";
            })(DispatcherEventType || (exports("aI", DispatcherEventType = {})));
            const globalCallbacksInvoker = new CallbacksInvoker();
            class NodeEventProcessor {
              get isEnabled() {
                return this._isEnabled;
              }
              get node() {
                return this._node;
              }
              constructor(node) {
                this.claimedTouchIdList = [];
                this.maskList = null;
                this.cachedCameraPriority = 0;
                this.previousMouseIn = false;
                this.bubblingTarget = null;
                this.capturingTarget = null;
                this.shouldHandleEventMouse = false;
                this.shouldHandleEventTouch = false;
                this._dispatchingTouch = null;
                this._isEnabled = false;
                this._isMouseLeaveWindow = false;
                this._node = node;
              }
              setEnabled(value, recursive = false) {
                if (this._isEnabled === value) {
                  return;
                }
                this._isEnabled = value;
                const node = this.node;
                const children = node.children;
                if (value) {
                  this._attachMask();
                }
                globalCallbacksInvoker.emit(DispatcherEventType.MARK_LIST_DIRTY);
                if (recursive && children.length > 0) {
                  for (let i = 0; i < children.length; ++i) {
                    const child = children[i];
                    child.eventProcessor.setEnabled(value, true);
                  }
                }
              }
              reattach() {
                this.node.walk(node => {
                  const eventProcessor = node.eventProcessor;
                  const currentMaskList = eventProcessor._searchComponentsInParent(NodeEventProcessor._maskComp);
                  eventProcessor.maskList = currentMaskList;
                });
              }
              destroy() {
                if (_currentHovered === this._node) {
                  _currentHovered = null;
                }
                if (this.capturingTarget) this.capturingTarget.clear();
                if (this.bubblingTarget) this.bubblingTarget.clear();
                globalCallbacksInvoker.emit(DispatcherEventType.REMOVE_POINTER_EVENT_PROCESSOR, this);
                if (this._dispatchingTouch) {
                  const cancelEvent = new EventTouch([this._dispatchingTouch], true, InputEventType.TOUCH_CANCEL);
                  cancelEvent.touch = this._dispatchingTouch;
                  this.dispatchEvent(cancelEvent);
                  this._dispatchingTouch = null;
                }
              }
              on(type, callback, target, useCapture) {
                this._tryEmittingAddEvent(type);
                useCapture = !!useCapture;
                let invoker;
                if (useCapture) {
                  var _this$capturingTarget;
                  invoker = (_this$capturingTarget = this.capturingTarget) !== null && _this$capturingTarget !== undefined ? _this$capturingTarget : this.capturingTarget = this._newCallbacksInvoker();
                } else {
                  var _this$bubblingTarget;
                  invoker = (_this$bubblingTarget = this.bubblingTarget) !== null && _this$bubblingTarget !== undefined ? _this$bubblingTarget : this.bubblingTarget = this._newCallbacksInvoker();
                }
                invoker.on(type, callback, target);
                return callback;
              }
              once(type, callback, target, useCapture) {
                this._tryEmittingAddEvent(type);
                useCapture = !!useCapture;
                let invoker;
                if (useCapture) {
                  var _this$capturingTarget2;
                  invoker = (_this$capturingTarget2 = this.capturingTarget) !== null && _this$capturingTarget2 !== undefined ? _this$capturingTarget2 : this.capturingTarget = this._newCallbacksInvoker();
                } else {
                  var _this$bubblingTarget2;
                  invoker = (_this$bubblingTarget2 = this.bubblingTarget) !== null && _this$bubblingTarget2 !== undefined ? _this$bubblingTarget2 : this.bubblingTarget = this._newCallbacksInvoker();
                }
                invoker.on(type, callback, target, true);
                return callback;
              }
              off(type, callback, target, useCapture) {
                var _invoker;
                useCapture = !!useCapture;
                let invoker;
                if (useCapture) {
                  invoker = this.capturingTarget;
                } else {
                  invoker = this.bubblingTarget;
                }
                (_invoker = invoker) == null ? undefined : _invoker.off(type, callback, target);
              }
              targetOff(target) {
                var _this$capturingTarget3, _this$bubblingTarget3;
                (_this$capturingTarget3 = this.capturingTarget) == null ? undefined : _this$capturingTarget3.removeAll(target);
                (_this$bubblingTarget3 = this.bubblingTarget) == null ? undefined : _this$bubblingTarget3.removeAll(target);
                if (this.shouldHandleEventTouch && !this._hasTouchListeners()) {
                  this.shouldHandleEventTouch = false;
                }
                if (this.shouldHandleEventMouse && !this._hasMouseListeners()) {
                  this.shouldHandleEventMouse = false;
                }
                if (!this._hasPointerListeners()) {
                  globalCallbacksInvoker.emit(DispatcherEventType.REMOVE_POINTER_EVENT_PROCESSOR, this);
                }
              }
              emit(type, arg0, arg1, arg2, arg3, arg4) {
                var _this$bubblingTarget4;
                (_this$bubblingTarget4 = this.bubblingTarget) == null ? undefined : _this$bubblingTarget4.emit(type, arg0, arg1, arg2, arg3, arg4);
              }
              dispatchEvent(event) {
                const owner = this.node;
                let target;
                let i = 0;
                event.target = owner;
                const cachedArray = _arrayPool.alloc();
                cachedArray.length = 0;
                this.getCapturingTargets(event.type, cachedArray);
                event.eventPhase = 1;
                for (i = cachedArray.length - 1; i >= 0; --i) {
                  target = cachedArray[i];
                  if (target.eventProcessor.capturingTarget) {
                    event.currentTarget = target;
                    target.eventProcessor.capturingTarget.emit(event.type, event, cachedArray);
                    if (event.propagationStopped) {
                      _arrayPool.free(cachedArray);
                      return;
                    }
                  }
                }
                event.eventPhase = 2;
                event.currentTarget = owner;
                if (this.capturingTarget) {
                  this.capturingTarget.emit(event.type, event);
                }
                if (!event.propagationImmediateStopped && this.bubblingTarget) {
                  this.bubblingTarget.emit(event.type, event);
                }
                if (!event.propagationStopped && event.bubbles) {
                  cachedArray.length = 0;
                  this.getBubblingTargets(event.type, cachedArray);
                  event.eventPhase = 3;
                  for (i = 0; i < cachedArray.length; ++i) {
                    target = cachedArray[i];
                    if (target.eventProcessor.bubblingTarget) {
                      event.currentTarget = target;
                      target.eventProcessor.bubblingTarget.emit(event.type, event);
                      if (event.propagationStopped) {
                        _arrayPool.free(cachedArray);
                        return;
                      }
                    }
                  }
                }
                _arrayPool.free(cachedArray);
              }
              hasEventListener(type, callback, target) {
                let has = false;
                if (this.bubblingTarget) {
                  has = this.bubblingTarget.hasEventListener(type, callback, target);
                }
                if (!has && this.capturingTarget) {
                  has = this.capturingTarget.hasEventListener(type, callback, target);
                }
                return has;
              }
              getCapturingTargets(type, targets) {
                let parent = this._node.parent;
                while (parent) {
                  var _parent$eventProcesso;
                  if ((_parent$eventProcesso = parent.eventProcessor.capturingTarget) != null && _parent$eventProcesso.hasEventListener(type)) {
                    targets.push(parent);
                  }
                  parent = parent.parent;
                }
              }
              getBubblingTargets(type, targets) {
                let parent = this._node.parent;
                while (parent) {
                  var _parent$eventProcesso2;
                  if ((_parent$eventProcesso2 = parent.eventProcessor.bubblingTarget) != null && _parent$eventProcesso2.hasEventListener(type)) {
                    targets.push(parent);
                  }
                  parent = parent.parent;
                }
              }
              onUpdatingSiblingIndex() {
                globalCallbacksInvoker.emit(DispatcherEventType.MARK_LIST_DIRTY);
              }
              _searchComponentsInParent(ctor) {
                const node = this.node;
                if (ctor) {
                  let index = 0;
                  let list = [];
                  for (let curr = node; curr && cclegacy.Node.isNode(curr); curr = curr.parent, ++index) {
                    const comp = curr.getComponent(ctor);
                    if (comp) {
                      const next = {
                        index,
                        comp
                      };
                      {
                        list.push(next);
                      }
                    }
                  }
                  return list.length > 0 ? list : null;
                }
                return null;
              }
              _attachMask() {
                this.maskList = this._searchComponentsInParent(NodeEventProcessor._maskComp);
              }
              _isTouchEvent(type) {
                const index = _touchEvents.indexOf(type);
                return index !== -1;
              }
              _isMouseEvent(type) {
                const index = _mouseEvents.indexOf(type);
                return index !== -1;
              }
              _hasTouchListeners() {
                for (let i = 0; i < _touchEvents.length; ++i) {
                  const eventType = _touchEvents[i];
                  if (this.hasEventListener(eventType)) {
                    return true;
                  }
                }
                return false;
              }
              _hasMouseListeners() {
                for (let i = 0; i < _mouseEvents.length; ++i) {
                  const eventType = _mouseEvents[i];
                  if (this.hasEventListener(eventType)) {
                    return true;
                  }
                }
                return false;
              }
              _hasPointerListeners() {
                const has = this._hasTouchListeners();
                if (has) {
                  return true;
                }
                return this._hasMouseListeners();
              }
              _tryEmittingAddEvent(typeToAdd) {
                const isTouchEvent = this._isTouchEvent(typeToAdd);
                const isMouseEvent = this._isMouseEvent(typeToAdd);
                if (isTouchEvent) {
                  this.shouldHandleEventTouch = true;
                } else if (isMouseEvent) {
                  this.shouldHandleEventMouse = true;
                }
                if ((isTouchEvent || isMouseEvent) && !this._hasPointerListeners()) {
                  globalCallbacksInvoker.emit(DispatcherEventType.ADD_POINTER_EVENT_PROCESSOR, this);
                }
              }
              _newCallbacksInvoker() {
                const callbacksInvoker = new CallbacksInvoker();
                callbacksInvoker._registerOffCallback(() => {
                  if (this.shouldHandleEventTouch && !this._hasTouchListeners()) {
                    this.shouldHandleEventTouch = false;
                  }
                  if (this.shouldHandleEventMouse && !this._hasMouseListeners()) {
                    this.shouldHandleEventMouse = false;
                  }
                  if (!this._hasPointerListeners()) {
                    globalCallbacksInvoker.emit(DispatcherEventType.REMOVE_POINTER_EVENT_PROCESSOR, this);
                  }
                });
                return callbacksInvoker;
              }
              _handleEventMouse(eventMouse) {
                switch (eventMouse.type) {
                  case InputEventType.MOUSE_DOWN:
                    return this._handleMouseDown(eventMouse);
                  case InputEventType.MOUSE_MOVE:
                    return this._handleMouseMove(eventMouse);
                  case InputEventType.MOUSE_UP:
                    return this._handleMouseUp(eventMouse);
                  case InputEventType.MOUSE_WHEEL:
                    return this._handleMouseWheel(eventMouse);
                  case InputEventType.MOUSE_LEAVE:
                    return this._handleMouseLeave(eventMouse);
                  case InputEventType.MOUSE_ENTER:
                    return this._handleMouseEnter(eventMouse);
                  default:
                    return false;
                }
              }
              _handleMouseDown(event) {
                const node = this._node;
                const uiTransformComp = node._getUITransformComp();
                if (!node || !uiTransformComp) {
                  return false;
                }
                event.getLocation(pos);
                if (uiTransformComp.hitTest(pos, event.windowId)) {
                  event.type = NodeEventType.MOUSE_DOWN;
                  event.bubbles = true;
                  node.dispatchEvent(event);
                  event.propagationStopped = true;
                  return true;
                }
                return false;
              }
              _handleMouseMove(event) {
                const node = this._node;
                const uiTransformComp = node._getUITransformComp();
                if (!node || !uiTransformComp || this._isMouseLeaveWindow) {
                  return false;
                }
                event.getLocation(pos);
                const hit = uiTransformComp.hitTest(pos, event.windowId);
                if (hit) {
                  if (!this.previousMouseIn) {
                    if (_currentHovered && _currentHovered !== node) {
                      event.type = NodeEventType.MOUSE_LEAVE;
                      _currentHovered.dispatchEvent(event);
                      _currentHovered.eventProcessor.previousMouseIn = false;
                    }
                    _currentHovered = node;
                    event.type = NodeEventType.MOUSE_ENTER;
                    node.dispatchEvent(event);
                    this.previousMouseIn = true;
                  }
                  event.type = NodeEventType.MOUSE_MOVE;
                  event.bubbles = true;
                  node.dispatchEvent(event);
                  event.propagationStopped = true;
                  return true;
                } else if (this.previousMouseIn) {
                  event.type = NodeEventType.MOUSE_LEAVE;
                  node.dispatchEvent(event);
                  this.previousMouseIn = false;
                  _currentHovered = null;
                }
                return false;
              }
              _handleMouseUp(event) {
                const node = this._node;
                const uiTransformComp = node._getUITransformComp();
                if (!node || !uiTransformComp) {
                  return false;
                }
                event.getLocation(pos);
                if (uiTransformComp.hitTest(pos, event.windowId)) {
                  event.type = NodeEventType.MOUSE_UP;
                  event.bubbles = true;
                  node.dispatchEvent(event);
                  event.propagationStopped = true;
                  return true;
                }
                return false;
              }
              _handleMouseWheel(event) {
                const node = this._node;
                const uiTransformComp = node._getUITransformComp();
                if (!node || !uiTransformComp) {
                  return false;
                }
                event.getLocation(pos);
                if (uiTransformComp.hitTest(pos, event.windowId)) {
                  event.type = NodeEventType.MOUSE_WHEEL;
                  event.bubbles = true;
                  node.dispatchEvent(event);
                  event.propagationStopped = true;
                  return true;
                }
                return false;
              }
              _handleMouseLeave(event) {
                this._isMouseLeaveWindow = true;
                if (this.previousMouseIn) {
                  event.type = NodeEventType.MOUSE_LEAVE;
                  this._node.dispatchEvent(event);
                  this.previousMouseIn = false;
                  _currentHovered = null;
                }
                return false;
              }
              _handleMouseEnter(event) {
                this._isMouseLeaveWindow = false;
                return false;
              }
              _handleEventTouch(eventTouch) {
                try {
                  switch (eventTouch.type) {
                    case InputEventType.TOUCH_START:
                      return this._handleTouchStart(eventTouch);
                    case InputEventType.TOUCH_MOVE:
                      return this._handleTouchMove(eventTouch);
                    case InputEventType.TOUCH_END:
                      return this._handleTouchEnd(eventTouch);
                    case InputEventType.TOUCH_CANCEL:
                      return this._handleTouchCancel(eventTouch);
                    default:
                      return false;
                  }
                } catch (err) {
                  this.claimedTouchIdList.length = 0;
                  throw err;
                }
              }
              _handleTouchStart(event) {
                const node = this.node;
                const uiTransformComp = node._getUITransformComp();
                if (!node || !uiTransformComp) {
                  return false;
                }
                event.getLocation(pos);
                if (uiTransformComp.hitTest(pos, event.windowId)) {
                  event.type = NodeEventType.TOUCH_START;
                  event.bubbles = true;
                  this._dispatchingTouch = event.touch;
                  node.dispatchEvent(event);
                  return true;
                }
                return false;
              }
              _handleTouchMove(event) {
                const node = this.node;
                if (!node || !node._getUITransformComp()) {
                  return false;
                }
                event.type = NodeEventType.TOUCH_MOVE;
                event.bubbles = true;
                this._dispatchingTouch = event.touch;
                node.dispatchEvent(event);
                return true;
              }
              _handleTouchEnd(event) {
                const node = this.node;
                const uiTransformComp = node._getUITransformComp();
                if (!node || !uiTransformComp) {
                  return;
                }
                event.getLocation(pos);
                if (uiTransformComp.hitTest(pos, event.windowId)) {
                  event.type = NodeEventType.TOUCH_END;
                } else {
                  event.type = NodeEventType.TOUCH_CANCEL;
                }
                event.bubbles = true;
                node.dispatchEvent(event);
                this._dispatchingTouch = null;
              }
              _handleTouchCancel(event) {
                const node = this.node;
                if (!node || !node._getUITransformComp()) {
                  return;
                }
                event.type = NodeEventType.TOUCH_CANCEL;
                event.bubbles = true;
                node.dispatchEvent(event);
                this._dispatchingTouch = null;
              }
            } exports("aH", NodeEventProcessor);
            NodeEventProcessor._maskComp = null;
            NodeEventProcessor.callbacksInvoker = globalCallbacksInvoker;
            cclegacy.NodeEventProcessor = NodeEventProcessor;

            const reserveContentsForAllSyncablePrefabTag = Symbol('ReserveContentsForAllSyncablePrefab');
            const Node = exports("N", jsb.Node);
            cclegacy.Node = Node;
            const tempVec3 = new Vec3();
            const NodeCls = Node;
            NodeCls.reserveContentsForAllSyncablePrefabTag = reserveContentsForAllSyncablePrefabTag;
            NodeCls.EventType = NodeEventType;
            NodeCls.NodeSpace = NodeSpace;
            NodeCls.TransformDirtyBit = TransformBit;
            NodeCls.TransformBit = TransformBit;
            const TRANSFORMBIT_TRS = TransformBit.TRS;
            const nodeProto = jsb.Node.prototype;
            const TRANSFORM_ON = exports("a", 1 << 0);
            const ACTIVE_ON = 1 << 1;
            const Destroying = CCObjectFlags.Destroying;
            Node._setTempFloatArray(_tempFloatArray.buffer);
            function getConstructor(typeOrClassName) {
              if (!typeOrClassName) {
                return null;
              }
              if (typeof typeOrClassName === 'string') {
                return getClassByName(typeOrClassName);
              }
              return typeOrClassName;
            }
            nodeProto.attr = function (attrs) {
              mixin(this, attrs);
            };
            nodeProto.getComponent = function (typeOrClassName) {
              const constructor = getConstructor(typeOrClassName);
              if (constructor) {
                return NodeCls._findComponent(this, constructor);
              }
              return null;
            };
            nodeProto.getComponents = function (typeOrClassName) {
              const constructor = getConstructor(typeOrClassName);
              const components = [];
              if (constructor) {
                NodeCls._findComponents(this, constructor, components);
              }
              return components;
            };
            nodeProto.getComponentInChildren = function (typeOrClassName) {
              const constructor = getConstructor(typeOrClassName);
              if (constructor) {
                return NodeCls._findChildComponent(this._children, constructor);
              }
              return null;
            };
            nodeProto.getComponentsInChildren = function (typeOrClassName) {
              const constructor = getConstructor(typeOrClassName);
              const components = [];
              if (constructor) {
                NodeCls._findComponents(this, constructor, components);
                NodeCls._findChildComponents(this.children, constructor, components);
              }
              return components;
            };
            nodeProto.addComponent = function (typeOrClassName) {
              let constructor;
              if (typeof typeOrClassName === 'string') {
                constructor = getClassByName(typeOrClassName);
                if (!constructor) {
                  if (cclegacy._RF.peek()) {
                    errorID(3808, typeOrClassName);
                  }
                  throw TypeError(getError(3807, typeOrClassName));
                }
              } else {
                if (!typeOrClassName) {
                  throw TypeError(getError(3804));
                }
                constructor = typeOrClassName;
              }
              if (typeof constructor !== 'function') {
                throw TypeError(getError(3809));
              }
              if (!isChildClassOf(constructor, Component)) {
                throw TypeError(getError(3810));
              }
              const reqComps = constructor._requireComponent;
              if (reqComps) {
                const tryAdd = c => {
                  if (!this.getComponent(c)) {
                    this.addComponent(c);
                  }
                };
                if (Array.isArray(reqComps)) {
                  reqComps.forEach(c => tryAdd(c));
                } else {
                  tryAdd(reqComps);
                }
              }
              const component = new constructor();
              component.node = this;
              this._components.push(component);
              this.emit(NodeEventType.COMPONENT_ADDED, component);
              if (this._activeInHierarchy) {
                cclegacy.director._nodeActivator.activateComp(component);
              }
              return component;
            };
            nodeProto.removeComponent = function (component) {
              if (!component) {
                errorID(3813);
                return;
              }
              let componentInstance = null;
              if (component instanceof Component) {
                componentInstance = component;
              } else {
                componentInstance = this.getComponent(component);
              }
              if (componentInstance) {
                componentInstance.destroy();
              }
            };
            const REGISTERED_EVENT_MASK_TRANSFORM_CHANGED = 1 << 0;
            const REGISTERED_EVENT_MASK_PARENT_CHANGED = 1 << 1;
            const REGISTERED_EVENT_MASK_MOBILITY_CHANGED = 1 << 2;
            const REGISTERED_EVENT_MASK_LAYER_CHANGED = 1 << 3;
            const REGISTERED_EVENT_MASK_SIBLING_ORDER_CHANGED = 1 << 4;
            const REGISTERED_EVENT_MASK_LIGHT_PROBE_BAKING_CHANGED = 1 << 5;
            nodeProto.on = function (type, callback, target, useCapture = false) {
              switch (type) {
                case NodeEventType.TRANSFORM_CHANGED:
                  this._eventMask |= TRANSFORM_ON;
                  if (!(this._registeredNodeEventTypeMask & REGISTERED_EVENT_MASK_TRANSFORM_CHANGED)) {
                    this._registerOnTransformChanged();
                    this._registeredNodeEventTypeMask |= REGISTERED_EVENT_MASK_TRANSFORM_CHANGED;
                  }
                  break;
                case NodeEventType.ACTIVE_CHANGED:
                  this._eventMask |= ACTIVE_ON;
                  break;
                case NodeEventType.PARENT_CHANGED:
                  if (!(this._registeredNodeEventTypeMask & REGISTERED_EVENT_MASK_PARENT_CHANGED)) {
                    this._registerOnParentChanged();
                    this._registeredNodeEventTypeMask |= REGISTERED_EVENT_MASK_PARENT_CHANGED;
                  }
                  break;
                case NodeEventType.MOBILITY_CHANGED:
                  if (!(this._registeredNodeEventTypeMask & REGISTERED_EVENT_MASK_MOBILITY_CHANGED)) {
                    this._registerOnMobilityChanged();
                    this._registeredNodeEventTypeMask |= REGISTERED_EVENT_MASK_MOBILITY_CHANGED;
                  }
                  break;
                case NodeEventType.LAYER_CHANGED:
                  if (!(this._registeredNodeEventTypeMask & REGISTERED_EVENT_MASK_LAYER_CHANGED)) {
                    this._registerOnLayerChanged();
                    this._registeredNodeEventTypeMask |= REGISTERED_EVENT_MASK_LAYER_CHANGED;
                  }
                  break;
                case NodeEventType.CHILDREN_ORDER_CHANGED:
                  if (!(this._registeredNodeEventTypeMask & REGISTERED_EVENT_MASK_SIBLING_ORDER_CHANGED)) {
                    this._registerOnSiblingOrderChanged();
                    this._registeredNodeEventTypeMask |= REGISTERED_EVENT_MASK_SIBLING_ORDER_CHANGED;
                  }
                  break;
                case NodeEventType.LIGHT_PROBE_BAKING_CHANGED:
                  if (!(this._registeredNodeEventTypeMask & REGISTERED_EVENT_MASK_LIGHT_PROBE_BAKING_CHANGED)) {
                    this._registerOnLightProbeBakingChanged();
                    this._registeredNodeEventTypeMask |= REGISTERED_EVENT_MASK_LIGHT_PROBE_BAKING_CHANGED;
                  }
                  break;
              }
              this._eventProcessor.on(type, callback, target, useCapture);
            };
            nodeProto.off = function (type, callback, target, useCapture = false) {
              this._eventProcessor.off(type, callback, target, useCapture);
              const hasListeners = this._eventProcessor.hasEventListener(type);
              if (!hasListeners) {
                switch (type) {
                  case NodeEventType.TRANSFORM_CHANGED:
                    this._eventMask &= -2;
                    break;
                  case NodeEventType.ACTIVE_CHANGED:
                    this._eventMask &= -3;
                    break;
                }
              }
            };
            nodeProto.once = function (type, callback, target, useCapture) {
              this._eventProcessor.once(type, callback, target, useCapture);
            };
            nodeProto.emit = function (type, arg0, arg1, arg2, arg3, arg4) {
              this._eventProcessor.emit(type, arg0, arg1, arg2, arg3, arg4);
            };
            nodeProto.dispatchEvent = function (event) {
              this._eventProcessor.dispatchEvent(event);
            };
            nodeProto.hasEventListener = function (type, callback, target) {
              return this._eventProcessor.hasEventListener(type, callback, target);
            };
            nodeProto.targetOff = function (target) {
              this._eventProcessor.targetOff(target);
              if (this._eventMask & TRANSFORM_ON && !this._eventProcessor.hasEventListener(NodeEventType.TRANSFORM_CHANGED)) {
                this._eventMask &= -2;
              }
              if (this._eventMask & ACTIVE_ON && !this._eventProcessor.hasEventListener(NodeEventType.ACTIVE_CHANGED)) {
                this._eventMask &= -3;
              }
            };
            nodeProto.pauseSystemEvents = function pauseSystemEvents(recursive) {
              this._eventProcessor.setEnabled(false, recursive);
            };
            nodeProto.resumeSystemEvents = function resumeSystemEvents(recursive) {
              this._eventProcessor.setEnabled(true, recursive);
            };
            nodeProto.getWritableComponents = function () {
              return this._components;
            };
            nodeProto._setActiveInHierarchy = function (v) {
              return this._activeInHierarchy = v;
            };
            nodeProto._removeComponent = function (component) {
              if (!component) {
                errorID(3814);
                return;
              }
              if (!(this._objFlags & Destroying)) {
                const i = this._components.indexOf(component);
                if (i !== -1) {
                  this._components.splice(i, 1);
                  this.emit(NodeEventType.COMPONENT_REMOVED, component);
                } else if (component.node !== this) {
                  errorID(3815);
                }
              }
            };
            nodeProto._registerIfAttached = undefined ;
            nodeProto._onTransformChanged = function (transformType) {
              this.emit(NodeEventType.TRANSFORM_CHANGED, transformType);
            };
            nodeProto._onParentChanged = function (oldParent) {
              this.emit(NodeEventType.PARENT_CHANGED, oldParent);
            };
            nodeProto._onReAttach = function () {
              this._eventProcessor.reattach();
            };
            nodeProto._onEditorAttached = function (attached) {
            };
            nodeProto._onRemovePersistRootNode = function () {
              cclegacy.game.removePersistRootNode(this);
            };
            nodeProto._onDestroyComponents = function () {
              this._eventProcessor.destroy();
              const comps = this._components;
              for (let i = 0; i < comps.length; ++i) {
                comps[i]._destroyImmediate();
              }
            };
            nodeProto._onMobilityChanged = function () {
              this.emit(NodeEventType.MOBILITY_CHANGED);
            };
            nodeProto._onLayerChanged = function (layer) {
              this.emit(NodeEventType.LAYER_CHANGED, layer);
            };
            nodeProto._onChildRemoved = function (child) {
              const removeAt = this._children.indexOf(child);
              if (removeAt < 0) {
                errorID(1633);
                return;
              }
              this._children.splice(removeAt, 1);
              this.emit(NodeEventType.CHILD_REMOVED, child);
            };
            nodeProto._onChildAdded = function (child) {
              this._children.push(child);
              this.emit(NodeEventType.CHILD_ADDED, child);
            };
            const oldPreDestroy = nodeProto._onPreDestroy;
            nodeProto._onPreDestroy = function _onPreDestroy() {
              const ret = oldPreDestroy.call(this);
              this.emit(NodeEventType.NODE_DESTROYED, this);
              this._eventProcessor.destroy();
              const children = this._children;
              for (let i = 0; i < children.length; ++i) {
                children[i]._destroyImmediate();
              }
              const comps = this._components;
              for (let i = 0; i < comps.length; ++i) {
                comps[i]._destroyImmediate();
              }
              return ret;
            };
            nodeProto.destroyAllChildren = function destroyAllChildren() {
              const children = this._children;
              for (let i = 0, len = children.length; i < len; ++i) {
                children[i].destroy();
              }
            };
            nodeProto._onSiblingOrderChanged = function () {
              this.emit(NodeEventType.CHILDREN_ORDER_CHANGED);
            };
            nodeProto._onActivateNode = function (shouldActiveNow) {
              cclegacy.director._nodeActivator.activateNode(this, shouldActiveNow);
            };
            nodeProto._onPostActivated = function (active) {
              if (this._eventMask & ACTIVE_ON) {
                this.emit(NodeEventType.ACTIVE_CHANGED, this, active);
              }
              const eventProcessor = this._eventProcessor;
              if (eventProcessor.isEnabled === active) {
                NodeEventProcessor.callbacksInvoker.emit(DispatcherEventType.MARK_LIST_DIRTY);
              }
              eventProcessor.setEnabled(active);
              if (active) {
                this.invalidateChildren(TransformBit.TRS);
                if (this._uiProps && this._uiProps.uiComp) {
                  this._uiProps.uiComp.setNodeDirty();
                  this._uiProps.uiComp.setTextureDirty();
                  this._uiProps.uiComp._markForUpdateRenderData();
                }
              }
            };
            nodeProto._onLightProbeBakingChanged = function () {
              this.emit(NodeEventType.LIGHT_PROBE_BAKING_CHANGED);
            };
            NodeCls._findComponent = function (node, constructor) {
              const cls = constructor;
              const comps = node._components;
              if (cls._sealed) {
                for (let i = 0; i < comps.length; ++i) {
                  const comp = comps[i];
                  if (comp.constructor === constructor) {
                    return comp;
                  }
                }
              } else {
                for (let i = 0; i < comps.length; ++i) {
                  const comp = comps[i];
                  if (comp instanceof constructor) {
                    return comp;
                  }
                }
              }
              return null;
            };
            NodeCls._findComponents = function (node, constructor, components) {
              const cls = constructor;
              const comps = node._components;
              if (cls._sealed) {
                for (let i = 0; i < comps.length; ++i) {
                  const comp = comps[i];
                  if (comp.constructor === constructor) {
                    components.push(comp);
                  }
                }
              } else {
                for (let i = 0; i < comps.length; ++i) {
                  const comp = comps[i];
                  if (comp instanceof constructor) {
                    components.push(comp);
                  }
                }
              }
            };
            NodeCls._findChildComponent = function (children, constructor) {
              for (let i = 0; i < children.length; ++i) {
                const node = children[i];
                let comp = NodeCls._findComponent(node, constructor);
                if (comp) {
                  return comp;
                }
                const childChildren = node.children;
                if (childChildren.length > 0) {
                  comp = NodeCls._findChildComponent(childChildren, constructor);
                  if (comp) {
                    return comp;
                  }
                }
              }
              return null;
            };
            NodeCls._findChildComponents = function (children, constructor, components) {
              for (let i = 0; i < children.length; ++i) {
                const node = children[i];
                NodeCls._findComponents(node, constructor, components);
                const childChildren = node.children;
                if (childChildren.length > 0) {
                  NodeCls._findChildComponents(childChildren, constructor, components);
                }
              }
            };
            NodeCls.isNode = function (obj) {
              return obj instanceof jsb.Node && (obj.constructor === jsb.Node || !(obj instanceof cclegacy.Scene));
            };
            let _tempQuat = new Quat();
            nodeProto.setRTS = function setRTS(rot, pos, scale) {
              if (rot) {
                let val = _tempQuat;
                if (rot instanceof Quat) {
                  val = rot;
                } else {
                  Quat.fromEuler(val, rot.x, rot.y, rot.z);
                }
                _tempFloatArray[0] = 4;
                _tempFloatArray[1] = val.x;
                _tempFloatArray[2] = val.y;
                _tempFloatArray[3] = val.z;
                _tempFloatArray[4] = val.w;
                this._lrot.set(val.x, val.y, val.z, val.w);
              } else {
                _tempFloatArray[0] = 0;
              }
              if (pos) {
                _tempFloatArray[5] = 3;
                _tempFloatArray[6] = pos.x;
                _tempFloatArray[7] = pos.y;
                _tempFloatArray[8] = pos.z;
                this._lpos.set(pos.x, pos.y, pos.z);
              } else {
                _tempFloatArray[5] = 0;
              }
              if (scale) {
                _tempFloatArray[9] = 3;
                _tempFloatArray[10] = scale.x;
                _tempFloatArray[11] = scale.y;
                _tempFloatArray[12] = scale.z;
                this._lscale.set(scale.x, scale.y, scale.z);
              } else {
                _tempFloatArray[9] = 0;
              }
              this._setRTS();
            };
            nodeProto.getPosition = function getPosition(out) {
              if (out) {
                return Vec3.set(out, this._lpos.x, this._lpos.y, this._lpos.z);
              }
              return Vec3.copy(new Vec3(), this._lpos);
            };
            nodeProto.setPosition = function setPosition(val, y, z) {
              if (y === undefined && z === undefined) {
                _tempFloatArray[0] = 3;
                const pos = val;
                this._lpos.x = _tempFloatArray[1] = pos.x;
                this._lpos.y = _tempFloatArray[2] = pos.y;
                this._lpos.z = _tempFloatArray[3] = pos.z;
              } else if (z === undefined) {
                _tempFloatArray[0] = 2;
                this._lpos.x = _tempFloatArray[1] = val;
                this._lpos.y = _tempFloatArray[2] = y;
              } else {
                _tempFloatArray[0] = 3;
                this._lpos.x = _tempFloatArray[1] = val;
                this._lpos.y = _tempFloatArray[2] = y;
                this._lpos.z = _tempFloatArray[3] = z;
              }
              this._setPosition();
            };
            nodeProto.getRotation = function getRotation(out) {
              const lrot = this._lrot;
              if (out) {
                return Quat.set(out, lrot.x, lrot.y, lrot.z, lrot.w);
              }
              return Quat.copy(new Quat(), lrot);
            };
            nodeProto.setRotation = function setRotation(val, y, z, w) {
              if (y === undefined || z === undefined || w === undefined) {
                const rot = val;
                this._lrot.x = _tempFloatArray[0] = rot.x;
                this._lrot.y = _tempFloatArray[1] = rot.y;
                this._lrot.z = _tempFloatArray[2] = rot.z;
                this._lrot.w = _tempFloatArray[3] = rot.w;
              } else {
                this._lrot.x = _tempFloatArray[0] = val;
                this._lrot.y = _tempFloatArray[1] = y;
                this._lrot.z = _tempFloatArray[2] = z;
                this._lrot.w = _tempFloatArray[3] = w;
              }
              this._setRotation();
            };
            nodeProto.setRotationFromEuler = function setRotationFromEuler(val, y, zOpt) {
              const z = zOpt === undefined ? this._euler.z : zOpt;
              if (y === undefined) {
                const euler = val;
                this._euler.x = _tempFloatArray[0] = euler.x;
                this._euler.y = _tempFloatArray[1] = euler.y;
                this._euler.z = _tempFloatArray[2] = euler.z;
              } else {
                this._euler.x = _tempFloatArray[0] = val;
                this._euler.y = _tempFloatArray[1] = y;
                this._euler.z = _tempFloatArray[2] = z;
              }
              this._setRotationFromEuler();
            };
            nodeProto.getScale = function getScale(out) {
              if (out) {
                return Vec3.set(out, this._lscale.x, this._lscale.y, this._lscale.z);
              }
              return Vec3.copy(new Vec3(), this._lscale);
            };
            nodeProto.set2DTransform = function set2DTransform(x, y, angle) {
              _tempFloatArray[0] = x;
              _tempFloatArray[1] = y;
              _tempFloatArray[2] = angle;
              this._set2DTransform();
            };
            nodeProto.setScale = function setScale(val, y, z) {
              if (y === undefined && z === undefined) {
                _tempFloatArray[0] = 3;
                const scale = val;
                this._lscale.x = _tempFloatArray[1] = scale.x;
                this._lscale.y = _tempFloatArray[2] = scale.y;
                this._lscale.z = _tempFloatArray[3] = scale.z;
              } else if (z === undefined) {
                _tempFloatArray[0] = 2;
                this._lscale.x = _tempFloatArray[1] = val;
                this._lscale.y = _tempFloatArray[2] = y;
              } else {
                _tempFloatArray[0] = 3;
                this._lscale.x = _tempFloatArray[1] = val;
                this._lscale.y = _tempFloatArray[2] = y;
                this._lscale.z = _tempFloatArray[3] = z;
              }
              this._setScale();
            };
            nodeProto.getWorldPosition = function getWorldPosition(out) {
              this._getWorldPosition();
              out = out || new Vec3();
              return out.set(_tempFloatArray[0], _tempFloatArray[1], _tempFloatArray[2]);
            };
            nodeProto.getWorldRotation = function getWorldRotation(out) {
              this._getWorldRotation();
              out = out || new Quat();
              return out.set(_tempFloatArray[0], _tempFloatArray[1], _tempFloatArray[2], _tempFloatArray[3]);
            };
            nodeProto.getWorldScale = function getWorldScale(out) {
              this._getWorldScale();
              out = out || new Vec3();
              return out.set(_tempFloatArray[0], _tempFloatArray[1], _tempFloatArray[2]);
            };
            nodeProto.getWorldMatrix = function getWorldMatrix(out) {
              this._getWorldMatrix();
              out = out || new Mat4();
              fillMat4WithTempFloatArray(out);
              return out;
            };
            nodeProto.getEulerAngles = function getEulerAngles(out) {
              this._getEulerAngles();
              out = out || new Vec3();
              return out.set(_tempFloatArray[0], _tempFloatArray[1], _tempFloatArray[2]);
            };
            nodeProto.getForward = function getForward(out) {
              this._getForward();
              out = out || new Vec3();
              return out.set(_tempFloatArray[0], _tempFloatArray[1], _tempFloatArray[2]);
            };
            nodeProto.getUp = function getUp(out) {
              this._getUp();
              out = out || new Vec3();
              return out.set(_tempFloatArray[0], _tempFloatArray[1], _tempFloatArray[2]);
            };
            nodeProto.getRight = function getRight(out) {
              this._getRight();
              out = out || new Vec3();
              return out.set(_tempFloatArray[0], _tempFloatArray[1], _tempFloatArray[2]);
            };
            nodeProto.inverseTransformPoint = function inverseTransformPoint(out, p) {
              _tempFloatArray[0] = p.x;
              _tempFloatArray[1] = p.y;
              _tempFloatArray[2] = p.z;
              this._inverseTransformPoint();
              out.x = _tempFloatArray[0];
              out.y = _tempFloatArray[1];
              out.z = _tempFloatArray[2];
              return out;
            };
            nodeProto.getWorldRT = function getWorldRT(out) {
              out = out || new Mat4();
              this._getWorldRT();
              fillMat4WithTempFloatArray(out);
              return out;
            };
            nodeProto.getWorldRS = function getWorldRS(out) {
              out = out || new Mat4();
              this._getWorldRS();
              fillMat4WithTempFloatArray(out);
              return out;
            };
            nodeProto.isTransformDirty = function () {
              return this._transformFlags !== TransformBit.NONE;
            };
            Object.defineProperty(nodeProto, 'name', {
              configurable: true,
              enumerable: true,
              get() {
                return this._name;
              },
              set(v) {
                this._name = v;
              }
            });
            Object.defineProperty(nodeProto, 'position', {
              configurable: true,
              enumerable: true,
              get() {
                return this._lpos;
              },
              set(v) {
                this.setPosition(v);
              }
            });
            Object.defineProperty(nodeProto, 'x', {
              configurable: true,
              enumerable: true,
              get() {
                return this._lpos.x;
              },
              set(v) {
                this.setPosition(v, this._lpos.y, this._lpos.z);
              }
            });
            Object.defineProperty(nodeProto, 'y', {
              configurable: true,
              enumerable: true,
              get() {
                return this._lpos.y;
              },
              set(v) {
                this.setPosition(this._lpos.x, v, this._lpos.z);
              }
            });
            Object.defineProperty(nodeProto, 'z', {
              configurable: true,
              enumerable: true,
              get() {
                return this._lpos.z;
              },
              set(v) {
                this.setPosition(this._lpos.x, this._lpos.y, v);
              }
            });
            Object.defineProperty(nodeProto, 'rotation', {
              configurable: true,
              enumerable: true,
              get() {
                return this._lrot;
              },
              set(v) {
                this.setRotation(v);
              }
            });
            Object.defineProperty(nodeProto, 'scale', {
              configurable: true,
              enumerable: true,
              get() {
                return this._lscale;
              },
              set(v) {
                this.setScale(v);
              }
            });
            Object.defineProperty(nodeProto, 'worldPosition', {
              configurable: true,
              enumerable: true,
              get() {
                return this.getWorldPosition();
              },
              set(v) {
                this.setWorldPosition(v);
              }
            });
            Object.defineProperty(nodeProto, 'worldPositionX', {
              configurable: true,
              enumerable: true,
              get() {
                this.getWorldPosition(tempVec3);
                return tempVec3.x;
              },
              set(v) {
                this.getWorldPosition(tempVec3);
                tempVec3.x = v;
                this.setWorldPosition(tempVec3);
              }
            });
            Object.defineProperty(nodeProto, 'worldPositionY', {
              configurable: true,
              enumerable: true,
              get() {
                this.getWorldPosition(tempVec3);
                return tempVec3.y;
              },
              set(v) {
                this.getWorldPosition(tempVec3);
                tempVec3.y = v;
                this.setWorldPosition(tempVec3);
              }
            });
            Object.defineProperty(nodeProto, 'worldPositionZ', {
              configurable: true,
              enumerable: true,
              get() {
                this.getWorldPosition(tempVec3);
                return tempVec3.z;
              },
              set(v) {
                this.getWorldPosition(tempVec3);
                tempVec3.z = v;
                this.setWorldPosition(tempVec3);
              }
            });
            Object.defineProperty(nodeProto, 'worldRotation', {
              configurable: true,
              enumerable: true,
              get() {
                return this.getWorldRotation();
              },
              set(v) {
                this.setWorldRotation(v);
              }
            });
            Object.defineProperty(nodeProto, 'worldScale', {
              configurable: true,
              enumerable: true,
              get() {
                return this.getWorldScale();
              },
              set(v) {
                this.setWorldScale(v);
              }
            });
            Object.defineProperty(nodeProto, '_pos', {
              configurable: true,
              enumerable: true,
              get() {
                return this.getWorldPosition();
              }
            });
            Object.defineProperty(nodeProto, '_rot', {
              configurable: true,
              enumerable: true,
              get() {
                return this.getWorldRotation();
              }
            });
            Object.defineProperty(nodeProto, '_scale', {
              configurable: true,
              enumerable: true,
              get() {
                return this.getWorldScale();
              }
            });
            Object.defineProperty(nodeProto, 'eulerAngles', {
              configurable: true,
              enumerable: true,
              get() {
                return this.getEulerAngles();
              },
              set(v) {
                this.setRotationFromEuler(v.x, v.y, v.z);
              }
            });
            Object.defineProperty(nodeProto, 'worldMatrix', {
              configurable: true,
              enumerable: true,
              get() {
                return this.getWorldMatrix();
              }
            });
            Object.defineProperty(nodeProto, '_mat', {
              configurable: true,
              enumerable: true,
              get() {
                return this.getWorldMatrix();
              }
            });
            Object.defineProperty(nodeProto, 'activeInHierarchy', {
              configurable: true,
              enumerable: true,
              get() {
                return (this._sharedUint8Arr[0] & 0x01) !== 0;
              },
              set(v) {
                v ? this._sharedUint8Arr[0] |= 0x01 : this._sharedUint8Arr[0] &= -2;
              }
            });
            Object.defineProperty(nodeProto, '_activeInHierarchy', {
              configurable: true,
              enumerable: true,
              get() {
                return (this._sharedUint8Arr[0] & 0x01) !== 0;
              },
              set(v) {
                v ? this._sharedUint8Arr[0] |= 0x01 : this._sharedUint8Arr[0] &= -2;
              }
            });
            Object.defineProperty(nodeProto, 'layer', {
              configurable: true,
              enumerable: true,
              get() {
                return this._sharedUint32Arr[1];
              },
              set(v) {
                this._sharedUint32Arr[1] = v;
                if (this._uiProps && this._uiProps.uiComp) {
                  this._uiProps.uiComp.setNodeDirty();
                  this._uiProps.uiComp._markForUpdateRenderData();
                }
                this.emit(NodeEventType.LAYER_CHANGED, v);
              }
            });
            Object.defineProperty(nodeProto, '_layer', {
              configurable: true,
              enumerable: true,
              get() {
                return this._sharedUint32Arr[1];
              },
              set(v) {
                this._sharedUint32Arr[1] = v;
              }
            });
            Object.defineProperty(nodeProto, '_eventMask', {
              configurable: true,
              enumerable: true,
              get() {
                return this._sharedUint32Arr[0];
              },
              set(v) {
                this._sharedUint32Arr[0] = v;
              }
            });
            Object.defineProperty(nodeProto, '_siblingIndex', {
              configurable: true,
              enumerable: true,
              get() {
                return this._sharedInt32Arr[0];
              },
              set(v) {
                this._sharedInt32Arr[0] = v;
              }
            });
            Object.defineProperty(nodeProto, 'prefab', {
              configurable: true,
              enumerable: true,
              get() {
                return this._prefab;
              }
            });
            Object.defineProperty(nodeProto, 'siblingIndex', {
              configurable: true,
              enumerable: true,
              get() {
                return this._sharedInt32Arr[0];
              },
              set(v) {
                this._sharedInt32Arr[0] = v;
              }
            });
            nodeProto.getSiblingIndex = function getSiblingIndex() {
              return this._sharedInt32Arr[0];
            };
            Object.defineProperty(nodeProto, '_transformFlags', {
              configurable: true,
              enumerable: true,
              get() {
                return this._sharedUint32Arr[2];
              },
              set(v) {
                this._sharedUint32Arr[2] = v;
              }
            });
            Object.defineProperty(nodeProto, '_active', {
              configurable: true,
              enumerable: true,
              get() {
                return (this._sharedUint8Arr[0] & 0x02) !== 0;
              },
              set(v) {
                v ? this._sharedUint8Arr[0] |= 0x02 : this._sharedUint8Arr[0] &= -3;
              }
            });
            Object.defineProperty(nodeProto, 'active', {
              configurable: true,
              enumerable: true,
              get() {
                return (this._sharedUint8Arr[0] & 0x02) !== 0;
              },
              set(v) {
                this.setActive(!!v);
              }
            });
            Object.defineProperty(nodeProto, '_static', {
              configurable: true,
              enumerable: true,
              get() {
                return (this._sharedUint8Arr[0] & 0x04) !== 0;
              },
              set(v) {
                v ? this._sharedUint8Arr[0] |= 0x04 : this._sharedUint8Arr[0] &= -5;
              }
            });
            Object.defineProperty(nodeProto, '_colorDirty', {
              configurable: true,
              enumerable: true,
              get() {
                return (this._sharedUint8Arr[0] & 0x08) !== 0;
              },
              set(v) {
                v ? this._sharedUint8Arr[0] |= 0x08 : this._sharedUint8Arr[0] &= -9;
              }
            });
            Object.defineProperty(nodeProto, '_skewType', {
              configurable: true,
              enumerable: true,
              get() {
                return this._sharedUint8Arr[1];
              },
              set(v) {
                this._sharedUint8Arr[1] = v;
              }
            });
            Object.defineProperty(nodeProto, 'forward', {
              configurable: true,
              enumerable: true,
              get() {
                return this.getForward();
              },
              set(dir) {
                this.setForward(dir);
              }
            });
            Object.defineProperty(nodeProto, 'up', {
              configurable: true,
              enumerable: true,
              get() {
                return this.getUp();
              }
            });
            Object.defineProperty(nodeProto, 'right', {
              configurable: true,
              enumerable: true,
              get() {
                return this.getRight();
              }
            });
            Object.defineProperty(nodeProto, 'eventProcessor', {
              configurable: true,
              enumerable: true,
              get() {
                return this._eventProcessor;
              }
            });
            Object.defineProperty(nodeProto, 'components', {
              configurable: true,
              enumerable: true,
              get() {
                return this._components;
              }
            });
            Object.defineProperty(nodeProto, '_parent', {
              configurable: true,
              enumerable: true,
              get() {
                this._parentRef = this._parentInternal;
                return this._parentRef;
              },
              set(v) {
                this._parentRef = this._parentInternal = v;
              }
            });
            Object.defineProperty(nodeProto, 'parent', {
              configurable: true,
              enumerable: true,
              get() {
                this._parentRef = this.getParent();
                return this._parentRef;
              },
              set(v) {
                this._parentRef = v;
                this.setParent(v);
              }
            });
            Object.defineProperty(nodeProto, 'children', {
              configurable: true,
              enumerable: true,
              get() {
                return this._children;
              },
              set(v) {
                this._children = v;
              }
            });
            Object.defineProperty(nodeProto, 'scene', {
              configurable: true,
              enumerable: true,
              get() {
                return this._scene;
              }
            });
            Object.defineProperty(nodeProto, 'id', {
              configurable: true,
              enumerable: true,
              set(id) {
                this._id = id;
              }
            });
            nodeProto.rotate = function (rot, ns) {
              _tempFloatArray[1] = rot.x;
              _tempFloatArray[2] = rot.y;
              _tempFloatArray[3] = rot.z;
              _tempFloatArray[4] = rot.w;
              if (ns) {
                _tempFloatArray[5] = ns;
                _tempFloatArray[0] = 5;
              } else {
                _tempFloatArray[0] = 4;
              }
              this._rotateForJS();
              const lrot = this._lrot;
              lrot.x = _tempFloatArray[0];
              lrot.y = _tempFloatArray[1];
              lrot.z = _tempFloatArray[2];
              lrot.w = _tempFloatArray[3];
            };
            nodeProto.addChild = function (child) {
              child.setParent(this);
            };
            nodeProto.insertChild = function (child, siblingIndex) {
              child.parent = this;
              child.setSiblingIndex(siblingIndex);
            };
            nodeProto[serializeTag] = function (serializationOutput, context) {
              {
                serializationOutput.writeThis();
              }
              const isMountedChild = () => {
                var _this$editorExtrasTag;
                return !!((_this$editorExtrasTag = this[editorExtrasTag]) != null && _this$editorExtrasTag.mountedRoot);
              };
              const isSyncPrefab = () => {
                var _this$_prefab, _this$_prefab$root, _this$_prefab$root$_p, _this$_prefab2;
                return ((_this$_prefab = this._prefab) == null ? undefined : (_this$_prefab$root = _this$_prefab.root) == null ? undefined : (_this$_prefab$root$_p = _this$_prefab$root._prefab) == null ? undefined : _this$_prefab$root$_p.instance) && ((this == null ? undefined : (_this$_prefab2 = this._prefab) == null ? undefined : _this$_prefab2.instance) || !isMountedChild());
              };
              const canDiscardByPrefabRoot = () => !(context.customArguments[reserveContentsForAllSyncablePrefabTag] || !isSyncPrefab() || context.root === this);
              if (canDiscardByPrefabRoot()) {
                var _this$_prefab3;
                const isRoot = ((_this$_prefab3 = this._prefab) == null ? undefined : _this$_prefab3.root) === this;
                if (isRoot) {
                  let isNestedPrefab = false;
                  let parent = this.getParent();
                  while (parent) {
                    var _parent$_prefab;
                    const nestedRoots = (_parent$_prefab = parent._prefab) == null ? undefined : _parent$_prefab.nestedPrefabInstanceRoots;
                    if (nestedRoots && nestedRoots.length > 0) {
                      isNestedPrefab = !nestedRoots.some(root => root === this);
                      break;
                    }
                    parent = parent.getParent();
                  }
                  if (!isNestedPrefab) {
                    serializationOutput.writeProperty('_objFlags', this._objFlags);
                    serializationOutput.writeProperty('_parent', this._parent);
                    serializationOutput.writeProperty('_prefab', this._prefab);
                    if (context.customArguments.keepNodeUuid) {
                      serializationOutput.writeProperty('_id', this._id);
                    }
                  }
                  serializationOutput.writeProperty(editorExtrasTag, this[editorExtrasTag]);
                }
              } else {
                serializationOutput.writeThis();
              }
            };
            nodeProto._onActiveNode = function (shouldActiveNow) {
              cclegacy.director._nodeActivator.activateNode(this, shouldActiveNow);
            };
            nodeProto._onBatchCreated = function (dontSyncChildPrefab) {
              if (this._eventMask & ACTIVE_ON) {
                if (!this._activeInHierarchy) {
                  this.emit(NodeEventType.ACTIVE_CHANGED, this, false);
                }
              }
              this.hasChangedFlags = TRANSFORMBIT_TRS;
              const children = this._children;
              const len = children.length;
              let child;
              for (let i = 0; i < len; ++i) {
                child = children[i];
                child._siblingIndex = i;
                child._onBatchCreated(dontSyncChildPrefab);
              }
              syncNodeValues(this);
            };
            nodeProto._onSceneUpdated = function (scene) {
              this._scene = scene;
            };
            nodeProto._onLocalPositionUpdated = function (x, y, z) {
              const lpos = this._lpos;
              lpos.x = x;
              lpos.y = y;
              lpos.z = z;
            };
            nodeProto._onLocalRotationUpdated = function (x, y, z, w) {
              const lrot = this._lrot;
              lrot.x = x;
              lrot.y = y;
              lrot.z = z;
              lrot.w = w;
            };
            nodeProto._onLocalScaleUpdated = function (x, y, z) {
              const lscale = this._lscale;
              lscale.x = x;
              lscale.y = y;
              lscale.z = z;
            };
            nodeProto._onLocalPositionRotationScaleUpdated = function (px, py, pz, rx, ry, rz, rw, sx, sy, sz) {
              const lpos = this._lpos;
              lpos.x = px;
              lpos.y = py;
              lpos.z = pz;
              const lrot = this._lrot;
              lrot.x = rx;
              lrot.y = ry;
              lrot.z = rz;
              lrot.w = rw;
              const lscale = this._lscale;
              lscale.x = sx;
              lscale.y = sy;
              lscale.z = sz;
            };
            nodeProto._instantiate = function (cloned, isSyncedNode) {
              if (!cloned) {
                cloned = cclegacy.instantiate._clone(this, this);
              }
              cloned._prefab;
              cloned._parent = null;
              cloned._onBatchCreated(isSyncedNode);
              return cloned;
            };
            nodeProto._getUITransformComp = function () {
              return this._uiProps.uiTransformComp;
            };
            nodeProto._onSiblingIndexChanged = function (index) {
              const siblings = this._parent._children;
              index = index !== -1 ? index : siblings.length - 1;
              const oldIndex = siblings.indexOf(this);
              if (index !== oldIndex) {
                siblings.splice(oldIndex, 1);
                if (index < siblings.length) {
                  siblings.splice(index, 0, this);
                } else {
                  siblings.push(this);
                }
                this._eventProcessor.onUpdatingSiblingIndex();
              }
            };
            nodeProto._setSkew = function (v) {
              this._sharedFloat32Arr[0] = v.x;
              this._sharedFloat32Arr[1] = v.y;
            };
            nodeProto._getSkewX = function () {
              return this._sharedFloat32Arr[0];
            };
            nodeProto._setSkewX = function (v) {
              this._sharedFloat32Arr[0] = v;
            };
            nodeProto._getSkewY = function () {
              return this._sharedFloat32Arr[1];
            };
            nodeProto._setSkewY = function (v) {
              this._sharedFloat32Arr[1] = v;
            };
            nodeProto._getLocalOpacity = function () {
              return this._sharedFloat32Arr[2];
            };
            nodeProto._setLocalOpacity = function (v) {
              this._sharedFloat32Arr[2] = v;
            };
            nodeProto._getFinalOpacity = function () {
              return this._sharedFloat32Arr[3];
            };
            nodeProto._setFinalOpacity = function (v) {
              this._sharedFloat32Arr[3] = v;
            };
            nodeProto._ctor = function (name) {
              this.__nativeRefs = {};
              this._parentRef = null;
              this.__jsb_ref_id = undefined;
              this._iN$t = null;
              this.__editorExtras__ = {
                editorOnly: true
              };
              this._components = [];
              this._eventProcessor = new NodeEventProcessor(this);
              this._uiProps = new NodeUIProperties(this);
              const sharedArrayBuffer = this._initAndReturnSharedBuffer();
              this._sharedUint32Arr = new Uint32Array(sharedArrayBuffer, 0, 3);
              this._sharedInt32Arr = new Int32Array(sharedArrayBuffer, 12, 1);
              this._sharedUint8Arr = new Uint8Array(sharedArrayBuffer, 16, 4);
              this._sharedFloat32Arr = new Float32Array(sharedArrayBuffer, 20, 4);
              this._sharedUint32Arr[1] = Layers.Enum.DEFAULT;
              this._scene = null;
              this._prefab = null;
              this._originalSceneId = '';
              this._children = [];
              this._lpos = new Vec3();
              this._lrot = new Quat();
              this._lscale = new Vec3(1, 1, 1);
              this._euler = new Vec3();
              this._registeredNodeEventTypeMask = 0;
            };
            nodePolyfill(Node);
            patch_cc_Node({
              Node,
              Vec3,
              Quat,
              MobilityMode,
              Layers
            });

            CCClass.Attr.setClassAttr(EventHandler, 'target', 'type', 'Object');
            CCClass.Attr.setClassAttr(EventHandler, 'target', 'ctor', Node);

            var _dec$3, _class$3, _class2$2, _initializer$2;
            let MissingScript = exports("al", (_dec$3 = ccclass('cc.MissingScript'), _dec$3(_class$3 = (_class2$2 = class MissingScript extends Component {
              static safeFindClass(id) {
                const cls = getClassById(id);
                if (cls) {
                  return cls;
                }
                cclegacy.deserialize.reportMissingClass(id);
                return undefined;
              }
              constructor() {
                super();
                this._$erialized = _initializer$2 && _initializer$2();
              }
              onLoad() {
                warnID(4600, this.node.name);
              }
            }, (_initializer$2 = applyDecoratedInitializer(_class2$2.prototype, "_$erialized", [serializable, editorOnly], function () {
              return null;
            })), _class2$2)) || _class$3));
            cclegacy._MissingScript = MissingScript;
            try {
              const props = MissingScript.__values__;
              if (props.length === 0 || props[props.length - 1] !== '_$erialized') {
                errorID(16338);
                errorID(16339, props.join(', '));
              }
            } catch (e) {
              errorID(16340, `${e}`);
            }

            class Decoder {
              get offset() {
                return this._offset;
              }
              constructor(buffer) {
                this._offset = 0;
                this._buffer = undefined;
                this._view = undefined;
                if (buffer instanceof ArrayBuffer) {
                  this._buffer = buffer;
                  this._view = new DataView(this._buffer);
                } else if (ArrayBuffer.isView(buffer)) {
                  this._buffer = buffer.buffer;
                  this._view = new DataView(this._buffer, buffer.byteOffset, buffer.byteLength);
                } else {
                  throw new Error('Invalid argument');
                }
              }
              _array(length) {
                const value = new Array(length);
                for (let i = 0; i < length; i++) {
                  value[i] = this.parse();
                }
                return value;
              }
              _map(length) {
                let key = '';
                const value = {};
                for (let i = 0; i < length; i++) {
                  key = this.parse();
                  value[key] = this.parse();
                }
                return value;
              }
              _str(length) {
                const value = utf8Read(this._view, this._offset, length);
                this._offset += length;
                return value;
              }
              _bin(length) {
                const value = this._buffer.slice(this._offset, this._offset + length);
                this._offset += length;
                return value;
              }
              parse() {
                const prefix = this._view.getUint8(this._offset++);
                let value;
                let length = 0;
                let type = 0;
                let hi = 0;
                let lo = 0;
                if (prefix < 0xc0) {
                  if (prefix < 0x80) {
                    return prefix;
                  }
                  if (prefix < 0x90) {
                    return this._map(prefix & 0x0f);
                  }
                  if (prefix < 0xa0) {
                    return this._array(prefix & 0x0f);
                  }
                  return this._str(prefix & 0x1f);
                }
                if (prefix > 0xdf) {
                  return (0xff - prefix + 1) * -1;
                }
                switch (prefix) {
                  case 0xc0:
                    return null;
                  case 0xc2:
                    return false;
                  case 0xc3:
                    return true;
                  case 0xc4:
                    length = this._view.getUint8(this._offset);
                    this._offset += 1;
                    return this._bin(length);
                  case 0xc5:
                    length = this._view.getUint16(this._offset);
                    this._offset += 2;
                    return this._bin(length);
                  case 0xc6:
                    length = this._view.getUint32(this._offset);
                    this._offset += 4;
                    return this._bin(length);
                  case 0xc7:
                    length = this._view.getUint8(this._offset);
                    type = this._view.getInt8(this._offset + 1);
                    this._offset += 2;
                    if (type === -1) {
                      const ns = this._view.getUint32(this._offset);
                      hi = this._view.getInt32(this._offset + 4);
                      lo = this._view.getUint32(this._offset + 8);
                      this._offset += 12;
                      return new Date((hi * 0x100000000 + lo) * 1e3 + ns / 1e6);
                    }
                    return [type, this._bin(length)];
                  case 0xc8:
                    length = this._view.getUint16(this._offset);
                    type = this._view.getInt8(this._offset + 2);
                    this._offset += 3;
                    return [type, this._bin(length)];
                  case 0xc9:
                    length = this._view.getUint32(this._offset);
                    type = this._view.getInt8(this._offset + 4);
                    this._offset += 5;
                    return [type, this._bin(length)];
                  case 0xca:
                    value = this._view.getFloat32(this._offset);
                    this._offset += 4;
                    return value;
                  case 0xcb:
                    value = this._view.getFloat64(this._offset);
                    this._offset += 8;
                    return value;
                  case 0xcc:
                    value = this._view.getUint8(this._offset);
                    this._offset += 1;
                    return value;
                  case 0xcd:
                    value = this._view.getUint16(this._offset);
                    this._offset += 2;
                    return value;
                  case 0xce:
                    value = this._view.getUint32(this._offset);
                    this._offset += 4;
                    return value;
                  case 0xcf:
                    hi = this._view.getUint32(this._offset) * 2 ** 32;
                    lo = this._view.getUint32(this._offset + 4);
                    this._offset += 8;
                    return hi + lo;
                  case 0xd0:
                    value = this._view.getInt8(this._offset);
                    this._offset += 1;
                    return value;
                  case 0xd1:
                    value = this._view.getInt16(this._offset);
                    this._offset += 2;
                    return value;
                  case 0xd2:
                    value = this._view.getInt32(this._offset);
                    this._offset += 4;
                    return value;
                  case 0xd3:
                    hi = this._view.getInt32(this._offset) * 2 ** 32;
                    lo = this._view.getUint32(this._offset + 4);
                    this._offset += 8;
                    return hi + lo;
                  case 0xd4:
                    type = this._view.getInt8(this._offset);
                    this._offset += 1;
                    if (type === 0x00) {
                      this._offset += 1;
                      return undefined;
                    }
                    return [type, this._bin(1)];
                  case 0xd5:
                    type = this._view.getInt8(this._offset);
                    this._offset += 1;
                    return [type, this._bin(2)];
                  case 0xd6:
                    type = this._view.getInt8(this._offset);
                    this._offset += 1;
                    if (type === -1) {
                      value = this._view.getUint32(this._offset);
                      this._offset += 4;
                      return new Date(value * 1e3);
                    }
                    return [type, this._bin(4)];
                  case 0xd7:
                    type = this._view.getInt8(this._offset);
                    this._offset += 1;
                    if (type === 0x00) {
                      hi = this._view.getInt32(this._offset) * 2 ** 32;
                      lo = this._view.getUint32(this._offset + 4);
                      this._offset += 8;
                      return new Date(hi + lo);
                    }
                    if (type === -1) {
                      hi = this._view.getUint32(this._offset);
                      lo = this._view.getUint32(this._offset + 4);
                      this._offset += 8;
                      const s = (hi & 0x3) * 0x100000000 + lo;
                      return new Date(s * 1e3 + (hi >>> 2) / 1e6);
                    }
                    return [type, this._bin(8)];
                  case 0xd8:
                    type = this._view.getInt8(this._offset);
                    this._offset += 1;
                    return [type, this._bin(16)];
                  case 0xd9:
                    length = this._view.getUint8(this._offset);
                    this._offset += 1;
                    return this._str(length);
                  case 0xda:
                    length = this._view.getUint16(this._offset);
                    this._offset += 2;
                    return this._str(length);
                  case 0xdb:
                    length = this._view.getUint32(this._offset);
                    this._offset += 4;
                    return this._str(length);
                  case 0xdc:
                    length = this._view.getUint16(this._offset);
                    this._offset += 2;
                    return this._array(length);
                  case 0xdd:
                    length = this._view.getUint32(this._offset);
                    this._offset += 4;
                    return this._array(length);
                  case 0xde:
                    length = this._view.getUint16(this._offset);
                    this._offset += 2;
                    return this._map(length);
                  case 0xdf:
                    length = this._view.getUint32(this._offset);
                    this._offset += 4;
                    return this._map(length);
                }
                throw new Error('Could not parse');
              }
            }
            function utf8Read(view, offset, length) {
              let string = '';
              let chr = 0;
              for (let i = offset, end = offset + length; i < end; i++) {
                const byte = view.getUint8(i);
                if ((byte & 0x80) === 0x00) {
                  string += String.fromCharCode(byte);
                  continue;
                }
                if ((byte & 0xe0) === 0xc0) {
                  string += String.fromCharCode((byte & 0x1f) << 6 | view.getUint8(++i) & 0x3f);
                  continue;
                }
                if ((byte & 0xf0) === 0xe0) {
                  string += String.fromCharCode((byte & 0x0f) << 12 | (view.getUint8(++i) & 0x3f) << 6 | (view.getUint8(++i) & 0x3f) << 0);
                  continue;
                }
                if ((byte & 0xf8) === 0xf0) {
                  chr = (byte & 0x07) << 18 | (view.getUint8(++i) & 0x3f) << 12 | (view.getUint8(++i) & 0x3f) << 6 | (view.getUint8(++i) & 0x3f) << 0;
                  if (chr >= 0x010000) {
                    chr -= 0x010000;
                    string += String.fromCharCode((chr >>> 10) + 0xD800, (chr & 0x3FF) + 0xDC00);
                  } else {
                    string += String.fromCharCode(chr);
                  }
                  continue;
                }
                throw new Error(`Invalid byte ${byte.toString(16)}`);
              }
              return string;
            }
            function notepackDecode(buffer) {
              const decoder = new Decoder(buffer);
              const value = decoder.parse();
              if (decoder.offset !== buffer.byteLength) {
                throw new Error(`${buffer.byteLength - decoder.offset} trailing bytes`);
              }
              return value;
            }

            const MAGIC = 0x4E4F4343;
            const CHUNK_ALIGN_AS = 8;
            class CCON {
              constructor(document, chunks) {
                this._document = document;
                this._chunks = chunks;
              }
              get document() {
                return this._document;
              }
              get chunks() {
                return this._chunks;
              }
            }
            function decodeCCONBinary(bytes) {
              if (bytes.length < 16) {
                throw new InvalidCCONError(getError(13102));
              }
              const dataView = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
              const magic = dataView.getUint32(0, true);
              if (magic !== MAGIC) {
                throw new InvalidCCONError(getError(13100));
              }
              const version = dataView.getUint32(4, true);
              const dataByteLength = dataView.getUint32(8, true);
              if (dataByteLength !== dataView.byteLength) {
                throw new InvalidCCONError(getError(13102));
              }
              let chunksStart = 12;
              const jsonDataLength = dataView.getUint32(chunksStart, true);
              chunksStart += 4;
              const jsonData = new Uint8Array(dataView.buffer, chunksStart + dataView.byteOffset, jsonDataLength);
              chunksStart += jsonDataLength;
              let json;
              try {
                if (version === 1) {
                  const jsonString = decodeJson(jsonData);
                  json = JSON.parse(jsonString);
                } else if (version === 2) {
                  json = notepackDecode(jsonData);
                }
              } catch (err) {
                throw new InvalidCCONError(err);
              }
              const chunks = [];
              while (chunksStart < dataView.byteLength) {
                if (chunksStart % CHUNK_ALIGN_AS !== 0) {
                  const padding = CHUNK_ALIGN_AS - chunksStart % CHUNK_ALIGN_AS;
                  chunksStart += padding;
                }
                const chunkDataLength = dataView.getUint32(chunksStart, true);
                chunksStart += 4;
                chunks.push(new Uint8Array(dataView.buffer, chunksStart + dataView.byteOffset, chunkDataLength));
                chunksStart += chunkDataLength;
              }
              if (chunksStart !== dataView.byteLength) {
                throw new InvalidCCONError(getError(13102));
              }
              return new CCON(json, chunks);
            }
            function decodeJson(data) {
              if (typeof TextDecoder !== 'undefined') {
                return new TextDecoder().decode(data);
              } else if ('Buffer' in globalThis) {
                const {
                  Buffer
                } = globalThis;
                return Buffer.from(data.buffer, data.byteOffset, data.byteLength).toString();
              } else {
                throw new Error(getError(13104));
              }
            }
            class InvalidCCONError extends Error {}
            cclegacy.internal.decodeCCONBinary = decodeCCONBinary;
            cclegacy.internal.CCON = CCON;

            function compileObjectTypeJit(sources, defaultValue, accessorToSet, propNameLiteralToSet, assumeHavePropIfIsValue) {
              if (defaultValue instanceof cclegacy.ValueType) {
                if (!assumeHavePropIfIsValue) {
                  sources.push('if(prop){');
                }
                const ctorCode = getClassName(defaultValue);
                sources.push(`s._deserializeFastDefinedObject(o${accessorToSet},prop,${ctorCode});`);
                if (!assumeHavePropIfIsValue) {
                  sources.push(`}else o${accessorToSet}=null;`);
                }
              } else {
                sources.push(`
if (prop) {
    s._deserializeAndAssignField(o, prop, ${propNameLiteralToSet});
} else {
    o${accessorToSet}=null;
}
`);
              }
            }
            const compileDeserialize = compileDeserializeJIT ;
            const DELIMITER = CCClass.Attr.DELIMETER;
            const POSTFIX_TYPE = `${DELIMITER}type`;
            const POSTFIX_EDITOR_ONLY = `${DELIMITER}editorOnly`;
            const POSTFIX_DEFAULT = `${DELIMITER}default`;
            const POSTFIX_FORMERLY_SERIALIZED_AS = `${DELIMITER}formerlySerializedAs`;
            function compileDeserializeJIT(self, klass) {
              const attrs = CCClass.Attr.getClassAttrs(klass);
              const props = klass.__values__;
              const sources = ['var prop;'];
              const fastMode = canBeDeserializedInFastMode(klass);
              for (let p = 0; p < props.length; p++) {
                const propName = props[p];
                if (attrs[propName + POSTFIX_EDITOR_ONLY]) {
                  continue;
                }
                let accessorToSet;
                let propNameLiteralToSet;
                if (CCClass.IDENTIFIER_RE.test(propName)) {
                  propNameLiteralToSet = `"${propName}"`;
                  accessorToSet = `.${propName}`;
                } else {
                  propNameLiteralToSet = CCClass.escapeForJS(propName);
                  accessorToSet = `[${propNameLiteralToSet}]`;
                }
                let accessorToGet = accessorToSet;
                if (attrs[propName + POSTFIX_FORMERLY_SERIALIZED_AS]) {
                  const propNameToRead = attrs[propName + POSTFIX_FORMERLY_SERIALIZED_AS];
                  if (CCClass.IDENTIFIER_RE.test(propNameToRead)) {
                    accessorToGet = `.${propNameToRead}`;
                  } else {
                    accessorToGet = `[${CCClass.escapeForJS(propNameToRead)}]`;
                  }
                }
                sources.push(`prop=d${accessorToGet};`);
                sources.push(`if(typeof ${'(prop)' }!=="undefined"){`);
                const defaultValue = CCClass.getDefault(attrs[propName + POSTFIX_DEFAULT]);
                const userType = attrs[propName + POSTFIX_TYPE];
                if (fastMode && (defaultValue !== undefined || userType)) {
                  const isPrimitiveTypeInFastMode = isPrimitivePropertyByDefaultOrType(defaultValue, userType);
                  if (isPrimitiveTypeInFastMode) {
                    sources.push(`o${accessorToSet}=prop;`);
                  } else {
                    compileObjectTypeJit(sources, defaultValue, accessorToSet, propNameLiteralToSet, true);
                  }
                } else {
                  sources.push(`${`if(typeof ${'(prop)' }!=="object"){` + 'o'}${accessorToSet}=prop;` + `}else{`);
                  compileObjectTypeJit(sources, defaultValue, accessorToSet, propNameLiteralToSet, false);
                  sources.push('}');
                }
                sources.push('}');
              }
              if (isChildClassOf(klass, cclegacy.Node) || isChildClassOf(klass, cclegacy.Component)) {
                {
                  const mayUsedInPersistRoot = isChildClassOf(klass, cclegacy.Node);
                  if (mayUsedInPersistRoot) {
                    sources.push('d._id&&(o._id=d._id);');
                  }
                }
              }
              if (props[props.length - 1] === '_$erialized') {
                sources.push('o._$erialized=JSON.parse(JSON.stringify(d));');
                sources.push('s._fillPlainObject(o._$erialized,d);');
              }
              return Function('s', 'o', 'd', 'k', sources.join(''));
            }
            function canBeDeserializedInFastMode(klass) {
              return BUILTIN_CLASSID_RE.test(getClassId(klass));
            }
            function isPrimitivePropertyByDefaultOrType(defaultValue, userType) {
              if (defaultValue === undefined) {
                return userType instanceof CCClass.Attr.PrimitiveType || userType === ENUM_TAG || userType === BITMASK_TAG;
              } else {
                const defaultType = typeof defaultValue;
                return defaultType === 'string' || defaultType === 'number' || defaultType === 'boolean';
              }
            }
            class DeserializerPool extends Pool$1 {
              constructor() {
                super(deserializer => {
                  deserializer.clear();
                }, 1);
              }
            }
            DeserializerPool.prototype.get = function (details, classFinder, reportMissingClass, customEnv, ignoreEditorOnly) {
              const cache = this._get();
              if (cache) {
                cache.reset(details, classFinder, reportMissingClass, customEnv, ignoreEditorOnly);
                return cache;
              } else {
                return new _Deserializer(details, classFinder, reportMissingClass, customEnv, ignoreEditorOnly);
              }
            };
            class _Deserializer {
              get ignoreEditorOnly() {
                return this._ignoreEditorOnly;
              }
              constructor(result, classFinder, reportMissingClass, customEnv, ignoreEditorOnly) {
                this.deserializedList = [];
                this.deserializedData = null;
                this.result = result;
                this.customEnv = customEnv;
                this._classFinder = classFinder;
                this._reportMissingClass = reportMissingClass;
                this._onDereferenced = classFinder == null ? undefined : classFinder.onDereferenced;
                {
                  this._ignoreEditorOnly = ignoreEditorOnly;
                }
              }
              reset(result, classFinder, reportMissingClass, customEnv, ignoreEditorOnly) {
                this.result = result;
                this.customEnv = customEnv;
                this._classFinder = classFinder;
                this._reportMissingClass = reportMissingClass;
                this._onDereferenced = classFinder == null ? undefined : classFinder.onDereferenced;
                {
                  this._ignoreEditorOnly = ignoreEditorOnly;
                }
              }
              clear() {
                this.result = null;
                this.customEnv = null;
                this.deserializedList.length = 0;
                this.deserializedData = null;
                this._classFinder = null;
                this._reportMissingClass = null;
                this._onDereferenced = null;
              }
              deserialize(serializedData) {
                let fromCCON = false;
                let jsonObj;
                if (serializedData instanceof CCON) {
                  fromCCON = true;
                  jsonObj = serializedData.document;
                  if (serializedData.chunks.length > 0) {
                    assertIsTrue(serializedData.chunks.length === 1);
                    this._mainBinChunk = serializedData.chunks[0];
                  }
                } else {
                  jsonObj = serializedData;
                }
                this._serializedData = jsonObj;
                this._context = {
                  fromCCON
                };
                const serializedRootObject = Array.isArray(jsonObj) ? jsonObj[0] : jsonObj;
                {
                  this.deserializedData = this._deserializeObject(serializedRootObject, 0);
                }
                this._serializedData = undefined;
                this._mainBinChunk = undefined;
                this._context = undefined;
                return this.deserializedData;
              }
              _deserializeObject(serialized, globalIndex, owner, propName) {
                switch (serialized.__type__) {
                  case 'TypedArray':
                    return this._deserializeTypedArrayView(serialized);
                  case 'TypedArrayRef':
                    return this._deserializeTypedArrayViewRef(serialized);
                  default:
                    if (serialized.__type__) {
                      return this._deserializeTypeTaggedObject(serialized, globalIndex, owner, propName);
                    } else if (!Array.isArray(serialized)) {
                      return this._deserializePlainObject(serialized);
                    } else {
                      return this._deserializeArray(serialized);
                    }
                }
              }
              _deserializeTypedArrayView(value) {
                return globalThis[value.ctor].from(value.array);
              }
              _deserializeTypedArrayViewRef(value) {
                const {
                  offset,
                  length,
                  ctor: constructorName
                } = value;
                const obj = new globalThis[constructorName](this._mainBinChunk.buffer, this._mainBinChunk.byteOffset + offset, length);
                return obj;
              }
              _deserializeArray(value) {
                const obj = new Array(value.length);
                let prop;
                for (let i = 0; i < value.length; i++) {
                  prop = value[i];
                  if (typeof prop === 'object' && prop) {
                    const isAssetType = this._deserializeAndAssignField(obj, prop, `${i}`);
                    if (isAssetType) {
                      obj[i] = null;
                    }
                  } else {
                    obj[i] = prop;
                  }
                }
                return obj;
              }
              _deserializePlainObject(value) {
                const obj = {};
                this._fillPlainObject(obj, value);
                return obj;
              }
              _deserializeTypeTaggedObject(value, globalIndex, owner, propName) {
                const type = value.__type__;
                const klass = this._classFinder(type, value, owner, propName);
                if (!klass) {
                  const notReported = this._classFinder === getClassById;
                  if (notReported) {
                    this._reportMissingClass(type);
                  }
                  return null;
                }
                const createObject = constructor => {
                  const obj = new constructor();
                  if (globalIndex >= 0) {
                    this.deserializedList[globalIndex] = obj;
                  }
                  return obj;
                };
                {
                  const obj = createObject(klass);
                  this._deserializeInto(value, obj, klass);
                  return obj;
                }
              }
              _deserializeInto(value, object, constructor, skipCustomized = false) {
                if (!skipCustomized && object[deserializeTag]) {
                  this._runCustomizedDeserialize(value, object, constructor);
                  return;
                }
                if (object._deserialize) {
                  object._deserialize(value.content, this);
                  return;
                }
                if (cclegacy.Class._isCCClass(constructor)) {
                  this._deserializeFireClass(object, value, constructor);
                } else {
                  this._deserializeFastDefinedObject(object, value, constructor);
                }
              }
              _runCustomizedDeserialize(value, object, constructor) {
                const serializationInput = {
                  readProperty: name => {
                    const serializedField = value[name];
                    if (typeof serializedField !== 'object' || !serializedField) {
                      return serializedField;
                    } else {
                      return this._deserializeObjectField(serializedField);
                    }
                  },
                  readThis: () => {
                    this._deserializeInto(value, object, constructor, true);
                  },
                  readSuper: () => {
                    const superConstructor = getSuper(constructor);
                    if (superConstructor) {
                      this._deserializeInto(value, object, superConstructor);
                    }
                  }
                };
                object[deserializeTag](serializationInput, this._context);
              }
              _deserializeFireClass(obj, serialized, klass) {
                let deserialize;
                if (klass.hasOwnProperty('__deserialize__')) {
                  deserialize = klass.__deserialize__;
                } else {
                  deserialize = compileDeserialize(this, klass);
                  try {
                    if (klass === MissingScript) {
                      const props = klass.__values__;
                      if (props.length === 0 || props[props.length - 1] !== '_$erialized') {
                        errorID(16341);
                        errorID(16342, props.join(', '));
                      }
                      const rawDeserialize = deserialize;
                      deserialize = function (deserializer, object, deserialized, constructor) {
                        rawDeserialize(deserializer, object, deserialized, constructor);
                        if (!object._$erialized) {
                          errorID(16343, JSON.stringify(deserialized));
                        }
                      };
                    }
                  } catch (e) {
                    errorID(16344, `${e}`);
                  }
                  value(klass, '__deserialize__', deserialize, true);
                }
                deserialize(this, obj, serialized, klass);
              }
              _deserializeAndAssignField(obj, serializedField, propName) {
                const id = serializedField.__id__;
                if (typeof id === 'number') {
                  const field = this.deserializedList[id];
                  if (field) {
                    obj[propName] = field;
                  } else {
                    var _this$_onDereferenced;
                    const source = this._serializedData[id];
                    {
                      obj[propName] = this._deserializeObject(source, id, undefined, propName);
                    }
                    (_this$_onDereferenced = this._onDereferenced) == null ? undefined : _this$_onDereferenced.call(this, this.deserializedList, id, obj, propName);
                  }
                } else {
                  const uuid = serializedField.__uuid__;
                  if (uuid) {
                    const expectedType = serializedField.__expectedType__;
                    this.result.push(obj, propName, uuid, expectedType);
                  } else {
                    obj[propName] = this._deserializeObject(serializedField, -1);
                  }
                }
                return false;
              }
              _deserializeObjectField(serializedField) {
                const id = serializedField.__id__;
                if (typeof id === 'number') {
                  const field = this.deserializedList[id];
                  if (field) {
                    return field;
                  } else {
                    const source = this._serializedData[id];
                    const field = this._deserializeObject(source, id, undefined, undefined);
                    return field;
                  }
                } else {
                  const uuid = serializedField.__uuid__;
                  if (uuid) {
                    serializedField.__expectedType__;
                    throw new Error(`Asset reference field serialization is currently not supported in custom serialization.`);
                  } else {
                    return this._deserializeObject(serializedField, -1);
                  }
                }
              }
              _fillPlainObject(instance, serialized) {
                for (const propName in serialized) {
                  if (!serialized.hasOwnProperty(propName)) {
                    continue;
                  }
                  const prop = serialized[propName];
                  if (typeof prop !== 'object') {
                    if (propName !== '__type__') {
                      instance[propName] = prop;
                    }
                  } else if (prop) {
                    const isAssetType = this._deserializeAndAssignField(instance, prop, propName);
                    if (isAssetType) {
                      instance[propName] = null;
                    }
                  } else {
                    instance[propName] = null;
                  }
                }
              }
              _deserializeFastDefinedObject(instance, serialized, klass) {
                if (klass === cclegacy.Vec2) {
                  instance.x = serialized.x || 0;
                  instance.y = serialized.y || 0;
                  return;
                } else if (klass === cclegacy.Vec3) {
                  instance.x = serialized.x || 0;
                  instance.y = serialized.y || 0;
                  instance.z = serialized.z || 0;
                  return;
                } else if (klass === cclegacy.Color) {
                  instance.r = serialized.r || 0;
                  instance.g = serialized.g || 0;
                  instance.b = serialized.b || 0;
                  const a = serialized.a;
                  instance.a = a === undefined ? 255 : a;
                  return;
                } else if (klass === cclegacy.Size) {
                  instance.width = serialized.width || 0;
                  instance.height = serialized.height || 0;
                  return;
                }
                const attrs = CCClass.Attr.getClassAttrs(klass);
                const props = klass.__values__;
                if (!props) {
                  error(`Unable to deserialize ${getClassName(klass)}. ` + 'For non-CCClass types, they can only be marked as serializable by `CCClass.fastDefine`.');
                }
                for (let i = 0; i < props.length; i++) {
                  const propName = props[i];
                  let value = serialized[propName];
                  const exists = value !== undefined || serialized.hasOwnProperty(propName);
                  if (!exists) {
                    value = CCClass.getDefault(attrs[propName + POSTFIX_DEFAULT]);
                  }
                  if (typeof value !== 'object') {
                    instance[propName] = value;
                  } else if (value) {
                    this._deserializeAndAssignField(instance, value, propName);
                  } else {
                    instance[propName] = null;
                  }
                }
              }
            }
            _Deserializer.pool = new DeserializerPool();
            function deserializeDynamic(data, details, options) {
              var _options$reportMissin;
              options = options || {};
              const classFinder = options.classFinder || getClassById;
              const createAssetRefs = options.createAssetRefs || sys.platform === Platform.EDITOR_CORE;
              const customEnv = options.customEnv;
              const ignoreEditorOnly = options.ignoreEditorOnly;
              const reportMissingClass = (_options$reportMissin = options.reportMissingClass) !== null && _options$reportMissin !== undefined ? _options$reportMissin : cclegacy.deserialize.reportMissingClass;
              details.init();
              const deserializer = _Deserializer.pool.get(details, classFinder, reportMissingClass, customEnv, ignoreEditorOnly);
              cclegacy.game._isCloning = true;
              const res = deserializer.deserialize(data);
              cclegacy.game._isCloning = false;
              _Deserializer.pool.put(deserializer);
              if (createAssetRefs) {
                details.assignAssetsBy((uuid, options) => EditorExtends.serialize.asAsset(uuid, options.type));
              }
              return res;
            }
            function parseUuidDependenciesDynamic(serialized) {
              const depends = [];
              const parseDependRecursively = (data, out) => {
                if (!data || typeof data !== 'object' || typeof data.__id__ === 'number') {
                  return;
                }
                const uuid = data.__uuid__;
                if (Array.isArray(data)) {
                  for (let i = 0, l = data.length; i < l; i++) {
                    parseDependRecursively(data[i], out);
                  }
                } else if (uuid) {
                  out.push(uuid);
                } else {
                  for (const prop in data) {
                    parseDependRecursively(data[prop], out);
                  }
                }
              };
              parseDependRecursively(serialized, depends);
              return depends;
            }

            function reportMissingClass(id) {
              {
                errorID(5302, id);
              }
            }

            const constructorMap = [Vec2, Vec3, Vec4, Quat, Color, Size, Rect, Mat4];
            function vec4LikeSetter(obj, data) {
              obj.x = data[1];
              obj.y = data[2];
              obj.z = data[3];
              obj.w = data[4];
            }
            const setterMap = [(obj, data) => {
              obj.x = data[1];
              obj.y = data[2];
            }, (obj, data) => {
              obj.x = data[1];
              obj.y = data[2];
              obj.z = data[3];
            }, vec4LikeSetter, vec4LikeSetter, (obj, data) => {
              Color.fromUint32(obj, data[1]);
            }, (obj, data) => {
              obj.width = data[1];
              obj.height = data[2];
            }, (obj, data) => {
              obj.x = data[1];
              obj.y = data[2];
              obj.width = data[3];
              obj.height = data[4];
            }, (obj, data) => {
              Mat4.fromArray(obj, data, 1);
            }];
            function deserializeBuiltinValueType(data, owner, key, value) {
              const typeIndex = value[0];
              assertIsTrue(typeIndex >= 0 && typeIndex < constructorMap.length);
              const object = new constructorMap[typeIndex]();
              const setter = setterMap[typeIndex];
              setter(object, value);
              owner[key] = object;
            }
            function deserializeBuiltinValueTypeInto(data, owner, key, value) {
              const typeIndex = value[0];
              assertIsTrue(typeIndex >= 0 && typeIndex < constructorMap.length);
              {
                const tmp = owner[key];
                const setter = setterMap[typeIndex];
                setter(tmp, value);
                owner[key] = tmp;
              }
            }

            const SUPPORT_MIN_FORMAT_VERSION = 1;
            const EMPTY_PLACEHOLDER = 0;
            const DataTypeID = {
              SimpleType: 0,
              InstanceRef: 1,
              Array_InstanceRef: 2,
              Array_AssetRefByInnerObj: 3,
              Class: 4,
              ValueTypeCreated: 5,
              AssetRefByInnerObj: 6,
              TRS: 7,
              ValueType: 8,
              Array_Class: 9,
              CustomizedClass: 10,
              Dict: 11,
              Array: 12,
              ARRAY_LENGTH: 13
            };
            const CLASS_TYPE = 0;
            const CLASS_KEYS = 1;
            const CLASS_PROP_TYPE_OFFSET = 2;
            const MASK_CLASS = 0;
            const OBJ_DATA_MASK = 0;
            const CUSTOM_OBJ_DATA_CLASS = 0;
            const CUSTOM_OBJ_DATA_CONTENT = 1;
            const DICT_JSON_LAYOUT = 0;
            const ARRAY_ITEM_VALUES = 0;
            const Refs = {
              EACH_RECORD_LENGTH: 3,
              OWNER_OFFSET: 0,
              KEY_OFFSET: 1,
              TARGET_OFFSET: 2
            };
            const File = {
              Version: 0,
              Context: 0,
              SharedUuids: 1,
              SharedStrings: 2,
              SharedClasses: 3,
              SharedMasks: 4,
              Instances: 5,
              InstanceTypes: 6,
              Refs: 7,
              DependObjs: 8,
              DependKeys: 9,
              DependUuidIndices: 10,
              ARRAY_LENGTH: 11
            };
            const PACKED_SECTIONS = File.Instances;
            class Details {
              constructor() {
                this.uuidObjList = null;
                this.uuidPropList = null;
                this.uuidList = null;
                this.uuidTypeList = [];
              }
              init(data) {
                if (data) {
                  this.uuidObjList = data[File.DependObjs];
                  this.uuidPropList = data[File.DependKeys];
                  this.uuidList = data[File.DependUuidIndices];
                } else {
                  const used = this.uuidList;
                  if (!used) {
                    this.uuidList = [];
                    this.uuidObjList = [];
                    this.uuidPropList = [];
                    this.uuidTypeList = [];
                  }
                }
              }
              reset() {
                {
                  const used = this.uuidList;
                  if (used) {
                    this.uuidList.length = 0;
                    this.uuidObjList.length = 0;
                    this.uuidPropList.length = 0;
                    this.uuidTypeList.length = 0;
                  }
                }
              }
              push(obj, propName, uuid, type) {
                this.uuidObjList.push(obj);
                this.uuidPropList.push(propName);
                this.uuidList.push(uuid);
                this.uuidTypeList.push(type || '');
              }
            } exports("an", Details);
            Details.pool = new Pool$1(obj => {
              obj.reset();
            }, 5);
            Details.pool.get = function () {
              return this._get() || new Details();
            };
            function dereference(refs, instances, strings) {
              const dataLength = refs.length - 1;
              let i = 0;
              const instanceOffset = refs[dataLength] * Refs.EACH_RECORD_LENGTH;
              for (; i < instanceOffset; i += Refs.EACH_RECORD_LENGTH) {
                const owner = refs[i];
                const target = instances[refs[i + Refs.TARGET_OFFSET]];
                const keyIndex = refs[i + Refs.KEY_OFFSET];
                if (keyIndex >= 0) {
                  owner[strings[keyIndex]] = target;
                } else {
                  owner[~keyIndex] = target;
                }
              }
              for (; i < dataLength; i += Refs.EACH_RECORD_LENGTH) {
                const owner = instances[refs[i]];
                const target = instances[refs[i + Refs.TARGET_OFFSET]];
                const keyIndex = refs[i + Refs.KEY_OFFSET];
                if (keyIndex >= 0) {
                  owner[strings[keyIndex]] = target;
                } else {
                  owner[~keyIndex] = target;
                }
              }
            }
            function deserializeCCObject(data, objectData) {
              const mask = data[File.SharedMasks][objectData[OBJ_DATA_MASK]];
              const clazz = mask[MASK_CLASS];
              const ctor = clazz[CLASS_TYPE];
              const obj = new ctor();
              const keys = clazz[CLASS_KEYS];
              const classTypeOffset = clazz[CLASS_PROP_TYPE_OFFSET];
              const maskTypeOffset = mask[mask.length - 1];
              let i = MASK_CLASS + 1;
              for (; i < maskTypeOffset; ++i) {
                const key = keys[mask[i]];
                obj[key] = objectData[i];
              }
              for (; i < objectData.length; ++i) {
                const key = keys[mask[i]];
                const type = clazz[mask[i] + classTypeOffset];
                const op = ASSIGNMENTS[type];
                op(data, obj, key, objectData[i]);
              }
              return obj;
            }
            function deserializeCustomCCObject(data, ctor, value) {
              const obj = new ctor();
              if (obj._deserialize) {
                obj._deserialize(value, data[File.Context]);
              } else {
                errorID(5303, getClassName(ctor));
              }
              return obj;
            }
            function assignSimple(data, owner, key, value) {
              owner[key] = value;
            }
            function assignInstanceRef(data, owner, key, value) {
              if (value >= 0) {
                owner[key] = data[File.Instances][value];
              } else {
                data[File.Refs][~value * Refs.EACH_RECORD_LENGTH] = owner;
              }
            }
            function genArrayParser(parser) {
              return (data, owner, key, value) => {
                for (let i = 0; i < value.length; ++i) {
                  parser(data, value, i, value[i]);
                }
                owner[key] = value;
              };
            }
            function parseAssetRefByInnerObj(data, owner, key, value) {
              owner[key] = null;
              data[File.DependObjs][value] = owner;
            }
            function parseClass(data, owner, key, value) {
              owner[key] = deserializeCCObject(data, value);
            }
            function parseCustomClass(data, owner, key, value) {
              const ctor = data[File.SharedClasses][value[CUSTOM_OBJ_DATA_CLASS]];
              owner[key] = deserializeCustomCCObject(data, ctor, value[CUSTOM_OBJ_DATA_CONTENT]);
            }
            function parseTRS(data, owner, key, value) {
              const typedArray = owner[key];
              typedArray.set(value);
            }
            function parseDict(data, owner, key, value) {
              const dict = value[DICT_JSON_LAYOUT];
              owner[key] = dict;
              for (let i = DICT_JSON_LAYOUT + 1; i < value.length; i += 3) {
                const subKey = value[i];
                const subType = value[i + 1];
                const subValue = value[i + 2];
                const op = ASSIGNMENTS[subType];
                op(data, dict, subKey, subValue);
              }
            }
            function parseArray(data, owner, key, value) {
              const array = value[ARRAY_ITEM_VALUES];
              for (let i = 0; i < array.length; ++i) {
                const subValue = array[i];
                const type = value[i + 1];
                if (type !== DataTypeID.SimpleType) {
                  const op = ASSIGNMENTS[type];
                  op(data, array, i, subValue);
                }
              }
              owner[key] = array;
            }
            const ASSIGNMENTS = new Array(DataTypeID.ARRAY_LENGTH);
            ASSIGNMENTS[DataTypeID.SimpleType] = assignSimple;
            ASSIGNMENTS[DataTypeID.InstanceRef] = assignInstanceRef;
            ASSIGNMENTS[DataTypeID.Array_InstanceRef] = genArrayParser(assignInstanceRef);
            ASSIGNMENTS[DataTypeID.Array_AssetRefByInnerObj] = genArrayParser(parseAssetRefByInnerObj);
            ASSIGNMENTS[DataTypeID.Class] = parseClass;
            ASSIGNMENTS[DataTypeID.ValueTypeCreated] = deserializeBuiltinValueTypeInto;
            ASSIGNMENTS[DataTypeID.AssetRefByInnerObj] = parseAssetRefByInnerObj;
            ASSIGNMENTS[DataTypeID.TRS] = parseTRS;
            ASSIGNMENTS[DataTypeID.ValueType] = deserializeBuiltinValueType;
            ASSIGNMENTS[DataTypeID.Array_Class] = genArrayParser(parseClass);
            ASSIGNMENTS[DataTypeID.CustomizedClass] = parseCustomClass;
            ASSIGNMENTS[DataTypeID.Dict] = parseDict;
            ASSIGNMENTS[DataTypeID.Array] = parseArray;
            function parseInstances(data) {
              const instances = data[File.Instances];
              const instanceTypes = data[File.InstanceTypes];
              const instanceTypesLen = instanceTypes === EMPTY_PLACEHOLDER ? 0 : instanceTypes.length;
              let rootIndex = instances[instances.length - 1];
              let normalObjectCount = instances.length - instanceTypesLen;
              if (typeof rootIndex !== 'number') {
                rootIndex = 0;
              } else {
                if (rootIndex < 0) {
                  rootIndex = ~rootIndex;
                }
                --normalObjectCount;
              }
              let insIndex = 0;
              for (; insIndex < normalObjectCount; ++insIndex) {
                instances[insIndex] = deserializeCCObject(data, instances[insIndex]);
              }
              const classes = data[File.SharedClasses];
              for (let typeIndex = 0; typeIndex < instanceTypesLen; ++typeIndex, ++insIndex) {
                let type = instanceTypes[typeIndex];
                const eachData = instances[insIndex];
                if (type >= 0) {
                  const ctor = classes[type];
                  instances[insIndex] = deserializeCustomCCObject(data, ctor, eachData);
                } else {
                  type = ~type;
                  const op = ASSIGNMENTS[type];
                  op(data, instances, insIndex, eachData);
                }
              }
              return rootIndex;
            }
            function getMissingClass(hasCustomFinder, type, reportMissingClass) {
              if (!hasCustomFinder) {
                reportMissingClass(type);
              }
              return Object;
            }
            function doLookupClass(classFinder, type, container, index, silent, hasCustomFinder, reportMissingClass) {
              let klass = classFinder(type);
              if (!klass) {
                if (silent) {
                  container[index] = ((c, i, t) => function proxy() {
                    const actualClass = classFinder(t) || getMissingClass(hasCustomFinder, t, reportMissingClass);
                    c[i] = actualClass;
                    return new actualClass();
                  })(container, index, type);
                  return;
                } else {
                  klass = getMissingClass(hasCustomFinder, type, reportMissingClass);
                }
              }
              container[index] = klass;
            }
            function lookupClasses(data, silent, customFinder, reportMissingClass) {
              const classFinder = customFinder || getClassById;
              const classes = data[File.SharedClasses];
              for (let i = 0; i < classes.length; ++i) {
                const klassLayout = classes[i];
                if (typeof klassLayout !== 'string') {
                  {
                    if (typeof klassLayout[CLASS_TYPE] === 'function') {
                      throw new Error('Can not deserialize the same JSON data again.');
                    }
                  }
                  const type = klassLayout[CLASS_TYPE];
                  doLookupClass(classFinder, type, klassLayout, CLASS_TYPE, silent, customFinder, reportMissingClass);
                } else {
                  doLookupClass(classFinder, klassLayout, classes, i, silent, customFinder, reportMissingClass);
                }
              }
            }
            function cacheMasks(data) {
              const masks = data[File.SharedMasks];
              if (masks) {
                const classes = data[File.SharedClasses];
                for (let i = 0; i < masks.length; ++i) {
                  const mask = masks[i];
                  mask[MASK_CLASS] = classes[mask[MASK_CLASS]];
                }
              }
            }
            function parseResult(data) {
              const instances = data[File.Instances];
              const sharedStrings = data[File.SharedStrings];
              const dependSharedUuids = data[File.SharedUuids];
              const dependObjs = data[File.DependObjs];
              const dependKeys = data[File.DependKeys];
              const dependUuids = data[File.DependUuidIndices];
              for (let i = 0; i < dependObjs.length; ++i) {
                const obj = dependObjs[i];
                if (typeof obj === 'number') {
                  dependObjs[i] = instances[obj];
                }
                let key = dependKeys[i];
                if (typeof key === 'number') {
                  if (key >= 0) {
                    key = sharedStrings[key];
                  } else {
                    key = ~key;
                  }
                  dependKeys[i] = key;
                }
                const uuid = dependUuids[i];
                if (typeof uuid === 'number') {
                  dependUuids[i] = dependSharedUuids[uuid];
                }
              }
            }
            function isCompiledJson(json) {
              if (Array.isArray(json)) {
                const version = json[0];
                return typeof version === 'number' || version instanceof FileInfo;
              } else {
                return false;
              }
            }
            function initializeDeserializationContext(data, details, options) {
              var _options;
              details.init(data);
              (_options = options) !== null && _options !== undefined ? _options : options = {};
              let version = data[File.Version];
              let preprocessed = false;
              if (typeof version === 'object') {
                preprocessed = version.preprocessed;
                version = version.version;
              }
              if (version < SUPPORT_MIN_FORMAT_VERSION) {
                throw new Error(getError(5304, version));
              }
              const context = options;
              context._version = version;
              context.result = details;
              data[File.Context] = context;
              if (!preprocessed) {
                var _options$reportMissin;
                lookupClasses(data, false, options.classFinder, (_options$reportMissin = options.reportMissingClass) !== null && _options$reportMissin !== undefined ? _options$reportMissin : deserialize.reportMissingClass);
                cacheMasks(data);
              }
            }
            function deserialize(data, details, options) {
              if (typeof data === 'string') {
                data = JSON.parse(data);
              }
              let isBorrowedDetails = false;
              if (!details) {
                const borrowedDetails = Details.pool.get();
                assertIsTrue(borrowedDetails, `Can not allocate deserialization details`);
                details = borrowedDetails;
                isBorrowedDetails = true;
              }
              let res;
              if (!isCompiledJson(data)) {
                res = deserializeDynamic(data, details, options);
              } else {
                initializeDeserializationContext(data, details, options);
                const runtimeData = data;
                cclegacy.game._isCloning = true;
                const instances = runtimeData[File.Instances];
                const rootIndex = parseInstances(runtimeData);
                cclegacy.game._isCloning = false;
                if (runtimeData[File.Refs]) {
                  dereference(runtimeData[File.Refs], instances, runtimeData[File.SharedStrings]);
                }
                parseResult(runtimeData);
                res = instances[rootIndex];
              }
              if (isBorrowedDetails) {
                Details.pool.put(details);
              }
              return res;
            }
            deserialize.Details = Details;
            deserialize.reportMissingClass = reportMissingClass;
            class FileInfo {
              constructor(version) {
                this.preprocessed = true;
                this.version = version;
              }
            }
            function unpackJSONs(data, classFinder, reportMissingClass) {
              if (data[File.Version] < SUPPORT_MIN_FORMAT_VERSION) {
                throw new Error(getError(5304, data[File.Version]));
              }
              lookupClasses(data, true, classFinder, deserialize.reportMissingClass);
              cacheMasks(data);
              const version = new FileInfo(data[File.Version]);
              const sharedUuids = data[File.SharedUuids];
              const sharedStrings = data[File.SharedStrings];
              const sharedClasses = data[File.SharedClasses];
              const sharedMasks = data[File.SharedMasks];
              const sections = data[PACKED_SECTIONS];
              for (let i = 0; i < sections.length; ++i) {
                const section = sections[i];
                section.unshift(version, sharedUuids, sharedStrings, sharedClasses, sharedMasks);
              }
              return sections;
            }
            function packCustomObjData(type, data, hasNativeDep) {
              return [SUPPORT_MIN_FORMAT_VERSION, EMPTY_PLACEHOLDER, EMPTY_PLACEHOLDER, [type], EMPTY_PLACEHOLDER, hasNativeDep ? [data, -1] : [data], [0], EMPTY_PLACEHOLDER, [], [], []];
            }
            function hasNativeDep(data) {
              const instances = data[File.Instances];
              const rootInfo = instances[instances.length - 1];
              if (typeof rootInfo !== 'number') {
                return false;
              } else {
                return rootInfo < 0;
              }
            }
            function getDependUuidList(json) {
              const sharedUuids = json[File.SharedUuids];
              return json[File.DependUuidIndices].map(index => sharedUuids[index]);
            }
            function parseUuidDependencies(serialized) {
              if (isCompiledJson(serialized)) {
                return getDependUuidList(serialized);
              } else {
                return parseUuidDependenciesDynamic(serialized);
              }
            }
            {
              deserialize.isCompiledJson = isCompiledJson;
            }
            cclegacy.deserialize = deserialize;

            const dependMap = exports("ax", new WeakMap());
            const nativeDependMap = exports("ay", new WeakSet());
            const onLoadedInvokedMap = exports("aE", new WeakSet());

            function deserializeAsset(json, options) {
              let classFinder;
              {
                classFinder = MissingScript.safeFindClass;
              }
              const tdInfo = Details.pool.get();
              let asset;
              try {
                asset = deserialize(json, tdInfo, {
                  classFinder,
                  customEnv: options
                });
              } catch (e) {
                error(e);
                Details.pool.put(tdInfo);
                throw e;
              }
              asset._uuid = options.__uuid__ || '';
              const uuidList = tdInfo.uuidList;
              const objList = tdInfo.uuidObjList;
              const propList = tdInfo.uuidPropList;
              const typeList = tdInfo.uuidTypeList || [];
              const depends = [];
              for (let i = 0; i < uuidList.length; i++) {
                const dependUuid = uuidList[i];
                depends[i] = {
                  uuid: decodeUuid(dependUuid),
                  owner: objList[i],
                  prop: propList[i],
                  type: getClassById(typeList[i])
                };
              }
              dependMap.set(asset, depends);
              if (asset._native) {
                nativeDependMap.add(asset);
              }
              Details.pool.put(tdInfo);
              return asset;
            }

            class DependUtil {
              static get instance() {
                if (!this._instance) {
                  this._instance = new DependUtil();
                }
                return this._instance;
              }
              constructor() {
                this._depends = new Cache();
              }
              init() {
                this._depends.clear();
              }
              getNativeDep(uuid) {
                const depend = this._depends.get(uuid);
                if (depend && depend.nativeDep) {
                  return {
                    ...depend.nativeDep
                  };
                }
                return null;
              }
              getDeps(uuid) {
                if (this._depends.has(uuid)) {
                  return this._depends.get(uuid).deps;
                }
                return [];
              }
              getDepsRecursively(uuid) {
                const exclude = Object.create(null);
                const depends = [];
                this._descend(uuid, exclude, depends);
                return depends;
              }
              remove(uuid) {
                this._depends.remove(uuid);
              }
              parse(uuid, json) {
                let out = null;
                if (Array.isArray(json) || json.__type__ || json instanceof CCON) {
                  if (this._depends.has(uuid)) {
                    return this._depends.get(uuid);
                  }
                  if (Array.isArray(json) && (!(isCompiledJson(json)) || !hasNativeDep(json))) {
                    out = {
                      deps: this._parseDepsFromJson(json)
                    };
                  } else {
                    try {
                      const asset = deserializeAsset(json, {
                        __uuid__: uuid
                      });
                      out = this._parseDepsFromAsset(asset);
                      if (out.nativeDep) {
                        out.nativeDep.uuid = uuid;
                      }
                      parsed.add(`${uuid}@import`, asset);
                    } catch (e) {
                      files.remove(`${uuid}@import`);
                      out = {
                        deps: []
                      };
                    }
                  }
                } else {
                  if (this._depends.has(uuid)) {
                    out = this._depends.get(uuid);
                    if (out.parsedFromExistAsset) {
                      return out;
                    }
                  }
                  out = this._parseDepsFromAsset(json);
                }
                this._depends.add(uuid, out);
                return out;
              }
              _parseDepsFromAsset(asset) {
                const out = {
                  deps: [],
                  parsedFromExistAsset: true
                };
                const deps = dependMap.get(asset);
                assertIsNonNullable(deps);
                for (let i = 0, l = deps.length; i < l; i++) {
                  out.deps.push(deps[i].uuid);
                }
                if (nativeDependMap.has(asset)) {
                  out.nativeDep = asset._nativeDep;
                }
                return out;
              }
              _parseDepsFromJson(json) {
                const depends = parseUuidDependencies(json);
                depends.forEach((uuid, index) => depends[index] = decodeUuid(uuid));
                return depends;
              }
              _descend(uuid, exclude, depends) {
                const deps = this.getDeps(uuid);
                for (let i = 0; i < deps.length; i++) {
                  const depend = deps[i];
                  if (!exclude[depend]) {
                    exclude[depend] = true;
                    depends.push(depend);
                    this._descend(depend, exclude, depends);
                  }
                }
              }
            } exports("aF", DependUtil);
            DependUtil._instance = undefined;
            var dependUtil = exports("k", DependUtil.instance);

            const SimpleTexture = exports("aA", jsb.SimpleTexture);
            const jsbWindow = jsb.window;
            SimpleTexture.Filter = TextureFilter;
            SimpleTexture.PixelFormat = PixelFormat;
            SimpleTexture.WrapMode = WrapMode;
            const simpleTextureProto = jsb.SimpleTexture.prototype;
            const oldUpdateDataFunc = simpleTextureProto.uploadData;
            simpleTextureProto.uploadData = function (source, level = 0, arrayIndex = 0) {
              let data;
              if (source instanceof jsbWindow.HTMLCanvasElement) {
                data = source.data;
              } else if (source instanceof jsbWindow.HTMLImageElement) {
                data = source._data;
              } else if (ArrayBuffer.isView(source)) {
                data = source.buffer;
              }
              oldUpdateDataFunc.call(this, data, level, arrayIndex);
            };
            simpleTextureProto._ctor = function () {
              jsb.TextureBase.prototype._ctor.apply(this, arguments);
              this._gfxTexture = null;
              this._registerListeners();
            };
            const oldGetGFXTexture = simpleTextureProto.getGFXTexture;
            simpleTextureProto.getGFXTexture = function () {
              if (!this._gfxTexture) {
                this._gfxTexture = oldGetGFXTexture.call(this);
              }
              return this._gfxTexture;
            };
            simpleTextureProto._onGFXTextureUpdated = function (gfxTexture) {
              this._gfxTexture = gfxTexture;
            };
            simpleTextureProto._onAfterAssignImage = function (image) {
              if (macro.CLEANUP_IMAGE_CACHE) {
                const deps = dependUtil.getDeps(this._uuid);
                const index = deps.indexOf(image._uuid);
                if (index !== -1) {
                  fastRemoveAt$1(deps, index);
                  image.decRef();
                }
              }
            };
            patch_cc_SimpleTexture({
              SimpleTexture
            });
            cclegacy.SimpleTexture = jsb.SimpleTexture;

            const textureCubeProto = jsb.TextureCube.prototype;
            var FaceIndex;
            (function (FaceIndex) {
              FaceIndex[FaceIndex["right"] = 0] = "right";
              FaceIndex[FaceIndex["left"] = 1] = "left";
              FaceIndex[FaceIndex["top"] = 2] = "top";
              FaceIndex[FaceIndex["bottom"] = 3] = "bottom";
              FaceIndex[FaceIndex["front"] = 4] = "front";
              FaceIndex[FaceIndex["back"] = 5] = "back";
            })(FaceIndex || (FaceIndex = {}));
            var MipmapMode;
            (function (MipmapMode) {
              MipmapMode[MipmapMode["NONE"] = 0] = "NONE";
              MipmapMode[MipmapMode["AUTO"] = 1] = "AUTO";
              MipmapMode[MipmapMode["BAKED_CONVOLUTION_MAP"] = 2] = "BAKED_CONVOLUTION_MAP";
            })(MipmapMode || (MipmapMode = {}));
            textureCubeProto.createNode = null;
            const TextureCube = exports("ao", jsb.TextureCube);
            TextureCube.Filter = TextureFilter;
            TextureCube.PixelFormat = PixelFormat;
            TextureCube.WrapMode = WrapMode;
            textureCubeProto._ctor = function () {
              jsb.SimpleTexture.prototype._ctor.apply(this, arguments);
              this._mipmaps = null;
              this._mipmapAtlas = null;
            };
            Object.defineProperty(textureCubeProto, 'mipmaps', {
              get() {
                return this._mipmaps;
              },
              set(value) {
                this._mipmaps = value;
                this.setMipmaps(value);
              }
            });
            Object.defineProperty(textureCubeProto, 'image', {
              get() {
                return this._mipmaps.length === 0 ? null : this._mipmaps[0];
              },
              set(value) {
                this.mipmaps = value ? [value] : [];
              }
            });
            const oldOnLoaded = textureCubeProto.onLoaded;
            textureCubeProto.onLoaded = function () {
              if (this._mipmapMode === MipmapMode.BAKED_CONVOLUTION_MAP) {
                this.setMipmapAtlasForJS(this._mipmapAtlas);
              } else {
                this.setMipmapsForJS(this._mipmaps);
              }
              oldOnLoaded.apply(this);
            };
            textureCubeProto._serialize = function (ctxForExporting) {
              return null;
            };
            textureCubeProto._deserialize = function (serializedData, handle) {
              const data = serializedData;
              jsb.TextureBase.prototype._deserialize.call(this, data.base, handle);
              this.isRGBE = data.rgbe;
              if (data.mipmapMode != undefined) {
                this._mipmapMode = data.mipmapMode;
              }
              if (this._mipmapMode === MipmapMode.BAKED_CONVOLUTION_MAP) {
                const mipmapAtlas = data.mipmapAtlas;
                const mipmapLayout = data.mipmapLayout;
                this._mipmapAtlas = {
                  atlas: {},
                  layout: mipmapLayout
                };
                this._mipmapAtlas.atlas = {
                  front: new jsb.ImageAsset(),
                  back: new jsb.ImageAsset(),
                  left: new jsb.ImageAsset(),
                  right: new jsb.ImageAsset(),
                  top: new jsb.ImageAsset(),
                  bottom: new jsb.ImageAsset()
                };
                if (mipmapAtlas) {
                  const imageAssetClassId = getClassId(jsb.ImageAsset);
                  handle.result.push(this._mipmapAtlas.atlas, `front`, mipmapAtlas.front, imageAssetClassId);
                  handle.result.push(this._mipmapAtlas.atlas, `back`, mipmapAtlas.back, imageAssetClassId);
                  handle.result.push(this._mipmapAtlas.atlas, `left`, mipmapAtlas.left, imageAssetClassId);
                  handle.result.push(this._mipmapAtlas.atlas, `right`, mipmapAtlas.right, imageAssetClassId);
                  handle.result.push(this._mipmapAtlas.atlas, `top`, mipmapAtlas.top, imageAssetClassId);
                  handle.result.push(this._mipmapAtlas.atlas, `bottom`, mipmapAtlas.bottom, imageAssetClassId);
                }
              } else {
                this._mipmaps = new Array(data.mipmaps.length);
                for (let i = 0; i < data.mipmaps.length; ++i) {
                  this._mipmaps[i] = {
                    front: new jsb.ImageAsset(),
                    back: new jsb.ImageAsset(),
                    left: new jsb.ImageAsset(),
                    right: new jsb.ImageAsset(),
                    top: new jsb.ImageAsset(),
                    bottom: new jsb.ImageAsset()
                  };
                  const mipmap = data.mipmaps[i];
                  const imageAssetClassId = getClassId(jsb.ImageAsset);
                  handle.result.push(this._mipmaps[i], `front`, mipmap.front, imageAssetClassId);
                  handle.result.push(this._mipmaps[i], `back`, mipmap.back, imageAssetClassId);
                  handle.result.push(this._mipmaps[i], `left`, mipmap.left, imageAssetClassId);
                  handle.result.push(this._mipmaps[i], `right`, mipmap.right, imageAssetClassId);
                  handle.result.push(this._mipmaps[i], `top`, mipmap.top, imageAssetClassId);
                  handle.result.push(this._mipmaps[i], `bottom`, mipmap.bottom, imageAssetClassId);
                }
              }
            };
            cclegacy.TextureCube = jsb.TextureCube;
            patch_cc_TextureCube({
              TextureCube,
              MipmapMode
            });

            const DEFAULT_WORLD_MIN_POS = exports("a5", new Vec3(-1024, -1024, -1024));
            const DEFAULT_WORLD_MAX_POS = exports("a6", new Vec3(1024.0, 1024.0, 1024.0));
            const DEFAULT_OCTREE_DEPTH = exports("a7", 8);
            const FogType = exports("a8", Enum({
              LINEAR: 0,
              EXP: 1,
              EXP_SQUARED: 2,
              LAYERED: 3
            }));
            const ShadowSize = exports("a9", Enum({
              Low_256x256: 256,
              Medium_512x512: 512,
              High_1024x1024: 1024,
              Ultra_2048x2048: 2048
            }));
            const ShadowType = exports("aa", Enum({
              Planar: 0,
              ShadowMap: 1
            }));
            const AmbientInfo = exports("ab", jsb.AmbientInfo);
            legacyCC.AmbientInfo = AmbientInfo;
            const SkyboxInfo = exports("ac", jsb.SkyboxInfo);
            legacyCC.SkyboxInfo = SkyboxInfo;
            const FogInfo = exports("ad", jsb.FogInfo);
            legacyCC.FogInfo = FogInfo;
            FogInfo.FogType = FogType;
            const ShadowsInfo = exports("ae", jsb.ShadowsInfo);
            legacyCC.ShadowsInfo = ShadowsInfo;
            const OctreeInfo = exports("af", jsb.OctreeInfo);
            legacyCC.OctreeInfo = OctreeInfo;
            const LightProbeInfo = exports("ag", jsb.LightProbeInfo);
            const SceneGlobals = exports("ah", jsb.SceneGlobals);
            legacyCC.SceneGlobals = SceneGlobals;
            const SkinInfo = exports("ai", jsb.SkinInfo);
            legacyCC.SkinInfo = SkinInfo;
            const PostSettingsInfo = exports("aj", jsb.PostSettingsInfo);
            legacyCC.PostSettingsInfo = PostSettingsInfo;
            (function () {
              const sceneGlobalsProto = SceneGlobals.prototype;
              sceneGlobalsProto._ctor = function () {
                this._ambientRef = this.getAmbientInfo();
                this._shadowsRef = this.getShadowsInfo();
                this._skyboxRef = this.getSkyboxInfo();
                this._fogRef = this.getFogInfo();
                this._octreeRef = this.getOctreeInfo();
                this._lightProbeRef = this.getLightProbeInfo();
                this._skinRef = this.getSkinInfo();
                this._postSettingsRef = this.getPostSettingsInfo();
              };
              Object.defineProperty(sceneGlobalsProto, 'ambient', {
                enumerable: true,
                configurable: true,
                get() {
                  return this._ambientRef;
                },
                set(v) {
                  this._ambientRef = v;
                  this.setAmbientInfo(v);
                }
              });
              Object.defineProperty(sceneGlobalsProto, 'shadows', {
                enumerable: true,
                configurable: true,
                get() {
                  return this._shadowsRef;
                },
                set(v) {
                  this._shadowsRef = v;
                  this.setShadowsInfo(v);
                }
              });
              Object.defineProperty(sceneGlobalsProto, '_skybox', {
                enumerable: true,
                configurable: true,
                get() {
                  return this._skyboxRef;
                },
                set(v) {
                  this._skyboxRef = v;
                  this.setSkyboxInfo(v);
                }
              });
              Object.defineProperty(sceneGlobalsProto, 'skybox', {
                enumerable: true,
                configurable: true,
                get() {
                  return this._skyboxRef;
                },
                set(v) {
                  this._skyboxRef = v;
                  this.setSkyboxInfo(v);
                }
              });
              Object.defineProperty(sceneGlobalsProto, 'fog', {
                enumerable: true,
                configurable: true,
                get() {
                  return this._fogRef;
                },
                set(v) {
                  this._fogRef = v;
                  this.setFogInfo(v);
                }
              });
              Object.defineProperty(sceneGlobalsProto, 'octree', {
                enumerable: true,
                configurable: true,
                get() {
                  return this._octreeRef;
                },
                set(v) {
                  this._octreeRef = v;
                  this.setOctreeInfo(v);
                }
              });
              Object.defineProperty(sceneGlobalsProto, 'lightProbeInfo', {
                enumerable: true,
                configurable: true,
                get() {
                  return this._lightProbeRef;
                },
                set(v) {
                  this._lightProbeRef = v;
                  this.setLightProbeInfo(v);
                }
              });
              Object.defineProperty(sceneGlobalsProto, 'skin', {
                enumerable: true,
                configurable: true,
                get() {
                  return this._skinRef;
                },
                set(v) {
                  this._skinRef = v;
                  this.setSkinInfo(v);
                }
              });
              Object.defineProperty(sceneGlobalsProto, 'postSettings', {
                enumerable: true,
                configurable: true,
                get() {
                  return this._postSettingsRef;
                },
                set(v) {
                  this._postSettingsRef = v;
                  this.setPostSettingsInfo(v);
                }
              });
            })();
            patch_cc_SceneGlobals({
              SceneGlobals,
              AmbientInfo,
              SkyboxInfo,
              FogInfo,
              ShadowsInfo,
              LightProbeInfo,
              OctreeInfo,
              SkinInfo,
              PostSettingsInfo
            });
            patch_cc_OctreeInfo({
              OctreeInfo,
              CCInteger,
              Vec3,
              DEFAULT_WORLD_MAX_POS,
              DEFAULT_WORLD_MIN_POS,
              DEFAULT_OCTREE_DEPTH
            });
            patch_cc_ShadowsInfo({
              ShadowsInfo,
              ShadowType,
              CCFloat,
              CCInteger,
              ShadowSize,
              Vec3,
              Color,
              Vec2
            });
            patch_cc_FogInfo({
              FogInfo,
              FogType,
              CCFloat,
              Color
            });
            patch_cc_SkyboxInfo({
              SkyboxInfo,
              EnvironmentLightingType,
              TextureCube,
              CCFloat,
              Material
            });
            patch_cc_AmbientInfo({
              AmbientInfo,
              Vec4,
              Ambient,
              CCFloat,
              legacyCC
            });
            patch_cc_LightProbeInfo({
              LightProbeInfo,
              CCFloat,
              CCInteger
            });
            patch_cc_SkinInfo({
              SkinInfo,
              CCFloat
            });
            patch_cc_PostSettingsInfo({
              PostSettingsInfo,
              ToneMappingType
            });

            deprecateModuleExportedName({
              SystemEventType: {
                newName: 'Input.EventType',
                since: '3.3.0',
                removed: false
              }
            });

            deprecateModuleExportedName({
              SystemEvent: {
                newName: 'Input',
                since: '3.4.0',
                removed: false
              },
              systemEvent: {
                newName: 'input',
                since: '3.4.0',
                removed: false
              }
            });

            class AccelerometerInputSource {
              constructor() {
                this._intervalInSeconds = 0.2;
                this._intervalId = undefined;
                this._isEnabled = false;
                this._eventTarget = new EventTarget();
                this._didAccelerateFunc = this._didAccelerate.bind(this);
              }
              _didAccelerate() {
                const deviceMotionValue = jsb.device.getDeviceMotionValue();
                let x = deviceMotionValue[3] * 0.1;
                let y = deviceMotionValue[4] * 0.1;
                const z = deviceMotionValue[5] * 0.1;
                const orientation = screenAdapter.orientation;
                const tmpX = x;
                if (orientation === Orientation.LANDSCAPE_RIGHT) {
                  x = -y;
                  y = tmpX;
                } else if (orientation === Orientation.LANDSCAPE_LEFT) {
                  x = y;
                  y = -tmpX;
                } else if (orientation === Orientation.PORTRAIT_UPSIDE_DOWN) {
                  x = -x;
                  y = -y;
                }
                if (systemInfo.os === OS.ANDROID || systemInfo.os === OS.OHOS || systemInfo.os === OS.OPENHARMONY) {
                  x = -x;
                  y = -y;
                }
                const timestamp = performance.now();
                const acceleration = new Acceleration(x, y, z, timestamp);
                const eventAcceleration = new EventAcceleration(acceleration);
                this._eventTarget.emit(InputEventType.DEVICEMOTION, eventAcceleration);
              }
              start() {
                if (this._intervalId) {
                  clearInterval(this._intervalId);
                }
                this._intervalId = setInterval(this._didAccelerateFunc, this._intervalInSeconds * 1000);
                jsb.device.setAccelerometerInterval(this._intervalInSeconds);
                jsb.device.setAccelerometerEnabled(true);
                this._isEnabled = true;
              }
              stop() {
                if (this._intervalId) {
                  clearInterval(this._intervalId);
                  this._intervalId = undefined;
                }
                jsb.device.setAccelerometerEnabled(false);
                this._isEnabled = false;
              }
              setInterval(intervalInMileseconds) {
                this._intervalInSeconds = intervalInMileseconds / 1000;
                jsb.device.setAccelerometerInterval(this._intervalInSeconds);
                if (this._isEnabled) {
                  jsb.device.setAccelerometerEnabled(false);
                  jsb.device.setAccelerometerEnabled(true);
                }
              }
              on(eventType, callback, target) {
                this._eventTarget.on(eventType, callback, target);
              }
            }

            class InputSource {}
            class InputSourceAxis1D extends InputSource {
              getValue() {
                throw new Error('Method not implemented.');
              }
            }
            class InputSourceAxis2D extends InputSource {
              getValue() {
                throw new Error('Method not implemented.');
              }
            }
            class InputSourceAxis3D extends InputSource {
              getValue() {
                throw new Error('Method not implemented.');
              }
            }
            class InputSourceQuat extends InputSource {
              getValue() {
                throw new Error('Method not implemented.');
              }
            }
            class CompositeInputSourceAxis1D extends InputSourceAxis1D {
              constructor(options) {
                super();
                this.positive = options.positive;
                this.negative = options.negative;
              }
              getValue() {
                const positiveValue = this.positive.getValue();
                const negativeValue = this.negative.getValue();
                if (Math.abs(positiveValue) > Math.abs(negativeValue)) {
                  return positiveValue;
                }
                return -negativeValue;
              }
            }
            class CompositeInputSourceAxis2D extends InputSourceAxis2D {
              constructor(options) {
                super();
                this.up = options.up;
                this.down = options.down;
                this.left = options.left;
                this.right = options.right;
                this.xAxis = new CompositeInputSourceAxis1D({
                  positive: this.right,
                  negative: this.left
                });
                this.yAxis = new CompositeInputSourceAxis1D({
                  positive: this.up,
                  negative: this.down
                });
              }
              getValue() {
                return new Vec2(this.xAxis.getValue(), this.yAxis.getValue());
              }
            }
            class InputSourceButton extends InputSourceAxis1D {
              getValue() {
                return super.getValue();
              }
            }
            class InputSourceDpad extends CompositeInputSourceAxis2D {}
            class InputSourceStick extends CompositeInputSourceAxis2D {}
            class InputSourceOrientation extends InputSourceQuat {
              getValue() {
                return super.getValue();
              }
            }
            class InputSourcePosition extends InputSourceAxis3D {
              getValue() {
                return super.getValue();
              }
            }
            class InputSourceTouch extends InputSourceAxis1D {
              getValue() {
                return super.getValue();
              }
            }

            var Button$1;
            (function (Button) {
              Button[Button["BUTTON_SOUTH"] = 0] = "BUTTON_SOUTH";
              Button[Button["BUTTON_EAST"] = 1] = "BUTTON_EAST";
              Button[Button["BUTTON_WEST"] = 2] = "BUTTON_WEST";
              Button[Button["BUTTON_NORTH"] = 3] = "BUTTON_NORTH";
              Button[Button["NS_MINUS"] = 4] = "NS_MINUS";
              Button[Button["NS_PLUS"] = 5] = "NS_PLUS";
              Button[Button["BUTTON_L1"] = 6] = "BUTTON_L1";
              Button[Button["BUTTON_L2"] = 7] = "BUTTON_L2";
              Button[Button["BUTTON_L3"] = 8] = "BUTTON_L3";
              Button[Button["BUTTON_R1"] = 9] = "BUTTON_R1";
              Button[Button["BUTTON_R2"] = 10] = "BUTTON_R2";
              Button[Button["BUTTON_R3"] = 11] = "BUTTON_R3";
              Button[Button["DPAD_UP"] = 12] = "DPAD_UP";
              Button[Button["DPAD_DOWN"] = 13] = "DPAD_DOWN";
              Button[Button["DPAD_LEFT"] = 14] = "DPAD_LEFT";
              Button[Button["DPAD_RIGHT"] = 15] = "DPAD_RIGHT";
              Button[Button["LEFT_STICK_UP"] = 16] = "LEFT_STICK_UP";
              Button[Button["LEFT_STICK_DOWN"] = 17] = "LEFT_STICK_DOWN";
              Button[Button["LEFT_STICK_LEFT"] = 18] = "LEFT_STICK_LEFT";
              Button[Button["LEFT_STICK_RIGHT"] = 19] = "LEFT_STICK_RIGHT";
              Button[Button["RIGHT_STICK_UP"] = 20] = "RIGHT_STICK_UP";
              Button[Button["RIGHT_STICK_DOWN"] = 21] = "RIGHT_STICK_DOWN";
              Button[Button["RIGHT_STICK_LEFT"] = 22] = "RIGHT_STICK_LEFT";
              Button[Button["RIGHT_STICK_RIGHT"] = 23] = "RIGHT_STICK_RIGHT";
              Button[Button["ROKID_MENU"] = 24] = "ROKID_MENU";
              Button[Button["ROKID_START"] = 25] = "ROKID_START";
            })(Button$1 || (Button$1 = {}));
            const _nativeButtonMap$1 = {
              1: Button$1.BUTTON_EAST,
              2: Button$1.BUTTON_SOUTH,
              3: Button$1.BUTTON_NORTH,
              4: Button$1.BUTTON_WEST,
              5: Button$1.BUTTON_L1,
              6: Button$1.BUTTON_R1,
              7: Button$1.NS_MINUS,
              8: Button$1.NS_PLUS,
              9: Button$1.BUTTON_L3,
              10: Button$1.BUTTON_R3,
              11: Button$1.ROKID_MENU,
              12: Button$1.ROKID_START
            };
            class GamepadInputDevice {
              get buttonNorth() {
                return this._buttonNorth;
              }
              get buttonEast() {
                return this._buttonEast;
              }
              get buttonWest() {
                return this._buttonWest;
              }
              get buttonSouth() {
                return this._buttonSouth;
              }
              get buttonL1() {
                return this._buttonL1;
              }
              get buttonL2() {
                return this._buttonL2;
              }
              get buttonL3() {
                return this._buttonL3;
              }
              get buttonR1() {
                return this._buttonR1;
              }
              get buttonR2() {
                return this._buttonR2;
              }
              get buttonR3() {
                return this._buttonR3;
              }
              get buttonShare() {
                return this._buttonShare;
              }
              get buttonOptions() {
                return this._buttonOptions;
              }
              get dpad() {
                return this._dpad;
              }
              get leftStick() {
                return this._leftStick;
              }
              get rightStick() {
                return this._rightStick;
              }
              get buttonStart() {
                return this._buttonStart;
              }
              get gripLeft() {
                return this._gripLeft;
              }
              get gripRight() {
                return this._gripRight;
              }
              get handLeftPosition() {
                return this._handLeftPosition;
              }
              get handLeftOrientation() {
                return this._handLeftOrientation;
              }
              get handRightPosition() {
                return this._handRightPosition;
              }
              get handRightOrientation() {
                return this._handRightOrientation;
              }
              get aimLeftPosition() {
                return this._aimLeftPosition;
              }
              get aimLeftOrientation() {
                return this._aimLeftOrientation;
              }
              get aimRightPosition() {
                return this._aimRightPosition;
              }
              get aimRightOrientation() {
                return this._aimRightOrientation;
              }
              get deviceId() {
                return this._deviceId;
              }
              get connected() {
                return this._connected;
              }
              constructor(deviceId) {
                this._deviceId = -1;
                this._connected = false;
                this._nativeButtonState = {
                  [Button$1.BUTTON_SOUTH]: 0,
                  [Button$1.BUTTON_EAST]: 0,
                  [Button$1.BUTTON_WEST]: 0,
                  [Button$1.BUTTON_NORTH]: 0,
                  [Button$1.NS_MINUS]: 0,
                  [Button$1.NS_PLUS]: 0,
                  [Button$1.BUTTON_L1]: 0,
                  [Button$1.BUTTON_L2]: 0,
                  [Button$1.BUTTON_L3]: 0,
                  [Button$1.BUTTON_R1]: 0,
                  [Button$1.BUTTON_R2]: 0,
                  [Button$1.BUTTON_R3]: 0,
                  [Button$1.DPAD_UP]: 0,
                  [Button$1.DPAD_DOWN]: 0,
                  [Button$1.DPAD_LEFT]: 0,
                  [Button$1.DPAD_RIGHT]: 0,
                  [Button$1.LEFT_STICK_UP]: 0,
                  [Button$1.LEFT_STICK_DOWN]: 0,
                  [Button$1.LEFT_STICK_LEFT]: 0,
                  [Button$1.LEFT_STICK_RIGHT]: 0,
                  [Button$1.RIGHT_STICK_UP]: 0,
                  [Button$1.RIGHT_STICK_DOWN]: 0,
                  [Button$1.RIGHT_STICK_LEFT]: 0,
                  [Button$1.RIGHT_STICK_RIGHT]: 0,
                  [Button$1.ROKID_MENU]: 0,
                  [Button$1.ROKID_START]: 0
                };
                this._deviceId = deviceId;
                this._initInputSource();
              }
              static _init() {
                if (!systemInfo.hasFeature(Feature.EVENT_GAMEPAD)) {
                  return;
                }
                GamepadInputDevice._registerEvent();
              }
              static _on(eventType, cb, target) {
                GamepadInputDevice._eventTarget.on(eventType, cb, target);
              }
              static _removeInputDevice(id) {
                const removeIndex = GamepadInputDevice.all.findIndex(device => device.deviceId === id);
                if (removeIndex === -1) {
                  return;
                }
                fastRemoveAt$1(GamepadInputDevice.all, removeIndex);
              }
              static _getInputDevice(id) {
                return GamepadInputDevice.all.find(device => device.deviceId === id);
              }
              static _createInputDevice(id, connected) {
                const device = new GamepadInputDevice(id);
                device._connected = connected;
                GamepadInputDevice.all.push(device);
                return device;
              }
              static _getOrCreateInputDevice(id, connected) {
                let device = GamepadInputDevice._getInputDevice(id);
                if (!device) {
                  device = GamepadInputDevice._createInputDevice(id, connected);
                }
                device._connected = connected;
                return device;
              }
              static _registerEvent() {
                jsb.onControllerInput = infoList => {
                  for (let i = 0; i < infoList.length; ++i) {
                    const info = infoList[i];
                    const device = GamepadInputDevice._getOrCreateInputDevice(info.id, true);
                    device._updateNativeButtonState(info);
                    GamepadInputDevice._eventTarget.emit(InputEventType.GAMEPAD_INPUT, new EventGamepad(InputEventType.GAMEPAD_INPUT, device));
                  }
                };
                jsb.onControllerChange = controllerIds => {
                  for (let i = 0; i < controllerIds.length; ++i) {
                    const id = controllerIds[i];
                    let device = GamepadInputDevice._getInputDevice(id);
                    if (!device) {
                      device = GamepadInputDevice._createInputDevice(id, true);
                      GamepadInputDevice._eventTarget.emit(InputEventType.GAMEPAD_CHANGE, new EventGamepad(InputEventType.GAMEPAD_CHANGE, device));
                    }
                  }
                  const allDevices = GamepadInputDevice.all;
                  for (let i = 0; i < allDevices.length; ++i) {
                    const device = allDevices[i];
                    if (!controllerIds.includes(device.deviceId)) {
                      GamepadInputDevice._removeInputDevice(device.deviceId);
                      device._connected = false;
                      GamepadInputDevice._eventTarget.emit(InputEventType.GAMEPAD_CHANGE, new EventGamepad(InputEventType.GAMEPAD_CHANGE, device));
                    }
                  }
                };
              }
              _axisToButtons(axisValue) {
                const value = Math.abs(axisValue);
                if (axisValue > 0) {
                  return {
                    negative: 0,
                    positive: value
                  };
                } else if (axisValue < 0) {
                  return {
                    negative: value,
                    positive: 0
                  };
                } else {
                  return {
                    negative: 0,
                    positive: 0
                  };
                }
              }
              _updateNativeButtonState(info) {
                const {
                  buttonInfoList,
                  axisInfoList
                } = info;
                for (let i = 0; i < buttonInfoList.length; ++i) {
                  const buttonInfo = buttonInfoList[i];
                  const button = _nativeButtonMap$1[buttonInfo.code];
                  this._nativeButtonState[button] = buttonInfo.isPressed ? 1 : 0;
                }
                for (let i = 0; i < axisInfoList.length; ++i) {
                  const axisInfo = axisInfoList[i];
                  const {
                    code,
                    value
                  } = axisInfo;
                  let negativeButton;
                  let positiveButton;
                  let axisValue;
                  switch (code) {
                    case 1:
                      negativeButton = Button$1.DPAD_LEFT;
                      positiveButton = Button$1.DPAD_RIGHT;
                      axisValue = this._axisToButtons(value);
                      break;
                    case 2:
                      negativeButton = Button$1.DPAD_DOWN;
                      positiveButton = Button$1.DPAD_UP;
                      axisValue = this._axisToButtons(value);
                      break;
                    case 3:
                      negativeButton = Button$1.LEFT_STICK_LEFT;
                      positiveButton = Button$1.LEFT_STICK_RIGHT;
                      axisValue = this._axisToButtons(value);
                      break;
                    case 4:
                      negativeButton = Button$1.LEFT_STICK_DOWN;
                      positiveButton = Button$1.LEFT_STICK_UP;
                      axisValue = this._axisToButtons(value);
                      break;
                    case 5:
                      negativeButton = Button$1.RIGHT_STICK_LEFT;
                      positiveButton = Button$1.RIGHT_STICK_RIGHT;
                      axisValue = this._axisToButtons(value);
                      break;
                    case 6:
                      negativeButton = Button$1.RIGHT_STICK_DOWN;
                      positiveButton = Button$1.RIGHT_STICK_UP;
                      axisValue = this._axisToButtons(value);
                      break;
                    default:
                      if (code === 7) {
                        this._nativeButtonState[Button$1.BUTTON_L2] = value;
                      } else if (code === 8) {
                        this._nativeButtonState[Button$1.BUTTON_R2] = value;
                      }
                      break;
                  }
                  if (negativeButton && positiveButton && axisValue) {
                    this._nativeButtonState[negativeButton] = axisValue.negative;
                    this._nativeButtonState[positiveButton] = axisValue.positive;
                  }
                }
              }
              _initInputSource() {
                this._buttonNorth = new InputSourceButton();
                this._buttonNorth.getValue = () => this._nativeButtonState[Button$1.BUTTON_NORTH];
                this._buttonEast = new InputSourceButton();
                this._buttonEast.getValue = () => this._nativeButtonState[Button$1.BUTTON_EAST];
                this._buttonWest = new InputSourceButton();
                this._buttonWest.getValue = () => this._nativeButtonState[Button$1.BUTTON_WEST];
                this._buttonSouth = new InputSourceButton();
                this._buttonSouth.getValue = () => this._nativeButtonState[Button$1.BUTTON_SOUTH];
                this._buttonL1 = new InputSourceButton();
                this._buttonL1.getValue = () => this._nativeButtonState[Button$1.BUTTON_L1];
                this._buttonL2 = new InputSourceButton();
                this._buttonL2.getValue = () => this._nativeButtonState[Button$1.BUTTON_L2];
                this._buttonL3 = new InputSourceButton();
                this._buttonL3.getValue = () => this._nativeButtonState[Button$1.BUTTON_L3];
                this._buttonR1 = new InputSourceButton();
                this._buttonR1.getValue = () => this._nativeButtonState[Button$1.BUTTON_R1];
                this._buttonR2 = new InputSourceButton();
                this._buttonR2.getValue = () => this._nativeButtonState[Button$1.BUTTON_R2];
                this._buttonR3 = new InputSourceButton();
                this._buttonR3.getValue = () => this._nativeButtonState[Button$1.BUTTON_R3];
                this._buttonShare = new InputSourceButton();
                this._buttonShare.getValue = () => this._nativeButtonState[Button$1.NS_MINUS];
                this._buttonOptions = new InputSourceButton();
                this._buttonOptions.getValue = () => this._nativeButtonState[Button$1.NS_PLUS] || this._nativeButtonState[Button$1.ROKID_MENU];
                const dpadUp = new InputSourceButton();
                dpadUp.getValue = () => this._nativeButtonState[Button$1.DPAD_UP];
                const dpadDown = new InputSourceButton();
                dpadDown.getValue = () => this._nativeButtonState[Button$1.DPAD_DOWN];
                const dpadLeft = new InputSourceButton();
                dpadLeft.getValue = () => this._nativeButtonState[Button$1.DPAD_LEFT];
                const dpadRight = new InputSourceButton();
                dpadRight.getValue = () => this._nativeButtonState[Button$1.DPAD_RIGHT];
                this._dpad = new InputSourceDpad({
                  up: dpadUp,
                  down: dpadDown,
                  left: dpadLeft,
                  right: dpadRight
                });
                const leftStickUp = new InputSourceButton();
                leftStickUp.getValue = () => this._nativeButtonState[Button$1.LEFT_STICK_UP];
                const leftStickDown = new InputSourceButton();
                leftStickDown.getValue = () => this._nativeButtonState[Button$1.LEFT_STICK_DOWN];
                const leftStickLeft = new InputSourceButton();
                leftStickLeft.getValue = () => this._nativeButtonState[Button$1.LEFT_STICK_LEFT];
                const leftStickRight = new InputSourceButton();
                leftStickRight.getValue = () => this._nativeButtonState[Button$1.LEFT_STICK_RIGHT];
                this._leftStick = new InputSourceStick({
                  up: leftStickUp,
                  down: leftStickDown,
                  left: leftStickLeft,
                  right: leftStickRight
                });
                const rightStickUp = new InputSourceButton();
                rightStickUp.getValue = () => this._nativeButtonState[Button$1.RIGHT_STICK_UP];
                const rightStickDown = new InputSourceButton();
                rightStickDown.getValue = () => this._nativeButtonState[Button$1.RIGHT_STICK_DOWN];
                const rightStickLeft = new InputSourceButton();
                rightStickLeft.getValue = () => this._nativeButtonState[Button$1.RIGHT_STICK_LEFT];
                const rightStickRight = new InputSourceButton();
                rightStickRight.getValue = () => this._nativeButtonState[Button$1.RIGHT_STICK_RIGHT];
                this._rightStick = new InputSourceStick({
                  up: rightStickUp,
                  down: rightStickDown,
                  left: rightStickLeft,
                  right: rightStickRight
                });
                this._buttonStart = new InputSourceButton();
                this._buttonStart.getValue = () => this._nativeButtonState[Button$1.ROKID_START];
                this._gripLeft = new InputSourceButton();
                this._gripLeft.getValue = () => 0;
                this._gripRight = new InputSourceButton();
                this._gripRight.getValue = () => 0;
                this._handLeftPosition = new InputSourcePosition();
                this._handLeftPosition.getValue = () => Vec3.ZERO;
                this._handLeftOrientation = new InputSourceOrientation();
                this._handLeftOrientation.getValue = () => Quat.IDENTITY;
                this._handRightPosition = new InputSourcePosition();
                this._handRightPosition.getValue = () => Vec3.ZERO;
                this._handRightOrientation = new InputSourceOrientation();
                this._handRightOrientation.getValue = () => Quat.IDENTITY;
                this._aimLeftPosition = new InputSourcePosition();
                this._aimLeftPosition.getValue = () => Vec3.ZERO;
                this._aimLeftOrientation = new InputSourceOrientation();
                this._aimLeftOrientation.getValue = () => Quat.IDENTITY;
                this._aimRightPosition = new InputSourcePosition();
                this._aimRightPosition.getValue = () => Vec3.ZERO;
                this._aimRightOrientation = new InputSourceOrientation();
                this._aimRightOrientation.getValue = () => Quat.IDENTITY;
              }
            }
            GamepadInputDevice.all = [];
            GamepadInputDevice.xr = null;
            GamepadInputDevice._eventTarget = new EventTarget();

            var Button;
            (function (Button) {
              Button[Button["BUTTON_EAST"] = 0] = "BUTTON_EAST";
              Button[Button["BUTTON_SOUTH"] = 1] = "BUTTON_SOUTH";
              Button[Button["BUTTON_WEST"] = 2] = "BUTTON_WEST";
              Button[Button["BUTTON_NORTH"] = 3] = "BUTTON_NORTH";
              Button[Button["BUTTON_TRIGGER_LEFT"] = 4] = "BUTTON_TRIGGER_LEFT";
              Button[Button["BUTTON_TRIGGER_RIGHT"] = 5] = "BUTTON_TRIGGER_RIGHT";
              Button[Button["TRIGGER_LEFT"] = 6] = "TRIGGER_LEFT";
              Button[Button["TRIGGER_RIGHT"] = 7] = "TRIGGER_RIGHT";
              Button[Button["GRIP_LEFT"] = 8] = "GRIP_LEFT";
              Button[Button["GRIP_RIGHT"] = 9] = "GRIP_RIGHT";
              Button[Button["BUTTON_LEFT_STICK"] = 10] = "BUTTON_LEFT_STICK";
              Button[Button["LEFT_STICK_UP"] = 11] = "LEFT_STICK_UP";
              Button[Button["LEFT_STICK_DOWN"] = 12] = "LEFT_STICK_DOWN";
              Button[Button["LEFT_STICK_LEFT"] = 13] = "LEFT_STICK_LEFT";
              Button[Button["LEFT_STICK_RIGHT"] = 14] = "LEFT_STICK_RIGHT";
              Button[Button["BUTTON_RIGHT_STICK"] = 15] = "BUTTON_RIGHT_STICK";
              Button[Button["RIGHT_STICK_UP"] = 16] = "RIGHT_STICK_UP";
              Button[Button["RIGHT_STICK_DOWN"] = 17] = "RIGHT_STICK_DOWN";
              Button[Button["RIGHT_STICK_LEFT"] = 18] = "RIGHT_STICK_LEFT";
              Button[Button["RIGHT_STICK_RIGHT"] = 19] = "RIGHT_STICK_RIGHT";
              Button[Button["ROKID_MENU"] = 20] = "ROKID_MENU";
              Button[Button["ROKID_START"] = 21] = "ROKID_START";
            })(Button || (Button = {}));
            var Pose$2;
            (function (Pose) {
              Pose[Pose["HAND_LEFT"] = 0] = "HAND_LEFT";
              Pose[Pose["HAND_RIGHT"] = 1] = "HAND_RIGHT";
              Pose[Pose["AIM_LEFT"] = 2] = "AIM_LEFT";
              Pose[Pose["AIM_RIGHT"] = 3] = "AIM_RIGHT";
            })(Pose$2 || (Pose$2 = {}));
            var StickKeyCode;
            (function (StickKeyCode) {
              StickKeyCode[StickKeyCode["UNDEFINE"] = 0] = "UNDEFINE";
              StickKeyCode[StickKeyCode["A"] = 1] = "A";
              StickKeyCode[StickKeyCode["B"] = 2] = "B";
              StickKeyCode[StickKeyCode["X"] = 3] = "X";
              StickKeyCode[StickKeyCode["Y"] = 4] = "Y";
              StickKeyCode[StickKeyCode["L1"] = 5] = "L1";
              StickKeyCode[StickKeyCode["R1"] = 6] = "R1";
              StickKeyCode[StickKeyCode["MINUS"] = 7] = "MINUS";
              StickKeyCode[StickKeyCode["PLUS"] = 8] = "PLUS";
              StickKeyCode[StickKeyCode["L3"] = 9] = "L3";
              StickKeyCode[StickKeyCode["R3"] = 10] = "R3";
              StickKeyCode[StickKeyCode["MENU"] = 11] = "MENU";
              StickKeyCode[StickKeyCode["START"] = 12] = "START";
              StickKeyCode[StickKeyCode["TRIGGER_LEFT"] = 13] = "TRIGGER_LEFT";
              StickKeyCode[StickKeyCode["TRIGGER_RIGHT"] = 14] = "TRIGGER_RIGHT";
            })(StickKeyCode || (StickKeyCode = {}));
            var StickAxisCode;
            (function (StickAxisCode) {
              StickAxisCode[StickAxisCode["UNDEFINE"] = 0] = "UNDEFINE";
              StickAxisCode[StickAxisCode["X"] = 1] = "X";
              StickAxisCode[StickAxisCode["Y"] = 2] = "Y";
              StickAxisCode[StickAxisCode["LEFT_STICK_X"] = 3] = "LEFT_STICK_X";
              StickAxisCode[StickAxisCode["LEFT_STICK_Y"] = 4] = "LEFT_STICK_Y";
              StickAxisCode[StickAxisCode["RIGHT_STICK_X"] = 5] = "RIGHT_STICK_X";
              StickAxisCode[StickAxisCode["RIGHT_STICK_Y"] = 6] = "RIGHT_STICK_Y";
              StickAxisCode[StickAxisCode["L2"] = 7] = "L2";
              StickAxisCode[StickAxisCode["R2"] = 8] = "R2";
              StickAxisCode[StickAxisCode["LEFT_GRIP"] = 9] = "LEFT_GRIP";
              StickAxisCode[StickAxisCode["RIGHT_GRIP"] = 10] = "RIGHT_GRIP";
            })(StickAxisCode || (StickAxisCode = {}));
            var StickTouchCode;
            (function (StickTouchCode) {
              StickTouchCode[StickTouchCode["UNDEFINE"] = 0] = "UNDEFINE";
              StickTouchCode[StickTouchCode["A"] = 1] = "A";
              StickTouchCode[StickTouchCode["B"] = 2] = "B";
              StickTouchCode[StickTouchCode["X"] = 3] = "X";
              StickTouchCode[StickTouchCode["Y"] = 4] = "Y";
              StickTouchCode[StickTouchCode["LEFT_TRIGGER"] = 5] = "LEFT_TRIGGER";
              StickTouchCode[StickTouchCode["RIGHT_TRIGGER"] = 6] = "RIGHT_TRIGGER";
              StickTouchCode[StickTouchCode["LEFT_THUMBSTICK"] = 7] = "LEFT_THUMBSTICK";
              StickTouchCode[StickTouchCode["RIGHT_THUMBSTICK"] = 8] = "RIGHT_THUMBSTICK";
            })(StickTouchCode || (StickTouchCode = {}));
            const _nativeButtonMap = {
              1: Button.BUTTON_EAST,
              2: Button.BUTTON_SOUTH,
              3: Button.BUTTON_NORTH,
              4: Button.BUTTON_WEST,
              9: Button.BUTTON_LEFT_STICK,
              10: Button.BUTTON_RIGHT_STICK,
              11: Button.ROKID_MENU,
              12: Button.ROKID_START,
              13: Button.BUTTON_TRIGGER_LEFT,
              14: Button.BUTTON_TRIGGER_RIGHT
            };
            class HandleInputDevice {
              get buttonNorth() {
                return this._buttonNorth;
              }
              get buttonEast() {
                return this._buttonEast;
              }
              get buttonWest() {
                return this._buttonWest;
              }
              get buttonSouth() {
                return this._buttonSouth;
              }
              get buttonTriggerLeft() {
                return this._buttonTriggerLeft;
              }
              get buttonTriggerRight() {
                return this._buttonTriggerRight;
              }
              get triggerLeft() {
                return this._triggerLeft;
              }
              get triggerRight() {
                return this._triggerRight;
              }
              get gripLeft() {
                return this._gripLeft;
              }
              get gripRight() {
                return this._gripRight;
              }
              get leftStick() {
                return this._leftStick;
              }
              get rightStick() {
                return this._rightStick;
              }
              get buttonLeftStick() {
                return this._buttonLeftStick;
              }
              get buttonRightStick() {
                return this._buttonRightStick;
              }
              get buttonOptions() {
                return this._buttonOptions;
              }
              get buttonStart() {
                return this._buttonStart;
              }
              get handLeftPosition() {
                return this._handLeftPosition;
              }
              get handLeftOrientation() {
                return this._handLeftOrientation;
              }
              get handRightPosition() {
                return this._handRightPosition;
              }
              get handRightOrientation() {
                return this._handRightOrientation;
              }
              get aimLeftPosition() {
                return this._aimLeftPosition;
              }
              get aimLeftOrientation() {
                return this._aimLeftOrientation;
              }
              get aimRightPosition() {
                return this._aimRightPosition;
              }
              get aimRightOrientation() {
                return this._aimRightOrientation;
              }
              get touchButtonA() {
                return this._touchButtonA;
              }
              get touchButtonB() {
                return this._touchButtonB;
              }
              get touchButtonX() {
                return this._touchButtonX;
              }
              get touchButtonY() {
                return this._touchButtonY;
              }
              get touchButtonTriggerLeft() {
                return this._touchButtonTriggerLeft;
              }
              get touchButtonTriggerRight() {
                return this._touchButtonTriggerRight;
              }
              get touchButtonThumbStickLeft() {
                return this._touchButtonThumbStickLeft;
              }
              get touchButtonThumbStickRight() {
                return this._touchButtonThumbStickRight;
              }
              constructor() {
                this._eventTarget = new EventTarget();
                this._nativeButtonState = {
                  [Button.BUTTON_SOUTH]: 0,
                  [Button.BUTTON_EAST]: 0,
                  [Button.BUTTON_WEST]: 0,
                  [Button.BUTTON_NORTH]: 0,
                  [Button.BUTTON_TRIGGER_LEFT]: 0,
                  [Button.BUTTON_TRIGGER_RIGHT]: 0,
                  [Button.TRIGGER_LEFT]: 0,
                  [Button.TRIGGER_RIGHT]: 0,
                  [Button.GRIP_LEFT]: 0,
                  [Button.GRIP_RIGHT]: 0,
                  [Button.LEFT_STICK_UP]: 0,
                  [Button.LEFT_STICK_DOWN]: 0,
                  [Button.LEFT_STICK_LEFT]: 0,
                  [Button.LEFT_STICK_RIGHT]: 0,
                  [Button.RIGHT_STICK_UP]: 0,
                  [Button.RIGHT_STICK_DOWN]: 0,
                  [Button.RIGHT_STICK_LEFT]: 0,
                  [Button.RIGHT_STICK_RIGHT]: 0,
                  [Button.BUTTON_LEFT_STICK]: 0,
                  [Button.BUTTON_RIGHT_STICK]: 0,
                  [Button.ROKID_MENU]: 0,
                  [Button.ROKID_START]: 0
                };
                this._nativeTouchState = {
                  [StickTouchCode.UNDEFINE]: 0,
                  [StickTouchCode.A]: 0,
                  [StickTouchCode.B]: 0,
                  [StickTouchCode.X]: 0,
                  [StickTouchCode.Y]: 0,
                  [StickTouchCode.LEFT_TRIGGER]: 0,
                  [StickTouchCode.RIGHT_TRIGGER]: 0,
                  [StickTouchCode.LEFT_THUMBSTICK]: 0,
                  [StickTouchCode.RIGHT_THUMBSTICK]: 0
                };
                this._nativePoseState = {
                  [Pose$2.HAND_LEFT]: {
                    position: Vec3.ZERO,
                    orientation: Quat.IDENTITY
                  },
                  [Pose$2.HAND_RIGHT]: {
                    position: Vec3.ZERO,
                    orientation: Quat.IDENTITY
                  },
                  [Pose$2.AIM_LEFT]: {
                    position: Vec3.ZERO,
                    orientation: Quat.IDENTITY
                  },
                  [Pose$2.AIM_RIGHT]: {
                    position: Vec3.ZERO,
                    orientation: Quat.IDENTITY
                  }
                };
                this._initInputSource();
                this._registerEvent();
              }
              _registerEvent() {
                jsb.onHandleInput = infoList => {
                  for (let i = 0; i < infoList.length; ++i) {
                    const info = infoList[i];
                    this._updateNativeButtonState(info);
                    this._eventTarget.emit(InputEventType.HANDLE_INPUT, new EventHandle(InputEventType.HANDLE_INPUT, this));
                  }
                };
                jsb.onHandlePoseInput = infoList => {
                  for (let i = 0; i < infoList.length; ++i) {
                    const info = infoList[i];
                    this._updateNativePoseState(info);
                  }
                  this._eventTarget.emit(InputEventType.HANDLE_POSE_INPUT, new EventHandle(InputEventType.HANDLE_POSE_INPUT, this));
                };
              }
              _on(eventType, callback, target) {
                this._eventTarget.on(eventType, callback, target);
              }
              _axisToButtons(axisValue) {
                const value = Math.abs(axisValue);
                if (axisValue > 0) {
                  return {
                    negative: 0,
                    positive: value
                  };
                } else if (axisValue < 0) {
                  return {
                    negative: value,
                    positive: 0
                  };
                } else {
                  return {
                    negative: 0,
                    positive: 0
                  };
                }
              }
              _updateNativeButtonState(info) {
                const {
                  buttonInfoList,
                  axisInfoList,
                  touchInfoList
                } = info;
                for (let i = 0; i < buttonInfoList.length; ++i) {
                  const buttonInfo = buttonInfoList[i];
                  const button = _nativeButtonMap[buttonInfo.code];
                  this._nativeButtonState[button] = buttonInfo.isPressed ? 1 : 0;
                }
                for (let i = 0; i < axisInfoList.length; ++i) {
                  const axisInfo = axisInfoList[i];
                  const {
                    code,
                    value
                  } = axisInfo;
                  let negativeButton;
                  let positiveButton;
                  let axisValue;
                  switch (code) {
                    case StickAxisCode.LEFT_STICK_X:
                      negativeButton = Button.LEFT_STICK_LEFT;
                      positiveButton = Button.LEFT_STICK_RIGHT;
                      axisValue = this._axisToButtons(value);
                      break;
                    case StickAxisCode.LEFT_STICK_Y:
                      negativeButton = Button.LEFT_STICK_DOWN;
                      positiveButton = Button.LEFT_STICK_UP;
                      axisValue = this._axisToButtons(value);
                      break;
                    case StickAxisCode.RIGHT_STICK_X:
                      negativeButton = Button.RIGHT_STICK_LEFT;
                      positiveButton = Button.RIGHT_STICK_RIGHT;
                      axisValue = this._axisToButtons(value);
                      break;
                    case StickAxisCode.RIGHT_STICK_Y:
                      negativeButton = Button.RIGHT_STICK_DOWN;
                      positiveButton = Button.RIGHT_STICK_UP;
                      axisValue = this._axisToButtons(value);
                      break;
                    case StickAxisCode.L2:
                      this._nativeButtonState[Button.TRIGGER_LEFT] = value;
                      break;
                    case StickAxisCode.R2:
                      this._nativeButtonState[Button.TRIGGER_RIGHT] = value;
                      break;
                    case StickAxisCode.LEFT_GRIP:
                      this._nativeButtonState[Button.GRIP_LEFT] = value;
                      break;
                    case StickAxisCode.RIGHT_GRIP:
                      this._nativeButtonState[Button.GRIP_RIGHT] = value;
                      break;
                  }
                  if (negativeButton && positiveButton && axisValue) {
                    this._nativeButtonState[negativeButton] = axisValue.negative;
                    this._nativeButtonState[positiveButton] = axisValue.positive;
                  }
                }
                if (touchInfoList) {
                  for (let i = 0; i < touchInfoList.length; ++i) {
                    const touchInfo = touchInfoList[i];
                    const {
                      code,
                      value
                    } = touchInfo;
                    switch (code) {
                      case StickTouchCode.A:
                      case StickTouchCode.B:
                      case StickTouchCode.X:
                      case StickTouchCode.Y:
                      case StickTouchCode.LEFT_TRIGGER:
                      case StickTouchCode.RIGHT_TRIGGER:
                      case StickTouchCode.LEFT_THUMBSTICK:
                      case StickTouchCode.RIGHT_THUMBSTICK:
                        this._nativeTouchState[code] = value;
                        break;
                    }
                  }
                }
              }
              _updateNativePoseState(info) {
                switch (info.code) {
                  case 1:
                    this._nativePoseState[Pose$2.HAND_LEFT] = {
                      position: new Vec3(info.x, info.y, info.z),
                      orientation: new Quat(info.quaternionX, info.quaternionY, info.quaternionZ, info.quaternionW)
                    };
                    break;
                  case 2:
                    this._nativePoseState[Pose$2.AIM_LEFT] = {
                      position: new Vec3(info.x, info.y, info.z),
                      orientation: new Quat(info.quaternionX, info.quaternionY, info.quaternionZ, info.quaternionW)
                    };
                    break;
                  case 4:
                    this._nativePoseState[Pose$2.HAND_RIGHT] = {
                      position: new Vec3(info.x, info.y, info.z),
                      orientation: new Quat(info.quaternionX, info.quaternionY, info.quaternionZ, info.quaternionW)
                    };
                    break;
                  case 5:
                    this._nativePoseState[Pose$2.AIM_RIGHT] = {
                      position: new Vec3(info.x, info.y, info.z),
                      orientation: new Quat(info.quaternionX, info.quaternionY, info.quaternionZ, info.quaternionW)
                    };
                    break;
                }
              }
              _initInputSource() {
                this._buttonNorth = new InputSourceButton();
                this._buttonNorth.getValue = () => this._nativeButtonState[Button.BUTTON_NORTH];
                this._buttonEast = new InputSourceButton();
                this._buttonEast.getValue = () => this._nativeButtonState[Button.BUTTON_EAST];
                this._buttonWest = new InputSourceButton();
                this._buttonWest.getValue = () => this._nativeButtonState[Button.BUTTON_WEST];
                this._buttonSouth = new InputSourceButton();
                this._buttonSouth.getValue = () => this._nativeButtonState[Button.BUTTON_SOUTH];
                this._buttonTriggerLeft = new InputSourceButton();
                this._buttonTriggerLeft.getValue = () => this._nativeButtonState[Button.BUTTON_TRIGGER_LEFT];
                this._buttonTriggerRight = new InputSourceButton();
                this._buttonTriggerRight.getValue = () => this._nativeButtonState[Button.BUTTON_TRIGGER_RIGHT];
                this._triggerLeft = new InputSourceButton();
                this._triggerLeft.getValue = () => this._nativeButtonState[Button.TRIGGER_LEFT];
                this._triggerRight = new InputSourceButton();
                this._triggerRight.getValue = () => this._nativeButtonState[Button.TRIGGER_RIGHT];
                this._gripLeft = new InputSourceButton();
                this._gripLeft.getValue = () => this._nativeButtonState[Button.GRIP_LEFT];
                this._gripRight = new InputSourceButton();
                this._gripRight.getValue = () => this._nativeButtonState[Button.GRIP_RIGHT];
                this._buttonLeftStick = new InputSourceButton();
                this._buttonLeftStick.getValue = () => this._nativeButtonState[Button.BUTTON_LEFT_STICK];
                const leftStickUp = new InputSourceButton();
                leftStickUp.getValue = () => this._nativeButtonState[Button.LEFT_STICK_UP];
                const leftStickDown = new InputSourceButton();
                leftStickDown.getValue = () => this._nativeButtonState[Button.LEFT_STICK_DOWN];
                const leftStickLeft = new InputSourceButton();
                leftStickLeft.getValue = () => this._nativeButtonState[Button.LEFT_STICK_LEFT];
                const leftStickRight = new InputSourceButton();
                leftStickRight.getValue = () => this._nativeButtonState[Button.LEFT_STICK_RIGHT];
                this._leftStick = new InputSourceStick({
                  up: leftStickUp,
                  down: leftStickDown,
                  left: leftStickLeft,
                  right: leftStickRight
                });
                this._buttonRightStick = new InputSourceButton();
                this._buttonRightStick.getValue = () => this._nativeButtonState[Button.BUTTON_RIGHT_STICK];
                const rightStickUp = new InputSourceButton();
                rightStickUp.getValue = () => this._nativeButtonState[Button.RIGHT_STICK_UP];
                const rightStickDown = new InputSourceButton();
                rightStickDown.getValue = () => this._nativeButtonState[Button.RIGHT_STICK_DOWN];
                const rightStickLeft = new InputSourceButton();
                rightStickLeft.getValue = () => this._nativeButtonState[Button.RIGHT_STICK_LEFT];
                const rightStickRight = new InputSourceButton();
                rightStickRight.getValue = () => this._nativeButtonState[Button.RIGHT_STICK_RIGHT];
                this._rightStick = new InputSourceStick({
                  up: rightStickUp,
                  down: rightStickDown,
                  left: rightStickLeft,
                  right: rightStickRight
                });
                this._buttonOptions = new InputSourceButton();
                this._buttonOptions.getValue = () => this._nativeButtonState[Button.ROKID_MENU];
                this._buttonStart = new InputSourceButton();
                this._buttonStart.getValue = () => this._nativeButtonState[Button.ROKID_START];
                this._handLeftPosition = new InputSourcePosition();
                this._handLeftPosition.getValue = () => this._nativePoseState[Pose$2.HAND_LEFT].position;
                this._handLeftOrientation = new InputSourceOrientation();
                this._handLeftOrientation.getValue = () => this._nativePoseState[Pose$2.HAND_LEFT].orientation;
                this._handRightPosition = new InputSourcePosition();
                this._handRightPosition.getValue = () => this._nativePoseState[Pose$2.HAND_RIGHT].position;
                this._handRightOrientation = new InputSourceOrientation();
                this._handRightOrientation.getValue = () => this._nativePoseState[Pose$2.HAND_RIGHT].orientation;
                this._aimLeftPosition = new InputSourcePosition();
                this._aimLeftPosition.getValue = () => this._nativePoseState[Pose$2.AIM_LEFT].position;
                this._aimLeftOrientation = new InputSourceOrientation();
                this._aimLeftOrientation.getValue = () => this._nativePoseState[Pose$2.AIM_LEFT].orientation;
                this._aimRightPosition = new InputSourcePosition();
                this._aimRightPosition.getValue = () => this._nativePoseState[Pose$2.AIM_RIGHT].position;
                this._aimRightOrientation = new InputSourceOrientation();
                this._aimRightOrientation.getValue = () => this._nativePoseState[Pose$2.AIM_RIGHT].orientation;
                this._touchButtonA = new InputSourceTouch();
                this._touchButtonA.getValue = () => this._nativeTouchState[StickTouchCode.A];
                this._touchButtonB = new InputSourceTouch();
                this._touchButtonB.getValue = () => this._nativeTouchState[StickTouchCode.B];
                this._touchButtonX = new InputSourceTouch();
                this._touchButtonX.getValue = () => this._nativeTouchState[StickTouchCode.X];
                this._touchButtonY = new InputSourceTouch();
                this._touchButtonY.getValue = () => this._nativeTouchState[StickTouchCode.Y];
                this._touchButtonTriggerLeft = new InputSourceTouch();
                this._touchButtonTriggerLeft.getValue = () => this._nativeTouchState[StickTouchCode.LEFT_TRIGGER];
                this._touchButtonTriggerRight = new InputSourceTouch();
                this._touchButtonTriggerRight.getValue = () => this._nativeTouchState[StickTouchCode.RIGHT_TRIGGER];
                this._touchButtonThumbStickLeft = new InputSourceTouch();
                this._touchButtonThumbStickLeft.getValue = () => this._nativeTouchState[StickTouchCode.LEFT_THUMBSTICK];
                this._touchButtonThumbStickRight = new InputSourceTouch();
                this._touchButtonThumbStickRight.getValue = () => this._nativeTouchState[StickTouchCode.RIGHT_THUMBSTICK];
              }
            }

            var Pose$1;
            (function (Pose) {
              Pose[Pose["VIEW_LEFT"] = 0] = "VIEW_LEFT";
              Pose[Pose["VIEW_RIGHT"] = 1] = "VIEW_RIGHT";
              Pose[Pose["HEAD_MIDDLE"] = 2] = "HEAD_MIDDLE";
            })(Pose$1 || (Pose$1 = {}));
            class HMDInputDevice {
              get viewLeftPosition() {
                return this._viewLeftPosition;
              }
              get viewLeftOrientation() {
                return this._viewLeftOrientation;
              }
              get viewRightPosition() {
                return this._viewRightPosition;
              }
              get viewRightOrientation() {
                return this._viewRightOrientation;
              }
              get headMiddlePosition() {
                return this._headMiddlePosition;
              }
              get headMiddleOrientation() {
                return this._headMiddleOrientation;
              }
              constructor() {
                this._eventTarget = new EventTarget();
                this._nativePoseState = {
                  [Pose$1.VIEW_LEFT]: {
                    position: Vec3.ZERO,
                    orientation: Quat.IDENTITY
                  },
                  [Pose$1.VIEW_RIGHT]: {
                    position: Vec3.ZERO,
                    orientation: Quat.IDENTITY
                  },
                  [Pose$1.HEAD_MIDDLE]: {
                    position: Vec3.ZERO,
                    orientation: Quat.IDENTITY
                  }
                };
                this._initInputSource();
                this._registerEvent();
              }
              _registerEvent() {
                jsb.onHMDPoseInput = infoList => {
                  for (let i = 0; i < infoList.length; ++i) {
                    const info = infoList[i];
                    this._updateNativePoseState(info);
                  }
                  this._eventTarget.emit(InputEventType.HMD_POSE_INPUT, new EventHMD(InputEventType.HMD_POSE_INPUT, this));
                };
              }
              _on(eventType, callback, target) {
                this._eventTarget.on(eventType, callback, target);
              }
              _updateNativePoseState(info) {
                switch (info.code) {
                  case 0:
                    this._nativePoseState[Pose$1.VIEW_LEFT] = {
                      position: new Vec3(info.x, info.y, info.z),
                      orientation: new Quat(info.quaternionX, info.quaternionY, info.quaternionZ, info.quaternionW)
                    };
                    break;
                  case 3:
                    this._nativePoseState[Pose$1.VIEW_RIGHT] = {
                      position: new Vec3(info.x, info.y, info.z),
                      orientation: new Quat(info.quaternionX, info.quaternionY, info.quaternionZ, info.quaternionW)
                    };
                    break;
                  case 6:
                    this._nativePoseState[Pose$1.HEAD_MIDDLE] = {
                      position: new Vec3(info.x, info.y, info.z),
                      orientation: new Quat(info.quaternionX, info.quaternionY, info.quaternionZ, info.quaternionW)
                    };
                    break;
                }
              }
              _initInputSource() {
                this._viewLeftPosition = new InputSourcePosition();
                this._viewLeftPosition.getValue = () => this._nativePoseState[Pose$1.VIEW_LEFT].position;
                this._viewLeftOrientation = new InputSourceOrientation();
                this._viewLeftOrientation.getValue = () => this._nativePoseState[Pose$1.VIEW_LEFT].orientation;
                this._viewRightPosition = new InputSourcePosition();
                this._viewRightPosition.getValue = () => this._nativePoseState[Pose$1.VIEW_RIGHT].position;
                this._viewRightOrientation = new InputSourceOrientation();
                this._viewRightOrientation.getValue = () => this._nativePoseState[Pose$1.VIEW_RIGHT].orientation;
                this._headMiddlePosition = new InputSourcePosition();
                this._headMiddlePosition.getValue = () => this._nativePoseState[Pose$1.HEAD_MIDDLE].position;
                this._headMiddleOrientation = new InputSourceOrientation();
                this._headMiddleOrientation.getValue = () => this._nativePoseState[Pose$1.HEAD_MIDDLE].orientation;
              }
            }

            var Pose;
            (function (Pose) {
              Pose[Pose["AR_MOBILE"] = 0] = "AR_MOBILE";
            })(Pose || (Pose = {}));
            class HandheldInputDevice {
              get handheldPosition() {
                return this._handheldPosition;
              }
              get handheldOrientation() {
                return this._handheldOrientation;
              }
              constructor() {
                this._eventTarget = new EventTarget();
                this._nativePoseState = {
                  [Pose.AR_MOBILE]: {
                    position: Vec3.ZERO,
                    orientation: Quat.IDENTITY
                  }
                };
                this._initInputSource();
                this._registerEvent();
              }
              _registerEvent() {
                jsb.onHandheldPoseInput = infoList => {
                  for (let i = 0; i < infoList.length; ++i) {
                    const info = infoList[i];
                    this._updateNativePoseState(info);
                  }
                  this._eventTarget.emit(InputEventType.HANDHELD_POSE_INPUT, new EventHandheld(InputEventType.HANDHELD_POSE_INPUT, this));
                };
              }
              _on(eventType, callback, target) {
                this._eventTarget.on(eventType, callback, target);
              }
              _updateNativePoseState(info) {
                switch (info.code) {
                  case 7:
                    this._nativePoseState[Pose.AR_MOBILE] = {
                      position: new Vec3(info.x, info.y, info.z),
                      orientation: new Quat(info.quaternionX, info.quaternionY, info.quaternionZ, info.quaternionW)
                    };
                    break;
                }
              }
              _initInputSource() {
                this._handheldPosition = new InputSourcePosition();
                this._handheldPosition.getValue = () => this._nativePoseState[Pose.AR_MOBILE].position;
                this._handheldOrientation = new InputSourceOrientation();
                this._handheldOrientation.getValue = () => this._nativePoseState[Pose.AR_MOBILE].orientation;
              }
            }

            const code2KeyCode = {
              Backspace: KeyCode.BACKSPACE,
              Tab: KeyCode.TAB,
              Enter: KeyCode.ENTER,
              ShiftLeft: KeyCode.SHIFT_LEFT,
              ControlLeft: KeyCode.CTRL_LEFT,
              AltLeft: KeyCode.ALT_LEFT,
              ShiftRight: KeyCode.SHIFT_RIGHT,
              ControlRight: KeyCode.CTRL_RIGHT,
              AltRight: KeyCode.ALT_RIGHT,
              Pause: KeyCode.PAUSE,
              CapsLock: KeyCode.CAPS_LOCK,
              Escape: KeyCode.ESCAPE,
              Space: KeyCode.SPACE,
              PageUp: KeyCode.PAGE_UP,
              PageDown: KeyCode.PAGE_DOWN,
              End: KeyCode.END,
              Home: KeyCode.HOME,
              ArrowLeft: KeyCode.ARROW_LEFT,
              ArrowUp: KeyCode.ARROW_UP,
              ArrowRight: KeyCode.ARROW_RIGHT,
              ArrowDown: KeyCode.ARROW_DOWN,
              Insert: KeyCode.INSERT,
              Delete: KeyCode.DELETE,
              Digit0: KeyCode.DIGIT_0,
              Digit1: KeyCode.DIGIT_1,
              Digit2: KeyCode.DIGIT_2,
              Digit3: KeyCode.DIGIT_3,
              Digit4: KeyCode.DIGIT_4,
              Digit5: KeyCode.DIGIT_5,
              Digit6: KeyCode.DIGIT_6,
              Digit7: KeyCode.DIGIT_7,
              Digit8: KeyCode.DIGIT_8,
              Digit9: KeyCode.DIGIT_9,
              KeyA: KeyCode.KEY_A,
              KeyB: KeyCode.KEY_B,
              KeyC: KeyCode.KEY_C,
              KeyD: KeyCode.KEY_D,
              KeyE: KeyCode.KEY_E,
              KeyF: KeyCode.KEY_F,
              KeyG: KeyCode.KEY_G,
              KeyH: KeyCode.KEY_H,
              KeyI: KeyCode.KEY_I,
              KeyJ: KeyCode.KEY_J,
              KeyK: KeyCode.KEY_K,
              KeyL: KeyCode.KEY_L,
              KeyM: KeyCode.KEY_M,
              KeyN: KeyCode.KEY_N,
              KeyO: KeyCode.KEY_O,
              KeyP: KeyCode.KEY_P,
              KeyQ: KeyCode.KEY_Q,
              KeyR: KeyCode.KEY_R,
              KeyS: KeyCode.KEY_S,
              KeyT: KeyCode.KEY_T,
              KeyU: KeyCode.KEY_U,
              KeyV: KeyCode.KEY_V,
              KeyW: KeyCode.KEY_W,
              KeyX: KeyCode.KEY_X,
              KeyY: KeyCode.KEY_Y,
              KeyZ: KeyCode.KEY_Z,
              Numpad0: KeyCode.NUM_0,
              Numpad1: KeyCode.NUM_1,
              Numpad2: KeyCode.NUM_2,
              Numpad3: KeyCode.NUM_3,
              Numpad4: KeyCode.NUM_4,
              Numpad5: KeyCode.NUM_5,
              Numpad6: KeyCode.NUM_6,
              Numpad7: KeyCode.NUM_7,
              Numpad8: KeyCode.NUM_8,
              Numpad9: KeyCode.NUM_9,
              NumpadMultiply: KeyCode.NUM_MULTIPLY,
              NumpadAdd: KeyCode.NUM_PLUS,
              NumpadSubtract: KeyCode.NUM_SUBTRACT,
              NumpadDecimal: KeyCode.NUM_DECIMAL,
              NumpadDivide: KeyCode.NUM_DIVIDE,
              NumpadEnter: KeyCode.NUM_ENTER,
              F1: KeyCode.F1,
              F2: KeyCode.F2,
              F3: KeyCode.F3,
              F4: KeyCode.F4,
              F5: KeyCode.F5,
              F6: KeyCode.F6,
              F7: KeyCode.F7,
              F8: KeyCode.F8,
              F9: KeyCode.F9,
              F10: KeyCode.F10,
              F11: KeyCode.F11,
              F12: KeyCode.F12,
              NumLock: KeyCode.NUM_LOCK,
              ScrollLock: KeyCode.SCROLL_LOCK,
              Semicolon: KeyCode.SEMICOLON,
              Equal: KeyCode.EQUAL,
              Comma: KeyCode.COMMA,
              Minus: KeyCode.DASH,
              Period: KeyCode.PERIOD,
              Slash: KeyCode.SLASH,
              Backquote: KeyCode.BACK_QUOTE,
              BracketLeft: KeyCode.BRACKET_LEFT,
              Backslash: KeyCode.BACKSLASH,
              BracketRight: KeyCode.BRACKET_RIGHT,
              Quote: KeyCode.QUOTE
            };

            const nativeKeyCode2KeyCode = {
              12: KeyCode.NUM_LOCK,
              10048: KeyCode.NUM_0,
              10049: KeyCode.NUM_1,
              10050: KeyCode.NUM_2,
              10051: KeyCode.NUM_3,
              10052: KeyCode.NUM_4,
              10053: KeyCode.NUM_5,
              10054: KeyCode.NUM_6,
              10055: KeyCode.NUM_7,
              10056: KeyCode.NUM_8,
              10057: KeyCode.NUM_9,
              20013: KeyCode.NUM_ENTER,
              20016: KeyCode.SHIFT_RIGHT,
              20017: KeyCode.CTRL_RIGHT,
              20018: KeyCode.ALT_RIGHT
            };
            function getKeyCode(event) {
              if (event.code) {
                if (event.code in code2KeyCode) {
                  return code2KeyCode[event.code];
                } else {
                  console.error(`Can not find keyCode for code: ${event.code}`);
                }
              }
              return nativeKeyCode2KeyCode[event.keyCode] || event.keyCode;
            }
            class KeyboardInputSource {
              constructor() {
                this._eventTarget = new EventTarget();
                this._keyStateMap = {};
                this._handleKeyboardDown = undefined;
                this._handleKeyboardUp = undefined;
                this._handleKeyboardDown = event => {
                  const keyCode = getKeyCode(event);
                  if (!this._keyStateMap[keyCode]) {
                    const eventKeyDown = this._getInputEvent(event, InputEventType.KEY_DOWN);
                    this._eventTarget.emit(InputEventType.KEY_DOWN, eventKeyDown);
                  } else {
                    const eventKeyPressing = this._getInputEvent(event, InputEventType.KEY_PRESSING);
                    this._eventTarget.emit(InputEventType.KEY_PRESSING, eventKeyPressing);
                  }
                  this._keyStateMap[keyCode] = true;
                };
                this._handleKeyboardUp = event => {
                  const keyCode = getKeyCode(event);
                  const eventKeyUp = this._getInputEvent(event, InputEventType.KEY_UP);
                  this._keyStateMap[keyCode] = false;
                  this._eventTarget.emit(InputEventType.KEY_UP, eventKeyUp);
                };
                this._registerEvent();
              }
              dispatchKeyboardDownEvent(nativeKeyboardEvent) {
                this._handleKeyboardDown(nativeKeyboardEvent);
              }
              dispatchKeyboardUpEvent(nativeKeyboardEvent) {
                this._handleKeyboardUp(nativeKeyboardEvent);
              }
              _registerEvent() {
                jsb.onKeyDown = this._handleKeyboardDown;
                jsb.onKeyUp = this._handleKeyboardUp;
              }
              _getInputEvent(event, eventType) {
                const keyCode = getKeyCode(event);
                const eventKeyboard = new EventKeyboard(keyCode, eventType);
                eventKeyboard.windowId = event.windowId;
                return eventKeyboard;
              }
              on(eventType, callback, target) {
                this._eventTarget.on(eventType, callback, target);
              }
            }

            class MouseEventElement {
              constructor() {
                this.type = null;
                this.mouseEvent = {
                  x: 0,
                  y: 0,
                  xDelta: 0,
                  yDelta: 0,
                  button: 0,
                  windowId: 0,
                  wheelDeltaX: 0,
                  wheelDeltaY: 0
                };
              }
            }
            class MouseEventCache {
              constructor() {
                this._events = [];
                this._length = 0;
              }
              push(eventType, mouseEvent) {
                const events = this._events;
                const index = this._length;
                if (index >= events.length) {
                  events.push(new MouseEventElement());
                }
                const e = events[index];
                e.type = eventType;
                const cachedEvent = e.mouseEvent;
                if (mouseEvent) {
                  Object.assign(cachedEvent, mouseEvent);
                } else {
                  cachedEvent.x = cachedEvent.y = cachedEvent.xDelta = cachedEvent.yDelta = 0;
                  cachedEvent.button = cachedEvent.windowId = cachedEvent.wheelDeltaX = cachedEvent.wheelDeltaY = 0;
                }
                ++this._length;
              }
              clear() {
                this._length = 0;
              }
              forEach(cb) {
                for (let i = 0, len = this._length; i < len; ++i) {
                  cb(this._events[i]);
                }
              }
            }
            class MouseInputSource {
              constructor() {
                this._eventTarget = new EventTarget();
                this._preMousePos = new Vec2();
                this._isPressed = false;
                this._windowManager = undefined;
                this._pointLocked = false;
                this._cache = new MouseEventCache();
                this._handleMouseDown = undefined;
                this._handleMouseMove = undefined;
                this._handleMouseUp = undefined;
                this._handleWindowLeave = undefined;
                this._handleWindowEnter = undefined;
                this._handleMouseWheel = undefined;
                this._handleMouseDown = this._createEventCacheCallback(InputEventType.MOUSE_DOWN);
                this._handleMouseMove = this._createEventCacheCallback(InputEventType.MOUSE_MOVE);
                this._handleMouseUp = this._createEventCacheCallback(InputEventType.MOUSE_UP);
                this._handleWindowLeave = this._createEventCacheCallback(InputEventType.MOUSE_LEAVE);
                this._handleWindowEnter = this._createEventCacheCallback(InputEventType.MOUSE_ENTER);
                this._handleMouseWheel = this._createEventCacheCallback(InputEventType.MOUSE_WHEEL);
                this._registerEvent();
                this._windowManager = jsb.ISystemWindowManager.getInstance();
              }
              dispatchMouseDownEvent(nativeMouseEvent) {
                this._handleMouseDown(nativeMouseEvent);
              }
              dispatchMouseMoveEvent(nativeMouseEvent) {
                this._handleMouseMove(nativeMouseEvent);
              }
              dispatchMouseUpEvent(nativeMouseEvent) {
                this._handleMouseUp(nativeMouseEvent);
              }
              dispatchScrollEvent(nativeMouseEvent) {
                this._handleMouseWheel(nativeMouseEvent);
              }
              _getLocation(event) {
                const window = this._windowManager.getWindow(event.windowId);
                const windowSize = window.getViewSize();
                const dpr = screenAdapter.devicePixelRatio;
                const x = event.x * dpr;
                const y = windowSize.height - event.y * dpr;
                return new Vec2(x, y);
              }
              _registerEvent() {
                jsb.onMouseDown = this._handleMouseDown;
                jsb.onMouseMove = this._handleMouseMove;
                jsb.onMouseUp = this._handleMouseUp;
                jsb.onMouseWheel = this._handleMouseWheel;
                jsb.onPointerlockChange = value => {
                  this._pointLocked = value;
                };
                jsb.onWindowLeave = this._handleWindowLeave;
                jsb.onWindowEnter = this._handleWindowEnter;
              }
              _createEventCacheCallback(eventType) {
                return mouseEvent => {
                  this._cache.push(eventType, mouseEvent);
                };
              }
              dispatchEventsInCache() {
                const cache = this._cache;
                cache.forEach(e => {
                  switch (e.type) {
                    case InputEventType.MOUSE_LEAVE:
                      this._dispatchWindowLeave();
                      break;
                    case InputEventType.MOUSE_ENTER:
                      this._dispatchWindowEnter();
                      break;
                    case InputEventType.MOUSE_WHEEL:
                      this._dispatchMouseWheel(e.mouseEvent);
                      break;
                    default:
                      this._dispatchEvent(e.type, e.mouseEvent);
                      break;
                  }
                });
                cache.clear();
              }
              _dispatchEvent(eventType, mouseEvent) {
                const location = this._getLocation(mouseEvent);
                let button = mouseEvent.button;
                switch (eventType) {
                  case InputEventType.MOUSE_DOWN:
                    this._isPressed = true;
                    break;
                  case InputEventType.MOUSE_UP:
                    this._isPressed = false;
                    break;
                  case InputEventType.MOUSE_MOVE:
                    if (!this._isPressed) {
                      button = EventMouse.BUTTON_MISSING;
                    }
                    break;
                }
                const eventMouse = new EventMouse(eventType, false, this._preMousePos, mouseEvent.windowId);
                eventMouse.setLocation(location.x, location.y);
                eventMouse.setButton(button);
                const dpr = screenAdapter.devicePixelRatio;
                eventMouse.movementX = typeof mouseEvent.xDelta === 'undefined' ? 0 : mouseEvent.xDelta * dpr;
                eventMouse.movementY = typeof mouseEvent.yDelta === 'undefined' ? 0 : mouseEvent.yDelta * dpr;
                this._preMousePos.set(location.x, location.y);
                this._eventTarget.emit(eventType, eventMouse);
              }
              _dispatchMouseWheel(mouseEvent) {
                const eventType = InputEventType.MOUSE_WHEEL;
                const location = this._getLocation(mouseEvent);
                const button = mouseEvent.button;
                const eventMouse = new EventMouse(eventType, false, this._preMousePos, mouseEvent.windowId);
                eventMouse.setLocation(location.x, location.y);
                eventMouse.setButton(button);
                eventMouse.movementX = location.x - this._preMousePos.x;
                eventMouse.movementY = this._preMousePos.y - location.y;
                let matchStandardFactor = 0;
                if (systemInfo.os === OS.OPENHARMONY) {
                  matchStandardFactor = 5;
                  eventMouse.setScrollData(mouseEvent.wheelDeltaX, mouseEvent.wheelDeltaY * matchStandardFactor);
                } else {
                  matchStandardFactor = 120;
                  eventMouse.setScrollData(mouseEvent.wheelDeltaX * matchStandardFactor, mouseEvent.wheelDeltaY * matchStandardFactor);
                }
                this._preMousePos.set(location.x, location.y);
                this._eventTarget.emit(eventType, eventMouse);
              }
              on(eventType, callback, target) {
                this._eventTarget.on(eventType, callback, target);
              }
              _dispatchWindowLeave() {
                const eventType = InputEventType.MOUSE_LEAVE;
                const eventMouse = new EventMouse(eventType, false);
                this._eventTarget.emit(eventType, eventMouse);
              }
              _dispatchWindowEnter() {
                const eventType = InputEventType.MOUSE_ENTER;
                const eventMouse = new EventMouse(eventType, false);
                this._eventTarget.emit(eventType, eventMouse);
              }
            }

            const tempVec2 = new Vec2();
            class TouchManager {
              constructor() {
                this._touchMap = new Map();
                this._maxTouches = 8;
              }
              _createTouch(touchID, x, y) {
                if (this._touchMap.has(touchID)) {
                  logID(2301);
                  return undefined;
                }
                const checkResult = this._checkTouchMapSizeMoreThanMax(touchID);
                if (checkResult) {
                  logID(2300);
                  return undefined;
                }
                const touch = new Touch(x, y, touchID);
                this._touchMap.set(touchID, touch);
                this._updateTouch(touch, x, y);
                return touch;
              }
              releaseTouch(touchID) {
                if (!this._touchMap.has(touchID)) {
                  return;
                }
                this._touchMap.delete(touchID);
              }
              getTouch(touchID) {
                return this._touchMap.get(touchID);
              }
              getOrCreateTouch(touchID, x, y) {
                let touch = this.getTouch(touchID);
                if (!touch) {
                  touch = this._createTouch(touchID, x, y);
                } else {
                  this._updateTouch(touch, x, y);
                }
                return touch;
              }
              getAllTouches() {
                const touches = [];
                this._touchMap.forEach(touch => {
                  if (touch) {
                    touches.push(touch);
                  }
                });
                return touches;
              }
              getTouchCount() {
                return this._touchMap.size;
              }
              _updateTouch(touch, x, y) {
                touch.getLocation(tempVec2);
                touch.setPrevPoint(tempVec2);
                touch.setPoint(x, y);
              }
              _checkTouchMapSizeMoreThanMax(touchID) {
                if (this._touchMap.has(touchID)) {
                  return false;
                }
                const maxSize = macro.ENABLE_MULTI_TOUCH ? this._maxTouches : 1;
                if (this._touchMap.size < maxSize) {
                  return false;
                }
                const now = performance.now();
                this._touchMap.forEach(touch => {
                  if (now - touch.lastModified > macro.TOUCH_TIMEOUT) {
                    logID(2302, touch.getID());
                    this.releaseTouch(touch.getID());
                  }
                });
                return maxSize >= this._touchMap.size;
              }
            }
            const touchManager = new TouchManager();

            class TouchEventElement {
              constructor() {
                this.type = null;
                this.changedTouches = [];
                this.windowId = 0;
              }
            }
            class TouchEventCache {
              constructor() {
                this._events = [];
                this._length = 0;
              }
              push(eventType, changedTouches, windowId) {
                const events = this._events;
                const index = this._length;
                if (index >= events.length) {
                  events.push(new TouchEventElement());
                }
                const e = events[index];
                const cachedTouches = e.changedTouches;
                e.type = eventType;
                cachedTouches.length = changedTouches.length;
                e.windowId = windowId;
                for (let i = 0, len = changedTouches.length; i < len; ++i) {
                  const src = changedTouches[i];
                  let dst = cachedTouches[i];
                  if (!dst) {
                    cachedTouches[i] = dst = {};
                  }
                  Object.assign(dst, src);
                }
                ++this._length;
              }
              clear() {
                this._length = 0;
              }
              forEach(cb) {
                for (let i = 0, len = this._length; i < len; ++i) {
                  cb(this._events[i]);
                }
              }
            }
            class TouchInputSource {
              constructor() {
                this._eventTarget = new EventTarget();
                this._windowManager = undefined;
                this._cache = new TouchEventCache();
                this._registerEvent();
                this._windowManager = jsb.ISystemWindowManager.getInstance();
              }
              _registerEvent() {
                jsb.onTouchStart = this._createEventCacheCallback(InputEventType.TOUCH_START);
                jsb.onTouchMove = this._createEventCacheCallback(InputEventType.TOUCH_MOVE);
                jsb.onTouchEnd = this._createEventCacheCallback(InputEventType.TOUCH_END);
                jsb.onTouchCancel = this._createEventCacheCallback(InputEventType.TOUCH_CANCEL);
              }
              _createEventCacheCallback(eventType) {
                return (changedTouches, windowId) => {
                  this._cache.push(eventType, changedTouches, windowId);
                };
              }
              dispatchEventsInCache() {
                const cache = this._cache;
                cache.forEach(e => {
                  this._dispatchEvent(e.type, e.changedTouches, e.windowId);
                });
                cache.clear();
              }
              _dispatchEvent(eventType, changedTouches, windowId) {
                const handleTouches = [];
                const length = changedTouches.length;
                const windowSize = this._windowManager.getWindow(windowId).getViewSize();
                for (let i = 0; i < length; ++i) {
                  const changedTouch = changedTouches[i];
                  const touchID = changedTouch.identifier;
                  if (touchID === null) {
                    continue;
                  }
                  const location = this._getLocation(changedTouch, windowSize);
                  const touch = touchManager.getOrCreateTouch(touchID, location.x, location.y);
                  if (!touch) {
                    continue;
                  }
                  if (eventType === InputEventType.TOUCH_END || eventType === InputEventType.TOUCH_CANCEL) {
                    touchManager.releaseTouch(touchID);
                  }
                  handleTouches.push(touch);
                }
                if (handleTouches.length > 0) {
                  const eventTouch = new EventTouch(handleTouches, false, eventType, touchManager.getAllTouches());
                  eventTouch.windowId = windowId;
                  this._eventTarget.emit(eventType, eventTouch);
                }
              }
              _getLocation(touch, windowSize) {
                const dpr = screenAdapter.devicePixelRatio;
                const x = touch.clientX * dpr;
                const y = windowSize.height - touch.clientY * dpr;
                return new Vec2(x, y);
              }
              on(eventType, callback, target) {
                this._eventTarget.on(eventType, callback, target);
              }
            }

            let EventDispatcherPriority; exports("aG", EventDispatcherPriority);
            (function (EventDispatcherPriority) {
              EventDispatcherPriority[EventDispatcherPriority["GLOBAL"] = 0] = "GLOBAL";
              EventDispatcherPriority[EventDispatcherPriority["UI"] = 1] = "UI";
            })(EventDispatcherPriority || (exports("aG", EventDispatcherPriority = {})));
            class InputEventDispatcher {
              constructor(inputEventTarget) {
                this.priority = EventDispatcherPriority.GLOBAL;
                this._inputEventTarget = inputEventTarget;
              }
              onThrowException() {}
              dispatchEvent(event) {
                this._inputEventTarget.emit(event.type, event);
                return true;
              }
            }
            const pointerEventTypeMap = {
              [InputEventType.MOUSE_DOWN]: InputEventType.TOUCH_START,
              [InputEventType.MOUSE_MOVE]: InputEventType.TOUCH_MOVE,
              [InputEventType.MOUSE_UP]: InputEventType.TOUCH_END
            };
            class Input {
              constructor() {
                this._eventTarget = new EventTarget();
                this._touchInput = new TouchInputSource();
                this._mouseInput = new MouseInputSource();
                this._keyboardInput = new KeyboardInputSource();
                this._accelerometerInput = new AccelerometerInputSource();
                this._eventKeyboardList = [];
                this._eventAccelerationList = [];
                this._eventGamepadList = [];
                this._eventHandleList = [];
                this._eventHMDList = [];
                this._eventHandheldList = [];
                this._needSimulateTouchMoveEvent = false;
                this._eventDispatcherList = [];
                {
                  this._handleInput = new HandleInputDevice();
                  this._hmdInput = new HMDInputDevice();
                  this._handheldInput = new HandheldInputDevice();
                }
                this._registerEvent();
                this._inputEventDispatcher = new InputEventDispatcher(this._eventTarget);
                this._registerEventDispatcher(this._inputEventDispatcher);
                {
                  GamepadInputDevice._init();
                }
              }
              _dispatchMouseDownEvent(nativeMouseEvent) {
                var _this$_mouseInput$dis, _this$_mouseInput;
                (_this$_mouseInput$dis = (_this$_mouseInput = this._mouseInput).dispatchMouseDownEvent) == null ? undefined : _this$_mouseInput$dis.call(_this$_mouseInput, nativeMouseEvent);
              }
              _dispatchMouseMoveEvent(nativeMouseEvent) {
                var _this$_mouseInput$dis2, _this$_mouseInput2;
                (_this$_mouseInput$dis2 = (_this$_mouseInput2 = this._mouseInput).dispatchMouseMoveEvent) == null ? undefined : _this$_mouseInput$dis2.call(_this$_mouseInput2, nativeMouseEvent);
              }
              _dispatchMouseUpEvent(nativeMouseEvent) {
                var _this$_mouseInput$dis3, _this$_mouseInput3;
                (_this$_mouseInput$dis3 = (_this$_mouseInput3 = this._mouseInput).dispatchMouseUpEvent) == null ? undefined : _this$_mouseInput$dis3.call(_this$_mouseInput3, nativeMouseEvent);
              }
              _dispatchMouseScrollEvent(nativeMouseEvent) {
                var _this$_mouseInput$dis4, _this$_mouseInput4;
                (_this$_mouseInput$dis4 = (_this$_mouseInput4 = this._mouseInput).dispatchScrollEvent) == null ? undefined : _this$_mouseInput$dis4.call(_this$_mouseInput4, nativeMouseEvent);
              }
              _dispatchKeyboardDownEvent(nativeKeyboardEvent) {
                var _this$_keyboardInput$, _this$_keyboardInput;
                (_this$_keyboardInput$ = (_this$_keyboardInput = this._keyboardInput).dispatchKeyboardDownEvent) == null ? undefined : _this$_keyboardInput$.call(_this$_keyboardInput, nativeKeyboardEvent);
              }
              _dispatchKeyboardUpEvent(nativeKeyboardEvent) {
                var _this$_keyboardInput$2, _this$_keyboardInput2;
                (_this$_keyboardInput$2 = (_this$_keyboardInput2 = this._keyboardInput).dispatchKeyboardUpEvent) == null ? undefined : _this$_keyboardInput$2.call(_this$_keyboardInput2, nativeKeyboardEvent);
              }
              on(eventType, callback, target) {
                this._eventTarget.on(eventType, callback, target);
                return callback;
              }
              once(eventType, callback, target) {
                this._eventTarget.once(eventType, callback, target);
                return callback;
              }
              off(eventType, callback, target) {
                this._eventTarget.off(eventType, callback, target);
              }
              getTouch(touchID) {
                return touchManager.getTouch(touchID);
              }
              getAllTouches() {
                return touchManager.getAllTouches();
              }
              getTouchCount() {
                return touchManager.getTouchCount();
              }
              setAccelerometerEnabled(isEnable) {
                if (isEnable) {
                  this._accelerometerInput.start();
                } else {
                  this._accelerometerInput.stop();
                }
              }
              setAccelerometerInterval(intervalInMileSeconds) {
                this._accelerometerInput.setInterval(intervalInMileSeconds);
              }
              _simulateEventTouch(eventMouse) {
                const eventType = pointerEventTypeMap[eventMouse.type];
                const touchID = 0;
                const touch = touchManager.getOrCreateTouch(touchID, eventMouse.getLocationX(), eventMouse.getLocationY());
                if (!touch) {
                  return;
                }
                const changedTouches = [touch];
                const eventTouch = new EventTouch(changedTouches, false, eventType, eventType === InputEventType.TOUCH_END ? [] : changedTouches);
                eventTouch.windowId = eventMouse.windowId;
                if (eventType === InputEventType.TOUCH_END) {
                  touchManager.releaseTouch(touchID);
                }
                this._dispatchEventTouch(eventTouch);
              }
              _registerEventDispatcher(eventDispatcher) {
                this._eventDispatcherList.push(eventDispatcher);
                this._eventDispatcherList.sort((a, b) => b.priority - a.priority);
              }
              _emitEvent(event) {
                const length = this._eventDispatcherList.length;
                for (let i = 0; i < length; ++i) {
                  const dispatcher = this._eventDispatcherList[i];
                  try {
                    if (!dispatcher.dispatchEvent(event)) {
                      break;
                    }
                  } catch (e) {
                    this._clearEvents();
                    dispatcher.onThrowException();
                    throw e;
                  }
                }
              }
              _registerEvent() {
                const self = this;
                const touchInput = self._touchInput;
                const mouseInput = self._mouseInput;
                const keyboardInput = self._keyboardInput;
                const handleInput = self._handleInput;
                if (sys.hasFeature(sys.Feature.INPUT_TOUCH)) {
                  touchInput.on(InputEventType.TOUCH_START, event => {
                    self._dispatchEventTouch(event);
                  });
                  touchInput.on(InputEventType.TOUCH_MOVE, event => {
                    self._dispatchEventTouch(event);
                  });
                  touchInput.on(InputEventType.TOUCH_END, event => {
                    self._dispatchEventTouch(event);
                  });
                  touchInput.on(InputEventType.TOUCH_CANCEL, event => {
                    self._dispatchEventTouch(event);
                  });
                }
                if (sys.hasFeature(sys.Feature.EVENT_MOUSE)) {
                  mouseInput.on(InputEventType.MOUSE_DOWN, event => {
                    self._needSimulateTouchMoveEvent = true;
                    self._simulateEventTouch(event);
                    self._dispatchEventMouse(event);
                  });
                  mouseInput.on(InputEventType.MOUSE_MOVE, event => {
                    if (self._needSimulateTouchMoveEvent) {
                      self._simulateEventTouch(event);
                    }
                    self._dispatchEventMouse(event);
                  });
                  mouseInput.on(InputEventType.MOUSE_UP, event => {
                    self._needSimulateTouchMoveEvent = false;
                    self._simulateEventTouch(event);
                    self._dispatchEventMouse(event);
                  });
                  mouseInput.on(InputEventType.MOUSE_WHEEL, event => {
                    self._dispatchEventMouse(event);
                  });
                  mouseInput.on(InputEventType.MOUSE_LEAVE, event => {
                    self._dispatchEventMouse(event);
                  });
                  mouseInput.on(InputEventType.MOUSE_ENTER, event => {
                    self._dispatchEventMouse(event);
                  });
                }
                if (sys.hasFeature(sys.Feature.EVENT_KEYBOARD)) {
                  const eventKeyboardList = self._eventKeyboardList;
                  keyboardInput.on(InputEventType.KEY_DOWN, event => {
                    self._dispatchOrPushEvent(event, eventKeyboardList);
                  });
                  keyboardInput.on(InputEventType.KEY_PRESSING, event => {
                    self._dispatchOrPushEvent(event, eventKeyboardList);
                  });
                  keyboardInput.on(InputEventType.KEY_UP, event => {
                    self._dispatchOrPushEvent(event, eventKeyboardList);
                  });
                }
                if (sys.hasFeature(sys.Feature.EVENT_ACCELEROMETER)) {
                  const eventAccelerationList = self._eventAccelerationList;
                  self._accelerometerInput.on(InputEventType.DEVICEMOTION, event => {
                    self._dispatchOrPushEvent(event, eventAccelerationList);
                  });
                }
                {
                  if (sys.hasFeature(sys.Feature.EVENT_GAMEPAD)) {
                    const eventGamepadList = self._eventGamepadList;
                    GamepadInputDevice._on(InputEventType.GAMEPAD_CHANGE, event => {
                      self._dispatchOrPushEvent(event, eventGamepadList);
                    });
                    GamepadInputDevice._on(InputEventType.GAMEPAD_INPUT, event => {
                      self._dispatchOrPushEvent(event, eventGamepadList);
                    });
                    GamepadInputDevice._on(InputEventType.HANDLE_POSE_INPUT, event => {
                      self._dispatchOrPushEvent(event, eventGamepadList);
                    });
                  }
                  if (sys.hasFeature(sys.Feature.EVENT_HANDLE)) {
                    const eventHandleList = self._eventHandleList;
                    handleInput._on(InputEventType.HANDLE_INPUT, event => {
                      self._dispatchOrPushEvent(event, eventHandleList);
                    });
                    handleInput._on(InputEventType.HANDLE_POSE_INPUT, event => {
                      self._dispatchOrPushEvent(event, eventHandleList);
                    });
                  }
                  if (sys.hasFeature(sys.Feature.EVENT_HMD)) {
                    const eventHMDList = self._eventHMDList;
                    self._hmdInput._on(InputEventType.HMD_POSE_INPUT, event => {
                      self._dispatchOrPushEvent(event, eventHMDList);
                    });
                  }
                  if (sys.hasFeature(sys.Feature.EVENT_HANDHELD)) {
                    const eventHandheldList = self._eventHandheldList;
                    self._handheldInput._on(InputEventType.HANDHELD_POSE_INPUT, event => {
                      self._dispatchOrPushEvent(event, eventHandheldList);
                    });
                  }
                }
              }
              _clearEvents() {
                this._eventKeyboardList.length = 0;
                this._eventAccelerationList.length = 0;
                this._eventGamepadList.length = 0;
                this._eventHandleList.length = 0;
                this._eventHMDList.length = 0;
              }
              _dispatchOrPushEvent(event, eventList) {
                {
                  eventList.push(event);
                }
              }
              _dispatchEventMouse(event) {
                this._emitEvent(event);
              }
              _dispatchEventTouch(eventTouch) {
                const touches = eventTouch.getTouches();
                const touchesLength = touches.length;
                for (let i = 0; i < touchesLength; ++i) {
                  eventTouch.touch = touches[i];
                  eventTouch.propagationStopped = eventTouch.propagationImmediateStopped = false;
                  this._emitEvent(eventTouch);
                }
              }
              _frameDispatchEvents() {
                const eventHMDList = this._eventHMDList;
                for (let i = 0, length = eventHMDList.length; i < length; ++i) {
                  const eventHMD = eventHMDList[i];
                  this._emitEvent(eventHMD);
                }
                const eventHandheldList = this._eventHandheldList;
                for (let i = 0, length = eventHandheldList.length; i < length; ++i) {
                  const eventHandheld = eventHandheldList[i];
                  this._emitEvent(eventHandheld);
                }
                this._mouseInput.dispatchEventsInCache();
                this._touchInput.dispatchEventsInCache();
                const eventKeyboardList = this._eventKeyboardList;
                for (let i = 0, length = eventKeyboardList.length; i < length; ++i) {
                  const eventKeyboard = eventKeyboardList[i];
                  this._emitEvent(eventKeyboard);
                }
                const eventAccelerationList = this._eventAccelerationList;
                for (let i = 0, length = eventAccelerationList.length; i < length; ++i) {
                  const eventAcceleration = eventAccelerationList[i];
                  this._emitEvent(eventAcceleration);
                }
                const eventGamepadList = this._eventGamepadList;
                for (let i = 0, length = eventGamepadList.length; i < length; ++i) {
                  const eventGamepad = eventGamepadList[i];
                  this._emitEvent(eventGamepad);
                }
                const eventHandleList = this._eventHandleList;
                for (let i = 0, length = eventHandleList.length; i < length; ++i) {
                  const eventHandle = eventHandleList[i];
                  this._emitEvent(eventHandle);
                }
                this._clearEvents();
              }
            } exports("au", Input);
            Input.EventType = InputEventType;
            const input = exports("o", new Input());

            class SystemEvent extends EventTarget {
              constructor() {
                super();
                input.on(InputEventType.MOUSE_DOWN, e => {
                  this.emit(SystemEventType.MOUSE_DOWN, e);
                });
                input.on(InputEventType.MOUSE_MOVE, e => {
                  this.emit(SystemEventType.MOUSE_MOVE, e);
                });
                input.on(InputEventType.MOUSE_UP, e => {
                  this.emit(SystemEventType.MOUSE_UP, e);
                });
                input.on(InputEventType.MOUSE_WHEEL, e => {
                  this.emit(SystemEventType.MOUSE_WHEEL, e);
                });
                input.on(InputEventType.TOUCH_START, e => {
                  this.emit(SystemEventType.TOUCH_START, e.touch, e);
                });
                input.on(InputEventType.TOUCH_MOVE, e => {
                  this.emit(SystemEventType.TOUCH_MOVE, e.touch, e);
                });
                input.on(InputEventType.TOUCH_END, e => {
                  this.emit(SystemEventType.TOUCH_END, e.touch, e);
                });
                input.on(InputEventType.TOUCH_CANCEL, e => {
                  this.emit(SystemEventType.TOUCH_CANCEL, e.touch, e);
                });
                input.on(InputEventType.KEY_DOWN, e => {
                  this.emit(SystemEventType.KEY_DOWN, e);
                });
                input.on(InputEventType.KEY_PRESSING, e => {
                  this.emit(SystemEventType.KEY_DOWN, e);
                });
                input.on(InputEventType.KEY_UP, e => {
                  this.emit(SystemEventType.KEY_UP, e);
                });
                input.on(InputEventType.DEVICEMOTION, e => {
                  this.emit(SystemEventType.DEVICEMOTION, e);
                });
              }
              setAccelerometerEnabled(isEnabled) {
                input.setAccelerometerEnabled(isEnabled);
              }
              setAccelerometerInterval(interval) {
                input.setAccelerometerInterval(interval);
              }
              on(type, callback, target, once) {
                super.on(type, callback, target, once);
                return callback;
              }
              off(type, callback, target) {
                super.off(type, callback, target);
              }
            } exports("aw", SystemEvent);
            SystemEvent.EventType = SystemEventType;
            cclegacy.SystemEvent = SystemEvent;
            const systemEvent = exports("av", new SystemEvent());
            cclegacy.systemEvent = systemEvent;

            replaceProperty(SystemEventType, 'Node.EventType', [{
              name: 'POSITION_PART',
              newName: 'TRANSFORM_CHANGED'
            }, {
              name: 'ROTATION_PART',
              newName: 'TRANSFORM_CHANGED'
            }, {
              name: 'SCALE_PART',
              newName: 'TRANSFORM_CHANGED'
            }]);
            replaceProperty(Event, 'Event', [{
              name: 'ACCELERATION',
              newName: 'DEVICEMOTION',
              target: SystemEvent.EventType,
              targetName: 'SystemEvent.EventType'
            }]);
            markAsWarning(Event, 'Event', [{
              name: 'TOUCH',
              suggest: 'please use SystemEvent.EventType.TOUCH_START, SystemEvent.EventType.TOUCH_MOVE, SystemEvent.EventType.TOUCH_END and SystemEvent.EventType.TOUCH_CANCEL instead'
            }, {
              name: 'MOUSE',
              suggest: 'please use SystemEvent.EventType.MOUSE_DOWN, SystemEvent.EventType.MOUSE_MOVE, SystemEvent.EventType.MOUSE_UP, SystemEvent.EventType.MOUSE_WHEEL, Node.EventType.MOUSE_ENTER and Node.EventType.MOUSE_LEAVE instead'
            }, {
              name: 'KEYBOARD',
              suggest: 'please use SystemEvent.EventType.KEY_DOWN and SystemEvent.EventType.KEY_UP instead'
            }]);
            replaceProperty(EventMouse, 'EventMouse', ['DOWN', 'UP', 'MOVE'].map(item => ({
              name: item,
              newName: `MOUSE_${item}`,
              target: SystemEvent.EventType,
              targetName: 'SystemEvent.EventType'
            })));
            replaceProperty(EventMouse, 'EventMouse', [{
              name: 'SCROLL',
              newName: 'MOUSE_WHEEL',
              target: SystemEvent.EventType,
              targetName: 'SystemEvent.EventType'
            }]);
            markAsWarning(EventMouse.prototype, 'EventMouse.prototype', [{
              name: 'eventType',
              suggest: 'please use EventMouse.prototype.type instead'
            }]);
            replaceProperty(EventTouch, 'EventTouch', [{
              name: 'BEGAN',
              newName: 'TOUCH_START',
              target: SystemEvent.EventType,
              targetName: 'SystemEvent.EventType'
            }]);
            replaceProperty(EventTouch, 'EventTouch', [{
              name: 'MOVED',
              newName: 'TOUCH_MOVE',
              target: SystemEvent.EventType,
              targetName: 'SystemEvent.EventType'
            }]);
            replaceProperty(EventTouch, 'EventTouch', [{
              name: 'ENDED',
              newName: 'TOUCH_END',
              target: SystemEvent.EventType,
              targetName: 'SystemEvent.EventType'
            }]);
            replaceProperty(EventTouch, 'EventTouch', [{
              name: 'CANCELLED',
              newName: 'TOUCH_CANCEL',
              target: SystemEvent.EventType,
              targetName: 'SystemEvent.EventType'
            }]);
            markAsWarning(EventTouch.prototype, 'EventTouch.prototype', [{
              name: 'getEventCode',
              suggest: 'please use EventTouch.prototype.type instead'
            }]);
            replaceProperty(EventTouch.prototype, 'EventTouch.prototype', [{
              name: 'getUILocationInView',
              newName: 'getLocationInView',
              target: EventTouch,
              targetName: 'EventTouch'
            }]);
            markAsWarning(macro.KEY, 'macro.KEY', ['back', 'menu', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '*', '+', '-', '/', ';', '=', ',', '.', '[', ']', 'dpadLeft', 'dpadRight', 'dpadUp', 'dpadDown', 'dpadCenter'].map(item => ({
              name: item
            })));
            markAsWarning(macro.KEY, 'macro.KEY', [{
              name: 'shift',
              suggest: 'please use KeyCode.SHIFT_LEFT instead'
            }]);
            markAsWarning(macro.KEY, 'macro.KEY', [{
              name: 'ctrl',
              suggest: 'please use KeyCode.CTRL_LEFT instead'
            }]);
            markAsWarning(macro.KEY, 'macro.KEY', [{
              name: 'alt',
              suggest: 'please use KeyCode.ALT_LEFT instead'
            }]);
            markAsWarning(macro, 'macro', [{
              name: 'KEY',
              suggest: 'please use KeyCode instead'
            }]);

            var _dec$2, _class$2;
            replaceProperty(Node.prototype, 'Node', [{
              name: 'childrenCount',
              newName: 'children.length',
              customGetter() {
                return this.children.length;
              }
            }]);
            replaceProperty(Node.prototype, 'Node', [{
              name: 'width',
              targetName: 'node.getComponent(UITransform)',
              customGetter() {
                return this._getUITransformComp().width;
              },
              customSetter(value) {
                this._getUITransformComp().width = value;
              }
            }, {
              name: 'height',
              targetName: 'node.getComponent(UITransform)',
              customGetter() {
                return this._getUITransformComp().height;
              },
              customSetter(value) {
                this._getUITransformComp().height = value;
              }
            }, {
              name: 'anchorX',
              targetName: 'node.getComponent(UITransform)',
              customGetter() {
                return this._getUITransformComp().anchorX;
              },
              customSetter(value) {
                this._getUITransformComp().anchorX = value;
              }
            }, {
              name: 'anchorY',
              targetName: 'node.getComponent(UITransform)',
              customGetter() {
                return this._getUITransformComp().anchorY;
              },
              customSetter(value) {
                this._getUITransformComp().anchorY = value;
              }
            }, {
              name: 'getAnchorPoint',
              targetName: 'node.getComponent(UITransform)',
              customFunction(out) {
                if (!out) {
                  out = new Vec2();
                }
                out.set(this._getUITransformComp().anchorPoint);
                return out;
              }
            }, {
              name: 'setAnchorPoint',
              targetName: 'node.getComponent(UITransform)',
              customFunction(point, y) {
                this._getUITransformComp().setAnchorPoint(point, y);
              }
            }, {
              name: 'getContentSize',
              targetName: 'node.getComponent(UITransform)',
              customFunction(out) {
                if (!out) {
                  out = new Size();
                }
                out.set(this._getUITransformComp().contentSize);
                return out;
              }
            }, {
              name: 'setContentSize',
              targetName: 'node.getComponent(UITransform)',
              customFunction(size, height) {
                if (typeof size === 'number') {
                  this._getUITransformComp().setContentSize(size, height);
                } else {
                  this._getUITransformComp().setContentSize(size);
                }
              }
            }]);
            removeProperty(SceneGlobals.prototype, 'SceneGlobals.prototype', [{
              name: 'aspect'
            }, {
              name: 'selfShadow'
            }, {
              name: 'linear'
            }, {
              name: 'packing'
            }, {
              name: 'autoAdapt'
            }, {
              name: 'fixedArea'
            }, {
              name: 'pcf'
            }, {
              name: 'bias'
            }, {
              name: 'normalBias'
            }, {
              name: 'near'
            }, {
              name: 'far'
            }, {
              name: 'shadowDistance'
            }, {
              name: 'invisibleOcclusionRange'
            }, {
              name: 'orthoSize'
            }, {
              name: 'saturation'
            }]);
            replaceProperty(SceneGlobals.prototype, 'SceneGlobals.prototype', [{
              name: 'distance',
              newName: 'planeHeight'
            }, {
              name: 'normal',
              newName: 'planeDirection'
            }, {
              name: 'size',
              newName: 'shadowMapSize'
            }]);
            removeProperty(Node.prototype, 'Node.prototype', [{
              name: 'addLayer'
            }, {
              name: 'removeLayer'
            }]);
            replaceProperty(NodeUIProperties.prototype, 'NodeUIProperties', [{
              name: 'opacityDirty',
              newName: 'colorDirty'
            }]);
            removeProperty(Layers, 'Layers', [{
              name: 'All'
            }, {
              name: 'RaycastMask'
            }, {
              name: 'check'
            }]);
            replaceProperty(Layers, 'Layers', [{
              name: 'Default',
              newName: 'DEFAULT',
              target: Layers.Enum,
              targetName: 'Layers.Enum'
            }, {
              name: 'Always',
              newName: 'ALWAYS',
              target: Layers.Enum,
              targetName: 'Layers.Enum'
            }, {
              name: 'IgnoreRaycast',
              newName: 'IGNORE_RAYCAST',
              target: Layers.Enum,
              targetName: 'Layers.Enum'
            }, {
              name: 'Gizmos',
              newName: 'GIZMOS',
              target: Layers.Enum,
              targetName: 'Layers.Enum'
            }, {
              name: 'Editor',
              newName: 'EDITOR',
              target: Layers.Enum,
              targetName: 'Layers.Enum'
            }, {
              name: 'UI',
              newName: 'UI_3D',
              target: Layers.Enum,
              targetName: 'Layers.Enum'
            }, {
              name: 'UI2D',
              newName: 'UI_2D',
              target: Layers.Enum,
              targetName: 'Layers.Enum'
            }, {
              name: 'SceneGizmo',
              newName: 'SCENE_GIZMO',
              target: Layers.Enum,
              targetName: 'Layers.Enum'
            }, {
              name: 'makeInclusiveMask',
              newName: 'makeMaskInclude',
              target: Layers,
              targetName: 'Layers'
            }, {
              name: 'makeExclusiveMask',
              newName: 'makeMaskExclude',
              target: Layers,
              targetName: 'Layers'
            }]);
            removeProperty(Layers.Enum, 'Layers.Enum', [{
              name: 'ALWAYS'
            }]);
            removeProperty(Layers.BitMask, 'Layers.BitMask', [{
              name: 'ALWAYS'
            }]);
            const HideInHierarchy = CCObjectFlags.HideInHierarchy;
            const DontSave = CCObjectFlags.DontSave;
            let PrivateNode = exports("ak", (_dec$2 = ccclass('cc.PrivateNode'), _dec$2(_class$2 = class PrivateNode extends Node {
              constructor(name) {
                super(name);
                warnID(12003, this.name);
                this.hideFlags |= DontSave | HideInHierarchy;
              }
            }) || _class$2));
            replaceProperty(SystemEventType, 'SystemEventType', ['MOUSE_ENTER', 'MOUSE_LEAVE', 'TRANSFORM_CHANGED', 'SCENE_CHANGED_FOR_PERSISTS', 'SIZE_CHANGED', 'ANCHOR_CHANGED', 'COLOR_CHANGED', 'CHILD_ADDED', 'CHILD_REMOVED', 'PARENT_CHANGED', 'NODE_DESTROYED', 'LAYER_CHANGED', 'SIBLING_ORDER_CHANGED'].map(name => ({
              name,
              target: Node.EventType,
              targetName: 'Node.EventType'
            })));
            replaceProperty(Node.EventType, 'Node.EventType', [{
              name: 'DEVICEMOTION',
              target: SystemEvent.EventType,
              targetName: 'SystemEvent.EventType'
            }, {
              name: 'KEY_DOWN',
              target: SystemEvent.EventType,
              targetName: 'SystemEvent.EventType'
            }, {
              name: 'KEY_UP',
              target: SystemEvent.EventType,
              targetName: 'SystemEvent.EventType'
            }]);
            legacyCC.PrivateNode = PrivateNode;

            deprecateModuleExportedName({
              BaseNode: {
                newName: 'Node',
                since: '3.7.0',
                removed: false
              }
            });

            var _dec$1, _dec2, _class$1, _class2$1, _initializer$1, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _class4, _class5, _initializer2$1, _initializer3$1, _initializer4, _initializer5, _initializer6, _dec9, _class7, _class8, _initializer7, _dec10, _dec11, _dec12, _class10, _class11, _initializer8, _initializer9, _initializer10, _dec13, _dec14, _dec15, _class13, _class14, _initializer11, _initializer12, _dec16, _dec17, _dec18, _class16, _class17, _initializer13, _initializer14, _dec19, _dec20, _dec21, _dec22, _dec23, _dec24, _class19, _class20, _initializer15, _initializer16, _initializer17, _initializer18, _initializer19, _initializer20, _dec25, _dec26, _dec27, _dec28, _class22, _class23, _initializer21, _initializer22, _initializer23, _initializer24, _initializer25, _initializer26;
            let TargetInfo = (_dec$1 = ccclass('cc.TargetInfo'), _dec2 = type([CCString]), _dec$1(_class$1 = (_class2$1 = class TargetInfo {
              constructor() {
                this.localID = _initializer$1 && _initializer$1();
              }
            }, (_initializer$1 = applyDecoratedInitializer(_class2$1.prototype, "localID", [serializable, _dec2], function () {
              return [];
            })), _class2$1)) || _class$1);
            let TargetOverrideInfo = (_dec3 = ccclass('cc.TargetOverrideInfo'), _dec4 = type(CCObject), _dec5 = type(TargetInfo), _dec6 = type([CCString]), _dec7 = type(Node), _dec8 = type(TargetInfo), _dec3(_class4 = (_class5 = class TargetOverrideInfo {
              constructor() {
                this.source = _initializer2$1 && _initializer2$1();
                this.sourceInfo = _initializer3$1 && _initializer3$1();
                this.propertyPath = _initializer4 && _initializer4();
                this.target = _initializer5 && _initializer5();
                this.targetInfo = _initializer6 && _initializer6();
              }
            }, (_initializer2$1 = applyDecoratedInitializer(_class5.prototype, "source", [serializable, _dec4], function () {
              return null;
            }), _initializer3$1 = applyDecoratedInitializer(_class5.prototype, "sourceInfo", [serializable, _dec5], function () {
              return null;
            }), _initializer4 = applyDecoratedInitializer(_class5.prototype, "propertyPath", [serializable, _dec6], function () {
              return [];
            }), _initializer5 = applyDecoratedInitializer(_class5.prototype, "target", [serializable, _dec7], function () {
              return null;
            }), _initializer6 = applyDecoratedInitializer(_class5.prototype, "targetInfo", [serializable, _dec8], function () {
              return null;
            })), _class5)) || _class4);
            let CompPrefabInfo = (_dec9 = ccclass('cc.CompPrefabInfo'), _dec9(_class7 = (_class8 = class CompPrefabInfo {
              constructor() {
                this.fileId = _initializer7 && _initializer7();
              }
            }, (_initializer7 = applyDecoratedInitializer(_class8.prototype, "fileId", [serializable], function () {
              return '';
            })), _class8)) || _class7);
            let PropertyOverrideInfo = (_dec10 = ccclass('CCPropertyOverrideInfo'), _dec11 = type(TargetInfo), _dec12 = type([CCString]), _dec10(_class10 = (_class11 = class PropertyOverrideInfo {
              constructor() {
                this.targetInfo = _initializer8 && _initializer8();
                this.propertyPath = _initializer9 && _initializer9();
                this.value = _initializer10 && _initializer10();
              }
              isTarget(localID, propPath) {
              }
            }, (_initializer8 = applyDecoratedInitializer(_class11.prototype, "targetInfo", [serializable, _dec11], function () {
              return null;
            }), _initializer9 = applyDecoratedInitializer(_class11.prototype, "propertyPath", [serializable, _dec12], function () {
              return [];
            }), _initializer10 = applyDecoratedInitializer(_class11.prototype, "value", [serializable], null)), _class11)) || _class10);
            let MountedChildrenInfo = (_dec13 = ccclass('cc.MountedChildrenInfo'), _dec14 = type(TargetInfo), _dec15 = type([Node]), _dec13(_class13 = (_class14 = class MountedChildrenInfo {
              constructor() {
                this.targetInfo = _initializer11 && _initializer11();
                this.nodes = _initializer12 && _initializer12();
              }
              isTarget(localID) {
              }
            }, (_initializer11 = applyDecoratedInitializer(_class14.prototype, "targetInfo", [serializable, _dec14], function () {
              return null;
            }), _initializer12 = applyDecoratedInitializer(_class14.prototype, "nodes", [serializable, _dec15], function () {
              return [];
            })), _class14)) || _class13);
            let MountedComponentsInfo = (_dec16 = ccclass('cc.MountedComponentsInfo'), _dec17 = type(TargetInfo), _dec18 = type([Component]), _dec16(_class16 = (_class17 = class MountedComponentsInfo {
              constructor() {
                this.targetInfo = _initializer13 && _initializer13();
                this.components = _initializer14 && _initializer14();
              }
              isTarget(localID) {
              }
            }, (_initializer13 = applyDecoratedInitializer(_class17.prototype, "targetInfo", [serializable, _dec17], function () {
              return null;
            }), _initializer14 = applyDecoratedInitializer(_class17.prototype, "components", [serializable, _dec18], function () {
              return [];
            })), _class17)) || _class16);
            let PrefabInstance = (_dec19 = ccclass('cc.PrefabInstance'), _dec20 = type(Node), _dec21 = type([MountedChildrenInfo]), _dec22 = type([MountedComponentsInfo]), _dec23 = type([PropertyOverrideInfo]), _dec24 = type([TargetInfo]), _dec19(_class19 = (_class20 = class PrefabInstance {
              constructor() {
                this.fileId = _initializer15 && _initializer15();
                this.prefabRootNode = _initializer16 && _initializer16();
                this.mountedChildren = _initializer17 && _initializer17();
                this.mountedComponents = _initializer18 && _initializer18();
                this.propertyOverrides = _initializer19 && _initializer19();
                this.removedComponents = _initializer20 && _initializer20();
                this.targetMap = {};
                this.expanded = false;
              }
              findPropertyOverride(localID, propPath) {
              }
              removePropertyOverride(localID, propPath) {
              }
            }, (_initializer15 = applyDecoratedInitializer(_class20.prototype, "fileId", [serializable], function () {
              return '';
            }), _initializer16 = applyDecoratedInitializer(_class20.prototype, "prefabRootNode", [serializable, _dec20], null), _initializer17 = applyDecoratedInitializer(_class20.prototype, "mountedChildren", [serializable, _dec21], function () {
              return [];
            }), _initializer18 = applyDecoratedInitializer(_class20.prototype, "mountedComponents", [serializable, _dec22], function () {
              return [];
            }), _initializer19 = applyDecoratedInitializer(_class20.prototype, "propertyOverrides", [serializable, _dec23], function () {
              return [];
            }), _initializer20 = applyDecoratedInitializer(_class20.prototype, "removedComponents", [serializable, _dec24], function () {
              return [];
            })), _class20)) || _class19);
            let PrefabInfo = (_dec25 = ccclass('cc.PrefabInfo'), _dec26 = type(Node), _dec27 = type(PrefabInstance), _dec28 = type([TargetOverrideInfo]), _dec25(_class22 = (_class23 = class PrefabInfo {
              constructor() {
                this.root = _initializer21 && _initializer21();
                this.asset = _initializer22 && _initializer22();
                this.fileId = _initializer23 && _initializer23();
                this.instance = _initializer24 && _initializer24();
                this.targetOverrides = _initializer25 && _initializer25();
                this.nestedPrefabInstanceRoots = _initializer26 && _initializer26();
              }
            }, (_initializer21 = applyDecoratedInitializer(_class23.prototype, "root", [serializable, _dec26], null), _initializer22 = applyDecoratedInitializer(_class23.prototype, "asset", [serializable], null), _initializer23 = applyDecoratedInitializer(_class23.prototype, "fileId", [serializable], function () {
              return '';
            }), _initializer24 = applyDecoratedInitializer(_class23.prototype, "instance", [serializable, _dec27], null), _initializer25 = applyDecoratedInitializer(_class23.prototype, "targetOverrides", [serializable, _dec28], null), _initializer26 = applyDecoratedInitializer(_class23.prototype, "nestedPrefabInstanceRoots", [serializable], null)), _class23)) || _class22);
            cclegacy._PrefabInfo = PrefabInfo;

            function createNodeWithPrefab(node) {
              const prefabInfo = node == null ? undefined : node.prefab;
              if (!prefabInfo) {
                return;
              }
              const prefabInstance = prefabInfo.instance;
              if (!prefabInstance) {
                return;
              }
              if (!prefabInfo.asset) {
                {
                  errorID(3701, node.name);
                }
                prefabInfo.instance = undefined;
                return;
              }
              const _objFlags = node._objFlags;
              const _parent = node.getParent();
              const _id = node.uuid;
              node[editorExtrasTag];
              cclegacy.game._isCloning = true;
              {
                prefabInfo.asset._doInstantiate(node);
              }
              cclegacy.game._isCloning = false;
              node._objFlags = _objFlags;
              node.modifyParent(_parent);
              node.id = _id;
              if (node.prefab) {
                node.prefab.instance = prefabInfo.instance;
              }
            }
            function generateTargetMap(node, targetMap, isRoot) {
              var _node$prefab;
              if (!targetMap) {
                return;
              }
              if (!node) {
                return;
              }
              let curTargetMap = targetMap;
              const prefabInstance = (_node$prefab = node.prefab) == null ? undefined : _node$prefab.instance;
              if (!isRoot && prefabInstance) {
                targetMap[prefabInstance.fileId] = {};
                curTargetMap = targetMap[prefabInstance.fileId];
              }
              const prefabInfo = node.prefab;
              if (prefabInfo) {
                curTargetMap[prefabInfo.fileId] = node;
              }
              node.components.forEach(comp => {
                if (comp.__prefab) {
                  curTargetMap[comp.__prefab.fileId] = comp;
                }
              });
              node.children.forEach(childNode => {
                generateTargetMap(childNode, curTargetMap, false);
              });
            }
            function getTarget(localID, targetMap) {
              if (!localID) {
                return null;
              }
              let target = null;
              let targetIter = targetMap;
              for (let i = 0; i < localID.length; i++) {
                if (!targetIter) {
                  return null;
                }
                targetIter = targetIter[localID[i]];
              }
              target = targetIter;
              return target;
            }
            function applyMountedChildren(node, mountedChildren, targetMap) {
              if (!mountedChildren) {
                return;
              }
              for (let i = 0; i < mountedChildren.length; i++) {
                const childInfo = mountedChildren[i];
                if (childInfo && childInfo.targetInfo) {
                  const target = getTarget(childInfo.targetInfo.localID, targetMap);
                  if (!target) {
                    continue;
                  }
                  let curTargetMap = targetMap;
                  const localID = childInfo.targetInfo.localID;
                  if (localID.length > 0) {
                    for (let i = 0; i < localID.length - 1; i++) {
                      curTargetMap = curTargetMap[localID[i]];
                    }
                  }
                  if (childInfo.nodes) {
                    for (let i = 0; i < childInfo.nodes.length; i++) {
                      const childNode = childInfo.nodes[i];
                      if (!childNode || target.children.includes(childNode)) {
                        continue;
                      }
                      target.children.push(childNode);
                      childNode.modifyParent(target);
                      generateTargetMap(childNode, curTargetMap, false);
                      childNode.siblingIndex = target.children.length - 1;
                      expandPrefabInstanceNode(childNode, true);
                    }
                  }
                }
              }
            }
            function applyMountedComponents(node, mountedComponents, targetMap) {
              if (!mountedComponents) {
                return;
              }
              for (let i = 0; i < mountedComponents.length; i++) {
                const componentsInfo = mountedComponents[i];
                if (componentsInfo && componentsInfo.targetInfo) {
                  const target = getTarget(componentsInfo.targetInfo.localID, targetMap);
                  if (!target) {
                    continue;
                  }
                  if (componentsInfo.components) {
                    for (let i = 0; i < componentsInfo.components.length; i++) {
                      const comp = componentsInfo.components[i];
                      if (!comp) {
                        continue;
                      }
                      comp.node = target;
                      target.getWritableComponents().push(comp);
                    }
                  }
                }
              }
            }
            function applyRemovedComponents(node, removedComponents, targetMap) {
              if (!removedComponents) {
                return;
              }
              for (let i = 0; i < removedComponents.length; i++) {
                const targetInfo = removedComponents[i];
                if (targetInfo) {
                  const target = getTarget(targetInfo.localID, targetMap);
                  if (!target || !target.node) {
                    continue;
                  }
                  const index = target.node.components.indexOf(target);
                  if (index >= 0) {
                    target.node.getWritableComponents().splice(index, 1);
                  }
                }
              }
            }
            function applyPropertyOverrides(node, propertyOverrides, targetMap) {
              if (propertyOverrides.length <= 0) {
                return;
              }
              let target = null;
              for (let i = 0; i < propertyOverrides.length; i++) {
                const propOverride = propertyOverrides[i];
                if (propOverride && propOverride.targetInfo) {
                  const targetInfo = propOverride.targetInfo;
                  target = getTarget(targetInfo.localID, targetMap);
                  if (!target) {
                    continue;
                  }
                  let targetPropOwner = target;
                  const propertyPath = propOverride.propertyPath.slice();
                  if (propertyPath.length > 0) {
                    const targetPropName = propertyPath.pop();
                    if (!targetPropName) {
                      continue;
                    }
                    for (let i = 0; i < propertyPath.length; i++) {
                      const propName = propertyPath[i];
                      targetPropOwner = targetPropOwner[propName];
                      if (!targetPropOwner) {
                        break;
                      }
                    }
                    if (!targetPropOwner) {
                      continue;
                    }
                    if (Array.isArray(targetPropOwner)) {
                      if (targetPropName === 'length') {
                        targetPropOwner[targetPropName] = propOverride.value;
                      } else {
                        const index = Number.parseInt(targetPropName);
                        if (Number.isInteger(index) && index < targetPropOwner.length) {
                          targetPropOwner[targetPropName] = propOverride.value;
                        }
                      }
                    } else if (targetPropOwner[targetPropName] instanceof ValueType) {
                      targetPropOwner[targetPropName].set(propOverride.value);
                    } else {
                      targetPropOwner[targetPropName] = propOverride.value;
                    }
                  }
                }
              }
            }
            function applyTargetOverrides(node) {
              var _node$prefab2;
              const targetOverrides = (_node$prefab2 = node.prefab) == null ? undefined : _node$prefab2.targetOverrides;
              if (targetOverrides) {
                for (let i = 0; i < targetOverrides.length; i++) {
                  var _targetAsNode$prefab;
                  const targetOverride = targetOverrides[i];
                  let source = targetOverride.source;
                  const sourceInfo = targetOverride.sourceInfo;
                  if (sourceInfo) {
                    var _src$prefab;
                    const src = targetOverride.source;
                    const sourceInstance = src == null ? undefined : (_src$prefab = src.prefab) == null ? undefined : _src$prefab.instance;
                    if (sourceInstance && sourceInstance.targetMap) {
                      source = getTarget(sourceInfo.localID, sourceInstance.targetMap);
                    }
                  }
                  if (!source) {
                    continue;
                  }
                  let target = null;
                  const targetInfo = targetOverride.targetInfo;
                  if (!targetInfo) {
                    continue;
                  }
                  const targetAsNode = targetOverride.target;
                  const targetInstance = targetAsNode == null ? undefined : (_targetAsNode$prefab = targetAsNode.prefab) == null ? undefined : _targetAsNode$prefab.instance;
                  if (!targetInstance || !targetInstance.targetMap) {
                    continue;
                  }
                  target = getTarget(targetInfo.localID, targetInstance.targetMap);
                  if (!target) {
                    continue;
                  }
                  const propertyPath = targetOverride.propertyPath.slice();
                  let targetPropOwner = source;
                  if (propertyPath.length > 0) {
                    const targetPropName = propertyPath.pop();
                    if (!targetPropName) {
                      return;
                    }
                    for (let i = 0; i < propertyPath.length; i++) {
                      const propName = propertyPath[i];
                      targetPropOwner = targetPropOwner[propName];
                      if (!targetPropOwner) {
                        break;
                      }
                    }
                    if (!targetPropOwner) {
                      continue;
                    }
                    targetPropOwner[targetPropName] = target;
                  }
                }
              }
            }
            function expandPrefabInstanceNode(node, recursively = false) {
              var _node$prefab3;
              const prefabInstance = node == null ? undefined : (_node$prefab3 = node.prefab) == null ? undefined : _node$prefab3.instance;
              if (prefabInstance && !prefabInstance.expanded) {
                createNodeWithPrefab(node);
                if (recursively) {
                  if (node && node.children) {
                    node.children.forEach(child => {
                      expandPrefabInstanceNode(child, true);
                    });
                  }
                }
                const targetMap = {};
                prefabInstance.targetMap = targetMap;
                generateTargetMap(node, targetMap, true);
                applyMountedChildren(node, prefabInstance.mountedChildren, targetMap);
                applyRemovedComponents(node, prefabInstance.removedComponents, targetMap);
                applyMountedComponents(node, prefabInstance.mountedComponents, targetMap);
                applyPropertyOverrides(node, prefabInstance.propertyOverrides, targetMap);
                prefabInstance.expanded = true;
              } else if (recursively) {
                if (node && node.children) {
                  node.children.forEach(child => {
                    expandPrefabInstanceNode(child, true);
                  });
                }
              }
            }
            function expandNestedPrefabInstanceNode(node) {
              const prefabInfo = node.prefab;
              if (prefabInfo && prefabInfo.nestedPrefabInstanceRoots) {
                prefabInfo.nestedPrefabInstanceRoots.forEach(instanceNode => {
                  expandPrefabInstanceNode(instanceNode);
                  applyTargetOverrides(instanceNode);
                });
              }
            }
            function applyNodeAndComponentId(prefabInstanceNode, rootId) {
              const {
                components,
                children
              } = prefabInstanceNode;
              for (let i = 0; i < components.length; i++) {
                var _comp$__prefab$fileId, _comp$__prefab;
                const comp = components[i];
                const fileID = (_comp$__prefab$fileId = (_comp$__prefab = comp.__prefab) == null ? undefined : _comp$__prefab.fileId) !== null && _comp$__prefab$fileId !== undefined ? _comp$__prefab$fileId : '';
                comp._id = `${rootId}${fileID}`;
              }
              for (let i = 0; i < children.length; i++) {
                const child = children[i];
                const prefabInfo = child.prefab;
                const fileId = prefabInfo != null && prefabInfo.instance ? prefabInfo.instance.fileId : prefabInfo == null ? undefined : prefabInfo.fileId;
                if (!fileId) continue;
                child.id = `${rootId}${fileId}`;
                if (!(prefabInfo != null && prefabInfo.instance)) {
                  applyNodeAndComponentId(child, rootId);
                }
              }
            }

            var utils = /*#__PURE__*/Object.freeze({
                __proto__: null,
                CompPrefabInfo: CompPrefabInfo,
                MountedChildrenInfo: MountedChildrenInfo,
                MountedComponentsInfo: MountedComponentsInfo,
                PrefabInfo: PrefabInfo,
                PrefabInstance: PrefabInstance,
                PropertyOverrideInfo: PropertyOverrideInfo,
                TargetInfo: TargetInfo,
                TargetOverrideInfo: TargetOverrideInfo,
                applyMountedChildren: applyMountedChildren,
                applyMountedComponents: applyMountedComponents,
                applyNodeAndComponentId: applyNodeAndComponentId,
                applyPropertyOverrides: applyPropertyOverrides,
                applyRemovedComponents: applyRemovedComponents,
                applyTargetOverrides: applyTargetOverrides,
                createNodeWithPrefab: createNodeWithPrefab,
                expandNestedPrefabInstanceNode: expandNestedPrefabInstanceNode,
                expandPrefabInstanceNode: expandPrefabInstanceNode,
                generateTargetMap: generateTargetMap,
                getTarget: getTarget
            });

            const Scene = exports("n", jsb.Scene);
            legacyCC.Scene = Scene;
            const sceneProto = Scene.prototype;
            Object.defineProperty(sceneProto, '_globals', {
              enumerable: true,
              configurable: true,
              get() {
                return this.getSceneGlobals();
              },
              set(v) {
                this._globalRef = v;
                this.setSceneGlobals(v);
              }
            });
            Object.defineProperty(sceneProto, 'globals', {
              enumerable: true,
              configurable: true,
              get() {
                return this.getSceneGlobals();
              }
            });
            Object.defineProperty(sceneProto, '_renderScene', {
              enumerable: true,
              configurable: true,
              get() {
                if (!this._renderSceneInternal) {
                  this._renderSceneInternal = this.getRenderScene();
                }
                return this._renderSceneInternal;
              }
            });
            Object.defineProperty(sceneProto, 'renderScene', {
              enumerable: true,
              configurable: true,
              get() {
                if (!this._renderSceneInternal) {
                  this._renderSceneInternal = this.getRenderScene();
                }
                return this._renderSceneInternal;
              }
            });
            sceneProto._ctor = function () {
              Node.prototype._ctor.apply(this, arguments);
              this._inited = false;
              this._renderSceneInternal = null;
              this._globalRef = null;
              this._prefabSyncedInLiveReload = false;
            };
            sceneProto._onBatchCreated = function (dontSyncChildPrefab) {
              if (this._parent) {
                this._siblingIndex = this._parent.children.indexOf(this);
              }
              const children = this._children;
              const len = children.length;
              let child;
              for (let i = 0; i < len; ++i) {
                child = children[i];
                child._siblingIndex = i;
                child._onBatchCreated(dontSyncChildPrefab);
              }
            };
            const oldLoad = sceneProto._load;
            sceneProto._load = function () {
              this._scene = this;
              if (!this._inited) {
                expandNestedPrefabInstanceNode(this);
                applyTargetOverrides(this);
                this._onBatchCreated(EDITOR);
                this._inited = true;
              }
              updateChildrenForDeserialize(this);
              oldLoad.call(this);
            };
            sceneProto._activate = function (active) {
              active = active !== false;
              legacyCC.director._nodeActivator.activateNode(this, active);
              {
                this._globals.activate(this);
                if (this._renderScene) {
                  this._renderScene.activate();
                }
              }
            };
            sceneProto._instantiate = function () {};
            patch_cc_Scene({
              Scene,
              SceneGlobals
            });

            const fastRemoveAt = fastRemoveAt$1;
            const IsStartCalled = CCObjectFlags.IsStartCalled;
            const IsOnEnableCalled$1 = CCObjectFlags.IsOnEnableCalled;
            CCObjectFlags.IsEditorOnEnableCalled;
            function sortedIndex(array, comp) {
              const order = comp.constructor._executionOrder;
              const id = comp._id;
              let l = 0;
              for (let h = array.length - 1, m = h >>> 1; l <= h; m = l + h >>> 1) {
                const test = array[m];
                const testOrder = test.constructor._executionOrder;
                if (testOrder > order) {
                  h = m - 1;
                } else if (testOrder < order) {
                  l = m + 1;
                } else {
                  const testId = test._id;
                  if (testId > id) {
                    h = m - 1;
                  } else if (testId < id) {
                    l = m + 1;
                  } else {
                    return m;
                  }
                }
              }
              return ~l;
            }
            function stableRemoveInactive(iterator, flagToClear) {
              const array = iterator.array;
              let next = iterator.i + 1;
              while (next < array.length) {
                const comp = array[next];
                if (comp.node._activeInHierarchy) {
                  ++next;
                } else {
                  iterator.removeAt(next);
                  if (flagToClear) {
                    comp._objFlags &= ~flagToClear;
                  }
                }
              }
            }
            class LifeCycleInvoker {
              get zero() {
                return this._zero;
              }
              get neg() {
                return this._neg;
              }
              get pos() {
                return this._pos;
              }
              constructor(invokeFunc) {
                const Iterator = MutableForwardIterator;
                this._zero = new Iterator([]);
                this._neg = new Iterator([]);
                this._pos = new Iterator([]);
                this._invoke = invokeFunc;
              }
            }
            LifeCycleInvoker.stableRemoveInactive = stableRemoveInactive;
            function compareOrder(a, b) {
              return a.constructor._executionOrder - b.constructor._executionOrder;
            }
            class OneOffInvoker extends LifeCycleInvoker {
              add(comp) {
                const order = comp.constructor._executionOrder;
                (order === 0 ? this._zero : order < 0 ? this._neg : this._pos).array.push(comp);
              }
              remove(comp) {
                const order = comp.constructor._executionOrder;
                (order === 0 ? this._zero : order < 0 ? this._neg : this._pos).fastRemove(comp);
              }
              cancelInactive(flagToClear) {
                stableRemoveInactive(this._zero, flagToClear);
                stableRemoveInactive(this._neg, flagToClear);
                stableRemoveInactive(this._pos, flagToClear);
              }
              invoke() {
                const compsNeg = this._neg;
                if (compsNeg.array.length > 0) {
                  compsNeg.array.sort(compareOrder);
                  this._invoke(compsNeg);
                  compsNeg.array.length = 0;
                }
                this._invoke(this._zero);
                this._zero.array.length = 0;
                const compsPos = this._pos;
                if (compsPos.array.length > 0) {
                  compsPos.array.sort(compareOrder);
                  this._invoke(compsPos);
                  compsPos.array.length = 0;
                }
              }
            }
            class ReusableInvoker extends LifeCycleInvoker {
              constructor(invokeFunc) {
                super(invokeFunc);
              }
              add(comp) {
                const order = comp.constructor._executionOrder;
                if (order === 0) {
                  this._zero.array.push(comp);
                } else {
                  const array = order < 0 ? this._neg.array : this._pos.array;
                  const i = sortedIndex(array, comp);
                  if (i < 0) {
                    array.splice(~i, 0, comp);
                  } else {
                    warn('component already added:', comp.name);
                  }
                }
              }
              remove(comp) {
                const order = comp.constructor._executionOrder;
                if (order === 0) {
                  this._zero.fastRemove(comp);
                } else {
                  const iterator = order < 0 ? this._neg : this._pos;
                  const i = sortedIndex(iterator.array, comp);
                  if (i >= 0) {
                    iterator.removeAt(i);
                  }
                }
              }
              invoke(dt) {
                if (this._neg.array.length > 0) {
                  this._invoke(this._neg, dt);
                }
                this._invoke(this._zero, dt);
                if (this._pos.array.length > 0) {
                  this._invoke(this._pos, dt);
                }
              }
            }
            function createInvokeImplJit(code, useDt, ensureFlag) {
              const body = `${'var a=it.array;' + 'for(it.i=0;it.i<a.length;++it.i){' + 'var c=a[it.i];'}${code}}`;
              const fastPath = useDt ? Function('it', 'dt', body) : Function('it', body);
              const singleInvoke = Function('c', 'dt', code);
              return createInvokeImpl(singleInvoke, fastPath, ensureFlag);
            }
            function createInvokeImpl(singleInvoke, fastPath, ensureFlag) {
              return (iterator, dt) => {
                try {
                  fastPath(iterator, dt);
                } catch (e) {
                  legacyCC._throw(e);
                  const array = iterator.array;
                  if (ensureFlag) {
                    array[iterator.i]._objFlags |= ensureFlag;
                  }
                  ++iterator.i;
                  for (; iterator.i < array.length; ++iterator.i) {
                    try {
                      singleInvoke(array[iterator.i], dt);
                    } catch (e) {
                      legacyCC._throw(e);
                      if (ensureFlag) {
                        array[iterator.i]._objFlags |= ensureFlag;
                      }
                    }
                  }
                }
              };
            }
            const invokeStart = createInvokeImplJit(`c.start();c._objFlags|=${IsStartCalled}`, false, IsStartCalled) ;
            const invokeUpdate = createInvokeImplJit('c.update(dt)', true) ;
            const invokeLateUpdate = createInvokeImplJit('c.lateUpdate(dt)', true) ;
            const invokeOnEnable = iterator => {
              const compScheduler = legacyCC.director._compScheduler;
              const array = iterator.array;
              for (iterator.i = 0; iterator.i < array.length; ++iterator.i) {
                const comp = array[iterator.i];
                if (comp._enabled) {
                  comp.onEnable();
                  const deactivatedDuringOnEnable = !comp.node._activeInHierarchy;
                  if (!deactivatedDuringOnEnable) {
                    compScheduler._onEnabled(comp);
                  }
                }
              }
            };
            class ComponentScheduler {
              constructor() {
                this._deferredComps = [];
                this.unscheduleAll();
              }
              unscheduleAll() {
                this.startInvoker = new OneOffInvoker(invokeStart);
                this.updateInvoker = new ReusableInvoker(invokeUpdate);
                this.lateUpdateInvoker = new ReusableInvoker(invokeLateUpdate);
                this._updating = false;
              }
              _onEnabled(comp) {
                legacyCC.director.getScheduler().resumeTarget(comp);
                comp._objFlags |= IsOnEnableCalled$1;
                if (this._updating) {
                  this._deferredComps.push(comp);
                } else {
                  this._scheduleImmediate(comp);
                }
              }
              _onDisabled(comp) {
                legacyCC.director.getScheduler().pauseTarget(comp);
                comp._objFlags &= ~IsOnEnableCalled$1;
                const index = this._deferredComps.indexOf(comp);
                if (index >= 0) {
                  fastRemoveAt(this._deferredComps, index);
                  return;
                }
                if (comp.internalStart && !(comp._objFlags & IsStartCalled)) {
                  this.startInvoker.remove(comp);
                }
                if (comp.internalUpdate) {
                  this.updateInvoker.remove(comp);
                }
                if (comp.internalLateUpdate) {
                  this.lateUpdateInvoker.remove(comp);
                }
              }
              enableComp(comp, invoker) {
                if (!(comp._objFlags & IsOnEnableCalled$1)) {
                  if (comp.internalOnEnable) {
                    if (invoker) {
                      invoker.add(comp);
                      return;
                    } else {
                      comp.internalOnEnable();
                      const deactivatedDuringOnEnable = !comp.node.activeInHierarchy;
                      if (deactivatedDuringOnEnable) {
                        return;
                      }
                    }
                  }
                  this._onEnabled(comp);
                }
              }
              disableComp(comp) {
                if (comp._objFlags & IsOnEnableCalled$1) {
                  if (comp.internalOnDisable) {
                    comp.internalOnDisable();
                  }
                  this._onDisabled(comp);
                }
              }
              startPhase() {
                this._updating = true;
                this.startInvoker.invoke();
                this._startForNewComps();
              }
              updatePhase(dt) {
                this.updateInvoker.invoke(dt);
              }
              lateUpdatePhase(dt) {
                this.lateUpdateInvoker.invoke(dt);
                this._updating = false;
                this._startForNewComps();
              }
              _startForNewComps() {
                if (this._deferredComps.length > 0) {
                  this._deferredSchedule();
                  this.startInvoker.invoke();
                }
              }
              _scheduleImmediate(comp) {
                if (typeof comp.internalStart === 'function' && !(comp._objFlags & IsStartCalled)) {
                  this.startInvoker.add(comp);
                }
                if (typeof comp.internalUpdate === 'function') {
                  this.updateInvoker.add(comp);
                }
                if (typeof comp.internalLateUpdate === 'function') {
                  this.lateUpdateInvoker.add(comp);
                }
              }
              _deferredSchedule() {
                const comps = this._deferredComps;
                for (let i = 0, len = comps.length; i < len; i++) {
                  this._scheduleImmediate(comps[i]);
                }
                comps.length = 0;
              }
            } exports("l", ComponentScheduler);

            const MAX_POOL_SIZE = 4;
            const IsPreloadStarted = CCObjectFlags.IsPreloadStarted;
            const IsOnLoadStarted = CCObjectFlags.IsOnLoadStarted;
            const IsOnLoadCalled = CCObjectFlags.IsOnLoadCalled;
            const IsOnEnableCalled = CCObjectFlags.IsOnEnableCalled;
            const Deactivating = CCObjectFlags.Deactivating;
            class UnsortedInvoker extends LifeCycleInvoker {
              constructor(invokeFunc) {
                super(invokeFunc);
              }
              add(comp) {
                this._zero.array.push(comp);
              }
              remove(comp) {
                this._zero.fastRemove(comp);
              }
              cancelInactive(flagToClear) {
                LifeCycleInvoker.stableRemoveInactive(this._zero, flagToClear);
              }
              invoke() {
                this._invoke(this._zero);
                this._zero.array.length = 0;
              }
            }
            const invokePreload = createInvokeImplJit('c.__preload();') ;
            const invokeOnLoad = createInvokeImplJit(`c.onLoad();c._objFlags|=${IsOnLoadCalled}`, false, IsOnLoadCalled) ;
            const activateTasksPool = new Pool$1(MAX_POOL_SIZE);
            activateTasksPool.get = function getActivateTask() {
              const task = this._get() || {
                preload: new UnsortedInvoker(invokePreload),
                onLoad: new OneOffInvoker(invokeOnLoad),
                onEnable: new OneOffInvoker(invokeOnEnable)
              };
              task.preload.zero.i = -1;
              let invoker = task.onLoad;
              invoker.zero.i = -1;
              invoker.neg.i = -1;
              invoker.pos.i = -1;
              invoker = task.onEnable;
              invoker.zero.i = -1;
              invoker.neg.i = -1;
              invoker.pos.i = -1;
              return task;
            };
            function _componentCorrupted(node, comp, index) {
              errorID(3817, node.name, index);
              log('Corrupted component value:', comp);
              if (comp) {
                node._removeComponent(comp);
              } else {
                removeAt(node.getWritableComponents(), index);
              }
            }
            class NodeActivator {
              constructor() {
                this.reset();
              }
              reset() {
                this._activatingStack = [];
              }
              activateNode(node, active) {
                if (active) {
                  const task = activateTasksPool.get();
                  if (task) {
                    this._activatingStack.push(task);
                    this._activateNodeRecursively(node, task.preload, task.onLoad, task.onEnable);
                    task.preload.invoke();
                    task.onLoad.invoke();
                    task.onEnable.invoke();
                    this._activatingStack.pop();
                    activateTasksPool.put(task);
                  }
                } else {
                  this._deactivateNodeRecursively(node);
                  const stack = this._activatingStack;
                  for (const lastTask of stack) {
                    lastTask.preload.cancelInactive(IsPreloadStarted);
                    lastTask.onLoad.cancelInactive(IsOnLoadStarted);
                    lastTask.onEnable.cancelInactive(IsOnEnableCalled);
                  }
                }
                node.emit(NodeEventType.ACTIVE_IN_HIERARCHY_CHANGED, node);
              }
              activateComp(comp, preloadInvoker, onLoadInvoker, onEnableInvoker) {
                if (!isValid(comp, true)) {
                  return;
                }
                if (!(comp._objFlags & IsPreloadStarted)) {
                  comp._objFlags |= IsPreloadStarted;
                  if (comp.internalPreload) {
                    if (preloadInvoker) {
                      preloadInvoker.add(comp);
                    } else {
                      comp.internalPreload();
                    }
                  }
                }
                if (!(comp._objFlags & IsOnLoadStarted)) {
                  comp._objFlags |= IsOnLoadStarted;
                  if (comp.internalOnLoad) {
                    if (onLoadInvoker) {
                      onLoadInvoker.add(comp);
                    } else {
                      comp.internalOnLoad();
                      comp._objFlags |= IsOnLoadCalled;
                    }
                  } else {
                    comp._objFlags |= IsOnLoadCalled;
                  }
                }
                if (comp._enabled) {
                  {
                    assertIsTrue(comp.node, getError(3823, comp.uuid, comp.name));
                  }
                  const deactivatedOnLoading = !comp.node.activeInHierarchy;
                  if (deactivatedOnLoading) {
                    return;
                  }
                  legacyCC.director._compScheduler.enableComp(comp, onEnableInvoker);
                }
              }
              destroyComp(comp) {
                legacyCC.director._compScheduler.disableComp(comp);
                if (comp.internalOnDestroy && comp._objFlags & IsOnLoadCalled) {
                  comp.internalOnDestroy();
                }
              }
              _activateNodeRecursively(node, preloadInvoker, onLoadInvoker, onEnableInvoker) {
                if (node._objFlags & Deactivating) {
                  errorID(3816, node.name);
                  return;
                }
                node._setActiveInHierarchy(true);
                let originCount = node.components.length;
                for (let i = 0; i < originCount; ++i) {
                  const component = node.components[i];
                  if (component instanceof legacyCC.Component) {
                    this.activateComp(component, preloadInvoker, onLoadInvoker, onEnableInvoker);
                  } else {
                    _componentCorrupted(node, component, i);
                    --i;
                    --originCount;
                  }
                }
                for (let i = 0, len = node.children.length; i < len; ++i) {
                  const child = node.children[i];
                  if (child.active) {
                    this._activateNodeRecursively(child, preloadInvoker, onLoadInvoker, onEnableInvoker);
                  }
                }
                node._onPostActivated(true);
              }
              _deactivateNodeRecursively(node) {
                {
                  assert(!(node._objFlags & Deactivating), 'node should not deactivating');
                  assert(node.activeInHierarchy, 'node should not deactivated');
                }
                node._objFlags |= Deactivating;
                node._setActiveInHierarchy(false);
                const originCount = node.components.length;
                for (let c = 0; c < originCount; ++c) {
                  const component = node.components[c];
                  if (component._enabled) {
                    legacyCC.director._compScheduler.disableComp(component);
                    if (node.activeInHierarchy) {
                      node._objFlags &= ~Deactivating;
                      return;
                    }
                  }
                }
                for (let i = 0, len = node.children.length; i < len; ++i) {
                  const child = node.children[i];
                  if (child.activeInHierarchy) {
                    this._deactivateNodeRecursively(child);
                    if (node.activeInHierarchy) {
                      node._objFlags &= ~Deactivating;
                      return;
                    }
                  }
                }
                node._onPostActivated(false);
                node._objFlags &= ~Deactivating;
              }
            } exports("m", NodeActivator);

            const Destroyed = CCObjectFlags.Destroyed;
            const PersistentMask = CCObjectFlags.PersistentMask;
            const DEFAULT = `${CCClass.Attr.DELIMETER}default`;
            const IDENTIFIER_RE = CCClass.IDENTIFIER_RE;
            const VAR = 'var ';
            const LOCAL_OBJ = 'o';
            const LOCAL_TEMP_OBJ = 't';
            const LOCAL_ARRAY = 'a';
            const LINE_INDEX_OF_NEW_OBJ = 0;
            const DEFAULT_MODULE_CACHE = {
              'cc.ClickEvent': false,
              'cc.PrefabInfo': false
            };
            const escapeForJS = CCClass.escapeForJS;
            class Declaration {
              constructor(varName, expression) {
                this.varName = varName;
                this.expression = expression;
              }
              toString() {
                return `${VAR + this.varName}=${this.expression};`;
              }
            }
            function mergeDeclaration(statement, expression) {
              if (expression instanceof Declaration) {
                return new Declaration(expression.varName, statement + expression.expression);
              } else {
                return statement + expression;
              }
            }
            function writeAssignment(codeArray, statement, expression) {
              if (Array.isArray(expression)) {
                expression[0] = mergeDeclaration(statement, expression[0]);
                codeArray.push(expression);
              } else {
                codeArray.push(`${mergeDeclaration(statement, expression)};`);
              }
            }
            class Assignments {
              constructor(targetExpression) {
                this._exps = [];
                this._targetExp = targetExpression;
              }
              setTargetExp(value) {
                this._targetExp = value;
              }
              append(key, expression) {
                this._exps.push([key, expression]);
              }
              writeCode(codeArray) {
                let targetVar;
                if (this._exps.length > 1) {
                  codeArray.push(`${LOCAL_TEMP_OBJ}=${this._targetExp};`);
                  targetVar = LOCAL_TEMP_OBJ;
                } else if (this._exps.length === 1) {
                  targetVar = this._targetExp;
                } else {
                  return;
                }
                for (let i = 0; i < this._exps.length; i++) {
                  const pair = this._exps[i];
                  writeAssignment(codeArray, `${targetVar + getPropAccessor(pair[0])}=`, pair[1]);
                }
              }
            }
            Assignments.pool = new Pool$1(obj => {
              obj._exps.length = 0;
              obj._targetExp = null;
            }, 1);
            Assignments.pool.get = function get(targetExpression) {
              const cache = this._get() || new Assignments();
              cache.setTargetExp(targetExpression);
              return cache;
            };
            function getPropAccessor(key) {
              return IDENTIFIER_RE.test(key) ? `.${key}` : `[${escapeForJS(key)}]`;
            }
            class Parser {
              constructor(obj, parent) {
                this.objsToClear_iN$t = [];
                this.codeArray = [];
                this.objs = [];
                this.funcs = [];
                this.globalVariables = [];
                this.globalVariableId = 0;
                this.localVariableId = 0;
                this.parent = parent;
                this.funcModuleCache = createMap();
                mixin(this.funcModuleCache, DEFAULT_MODULE_CACHE);
                this.codeArray.push(`${VAR + LOCAL_OBJ},${LOCAL_TEMP_OBJ};`, 'if(R){', `${LOCAL_OBJ}=R;`, '}else{', `${LOCAL_OBJ}=R=new ${this.getFuncModule(obj.constructor, true)}();`, '}');
                obj._iN$t = {
                  globalVar: 'R'
                };
                this.objsToClear_iN$t.push(obj);
                this.enumerateObject(this.codeArray, obj);
                let globalVariablesDeclaration;
                if (this.globalVariables.length > 0) {
                  globalVariablesDeclaration = `${VAR + this.globalVariables.join(',')};`;
                }
                const code = flattenCodeArray(['return (function(R){', globalVariablesDeclaration || [], this.codeArray, 'return o;', '})']);
                this.result = Function('O', 'F', code)(this.objs, this.funcs);
                for (let i = 0, len = this.objsToClear_iN$t.length; i < len; ++i) {
                  this.objsToClear_iN$t[i]._iN$t = null;
                }
                this.objsToClear_iN$t.length = 0;
              }
              getFuncModule(func, usedInNew) {
                const clsName = getClassName(func);
                if (clsName) {
                  const cache = this.funcModuleCache[clsName];
                  if (cache) {
                    return cache;
                  } else if (cache === undefined) {
                    let clsNameIsModule = clsName.indexOf('.') !== -1;
                    if (clsNameIsModule) {
                      try {
                        clsNameIsModule = func === Function(`return ${clsName}`)();
                        if (clsNameIsModule) {
                          this.funcModuleCache[clsName] = clsName;
                          return clsName;
                        }
                      } catch (e) {}
                    }
                  }
                }
                let index = this.funcs.indexOf(func);
                if (index < 0) {
                  index = this.funcs.length;
                  this.funcs.push(func);
                }
                let res = `F[${index}]`;
                if (usedInNew) {
                  res = `(${res})`;
                }
                this.funcModuleCache[clsName] = res;
                return res;
              }
              getObjRef(obj) {
                let index = this.objs.indexOf(obj);
                if (index < 0) {
                  index = this.objs.length;
                  this.objs.push(obj);
                }
                return `O[${index}]`;
              }
              setValueType(codeArray, defaultValue, srcValue, targetExpression) {
                const assignments = Assignments.pool.get(targetExpression);
                let fastDefinedProps = defaultValue.constructor.__props__;
                if (!fastDefinedProps) {
                  fastDefinedProps = Object.keys(defaultValue);
                }
                for (let i = 0; i < fastDefinedProps.length; i++) {
                  const propName = fastDefinedProps[i];
                  const prop = srcValue[propName];
                  if (defaultValue[propName] === prop) {
                    continue;
                  }
                  const expression = this.enumerateField(srcValue, propName, prop);
                  assignments.append(propName, expression);
                }
                assignments.writeCode(codeArray);
                Assignments.pool.put(assignments);
              }
              enumerateCCClass(codeArray, obj, klass) {
                const props = klass.__values__;
                const attrs = CCClass.Attr.getClassAttrs(klass);
                for (let p = 0; p < props.length; p++) {
                  const key = props[p];
                  const val = obj[key];
                  let defaultValue = attrs[key + DEFAULT];
                  if (equalsToDefault(defaultValue, val)) {
                    continue;
                  }
                  if (typeof val === 'object' && val instanceof cclegacy.ValueType) {
                    defaultValue = CCClass.getDefault(defaultValue);
                    if (defaultValue && defaultValue.constructor === val.constructor) {
                      const targetExpression = LOCAL_OBJ + getPropAccessor(key);
                      this.setValueType(codeArray, defaultValue, val, targetExpression);
                      continue;
                    }
                  }
                  this.setObjProp(codeArray, obj, key, val);
                }
              }
              instantiateArray(value) {
                if (value.length === 0) {
                  return '[]';
                }
                const arrayVar = LOCAL_ARRAY + ++this.localVariableId;
                const declaration = new Declaration(arrayVar, `new Array(${value.length})`);
                const codeArray = [declaration];
                value._iN$t = {
                  globalVar: '',
                  source: codeArray
                };
                this.objsToClear_iN$t.push(value);
                for (let i = 0; i < value.length; ++i) {
                  const statement = `${arrayVar}[${i}]=`;
                  const expression = this.enumerateField(value, i, value[i]);
                  writeAssignment(codeArray, statement, expression);
                }
                return codeArray;
              }
              instantiateTypedArray(value) {
                const type = value.constructor.name;
                if (value.length === 0) {
                  return `new ${type}`;
                }
                const arrayVar = LOCAL_ARRAY + ++this.localVariableId;
                const declaration = new Declaration(arrayVar, `new ${type}(${value.length})`);
                const codeArray = [declaration];
                value._iN$t = {
                  globalVar: '',
                  source: codeArray
                };
                this.objsToClear_iN$t.push(value);
                for (let i = 0; i < value.length; ++i) {
                  if (value[i] !== 0) {
                    const statement = `${arrayVar}[${i}]=`;
                    writeAssignment(codeArray, statement, value[i]);
                  }
                }
                return codeArray;
              }
              enumerateField(obj, key, value) {
                if (typeof value === 'object' && value) {
                  const _iN$t = value._iN$t;
                  if (_iN$t) {
                    let globalVar = _iN$t.globalVar;
                    if (!globalVar) {
                      globalVar = _iN$t.globalVar = `v${++this.globalVariableId}`;
                      this.globalVariables.push(globalVar);
                      const line = _iN$t.source[LINE_INDEX_OF_NEW_OBJ];
                      _iN$t.source[LINE_INDEX_OF_NEW_OBJ] = mergeDeclaration(`${globalVar}=`, line);
                    }
                    return globalVar;
                  } else if (ArrayBuffer.isView(value)) {
                    return this.instantiateTypedArray(value);
                  } else if (Array.isArray(value)) {
                    return this.instantiateArray(value);
                  } else {
                    return this.instantiateObj(value);
                  }
                } else if (typeof value === 'function') {
                  return this.getFuncModule(value);
                } else if (typeof value === 'string') {
                  return escapeForJS(value);
                } else {
                  if (key === '_objFlags' && isCCObject(obj)) {
                    value &= PersistentMask;
                  }
                  return value;
                }
              }
              setObjProp(codeArray, obj, key, value) {
                const statement = `${LOCAL_OBJ + getPropAccessor(key)}=`;
                const expression = this.enumerateField(obj, key, value);
                writeAssignment(codeArray, statement, expression);
              }
              enumerateObject(codeArray, obj) {
                const klass = obj.constructor;
                if (isCCClassOrFastDefined(klass)) {
                  this.enumerateCCClass(codeArray, obj, klass);
                } else {
                  for (const key in obj) {
                    if (!Object.prototype.hasOwnProperty.call(obj, key) || key.charCodeAt(0) === 95 && key.charCodeAt(1) === 95 && key !== '__type__') {
                      continue;
                    }
                    const value = obj[key];
                    if (typeof value === 'object' && value && value === obj._iN$t) {
                      continue;
                    }
                    this.setObjProp(codeArray, obj, key, value);
                  }
                }
              }
              instantiateObj(obj) {
                if (obj instanceof cclegacy.ValueType) {
                  return CCClass.getNewValueTypeCode(obj);
                }
                if (obj instanceof cclegacy.Asset) {
                  return this.getObjRef(obj);
                }
                if (obj._objFlags & Destroyed) {
                  return null;
                }
                let createCode;
                const ctor = obj.constructor;
                if (isCCClassOrFastDefined(ctor)) {
                  if (this.parent) {
                    if (this.parent instanceof cclegacy.Component) {
                      if (obj instanceof cclegacy.Node || obj instanceof cclegacy.Component) {
                        return this.getObjRef(obj);
                      }
                    } else if (this.parent instanceof cclegacy.Node) {
                      if (obj instanceof cclegacy.Node) {
                        if (!obj.isChildOf(this.parent)) {
                          return this.getObjRef(obj);
                        }
                      } else if (obj instanceof cclegacy.Component) {
                        var _obj$node;
                        if (!((_obj$node = obj.node) != null && _obj$node.isChildOf(this.parent))) {
                          return this.getObjRef(obj);
                        }
                      }
                    }
                  }
                  createCode = new Declaration(LOCAL_OBJ, `new ${this.getFuncModule(ctor, true)}()`);
                } else if (ctor === Object) {
                  createCode = new Declaration(LOCAL_OBJ, '{}');
                } else if (!ctor) {
                  createCode = new Declaration(LOCAL_OBJ, 'Object.create(null)');
                } else {
                  return this.getObjRef(obj);
                }
                const codeArray = [createCode];
                obj._iN$t = {
                  globalVar: '',
                  source: codeArray
                };
                this.objsToClear_iN$t.push(obj);
                this.enumerateObject(codeArray, obj);
                return ['(function(){', codeArray, 'return o;})();'];
              }
            }
            function equalsToDefault(def, value) {
              if (typeof def === 'function') {
                try {
                  def = def();
                } catch (e) {
                  return false;
                }
              }
              if (def === value) {
                return true;
              }
              if (def && value && typeof def === 'object' && typeof value === 'object' && def.constructor === value.constructor) {
                if (def instanceof cclegacy.ValueType) {
                  if (def.equals(value)) {
                    return true;
                  }
                } else if (Array.isArray(def)) {
                  return def.length === 0 && value.length === 0;
                } else if (def.constructor === Object) {
                  return isEmptyObject(def) && isEmptyObject(value);
                }
              }
              return false;
            }
            function compile(node) {
              const root = node instanceof cclegacy.Node && node;
              const parser = new Parser(node, root);
              return parser.result;
            }

            var _dec, _class, _class2, _initializer, _initializer2, _initializer3, _class3;
            const OptimizationPolicy = Enum({
              AUTO: 0,
              SINGLE_INSTANCE: 1,
              MULTI_INSTANCE: 2
            });
            let Prefab = exports("P", (_dec = ccclass('cc.Prefab'), _dec(_class = (_class2 = (_class3 = class Prefab extends Asset {
              constructor() {
                super();
                this.data = _initializer && _initializer();
                this.optimizationPolicy = _initializer2 && _initializer2();
                this.persistent = _initializer3 && _initializer3();
                this._createFunction = null;
                this._instantiatedTimes = 0;
              }
              createNode(cb) {
                const node = legacyCC.instantiate(this);
                node.name = this.name;
                cb(null, node);
              }
              compileCreateFunction() {
                {
                  this._createFunction = compile(this.data);
                }
              }
              _doInstantiate(rootToRedirect) {
                if (!this.data._prefab) {
                  warnID(3700);
                }
                if (!this._createFunction) {
                  this.compileCreateFunction();
                }
                return this._createFunction(rootToRedirect);
              }
              _instantiate() {
                let node;
                let useJit = false;
                {
                  if (this.optimizationPolicy === OptimizationPolicy.SINGLE_INSTANCE) {
                    useJit = false;
                  } else if (this.optimizationPolicy === OptimizationPolicy.MULTI_INSTANCE) {
                    useJit = true;
                  } else {
                    useJit = this._instantiatedTimes + 1 >= Prefab.OptimizationPolicyThreshold;
                  }
                }
                if (useJit) {
                  node = this._doInstantiate();
                  this.data._instantiate(node);
                } else {
                  node = this.data._instantiate();
                }
                ++this._instantiatedTimes;
                return node;
              }
              initDefault(uuid) {
                super.initDefault(uuid);
                this.data = new Node();
                this.data.name = '(Missing Node)';
                const prefabInfo = new legacyCC._PrefabInfo();
                prefabInfo.asset = this;
                prefabInfo.root = this.data;
                this.data._prefab = prefabInfo;
              }
              validate() {
                return !!this.data;
              }
              onLoaded() {
                const rootNode = this.data;
                expandNestedPrefabInstanceNode(rootNode);
                applyTargetOverrides(rootNode);
                {
                  updateChildrenForDeserialize(rootNode);
                }
              }
            }, _class3.OptimizationPolicy = OptimizationPolicy, _class3.OptimizationPolicyThreshold = 3, _class3), (_initializer = applyDecoratedInitializer(_class2.prototype, "data", [serializable], function () {
              return null;
            }), _initializer2 = applyDecoratedInitializer(_class2.prototype, "optimizationPolicy", [serializable], function () {
              return OptimizationPolicy.AUTO;
            }), _initializer3 = applyDecoratedInitializer(_class2.prototype, "persistent", [serializable], function () {
              return false;
            })), _class2)) || _class));
            value(Prefab, '_utils', utils);
            legacyCC.Prefab = Prefab;
            {
              obsolete(legacyCC, 'cc._Prefab', 'Prefab');
            }

        })
    };
}));
