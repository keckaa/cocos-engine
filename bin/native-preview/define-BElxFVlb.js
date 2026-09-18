System.register(['./layers-YjzJ_euR.js', './index-DuJlV67f.js', './index.jsb-D91V585t.js', './global-exports-h5aS7I8G.js', './device-DYzS-TSw.js', './system-info-DPlhJ1GK.js'], (function (exports) {
    'use strict';
    var Layers, cclegacy, DescriptorSetLayoutBinding, DescriptorType, ShaderStageFlagBit, UniformBlock, Uniform, Type, UniformSamplerTexture, MemoryAccessBit, ViewDimension, BindingMappingInfo, Format, FormatFeatureBit, TextureInfo, TextureType, TextureUsageBit, TextureFlagBit, SampleCount, API, ScalableContainer;
    return {
        setters: [function (module) {
            Layers = module.L;
        }, null, null, function (module) {
            cclegacy = module.c;
        }, function (module) {
            DescriptorSetLayoutBinding = module.D;
            DescriptorType = module.n;
            ShaderStageFlagBit = module.o;
            UniformBlock = module.U;
            Uniform = module.p;
            Type = module.q;
            UniformSamplerTexture = module.r;
            MemoryAccessBit = module.M;
            ViewDimension = module.V;
            BindingMappingInfo = module.s;
            Format = module.F;
            FormatFeatureBit = module.t;
            TextureInfo = module.T;
            TextureType = module.b;
            TextureUsageBit = module.c;
            TextureFlagBit = module.u;
            SampleCount = module.v;
            API = module.w;
        }, function (module) {
            ScalableContainer = module.n;
        }],
        execute: (function () {

            exports({
                c: supportsRGBA16HalfFloatTexture,
                i: isEnableEffect,
                s: supportsR32FloatTexture
            });

            class RecyclePool extends ScalableContainer {
              constructor(fn, size, dtor) {
                super();
                this._count = 0;
                this._fn = fn;
                this._dtor = dtor || null;
                this._data = new Array(size);
                this._initSize = size;
                for (let i = 0; i < size; ++i) {
                  this._data[i] = fn();
                }
              }
              get length() {
                return this._count;
              }
              get data() {
                return this._data;
              }
              reset() {
                this._count = 0;
              }
              resize(size) {
                if (size > this._data.length) {
                  for (let i = this._data.length; i < size; ++i) {
                    this._data[i] = this._fn();
                  }
                }
              }
              add() {
                if (this._count >= this._data.length) {
                  this.resize(this._data.length << 1);
                }
                return this._data[this._count++];
              }
              destroy() {
                if (this._dtor) {
                  for (let i = 0; i < this._data.length; i++) {
                    this._dtor(this._data[i]);
                  }
                }
                this._data.length = 0;
                this._count = 0;
                super.destroy();
              }
              tryShrink() {
                if (this._data.length >> 2 > this._count) {
                  const length = Math.max(this._initSize, this._data.length >> 1);
                  if (this._dtor) {
                    for (let i = length; i < this._data.length; i++) {
                      this._dtor(this._data[i]);
                    }
                  }
                  this._data.length = length;
                }
              }
              removeAt(idx) {
                if (idx >= this._count) {
                  return;
                }
                const last = this._count - 1;
                const tmp = this._data[idx];
                this._data[idx] = this._data[last];
                this._data[last] = tmp;
                this._count -= 1;
              }
            } exports("R", RecyclePool);

            var _class, _class2, _class3, _class4, _class5, _class6, _class7, _class8, _class10, _class11, _class12, _class13, _class14, _class15;
            const PIPELINE_FLOW_MAIN = 'MainFlow';
            const PIPELINE_FLOW_FORWARD = 'ForwardFlow';
            const PIPELINE_FLOW_SHADOW = 'ShadowFlow';
            const PIPELINE_FLOW_SMAA = 'SMAAFlow';
            const PIPELINE_FLOW_TONEMAP = 'ToneMapFlow';
            let RenderPassStage;
            (function (RenderPassStage) {
              RenderPassStage[RenderPassStage["DEFAULT"] = 100] = "DEFAULT";
              RenderPassStage[RenderPassStage["UI"] = 200] = "UI";
            })(RenderPassStage || (RenderPassStage = {}));
            cclegacy.RenderPassStage = RenderPassStage;
            let RenderPriority; exports("e", RenderPriority);
            (function (RenderPriority) {
              RenderPriority[RenderPriority["MIN"] = 0] = "MIN";
              RenderPriority[RenderPriority["MAX"] = 255] = "MAX";
              RenderPriority[RenderPriority["DEFAULT"] = 128] = "DEFAULT";
            })(RenderPriority || (exports("e", RenderPriority = {})));
            const globalDescriptorSetLayout = {
              bindings: [],
              layouts: {}
            };
            const localDescriptorSetLayout = {
              bindings: [],
              layouts: {}
            };
            let PipelineGlobalBindings;
            (function (PipelineGlobalBindings) {
              PipelineGlobalBindings[PipelineGlobalBindings["UBO_GLOBAL"] = 0] = "UBO_GLOBAL";
              PipelineGlobalBindings[PipelineGlobalBindings["UBO_CAMERA"] = 1] = "UBO_CAMERA";
              PipelineGlobalBindings[PipelineGlobalBindings["UBO_SHADOW"] = 2] = "UBO_SHADOW";
              PipelineGlobalBindings[PipelineGlobalBindings["UBO_CSM"] = 3] = "UBO_CSM";
              PipelineGlobalBindings[PipelineGlobalBindings["SAMPLER_SHADOWMAP"] = 4] = "SAMPLER_SHADOWMAP";
              PipelineGlobalBindings[PipelineGlobalBindings["SAMPLER_ENVIRONMENT"] = 5] = "SAMPLER_ENVIRONMENT";
              PipelineGlobalBindings[PipelineGlobalBindings["SAMPLER_SPOT_SHADOW_MAP"] = 6] = "SAMPLER_SPOT_SHADOW_MAP";
              PipelineGlobalBindings[PipelineGlobalBindings["SAMPLER_DIFFUSEMAP"] = 7] = "SAMPLER_DIFFUSEMAP";
              PipelineGlobalBindings[PipelineGlobalBindings["COUNT"] = 8] = "COUNT";
            })(PipelineGlobalBindings || (PipelineGlobalBindings = {}));
            const GLOBAL_UBO_COUNT = PipelineGlobalBindings.SAMPLER_SHADOWMAP;
            const GLOBAL_SAMPLER_COUNT = PipelineGlobalBindings.COUNT - GLOBAL_UBO_COUNT;
            let ModelLocalBindings; exports("M", ModelLocalBindings);
            (function (ModelLocalBindings) {
              ModelLocalBindings[ModelLocalBindings["UBO_LOCAL"] = 0] = "UBO_LOCAL";
              ModelLocalBindings[ModelLocalBindings["UBO_FORWARD_LIGHTS"] = 1] = "UBO_FORWARD_LIGHTS";
              ModelLocalBindings[ModelLocalBindings["UBO_SKINNING_ANIMATION"] = 2] = "UBO_SKINNING_ANIMATION";
              ModelLocalBindings[ModelLocalBindings["UBO_SKINNING_TEXTURE"] = 3] = "UBO_SKINNING_TEXTURE";
              ModelLocalBindings[ModelLocalBindings["UBO_MORPH"] = 4] = "UBO_MORPH";
              ModelLocalBindings[ModelLocalBindings["UBO_UI_LOCAL"] = 5] = "UBO_UI_LOCAL";
              ModelLocalBindings[ModelLocalBindings["UBO_SH"] = 6] = "UBO_SH";
              ModelLocalBindings[ModelLocalBindings["SAMPLER_JOINTS"] = 7] = "SAMPLER_JOINTS";
              ModelLocalBindings[ModelLocalBindings["SAMPLER_MORPH_POSITION"] = 8] = "SAMPLER_MORPH_POSITION";
              ModelLocalBindings[ModelLocalBindings["SAMPLER_MORPH_NORMAL"] = 9] = "SAMPLER_MORPH_NORMAL";
              ModelLocalBindings[ModelLocalBindings["SAMPLER_MORPH_TANGENT"] = 10] = "SAMPLER_MORPH_TANGENT";
              ModelLocalBindings[ModelLocalBindings["SAMPLER_LIGHTMAP"] = 11] = "SAMPLER_LIGHTMAP";
              ModelLocalBindings[ModelLocalBindings["SAMPLER_SPRITE"] = 12] = "SAMPLER_SPRITE";
              ModelLocalBindings[ModelLocalBindings["SAMPLER_REFLECTION_PROBE_CUBE"] = 13] = "SAMPLER_REFLECTION_PROBE_CUBE";
              ModelLocalBindings[ModelLocalBindings["SAMPLER_REFLECTION_PROBE_PLANAR"] = 14] = "SAMPLER_REFLECTION_PROBE_PLANAR";
              ModelLocalBindings[ModelLocalBindings["SAMPLER_REFLECTION_PROBE_DATA_MAP"] = 15] = "SAMPLER_REFLECTION_PROBE_DATA_MAP";
              ModelLocalBindings[ModelLocalBindings["COUNT"] = 16] = "COUNT";
            })(ModelLocalBindings || (exports("M", ModelLocalBindings = {})));
            const LOCAL_UBO_COUNT = ModelLocalBindings.SAMPLER_JOINTS;
            const LOCAL_SAMPLER_COUNT = ModelLocalBindings.COUNT - LOCAL_UBO_COUNT;
            const LOCAL_STORAGE_IMAGE_COUNT = ModelLocalBindings.COUNT - LOCAL_UBO_COUNT - LOCAL_SAMPLER_COUNT;
            let SetIndex; exports("S", SetIndex);
            (function (SetIndex) {
              SetIndex[SetIndex["GLOBAL"] = 0] = "GLOBAL";
              SetIndex[SetIndex["MATERIAL"] = 1] = "MATERIAL";
              SetIndex[SetIndex["LOCAL"] = 2] = "LOCAL";
              SetIndex[SetIndex["COUNT"] = 3] = "COUNT";
            })(SetIndex || (exports("S", SetIndex = {})));
            const bindingMappingInfo = exports("b", new BindingMappingInfo([GLOBAL_UBO_COUNT, 0, LOCAL_UBO_COUNT, 0], [GLOBAL_SAMPLER_COUNT, 0, LOCAL_SAMPLER_COUNT, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, LOCAL_STORAGE_IMAGE_COUNT, 0], [0, 0, 0, 0], [0, 2, 1, 3]));
            let UBOGlobalEnum;
            (function (UBOGlobalEnum) {
              UBOGlobalEnum[UBOGlobalEnum["TIME_OFFSET"] = 0] = "TIME_OFFSET";
              UBOGlobalEnum[UBOGlobalEnum["SCREEN_SIZE_OFFSET"] = 4] = "SCREEN_SIZE_OFFSET";
              UBOGlobalEnum[UBOGlobalEnum["NATIVE_SIZE_OFFSET"] = 8] = "NATIVE_SIZE_OFFSET";
              UBOGlobalEnum[UBOGlobalEnum["PROBE_INFO_OFFSET"] = 12] = "PROBE_INFO_OFFSET";
              UBOGlobalEnum[UBOGlobalEnum["DEBUG_VIEW_MODE_OFFSET"] = 16] = "DEBUG_VIEW_MODE_OFFSET";
              UBOGlobalEnum[UBOGlobalEnum["COUNT"] = 20] = "COUNT";
              UBOGlobalEnum[UBOGlobalEnum["SIZE"] = 80] = "SIZE";
            })(UBOGlobalEnum || (UBOGlobalEnum = {}));
            class UBOGlobal {}
            _class = UBOGlobal;
            UBOGlobal.TIME_OFFSET = UBOGlobalEnum.TIME_OFFSET;
            UBOGlobal.SCREEN_SIZE_OFFSET = UBOGlobalEnum.SCREEN_SIZE_OFFSET;
            UBOGlobal.NATIVE_SIZE_OFFSET = UBOGlobalEnum.NATIVE_SIZE_OFFSET;
            UBOGlobal.PROBE_INFO_OFFSET = UBOGlobalEnum.PROBE_INFO_OFFSET;
            UBOGlobal.DEBUG_VIEW_MODE_OFFSET = UBOGlobalEnum.DEBUG_VIEW_MODE_OFFSET;
            UBOGlobal.COUNT = UBOGlobalEnum.COUNT;
            UBOGlobal.SIZE = UBOGlobalEnum.SIZE;
            UBOGlobal.NAME = 'CCGlobal';
            UBOGlobal.BINDING = PipelineGlobalBindings.UBO_GLOBAL;
            UBOGlobal.DESCRIPTOR = new DescriptorSetLayoutBinding(_class.BINDING, DescriptorType.UNIFORM_BUFFER, 1, ShaderStageFlagBit.ALL);
            UBOGlobal.LAYOUT = new UniformBlock(SetIndex.GLOBAL, _class.BINDING, _class.NAME, [new Uniform('cc_time', Type.FLOAT4, 1), new Uniform('cc_screenSize', Type.FLOAT4, 1), new Uniform('cc_nativeSize', Type.FLOAT4, 1), new Uniform('cc_probeInfo', Type.FLOAT4, 1), new Uniform('cc_debug_view_mode', Type.FLOAT4, 1)], 1);
            globalDescriptorSetLayout.layouts[UBOGlobal.NAME] = UBOGlobal.LAYOUT;
            globalDescriptorSetLayout.bindings[UBOGlobal.BINDING] = UBOGlobal.DESCRIPTOR;
            let UBOCameraEnum;
            (function (UBOCameraEnum) {
              UBOCameraEnum[UBOCameraEnum["MAT_VIEW_OFFSET"] = 0] = "MAT_VIEW_OFFSET";
              UBOCameraEnum[UBOCameraEnum["MAT_VIEW_INV_OFFSET"] = 16] = "MAT_VIEW_INV_OFFSET";
              UBOCameraEnum[UBOCameraEnum["MAT_PROJ_OFFSET"] = 32] = "MAT_PROJ_OFFSET";
              UBOCameraEnum[UBOCameraEnum["MAT_PROJ_INV_OFFSET"] = 48] = "MAT_PROJ_INV_OFFSET";
              UBOCameraEnum[UBOCameraEnum["MAT_VIEW_PROJ_OFFSET"] = 64] = "MAT_VIEW_PROJ_OFFSET";
              UBOCameraEnum[UBOCameraEnum["MAT_VIEW_PROJ_INV_OFFSET"] = 80] = "MAT_VIEW_PROJ_INV_OFFSET";
              UBOCameraEnum[UBOCameraEnum["CAMERA_POS_OFFSET"] = 96] = "CAMERA_POS_OFFSET";
              UBOCameraEnum[UBOCameraEnum["SURFACE_TRANSFORM_OFFSET"] = 100] = "SURFACE_TRANSFORM_OFFSET";
              UBOCameraEnum[UBOCameraEnum["SCREEN_SCALE_OFFSET"] = 104] = "SCREEN_SCALE_OFFSET";
              UBOCameraEnum[UBOCameraEnum["EXPOSURE_OFFSET"] = 108] = "EXPOSURE_OFFSET";
              UBOCameraEnum[UBOCameraEnum["MAIN_LIT_DIR_OFFSET"] = 112] = "MAIN_LIT_DIR_OFFSET";
              UBOCameraEnum[UBOCameraEnum["MAIN_LIT_COLOR_OFFSET"] = 116] = "MAIN_LIT_COLOR_OFFSET";
              UBOCameraEnum[UBOCameraEnum["AMBIENT_SKY_OFFSET"] = 120] = "AMBIENT_SKY_OFFSET";
              UBOCameraEnum[UBOCameraEnum["AMBIENT_GROUND_OFFSET"] = 124] = "AMBIENT_GROUND_OFFSET";
              UBOCameraEnum[UBOCameraEnum["GLOBAL_FOG_COLOR_OFFSET"] = 128] = "GLOBAL_FOG_COLOR_OFFSET";
              UBOCameraEnum[UBOCameraEnum["GLOBAL_FOG_BASE_OFFSET"] = 132] = "GLOBAL_FOG_BASE_OFFSET";
              UBOCameraEnum[UBOCameraEnum["GLOBAL_FOG_ADD_OFFSET"] = 136] = "GLOBAL_FOG_ADD_OFFSET";
              UBOCameraEnum[UBOCameraEnum["NEAR_FAR_OFFSET"] = 140] = "NEAR_FAR_OFFSET";
              UBOCameraEnum[UBOCameraEnum["VIEW_PORT_OFFSET"] = 144] = "VIEW_PORT_OFFSET";
              UBOCameraEnum[UBOCameraEnum["COUNT"] = 148] = "COUNT";
              UBOCameraEnum[UBOCameraEnum["SIZE"] = 592] = "SIZE";
            })(UBOCameraEnum || (UBOCameraEnum = {}));
            class UBOCamera {}
            _class2 = UBOCamera;
            UBOCamera.MAT_VIEW_OFFSET = UBOCameraEnum.MAT_VIEW_OFFSET;
            UBOCamera.MAT_VIEW_INV_OFFSET = UBOCameraEnum.MAT_VIEW_INV_OFFSET;
            UBOCamera.MAT_PROJ_OFFSET = UBOCameraEnum.MAT_PROJ_OFFSET;
            UBOCamera.MAT_PROJ_INV_OFFSET = UBOCameraEnum.MAT_PROJ_INV_OFFSET;
            UBOCamera.MAT_VIEW_PROJ_OFFSET = UBOCameraEnum.MAT_VIEW_PROJ_OFFSET;
            UBOCamera.MAT_VIEW_PROJ_INV_OFFSET = UBOCameraEnum.MAT_VIEW_PROJ_INV_OFFSET;
            UBOCamera.CAMERA_POS_OFFSET = UBOCameraEnum.CAMERA_POS_OFFSET;
            UBOCamera.SURFACE_TRANSFORM_OFFSET = UBOCameraEnum.SURFACE_TRANSFORM_OFFSET;
            UBOCamera.SCREEN_SCALE_OFFSET = UBOCameraEnum.SCREEN_SCALE_OFFSET;
            UBOCamera.EXPOSURE_OFFSET = UBOCameraEnum.EXPOSURE_OFFSET;
            UBOCamera.MAIN_LIT_DIR_OFFSET = UBOCameraEnum.MAIN_LIT_DIR_OFFSET;
            UBOCamera.MAIN_LIT_COLOR_OFFSET = UBOCameraEnum.MAIN_LIT_COLOR_OFFSET;
            UBOCamera.AMBIENT_SKY_OFFSET = UBOCameraEnum.AMBIENT_SKY_OFFSET;
            UBOCamera.AMBIENT_GROUND_OFFSET = UBOCameraEnum.AMBIENT_GROUND_OFFSET;
            UBOCamera.GLOBAL_FOG_COLOR_OFFSET = UBOCameraEnum.GLOBAL_FOG_COLOR_OFFSET;
            UBOCamera.GLOBAL_FOG_BASE_OFFSET = UBOCameraEnum.GLOBAL_FOG_BASE_OFFSET;
            UBOCamera.GLOBAL_FOG_ADD_OFFSET = UBOCameraEnum.GLOBAL_FOG_ADD_OFFSET;
            UBOCamera.NEAR_FAR_OFFSET = UBOCameraEnum.NEAR_FAR_OFFSET;
            UBOCamera.VIEW_PORT_OFFSET = UBOCameraEnum.VIEW_PORT_OFFSET;
            UBOCamera.COUNT = UBOCameraEnum.COUNT;
            UBOCamera.SIZE = UBOCameraEnum.SIZE;
            UBOCamera.NAME = 'CCCamera';
            UBOCamera.BINDING = PipelineGlobalBindings.UBO_CAMERA;
            UBOCamera.DESCRIPTOR = new DescriptorSetLayoutBinding(_class2.BINDING, DescriptorType.UNIFORM_BUFFER, 1, ShaderStageFlagBit.ALL);
            UBOCamera.LAYOUT = new UniformBlock(SetIndex.GLOBAL, _class2.BINDING, _class2.NAME, [new Uniform('cc_matView', Type.MAT4, 1), new Uniform('cc_matViewInv', Type.MAT4, 1), new Uniform('cc_matProj', Type.MAT4, 1), new Uniform('cc_matProjInv', Type.MAT4, 1), new Uniform('cc_matViewProj', Type.MAT4, 1), new Uniform('cc_matViewProjInv', Type.MAT4, 1), new Uniform('cc_cameraPos', Type.FLOAT4, 1), new Uniform('cc_surfaceTransform', Type.FLOAT4, 1), new Uniform('cc_screenScale', Type.FLOAT4, 1), new Uniform('cc_exposure', Type.FLOAT4, 1), new Uniform('cc_mainLitDir', Type.FLOAT4, 1), new Uniform('cc_mainLitColor', Type.FLOAT4, 1), new Uniform('cc_ambientSky', Type.FLOAT4, 1), new Uniform('cc_ambientGround', Type.FLOAT4, 1), new Uniform('cc_fogColor', Type.FLOAT4, 1), new Uniform('cc_fogBase', Type.FLOAT4, 1), new Uniform('cc_fogAdd', Type.FLOAT4, 1), new Uniform('cc_nearFar', Type.FLOAT4, 1), new Uniform('cc_viewPort', Type.FLOAT4, 1)], 1);
            globalDescriptorSetLayout.layouts[UBOCamera.NAME] = UBOCamera.LAYOUT;
            globalDescriptorSetLayout.bindings[UBOCamera.BINDING] = UBOCamera.DESCRIPTOR;
            let UBOShadowEnum;
            (function (UBOShadowEnum) {
              UBOShadowEnum[UBOShadowEnum["MAT_LIGHT_VIEW_OFFSET"] = 0] = "MAT_LIGHT_VIEW_OFFSET";
              UBOShadowEnum[UBOShadowEnum["MAT_LIGHT_VIEW_PROJ_OFFSET"] = 16] = "MAT_LIGHT_VIEW_PROJ_OFFSET";
              UBOShadowEnum[UBOShadowEnum["SHADOW_INV_PROJ_DEPTH_INFO_OFFSET"] = 32] = "SHADOW_INV_PROJ_DEPTH_INFO_OFFSET";
              UBOShadowEnum[UBOShadowEnum["SHADOW_PROJ_DEPTH_INFO_OFFSET"] = 36] = "SHADOW_PROJ_DEPTH_INFO_OFFSET";
              UBOShadowEnum[UBOShadowEnum["SHADOW_PROJ_INFO_OFFSET"] = 40] = "SHADOW_PROJ_INFO_OFFSET";
              UBOShadowEnum[UBOShadowEnum["SHADOW_NEAR_FAR_LINEAR_SATURATION_INFO_OFFSET"] = 44] = "SHADOW_NEAR_FAR_LINEAR_SATURATION_INFO_OFFSET";
              UBOShadowEnum[UBOShadowEnum["SHADOW_WIDTH_HEIGHT_PCF_BIAS_INFO_OFFSET"] = 48] = "SHADOW_WIDTH_HEIGHT_PCF_BIAS_INFO_OFFSET";
              UBOShadowEnum[UBOShadowEnum["SHADOW_LIGHT_PACKING_NBIAS_NULL_INFO_OFFSET"] = 52] = "SHADOW_LIGHT_PACKING_NBIAS_NULL_INFO_OFFSET";
              UBOShadowEnum[UBOShadowEnum["SHADOW_COLOR_OFFSET"] = 56] = "SHADOW_COLOR_OFFSET";
              UBOShadowEnum[UBOShadowEnum["PLANAR_NORMAL_DISTANCE_INFO_OFFSET"] = 60] = "PLANAR_NORMAL_DISTANCE_INFO_OFFSET";
              UBOShadowEnum[UBOShadowEnum["COUNT"] = 64] = "COUNT";
              UBOShadowEnum[UBOShadowEnum["SIZE"] = 256] = "SIZE";
            })(UBOShadowEnum || (UBOShadowEnum = {}));
            class UBOShadow {}
            _class3 = UBOShadow;
            UBOShadow.MAT_LIGHT_VIEW_OFFSET = UBOShadowEnum.MAT_LIGHT_VIEW_OFFSET;
            UBOShadow.MAT_LIGHT_VIEW_PROJ_OFFSET = UBOShadowEnum.MAT_LIGHT_VIEW_PROJ_OFFSET;
            UBOShadow.SHADOW_INV_PROJ_DEPTH_INFO_OFFSET = UBOShadowEnum.SHADOW_INV_PROJ_DEPTH_INFO_OFFSET;
            UBOShadow.SHADOW_PROJ_DEPTH_INFO_OFFSET = UBOShadowEnum.SHADOW_PROJ_DEPTH_INFO_OFFSET;
            UBOShadow.SHADOW_PROJ_INFO_OFFSET = UBOShadowEnum.SHADOW_PROJ_INFO_OFFSET;
            UBOShadow.SHADOW_NEAR_FAR_LINEAR_SATURATION_INFO_OFFSET = UBOShadowEnum.SHADOW_NEAR_FAR_LINEAR_SATURATION_INFO_OFFSET;
            UBOShadow.SHADOW_WIDTH_HEIGHT_PCF_BIAS_INFO_OFFSET = UBOShadowEnum.SHADOW_WIDTH_HEIGHT_PCF_BIAS_INFO_OFFSET;
            UBOShadow.SHADOW_LIGHT_PACKING_NBIAS_NULL_INFO_OFFSET = UBOShadowEnum.SHADOW_LIGHT_PACKING_NBIAS_NULL_INFO_OFFSET;
            UBOShadow.SHADOW_COLOR_OFFSET = UBOShadowEnum.SHADOW_COLOR_OFFSET;
            UBOShadow.PLANAR_NORMAL_DISTANCE_INFO_OFFSET = UBOShadowEnum.PLANAR_NORMAL_DISTANCE_INFO_OFFSET;
            UBOShadow.COUNT = UBOShadowEnum.COUNT;
            UBOShadow.SIZE = UBOShadowEnum.SIZE;
            UBOShadow.NAME = 'CCShadow';
            UBOShadow.BINDING = PipelineGlobalBindings.UBO_SHADOW;
            UBOShadow.DESCRIPTOR = new DescriptorSetLayoutBinding(_class3.BINDING, DescriptorType.UNIFORM_BUFFER, 1, ShaderStageFlagBit.ALL);
            UBOShadow.LAYOUT = new UniformBlock(SetIndex.GLOBAL, _class3.BINDING, _class3.NAME, [new Uniform('cc_matLightView', Type.MAT4, 1), new Uniform('cc_matLightViewProj', Type.MAT4, 1), new Uniform('cc_shadowInvProjDepthInfo', Type.FLOAT4, 1), new Uniform('cc_shadowProjDepthInfo', Type.FLOAT4, 1), new Uniform('cc_shadowProjInfo', Type.FLOAT4, 1), new Uniform('cc_shadowNFLSInfo', Type.FLOAT4, 1), new Uniform('cc_shadowWHPBInfo', Type.FLOAT4, 1), new Uniform('cc_shadowLPNNInfo', Type.FLOAT4, 1), new Uniform('cc_shadowColor', Type.FLOAT4, 1), new Uniform('cc_planarNDInfo', Type.FLOAT4, 1)], 1);
            globalDescriptorSetLayout.layouts[UBOShadow.NAME] = UBOShadow.LAYOUT;
            globalDescriptorSetLayout.bindings[UBOShadow.BINDING] = UBOShadow.DESCRIPTOR;
            let UBOCSMEnum;
            (function (UBOCSMEnum) {
              UBOCSMEnum[UBOCSMEnum["CSM_LEVEL_COUNT"] = 4] = "CSM_LEVEL_COUNT";
              UBOCSMEnum[UBOCSMEnum["CSM_VIEW_DIR_0_OFFSET"] = 0] = "CSM_VIEW_DIR_0_OFFSET";
              UBOCSMEnum[UBOCSMEnum["CSM_VIEW_DIR_1_OFFSET"] = 16] = "CSM_VIEW_DIR_1_OFFSET";
              UBOCSMEnum[UBOCSMEnum["CSM_VIEW_DIR_2_OFFSET"] = 32] = "CSM_VIEW_DIR_2_OFFSET";
              UBOCSMEnum[UBOCSMEnum["CSM_ATLAS_OFFSET"] = 48] = "CSM_ATLAS_OFFSET";
              UBOCSMEnum[UBOCSMEnum["MAT_CSM_VIEW_PROJ_OFFSET"] = 64] = "MAT_CSM_VIEW_PROJ_OFFSET";
              UBOCSMEnum[UBOCSMEnum["CSM_PROJ_DEPTH_INFO_OFFSET"] = 128] = "CSM_PROJ_DEPTH_INFO_OFFSET";
              UBOCSMEnum[UBOCSMEnum["CSM_PROJ_INFO_OFFSET"] = 144] = "CSM_PROJ_INFO_OFFSET";
              UBOCSMEnum[UBOCSMEnum["CSM_SPLITS_INFO_OFFSET"] = 160] = "CSM_SPLITS_INFO_OFFSET";
              UBOCSMEnum[UBOCSMEnum["COUNT"] = 164] = "COUNT";
              UBOCSMEnum[UBOCSMEnum["SIZE"] = 656] = "SIZE";
            })(UBOCSMEnum || (UBOCSMEnum = {}));
            class UBOCSM {}
            _class4 = UBOCSM;
            UBOCSM.CSM_LEVEL_COUNT = UBOCSMEnum.CSM_LEVEL_COUNT;
            UBOCSM.CSM_VIEW_DIR_0_OFFSET = UBOCSMEnum.CSM_VIEW_DIR_0_OFFSET;
            UBOCSM.CSM_VIEW_DIR_1_OFFSET = UBOCSMEnum.CSM_VIEW_DIR_1_OFFSET;
            UBOCSM.CSM_VIEW_DIR_2_OFFSET = UBOCSMEnum.CSM_VIEW_DIR_2_OFFSET;
            UBOCSM.CSM_ATLAS_OFFSET = UBOCSMEnum.CSM_ATLAS_OFFSET;
            UBOCSM.MAT_CSM_VIEW_PROJ_OFFSET = UBOCSMEnum.MAT_CSM_VIEW_PROJ_OFFSET;
            UBOCSM.CSM_PROJ_DEPTH_INFO_OFFSET = UBOCSMEnum.CSM_PROJ_DEPTH_INFO_OFFSET;
            UBOCSM.CSM_PROJ_INFO_OFFSET = UBOCSMEnum.CSM_PROJ_INFO_OFFSET;
            UBOCSM.CSM_SPLITS_INFO_OFFSET = UBOCSMEnum.CSM_SPLITS_INFO_OFFSET;
            UBOCSM.COUNT = UBOCSMEnum.COUNT;
            UBOCSM.SIZE = UBOCSMEnum.SIZE;
            UBOCSM.NAME = 'CCCSM';
            UBOCSM.BINDING = PipelineGlobalBindings.UBO_CSM;
            UBOCSM.DESCRIPTOR = new DescriptorSetLayoutBinding(_class4.BINDING, DescriptorType.UNIFORM_BUFFER, 1, ShaderStageFlagBit.FRAGMENT);
            UBOCSM.LAYOUT = new UniformBlock(SetIndex.GLOBAL, _class4.BINDING, _class4.NAME, [new Uniform('cc_csmViewDir0', Type.FLOAT4, _class4.CSM_LEVEL_COUNT), new Uniform('cc_csmViewDir1', Type.FLOAT4, _class4.CSM_LEVEL_COUNT), new Uniform('cc_csmViewDir2', Type.FLOAT4, _class4.CSM_LEVEL_COUNT), new Uniform('cc_csmAtlas', Type.FLOAT4, _class4.CSM_LEVEL_COUNT), new Uniform('cc_matCSMViewProj', Type.MAT4, _class4.CSM_LEVEL_COUNT), new Uniform('cc_csmProjDepthInfo', Type.FLOAT4, _class4.CSM_LEVEL_COUNT), new Uniform('cc_csmProjInfo', Type.FLOAT4, _class4.CSM_LEVEL_COUNT), new Uniform('cc_csmSplitsInfo', Type.FLOAT4, 1)], 1);
            globalDescriptorSetLayout.layouts[UBOCSM.NAME] = UBOCSM.LAYOUT;
            globalDescriptorSetLayout.bindings[UBOCSM.BINDING] = UBOCSM.DESCRIPTOR;
            const UNIFORM_SHADOWMAP_NAME = 'cc_shadowMap';
            const UNIFORM_SHADOWMAP_BINDING = PipelineGlobalBindings.SAMPLER_SHADOWMAP;
            const UNIFORM_SHADOWMAP_DESCRIPTOR = new DescriptorSetLayoutBinding(UNIFORM_SHADOWMAP_BINDING, DescriptorType.SAMPLER_TEXTURE, 1, ShaderStageFlagBit.FRAGMENT);
            const UNIFORM_SHADOWMAP_LAYOUT = new UniformSamplerTexture(SetIndex.GLOBAL, UNIFORM_SHADOWMAP_BINDING, UNIFORM_SHADOWMAP_NAME, Type.SAMPLER2D, 1);
            globalDescriptorSetLayout.layouts[UNIFORM_SHADOWMAP_NAME] = UNIFORM_SHADOWMAP_LAYOUT;
            globalDescriptorSetLayout.bindings[UNIFORM_SHADOWMAP_BINDING] = UNIFORM_SHADOWMAP_DESCRIPTOR;
            const UNIFORM_ENVIRONMENT_NAME = 'cc_environment';
            const UNIFORM_ENVIRONMENT_BINDING = PipelineGlobalBindings.SAMPLER_ENVIRONMENT;
            const UNIFORM_ENVIRONMENT_DESCRIPTOR = new DescriptorSetLayoutBinding(UNIFORM_ENVIRONMENT_BINDING, DescriptorType.SAMPLER_TEXTURE, 1, ShaderStageFlagBit.FRAGMENT);
            const UNIFORM_ENVIRONMENT_LAYOUT = new UniformSamplerTexture(SetIndex.GLOBAL, UNIFORM_ENVIRONMENT_BINDING, UNIFORM_ENVIRONMENT_NAME, Type.SAMPLER_CUBE, 1);
            globalDescriptorSetLayout.layouts[UNIFORM_ENVIRONMENT_NAME] = UNIFORM_ENVIRONMENT_LAYOUT;
            globalDescriptorSetLayout.bindings[UNIFORM_ENVIRONMENT_BINDING] = UNIFORM_ENVIRONMENT_DESCRIPTOR;
            const UNIFORM_DIFFUSEMAP_NAME = 'cc_diffuseMap';
            const UNIFORM_DIFFUSEMAP_BINDING = PipelineGlobalBindings.SAMPLER_DIFFUSEMAP;
            const UNIFORM_DIFFUSEMAP_DESCRIPTOR = new DescriptorSetLayoutBinding(UNIFORM_DIFFUSEMAP_BINDING, DescriptorType.SAMPLER_TEXTURE, 1, ShaderStageFlagBit.FRAGMENT);
            const UNIFORM_DIFFUSEMAP_LAYOUT = new UniformSamplerTexture(SetIndex.GLOBAL, UNIFORM_DIFFUSEMAP_BINDING, UNIFORM_DIFFUSEMAP_NAME, Type.SAMPLER_CUBE, 1);
            globalDescriptorSetLayout.layouts[UNIFORM_DIFFUSEMAP_NAME] = UNIFORM_DIFFUSEMAP_LAYOUT;
            globalDescriptorSetLayout.bindings[UNIFORM_DIFFUSEMAP_BINDING] = UNIFORM_DIFFUSEMAP_DESCRIPTOR;
            const UNIFORM_SPOT_SHADOW_MAP_TEXTURE_NAME = 'cc_spotShadowMap';
            const UNIFORM_SPOT_SHADOW_MAP_TEXTURE_BINDING = PipelineGlobalBindings.SAMPLER_SPOT_SHADOW_MAP;
            const UNIFORM_SPOT_SHADOW_MAP_TEXTURE_DESCRIPTOR = new DescriptorSetLayoutBinding(UNIFORM_SPOT_SHADOW_MAP_TEXTURE_BINDING, DescriptorType.SAMPLER_TEXTURE, 1, ShaderStageFlagBit.FRAGMENT);
            const UNIFORM_SPOT_SHADOW_MAP_TEXTURE_LAYOUT = new UniformSamplerTexture(SetIndex.GLOBAL, UNIFORM_SPOT_SHADOW_MAP_TEXTURE_BINDING, UNIFORM_SPOT_SHADOW_MAP_TEXTURE_NAME, Type.SAMPLER2D, 1);
            globalDescriptorSetLayout.layouts[UNIFORM_SPOT_SHADOW_MAP_TEXTURE_NAME] = UNIFORM_SPOT_SHADOW_MAP_TEXTURE_LAYOUT;
            globalDescriptorSetLayout.bindings[UNIFORM_SPOT_SHADOW_MAP_TEXTURE_BINDING] = UNIFORM_SPOT_SHADOW_MAP_TEXTURE_DESCRIPTOR;
            let UBOLocalEnum; exports("U", UBOLocalEnum);
            (function (UBOLocalEnum) {
              UBOLocalEnum[UBOLocalEnum["MAT_WORLD_OFFSET"] = 0] = "MAT_WORLD_OFFSET";
              UBOLocalEnum[UBOLocalEnum["MAT_WORLD_IT_OFFSET"] = 16] = "MAT_WORLD_IT_OFFSET";
              UBOLocalEnum[UBOLocalEnum["LIGHTINGMAP_UVPARAM"] = 32] = "LIGHTINGMAP_UVPARAM";
              UBOLocalEnum[UBOLocalEnum["LOCAL_SHADOW_BIAS"] = 36] = "LOCAL_SHADOW_BIAS";
              UBOLocalEnum[UBOLocalEnum["REFLECTION_PROBE_DATA1"] = 40] = "REFLECTION_PROBE_DATA1";
              UBOLocalEnum[UBOLocalEnum["REFLECTION_PROBE_DATA2"] = 44] = "REFLECTION_PROBE_DATA2";
              UBOLocalEnum[UBOLocalEnum["REFLECTION_PROBE_BLEND_DATA1"] = 48] = "REFLECTION_PROBE_BLEND_DATA1";
              UBOLocalEnum[UBOLocalEnum["REFLECTION_PROBE_BLEND_DATA2"] = 52] = "REFLECTION_PROBE_BLEND_DATA2";
              UBOLocalEnum[UBOLocalEnum["COUNT"] = 56] = "COUNT";
              UBOLocalEnum[UBOLocalEnum["SIZE"] = 224] = "SIZE";
              UBOLocalEnum[UBOLocalEnum["BINDING"] = ModelLocalBindings.UBO_LOCAL] = "BINDING";
            })(UBOLocalEnum || (exports("U", UBOLocalEnum = {})));
            class UBOLocal {}
            _class5 = UBOLocal;
            UBOLocal.MAT_WORLD_OFFSET = UBOLocalEnum.MAT_WORLD_OFFSET;
            UBOLocal.MAT_WORLD_IT_OFFSET = UBOLocalEnum.MAT_WORLD_IT_OFFSET;
            UBOLocal.LIGHTINGMAP_UVPARAM = UBOLocalEnum.LIGHTINGMAP_UVPARAM;
            UBOLocal.LOCAL_SHADOW_BIAS = UBOLocalEnum.LOCAL_SHADOW_BIAS;
            UBOLocal.REFLECTION_PROBE_DATA1 = UBOLocalEnum.REFLECTION_PROBE_DATA1;
            UBOLocal.REFLECTION_PROBE_DATA2 = UBOLocalEnum.REFLECTION_PROBE_DATA2;
            UBOLocal.REFLECTION_PROBE_BLEND_DATA1 = UBOLocalEnum.REFLECTION_PROBE_BLEND_DATA1;
            UBOLocal.REFLECTION_PROBE_BLEND_DATA2 = UBOLocalEnum.REFLECTION_PROBE_BLEND_DATA2;
            UBOLocal.COUNT = UBOLocalEnum.COUNT;
            UBOLocal.SIZE = UBOLocalEnum.SIZE;
            UBOLocal.NAME = 'CCLocal';
            UBOLocal.BINDING = UBOLocalEnum.BINDING;
            UBOLocal.DESCRIPTOR = new DescriptorSetLayoutBinding(UBOLocalEnum.BINDING, DescriptorType.UNIFORM_BUFFER, 1, ShaderStageFlagBit.VERTEX | ShaderStageFlagBit.FRAGMENT | ShaderStageFlagBit.COMPUTE, MemoryAccessBit.READ_ONLY, ViewDimension.BUFFER);
            UBOLocal.LAYOUT = new UniformBlock(SetIndex.LOCAL, UBOLocalEnum.BINDING, _class5.NAME, [new Uniform('cc_matWorld', Type.MAT4, 1), new Uniform('cc_matWorldIT', Type.MAT4, 1), new Uniform('cc_lightingMapUVParam', Type.FLOAT4, 1), new Uniform('cc_localShadowBias', Type.FLOAT4, 1), new Uniform('cc_reflectionProbeData1', Type.FLOAT4, 1), new Uniform('cc_reflectionProbeData2', Type.FLOAT4, 1), new Uniform('cc_reflectionProbeBlendData1', Type.FLOAT4, 1), new Uniform('cc_reflectionProbeBlendData2', Type.FLOAT4, 1)], 1);
            localDescriptorSetLayout.layouts[UBOLocal.NAME] = UBOLocal.LAYOUT;
            localDescriptorSetLayout.bindings[UBOLocalEnum.BINDING] = UBOLocal.DESCRIPTOR;
            class UBOWorldBound {}
            _class6 = UBOWorldBound;
            UBOWorldBound.WORLD_BOUND_CENTER = 0;
            UBOWorldBound.WORLD_BOUND_HALF_EXTENTS = _class6.WORLD_BOUND_CENTER + 4;
            UBOWorldBound.COUNT = _class6.WORLD_BOUND_HALF_EXTENTS + 4;
            UBOWorldBound.SIZE = _class6.COUNT * 4;
            UBOWorldBound.NAME = 'CCWorldBound';
            UBOWorldBound.BINDING = ModelLocalBindings.UBO_LOCAL;
            UBOWorldBound.DESCRIPTOR = new DescriptorSetLayoutBinding(_class6.BINDING, DescriptorType.UNIFORM_BUFFER, 1, ShaderStageFlagBit.VERTEX | ShaderStageFlagBit.COMPUTE, MemoryAccessBit.READ_ONLY, ViewDimension.BUFFER);
            UBOWorldBound.LAYOUT = new UniformBlock(SetIndex.LOCAL, _class6.BINDING, _class6.NAME, [new Uniform('cc_worldBoundCenter', Type.FLOAT4, 1), new Uniform('cc_worldBoundHalfExtents', Type.FLOAT4, 1)], 1);
            localDescriptorSetLayout.layouts[UBOWorldBound.NAME] = UBOWorldBound.LAYOUT;
            localDescriptorSetLayout.bindings[UBOWorldBound.BINDING] = UBOWorldBound.DESCRIPTOR;
            const INST_MAT_WORLD = 'a_matWorld0';
            const INST_SH = 'a_sh_linear_const_r';
            class UBOLocalBatched {}
            _class7 = UBOLocalBatched;
            UBOLocalBatched.BATCHING_COUNT = 10;
            UBOLocalBatched.MAT_WORLDS_OFFSET = 0;
            UBOLocalBatched.COUNT = 16 * _class7.BATCHING_COUNT;
            UBOLocalBatched.SIZE = _class7.COUNT * 4;
            UBOLocalBatched.NAME = 'CCLocalBatched';
            UBOLocalBatched.BINDING = ModelLocalBindings.UBO_LOCAL;
            UBOLocalBatched.DESCRIPTOR = new DescriptorSetLayoutBinding(_class7.BINDING, DescriptorType.UNIFORM_BUFFER, 1, ShaderStageFlagBit.VERTEX | ShaderStageFlagBit.COMPUTE, MemoryAccessBit.READ_ONLY, ViewDimension.BUFFER);
            UBOLocalBatched.LAYOUT = new UniformBlock(SetIndex.LOCAL, _class7.BINDING, _class7.NAME, [new Uniform('cc_matWorlds', Type.MAT4, _class7.BATCHING_COUNT)], 1);
            localDescriptorSetLayout.layouts[UBOLocalBatched.NAME] = UBOLocalBatched.LAYOUT;
            localDescriptorSetLayout.bindings[UBOLocalBatched.BINDING] = UBOLocalBatched.DESCRIPTOR;
            let UBOForwardLightEnum;
            (function (UBOForwardLightEnum) {
              UBOForwardLightEnum[UBOForwardLightEnum["LIGHTS_PER_PASS"] = 1] = "LIGHTS_PER_PASS";
              UBOForwardLightEnum[UBOForwardLightEnum["LIGHT_POS_OFFSET"] = 0] = "LIGHT_POS_OFFSET";
              UBOForwardLightEnum[UBOForwardLightEnum["LIGHT_COLOR_OFFSET"] = 4] = "LIGHT_COLOR_OFFSET";
              UBOForwardLightEnum[UBOForwardLightEnum["LIGHT_SIZE_RANGE_ANGLE_OFFSET"] = 8] = "LIGHT_SIZE_RANGE_ANGLE_OFFSET";
              UBOForwardLightEnum[UBOForwardLightEnum["LIGHT_DIR_OFFSET"] = 12] = "LIGHT_DIR_OFFSET";
              UBOForwardLightEnum[UBOForwardLightEnum["LIGHT_BOUNDING_SIZE_VS_OFFSET"] = 16] = "LIGHT_BOUNDING_SIZE_VS_OFFSET";
              UBOForwardLightEnum[UBOForwardLightEnum["COUNT"] = 20] = "COUNT";
              UBOForwardLightEnum[UBOForwardLightEnum["SIZE"] = 80] = "SIZE";
            })(UBOForwardLightEnum || (UBOForwardLightEnum = {}));
            class UBOForwardLight {}
            _class8 = UBOForwardLight;
            UBOForwardLight.LIGHTS_PER_PASS = UBOForwardLightEnum.LIGHTS_PER_PASS;
            UBOForwardLight.LIGHT_POS_OFFSET = UBOForwardLightEnum.LIGHT_POS_OFFSET;
            UBOForwardLight.LIGHT_COLOR_OFFSET = UBOForwardLightEnum.LIGHT_COLOR_OFFSET;
            UBOForwardLight.LIGHT_SIZE_RANGE_ANGLE_OFFSET = UBOForwardLightEnum.LIGHT_SIZE_RANGE_ANGLE_OFFSET;
            UBOForwardLight.LIGHT_DIR_OFFSET = UBOForwardLightEnum.LIGHT_DIR_OFFSET;
            UBOForwardLight.LIGHT_BOUNDING_SIZE_VS_OFFSET = UBOForwardLightEnum.LIGHT_BOUNDING_SIZE_VS_OFFSET;
            UBOForwardLight.COUNT = UBOForwardLightEnum.COUNT;
            UBOForwardLight.SIZE = UBOForwardLightEnum.SIZE;
            UBOForwardLight.NAME = 'CCForwardLight';
            UBOForwardLight.BINDING = ModelLocalBindings.UBO_FORWARD_LIGHTS;
            UBOForwardLight.DESCRIPTOR = new DescriptorSetLayoutBinding(_class8.BINDING, DescriptorType.DYNAMIC_UNIFORM_BUFFER, 1, ShaderStageFlagBit.FRAGMENT, MemoryAccessBit.READ_ONLY, ViewDimension.BUFFER);
            UBOForwardLight.LAYOUT = new UniformBlock(SetIndex.LOCAL, _class8.BINDING, _class8.NAME, [new Uniform('cc_lightPos', Type.FLOAT4, UBOForwardLightEnum.LIGHTS_PER_PASS), new Uniform('cc_lightColor', Type.FLOAT4, UBOForwardLightEnum.LIGHTS_PER_PASS), new Uniform('cc_lightSizeRangeAngle', Type.FLOAT4, UBOForwardLightEnum.LIGHTS_PER_PASS), new Uniform('cc_lightDir', Type.FLOAT4, UBOForwardLightEnum.LIGHTS_PER_PASS), new Uniform('cc_lightBoundingSizeVS', Type.FLOAT4, UBOForwardLightEnum.LIGHTS_PER_PASS)], 1);
            localDescriptorSetLayout.layouts[UBOForwardLight.NAME] = UBOForwardLight.LAYOUT;
            localDescriptorSetLayout.bindings[UBOForwardLight.BINDING] = UBOForwardLight.DESCRIPTOR;
            class UBODeferredLight {}
            UBODeferredLight.LIGHTS_PER_PASS = 10;
            const JOINT_UNIFORM_CAPACITY = 30;
            class UBOSkinningTexture {}
            _class10 = UBOSkinningTexture;
            UBOSkinningTexture.JOINTS_TEXTURE_INFO_OFFSET = 0;
            UBOSkinningTexture.COUNT = _class10.JOINTS_TEXTURE_INFO_OFFSET + 4;
            UBOSkinningTexture.SIZE = _class10.COUNT * 4;
            UBOSkinningTexture.NAME = 'CCSkinningTexture';
            UBOSkinningTexture.BINDING = ModelLocalBindings.UBO_SKINNING_TEXTURE;
            UBOSkinningTexture.DESCRIPTOR = new DescriptorSetLayoutBinding(_class10.BINDING, DescriptorType.UNIFORM_BUFFER, 1, ShaderStageFlagBit.VERTEX, MemoryAccessBit.READ_ONLY, ViewDimension.BUFFER);
            UBOSkinningTexture.LAYOUT = new UniformBlock(SetIndex.LOCAL, _class10.BINDING, _class10.NAME, [new Uniform('cc_jointTextureInfo', Type.FLOAT4, 1)], 1);
            localDescriptorSetLayout.layouts[UBOSkinningTexture.NAME] = UBOSkinningTexture.LAYOUT;
            localDescriptorSetLayout.bindings[UBOSkinningTexture.BINDING] = UBOSkinningTexture.DESCRIPTOR;
            class UBOSkinningAnimation {} exports("a", UBOSkinningAnimation);
            _class11 = UBOSkinningAnimation;
            UBOSkinningAnimation.JOINTS_ANIM_INFO_OFFSET = 0;
            UBOSkinningAnimation.COUNT = _class11.JOINTS_ANIM_INFO_OFFSET + 4;
            UBOSkinningAnimation.SIZE = _class11.COUNT * 4;
            UBOSkinningAnimation.NAME = 'CCSkinningAnimation';
            UBOSkinningAnimation.BINDING = ModelLocalBindings.UBO_SKINNING_ANIMATION;
            UBOSkinningAnimation.DESCRIPTOR = new DescriptorSetLayoutBinding(_class11.BINDING, DescriptorType.UNIFORM_BUFFER, 1, ShaderStageFlagBit.VERTEX, MemoryAccessBit.READ_ONLY, ViewDimension.BUFFER);
            UBOSkinningAnimation.LAYOUT = new UniformBlock(SetIndex.LOCAL, _class11.BINDING, _class11.NAME, [new Uniform('cc_jointAnimInfo', Type.FLOAT4, 1)], 1);
            localDescriptorSetLayout.layouts[UBOSkinningAnimation.NAME] = UBOSkinningAnimation.LAYOUT;
            localDescriptorSetLayout.bindings[UBOSkinningAnimation.BINDING] = UBOSkinningAnimation.DESCRIPTOR;
            const INST_JOINT_ANIM_INFO = 'a_jointAnimInfo';
            class UBOSkinning {
              static get JOINT_UNIFORM_CAPACITY() {
                return UBOSkinning._jointUniformCapacity;
              }
              static get COUNT() {
                return UBOSkinning._count;
              }
              static get SIZE() {
                return UBOSkinning._size;
              }
              static initLayout(capacity) {
                UBOSkinning._jointUniformCapacity = capacity;
                UBOSkinning._count = capacity * 12;
                UBOSkinning._size = UBOSkinning._count * 4;
                UBOSkinning.LAYOUT.members[0].count = capacity * 3;
              }
            }
            _class12 = UBOSkinning;
            UBOSkinning._jointUniformCapacity = 0;
            UBOSkinning._count = 0;
            UBOSkinning._size = 0;
            UBOSkinning.NAME = 'CCSkinning';
            UBOSkinning.BINDING = ModelLocalBindings.UBO_SKINNING_TEXTURE;
            UBOSkinning.DESCRIPTOR = new DescriptorSetLayoutBinding(_class12.BINDING, DescriptorType.UNIFORM_BUFFER, 1, ShaderStageFlagBit.VERTEX, MemoryAccessBit.READ_ONLY, ViewDimension.BUFFER);
            UBOSkinning.LAYOUT = new UniformBlock(SetIndex.LOCAL, _class12.BINDING, _class12.NAME, [new Uniform('cc_joints', Type.FLOAT4, 1)], 1);
            function localDescriptorSetLayout_ResizeMaxJoints(maxCount) {
              UBOSkinning.initLayout(maxCount);
              localDescriptorSetLayout.layouts[UBOSkinning.NAME] = UBOSkinning.LAYOUT;
              localDescriptorSetLayout.bindings[UBOSkinning.BINDING] = UBOSkinning.DESCRIPTOR;
            }
            let UBOMorphEnum;
            (function (UBOMorphEnum) {
              UBOMorphEnum[UBOMorphEnum["MAX_MORPH_TARGET_COUNT"] = 60] = "MAX_MORPH_TARGET_COUNT";
              UBOMorphEnum[UBOMorphEnum["OFFSET_OF_WEIGHTS"] = 0] = "OFFSET_OF_WEIGHTS";
              UBOMorphEnum[UBOMorphEnum["OFFSET_OF_DISPLACEMENT_TEXTURE_WIDTH"] = 240] = "OFFSET_OF_DISPLACEMENT_TEXTURE_WIDTH";
              UBOMorphEnum[UBOMorphEnum["OFFSET_OF_DISPLACEMENT_TEXTURE_HEIGHT"] = 244] = "OFFSET_OF_DISPLACEMENT_TEXTURE_HEIGHT";
              UBOMorphEnum[UBOMorphEnum["OFFSET_OF_VERTICES_COUNT"] = 248] = "OFFSET_OF_VERTICES_COUNT";
              UBOMorphEnum[UBOMorphEnum["COUNT_BASE_4_BYTES"] = 64] = "COUNT_BASE_4_BYTES";
              UBOMorphEnum[UBOMorphEnum["SIZE"] = 256] = "SIZE";
            })(UBOMorphEnum || (UBOMorphEnum = {}));
            class UBOMorph {}
            _class13 = UBOMorph;
            UBOMorph.MAX_MORPH_TARGET_COUNT = UBOMorphEnum.MAX_MORPH_TARGET_COUNT;
            UBOMorph.OFFSET_OF_WEIGHTS = UBOMorphEnum.OFFSET_OF_WEIGHTS;
            UBOMorph.OFFSET_OF_DISPLACEMENT_TEXTURE_WIDTH = UBOMorphEnum.OFFSET_OF_DISPLACEMENT_TEXTURE_WIDTH;
            UBOMorph.OFFSET_OF_DISPLACEMENT_TEXTURE_HEIGHT = UBOMorphEnum.OFFSET_OF_DISPLACEMENT_TEXTURE_HEIGHT;
            UBOMorph.OFFSET_OF_VERTICES_COUNT = UBOMorphEnum.OFFSET_OF_VERTICES_COUNT;
            UBOMorph.COUNT_BASE_4_BYTES = UBOMorphEnum.COUNT_BASE_4_BYTES;
            UBOMorph.SIZE = UBOMorphEnum.SIZE;
            UBOMorph.NAME = 'CCMorph';
            UBOMorph.BINDING = ModelLocalBindings.UBO_MORPH;
            UBOMorph.DESCRIPTOR = new DescriptorSetLayoutBinding(_class13.BINDING, DescriptorType.UNIFORM_BUFFER, 1, ShaderStageFlagBit.VERTEX, MemoryAccessBit.READ_ONLY, ViewDimension.BUFFER);
            UBOMorph.LAYOUT = new UniformBlock(SetIndex.LOCAL, _class13.BINDING, _class13.NAME, [new Uniform('cc_displacementWeights', Type.FLOAT4, UBOMorphEnum.MAX_MORPH_TARGET_COUNT / 4), new Uniform('cc_displacementTextureInfo', Type.FLOAT4, 1)], 1);
            localDescriptorSetLayout.layouts[UBOMorph.NAME] = UBOMorph.LAYOUT;
            localDescriptorSetLayout.bindings[UBOMorph.BINDING] = UBOMorph.DESCRIPTOR;
            class UBOUILocal {
              constructor() {}
            }
            _class14 = UBOUILocal;
            UBOUILocal.NAME = 'CCUILocal';
            UBOUILocal.BINDING = ModelLocalBindings.UBO_UI_LOCAL;
            UBOUILocal.DESCRIPTOR = new DescriptorSetLayoutBinding(_class14.BINDING, DescriptorType.DYNAMIC_UNIFORM_BUFFER, 1, ShaderStageFlagBit.VERTEX, MemoryAccessBit.READ_ONLY, ViewDimension.BUFFER);
            UBOUILocal.LAYOUT = new UniformBlock(SetIndex.LOCAL, _class14.BINDING, _class14.NAME, [new Uniform('cc_local_data', Type.FLOAT4, 1)], 1);
            localDescriptorSetLayout.layouts[UBOUILocal.NAME] = UBOUILocal.LAYOUT;
            localDescriptorSetLayout.bindings[UBOUILocal.BINDING] = UBOUILocal.DESCRIPTOR;
            let UBOSHEnum;
            (function (UBOSHEnum) {
              UBOSHEnum[UBOSHEnum["SH_LINEAR_CONST_R_OFFSET"] = 0] = "SH_LINEAR_CONST_R_OFFSET";
              UBOSHEnum[UBOSHEnum["SH_LINEAR_CONST_G_OFFSET"] = 4] = "SH_LINEAR_CONST_G_OFFSET";
              UBOSHEnum[UBOSHEnum["SH_LINEAR_CONST_B_OFFSET"] = 8] = "SH_LINEAR_CONST_B_OFFSET";
              UBOSHEnum[UBOSHEnum["SH_QUADRATIC_R_OFFSET"] = 12] = "SH_QUADRATIC_R_OFFSET";
              UBOSHEnum[UBOSHEnum["SH_QUADRATIC_G_OFFSET"] = 16] = "SH_QUADRATIC_G_OFFSET";
              UBOSHEnum[UBOSHEnum["SH_QUADRATIC_B_OFFSET"] = 20] = "SH_QUADRATIC_B_OFFSET";
              UBOSHEnum[UBOSHEnum["SH_QUADRATIC_A_OFFSET"] = 24] = "SH_QUADRATIC_A_OFFSET";
              UBOSHEnum[UBOSHEnum["COUNT"] = 28] = "COUNT";
              UBOSHEnum[UBOSHEnum["SIZE"] = 112] = "SIZE";
              UBOSHEnum[UBOSHEnum["BINDING"] = ModelLocalBindings.UBO_SH] = "BINDING";
            })(UBOSHEnum || (UBOSHEnum = {}));
            class UBOSH {}
            _class15 = UBOSH;
            UBOSH.SH_LINEAR_CONST_R_OFFSET = UBOSHEnum.SH_LINEAR_CONST_R_OFFSET;
            UBOSH.SH_LINEAR_CONST_G_OFFSET = UBOSHEnum.SH_LINEAR_CONST_G_OFFSET;
            UBOSH.SH_LINEAR_CONST_B_OFFSET = UBOSHEnum.SH_LINEAR_CONST_B_OFFSET;
            UBOSH.SH_QUADRATIC_R_OFFSET = UBOSHEnum.SH_QUADRATIC_R_OFFSET;
            UBOSH.SH_QUADRATIC_G_OFFSET = UBOSHEnum.SH_QUADRATIC_G_OFFSET;
            UBOSH.SH_QUADRATIC_B_OFFSET = UBOSHEnum.SH_QUADRATIC_B_OFFSET;
            UBOSH.SH_QUADRATIC_A_OFFSET = UBOSHEnum.SH_QUADRATIC_A_OFFSET;
            UBOSH.COUNT = UBOSHEnum.COUNT;
            UBOSH.SIZE = UBOSHEnum.SIZE;
            UBOSH.NAME = 'CCSH';
            UBOSH.BINDING = UBOSHEnum.BINDING;
            UBOSH.DESCRIPTOR = new DescriptorSetLayoutBinding(UBOSHEnum.BINDING, DescriptorType.UNIFORM_BUFFER, 1, ShaderStageFlagBit.FRAGMENT, MemoryAccessBit.READ_ONLY, ViewDimension.BUFFER);
            UBOSH.LAYOUT = new UniformBlock(SetIndex.LOCAL, UBOSHEnum.BINDING, _class15.NAME, [new Uniform('cc_sh_linear_const_r', Type.FLOAT4, 1), new Uniform('cc_sh_linear_const_g', Type.FLOAT4, 1), new Uniform('cc_sh_linear_const_b', Type.FLOAT4, 1), new Uniform('cc_sh_quadratic_r', Type.FLOAT4, 1), new Uniform('cc_sh_quadratic_g', Type.FLOAT4, 1), new Uniform('cc_sh_quadratic_b', Type.FLOAT4, 1), new Uniform('cc_sh_quadratic_a', Type.FLOAT4, 1)], 1);
            localDescriptorSetLayout.layouts[UBOSH.NAME] = UBOSH.LAYOUT;
            localDescriptorSetLayout.bindings[UBOSHEnum.BINDING] = UBOSH.DESCRIPTOR;
            const UNIFORM_JOINT_TEXTURE_NAME = 'cc_jointTexture';
            const UNIFORM_JOINT_TEXTURE_BINDING = ModelLocalBindings.SAMPLER_JOINTS;
            const UNIFORM_JOINT_TEXTURE_DESCRIPTOR = new DescriptorSetLayoutBinding(UNIFORM_JOINT_TEXTURE_BINDING, DescriptorType.SAMPLER_TEXTURE, 1, ShaderStageFlagBit.VERTEX, MemoryAccessBit.READ_ONLY, ViewDimension.TEX2D);
            const UNIFORM_JOINT_TEXTURE_LAYOUT = new UniformSamplerTexture(SetIndex.LOCAL, UNIFORM_JOINT_TEXTURE_BINDING, UNIFORM_JOINT_TEXTURE_NAME, Type.SAMPLER2D, 1);
            localDescriptorSetLayout.layouts[UNIFORM_JOINT_TEXTURE_NAME] = UNIFORM_JOINT_TEXTURE_LAYOUT;
            localDescriptorSetLayout.bindings[UNIFORM_JOINT_TEXTURE_BINDING] = UNIFORM_JOINT_TEXTURE_DESCRIPTOR;
            const UNIFORM_REALTIME_JOINT_TEXTURE_NAME = 'cc_realtimeJoint';
            const UNIFORM_REALTIME_JOINT_TEXTURE_BINDING = ModelLocalBindings.SAMPLER_JOINTS;
            const UNIFORM_REALTIME_JOINT_TEXTURE_DESCRIPTOR = new DescriptorSetLayoutBinding(UNIFORM_REALTIME_JOINT_TEXTURE_BINDING, DescriptorType.SAMPLER_TEXTURE, 1, ShaderStageFlagBit.VERTEX, MemoryAccessBit.READ_ONLY, ViewDimension.TEX2D);
            const UNIFORM_REALTIME_JOINT_TEXTURE_LAYOUT = new UniformSamplerTexture(SetIndex.LOCAL, UNIFORM_REALTIME_JOINT_TEXTURE_BINDING, UNIFORM_REALTIME_JOINT_TEXTURE_NAME, Type.SAMPLER2D, 1);
            localDescriptorSetLayout.layouts[UNIFORM_REALTIME_JOINT_TEXTURE_NAME] = UNIFORM_REALTIME_JOINT_TEXTURE_LAYOUT;
            localDescriptorSetLayout.bindings[UNIFORM_REALTIME_JOINT_TEXTURE_BINDING] = UNIFORM_REALTIME_JOINT_TEXTURE_DESCRIPTOR;
            const UNIFORM_POSITION_MORPH_TEXTURE_NAME = 'cc_PositionDisplacements';
            const UNIFORM_POSITION_MORPH_TEXTURE_BINDING = ModelLocalBindings.SAMPLER_MORPH_POSITION;
            const UNIFORM_POSITION_MORPH_TEXTURE_DESCRIPTOR = new DescriptorSetLayoutBinding(UNIFORM_POSITION_MORPH_TEXTURE_BINDING, DescriptorType.SAMPLER_TEXTURE, 1, ShaderStageFlagBit.VERTEX, MemoryAccessBit.READ_ONLY, ViewDimension.TEX2D);
            const UNIFORM_POSITION_MORPH_TEXTURE_LAYOUT = new UniformSamplerTexture(SetIndex.LOCAL, UNIFORM_POSITION_MORPH_TEXTURE_BINDING, UNIFORM_POSITION_MORPH_TEXTURE_NAME, Type.SAMPLER2D, 1);
            localDescriptorSetLayout.layouts[UNIFORM_POSITION_MORPH_TEXTURE_NAME] = UNIFORM_POSITION_MORPH_TEXTURE_LAYOUT;
            localDescriptorSetLayout.bindings[UNIFORM_POSITION_MORPH_TEXTURE_BINDING] = UNIFORM_POSITION_MORPH_TEXTURE_DESCRIPTOR;
            const UNIFORM_NORMAL_MORPH_TEXTURE_NAME = 'cc_NormalDisplacements';
            const UNIFORM_NORMAL_MORPH_TEXTURE_BINDING = ModelLocalBindings.SAMPLER_MORPH_NORMAL;
            const UNIFORM_NORMAL_MORPH_TEXTURE_DESCRIPTOR = new DescriptorSetLayoutBinding(UNIFORM_NORMAL_MORPH_TEXTURE_BINDING, DescriptorType.SAMPLER_TEXTURE, 1, ShaderStageFlagBit.VERTEX, MemoryAccessBit.READ_ONLY, ViewDimension.TEX2D);
            const UNIFORM_NORMAL_MORPH_TEXTURE_LAYOUT = new UniformSamplerTexture(SetIndex.LOCAL, UNIFORM_NORMAL_MORPH_TEXTURE_BINDING, UNIFORM_NORMAL_MORPH_TEXTURE_NAME, Type.SAMPLER2D, 1);
            localDescriptorSetLayout.layouts[UNIFORM_NORMAL_MORPH_TEXTURE_NAME] = UNIFORM_NORMAL_MORPH_TEXTURE_LAYOUT;
            localDescriptorSetLayout.bindings[UNIFORM_NORMAL_MORPH_TEXTURE_BINDING] = UNIFORM_NORMAL_MORPH_TEXTURE_DESCRIPTOR;
            const UNIFORM_TANGENT_MORPH_TEXTURE_NAME = 'cc_TangentDisplacements';
            const UNIFORM_TANGENT_MORPH_TEXTURE_BINDING = ModelLocalBindings.SAMPLER_MORPH_TANGENT;
            const UNIFORM_TANGENT_MORPH_TEXTURE_DESCRIPTOR = new DescriptorSetLayoutBinding(UNIFORM_TANGENT_MORPH_TEXTURE_BINDING, DescriptorType.SAMPLER_TEXTURE, 1, ShaderStageFlagBit.VERTEX, MemoryAccessBit.READ_ONLY, ViewDimension.TEX2D);
            const UNIFORM_TANGENT_MORPH_TEXTURE_LAYOUT = new UniformSamplerTexture(SetIndex.LOCAL, UNIFORM_TANGENT_MORPH_TEXTURE_BINDING, UNIFORM_TANGENT_MORPH_TEXTURE_NAME, Type.SAMPLER2D, 1);
            localDescriptorSetLayout.layouts[UNIFORM_TANGENT_MORPH_TEXTURE_NAME] = UNIFORM_TANGENT_MORPH_TEXTURE_LAYOUT;
            localDescriptorSetLayout.bindings[UNIFORM_TANGENT_MORPH_TEXTURE_BINDING] = UNIFORM_TANGENT_MORPH_TEXTURE_DESCRIPTOR;
            const UNIFORM_LIGHTMAP_TEXTURE_NAME = 'cc_lightingMap';
            const UNIFORM_LIGHTMAP_TEXTURE_BINDING = ModelLocalBindings.SAMPLER_LIGHTMAP;
            const UNIFORM_LIGHTMAP_TEXTURE_DESCRIPTOR = new DescriptorSetLayoutBinding(UNIFORM_LIGHTMAP_TEXTURE_BINDING, DescriptorType.SAMPLER_TEXTURE, 1, ShaderStageFlagBit.FRAGMENT, MemoryAccessBit.READ_ONLY, ViewDimension.TEX2D);
            const UNIFORM_LIGHTMAP_TEXTURE_LAYOUT = new UniformSamplerTexture(SetIndex.LOCAL, UNIFORM_LIGHTMAP_TEXTURE_BINDING, UNIFORM_LIGHTMAP_TEXTURE_NAME, Type.SAMPLER2D, 1);
            localDescriptorSetLayout.layouts[UNIFORM_LIGHTMAP_TEXTURE_NAME] = UNIFORM_LIGHTMAP_TEXTURE_LAYOUT;
            localDescriptorSetLayout.bindings[UNIFORM_LIGHTMAP_TEXTURE_BINDING] = UNIFORM_LIGHTMAP_TEXTURE_DESCRIPTOR;
            const UNIFORM_SPRITE_TEXTURE_NAME = 'cc_spriteTexture';
            const UNIFORM_SPRITE_TEXTURE_BINDING = ModelLocalBindings.SAMPLER_SPRITE;
            const UNIFORM_SPRITE_TEXTURE_DESCRIPTOR = new DescriptorSetLayoutBinding(UNIFORM_SPRITE_TEXTURE_BINDING, DescriptorType.SAMPLER_TEXTURE, 1, ShaderStageFlagBit.FRAGMENT, MemoryAccessBit.READ_ONLY, ViewDimension.TEX2D);
            const UNIFORM_SPRITE_TEXTURE_LAYOUT = new UniformSamplerTexture(SetIndex.LOCAL, UNIFORM_SPRITE_TEXTURE_BINDING, UNIFORM_SPRITE_TEXTURE_NAME, Type.SAMPLER2D, 1);
            localDescriptorSetLayout.layouts[UNIFORM_SPRITE_TEXTURE_NAME] = UNIFORM_SPRITE_TEXTURE_LAYOUT;
            localDescriptorSetLayout.bindings[UNIFORM_SPRITE_TEXTURE_BINDING] = UNIFORM_SPRITE_TEXTURE_DESCRIPTOR;
            const UNIFORM_REFLECTION_PROBE_CUBEMAP_NAME = 'cc_reflectionProbeCubemap';
            const UNIFORM_REFLECTION_PROBE_CUBEMAP_BINDING = ModelLocalBindings.SAMPLER_REFLECTION_PROBE_CUBE;
            const UNIFORM_REFLECTION_PROBE_CUBEMAP_DESCRIPTOR = new DescriptorSetLayoutBinding(UNIFORM_REFLECTION_PROBE_CUBEMAP_BINDING, DescriptorType.SAMPLER_TEXTURE, 1, ShaderStageFlagBit.FRAGMENT, MemoryAccessBit.READ_ONLY, ViewDimension.TEXCUBE);
            const UNIFORM_REFLECTION_PROBE_CUBEMAP_LAYOUT = new UniformSamplerTexture(SetIndex.LOCAL, UNIFORM_REFLECTION_PROBE_CUBEMAP_BINDING, UNIFORM_REFLECTION_PROBE_CUBEMAP_NAME, Type.SAMPLER_CUBE, 1);
            localDescriptorSetLayout.layouts[UNIFORM_REFLECTION_PROBE_CUBEMAP_NAME] = UNIFORM_REFLECTION_PROBE_CUBEMAP_LAYOUT;
            localDescriptorSetLayout.bindings[UNIFORM_REFLECTION_PROBE_CUBEMAP_BINDING] = UNIFORM_REFLECTION_PROBE_CUBEMAP_DESCRIPTOR;
            const UNIFORM_REFLECTION_PROBE_TEXTURE_NAME = 'cc_reflectionProbePlanarMap';
            const UNIFORM_REFLECTION_PROBE_TEXTURE_BINDING = ModelLocalBindings.SAMPLER_REFLECTION_PROBE_PLANAR;
            const UNIFORM_REFLECTION_PROBE_TEXTURE_DESCRIPTOR = new DescriptorSetLayoutBinding(UNIFORM_REFLECTION_PROBE_TEXTURE_BINDING, DescriptorType.SAMPLER_TEXTURE, 1, ShaderStageFlagBit.FRAGMENT, MemoryAccessBit.READ_ONLY, ViewDimension.TEX2D);
            const UNIFORM_REFLECTION_PROBE_TEXTURE_LAYOUT = new UniformSamplerTexture(SetIndex.LOCAL, UNIFORM_REFLECTION_PROBE_TEXTURE_BINDING, UNIFORM_REFLECTION_PROBE_TEXTURE_NAME, Type.SAMPLER2D, 1);
            localDescriptorSetLayout.layouts[UNIFORM_REFLECTION_PROBE_TEXTURE_NAME] = UNIFORM_REFLECTION_PROBE_TEXTURE_LAYOUT;
            localDescriptorSetLayout.bindings[UNIFORM_REFLECTION_PROBE_TEXTURE_BINDING] = UNIFORM_REFLECTION_PROBE_TEXTURE_DESCRIPTOR;
            const UNIFORM_REFLECTION_PROBE_DATA_MAP_NAME = 'cc_reflectionProbeDataMap';
            const UNIFORM_REFLECTION_PROBE_DATA_MAP_BINDING = ModelLocalBindings.SAMPLER_REFLECTION_PROBE_DATA_MAP;
            const UNIFORM_REFLECTION_PROBE_DATA_MAP_DESCRIPTOR = new DescriptorSetLayoutBinding(UNIFORM_REFLECTION_PROBE_DATA_MAP_BINDING, DescriptorType.SAMPLER_TEXTURE, 1, ShaderStageFlagBit.FRAGMENT, MemoryAccessBit.READ_ONLY, ViewDimension.TEX2D);
            const UNIFORM_REFLECTION_PROBE_DATA_MAP_LAYOUT = new UniformSamplerTexture(SetIndex.LOCAL, UNIFORM_REFLECTION_PROBE_DATA_MAP_BINDING, UNIFORM_REFLECTION_PROBE_DATA_MAP_NAME, Type.SAMPLER2D, 1);
            localDescriptorSetLayout.layouts[UNIFORM_REFLECTION_PROBE_DATA_MAP_NAME] = UNIFORM_REFLECTION_PROBE_DATA_MAP_LAYOUT;
            localDescriptorSetLayout.bindings[UNIFORM_REFLECTION_PROBE_DATA_MAP_BINDING] = UNIFORM_REFLECTION_PROBE_DATA_MAP_DESCRIPTOR;
            const UNIFORM_REFLECTION_PROBE_BLEND_CUBEMAP_NAME = 'cc_reflectionProbeBlendCubemap';
            const UNIFORM_REFLECTION_PROBE_BLEND_CUBEMAP_BINDING = ModelLocalBindings.SAMPLER_REFLECTION_PROBE_DATA_MAP + 1;
            new DescriptorSetLayoutBinding(UNIFORM_REFLECTION_PROBE_BLEND_CUBEMAP_BINDING, DescriptorType.SAMPLER_TEXTURE, 1, ShaderStageFlagBit.FRAGMENT, MemoryAccessBit.READ_ONLY, ViewDimension.TEXCUBE);
            new UniformSamplerTexture(SetIndex.LOCAL, UNIFORM_REFLECTION_PROBE_BLEND_CUBEMAP_BINDING, UNIFORM_REFLECTION_PROBE_BLEND_CUBEMAP_NAME, Type.SAMPLER_CUBE, 1);
            const ENABLE_PROBE_BLEND = false;
            const CAMERA_DEFAULT_MASK = exports("C", Layers.makeMaskExclude([Layers.BitMask.UI_2D, Layers.BitMask.GIZMOS, Layers.BitMask.EDITOR, Layers.BitMask.SCENE_GIZMO, Layers.BitMask.PROFILER]));
            const CAMERA_EDITOR_MASK = Layers.makeMaskExclude([Layers.BitMask.UI_2D, Layers.BitMask.PROFILER]);
            const MODEL_ALWAYS_MASK = Layers.Enum.ALL;
            function supportsR16HalfFloatTexture(device) {
              return (device.getFormatFeatures(Format.R16F) & (FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.SAMPLED_TEXTURE)) === (FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.SAMPLED_TEXTURE);
            }
            let dftShadowTexture;
            function getDefaultShadowTexture(device) {
              if (dftShadowTexture) return dftShadowTexture;
              const texInfo = new TextureInfo(TextureType.TEX2D, TextureUsageBit.NONE, supportsR32FloatTexture(device) ? Format.R32F : Format.RGBA8, 16, 16, TextureFlagBit.NONE, 1, 1, SampleCount.X1, 1);
              dftShadowTexture = device.createTexture(texInfo);
              return dftShadowTexture;
            }
            function supportsR32FloatTexture(device) {
              return (device.getFormatFeatures(Format.R32F) & (FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.SAMPLED_TEXTURE)) === (FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.SAMPLED_TEXTURE) && !(device.gfxAPI === API.WEBGL);
            }
            function supportsRGBA16HalfFloatTexture(device) {
              return (device.getFormatFeatures(Format.RGBA16F) & (FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.SAMPLED_TEXTURE)) === (FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.SAMPLED_TEXTURE);
            }
            function supportsRGBA32FloatTexture(device) {
              return (device.getFormatFeatures(Format.RGBA32F) & (FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.SAMPLED_TEXTURE)) === (FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.SAMPLED_TEXTURE);
            }
            function isEnableEffect() {
              return !!(cclegacy.rendering && cclegacy.rendering.enableEffectImport);
            }
            function getPassPool() {
              return new RecyclePool(() => ({
                priority: 0,
                hash: 0,
                depth: 0,
                shaderId: 0,
                subModel: null,
                passIdx: 0
              }), 64);
            }

            var define = /*#__PURE__*/Object.freeze({
                __proto__: null,
                CAMERA_DEFAULT_MASK: CAMERA_DEFAULT_MASK,
                CAMERA_EDITOR_MASK: CAMERA_EDITOR_MASK,
                ENABLE_PROBE_BLEND: ENABLE_PROBE_BLEND,
                INST_JOINT_ANIM_INFO: INST_JOINT_ANIM_INFO,
                INST_MAT_WORLD: INST_MAT_WORLD,
                INST_SH: INST_SH,
                JOINT_UNIFORM_CAPACITY: JOINT_UNIFORM_CAPACITY,
                MODEL_ALWAYS_MASK: MODEL_ALWAYS_MASK,
                get ModelLocalBindings () { return ModelLocalBindings; },
                PIPELINE_FLOW_FORWARD: PIPELINE_FLOW_FORWARD,
                PIPELINE_FLOW_MAIN: PIPELINE_FLOW_MAIN,
                PIPELINE_FLOW_SHADOW: PIPELINE_FLOW_SHADOW,
                PIPELINE_FLOW_SMAA: PIPELINE_FLOW_SMAA,
                PIPELINE_FLOW_TONEMAP: PIPELINE_FLOW_TONEMAP,
                get PipelineGlobalBindings () { return PipelineGlobalBindings; },
                get RenderPassStage () { return RenderPassStage; },
                get RenderPriority () { return RenderPriority; },
                get SetIndex () { return SetIndex; },
                UBOCSM: UBOCSM,
                get UBOCSMEnum () { return UBOCSMEnum; },
                UBOCamera: UBOCamera,
                get UBOCameraEnum () { return UBOCameraEnum; },
                UBODeferredLight: UBODeferredLight,
                UBOForwardLight: UBOForwardLight,
                get UBOForwardLightEnum () { return UBOForwardLightEnum; },
                UBOGlobal: UBOGlobal,
                get UBOGlobalEnum () { return UBOGlobalEnum; },
                UBOLocal: UBOLocal,
                UBOLocalBatched: UBOLocalBatched,
                get UBOLocalEnum () { return UBOLocalEnum; },
                UBOMorph: UBOMorph,
                get UBOMorphEnum () { return UBOMorphEnum; },
                UBOSH: UBOSH,
                get UBOSHEnum () { return UBOSHEnum; },
                UBOShadow: UBOShadow,
                get UBOShadowEnum () { return UBOShadowEnum; },
                UBOSkinning: UBOSkinning,
                UBOSkinningAnimation: UBOSkinningAnimation,
                UBOSkinningTexture: UBOSkinningTexture,
                UBOUILocal: UBOUILocal,
                UBOWorldBound: UBOWorldBound,
                UNIFORM_DIFFUSEMAP_BINDING: UNIFORM_DIFFUSEMAP_BINDING,
                UNIFORM_ENVIRONMENT_BINDING: UNIFORM_ENVIRONMENT_BINDING,
                UNIFORM_JOINT_TEXTURE_BINDING: UNIFORM_JOINT_TEXTURE_BINDING,
                UNIFORM_LIGHTMAP_TEXTURE_BINDING: UNIFORM_LIGHTMAP_TEXTURE_BINDING,
                UNIFORM_NORMAL_MORPH_TEXTURE_BINDING: UNIFORM_NORMAL_MORPH_TEXTURE_BINDING,
                UNIFORM_POSITION_MORPH_TEXTURE_BINDING: UNIFORM_POSITION_MORPH_TEXTURE_BINDING,
                UNIFORM_REALTIME_JOINT_TEXTURE_BINDING: UNIFORM_REALTIME_JOINT_TEXTURE_BINDING,
                UNIFORM_REFLECTION_PROBE_BLEND_CUBEMAP_BINDING: UNIFORM_REFLECTION_PROBE_BLEND_CUBEMAP_BINDING,
                UNIFORM_REFLECTION_PROBE_CUBEMAP_BINDING: UNIFORM_REFLECTION_PROBE_CUBEMAP_BINDING,
                UNIFORM_REFLECTION_PROBE_DATA_MAP_BINDING: UNIFORM_REFLECTION_PROBE_DATA_MAP_BINDING,
                UNIFORM_REFLECTION_PROBE_TEXTURE_BINDING: UNIFORM_REFLECTION_PROBE_TEXTURE_BINDING,
                UNIFORM_SHADOWMAP_BINDING: UNIFORM_SHADOWMAP_BINDING,
                UNIFORM_SPOT_SHADOW_MAP_TEXTURE_BINDING: UNIFORM_SPOT_SHADOW_MAP_TEXTURE_BINDING,
                UNIFORM_SPRITE_TEXTURE_BINDING: UNIFORM_SPRITE_TEXTURE_BINDING,
                UNIFORM_TANGENT_MORPH_TEXTURE_BINDING: UNIFORM_TANGENT_MORPH_TEXTURE_BINDING,
                bindingMappingInfo: bindingMappingInfo,
                getDefaultShadowTexture: getDefaultShadowTexture,
                getPassPool: getPassPool,
                globalDescriptorSetLayout: globalDescriptorSetLayout,
                isEnableEffect: isEnableEffect,
                localDescriptorSetLayout: localDescriptorSetLayout,
                localDescriptorSetLayout_ResizeMaxJoints: localDescriptorSetLayout_ResizeMaxJoints,
                supportsR16HalfFloatTexture: supportsR16HalfFloatTexture,
                supportsR32FloatTexture: supportsR32FloatTexture,
                supportsRGBA16HalfFloatTexture: supportsRGBA16HalfFloatTexture,
                supportsRGBA32FloatTexture: supportsRGBA32FloatTexture
            });
            exports("d", define);

        })
    };
}));
