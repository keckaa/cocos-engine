System.register(['./zlib.min-S4zJeyMC.js', './define-BElxFVlb.js', './device-DYzS-TSw.js', './index-DuJlV67f.js', './index.jsb-D91V585t.js', './system-info-DPlhJ1GK.js'], (function (exports) {
    'use strict';
    var _p, supportsR32FloatTexture, RecyclePool, Format, ResolveMode;
    return {
        setters: [function (module) {
            _p = module._;
        }, function (module) {
            supportsR32FloatTexture = module.s;
            RecyclePool = module.R;
        }, function (module) {
            Format = module.F;
            ResolveMode = module.R;
        }, null, null, null],
        execute: (function () {

            exports({
                B: init,
                D: loadCopyPair,
                E: loadLightInfo,
                F: loadMovePair,
                G: loadPipelineStatistics,
                H: loadResolvePair,
                J: saveCopyPair,
                K: saveLightInfo,
                N: saveMovePair,
                O: savePipelineStatistics,
                V: saveResolvePair,
                W: setCustomPipeline,
                X: setEditorPipelineSettings,
                n: completePhaseName,
                o: createCustomPipeline,
                q: defaultWindowResize,
                r: destroy,
                s: dispatchResizeEvents,
                u: forceResizeAllWindows,
                v: getCustomPipeline,
                w: getEditorPipelineSettings,
                x: getPassID,
                y: getPhaseID,
                z: getSubpassID
            });

            let editorPipelineSettings = null;
            let forceResize = false;
            function setEditorPipelineSettings(settings) {
              editorPipelineSettings = settings;
              forceResize = true;
            }
            function getEditorPipelineSettings() {
              return editorPipelineSettings;
            }
            function forceResizeAllWindows() {
              forceResize = true;
            }
            function defaultWindowResize(ppl, window, width, height) {
              ppl.addRenderWindow(window.colorName, Format.BGRA8, width, height, window);
              ppl.addDepthStencil(window.depthStencilName, Format.DEPTH_STENCIL, width, height);
              const id = window.renderWindowId;
              const shadowFormat = supportsR32FloatTexture(ppl.device) ? Format.R32F : Format.RGBA8;
              const shadowSize = ppl.pipelineSceneData.shadows.size;
              ppl.addRenderTarget(`ShadowMap${id}`, shadowFormat, shadowSize.x, shadowSize.y);
              ppl.addDepthStencil(`ShadowDepth${id}`, Format.DEPTH_STENCIL, shadowSize.x, shadowSize.y);
            }
            const _resizedWindows = [];
            function dispatchResizeEvents(cameras, builder, ppl) {
              if (!builder.windowResize) {
                return;
              }
              for (const camera of cameras) {
                if (!camera.window.isRenderWindowResized() && !forceResize) {
                  continue;
                }
                const width = Math.max(Math.floor(camera.window.width), 1);
                const height = Math.max(Math.floor(camera.window.height), 1);
                builder.windowResize(ppl, camera.window, camera, width, height);
                _resizedWindows.push(camera.window);
              }
              for (const window of _resizedWindows) {
                window.setRenderWindowResizeHandled();
              }
              _resizedWindows.length = 0;
              forceResize = false;
            }

            let UpdateFrequency; exports("U", UpdateFrequency);
            (function (UpdateFrequency) {
              UpdateFrequency[UpdateFrequency["PER_INSTANCE"] = 0] = "PER_INSTANCE";
              UpdateFrequency[UpdateFrequency["PER_BATCH"] = 1] = "PER_BATCH";
              UpdateFrequency[UpdateFrequency["PER_PHASE"] = 2] = "PER_PHASE";
              UpdateFrequency[UpdateFrequency["PER_PASS"] = 3] = "PER_PASS";
              UpdateFrequency[UpdateFrequency["COUNT"] = 4] = "COUNT";
            })(UpdateFrequency || (exports("U", UpdateFrequency = {})));
            const ParameterType = exports("P", {
              CONSTANTS: 0,
              CBV: 1,
              UAV: 2,
              SRV: 3,
              TABLE: 4,
              SSV: 5
            });
            let ResourceResidency; exports("k", ResourceResidency);
            (function (ResourceResidency) {
              ResourceResidency[ResourceResidency["MANAGED"] = 0] = "MANAGED";
              ResourceResidency[ResourceResidency["MEMORYLESS"] = 1] = "MEMORYLESS";
              ResourceResidency[ResourceResidency["PERSISTENT"] = 2] = "PERSISTENT";
              ResourceResidency[ResourceResidency["EXTERNAL"] = 3] = "EXTERNAL";
              ResourceResidency[ResourceResidency["BACKBUFFER"] = 4] = "BACKBUFFER";
            })(ResourceResidency || (exports("k", ResourceResidency = {})));
            let QueueHint; exports("Q", QueueHint);
            (function (QueueHint) {
              QueueHint[QueueHint["NONE"] = 0] = "NONE";
              QueueHint[QueueHint["OPAQUE"] = 1] = "OPAQUE";
              QueueHint[QueueHint["MASK"] = 2] = "MASK";
              QueueHint[QueueHint["BLEND"] = 3] = "BLEND";
              QueueHint[QueueHint["RENDER_OPAQUE"] = 1] = "RENDER_OPAQUE";
              QueueHint[QueueHint["RENDER_CUTOUT"] = 2] = "RENDER_CUTOUT";
              QueueHint[QueueHint["RENDER_TRANSPARENT"] = 3] = "RENDER_TRANSPARENT";
            })(QueueHint || (exports("Q", QueueHint = {})));
            let ResourceDimension; exports("i", ResourceDimension);
            (function (ResourceDimension) {
              ResourceDimension[ResourceDimension["BUFFER"] = 0] = "BUFFER";
              ResourceDimension[ResourceDimension["TEXTURE1D"] = 1] = "TEXTURE1D";
              ResourceDimension[ResourceDimension["TEXTURE2D"] = 2] = "TEXTURE2D";
              ResourceDimension[ResourceDimension["TEXTURE3D"] = 3] = "TEXTURE3D";
            })(ResourceDimension || (exports("i", ResourceDimension = {})));
            let ResourceFlags; exports("j", ResourceFlags);
            (function (ResourceFlags) {
              ResourceFlags[ResourceFlags["NONE"] = 0] = "NONE";
              ResourceFlags[ResourceFlags["UNIFORM"] = 1] = "UNIFORM";
              ResourceFlags[ResourceFlags["INDIRECT"] = 2] = "INDIRECT";
              ResourceFlags[ResourceFlags["STORAGE"] = 4] = "STORAGE";
              ResourceFlags[ResourceFlags["SAMPLED"] = 8] = "SAMPLED";
              ResourceFlags[ResourceFlags["COLOR_ATTACHMENT"] = 16] = "COLOR_ATTACHMENT";
              ResourceFlags[ResourceFlags["DEPTH_STENCIL_ATTACHMENT"] = 32] = "DEPTH_STENCIL_ATTACHMENT";
              ResourceFlags[ResourceFlags["INPUT_ATTACHMENT"] = 64] = "INPUT_ATTACHMENT";
              ResourceFlags[ResourceFlags["SHADING_RATE"] = 128] = "SHADING_RATE";
              ResourceFlags[ResourceFlags["TRANSFER_SRC"] = 256] = "TRANSFER_SRC";
              ResourceFlags[ResourceFlags["TRANSFER_DST"] = 512] = "TRANSFER_DST";
            })(ResourceFlags || (exports("j", ResourceFlags = {})));
            const TaskType = exports("T", {
              SYNC: 0,
              ASYNC: 1
            });
            let SceneFlags; exports("S", SceneFlags);
            (function (SceneFlags) {
              SceneFlags[SceneFlags["NONE"] = 0] = "NONE";
              SceneFlags[SceneFlags["OPAQUE"] = 1] = "OPAQUE";
              SceneFlags[SceneFlags["MASK"] = 2] = "MASK";
              SceneFlags[SceneFlags["BLEND"] = 4] = "BLEND";
              SceneFlags[SceneFlags["OPAQUE_OBJECT"] = 1] = "OPAQUE_OBJECT";
              SceneFlags[SceneFlags["CUTOUT_OBJECT"] = 2] = "CUTOUT_OBJECT";
              SceneFlags[SceneFlags["TRANSPARENT_OBJECT"] = 4] = "TRANSPARENT_OBJECT";
              SceneFlags[SceneFlags["SHADOW_CASTER"] = 8] = "SHADOW_CASTER";
              SceneFlags[SceneFlags["UI"] = 16] = "UI";
              SceneFlags[SceneFlags["DEFAULT_LIGHTING"] = 32] = "DEFAULT_LIGHTING";
              SceneFlags[SceneFlags["VOLUMETRIC_LIGHTING"] = 64] = "VOLUMETRIC_LIGHTING";
              SceneFlags[SceneFlags["CLUSTERED_LIGHTING"] = 128] = "CLUSTERED_LIGHTING";
              SceneFlags[SceneFlags["PLANAR_SHADOW"] = 256] = "PLANAR_SHADOW";
              SceneFlags[SceneFlags["GEOMETRY"] = 512] = "GEOMETRY";
              SceneFlags[SceneFlags["PROFILER"] = 1024] = "PROFILER";
              SceneFlags[SceneFlags["DRAW_INSTANCING"] = 2048] = "DRAW_INSTANCING";
              SceneFlags[SceneFlags["DRAW_NON_INSTANCING"] = 4096] = "DRAW_NON_INSTANCING";
              SceneFlags[SceneFlags["REFLECTION_PROBE"] = 8192] = "REFLECTION_PROBE";
              SceneFlags[SceneFlags["GPU_DRIVEN"] = 16384] = "GPU_DRIVEN";
              SceneFlags[SceneFlags["NON_BUILTIN"] = 32768] = "NON_BUILTIN";
              SceneFlags[SceneFlags["ALL"] = 4294967295] = "ALL";
            })(SceneFlags || (exports("S", SceneFlags = {})));
            const LightingMode = exports("c", {
              NONE: 0,
              DEFAULT: 1,
              CLUSTERED: 2
            });
            const AttachmentType = exports("a", {
              RENDER_TARGET: 0,
              DEPTH_STENCIL: 1,
              SHADING_RATE: 2
            });
            let AccessType; exports("A", AccessType);
            (function (AccessType) {
              AccessType[AccessType["READ"] = 0] = "READ";
              AccessType[AccessType["READ_WRITE"] = 1] = "READ_WRITE";
              AccessType[AccessType["WRITE"] = 2] = "WRITE";
            })(AccessType || (exports("A", AccessType = {})));
            const ClearValueType = exports("C", {
              NONE: 0,
              FLOAT_TYPE: 1,
              INT_TYPE: 2
            });
            class LightInfo {
              constructor(light = null, level = 0, culledByLight = false, probe = null) {
                this.light = light;
                this.probe = probe;
                this.level = level;
                this.culledByLight = culledByLight;
              }
              reset(light, level, culledByLight, probe) {
                this.light = light;
                this.probe = probe;
                this.level = level;
                this.culledByLight = culledByLight;
              }
            } exports("L", LightInfo);
            const ResolveFlags = exports("g", {
              NONE: 0,
              COLOR: 1,
              DEPTH: 2,
              STENCIL: 4
            });
            class ResolvePair {
              constructor(source = '', target = '', resolveFlags = ResolveFlags.NONE, mode = ResolveMode.SAMPLE_ZERO, mode1 = ResolveMode.SAMPLE_ZERO) {
                this.source = source;
                this.target = target;
                this.resolveFlags = resolveFlags;
                this.mode = mode;
                this.mode1 = mode1;
              }
              reset(source, target, resolveFlags, mode, mode1) {
                this.source = source;
                this.target = target;
                this.resolveFlags = resolveFlags;
                this.mode = mode;
                this.mode1 = mode1;
              }
            } exports("h", ResolvePair);
            class CopyPair {
              constructor(source = '', target = '', mipLevels = 0xFFFFFFFF, numSlices = 0xFFFFFFFF, sourceMostDetailedMip = 0, sourceFirstSlice = 0, sourcePlaneSlice = 0, targetMostDetailedMip = 0, targetFirstSlice = 0, targetPlaneSlice = 0) {
                this.source = source;
                this.target = target;
                this.mipLevels = mipLevels;
                this.numSlices = numSlices;
                this.sourceMostDetailedMip = sourceMostDetailedMip;
                this.sourceFirstSlice = sourceFirstSlice;
                this.sourcePlaneSlice = sourcePlaneSlice;
                this.targetMostDetailedMip = targetMostDetailedMip;
                this.targetFirstSlice = targetFirstSlice;
                this.targetPlaneSlice = targetPlaneSlice;
              }
              reset(source, target, mipLevels, numSlices, sourceMostDetailedMip, sourceFirstSlice, sourcePlaneSlice, targetMostDetailedMip, targetFirstSlice, targetPlaneSlice) {
                this.source = source;
                this.target = target;
                this.mipLevels = mipLevels;
                this.numSlices = numSlices;
                this.sourceMostDetailedMip = sourceMostDetailedMip;
                this.sourceFirstSlice = sourceFirstSlice;
                this.sourcePlaneSlice = sourcePlaneSlice;
                this.targetMostDetailedMip = targetMostDetailedMip;
                this.targetFirstSlice = targetFirstSlice;
                this.targetPlaneSlice = targetPlaneSlice;
              }
            } exports("b", CopyPair);
            class UploadPair {
              constructor(source = new Uint8Array(0), target = '', mipLevels = 0xFFFFFFFF, numSlices = 0xFFFFFFFF, targetMostDetailedMip = 0, targetFirstSlice = 0, targetPlaneSlice = 0) {
                this.source = source;
                this.target = target;
                this.mipLevels = mipLevels;
                this.numSlices = numSlices;
                this.targetMostDetailedMip = targetMostDetailedMip;
                this.targetFirstSlice = targetFirstSlice;
                this.targetPlaneSlice = targetPlaneSlice;
              }
              reset(target, mipLevels, numSlices, targetMostDetailedMip, targetFirstSlice, targetPlaneSlice) {
                this.target = target;
                this.mipLevels = mipLevels;
                this.numSlices = numSlices;
                this.targetMostDetailedMip = targetMostDetailedMip;
                this.targetFirstSlice = targetFirstSlice;
                this.targetPlaneSlice = targetPlaneSlice;
              }
            } exports("m", UploadPair);
            class MovePair {
              constructor(source = '', target = '', mipLevels = 0xFFFFFFFF, numSlices = 0xFFFFFFFF, targetMostDetailedMip = 0, targetFirstSlice = 0, targetPlaneSlice = 0) {
                this.source = source;
                this.target = target;
                this.mipLevels = mipLevels;
                this.numSlices = numSlices;
                this.targetMostDetailedMip = targetMostDetailedMip;
                this.targetFirstSlice = targetFirstSlice;
                this.targetPlaneSlice = targetPlaneSlice;
              }
              reset(source, target, mipLevels, numSlices, targetMostDetailedMip, targetFirstSlice, targetPlaneSlice) {
                this.source = source;
                this.target = target;
                this.mipLevels = mipLevels;
                this.numSlices = numSlices;
                this.targetMostDetailedMip = targetMostDetailedMip;
                this.targetFirstSlice = targetFirstSlice;
                this.targetPlaneSlice = targetPlaneSlice;
              }
            } exports("M", MovePair);
            class PipelineStatistics {
              constructor() {
                this.numRenderPasses = 0;
                this.numManagedTextures = 0;
                this.totalManagedTextures = 0;
                this.numUploadBuffers = 0;
                this.numUploadBufferViews = 0;
                this.numFreeUploadBuffers = 0;
                this.numFreeUploadBufferViews = 0;
                this.numDescriptorSets = 0;
                this.numFreeDescriptorSets = 0;
                this.numInstancingBuffers = 0;
                this.numInstancingUniformBlocks = 0;
              }
              reset() {
                this.numRenderPasses = 0;
                this.numManagedTextures = 0;
                this.totalManagedTextures = 0;
                this.numUploadBuffers = 0;
                this.numUploadBufferViews = 0;
                this.numFreeUploadBuffers = 0;
                this.numFreeUploadBufferViews = 0;
                this.numDescriptorSets = 0;
                this.numFreeDescriptorSets = 0;
                this.numInstancingBuffers = 0;
                this.numInstancingUniformBlocks = 0;
              }
            } exports("e", PipelineStatistics);
            function createPool(Constructor) {
              return new RecyclePool(() => new Constructor(), 16);
            }
            class RenderCommonObjectPool {
              constructor() {
                this.li = createPool(LightInfo);
                this.rp = createPool(ResolvePair);
                this.cp = createPool(CopyPair);
                this.up = createPool(UploadPair);
                this.mp = createPool(MovePair);
                this.ps = createPool(PipelineStatistics);
              }
              reset() {
                this.li.reset();
                this.rp.reset();
                this.cp.reset();
                this.up.reset();
                this.mp.reset();
                this.ps.reset();
              }
              createLightInfo(light = null, level = 0, culledByLight = false, probe = null) {
                const v = this.li.add();
                v.reset(light, level, culledByLight, probe);
                return v;
              }
              createResolvePair(source = '', target = '', resolveFlags = ResolveFlags.NONE, mode = ResolveMode.SAMPLE_ZERO, mode1 = ResolveMode.SAMPLE_ZERO) {
                const v = this.rp.add();
                v.reset(source, target, resolveFlags, mode, mode1);
                return v;
              }
              createCopyPair(source = '', target = '', mipLevels = 0xFFFFFFFF, numSlices = 0xFFFFFFFF, sourceMostDetailedMip = 0, sourceFirstSlice = 0, sourcePlaneSlice = 0, targetMostDetailedMip = 0, targetFirstSlice = 0, targetPlaneSlice = 0) {
                const v = this.cp.add();
                v.reset(source, target, mipLevels, numSlices, sourceMostDetailedMip, sourceFirstSlice, sourcePlaneSlice, targetMostDetailedMip, targetFirstSlice, targetPlaneSlice);
                return v;
              }
              createUploadPair(target = '', mipLevels = 0xFFFFFFFF, numSlices = 0xFFFFFFFF, targetMostDetailedMip = 0, targetFirstSlice = 0, targetPlaneSlice = 0) {
                const v = this.up.add();
                v.reset(target, mipLevels, numSlices, targetMostDetailedMip, targetFirstSlice, targetPlaneSlice);
                return v;
              }
              createMovePair(source = '', target = '', mipLevels = 0xFFFFFFFF, numSlices = 0xFFFFFFFF, targetMostDetailedMip = 0, targetFirstSlice = 0, targetPlaneSlice = 0) {
                const v = this.mp.add();
                v.reset(source, target, mipLevels, numSlices, targetMostDetailedMip, targetFirstSlice, targetPlaneSlice);
                return v;
              }
              createPipelineStatistics() {
                const v = this.ps.add();
                v.reset();
                return v;
              }
            } exports("R", RenderCommonObjectPool);
            function saveLightInfo(a, v) {
              a.n(v.level);
              a.b(v.culledByLight);
            }
            function loadLightInfo(a, v) {
              v.level = a.n();
              v.culledByLight = a.b();
            }
            function saveResolvePair(a, v) {
              a.s(v.source);
              a.s(v.target);
              a.n(v.resolveFlags);
              a.n(v.mode);
              a.n(v.mode1);
            }
            function loadResolvePair(a, v) {
              v.source = a.s();
              v.target = a.s();
              v.resolveFlags = a.n();
              v.mode = a.n();
              v.mode1 = a.n();
            }
            function saveCopyPair(a, v) {
              a.s(v.source);
              a.s(v.target);
              a.n(v.mipLevels);
              a.n(v.numSlices);
              a.n(v.sourceMostDetailedMip);
              a.n(v.sourceFirstSlice);
              a.n(v.sourcePlaneSlice);
              a.n(v.targetMostDetailedMip);
              a.n(v.targetFirstSlice);
              a.n(v.targetPlaneSlice);
            }
            function loadCopyPair(a, v) {
              v.source = a.s();
              v.target = a.s();
              v.mipLevels = a.n();
              v.numSlices = a.n();
              v.sourceMostDetailedMip = a.n();
              v.sourceFirstSlice = a.n();
              v.sourcePlaneSlice = a.n();
              v.targetMostDetailedMip = a.n();
              v.targetFirstSlice = a.n();
              v.targetPlaneSlice = a.n();
            }
            function saveMovePair(a, v) {
              a.s(v.source);
              a.s(v.target);
              a.n(v.mipLevels);
              a.n(v.numSlices);
              a.n(v.targetMostDetailedMip);
              a.n(v.targetFirstSlice);
              a.n(v.targetPlaneSlice);
            }
            function loadMovePair(a, v) {
              v.source = a.s();
              v.target = a.s();
              v.mipLevels = a.n();
              v.numSlices = a.n();
              v.targetMostDetailedMip = a.n();
              v.targetFirstSlice = a.n();
              v.targetPlaneSlice = a.n();
            }
            function savePipelineStatistics(a, v) {
              a.n(v.numRenderPasses);
              a.n(v.numManagedTextures);
              a.n(v.totalManagedTextures);
              a.n(v.numUploadBuffers);
              a.n(v.numUploadBufferViews);
              a.n(v.numFreeUploadBuffers);
              a.n(v.numFreeUploadBufferViews);
              a.n(v.numDescriptorSets);
              a.n(v.numFreeDescriptorSets);
              a.n(v.numInstancingBuffers);
              a.n(v.numInstancingUniformBlocks);
            }
            function loadPipelineStatistics(a, v) {
              v.numRenderPasses = a.n();
              v.numManagedTextures = a.n();
              v.totalManagedTextures = a.n();
              v.numUploadBuffers = a.n();
              v.numUploadBufferViews = a.n();
              v.numFreeUploadBuffers = a.n();
              v.numFreeUploadBufferViews = a.n();
              v.numDescriptorSets = a.n();
              v.numFreeDescriptorSets = a.n();
              v.numInstancingBuffers = a.n();
              v.numInstancingUniformBlocks = a.n();
            }

            let PipelineType; exports("f", PipelineType);
            (function (PipelineType) {
              PipelineType[PipelineType["BASIC"] = 0] = "BASIC";
              PipelineType[PipelineType["STANDARD"] = 1] = "STANDARD";
            })(PipelineType || (exports("f", PipelineType = {})));
            let SubpassCapabilities; exports("l", SubpassCapabilities);
            (function (SubpassCapabilities) {
              SubpassCapabilities[SubpassCapabilities["NONE"] = 0] = "NONE";
              SubpassCapabilities[SubpassCapabilities["INPUT_DEPTH_STENCIL"] = 1] = "INPUT_DEPTH_STENCIL";
              SubpassCapabilities[SubpassCapabilities["INPUT_COLOR"] = 2] = "INPUT_COLOR";
              SubpassCapabilities[SubpassCapabilities["INPUT_COLOR_MRT"] = 4] = "INPUT_COLOR_MRT";
              SubpassCapabilities[SubpassCapabilities["HETEROGENEOUS_SAMPLE_COUNT"] = 8] = "HETEROGENEOUS_SAMPLE_COUNT";
            })(SubpassCapabilities || (exports("l", SubpassCapabilities = {})));
            class PipelineCapabilities {
              constructor() {
                this.subpass = SubpassCapabilities.NONE;
              }
            } exports("d", PipelineCapabilities);

            let _pipeline = null;
            const INVALID_ID = exports("I", 0xFFFFFFFF);
            const enableEffectImport = exports("t", true);
            const LAYOUT_HEADER_SIZE = 8;
            let _renderModule;
            function createCustomPipeline() {
              _pipeline = render.Factory.createPipeline();
              return _pipeline;
            }
            const customPipelineBuilderMap = exports("p", new Map());
            function setCustomPipeline(name, builder) {
              customPipelineBuilderMap.set(name, builder);
              forceResizeAllWindows();
            }
            function getCustomPipeline(name) {
              let builder = customPipelineBuilderMap.get(name);
              if (!builder) {
                builder = customPipelineBuilderMap.get('Forward');
              }
              return builder;
            }
            function init(device, arrayBuffer) {
              if (arrayBuffer && arrayBuffer.byteLength >= LAYOUT_HEADER_SIZE) {
                const header = new DataView(arrayBuffer, 0, LAYOUT_HEADER_SIZE);
                if (header.getUint32(0) === INVALID_ID) {
                  const inflator = new _p.Inflate(new Uint8Array(arrayBuffer, LAYOUT_HEADER_SIZE));
                  const decompressed = inflator.decompress();
                  _renderModule = render.Factory.init(device, decompressed.buffer);
                } else {
                  _renderModule = render.Factory.init(device, arrayBuffer);
                }
              } else {
                _renderModule = render.Factory.init(device, new ArrayBuffer(0));
              }
            }
            function destroy() {
              render.Factory.destroy(_renderModule);
            }
            function getPassID(name) {
              if (name === undefined) {
                return _renderModule.getPassID('default');
              }
              return _renderModule.getPassID(name);
            }
            function getSubpassID(passID, name) {
              return _renderModule.getSubpassID(passID, name);
            }
            function getPhaseID(passID, name) {
              if (name === undefined) {
                return _renderModule.getPhaseID(passID, 'default');
              }
              if (typeof name === 'number') {
                return _renderModule.getPhaseID(passID, name.toString());
              }
              return _renderModule.getPhaseID(passID, name);
            }
            function completePhaseName(name) {
              if (typeof name === 'number') {
                return name.toString();
              } else if (typeof name === 'string') {
                return name;
              } else {
                return 'default';
              }
            }

        })
    };
}));
