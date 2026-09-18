System.register(['./global-exports-h5aS7I8G.js', './system-info-DPlhJ1GK.js', './asset.jsb-BaKWAoNp.js', './prefab-CPcDRscV.js', './index-DuJlV67f.js', './index.jsb-D91V585t.js', './device-DYzS-TSw.js', './deprecated-DSPG3jOD.js', './texture-buffer-pool-BcSRi9pt.js', './renderer-D6GBU838.js', './pipeline-sub-state.jsb-BJuV4LAv.js', './index.jsb-D7uXUWox.js', './layers-YjzJ_euR.js', './find-DruSecV1.js', './node-event-bdeBGzxc.js', './deprecated-DS59_Yaw.js', './camera-component-CNk0vynr.js', './model-renderer-DZX4Dbig.js', './deprecated-DBFjT-9T.js', './director-C7LA2CyA.js', './instantiate-BAgky8vt.js', './rendering-sub-mesh.jsb-DBGdHOi2.js', './builtin-res-mgr.jsb-DI_DxWAn.js', './scene-asset.jsb-DPwy4RPu.js', './render-texture.jsb-BSaEQkqH.js', './touch-DooqNo90.js', './impl-bU6NgPXV.js', './define-BElxFVlb.js', './cached-array-YfLDnUmz.js', './murmurhash2_gc-CyPc09FF.js', './move-DhX43gjw.js', './decorators-slbsje9p.js', './asset-enum-TZuqglRl.js'], (function (exports) {
    'use strict';
    var legacyCC, Pool, log, warn, error, assert, _throw, logID, warnID, errorID, assertID, debug, join, extname, mainFileName, basename, dirname, changeExtname, changeBasename, _normalize, stripSep, getSeperator, Ambient, CSMLevel, CSMOptimizationMode, Camera, CameraAperture, CameraFOVAxis, CameraISO, CameraProjection, CameraShutter, CameraType, CameraUsage, ColorTemperatureToRGB, DirectionalLight, EnvironmentLightingType, FOG_TYPE_NONE, Fog, FogInfo, FogType, LODData, LODGroup, Light, LightType, Model, ModelType, PCFType, PointLight, PostSettings, ProbeClearFlag, ProbeType, RangedDirectionalLight, ReflectionProbe, SKYBOX_FLAG, ShadowSize, ShadowType, Shadows, ShadowsInfo, SkyBoxFlagValue, Skybox, SphereLight, SpotLight, SubModel, ToneMappingType, TrackingType, nt2lm, Buffer, CommandBuffer, DescriptorSet, DescriptorSetLayout, Device, DeviceManager, Framebuffer, GeneralBarrier, InputAssembler, LegacyRenderMode, PipelineLayout, PipelineState, Queue, RenderPass, RenderType, Sampler, Shader, Swapchain, Texture, TextureBarrier, deviceManager, API, AccessFlagBit, Address, Attribute, AttributeName, BarrierType, BindingMappingInfo, BlendFactor, BlendOp, BufferBarrierInfo, BufferFlagBit, BufferInfo, BufferTextureCopy, BufferUsageBit, BufferViewInfo, ClearFlagBit, Color, ColorAttachment, ColorMask, CommandBufferInfo, CommandBufferType, ComparisonFunc, CullMode, DESCRIPTOR_BUFFER_TYPE, DESCRIPTOR_DYNAMIC_TYPE, DESCRIPTOR_SAMPLER_TYPE, DESCRIPTOR_STORAGE_BUFFER_TYPE, DRAW_INFO_SIZE, DepthStencilAttachment, DescriptorSetInfo, DescriptorSetLayoutBinding, DescriptorSetLayoutInfo, DescriptorType, DeviceCaps, DeviceInfo, DeviceOptions, DispatchInfo, DrawInfo, DynamicStateFlagBit, DynamicStates, DynamicStencilStates, Extent, Feature, Filter, Format, FormatFeatureBit, FormatInfo, FormatInfos, FormatSize, FormatSurfaceSize, FormatType, FramebufferInfo, GFXObject, GeneralBarrierInfo, GetTypeSize, IndirectBuffer, InputAssemblerInfo, InputState, IsPowerOf2, LoadOp, MarkerInfo, MemoryAccessBit, MemoryStatus, MemoryUsageBit, ObjectType, Offset, PassType, PipelineBindPoint, PipelineLayoutInfo, PipelineStateInfo, PolygonMode, PrimitiveMode, QueryPoolInfo, QueryType, QueueInfo, QueueType, Rect, RenderPassInfo, ResolveMode, ResourceRange, SampleCount, SampleType, SamplerInfo, ShadeModel, ShaderInfo, ShaderStage, ShaderStageFlagBit, Size, Status, StencilFace, StencilOp, StoreOp, SubpassDependency, SubpassInfo, SurfaceTransform, SwapchainInfo, TextureBarrierInfo, TextureBlit, TextureCopy, TextureFlagBit, TextureInfo, TextureSubresLayers, TextureSubresRange, TextureType, TextureUsageBit, TextureViewInfo, Type, Uniform, UniformBlock, UniformInputAttachment, UniformSampler, UniformSamplerTexture, UniformStorageBuffer, UniformStorageImage, UniformTexture, ViewDimension, Viewport, VsyncMode, alignTo, formatAlignment, getTypedArrayConstructor, Pass, overrideMacros, BatchingSchemes, AABBPool, AABBView, CameraVisFlags, NULL_HANDLE, NodePool$1, NodeView, PassPool, PassStage, PassView, PoolType, Render2dPool, Render2dView, RenderQueue, RenderScene, RenderWindow, VisibilityFlags, customizeType, genHandle, getBindingFromHandle, getCountFromHandle, getDefaultFromType, getDeviceShaderVersion, getOffsetFromHandle, getStringFromType, getTypeFromHandle, programLib, type2reader, type2validator, type2writer, TextureBufferPool, nearestPOT, MaterialInstance, BlendState, BlendTarget, DepthStencilState, RasterizerState, RecyclePool, CachedArray;
    return {
        setters: [function (module) {
            legacyCC = module.l;
            exports({ VERSION: module.e, cclegacy: module.c });
        }, function (module) {
            Pool = module.P;
            log = module.l;
            warn = module.e;
            error = module.N;
            assert = module.A;
            _throw = module.a0;
            logID = module.U;
            warnID = module.w;
            errorID = module.j;
            assertID = module.K;
            debug = module.a1;
            exports({ BITMASK_TAG: module.ac, BitMask: module.B, CCBoolean: module.C, CCClass: module.a5, CCFloat: module.D, CCInteger: module.G, CCObject: module.I, CCObjectFlags: module.c, CCString: module.b, CallbacksInvoker: module.ad, DebugMode: module.Z, ENUM_TAG: module.ab, Enum: module.E, EventTarget: module.H, Eventify: module.X, Pool: module.P, Settings: module.t, SettingsCategory: module.S, ValueType: module.V, _resetDebugSetting: module._, assert: module.A, assertID: module.K, assertIsNonNullable: module.ae, assertIsTrue: module.k, assertsArrayIndex: module.a, bits: module.a2, ccenum: module.q, debug: module.d, debugID: module.a6, error: module.N, errorID: module.j, getError: module.g, isCCClassOrFastDefined: module.h, isCCObject: module.i, isDisplayStats: module.a7, isValid: module.F, js: module.a3, log: module.l, logID: module.U, macro: module.y, misc: module.a4, setDisplayStats: module.a8, setPropertyEnumType: module.a9, setPropertyEnumTypeOnAttrs: module.aa, settings: module.s, warn: module.e, warnID: module.w });
        }, function (module) {
            join = module.j;
            extname = module.e;
            mainFileName = module.m;
            basename = module.h;
            dirname = module.d;
            changeExtname = module.c;
            changeBasename = module.i;
            _normalize = module._;
            stripSep = module.s;
            getSeperator = module.k;
            exports({ Asset: module.A, applyMixins: module.n, path: module.l });
        }, function (module) {
            Ambient = module.A;
            CSMLevel = module.p;
            CSMOptimizationMode = module.q;
            Camera = module.r;
            CameraAperture = module.c;
            CameraFOVAxis = module.b;
            CameraISO = module.e;
            CameraProjection = module.C;
            CameraShutter = module.d;
            CameraType = module.f;
            CameraUsage = module.s;
            ColorTemperatureToRGB = module.t;
            DirectionalLight = module.D;
            EnvironmentLightingType = module.u;
            FOG_TYPE_NONE = module.F;
            Fog = module.v;
            FogInfo = module.w;
            FogType = module.x;
            LODData = module.L;
            LODGroup = module.y;
            Light = module.z;
            LightType = module.B;
            Model = module.i;
            ModelType = module.G;
            PCFType = module.H;
            PointLight = module.I;
            PostSettings = module.J;
            ProbeClearFlag = module.K;
            ProbeType = module.O;
            RangedDirectionalLight = module.R;
            ReflectionProbe = module.Q;
            SKYBOX_FLAG = module.U;
            ShadowSize = module.V;
            ShadowType = module.W;
            Shadows = module.X;
            ShadowsInfo = module.Y;
            SkyBoxFlagValue = module.S;
            Skybox = module.Z;
            SphereLight = module._;
            SpotLight = module.$;
            SubModel = module.a0;
            ToneMappingType = module.a1;
            TrackingType = module.g;
            nt2lm = module.a2;
            exports({ Acceleration: module.at, AmbientInfo: module.ab, BaseNode: module.N, DEFAULT_OCTREE_DEPTH: module.a7, DEFAULT_WORLD_MAX_POS: module.a6, DEFAULT_WORLD_MIN_POS: module.a5, Details: module.an, EffectAsset: module.E, EventGamepad: module.ap, EventHMD: module.ar, EventHandheld: module.as, EventHandle: module.aq, FogInfo: module.ad, FogType: module.a8, Input: module.au, LightProbeInfo: module.ag, Material: module.M, MissingScript: module.al, MobilityMode: module.j, Node: module.N, NodeActivator: module.m, NodeSpace: module.a4, OctreeInfo: module.af, PostSettingsInfo: module.aj, Prefab: module.P, PrivateNode: module.ak, Scene: module.n, SceneGlobals: module.ah, ShadowSize: module.a9, ShadowType: module.aa, ShadowsInfo: module.ae, SkinInfo: module.ai, SkyboxInfo: module.ac, SystemEvent: module.aw, TextureCube: module.ao, TransformBit: module.T, deserialize: module.am, flattenCodeArray: module.a3, input: module.o, systemEvent: module.av });
        }, function (module) {
            exports({ AlphaKey: module.aU, Color: module.C, ColorKey: module.aT, CompactValueTypeArray: module.aH, EPSILON: module.X, EasingMethod: module.a$, EditorExtendable: module.aL, ExtrapolationMode: module.aO, Gradient: module.aV, HALF_PI: module.ag, MATH_FLOAT_ARRAY: module.az, Mat3: module.Z, Mat4: module.M, MathBase: module.aA, ObjectCurve: module.aS, Quat: module.a0, QuatCurve: module.aQ, QuatInterpolationMode: module.aR, RealCurve: module.aM, RealInterpolationMode: module.aN, Rect: module.D, Scheduler: module.a2, Size: module.Y, System: module.S, SystemPriority: module.aW, TWO_PI: module.ah, TangentWeightMode: module.aP, Vec2: module.V, Vec3: module.g, Vec4: module.U, WorldNode3DToLocalNodeUI: module.aE, WorldNode3DToWorldNodeUI: module.aF, __checkObsoleteInNamespace__: module.aD, __checkObsolete__: module.aC, _decorator: module._, absMax: module.av, absMaxComponent: module.au, approx: module.W, bezier: module.aY, bezierByTime: module.aZ, binarySearch: module.b0, binarySearchBy: module.b2, binarySearchEpsilon: module.b1, clamp: module.b, clamp01: module.aa, color: module.af, convertUtils: module.aG, deprecateModuleExportedName: module.a3, deserializeTag: module.aI, disallowAnimation: module.a_, displayName: module.x, displayOrder: module.h, easing: module.aX, editable: module.j, editorExtrasTag: module.e, enumerableProps: module.aw, equals: module.ai, floatToHalf: module.ax, formerlySerializedAs: module.m, geometry: module.ad, getSerializationMetadata: module.aK, halfToFloat: module.ay, inverseLerp: module.at, lerp: module.aj, markAsWarning: module.J, mat4: module.N, math: module.ac, nextPow2: module.aq, override: module.o, pingPong: module.as, preTransforms: module.G, pseudoRandom: module.an, pseudoRandomRange: module.ao, pseudoRandomRangeInt: module.ap, quat: module.ae, random: module.a5, randomRange: module.al, randomRangeInt: module.am, range: module.l, rangeStep: module.u, rect: module.O, removeProperty: module.A, repeat: module.ar, replaceProperty: module.z, screen: module.K, serializable: module.s, serializeTag: module.aJ, setDefaultLogTimes: module.aB, setRandGenerator: module.ak, size: module.Q, slide: module.q, sys: module.f, toDegree: module.a6, toRadian: module.B, tooltip: module.i, v2: module.v, v3: module.L, v4: module.P, visible: module.k, visibleRect: module.a4 });
        }, function (module) {
            Buffer = module.B;
            CommandBuffer = module.C;
            DescriptorSet = module.D;
            DescriptorSetLayout = module.a;
            Device = module.b;
            DeviceManager = module.c;
            Framebuffer = module.F;
            GeneralBarrier = module.G;
            InputAssembler = module.I;
            LegacyRenderMode = module.L;
            PipelineLayout = module.P;
            PipelineState = module.e;
            Queue = module.Q;
            RenderPass = module.R;
            RenderType = module.f;
            Sampler = module.S;
            Shader = module.g;
            Swapchain = module.h;
            Texture = module.T;
            TextureBarrier = module.i;
            deviceManager = module.d;
        }, function (module) {
            API = module.w;
            AccessFlagBit = module.Z;
            Address = module.A;
            Attribute = module.J;
            AttributeName = module.x;
            BarrierType = module._;
            BindingMappingInfo = module.s;
            BlendFactor = module.f;
            BlendOp = module.h;
            BufferBarrierInfo = module.$;
            BufferFlagBit = module.a0;
            BufferInfo = module.K;
            BufferTextureCopy = module.B;
            BufferUsageBit = module.L;
            BufferViewInfo = module.a1;
            ClearFlagBit = module.m;
            Color = module.j;
            ColorAttachment = module.a2;
            ColorMask = module.i;
            CommandBufferInfo = module.a3;
            CommandBufferType = module.a4;
            ComparisonFunc = module.d;
            CullMode = module.C;
            DESCRIPTOR_BUFFER_TYPE = module.a5;
            DESCRIPTOR_DYNAMIC_TYPE = module.a6;
            DESCRIPTOR_SAMPLER_TYPE = module.a7;
            DESCRIPTOR_STORAGE_BUFFER_TYPE = module.a8;
            DRAW_INFO_SIZE = module.a9;
            DepthStencilAttachment = module.aa;
            DescriptorSetInfo = module.O;
            DescriptorSetLayoutBinding = module.D;
            DescriptorSetLayoutInfo = module.ab;
            DescriptorType = module.n;
            DeviceCaps = module.ac;
            DeviceInfo = module.E;
            DeviceOptions = module.ad;
            DispatchInfo = module.ae;
            DrawInfo = module.af;
            DynamicStateFlagBit = module.ag;
            DynamicStates = module.ah;
            DynamicStencilStates = module.ai;
            Extent = module.aj;
            Feature = module.ak;
            Filter = module.k;
            Format = module.F;
            FormatFeatureBit = module.t;
            FormatInfo = module.al;
            FormatInfos = module.a;
            FormatSize = module.am;
            FormatSurfaceSize = module.an;
            FormatType = module.l;
            FramebufferInfo = module.ao;
            GFXObject = module.ap;
            GeneralBarrierInfo = module.aq;
            GetTypeSize = module.ar;
            IndirectBuffer = module.as;
            InputAssemblerInfo = module.X;
            InputState = module.at;
            IsPowerOf2 = module.au;
            LoadOp = module.av;
            MarkerInfo = module.aw;
            MemoryAccessBit = module.M;
            MemoryStatus = module.ax;
            MemoryUsageBit = module.N;
            ObjectType = module.ay;
            Offset = module.az;
            PassType = module.aA;
            PipelineBindPoint = module.aB;
            PipelineLayoutInfo = module.aC;
            PipelineStateInfo = module.I;
            PolygonMode = module.P;
            PrimitiveMode = module.y;
            QueryPoolInfo = module.aD;
            QueryType = module.aE;
            QueueInfo = module.aF;
            QueueType = module.aG;
            Rect = module.W;
            RenderPassInfo = module.aH;
            ResolveMode = module.R;
            ResourceRange = module.aI;
            SampleCount = module.v;
            SampleType = module.aJ;
            SamplerInfo = module.Q;
            ShadeModel = module.S;
            ShaderInfo = module.aK;
            ShaderStage = module.aL;
            ShaderStageFlagBit = module.o;
            Size = module.aM;
            Status = module.aN;
            StencilFace = module.aO;
            StencilOp = module.e;
            StoreOp = module.aP;
            SubpassDependency = module.aQ;
            SubpassInfo = module.aR;
            SurfaceTransform = module.aS;
            SwapchainInfo = module.z;
            TextureBarrierInfo = module.aT;
            TextureBlit = module.aU;
            TextureCopy = module.aV;
            TextureFlagBit = module.u;
            TextureInfo = module.T;
            TextureSubresLayers = module.aW;
            TextureSubresRange = module.aX;
            TextureType = module.b;
            TextureUsageBit = module.c;
            TextureViewInfo = module.aY;
            Type = module.q;
            Uniform = module.p;
            UniformBlock = module.U;
            UniformInputAttachment = module.aZ;
            UniformSampler = module.a_;
            UniformSamplerTexture = module.r;
            UniformStorageBuffer = module.a$;
            UniformStorageImage = module.b0;
            UniformTexture = module.b1;
            ViewDimension = module.V;
            Viewport = module.b2;
            VsyncMode = module.b3;
            alignTo = module.b4;
            formatAlignment = module.b5;
            getTypedArrayConstructor = module.g;
            exports({ GCObject: module.b6, garbageCollectionManager: module.Y });
        }, function (module) {
            Pass = module.P;
            overrideMacros = module.o;
            BatchingSchemes = module.B;
            AABBPool = module.A;
            AABBView = module.a;
            CameraVisFlags = module.C;
            NULL_HANDLE = module.N;
            NodePool$1 = module.b;
            NodeView = module.c;
            PassPool = module.d;
            PassStage = module.e;
            PassView = module.f;
            PoolType = module.g;
            Render2dPool = module.R;
            Render2dView = module.h;
            RenderQueue = module.i;
            RenderScene = module.j;
            RenderWindow = module.k;
            VisibilityFlags = module.V;
            customizeType = module.l;
            genHandle = module.m;
            getBindingFromHandle = module.n;
            getCountFromHandle = module.p;
            getDefaultFromType = module.q;
            getDeviceShaderVersion = module.r;
            getOffsetFromHandle = module.s;
            getStringFromType = module.t;
            getTypeFromHandle = module.u;
            programLib = module.v;
            type2reader = module.w;
            type2validator = module.x;
            type2writer = module.y;
        }, function (module) {
            TextureBufferPool = module.T;
            nearestPOT = module.n;
        }, function (module) {
            MaterialInstance = module.M;
            exports("Renderer", module.R);
        }, function (module) {
            BlendState = module.a;
            BlendTarget = module.B;
            DepthStencilState = module.D;
            RasterizerState = module.R;
        }, function (module) {
            exports({ InstancedBuffer: module.I, PipelineStateManager: module.P });
        }, function (module) {
            exports("Layers", module.L);
        }, function (module) {
            exports("find", module.f);
        }, function (module) {
            exports({ Component: module.C, EventHandler: module.E, JavaScript: module.J, NodeEventType: module.N, Script: module.S, TypeScript: module.T });
        }, function (module) {
            exports("PrefabLink", module.P);
        }, function (module) {
            exports({ Camera: module.C, CameraComponent: module.C });
        }, function (module) {
            exports({ ModelRenderer: module.M, RenderableComponent: module.M, getPhaseID: module.g });
        }, function (module) {
            exports({ AsyncDelegate: module.A, Game: module.G, game: module.g });
        }, function (module) {
            exports({ AssetLibrary: module.A, CCLoader: module.C, Director: module.a, DirectorEvent: module.D, PipelineEventType: module.P, Root: module.R, director: module.d, loader: module.l, url: module.u });
        }, function (module) {
            exports("instantiate", module.i);
        }, function (module) {
            exports("RenderingSubMesh", module.R);
        }, function (module) {
            exports({ AssetManager: module.A, BufferAsset: module.B, ImageAsset: module.I, JsonAsset: module.J, TextAsset: module.g, Texture2D: module.T, assetManager: module.a, builtinResMgr: module.b, resources: module.c });
        }, function (module) {
            exports("SceneAsset", module.S);
        }, function (module) {
            exports("RenderTexture", module.R);
        }, function (module) {
            exports({ Event: module.E, EventAcceleration: module.a, EventKeyboard: module.b, EventMouse: module.c, EventTouch: module.d, KeyCode: module.K, SystemEventType: module.S, Touch: module.T });
        }, function (module) {
            exports("native", module.n);
        }, function (module) {
            RecyclePool = module.R;
            exports({ RecyclePool: module.R, pipeline: module.d });
        }, function (module) {
            CachedArray = module.C;
            exports("CachedArray", module.C);
        }, function (module) {
            exports("murmurhash2_32_gc", module.m);
        }, function (module) {
            exports("shift", module.s);
        }, null, null],
        execute: (function () {

            var index$2 = /*#__PURE__*/Object.freeze({
                __proto__: null,
                CachedArray: CachedArray,
                Pool: Pool,
                RecyclePool: RecyclePool
            });
            exports("memop", index$2);

            legacyCC.log = log;
            legacyCC.warn = warn;
            legacyCC.error = error;
            legacyCC.assert = assert;
            legacyCC._throw = _throw;
            legacyCC.logID = logID;
            legacyCC.warnID = warnID;
            legacyCC.errorID = errorID;
            legacyCC.assertID = assertID;
            legacyCC.debug = debug;
            legacyCC.path = {
              join,
              extname,
              mainFileName,
              basename,
              dirname,
              changeExtname,
              changeBasename,
              _normalize,
              stripSep,
              get sep() {
                return getSeperator();
              }
            };

            var index$1 = /*#__PURE__*/Object.freeze({
                __proto__: null,
                get API () { return API; },
                get AccessFlagBit () { return AccessFlagBit; },
                get Address () { return Address; },
                Attribute: Attribute,
                get AttributeName () { return AttributeName; },
                get BarrierType () { return BarrierType; },
                BindingMappingInfo: BindingMappingInfo,
                get BlendFactor () { return BlendFactor; },
                get BlendOp () { return BlendOp; },
                BlendState: BlendState,
                BlendTarget: BlendTarget,
                Buffer: Buffer,
                BufferBarrierInfo: BufferBarrierInfo,
                get BufferFlagBit () { return BufferFlagBit; },
                BufferInfo: BufferInfo,
                BufferTextureCopy: BufferTextureCopy,
                get BufferUsageBit () { return BufferUsageBit; },
                BufferViewInfo: BufferViewInfo,
                get ClearFlagBit () { return ClearFlagBit; },
                Color: Color,
                ColorAttachment: ColorAttachment,
                get ColorMask () { return ColorMask; },
                CommandBuffer: CommandBuffer,
                CommandBufferInfo: CommandBufferInfo,
                get CommandBufferType () { return CommandBufferType; },
                get ComparisonFunc () { return ComparisonFunc; },
                get CullMode () { return CullMode; },
                DESCRIPTOR_BUFFER_TYPE: DESCRIPTOR_BUFFER_TYPE,
                DESCRIPTOR_DYNAMIC_TYPE: DESCRIPTOR_DYNAMIC_TYPE,
                DESCRIPTOR_SAMPLER_TYPE: DESCRIPTOR_SAMPLER_TYPE,
                DESCRIPTOR_STORAGE_BUFFER_TYPE: DESCRIPTOR_STORAGE_BUFFER_TYPE,
                DRAW_INFO_SIZE: DRAW_INFO_SIZE,
                DepthStencilAttachment: DepthStencilAttachment,
                DepthStencilState: DepthStencilState,
                DescriptorSet: DescriptorSet,
                DescriptorSetInfo: DescriptorSetInfo,
                DescriptorSetLayout: DescriptorSetLayout,
                DescriptorSetLayoutBinding: DescriptorSetLayoutBinding,
                DescriptorSetLayoutInfo: DescriptorSetLayoutInfo,
                get DescriptorType () { return DescriptorType; },
                Device: Device,
                DeviceCaps: DeviceCaps,
                DeviceInfo: DeviceInfo,
                DeviceManager: DeviceManager,
                DeviceOptions: DeviceOptions,
                DispatchInfo: DispatchInfo,
                DrawInfo: DrawInfo,
                get DynamicStateFlagBit () { return DynamicStateFlagBit; },
                DynamicStates: DynamicStates,
                DynamicStencilStates: DynamicStencilStates,
                Extent: Extent,
                get Feature () { return Feature; },
                get Filter () { return Filter; },
                get Format () { return Format; },
                get FormatFeatureBit () { return FormatFeatureBit; },
                FormatInfo: FormatInfo,
                FormatInfos: FormatInfos,
                FormatSize: FormatSize,
                FormatSurfaceSize: FormatSurfaceSize,
                get FormatType () { return FormatType; },
                Framebuffer: Framebuffer,
                FramebufferInfo: FramebufferInfo,
                GFXObject: GFXObject,
                GeneralBarrier: GeneralBarrier,
                GeneralBarrierInfo: GeneralBarrierInfo,
                GetTypeSize: GetTypeSize,
                IndirectBuffer: IndirectBuffer,
                InputAssembler: InputAssembler,
                InputAssemblerInfo: InputAssemblerInfo,
                InputState: InputState,
                IsPowerOf2: IsPowerOf2,
                get LegacyRenderMode () { return LegacyRenderMode; },
                get LoadOp () { return LoadOp; },
                MarkerInfo: MarkerInfo,
                get MemoryAccessBit () { return MemoryAccessBit; },
                MemoryStatus: MemoryStatus,
                get MemoryUsageBit () { return MemoryUsageBit; },
                get ObjectType () { return ObjectType; },
                Offset: Offset,
                get PassType () { return PassType; },
                get PipelineBindPoint () { return PipelineBindPoint; },
                PipelineLayout: PipelineLayout,
                PipelineLayoutInfo: PipelineLayoutInfo,
                PipelineState: PipelineState,
                PipelineStateInfo: PipelineStateInfo,
                get PolygonMode () { return PolygonMode; },
                get PrimitiveMode () { return PrimitiveMode; },
                QueryPoolInfo: QueryPoolInfo,
                get QueryType () { return QueryType; },
                Queue: Queue,
                QueueInfo: QueueInfo,
                get QueueType () { return QueueType; },
                RasterizerState: RasterizerState,
                Rect: Rect,
                RenderPass: RenderPass,
                RenderPassInfo: RenderPassInfo,
                get RenderType () { return RenderType; },
                get ResolveMode () { return ResolveMode; },
                ResourceRange: ResourceRange,
                get SampleCount () { return SampleCount; },
                get SampleType () { return SampleType; },
                Sampler: Sampler,
                SamplerInfo: SamplerInfo,
                get ShadeModel () { return ShadeModel; },
                Shader: Shader,
                ShaderInfo: ShaderInfo,
                ShaderStage: ShaderStage,
                get ShaderStageFlagBit () { return ShaderStageFlagBit; },
                Size: Size,
                get Status () { return Status; },
                get StencilFace () { return StencilFace; },
                get StencilOp () { return StencilOp; },
                get StoreOp () { return StoreOp; },
                SubpassDependency: SubpassDependency,
                SubpassInfo: SubpassInfo,
                get SurfaceTransform () { return SurfaceTransform; },
                Swapchain: Swapchain,
                SwapchainInfo: SwapchainInfo,
                Texture: Texture,
                TextureBarrier: TextureBarrier,
                TextureBarrierInfo: TextureBarrierInfo,
                TextureBlit: TextureBlit,
                TextureCopy: TextureCopy,
                get TextureFlagBit () { return TextureFlagBit; },
                TextureInfo: TextureInfo,
                TextureSubresLayers: TextureSubresLayers,
                TextureSubresRange: TextureSubresRange,
                get TextureType () { return TextureType; },
                get TextureUsageBit () { return TextureUsageBit; },
                TextureViewInfo: TextureViewInfo,
                get Type () { return Type; },
                Uniform: Uniform,
                UniformBlock: UniformBlock,
                UniformInputAttachment: UniformInputAttachment,
                UniformSampler: UniformSampler,
                UniformSamplerTexture: UniformSamplerTexture,
                UniformStorageBuffer: UniformStorageBuffer,
                UniformStorageImage: UniformStorageImage,
                UniformTexture: UniformTexture,
                get ViewDimension () { return ViewDimension; },
                Viewport: Viewport,
                get VsyncMode () { return VsyncMode; },
                alignTo: alignTo,
                deviceManager: deviceManager,
                formatAlignment: formatAlignment,
                getTypedArrayConstructor: getTypedArrayConstructor
            });
            exports("gfx", index$1);

            var index = /*#__PURE__*/Object.freeze({
                __proto__: null,
                Ambient: Ambient,
                CSMLevel: CSMLevel,
                CSMOptimizationMode: CSMOptimizationMode,
                Camera: Camera,
                get CameraAperture () { return CameraAperture; },
                get CameraFOVAxis () { return CameraFOVAxis; },
                get CameraISO () { return CameraISO; },
                get CameraProjection () { return CameraProjection; },
                get CameraShutter () { return CameraShutter; },
                get CameraType () { return CameraType; },
                get CameraUsage () { return CameraUsage; },
                ColorTemperatureToRGB: ColorTemperatureToRGB,
                DirectionalLight: DirectionalLight,
                EnvironmentLightingType: EnvironmentLightingType,
                FOG_TYPE_NONE: FOG_TYPE_NONE,
                Fog: Fog,
                FogInfo: FogInfo,
                FogType: FogType,
                LODData: LODData,
                LODGroup: LODGroup,
                Light: Light,
                get LightType () { return LightType; },
                Model: Model,
                get ModelType () { return ModelType; },
                PCFType: PCFType,
                PointLight: PointLight,
                PostSettings: PostSettings,
                get ProbeClearFlag () { return ProbeClearFlag; },
                get ProbeType () { return ProbeType; },
                RangedDirectionalLight: RangedDirectionalLight,
                ReflectionProbe: ReflectionProbe,
                SKYBOX_FLAG: SKYBOX_FLAG,
                ShadowSize: ShadowSize,
                ShadowType: ShadowType,
                Shadows: Shadows,
                ShadowsInfo: ShadowsInfo,
                get SkyBoxFlagValue () { return SkyBoxFlagValue; },
                Skybox: Skybox,
                SphereLight: SphereLight,
                SpotLight: SpotLight,
                SubModel: SubModel,
                ToneMappingType: ToneMappingType,
                get TrackingType () { return TrackingType; },
                nt2lm: nt2lm
            });

            function createIA(device, data) {
              if (!data.positions) {
                errorID(16306);
                return null;
              }
              const verts = [];
              const vcount = data.positions.length / 3;
              for (let i = 0; i < vcount; ++i) {
                verts.push(data.positions[3 * i], data.positions[3 * i + 1], data.positions[3 * i + 2]);
                if (data.normals) {
                  verts.push(data.normals[3 * i], data.normals[3 * i + 1], data.normals[3 * i + 2]);
                }
                if (data.uvs) {
                  verts.push(data.uvs[2 * i], data.uvs[2 * i + 1]);
                }
                if (data.colors) {
                  verts.push(data.colors[3 * i], data.colors[3 * i + 1], data.colors[3 * i + 2]);
                }
              }
              const vfmt = [];
              vfmt.push(new Attribute(AttributeName.ATTR_POSITION, Format.RGB32F));
              if (data.normals) {
                vfmt.push(new Attribute(AttributeName.ATTR_NORMAL, Format.RGB32F));
              }
              if (data.uvs) {
                vfmt.push(new Attribute(AttributeName.ATTR_TEX_COORD, Format.RG32F));
              }
              if (data.colors) {
                vfmt.push(new Attribute(AttributeName.ATTR_COLOR, Format.RGB32F));
              }
              const vb = device.createBuffer(new BufferInfo(BufferUsageBit.VERTEX | BufferUsageBit.TRANSFER_DST, MemoryUsageBit.DEVICE, verts.length * 4, verts.length * 4 / vcount));
              vb.update(new Float32Array(verts));
              let ib = null;
              if (data.indices) {
                ib = device.createBuffer(new BufferInfo(BufferUsageBit.INDEX | BufferUsageBit.TRANSFER_DST, MemoryUsageBit.DEVICE, data.indices.length * 2, 2));
                ib.update(new Uint16Array(data.indices));
              }
              return device.createInputAssembler(new InputAssemblerInfo(vfmt, [vb], ib));
            }

            class PassInstance extends Pass {
              get parent() {
                return this._parent;
              }
              constructor(parent, owner) {
                super(parent.root);
                this._dontNotify = false;
                this._parent = parent;
                this._owner = owner;
                this._doInit(this._parent, true);
                this._shaderInfo.blocks.forEach(u => {
                  const block = this._blocks[u.binding];
                  const parentBlock = this._parent.blocks[u.binding];
                  block.set(parentBlock);
                });
                this._rootBufferDirty = true;
                const parentInstance = this._parent;
                const thisDescriptorSet = this._descriptorSet;
                this._shaderInfo.samplerTextures.forEach(u => {
                  for (let j = 0; j < u.count; j++) {
                    const parentDescriptorSet = parentInstance._descriptorSet;
                    const binding = u.binding;
                    const sampler = parentDescriptorSet.getSampler(binding, j);
                    const texture = parentDescriptorSet.getTexture(binding, j);
                    thisDescriptorSet.bindSampler(binding, sampler, j);
                    thisDescriptorSet.bindTexture(binding, texture, j);
                  }
                });
                super.tryCompile();
              }
              overridePipelineStates(original, overrides) {
                this._bs.reset();
                this._rs.reset();
                this._dss.reset();
                Pass.fillPipelineInfo(this, original);
                Pass.fillPipelineInfo(this, overrides);
                this._onStateChange();
              }
              tryCompile(defineOverrides) {
                if (defineOverrides) {
                  if (!overrideMacros(this._defines, defineOverrides)) {
                    return false;
                  }
                }
                const res = super.tryCompile();
                this._onStateChange();
                return res;
              }
              beginChangeStatesSilently() {
                this._dontNotify = true;
              }
              endChangeStatesSilently() {
                this._dontNotify = false;
              }
              _syncBatchingScheme() {
                this._defines.USE_INSTANCING = false;
                this._batchingScheme = BatchingSchemes.NONE;
              }
              _onStateChange() {
                this._hash = Pass.getPassHash(this);
                this._owner.onPassStateChange(this._dontNotify);
              }
            }

            var renderer = /*#__PURE__*/Object.freeze({
                __proto__: null,
                AABBPool: AABBPool,
                get AABBView () { return AABBView; },
                get BatchingSchemes () { return BatchingSchemes; },
                CameraVisFlags: CameraVisFlags,
                MaterialInstance: MaterialInstance,
                NULL_HANDLE: NULL_HANDLE,
                NodePool: NodePool$1,
                get NodeView () { return NodeView; },
                Pass: Pass,
                PassInstance: PassInstance,
                PassPool: PassPool,
                get PassStage () { return PassStage; },
                get PassView () { return PassView; },
                get PoolType () { return PoolType; },
                Render2dPool: Render2dPool,
                get Render2dView () { return Render2dView; },
                get RenderQueue () { return RenderQueue; },
                RenderScene: RenderScene,
                RenderWindow: RenderWindow,
                TextureBufferPool: TextureBufferPool,
                VisibilityFlags: VisibilityFlags,
                createIA: createIA,
                customizeType: customizeType,
                genHandle: genHandle,
                getBindingFromHandle: getBindingFromHandle,
                getCountFromHandle: getCountFromHandle,
                getDefaultFromType: getDefaultFromType,
                getDeviceShaderVersion: getDeviceShaderVersion,
                getOffsetFromHandle: getOffsetFromHandle,
                getStringFromType: getStringFromType,
                getTypeFromHandle: getTypeFromHandle,
                nearestPOT: nearestPOT,
                overrideMacros: overrideMacros,
                programLib: programLib,
                scene: index,
                type2reader: type2reader,
                type2validator: type2validator,
                type2writer: type2writer
            });
            exports("renderer", renderer);

            class PipelineInputAssemblerData {
              constructor() {
                this.quadIB = null;
                this.quadVB = null;
                this.quadIA = null;
              }
            } exports("PipelineInputAssemblerData", PipelineInputAssemblerData);

            class NodePool {
              constructor(poolHandlerComp) {
                this._pool = [];
                this.poolHandlerComp = poolHandlerComp;
              }
              size() {
                return this._pool.length;
              }
              clear() {
                const count = this._pool.length;
                for (let i = 0; i < count; ++i) {
                  this._pool[i].destroy();
                }
                this._pool.length = 0;
              }
              put(obj) {
                if (obj && this._pool.indexOf(obj) === -1) {
                  obj.removeFromParent();
                  const handler = this.poolHandlerComp ? obj.getComponent(this.poolHandlerComp) : null;
                  if (handler && handler.unuse) {
                    handler.unuse();
                  }
                  this._pool.push(obj);
                }
              }
              get(...args) {
                const last = this._pool.length - 1;
                if (last < 0) {
                  return null;
                } else {
                  const obj = this._pool[last];
                  this._pool.length = last;
                  const handler = this.poolHandlerComp ? obj.getComponent(this.poolHandlerComp) : null;
                  if (handler && handler.reuse) {
                    handler.reuse(arguments);
                  }
                  return obj;
                }
              }
            } exports("NodePool", NodePool);
            legacyCC.NodePool = NodePool;

            legacyCC.renderer = renderer;

        })
    };
}));
