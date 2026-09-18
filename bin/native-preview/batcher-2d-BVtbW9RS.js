System.register(['./global-exports-h5aS7I8G.js', './prefab-CPcDRscV.js', './index.jsb-D91V585t.js', './index-DuJlV67f.js', './ui-renderer-Cz5uOuyO.js', './layers-YjzJ_euR.js', './deprecated-DSPG3jOD.js', './define-BElxFVlb.js', './device-DYzS-TSw.js', './renderer-D6GBU838.js', './builtin-res-mgr.jsb-DI_DxWAn.js', './director-C7LA2CyA.js', './rendering-sub-mesh.jsb-DBGdHOi2.js', './asset.jsb-BaKWAoNp.js', './node-event-bdeBGzxc.js', './scene-asset.jsb-DPwy4RPu.js', './render-texture.jsb-BSaEQkqH.js', './cached-array-YfLDnUmz.js', './system-info-DPlhJ1GK.js'], (function (exports) {
    'use strict';
    var cclegacy, Material, Model, deviceManager, Vec4, clamp, Mat4, approx, EPSILON, StencilManager, vfmtPosUvColor, getAttributeStride, StaticVBAccessor, Stage, RenderEntityFillColorType, vfmt, Layers, Pass, RecyclePool, ModelLocalBindings, UBOLocalEnum, FormatInfos, BufferInfo, BufferUsageBit, MemoryUsageBit, PrimitiveMode, DescriptorSetInfo, builtinResMgr, RenderingSubMesh, CachedArray, Pool, assert, assertIsTrue;
    return {
        setters: [function (module) {
            cclegacy = module.c;
        }, function (module) {
            Material = module.M;
            Model = module.i;
        }, function (module) {
            deviceManager = module.d;
        }, function (module) {
            Vec4 = module.U;
            clamp = module.b;
            Mat4 = module.M;
            approx = module.W;
            EPSILON = module.X;
        }, function (module) {
            StencilManager = module.S;
            vfmtPosUvColor = module.v;
            getAttributeStride = module.g;
            StaticVBAccessor = module.a;
            Stage = module.b;
            RenderEntityFillColorType = module.R;
            vfmt = module.c;
        }, function (module) {
            Layers = module.L;
        }, function (module) {
            Pass = module.P;
        }, function (module) {
            RecyclePool = module.R;
            ModelLocalBindings = module.M;
            UBOLocalEnum = module.U;
        }, function (module) {
            FormatInfos = module.a;
            BufferInfo = module.K;
            BufferUsageBit = module.L;
            MemoryUsageBit = module.N;
            PrimitiveMode = module.y;
            DescriptorSetInfo = module.O;
        }, null, function (module) {
            builtinResMgr = module.b;
        }, null, function (module) {
            RenderingSubMesh = module.R;
        }, null, null, null, null, function (module) {
            CachedArray = module.C;
        }, function (module) {
            Pool = module.P;
            assert = module.A;
            assertIsTrue = module.k;
        }],
        execute: (function () {

            exports({
                _: _setSorting2DCount,
                f: fillMeshVertices3D
            });

            const _col = new Vec4();
            function fillMeshVertices3D(node, renderer, renderData, color) {
              if (!renderData) return;
              const chunk = renderData.chunk;
              const dataList = renderData.data;
              const vData = chunk.vb;
              const vertexCount = renderData.vertexCount;
              const m = node.worldMatrix;
              const m00 = m.m00;
              const m01 = m.m01;
              const m02 = m.m02;
              const m03 = m.m03;
              const m04 = m.m04;
              const m05 = m.m05;
              const m06 = m.m06;
              const m07 = m.m07;
              const m12 = m.m12;
              const m13 = m.m13;
              const m14 = m.m14;
              const m15 = m.m15;
              _col.set(color.r / 255, color.g / 255, color.b / 255, color.a / 255);
              let vertexOffset = 0;
              for (let i = 0; i < vertexCount; ++i) {
                const vert = dataList[i];
                const x = vert.x;
                const y = vert.y;
                let rhw = m03 * x + m07 * y + m15;
                rhw = rhw ? 1 / rhw : 1;
                vData[vertexOffset + 0] = (m00 * x + m04 * y + m12) * rhw;
                vData[vertexOffset + 1] = (m01 * x + m05 * y + m13) * rhw;
                vData[vertexOffset + 2] = (m02 * x + m06 * y + m14) * rhw;
                Vec4.toArray(vData, _col, vertexOffset + 5);
                vertexOffset += renderData.floatStride;
              }
              chunk.bufferId;
              const vid = chunk.vertexOffset;
              const meshBuffer = chunk.meshBuffer;
              const ib = chunk.meshBuffer.iData;
              let indexOffset = meshBuffer.indexOffset;
              for (let i = 0, count = vertexCount / 4; i < count; i++) {
                const start = vid + i * 4;
                ib[indexOffset++] = start;
                ib[indexOffset++] = start + 1;
                ib[indexOffset++] = start + 2;
                ib[indexOffset++] = start + 1;
                ib[indexOffset++] = start + 3;
                ib[indexOffset++] = start + 2;
              }
              meshBuffer.indexOffset += renderData.indexCount;
              meshBuffer.setDirty();
            }
            function updateOpacity(renderData, opacity) {
              if (!renderData.chunk) {
                return;
              }
              const vfmt = renderData.vertexFormat;
              const vb = renderData.chunk.vb;
              let vbUint32View;
              let attr;
              let format;
              let stride;
              let offset = 0;
              for (let i = 0; i < vfmt.length; ++i) {
                attr = vfmt[i];
                format = FormatInfos[attr.format];
                if (format.hasAlpha) {
                  stride = renderData.floatStride;
                  if (format.size / format.count === 1) {
                    if (!vbUint32View) {
                      vbUint32View = new Uint32Array(vb.buffer, vb.byteOffset, vb.length);
                    }
                    const alpha = ~~clamp(Math.round(opacity * 255), 0, 255);
                    for (let color = offset; color < vbUint32View.length; color += stride) {
                      vbUint32View[color] = (vbUint32View[color] & 0x00ffffff | alpha << 24) >>> 0;
                    }
                  } else if (format.size / format.count === 4) {
                    for (let alpha = offset + 3; alpha < vb.length; alpha += stride) {
                      vb[alpha] = opacity;
                    }
                  }
                }
                offset += format.size >> 2;
              }
            }

            const UI_VIS_FLAG = Layers.Enum.NONE | Layers.Enum.UI_3D;
            class DrawBatch2D {
              constructor() {
                this.model = null;
                this.texture = null;
                this.sampler = null;
                this.useLocalData = null;
                this.isStatic = false;
                this.textureHash = 0;
                this.samplerHash = 0;
                this._passes = [];
                this._shaders = [];
                this.visFlags = UI_VIS_FLAG;
                this.inputAssembler = null;
                this.descriptorSet = null;
              }
              get passes() {
                return this._passes;
              }
              get shaders() {
                return this._shaders;
              }
              destroy(ui) {
                this._passes = [];
              }
              clear() {
                this.inputAssembler = null;
                this.descriptorSet = null;
                this.texture = null;
                this.sampler = null;
                this.textureHash = 0;
                this.samplerHash = 0;
                this.model = null;
                this.isStatic = false;
                this.useLocalData = null;
                this.visFlags = UI_VIS_FLAG;
              }
              fillPasses(mat, dss, dssHash, patches) {
                if (mat) {
                  const passes = mat.passes;
                  if (!passes) {
                    return;
                  }
                  this._shaders.length = passes.length;
                  for (let i = 0; i < passes.length; i++) {
                    if (!this._passes[i]) {
                      this._passes[i] = new Pass(cclegacy.director.root);
                    }
                    const mtlPass = passes[i];
                    const passInUse = this._passes[i];
                    mtlPass.update();
                    if (!dss) {
                      dss = mtlPass.depthStencilState;
                      dssHash = 0;
                    }
                    passInUse._initPassFromTarget(mtlPass, dss, dssHash);
                    this._shaders[i] = passInUse.getShaderVariant(patches);
                  }
                }
              }
            } exports("D", DrawBatch2D);

            let sorting2DCount = 0;
            function _setSorting2DCount(v) {
              sorting2DCount = v;
              {
                n2d.Batcher2d.setSorting2DCount(v);
              }
            }
            const _dsInfo = new DescriptorSetInfo(null);
            const m4_1 = new Mat4();
            const recordedRendererInfoPool = new RecyclePool(() => ({
              uiRenderer: null,
              finalOpacity: 0,
              opacityDirty: false
            }), 128);
            class Batcher2D {
              get nativeObj() {
                return this._nativeObj;
              }
              get currBufferAccessor() {
                if (this._staticVBBuffer) return this._staticVBBuffer;
                this._staticVBBuffer = this.switchBufferAccessor();
                return this._staticVBBuffer;
              }
              get batches() {
                return this._batches;
              }
              set currStaticRoot(value) {
                this._currStaticRoot = value;
              }
              set currIsStatic(value) {}
              constructor(_root) {
                this._screens = [];
                this._staticVBBuffer = null;
                this._bufferAccessors = new Map();
                this._currBID = -1;
                this._indexStart = 0;
                this._emptyMaterial = new Material();
                this._currRenderData = null;
                this._currMaterial = this._emptyMaterial;
                this._currTexture = null;
                this._currSampler = null;
                this._currStaticRoot = null;
                this._currComponent = null;
                this._currTransform = null;
                this._currTextureHash = 0;
                this._currSamplerHash = 0;
                this._currLayer = 0;
                this._currDepthStencilStateStage = null;
                this._currHash = 0;
                this._currIsMiddleware = false;
                this._middlewareEnableBatch = false;
                this._middlewareBuffer = null;
                this._middlewareIndexStart = 0;
                this._middlewareIndexCount = 0;
                this._pOpacity = 1;
                this._opacityDirty = 0;
                this._descriptorSetCache = new DescriptorSetCache();
                this._meshDataArray = [];
                this._maskClearModel = null;
                this._maskClearMtl = null;
                this._maskModelMesh = null;
                this._recordedRendererInfoQueue = [];
                this._root = _root;
                this.device = _root.device;
                this._batches = new CachedArray(64);
                this._drawBatchPool = new Pool(() => new DrawBatch2D(), 128, obj => obj.destroy(this));
              }
              getRecordedRendererInfoQueue() {
                return this._recordedRendererInfoQueue;
              }
              initialize() {
                return true;
              }
              destroy() {
                this._recordedRendererInfoQueue.length = 0;
                for (let i = 0; i < this._batches.length; i++) {
                  if (this._batches.array[i]) {
                    this._batches.array[i].destroy(this);
                  }
                }
                this._batches.destroy();
                for (const accessor of this._bufferAccessors.values()) {
                  accessor.destroy();
                }
                this._bufferAccessors.clear();
                if (this._drawBatchPool) {
                  this._drawBatchPool.destroy();
                }
                this._descriptorSetCache.destroy();
                StencilManager.sharedManager.destroy();
                if (this._maskClearModel && this._maskModelMesh) {
                  cclegacy.director.root.destroyModel(this._maskClearModel);
                  this._maskModelMesh.destroy();
                }
                if (this._maskClearMtl) {
                  this._maskClearMtl.destroy();
                }
              }
              syncRootNodesToNative() {
                {
                  const rootNodes = [];
                  for (const screen of this._screens) {
                    rootNodes.push(screen.node);
                  }
                  this._nativeObj.syncRootNodesToNative(rootNodes);
                }
              }
              addScreen(comp) {
                this._screens.push(comp);
                this._screens.sort(this._screenSort);
                {
                  this.syncRootNodesToNative();
                }
              }
              removeScreen(comp) {
                const idx = this._screens.indexOf(comp);
                if (idx === -1) {
                  return;
                }
                this._screens.splice(idx, 1);
                {
                  this.syncRootNodesToNative();
                }
              }
              sortScreens() {
                this._screens.sort(this._screenSort);
                {
                  this.syncRootNodesToNative();
                }
              }
              getFirstRenderCamera(node) {
                if (node.scene && node.scene.renderScene) {
                  const cameras = node.scene.renderScene.cameras;
                  for (let i = 0; i < cameras.length; i++) {
                    const camera = cameras[i];
                    if (camera.visibility & node.layer) {
                      return camera;
                    }
                  }
                }
                return null;
              }
              update() {
                {
                  return;
                }
              }
              uploadBuffers() {
                {
                  this._nativeObj.uploadBuffers();
                }
              }
              reset() {
                {
                  this._nativeObj.reset();
                }
              }
              switchBufferAccessor(attributes = vfmtPosUvColor) {
                const strideBytes = attributes === vfmtPosUvColor ? 36 : getAttributeStride(attributes);
                if (!this._staticVBBuffer || this._staticVBBuffer.vertexFormatBytes !== strideBytes) {
                  let accessor = this._bufferAccessors.get(strideBytes);
                  if (!accessor) {
                    accessor = new StaticVBAccessor(this.device, attributes);
                    this._bufferAccessors.set(strideBytes, accessor);
                  }
                  this._staticVBBuffer = accessor;
                  this._currBID = -1;
                }
                return this._staticVBBuffer;
              }
              registerBufferAccessor(key, accessor) {
                this._bufferAccessors.set(key, accessor);
              }
              updateBuffer(attributes, bid) {
                const accessor = this.switchBufferAccessor(attributes);
                if (this._currBID !== bid) {
                  this._currBID = bid;
                  this._indexStart = accessor.getMeshBuffer(bid).indexOffset;
                }
              }
              commitComp(comp, renderData, frame, assembler, transform) {
                let dataHash = 0;
                let mat;
                let bufferID = -1;
                if (renderData && renderData.chunk) {
                  if (!renderData.isValid()) return;
                  dataHash = renderData.dataHash;
                  mat = renderData.material;
                  bufferID = renderData.chunk.bufferId;
                }
                if (comp.stencilStage === Stage.ENTER_LEVEL || comp.stencilStage === Stage.ENTER_LEVEL_INVERTED) {
                  this._insertMaskBatch(comp);
                } else {
                  comp.stencilStage = StencilManager.sharedManager.stage;
                }
                const depthStencilStateStage = comp.stencilStage;
                if (this._currHash !== dataHash || dataHash === 0 || this._currMaterial !== mat || this._currDepthStencilStateStage !== depthStencilStateStage) {
                  this.autoMergeBatches(this._currComponent);
                  if (renderData && !renderData._isMeshBuffer) {
                    this.updateBuffer(renderData.vertexFormat, bufferID);
                  }
                  this._currRenderData = renderData;
                  this._currHash = renderData ? renderData.dataHash : 0;
                  this._currComponent = comp;
                  this._currTransform = transform;
                  this._currMaterial = comp.getRenderMaterial(0);
                  this._currDepthStencilStateStage = depthStencilStateStage;
                  this._currLayer = comp.node.layer;
                  if (frame) {
                    {
                      assert(frame.isValid, 'frame should not be invalid, it may have been released');
                    }
                    this._currTexture = frame.getGFXTexture();
                    this._currSampler = frame.getGFXSampler();
                    this._currTextureHash = frame.getHash();
                    this._currSamplerHash = this._currSampler.hash;
                  } else {
                    this._currTexture = null;
                    this._currSampler = null;
                    this._currTextureHash = 0;
                    this._currSamplerHash = 0;
                  }
                }
                if (assembler.fillBuffers) assembler.fillBuffers(comp, this);
              }
              commitIA(renderComp, ia, tex, mat, transform) {
                if (this._currMaterial !== this._emptyMaterial) {
                  this.autoMergeBatches(this._currComponent);
                  this.resetRenderStates();
                }
                let depthStencil = null;
                let dssHash = 0;
                if (renderComp) {
                  renderComp.stencilStage = StencilManager.sharedManager.stage;
                  if (renderComp.customMaterial !== null) {
                    depthStencil = StencilManager.sharedManager.getStencilStage(renderComp.stencilStage, mat);
                  } else {
                    depthStencil = StencilManager.sharedManager.getStencilStage(renderComp.stencilStage);
                  }
                  dssHash = StencilManager.sharedManager.getStencilHash(renderComp.stencilStage);
                }
                const curDrawBatch = this._currStaticRoot ? this._currStaticRoot._requireDrawBatch() : this._drawBatchPool.alloc();
                curDrawBatch.visFlags = renderComp.node.layer;
                curDrawBatch.inputAssembler = ia;
                curDrawBatch.useLocalData = transform || null;
                if (tex) {
                  curDrawBatch.texture = tex.getGFXTexture();
                  curDrawBatch.sampler = tex.getGFXSampler();
                  curDrawBatch.textureHash = tex.getHash();
                  curDrawBatch.samplerHash = curDrawBatch.sampler.hash;
                }
                curDrawBatch.fillPasses(mat || null, depthStencil, dssHash, null);
                this._batches.push(curDrawBatch);
              }
              commitMiddleware(comp, meshBuffer, indexOffset, indexCount, tex, mat, enableBatch) {
                const texture = tex.getGFXTexture();
                if (enableBatch && this._middlewareEnableBatch && this._middlewareBuffer === meshBuffer && this._currTexture === texture && this._currMaterial.hash === mat.hash && this._middlewareIndexStart + this._middlewareIndexCount === indexOffset && this._currLayer === comp.node.layer) {
                  this._middlewareIndexCount += indexCount;
                } else {
                  this.autoMergeBatches(this._currComponent);
                  this.resetRenderStates();
                  this._currComponent = comp;
                  this._currTexture = texture;
                  this._currSampler = tex.getGFXSampler();
                  this._currTextureHash = tex.getHash();
                  this._currLayer = comp.node.layer;
                  this._currSamplerHash = this._currSampler.hash;
                  this._currHash = 0;
                  this._currTransform = enableBatch ? null : comp.node;
                  this._middlewareEnableBatch = enableBatch;
                  this._middlewareBuffer = meshBuffer;
                  this._currMaterial = mat;
                  this._middlewareIndexStart = indexOffset;
                  this._middlewareIndexCount = indexCount;
                }
                this._currIsMiddleware = true;
              }
              commitModel(comp, model, mat) {
                if (this._currMaterial !== this._emptyMaterial) {
                  this.autoMergeBatches(this._currComponent);
                  this.resetRenderStates();
                }
                let depthStencil = null;
                let dssHash = 0;
                if (mat) {
                  if (comp.stencilStage === Stage.ENTER_LEVEL || comp.stencilStage === Stage.ENTER_LEVEL_INVERTED) {
                    this._insertMaskBatch(comp);
                  } else {
                    comp.stencilStage = StencilManager.sharedManager.stage;
                  }
                  depthStencil = StencilManager.sharedManager.getStencilStage(comp.stencilStage, mat);
                  dssHash = StencilManager.sharedManager.getStencilHash(comp.stencilStage);
                }
                const stamp = cclegacy.director.getTotalFrames();
                if (model) {
                  model.updateTransform(stamp);
                  model.updateUBOs(stamp);
                }
                for (let i = 0; i < model.subModels.length; i++) {
                  const curDrawBatch = this._drawBatchPool.alloc();
                  const subModel = model.subModels[i];
                  curDrawBatch.visFlags = comp.node.layer;
                  curDrawBatch.model = model;
                  curDrawBatch.texture = null;
                  curDrawBatch.sampler = null;
                  curDrawBatch.useLocalData = null;
                  if (!depthStencil) {
                    depthStencil = null;
                  }
                  curDrawBatch.fillPasses(mat, depthStencil, dssHash, subModel.patches);
                  curDrawBatch.inputAssembler = subModel.inputAssembler;
                  curDrawBatch.model.visFlags = curDrawBatch.visFlags;
                  curDrawBatch.descriptorSet = subModel.descriptorSet;
                  this._batches.push(curDrawBatch);
                }
              }
              setupStaticBatch(staticComp, bufferAccessor) {
                this.finishMergeBatches();
                this._staticVBBuffer = bufferAccessor;
                this.currStaticRoot = staticComp;
              }
              endStaticBatch() {
                this.finishMergeBatches();
                this.currStaticRoot = null;
                this._staticVBBuffer = null;
                this.switchBufferAccessor();
              }
              commitStaticBatch(comp) {
                this._batches.concat(comp.drawBatchList);
                this.finishMergeBatches();
              }
              autoMergeBatches(renderComp) {
                if (this._currIsMiddleware) {
                  this.mergeBatchesForMiddleware(renderComp);
                  return;
                }
                const mat = this._currMaterial;
                if (!mat) {
                  return;
                }
                let ia;
                const rd = this._currRenderData;
                const accessor = this._staticVBBuffer;
                if (rd && rd._isMeshBuffer) {
                  ia = rd.requestIA(this.device);
                  if (this._meshDataArray.indexOf(rd) === -1) {
                    this._meshDataArray.push(rd);
                  }
                } else if (accessor) {
                  const bid = this._currBID;
                  const buf = accessor.getMeshBuffer(bid);
                  if (!buf) {
                    return;
                  }
                  const indexCount = buf.indexOffset - this._indexStart;
                  if (indexCount <= 0) return;
                  assertIsTrue(this._indexStart < buf.indexOffset);
                  buf.setDirty();
                  ia = buf.requireFreeIA(this.device);
                  ia.firstIndex = this._indexStart;
                  ia.indexCount = indexCount;
                  this._indexStart = buf.indexOffset;
                }
                this._currBID = -1;
                if (!ia || !this._currTexture) {
                  return;
                }
                let depthStencil = null;
                let dssHash = 0;
                if (renderComp) {
                  if (renderComp.customMaterial !== null) {
                    depthStencil = StencilManager.sharedManager.getStencilStage(renderComp.stencilStage, mat);
                  } else {
                    depthStencil = StencilManager.sharedManager.getStencilStage(renderComp.stencilStage);
                  }
                  dssHash = StencilManager.sharedManager.getStencilHash(renderComp.stencilStage);
                }
                const curDrawBatch = this._currStaticRoot ? this._currStaticRoot._requireDrawBatch() : this._drawBatchPool.alloc();
                curDrawBatch.visFlags = this._currLayer;
                curDrawBatch.texture = this._currTexture;
                curDrawBatch.sampler = this._currSampler;
                curDrawBatch.inputAssembler = ia;
                curDrawBatch.useLocalData = this._currTransform;
                curDrawBatch.textureHash = this._currTextureHash;
                curDrawBatch.samplerHash = this._currSamplerHash;
                curDrawBatch.fillPasses(mat, depthStencil, dssHash, null);
                this._batches.push(curDrawBatch);
              }
              mergeBatchesForMiddleware(renderComp) {
                let depthStencil = null;
                let dssHash = 0;
                renderComp.stencilStage = StencilManager.sharedManager.stage;
                if (renderComp.customMaterial !== null) {
                  depthStencil = StencilManager.sharedManager.getStencilStage(renderComp.stencilStage, this._currMaterial);
                } else {
                  depthStencil = StencilManager.sharedManager.getStencilStage(renderComp.stencilStage);
                }
                dssHash = StencilManager.sharedManager.getStencilHash(renderComp.stencilStage);
                const curDrawBatch = this._currStaticRoot ? this._currStaticRoot._requireDrawBatch() : this._drawBatchPool.alloc();
                curDrawBatch.visFlags = renderComp.node.layer;
                const ia = this._middlewareBuffer.requireFreeIA(this.device);
                ia.firstIndex = this._middlewareIndexStart;
                ia.indexCount = this._middlewareIndexCount;
                curDrawBatch.inputAssembler = ia;
                curDrawBatch.useLocalData = this._currTransform;
                curDrawBatch.texture = this._currTexture;
                curDrawBatch.sampler = this._currSampler;
                curDrawBatch.textureHash = this._currTextureHash;
                curDrawBatch.samplerHash = this._currSamplerHash;
                curDrawBatch.fillPasses(this._currMaterial || null, depthStencil, dssHash, null);
                this._batches.push(curDrawBatch);
                this._currIsMiddleware = false;
                this._middlewareBuffer = null;
              }
              forceMergeBatches(material, frame, renderComp) {
                this._currMaterial = material;
                if (frame) {
                  this._currTexture = frame.getGFXTexture();
                  this._currSampler = frame.getGFXSampler();
                  this._currTextureHash = frame.getHash();
                  this._currSamplerHash = this._currSampler.hash;
                } else {
                  this._currTexture = this._currSampler = null;
                  this._currTextureHash = this._currSamplerHash = 0;
                }
                this._currLayer = renderComp.node.layer;
                this.autoMergeBatches(renderComp);
              }
              resetRenderStates() {
                this._currMaterial = this._emptyMaterial;
                this._currRenderData = null;
                this._currTexture = null;
                this._currComponent = null;
                this._currTransform = null;
                this._currTextureHash = 0;
                this._currSamplerHash = 0;
                this._currLayer = 0;
              }
              finishMergeBatches() {
                this.autoMergeBatches();
                this.resetRenderStates();
              }
              flushMaterial(mat) {
                this._currMaterial = mat;
              }
              _handleUIRenderer(render, finalOpacity, opacityDirty) {
                const renderData = render ? render.renderData : null;
                const vertexCount = renderData ? renderData.vertexCount : 0;
                if (render && render.enabledInHierarchy) {
                  render.fillBuffers(this);
                }
                if (opacityDirty && vertexCount > 0) {
                  switch (render.getFillColorType()) {
                    case RenderEntityFillColorType.COLOR:
                      {
                        updateOpacity(renderData, finalOpacity);
                        break;
                      }
                    case RenderEntityFillColorType.VERTEX:
                      {
                        break;
                      }
                  }
                  const buffer = renderData.getMeshBuffer();
                  if (buffer) {
                    buffer.setDirty();
                  }
                }
              }
              _recordUIRenderer(render, finalOpacity, opacityDirty) {
                const queue = this.getRecordedRendererInfoQueue();
                const info = recordedRendererInfoPool.add();
                info.uiRenderer = render;
                info.finalOpacity = finalOpacity;
                info.opacityDirty = opacityDirty;
                queue.push(info);
                return info;
              }
              _flushRecordedUIRenderers() {
                const queue = this.getRecordedRendererInfoQueue();
                const length = queue.length;
                if (length === 0) return;
                queue.sort((a, b) => a.uiRenderer.priority - b.uiRenderer.priority);
                for (let i = 0; i < length; i++) {
                  const info = queue[i];
                  const render = info.uiRenderer;
                  if (render) {
                    this._handleUIRenderer(render, info.finalOpacity, info.opacityDirty);
                    if (render.enabledInHierarchy) {
                      render.postUpdateAssembler(this);
                    }
                  }
                  info.finalOpacity = 1;
                  info.opacityDirty = false;
                  info.uiRenderer = null;
                }
                queue.length = 0;
              }
              walk(node, level = 0) {
                if (!node.activeInHierarchy) {
                  return;
                }
                const children = node.children;
                const uiProps = node._uiProps;
                const render = uiProps.uiComp;
                const parentOpacity = this._pOpacity;
                let opacity = parentOpacity;
                const selfOpacity = render && render.color ? render.color.a / 255 : 1;
                this._pOpacity = opacity *= selfOpacity * uiProps.localOpacity;
                uiProps.setOpacity(opacity);
                const visable = !approx(opacity, 0, EPSILON);
                if (visable) {
                  if (uiProps.colorDirty) {
                    this._opacityDirty++;
                  }
                  if (render) {
                    if (sorting2DCount > 0) {
                      if (render.stencilStage === Stage.ENTER_LEVEL || render.stencilStage === Stage.ENTER_LEVEL_INVERTED) {
                        this._flushRecordedUIRenderers();
                        this.autoMergeBatches(this._currComponent);
                        this.resetRenderStates();
                      }
                      this._recordUIRenderer(render, opacity, !!this._opacityDirty);
                    } else {
                      this._handleUIRenderer(render, opacity, !!this._opacityDirty);
                    }
                  }
                  if (children.length > 0 && !node._static) {
                    for (let i = 0; i < children.length; ++i) {
                      const child = children[i];
                      this.walk(child, level);
                    }
                  }
                  if (uiProps.colorDirty) {
                    this._opacityDirty--;
                    uiProps.colorDirty = false;
                  }
                }
                this._pOpacity = parentOpacity;
                if (render && render.enabledInHierarchy) {
                  if (visable && (render.stencilStage === Stage.ENTER_LEVEL || render.stencilStage === Stage.ENTER_LEVEL_INVERTED)) {
                    if (sorting2DCount > 0) {
                      this._flushRecordedUIRenderers();
                    }
                    if (StencilManager.sharedManager.getMaskStackSize() > 0) {
                      this.autoMergeBatches(this._currComponent);
                      this.resetRenderStates();
                      StencilManager.sharedManager.exitMask();
                    }
                  }
                }
                level += 1;
              }
              _screenSort(a, b) {
                return a.node.siblingIndex - b.node.siblingIndex;
              }
              _releaseDescriptorSetCache(textureHash, sampler = null) {
                {
                  this._nativeObj.releaseDescriptorSetCache(textureHash, sampler);
                }
              }
              _createClearModel() {
                if (!this._maskClearModel) {
                  this._maskClearMtl = builtinResMgr.get('default-clear-stencil');
                  this._maskClearModel = cclegacy.director.root.createModel(Model);
                  const stride = getAttributeStride(vfmt);
                  const gfxDevice = deviceManager.gfxDevice;
                  const vertexBuffer = gfxDevice.createBuffer(new BufferInfo(BufferUsageBit.VERTEX | BufferUsageBit.TRANSFER_DST, MemoryUsageBit.DEVICE, 4 * stride, stride));
                  const vb = new Float32Array([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0]);
                  vertexBuffer.update(vb);
                  const indexBuffer = gfxDevice.createBuffer(new BufferInfo(BufferUsageBit.INDEX | BufferUsageBit.TRANSFER_DST, MemoryUsageBit.DEVICE, 6 * Uint16Array.BYTES_PER_ELEMENT, Uint16Array.BYTES_PER_ELEMENT));
                  const ib = new Uint16Array([0, 1, 2, 2, 1, 3]);
                  indexBuffer.update(ib);
                  this._maskModelMesh = new RenderingSubMesh([vertexBuffer], vfmt, PrimitiveMode.TRIANGLE_LIST, indexBuffer);
                  this._maskModelMesh.subMeshIdx = 0;
                  this._maskClearModel.initSubModel(0, this._maskModelMesh, this._maskClearMtl);
                }
              }
              _insertMaskBatch(comp) {
                this.autoMergeBatches(this._currComponent);
                this.resetRenderStates();
                this._createClearModel();
                this._maskClearModel.node = this._maskClearModel.transform = comp.node;
                const stencilManager = StencilManager.sharedManager;
                stencilManager.pushMask(1);
                const stage = stencilManager.clear(comp);
                let depthStencil = null;
                let dssHash = 0;
                const mat = this._maskClearMtl;
                if (mat) {
                  depthStencil = stencilManager.getStencilStage(stage, mat);
                  dssHash = stencilManager.getStencilHash(stage);
                }
                const model = this._maskClearModel;
                const stamp = cclegacy.director.getTotalFrames();
                if (model) {
                  model.updateTransform(stamp);
                  model.updateUBOs(stamp);
                }
                for (let i = 0; i < model.subModels.length; i++) {
                  const curDrawBatch = this._drawBatchPool.alloc();
                  const subModel = model.subModels[i];
                  curDrawBatch.visFlags = comp.node.layer;
                  curDrawBatch.model = model;
                  curDrawBatch.texture = null;
                  curDrawBatch.sampler = null;
                  curDrawBatch.useLocalData = null;
                  if (!depthStencil) {
                    depthStencil = null;
                  }
                  curDrawBatch.fillPasses(mat, depthStencil, dssHash, subModel.patches);
                  curDrawBatch.inputAssembler = subModel.inputAssembler;
                  curDrawBatch.model.visFlags = curDrawBatch.visFlags;
                  curDrawBatch.descriptorSet = subModel.descriptorSet;
                  this._batches.push(curDrawBatch);
                }
                stencilManager.enableMask();
              }
              syncMeshBuffersToNative(accId, buffers) {
                {
                  const nativeBuffers = buffers.map(buf => buf.nativeObj);
                  this._nativeObj.syncMeshBuffersToNative(accId, nativeBuffers);
                }
              }
            } exports("B", Batcher2D);
            class LocalDescriptorSet {
              getDescriptorSet() {
                return this._descriptorSet;
              }
              constructor() {
                this._descriptorSet = null;
                this._transform = null;
                this._textureHash = 0;
                this._samplerHash = 0;
                this._localBuffer = null;
                this._transformUpdate = true;
                const device = deviceManager.gfxDevice;
                this._localData = new Float32Array(UBOLocalEnum.COUNT);
                this._localBuffer = device.createBuffer(new BufferInfo(BufferUsageBit.UNIFORM | BufferUsageBit.TRANSFER_DST, MemoryUsageBit.HOST | MemoryUsageBit.DEVICE, UBOLocalEnum.SIZE, UBOLocalEnum.SIZE));
              }
              initialize(batch) {
                const device = deviceManager.gfxDevice;
                this._transform = batch.useLocalData;
                this._textureHash = batch.textureHash;
                this._samplerHash = batch.samplerHash;
                _dsInfo.layout = batch.passes[0].localSetLayout;
                this._descriptorSet = device.createDescriptorSet(_dsInfo);
                this._descriptorSet.bindBuffer(UBOLocalEnum.BINDING, this._localBuffer);
                const binding = ModelLocalBindings.SAMPLER_SPRITE;
                this._descriptorSet.bindTexture(binding, batch.texture);
                this._descriptorSet.bindSampler(binding, batch.sampler);
                this._descriptorSet.update();
                this._transformUpdate = true;
              }
              updateTransform(transform) {
                if (transform === this._transform) return;
                this._transform = transform;
                this._transformUpdate = true;
                this.uploadLocalData();
              }
              equals(transform, textureHash, samplerHash) {
                return this._transform === transform && this._textureHash === textureHash && this._samplerHash === samplerHash;
              }
              reset() {
                this._transform = null;
                this._textureHash = 0;
                this._samplerHash = 0;
              }
              destroy() {
                if (this._localBuffer) {
                  this._localBuffer.destroy();
                  this._localBuffer = null;
                }
                if (this._descriptorSet) {
                  this._descriptorSet.destroy();
                  this._descriptorSet = null;
                }
                this._localData = null;
              }
              isValid() {
                return this._transform && this._transform.isValid;
              }
              uploadLocalData() {
                const node = this._transform;
                if (node.hasChangedFlags || node.isTransformDirty()) {
                  node.updateWorldTransform();
                  this._transformUpdate = true;
                }
                if (this._transformUpdate) {
                  const worldMatrix = node.worldMatrix;
                  Mat4.toArray(this._localData, worldMatrix, UBOLocalEnum.MAT_WORLD_OFFSET);
                  Mat4.invert(m4_1, worldMatrix);
                  Mat4.transpose(m4_1, m4_1);
                  Mat4.toArray(this._localData, m4_1, UBOLocalEnum.MAT_WORLD_IT_OFFSET);
                  this._localBuffer.update(this._localData);
                  this._transformUpdate = false;
                }
              }
            }
            class DescriptorSetCache {
              constructor() {
                this._descriptorSetCache = new Map();
                this._dsCacheHashByTexture = new Map();
                this._localDescriptorSetCache = [];
                this._localCachePool = new Pool(() => new LocalDescriptorSet(), 16, obj => obj.destroy());
              }
              getDescriptorSet(batch) {
                if (batch.useLocalData) {
                  const caches = this._localDescriptorSetCache;
                  for (let i = 0, len = caches.length; i < len; i++) {
                    const cache = caches[i];
                    if (cache.equals(batch.useLocalData, batch.textureHash, batch.samplerHash)) {
                      return cache.getDescriptorSet();
                    }
                  }
                  const localDs = this._localCachePool.alloc();
                  localDs.initialize(batch);
                  this._localDescriptorSetCache.push(localDs);
                  return localDs.getDescriptorSet();
                } else {
                  const hash = batch.textureHash ^ batch.samplerHash;
                  if (this._descriptorSetCache.has(hash)) {
                    return this._descriptorSetCache.get(hash);
                  } else {
                    _dsInfo.layout = batch.passes[0].localSetLayout;
                    const descriptorSet = deviceManager.gfxDevice.createDescriptorSet(_dsInfo);
                    const binding = ModelLocalBindings.SAMPLER_SPRITE;
                    descriptorSet.bindTexture(binding, batch.texture);
                    descriptorSet.bindSampler(binding, batch.sampler);
                    descriptorSet.update();
                    this._descriptorSetCache.set(hash, descriptorSet);
                    this._dsCacheHashByTexture.set(batch.textureHash, hash);
                    return descriptorSet;
                  }
                }
              }
              update() {
                const caches = this._localDescriptorSetCache;
                const length = caches.length;
                if (length === 0) {
                  return;
                }
                const uselessArray = [];
                for (let i = 0; i < length; i++) {
                  const value = caches[i];
                  if (value.isValid()) {
                    value.uploadLocalData();
                  } else {
                    value.reset();
                    const pos = caches.indexOf(value);
                    uselessArray.push(pos);
                  }
                }
                for (let i = uselessArray.length - 1; i >= 0; i--) {
                  const index = uselessArray[i];
                  const localDs = caches[index];
                  caches.splice(index, 1);
                  this._localCachePool.free(localDs);
                }
              }
              reset() {
                const caches = this._localDescriptorSetCache;
                const length = caches.length;
                for (let i = 0; i < length; i++) {
                  const value = caches[i];
                  this._localCachePool.free(value);
                }
                this._localDescriptorSetCache.length = 0;
              }
              releaseDescriptorSetCache(textureHash) {
                const key = this._dsCacheHashByTexture.get(textureHash);
                if (key && this._descriptorSetCache.has(key)) {
                  this._descriptorSetCache.get(key).destroy();
                  this._descriptorSetCache.delete(key);
                  this._dsCacheHashByTexture.delete(textureHash);
                }
              }
              destroy() {
                for (const value of this._descriptorSetCache.values()) {
                  value.destroy();
                }
                this._descriptorSetCache.clear();
                this._dsCacheHashByTexture.clear();
                this._localDescriptorSetCache.length = 0;
                this._localCachePool.destroy();
              }
            }
            cclegacy.internal.Batcher2D = Batcher2D;

        })
    };
}));
