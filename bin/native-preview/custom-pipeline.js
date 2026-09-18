System.register(['./global-exports-h5aS7I8G.js', './index.jsb-Buh19jXX.js', './index-DuJlV67f.js', './zlib.min-S4zJeyMC.js', './define-BElxFVlb.js', './layers-YjzJ_euR.js', './system-info-DPlhJ1GK.js', './index.jsb-D91V585t.js', './device-DYzS-TSw.js', './pipeline-sub-state.jsb-BJuV4LAv.js'], (function (exports) {
	'use strict';
	var legacyCC, AccessType, AttachmentType, ClearValueType, CopyPair, INVALID_ID, LightInfo, LightingMode, MovePair, ParameterType, PipelineCapabilities, PipelineStatistics, PipelineType, QueueHint, RenderCommonObjectPool, ResolveFlags, ResolvePair, ResourceDimension, ResourceFlags, ResourceResidency, SceneFlags, SubpassCapabilities, TaskType, UpdateFrequency, UploadPair, completePhaseName, createCustomPipeline, customPipelineBuilderMap, defaultWindowResize, destroy, dispatchResizeEvents, enableEffectImport, forceResizeAllWindows, getCustomPipeline, getEditorPipelineSettings, getPassID, getPhaseID, getSubpassID, init, loadCopyPair, loadLightInfo, loadMovePair, loadPipelineStatistics, loadResolvePair, saveCopyPair, saveLightInfo, saveMovePair, savePipelineStatistics, saveResolvePair, setCustomPipeline, setEditorPipelineSettings, packRGBE;
	return {
		setters: [function (module) {
			legacyCC = module.l;
		}, function (module) {
			AccessType = module.A;
			AttachmentType = module.a;
			ClearValueType = module.C;
			CopyPair = module.b;
			INVALID_ID = module.I;
			LightInfo = module.L;
			LightingMode = module.c;
			MovePair = module.M;
			ParameterType = module.P;
			PipelineCapabilities = module.d;
			PipelineStatistics = module.e;
			PipelineType = module.f;
			QueueHint = module.Q;
			RenderCommonObjectPool = module.R;
			ResolveFlags = module.g;
			ResolvePair = module.h;
			ResourceDimension = module.i;
			ResourceFlags = module.j;
			ResourceResidency = module.k;
			SceneFlags = module.S;
			SubpassCapabilities = module.l;
			TaskType = module.T;
			UpdateFrequency = module.U;
			UploadPair = module.m;
			completePhaseName = module.n;
			createCustomPipeline = module.o;
			customPipelineBuilderMap = module.p;
			defaultWindowResize = module.q;
			destroy = module.r;
			dispatchResizeEvents = module.s;
			enableEffectImport = module.t;
			forceResizeAllWindows = module.u;
			getCustomPipeline = module.v;
			getEditorPipelineSettings = module.w;
			getPassID = module.x;
			getPhaseID = module.y;
			getSubpassID = module.z;
			init = module.B;
			loadCopyPair = module.D;
			loadLightInfo = module.E;
			loadMovePair = module.F;
			loadPipelineStatistics = module.G;
			loadResolvePair = module.H;
			saveCopyPair = module.J;
			saveLightInfo = module.K;
			saveMovePair = module.N;
			savePipelineStatistics = module.O;
			saveResolvePair = module.V;
			setCustomPipeline = module.W;
			setEditorPipelineSettings = module.X;
		}, function (module) {
			packRGBE = module.F;
		}, null, null, null, null, null, null, null],
		execute: (function () {

			var rendering = /*#__PURE__*/Object.freeze({
				__proto__: null,
				get AccessType () { return AccessType; },
				AttachmentType: AttachmentType,
				ClearValueType: ClearValueType,
				CopyPair: CopyPair,
				INVALID_ID: INVALID_ID,
				LightInfo: LightInfo,
				LightingMode: LightingMode,
				MovePair: MovePair,
				ParameterType: ParameterType,
				PipelineCapabilities: PipelineCapabilities,
				PipelineStatistics: PipelineStatistics,
				get PipelineType () { return PipelineType; },
				get QueueHint () { return QueueHint; },
				RenderCommonObjectPool: RenderCommonObjectPool,
				ResolveFlags: ResolveFlags,
				ResolvePair: ResolvePair,
				get ResourceDimension () { return ResourceDimension; },
				get ResourceFlags () { return ResourceFlags; },
				get ResourceResidency () { return ResourceResidency; },
				get SceneFlags () { return SceneFlags; },
				get SubpassCapabilities () { return SubpassCapabilities; },
				TaskType: TaskType,
				get UpdateFrequency () { return UpdateFrequency; },
				UploadPair: UploadPair,
				completePhaseName: completePhaseName,
				createCustomPipeline: createCustomPipeline,
				customPipelineBuilderMap: customPipelineBuilderMap,
				defaultWindowResize: defaultWindowResize,
				destroy: destroy,
				dispatchResizeEvents: dispatchResizeEvents,
				enableEffectImport: enableEffectImport,
				forceResizeAllWindows: forceResizeAllWindows,
				getCustomPipeline: getCustomPipeline,
				getEditorPipelineSettings: getEditorPipelineSettings,
				getPassID: getPassID,
				getPhaseID: getPhaseID,
				getSubpassID: getSubpassID,
				init: init,
				loadCopyPair: loadCopyPair,
				loadLightInfo: loadLightInfo,
				loadMovePair: loadMovePair,
				loadPipelineStatistics: loadPipelineStatistics,
				loadResolvePair: loadResolvePair,
				packRGBE: packRGBE,
				saveCopyPair: saveCopyPair,
				saveLightInfo: saveLightInfo,
				saveMovePair: saveMovePair,
				savePipelineStatistics: savePipelineStatistics,
				saveResolvePair: saveResolvePair,
				setCustomPipeline: setCustomPipeline,
				setEditorPipelineSettings: setEditorPipelineSettings
			});
			exports("rendering", rendering);

			legacyCC.rendering = rendering;

		})
	};
}));
