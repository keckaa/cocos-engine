System.register(['./node-event-bdeBGzxc.js', './index-DuJlV67f.js', './global-exports-h5aS7I8G.js', './system-info-DPlhJ1GK.js', './builtin-res-mgr.jsb-DI_DxWAn.js', './director-C7LA2CyA.js', './rendering-sub-mesh.jsb-DBGdHOi2.js', './asset.jsb-BaKWAoNp.js', './scene-asset.jsb-DPwy4RPu.js', './prefab-CPcDRscV.js', './render-texture.jsb-BSaEQkqH.js', './index.jsb-D91V585t.js', './device-DYzS-TSw.js', './deprecated-DBFjT-9T.js', './pipeline-sub-state.jsb-BJuV4LAv.js', './murmurhash2_gc-CyPc09FF.js', './define-BElxFVlb.js', './layers-YjzJ_euR.js', './find-DruSecV1.js', './renderer-D6GBU838.js', './sorting-layers-CC2tE0Mf.js'], (function (exports) {
    'use strict';
    var NodeEventType, Component, _applyDecoratedDescriptor, sys, Color, Vec2, Vec3, Mat4, Rect, ccclass, disallowMultiple, applyDecoratedInitializer, executionOrder, approx, EPSILON, visibleRect, AABB, Size, serializable, type, override, requireComponent, cclegacy, assertIsTrue, getError, warnID, Pool, macro, errorID, assertID, assert, ccenum, builtinResMgr, director, DirectorEvent, uiRendererManager, Material, AttributeName, Attribute, Format, FormatInfos, API, Feature, BufferInfo, BufferUsageBit, MemoryUsageBit, InputAssemblerInfo, ComparisonFunc, StencilOp, BlendFactor, BlendOp, ColorMask, DepthStencilState, murmurhash2_32_gc, RecyclePool, Renderer, SortingLayers;
    return {
        setters: [function (module) {
            NodeEventType = module.N;
            Component = module.C;
            _applyDecoratedDescriptor = module._;
        }, function (module) {
            sys = module.f;
            Color = module.C;
            Vec2 = module.V;
            Vec3 = module.g;
            Mat4 = module.M;
            Rect = module.D;
            ccclass = module.c;
            disallowMultiple = module.d;
            applyDecoratedInitializer = module.a;
            executionOrder = module.E;
            approx = module.W;
            EPSILON = module.X;
            visibleRect = module.a4;
            AABB = module.a1;
            Size = module.Y;
            serializable = module.s;
            type = module.t;
            override = module.o;
            requireComponent = module.r;
        }, function (module) {
            cclegacy = module.c;
        }, function (module) {
            assertIsTrue = module.k;
            getError = module.g;
            warnID = module.w;
            Pool = module.P;
            macro = module.y;
            errorID = module.j;
            assertID = module.K;
            assert = module.A;
            ccenum = module.q;
        }, function (module) {
            builtinResMgr = module.b;
        }, function (module) {
            director = module.d;
            DirectorEvent = module.D;
            uiRendererManager = module.b;
        }, null, null, null, function (module) {
            Material = module.M;
        }, null, null, function (module) {
            AttributeName = module.x;
            Attribute = module.J;
            Format = module.F;
            FormatInfos = module.a;
            API = module.w;
            Feature = module.ak;
            BufferInfo = module.K;
            BufferUsageBit = module.L;
            MemoryUsageBit = module.N;
            InputAssemblerInfo = module.X;
            ComparisonFunc = module.d;
            StencilOp = module.e;
            BlendFactor = module.f;
            BlendOp = module.h;
            ColorMask = module.i;
        }, null, function (module) {
            DepthStencilState = module.D;
        }, function (module) {
            murmurhash2_32_gc = module.m;
        }, function (module) {
            RecyclePool = module.R;
        }, null, null, function (module) {
            Renderer = module.R;
        }, function (module) {
            SortingLayers = module.S;
        }],
        execute: (function () {

            exports({
                f: getComponentPerVertex,
                g: getAttributeStride
            });

            const ATTR_POSITION = AttributeName.ATTR_POSITION;
            const ATTR_COLOR = AttributeName.ATTR_COLOR;
            const ATTR_TEX_COORD = AttributeName.ATTR_TEX_COORD;
            const ATTR_COLOR2 = AttributeName.ATTR_COLOR2;
            const vfmt = exports("c", [new Attribute(ATTR_POSITION, Format.RGB32F)]);
            const vfmtPosColor = exports("e", [new Attribute(ATTR_POSITION, Format.RGB32F), new Attribute(ATTR_COLOR, Format.RGBA32F)]);
            const vfmtPosUvColor = exports("v", [new Attribute(ATTR_POSITION, Format.RGB32F), new Attribute(ATTR_TEX_COORD, Format.RG32F), new Attribute(ATTR_COLOR, Format.RGBA32F)]);
            const vfmtPosUvColor4B = exports("m", [new Attribute(ATTR_POSITION, Format.RGB32F), new Attribute(ATTR_TEX_COORD, Format.RG32F), new Attribute(ATTR_COLOR, Format.RGBA8, true)]);
            const vfmtPosUvTwoColor = [new Attribute(ATTR_POSITION, Format.RGB32F), new Attribute(ATTR_TEX_COORD, Format.RG32F), new Attribute(ATTR_COLOR, Format.RGBA32F), new Attribute(ATTR_COLOR2, Format.RGBA32F)];
            const vfmtPosUvTwoColor4B = exports("n", [new Attribute(ATTR_POSITION, Format.RGB32F), new Attribute(ATTR_TEX_COORD, Format.RG32F), new Attribute(ATTR_COLOR, Format.RGBA8, true), new Attribute(ATTR_COLOR2, Format.RGBA8, true)]);
            function getComponentPerVertex(attrs) {
              let count = 0;
              for (let i = 0; i < attrs.length; i++) {
                const attr = attrs[i];
                const info = FormatInfos[attr.format];
                count += info.count;
              }
              return count;
            }
            function getAttributeStride(attrs) {
              let count = 0;
              for (let i = 0; i < attrs.length; i++) {
                const attr = attrs[i];
                const info = FormatInfos[attr.format];
                count += info.size;
              }
              return count;
            }
            cclegacy.internal.vfmtPosUvColor = vfmtPosUvColor;
            cclegacy.internal.vfmtPosUvTwoColor = vfmtPosUvTwoColor;
            cclegacy.internal.vfmtPosUvColor4B = vfmtPosUvColor4B;
            cclegacy.internal.vfmtPosUvTwoColor4B = vfmtPosUvTwoColor4B;

            var vertexFormat = /*#__PURE__*/Object.freeze({
                __proto__: null,
                getAttributeStride: getAttributeStride,
                getComponentPerVertex: getComponentPerVertex,
                vfmt: vfmt,
                vfmtPosColor: vfmtPosColor,
                vfmtPosUvColor: vfmtPosUvColor,
                vfmtPosUvColor4B: vfmtPosUvColor4B,
                vfmtPosUvTwoColor: vfmtPosUvTwoColor,
                vfmtPosUvTwoColor4B: vfmtPosUvTwoColor4B
            });
            exports("p", vertexFormat);

            const NativeRenderDrawInfo = n2d.RenderDrawInfo;
            n2d.Batcher2d;
            const NativeUIMeshBuffer = n2d.UIMeshBuffer;
            const NativeRenderEntity = n2d.RenderEntity;
            const NativeUIModelProxy = exports("N", n2d.UIModelProxy);
            n2d.StencilManager;

            var MeshBufferSharedBufferView;
            (function (MeshBufferSharedBufferView) {
              MeshBufferSharedBufferView[MeshBufferSharedBufferView["byteOffset"] = 0] = "byteOffset";
              MeshBufferSharedBufferView[MeshBufferSharedBufferView["vertexOffset"] = 1] = "vertexOffset";
              MeshBufferSharedBufferView[MeshBufferSharedBufferView["indexOffset"] = 2] = "indexOffset";
              MeshBufferSharedBufferView[MeshBufferSharedBufferView["dirty"] = 3] = "dirty";
              MeshBufferSharedBufferView[MeshBufferSharedBufferView["count"] = 4] = "count";
            })(MeshBufferSharedBufferView || (MeshBufferSharedBufferView = {}));
            const IA_POOL_USED_SCALE = 1 / 2;
            class MeshBuffer {
              get attributes() {
                return this._attributes;
              }
              get vertexFormatBytes() {
                return this._vertexFormatBytes;
              }
              get byteOffset() {
                return this._byteOffset;
              }
              set byteOffset(val) {
                this._byteOffset = val;
                {
                  this._sharedBuffer[MeshBufferSharedBufferView.byteOffset] = val;
                }
              }
              get vertexOffset() {
                return this._vertexOffset;
              }
              set vertexOffset(val) {
                this._vertexOffset = val;
                {
                  this._sharedBuffer[MeshBufferSharedBufferView.vertexOffset] = val;
                }
              }
              get indexOffset() {
                return this._indexOffset;
              }
              set indexOffset(val) {
                this._indexOffset = val;
                {
                  this._sharedBuffer[MeshBufferSharedBufferView.indexOffset] = val;
                }
              }
              get dirty() {
                return this._dirty;
              }
              set dirty(val) {
                this._dirty = val;
                {
                  this._sharedBuffer[MeshBufferSharedBufferView.dirty] = val ? 1 : 0;
                }
              }
              get floatsPerVertex() {
                return this._floatsPerVertex;
              }
              set floatsPerVertex(val) {
                this._floatsPerVertex = val;
              }
              get vData() {
                return this._vData;
              }
              set vData(val) {
                this._vData = val;
                {
                  this._nativeObj.vData = val;
                }
              }
              get iData() {
                return this._iData;
              }
              set iData(val) {
                this._iData = val;
                {
                  this._nativeObj.iData = val;
                }
              }
              get nativeObj() {
                return this._nativeObj;
              }
              get sharedBuffer() {
                return this._sharedBuffer;
              }
              initSharedBuffer() {
                {
                  this._sharedBuffer = new Uint32Array(MeshBufferSharedBufferView.count);
                }
              }
              syncSharedBufferToNative() {
                {
                  this._nativeObj.syncSharedBufferToNative(this._sharedBuffer);
                }
              }
              constructor() {
                this._byteOffset = 0;
                this._vertexOffset = 0;
                this._indexOffset = 0;
                this._dirty = false;
                this._floatsPerVertex = 0;
                this._vData = null;
                this._iData = null;
                this._vertexFormatBytes = 0;
                this._initVDataCount = 0;
                this._initIDataCount = 0;
                this._attributes = null;
                this._iaPool = [];
                this._iaInfo = null;
                this._nextFreeIAHandle = 0;
                {
                  this._nativeObj = new NativeUIMeshBuffer();
                  this.initSharedBuffer();
                  this.syncSharedBufferToNative();
                }
              }
              initialize(device, attrs, vFloatCount, iCount) {
                this._initVDataCount = vFloatCount;
                this._initIDataCount = iCount;
                this._attributes = attrs;
                this.floatsPerVertex = getAttributeStride(attrs) >> 2;
                var vDataCountLimit = 65536;
                const glApi = device.gfxAPI;
                if (glApi === API.WEBGPU || glApi === API.WEBGL2 || glApi === API.WEBGL && device.hasFeature(Feature.ELEMENT_INDEX_UINT)) {
                  vDataCountLimit = 4294967295;
                }
                assertIsTrue(this._initVDataCount / this._floatsPerVertex < vDataCountLimit, getError(9005));
                if (!this.vData || !this.iData) {
                  this.vData = new Float32Array(this._initVDataCount);
                  this.iData = new Uint16Array(this._initIDataCount);
                }
                this._iaPool.push(this.createNewIA(device));
                {
                  this._nativeObj.initialize(attrs);
                }
              }
              reset() {
                this._nextFreeIAHandle = 0;
                this.dirty = false;
              }
              destroy() {
                this.reset();
                this._attributes = null;
                this._iaInfo = null;
                this.vData = null;
                this.iData = null;
                for (let i = 0; i < this._iaPool.length; ++i) {
                  const iaRef = this._iaPool[i];
                  const vertexBuffer0 = iaRef.vertexBuffers[0];
                  if (vertexBuffer0) {
                    vertexBuffer0.destroy();
                  }
                  const indexBuffer = iaRef.indexBuffer;
                  if (indexBuffer) {
                    indexBuffer.destroy();
                  }
                  iaRef.ia.destroy();
                }
                this._iaPool.length = 0;
              }
              setDirty() {
                this.dirty = true;
              }
              request(vertexCount, indexCount) {
                warnID(9002);
                return false;
              }
              requireFreeIA(device) {
                if (this._iaPool.length <= this._nextFreeIAHandle) {
                  this._iaPool.push(this.createNewIA(device));
                }
                const ia = this._iaPool[this._nextFreeIAHandle++].ia;
                return ia;
              }
              recycleIA(ia) {
                const pool = this._iaPool;
                for (let i = 0; i < this._nextFreeIAHandle; ++i) {
                  if (ia === pool[i].ia) {
                    const iaRef = pool[i];
                    pool[i] = pool[--this._nextFreeIAHandle];
                    pool[this._nextFreeIAHandle] = iaRef;
                    return;
                  }
                }
              }
              checkCapacity(vertexCount, indexCount) {
                const maxVertex = (this.vertexOffset + vertexCount) * this._floatsPerVertex;
                const maxIndex = this.indexOffset + indexCount;
                if (maxVertex > this._initVDataCount || maxIndex > this._initIDataCount) {
                  return false;
                }
                return true;
              }
              uploadBuffers() {
                if (this.byteOffset === 0 || !this._dirty) {
                  return;
                }
                const iOS14 = sys.__isWebIOS14OrIPadOS14Env;
                const submitCount = iOS14 ? this._nextFreeIAHandle : 1;
                if (iOS14 && submitCount / this._iaPool.length < IA_POOL_USED_SCALE) {
                  const count = submitCount / IA_POOL_USED_SCALE;
                  const length = this._iaPool.length;
                  for (let i = length - 1; i >= count; i--) {
                    const iaRef = this._iaPool[i];
                    if (iaRef.vertexBuffers[0]) {
                      iaRef.vertexBuffers[0].destroy();
                    }
                    if (iaRef.indexBuffer) {
                      iaRef.indexBuffer.destroy();
                    }
                    iaRef.ia.destroy();
                  }
                  this._iaPool.length = count;
                }
                const byteCount = this.byteOffset;
                const indexCount = this.indexOffset;
                for (let i = 0; i < submitCount; ++i) {
                  const iaRef = this._iaPool[i];
                  const verticesData = new Float32Array(this.vData.buffer, 0, byteCount >> 2);
                  const indicesData = new Uint16Array(this.iData.buffer, 0, indexCount);
                  const vertexBuffer = iaRef.vertexBuffers[0];
                  if (byteCount > vertexBuffer.size) {
                    vertexBuffer.resize(byteCount);
                  }
                  vertexBuffer.update(verticesData);
                  if (indexCount * 2 > iaRef.indexBuffer.size) {
                    iaRef.indexBuffer.resize(indexCount * 2);
                  }
                  iaRef.indexBuffer.update(indicesData);
                }
                this.dirty = false;
              }
              createNewIA(device) {
                let ia;
                let vertexBuffers;
                let indexBuffer;
                if (sys.__isWebIOS14OrIPadOS14Env || !this._iaPool[0]) {
                  const vbStride = this._vertexFormatBytes = this._floatsPerVertex * Float32Array.BYTES_PER_ELEMENT;
                  const ibStride = Uint16Array.BYTES_PER_ELEMENT;
                  const vertexBuffer = device.createBuffer(new BufferInfo(BufferUsageBit.VERTEX | BufferUsageBit.TRANSFER_DST, MemoryUsageBit.HOST | MemoryUsageBit.DEVICE, vbStride, vbStride));
                  indexBuffer = device.createBuffer(new BufferInfo(BufferUsageBit.INDEX | BufferUsageBit.TRANSFER_DST, MemoryUsageBit.HOST | MemoryUsageBit.DEVICE, ibStride, ibStride));
                  vertexBuffers = [vertexBuffer];
                  this._iaInfo = new InputAssemblerInfo(this._attributes, vertexBuffers, indexBuffer);
                  ia = device.createInputAssembler(this._iaInfo);
                } else {
                  ia = device.createInputAssembler(this._iaInfo);
                  vertexBuffers = this._iaInfo.vertexBuffers;
                  indexBuffer = this._iaInfo.indexBuffer;
                }
                return {
                  ia,
                  vertexBuffers,
                  indexBuffer
                };
              }
            } exports("o", MeshBuffer);

            class BufferAccessor {
              get attributes() {
                return this._attributes;
              }
              get vertexFormatBytes() {
                return this._vertexFormatBytes;
              }
              get floatsPerVertex() {
                return this._floatsPerVertex;
              }
              constructor(device, attributes) {
                this._buffers = [];
                this._device = device;
                this._attributes = attributes;
                this._floatsPerVertex = getAttributeStride(attributes) >> 2;
                this._vertexFormatBytes = this._floatsPerVertex * Float32Array.BYTES_PER_ELEMENT;
              }
              initialize() {}
              reset() {}
              request(vertexCount = 4, indexCount = 6) {}
              appendBuffers(vertices, indices) {}
              uploadBuffers() {}
              destroy() {
                this._attributes.length = 0;
              }
            }

            const _entryPool = new Pool(() => ({
              offset: 0,
              length: 0
            }), 32);
            class StaticVBChunk {
              get ib() {
                return this._ib;
              }
              constructor(vertexAccessor, bufferId, meshBuffer, vertexOffset, vb, indexCount) {
                this.vertexAccessor = vertexAccessor;
                this.bufferId = bufferId;
                this.meshBuffer = meshBuffer;
                this.vertexOffset = vertexOffset;
                this.vb = vb;
                this.indexCount = indexCount;
                {
                  this._ib = new Uint16Array(indexCount);
                }
                assertIsTrue(meshBuffer === vertexAccessor.getMeshBuffer(bufferId));
              }
              setIndexBuffer(indices) {
                {
                  assertIsTrue(indices.length === this.ib.length);
                  for (let i = 0; i < indices.length; ++i) {
                    const vid = indices[i];
                    this._ib[i] = this.vertexOffset + vid;
                  }
                }
              }
            }
            class StaticVBAccessor extends BufferAccessor {
              get id() {
                return this._id;
              }
              constructor(device, attributes, vCount, iCount) {
                super(device, attributes);
                this._freeLists = [];
                this._vCount = 0;
                this._iCount = 0;
                this._id = 0;
                this._vCount = vCount || Math.floor(macro.BATCHER2D_MEM_INCREMENT * 1024 / this._vertexFormatBytes);
                this._iCount = iCount || this._vCount * StaticVBAccessor.IB_SCALE;
                this._id = StaticVBAccessor.generateID();
                this._allocateBuffer();
              }
              destroy() {
                for (let i = 0; i < this._buffers.length; ++i) {
                  this._buffers[i].destroy();
                  const freeList = this._freeLists[i];
                  for (let j = 0; j < freeList.length; ++j) {
                    _entryPool.free(freeList[j]);
                  }
                }
                this._buffers.length = 0;
                this._freeLists.length = 0;
                super.destroy();
              }
              reset() {
                for (let i = 0; i < this._buffers.length; ++i) {
                  const buffer = this._buffers[i];
                  buffer.indexOffset = 0;
                  buffer.reset();
                }
              }
              getVertexBuffer(bid) {
                return this._buffers[bid].vData;
              }
              getIndexBuffer(bid) {
                return this._buffers[bid].iData;
              }
              getMeshBuffer(bid) {
                return this._buffers[bid];
              }
              uploadBuffers() {
                for (let i = 0; i < this._buffers.length; ++i) {
                  const firstEntry = this._freeLists[i][0];
                  const buffer = this._buffers[i];
                  if (!firstEntry || firstEntry.length < buffer.vData.byteLength) {
                    buffer.uploadBuffers();
                  }
                }
              }
              appendIndices(bufferId, indices) {
                const buf = this._buffers[bufferId];
                const iCount = indices.length;
                if (iCount) {
                  const needLength = buf.indexOffset + indices.length;
                  if (buf.iData.length < needLength) {
                    const expansionLength = Math.floor(1.25 * needLength);
                    const newIData = new Uint16Array(expansionLength);
                    newIData.set(buf.iData);
                    buf.iData = newIData;
                  }
                  buf.iData.set(indices, buf.indexOffset);
                  buf.indexOffset += indices.length;
                }
              }
              allocateChunk(vertexCount, indexCount) {
                const byteLength = vertexCount * this.vertexFormatBytes;
                if (vertexCount > this._vCount || indexCount > this._iCount) {
                  errorID(9004, byteLength);
                  return null;
                }
                let buf = null;
                let freeList;
                let bid = 0;
                let eid = -1;
                let entry = null;
                for (let i = 0; i < this._buffers.length; ++i) {
                  buf = this._buffers[i];
                  freeList = this._freeLists[i];
                  for (let e = 0; e < freeList.length; ++e) {
                    if (freeList[e].length >= byteLength) {
                      entry = freeList[e];
                      bid = i;
                      eid = e;
                      break;
                    }
                  }
                  if (entry) break;
                }
                if (!entry) {
                  bid = this._allocateBuffer();
                  buf = this._buffers[bid];
                  if (buf) {
                    eid = 0;
                    entry = this._freeLists[bid][eid];
                  }
                }
                if (entry) {
                  const vertexOffset = entry.offset / this.vertexFormatBytes;
                  assertIsTrue(Number.isInteger(vertexOffset));
                  const vb = new Float32Array(buf.vData.buffer, entry.offset, byteLength >> 2).fill(0);
                  this._allocateChunkFromEntry(bid, eid, entry, byteLength);
                  return new StaticVBChunk(this, bid, buf, vertexOffset, vb, indexCount);
                } else {
                  return null;
                }
              }
              recycleChunk(chunk) {
                const freeList = this._freeLists[chunk.bufferId];
                const buf = this._buffers[chunk.bufferId];
                let offset = chunk.vertexOffset * this.vertexFormatBytes;
                let bytes = chunk.vb.byteLength;
                if (bytes === 0) return;
                let recycled = false;
                let i = 0;
                let prevEntry = null;
                let nextEntry = freeList[i];
                while (nextEntry && nextEntry.offset < offset) {
                  prevEntry = nextEntry;
                  nextEntry = freeList[++i];
                }
                if (prevEntry) {
                  const distance = offset - (prevEntry.offset + prevEntry.length);
                  assertIsTrue(distance >= 0);
                  if (distance === 0) {
                    prevEntry.length += bytes;
                    offset = prevEntry.offset;
                    bytes = prevEntry.length;
                    if (nextEntry && nextEntry.offset - (offset + bytes) === 0) {
                      prevEntry.length += nextEntry.length;
                      freeList.splice(i, 1);
                      _entryPool.free(nextEntry);
                      nextEntry = null;
                    }
                    recycled = true;
                  }
                }
                if (!recycled && nextEntry) {
                  const distance = nextEntry.offset - (offset + bytes);
                  assertIsTrue(distance >= 0);
                  if (distance === 0) {
                    nextEntry.offset = offset;
                    nextEntry.length += bytes;
                  } else {
                    const newEntry = _entryPool.alloc();
                    newEntry.offset = offset;
                    newEntry.length = bytes;
                    freeList.splice(i, 0, newEntry);
                  }
                  recycled = true;
                }
                if (recycled) {
                  if (offset + bytes === buf.byteOffset) {
                    buf.byteOffset = offset;
                  }
                } else {
                  const newEntry = _entryPool.alloc();
                  newEntry.offset = offset;
                  newEntry.length = bytes;
                  freeList.push(newEntry);
                }
              }
              _allocateChunkFromEntry(bid, eid, entry, bytes) {
                const remaining = entry.length - bytes;
                const offset = entry.offset + bytes;
                const buf = this._buffers[bid];
                if (buf.byteOffset < offset) {
                  buf.byteOffset = offset;
                }
                assertID(remaining >= 0, 9004, bid, entry.offset, entry.length);
                if (remaining === 0) {
                  this._freeLists[bid].splice(eid, 1);
                  _entryPool.free(entry);
                } else {
                  entry.offset += bytes;
                  entry.length = remaining;
                }
              }
              _allocateBuffer() {
                assertID(this._buffers.length === this._freeLists.length, 9003);
                const buffer = new MeshBuffer();
                const vFloatCount = this._vCount * this._floatsPerVertex;
                buffer.initialize(this._device, this._attributes, vFloatCount, this._iCount);
                this._buffers.push(buffer);
                const entry = _entryPool.alloc();
                entry.offset = 0;
                entry.length = buffer.vData.byteLength;
                const freeList = [entry];
                this._freeLists.push(freeList);
                const batcher = director.root.batcher2D;
                batcher.syncMeshBuffersToNative(this.id, this._buffers);
                return this._buffers.length - 1;
              }
              static generateID() {
                return StaticVBAccessor.ID_COUNT++;
              }
            } exports("a", StaticVBAccessor);
            StaticVBAccessor.IB_SCALE = 4;
            StaticVBAccessor.ID_COUNT = 0;

            const bitIndexForIsMeshBuffer = 0;
            const bitIndexForIsVertexPositionInWorld = 1;
            let AttrUInt8ArrayView;
            (function (AttrUInt8ArrayView) {
              AttrUInt8ArrayView[AttrUInt8ArrayView["DrawInfoType"] = 0] = "DrawInfoType";
              AttrUInt8ArrayView[AttrUInt8ArrayView["VertDirty"] = 1] = "VertDirty";
              AttrUInt8ArrayView[AttrUInt8ArrayView["BooleanValues"] = 2] = "BooleanValues";
              AttrUInt8ArrayView[AttrUInt8ArrayView["Stride"] = 3] = "Stride";
              AttrUInt8ArrayView[AttrUInt8ArrayView["Count"] = 4] = "Count";
            })(AttrUInt8ArrayView || (AttrUInt8ArrayView = {}));
            let AttrUInt16ArrayView;
            (function (AttrUInt16ArrayView) {
              AttrUInt16ArrayView[AttrUInt16ArrayView["BufferID"] = 0] = "BufferID";
              AttrUInt16ArrayView[AttrUInt16ArrayView["AccessorID"] = 1] = "AccessorID";
              AttrUInt16ArrayView[AttrUInt16ArrayView["Count"] = 2] = "Count";
            })(AttrUInt16ArrayView || (AttrUInt16ArrayView = {}));
            let AttrUInt32ArrayView;
            (function (AttrUInt32ArrayView) {
              AttrUInt32ArrayView[AttrUInt32ArrayView["VertexOffset"] = 0] = "VertexOffset";
              AttrUInt32ArrayView[AttrUInt32ArrayView["IndexOffset"] = 1] = "IndexOffset";
              AttrUInt32ArrayView[AttrUInt32ArrayView["VBCount"] = 2] = "VBCount";
              AttrUInt32ArrayView[AttrUInt32ArrayView["IBCount"] = 3] = "IBCount";
              AttrUInt32ArrayView[AttrUInt32ArrayView["DataHash"] = 4] = "DataHash";
              AttrUInt32ArrayView[AttrUInt32ArrayView["Count"] = 5] = "Count";
            })(AttrUInt32ArrayView || (AttrUInt32ArrayView = {}));
            let RenderDrawInfoType; exports("d", RenderDrawInfoType);
            (function (RenderDrawInfoType) {
              RenderDrawInfoType[RenderDrawInfoType["COMP"] = 0] = "COMP";
              RenderDrawInfoType[RenderDrawInfoType["MODEL"] = 1] = "MODEL";
              RenderDrawInfoType[RenderDrawInfoType["MIDDLEWARE"] = 2] = "MIDDLEWARE";
              RenderDrawInfoType[RenderDrawInfoType["SUB_NODE"] = 3] = "SUB_NODE";
            })(RenderDrawInfoType || (exports("d", RenderDrawInfoType = {})));
            function setBitInTypedArray(arr, index, bitPosition) {
              arr[index] |= 1 << bitPosition;
            }
            function clearBitInTypedArray(arr, index, bitPosition) {
              arr[index] &= ~(1 << bitPosition);
            }
            class RenderDrawInfo {
              constructor(nativeDrawInfo) {
                this._accId = -1;
                this._bufferId = -1;
                this._vertexOffset = 0;
                this._indexOffset = 0;
                this._vb = null;
                this._ib = null;
                this._vData = null;
                this._iData = null;
                this._vertDirty = false;
                this._vbCount = 0;
                this._ibCount = 0;
                this._dataHash = 0;
                this._isMeshBuffer = false;
                this._material = null;
                this._texture = null;
                this._sampler = null;
                this._stride = 0;
                this._useLocal = false;
                this._model = null;
                this._drawInfoType = RenderDrawInfoType.COMP;
                this._subNode = null;
                this._render2dBuffer = null;
                {
                  this.init(nativeDrawInfo);
                  const attrSharedBuffer = this._nativeObj.getAttrSharedBufferForJS();
                  let offset = 0;
                  this._uint8SharedBuffer = new Uint8Array(attrSharedBuffer, offset, AttrUInt8ArrayView.Count);
                  offset += AttrUInt8ArrayView.Count * Uint8Array.BYTES_PER_ELEMENT;
                  this._uint16SharedBuffer = new Uint16Array(attrSharedBuffer, offset, AttrUInt16ArrayView.Count);
                  offset += AttrUInt16ArrayView.Count * Uint16Array.BYTES_PER_ELEMENT;
                  this._uint32SharedBuffer = new Uint32Array(attrSharedBuffer, offset, AttrUInt32ArrayView.Count);
                }
              }
              get nativeObj() {
                return this._nativeObj;
              }
              get render2dBuffer() {
                return this._render2dBuffer;
              }
              init(nativeDrawInfo) {
                {
                  if (nativeDrawInfo) {
                    this._nativeObj = nativeDrawInfo;
                  }
                  if (!this._nativeObj) {
                    this._nativeObj = new NativeRenderDrawInfo();
                  }
                }
              }
              clear() {
                this._bufferId = 0;
                this._vertexOffset = 0;
                this._indexOffset = 0;
                this._vertDirty = false;
              }
              setAccId(accId) {
                {
                  if (this._accId !== accId) {
                    this._uint16SharedBuffer[AttrUInt16ArrayView.AccessorID] = accId;
                  }
                }
                this._accId = accId;
              }
              setBufferId(bufferId) {
                {
                  if (this._bufferId !== bufferId) {
                    this._uint16SharedBuffer[AttrUInt16ArrayView.BufferID] = bufferId;
                    this._nativeObj.changeMeshBuffer();
                  }
                }
                this._bufferId = bufferId;
              }
              setAccAndBuffer(accId, bufferId) {
                {
                  if (this._accId !== accId || this._bufferId !== bufferId) {
                    this._uint16SharedBuffer[AttrUInt16ArrayView.AccessorID] = accId;
                    this._uint16SharedBuffer[AttrUInt16ArrayView.BufferID] = bufferId;
                    this._nativeObj.changeMeshBuffer();
                  }
                }
                this._bufferId = bufferId;
                this._accId = accId;
              }
              setVertexOffset(vertexOffset) {
                this._vertexOffset = vertexOffset;
                {
                  this._uint32SharedBuffer[AttrUInt32ArrayView.VertexOffset] = vertexOffset;
                }
              }
              setIndexOffset(indexOffset) {
                this._indexOffset = indexOffset;
                {
                  this._uint32SharedBuffer[AttrUInt32ArrayView.IndexOffset] = indexOffset;
                }
              }
              setVB(vbBuffer) {
                {
                  this._nativeObj.vbBuffer = vbBuffer;
                }
              }
              setIB(ibBuffer) {
                {
                  this._nativeObj.ibBuffer = ibBuffer;
                }
              }
              setVData(vDataBuffer) {
                {
                  this._nativeObj.vDataBuffer = vDataBuffer;
                }
              }
              setIData(iDataBuffer) {
                {
                  this._nativeObj.iDataBuffer = iDataBuffer;
                }
              }
              setVBCount(vbCount) {
                {
                  this._uint32SharedBuffer[AttrUInt32ArrayView.VBCount] = vbCount;
                }
                this._vbCount = vbCount;
              }
              setIBCount(ibCount) {
                {
                  this._uint32SharedBuffer[AttrUInt32ArrayView.IBCount] = ibCount;
                }
              }
              setVertDirty(val) {
                {
                  this._uint8SharedBuffer[AttrUInt8ArrayView.VertDirty] = val ? 1 : 0;
                }
                this._vertDirty = val;
              }
              setDataHash(dataHash) {
                {
                  this._uint32SharedBuffer[AttrUInt32ArrayView.DataHash] = dataHash;
                }
                this._dataHash = dataHash;
              }
              setIsMeshBuffer(isMeshBuffer) {
                {
                  if (isMeshBuffer) {
                    setBitInTypedArray(this._uint8SharedBuffer, AttrUInt8ArrayView.BooleanValues, bitIndexForIsMeshBuffer);
                  } else {
                    clearBitInTypedArray(this._uint8SharedBuffer, AttrUInt8ArrayView.BooleanValues, bitIndexForIsMeshBuffer);
                  }
                }
                this._isMeshBuffer = isMeshBuffer;
              }
              setVertexPositionInWorld(isVertexPositionInWorld) {
                {
                  if (isVertexPositionInWorld) {
                    setBitInTypedArray(this._uint8SharedBuffer, AttrUInt8ArrayView.BooleanValues, bitIndexForIsVertexPositionInWorld);
                  } else {
                    clearBitInTypedArray(this._uint8SharedBuffer, AttrUInt8ArrayView.BooleanValues, bitIndexForIsVertexPositionInWorld);
                  }
                }
              }
              setMaterial(material) {
                {
                  if (this._material !== material) {
                    this._nativeObj.material = material;
                  }
                }
                this._material = material;
              }
              setTexture(texture) {
                {
                  if (this._texture !== texture) {
                    this._nativeObj.texture = texture;
                  }
                }
                this._texture = texture;
              }
              setSampler(sampler) {
                {
                  if (this._sampler !== sampler) {
                    this._nativeObj.sampler = sampler;
                  }
                }
                this._sampler = sampler;
              }
              setModel(model) {
                {
                  if (this._model !== model) {
                    this._nativeObj.model = model;
                  }
                }
              }
              setDrawInfoType(drawInfoType) {
                {
                  if (this._drawInfoType !== drawInfoType) {
                    this._uint8SharedBuffer[AttrUInt8ArrayView.DrawInfoType] = drawInfoType;
                  }
                }
                this._drawInfoType = drawInfoType;
              }
              setSubNode(node) {
                {
                  if (this._subNode !== node) {
                    this._nativeObj.subNode = node;
                  }
                }
                this._subNode = node;
              }
              setStride(stride) {
                {
                  this._uint8SharedBuffer[AttrUInt8ArrayView.Stride] = stride;
                }
                this._stride = stride;
              }
              initRender2dBuffer() {
                {
                  this._render2dBuffer = new Float32Array(this._vbCount * this._stride);
                  this._nativeObj.setRender2dBufferToNative(this._render2dBuffer);
                }
              }
              fillRender2dBuffer(vertexDataArr) {
                {
                  if (!this._render2dBuffer) {
                    return;
                  }
                  const fillLength = Math.min(this._vbCount, vertexDataArr.length);
                  let bufferOffset = 0;
                  for (let i = 0; i < fillLength; i++) {
                    const temp = vertexDataArr[i];
                    this._render2dBuffer[bufferOffset] = temp.x;
                    this._render2dBuffer[bufferOffset + 1] = temp.y;
                    this._render2dBuffer[bufferOffset + 2] = temp.z;
                    bufferOffset += this._stride;
                  }
                }
              }
            } exports("k", RenderDrawInfo);

            let Stage; exports("b", Stage);
            (function (Stage) {
              Stage[Stage["DISABLED"] = 0] = "DISABLED";
              Stage[Stage["CLEAR"] = 1] = "CLEAR";
              Stage[Stage["ENTER_LEVEL"] = 2] = "ENTER_LEVEL";
              Stage[Stage["ENABLED"] = 3] = "ENABLED";
              Stage[Stage["EXIT_LEVEL"] = 4] = "EXIT_LEVEL";
              Stage[Stage["CLEAR_INVERTED"] = 5] = "CLEAR_INVERTED";
              Stage[Stage["ENTER_LEVEL_INVERTED"] = 6] = "ENTER_LEVEL_INVERTED";
            })(Stage || (exports("b", Stage = {})));
            let StencilSharedBufferView;
            (function (StencilSharedBufferView) {
              StencilSharedBufferView[StencilSharedBufferView["stencilTest"] = 0] = "stencilTest";
              StencilSharedBufferView[StencilSharedBufferView["func"] = 1] = "func";
              StencilSharedBufferView[StencilSharedBufferView["stencilMask"] = 2] = "stencilMask";
              StencilSharedBufferView[StencilSharedBufferView["writeMask"] = 3] = "writeMask";
              StencilSharedBufferView[StencilSharedBufferView["failOp"] = 4] = "failOp";
              StencilSharedBufferView[StencilSharedBufferView["zFailOp"] = 5] = "zFailOp";
              StencilSharedBufferView[StencilSharedBufferView["passOp"] = 6] = "passOp";
              StencilSharedBufferView[StencilSharedBufferView["ref"] = 7] = "ref";
              StencilSharedBufferView[StencilSharedBufferView["count"] = 8] = "count";
            })(StencilSharedBufferView || (StencilSharedBufferView = {}));
            class StencilManager {
              constructor() {
                this._maskStack = [];
                this._stencilPattern = {
                  stencilTest: true,
                  func: ComparisonFunc.ALWAYS,
                  stencilMask: 0xffff,
                  writeMask: 0xffff,
                  failOp: StencilOp.KEEP,
                  zFailOp: StencilOp.KEEP,
                  passOp: StencilOp.KEEP,
                  ref: 1
                };
                this._stage = Stage.DISABLED;
                this.stencilStateMap = new Map();
                this.stencilStateMapWithDepth = new Map();
              }
              get stage() {
                return this._stage;
              }
              set stage(val) {
                this._stage = val;
              }
              get pattern() {
                return this._stencilPattern;
              }
              pushMask(mask) {
                this._maskStack.push(mask);
              }
              clear(comp) {
                const isInverted = comp.stencilStage !== Stage.ENTER_LEVEL;
                return isInverted ? Stage.CLEAR_INVERTED : Stage.CLEAR;
              }
              enableMask() {
                this.stage = Stage.ENABLED;
              }
              exitMask() {
                if (this._maskStack.length === 0) {
                  return;
                }
                this._maskStack.pop();
                if (this._maskStack.length === 0) {
                  this.stage = Stage.DISABLED;
                } else {
                  this.stage = Stage.ENABLED;
                }
              }
              getWriteMask() {
                return 1 << this._maskStack.length - 1;
              }
              getExitWriteMask() {
                return 1 << this._maskStack.length;
              }
              getStencilRef() {
                let result = 0;
                for (let i = 0; i < this._maskStack.length; ++i) {
                  result += 0x00000001 << i;
                }
                return result;
              }
              getMaskStackSize() {
                return this._maskStack.length;
              }
              reset() {
                this._maskStack.length = 0;
                this.stage = Stage.DISABLED;
              }
              destroy() {
                this.stencilStateMap.forEach((value, key) => {
                  value.destroy();
                });
                this.stencilStateMap.clear();
              }
              getStencilStage(stage, mat) {
                let key = 0;
                let depthTest = false;
                let depthWrite = false;
                let depthFunc = ComparisonFunc.LESS;
                let cacheMap = this.stencilStateMap;
                if (mat && mat.passes[0]) {
                  const pass = mat.passes[0];
                  const dss = pass.depthStencilState;
                  let depthTestValue = 0;
                  let depthWriteValue = 0;
                  if (dss.depthTest) depthTestValue = 1;
                  if (dss.depthWrite) depthWriteValue = 1;
                  key = depthTestValue | depthWriteValue << 1 | dss.depthFunc << 2 | stage << 6 | this._maskStack.length << 9;
                  depthTest = dss.depthTest;
                  depthWrite = dss.depthWrite;
                  depthFunc = dss.depthFunc;
                  cacheMap = this.stencilStateMapWithDepth;
                } else {
                  key = stage << 16 | this._maskStack.length;
                }
                if (cacheMap && cacheMap.has(key)) {
                  return cacheMap.get(key);
                }
                this.setStateFromStage(stage);
                const stencilPattern = this._stencilPattern;
                const depthStencilState = new DepthStencilState(depthTest, depthWrite, depthFunc, stencilPattern.stencilTest, stencilPattern.func, stencilPattern.stencilMask, stencilPattern.writeMask, stencilPattern.failOp, stencilPattern.zFailOp, stencilPattern.passOp, stencilPattern.ref, stencilPattern.stencilTest, stencilPattern.func, stencilPattern.stencilMask, stencilPattern.writeMask, stencilPattern.failOp, stencilPattern.zFailOp, stencilPattern.passOp, stencilPattern.ref);
                cacheMap.set(key, depthStencilState);
                return depthStencilState;
              }
              getStencilHash(stage) {
                return stage << 8 | this._maskStack.length;
              }
              setStateFromStage(stage) {
                const pattern = this._stencilPattern;
                if (stage === Stage.DISABLED) {
                  pattern.stencilTest = false;
                  pattern.func = ComparisonFunc.ALWAYS;
                  pattern.failOp = StencilOp.KEEP;
                  pattern.stencilMask = pattern.writeMask = 0xffff;
                  pattern.ref = 1;
                } else {
                  pattern.stencilTest = true;
                  if (stage === Stage.ENABLED) {
                    pattern.func = ComparisonFunc.EQUAL;
                    pattern.failOp = StencilOp.KEEP;
                    pattern.stencilMask = pattern.ref = this.getStencilRef();
                    pattern.writeMask = this.getWriteMask();
                  } else if (stage === Stage.CLEAR) {
                    pattern.func = ComparisonFunc.NEVER;
                    pattern.failOp = StencilOp.ZERO;
                    pattern.writeMask = pattern.stencilMask = pattern.ref = this.getWriteMask();
                  } else if (stage === Stage.CLEAR_INVERTED) {
                    pattern.func = ComparisonFunc.NEVER;
                    pattern.failOp = StencilOp.REPLACE;
                    pattern.writeMask = pattern.stencilMask = pattern.ref = this.getWriteMask();
                  } else if (stage === Stage.ENTER_LEVEL) {
                    pattern.func = ComparisonFunc.NEVER;
                    pattern.failOp = StencilOp.REPLACE;
                    pattern.writeMask = pattern.stencilMask = pattern.ref = this.getWriteMask();
                  } else if (stage === Stage.ENTER_LEVEL_INVERTED) {
                    pattern.func = ComparisonFunc.NEVER;
                    pattern.failOp = StencilOp.ZERO;
                    pattern.writeMask = pattern.stencilMask = pattern.ref = this.getWriteMask();
                  }
                }
              }
            } exports("S", StencilManager);
            StencilManager.sharedManager = null;
            StencilManager.sharedManager = new StencilManager();

            let RenderEntityFillColorType; exports("R", RenderEntityFillColorType);
            (function (RenderEntityFillColorType) {
              RenderEntityFillColorType[RenderEntityFillColorType["COLOR"] = 0] = "COLOR";
              RenderEntityFillColorType[RenderEntityFillColorType["VERTEX"] = 1] = "VERTEX";
            })(RenderEntityFillColorType || (exports("R", RenderEntityFillColorType = {})));
            let RenderEntityType; exports("i", RenderEntityType);
            (function (RenderEntityType) {
              RenderEntityType[RenderEntityType["STATIC"] = 0] = "STATIC";
              RenderEntityType[RenderEntityType["DYNAMIC"] = 1] = "DYNAMIC";
              RenderEntityType[RenderEntityType["CROSSED"] = 2] = "CROSSED";
            })(RenderEntityType || (exports("i", RenderEntityType = {})));
            var RenderEntityUInt32SharedBufferView;
            (function (RenderEntityUInt32SharedBufferView) {
              RenderEntityUInt32SharedBufferView[RenderEntityUInt32SharedBufferView["priority"] = 0] = "priority";
              RenderEntityUInt32SharedBufferView[RenderEntityUInt32SharedBufferView["count"] = 1] = "count";
            })(RenderEntityUInt32SharedBufferView || (RenderEntityUInt32SharedBufferView = {}));
            var RenderEntityUInt8SharedBufferView;
            (function (RenderEntityUInt8SharedBufferView) {
              RenderEntityUInt8SharedBufferView[RenderEntityUInt8SharedBufferView["colorR"] = 0] = "colorR";
              RenderEntityUInt8SharedBufferView[RenderEntityUInt8SharedBufferView["colorG"] = 1] = "colorG";
              RenderEntityUInt8SharedBufferView[RenderEntityUInt8SharedBufferView["colorB"] = 2] = "colorB";
              RenderEntityUInt8SharedBufferView[RenderEntityUInt8SharedBufferView["colorA"] = 3] = "colorA";
              RenderEntityUInt8SharedBufferView[RenderEntityUInt8SharedBufferView["maskMode"] = 4] = "maskMode";
              RenderEntityUInt8SharedBufferView[RenderEntityUInt8SharedBufferView["fillColorType"] = 5] = "fillColorType";
              RenderEntityUInt8SharedBufferView[RenderEntityUInt8SharedBufferView["count"] = 6] = "count";
            })(RenderEntityUInt8SharedBufferView || (RenderEntityUInt8SharedBufferView = {}));
            var RenderEntityBoolSharedBufferViewBitIndex;
            (function (RenderEntityBoolSharedBufferViewBitIndex) {
              RenderEntityBoolSharedBufferViewBitIndex[RenderEntityBoolSharedBufferViewBitIndex["enabled"] = 0] = "enabled";
              RenderEntityBoolSharedBufferViewBitIndex[RenderEntityBoolSharedBufferViewBitIndex["useLocal"] = 1] = "useLocal";
              RenderEntityBoolSharedBufferViewBitIndex[RenderEntityBoolSharedBufferViewBitIndex["count"] = 2] = "count";
            })(RenderEntityBoolSharedBufferViewBitIndex || (RenderEntityBoolSharedBufferViewBitIndex = {}));
            let MaskMode; exports("q", MaskMode);
            (function (MaskMode) {
              MaskMode[MaskMode["NONE"] = 0] = "NONE";
              MaskMode[MaskMode["MASK"] = 1] = "MASK";
              MaskMode[MaskMode["MASK_INVERTED"] = 2] = "MASK_INVERTED";
              MaskMode[MaskMode["MASK_NODE"] = 3] = "MASK_NODE";
              MaskMode[MaskMode["MASK_NODE_INVERTED"] = 4] = "MASK_NODE_INVERTED";
            })(MaskMode || (exports("q", MaskMode = {})));
            class RenderEntity {
              get nativeObj() {
                return this._nativeObj;
              }
              get renderDrawInfoArr() {
                return this._dynamicDrawInfoArr;
              }
              get renderEntityType() {
                return this._renderEntityType;
              }
              setPriority(val) {
                {
                  this._uint32SharedBuffer[RenderEntityUInt32SharedBufferView.priority] = val;
                }
              }
              get color() {
                return this._color;
              }
              set color(val) {
                this._color = val;
                {
                  this._uint8SharedBuffer[RenderEntityUInt8SharedBufferView.colorR] = val.r;
                  this._uint8SharedBuffer[RenderEntityUInt8SharedBufferView.colorG] = val.g;
                  this._uint8SharedBuffer[RenderEntityUInt8SharedBufferView.colorB] = val.b;
                  this._uint8SharedBuffer[RenderEntityUInt8SharedBufferView.colorA] = val.a;
                }
              }
              get colorDirty() {
                if (this._node) {
                  this._colorDirty = this._node._colorDirty;
                }
                return this._colorDirty;
              }
              set colorDirty(val) {
                this._colorDirty = val;
                if (this._node) {
                  this._node._colorDirty = val;
                }
              }
              get enabled() {
                return this._enabled;
              }
              set enabled(val) {
                this._enabled = val;
                {
                  if (val) {
                    this._boolSharedBuffer[0] |= 1 << RenderEntityBoolSharedBufferViewBitIndex.enabled;
                  } else {
                    this._boolSharedBuffer[0] &= ~(1 << RenderEntityBoolSharedBufferViewBitIndex.enabled);
                  }
                }
              }
              setUseLocal(useLocal) {
                this._useLocal = useLocal;
                {
                  if (useLocal) {
                    this._boolSharedBuffer[0] |= 1 << RenderEntityBoolSharedBufferViewBitIndex.useLocal;
                  } else {
                    this._boolSharedBuffer[0] &= ~(1 << RenderEntityBoolSharedBufferViewBitIndex.useLocal);
                  }
                }
              }
              constructor(entityType) {
                this._renderEntityType = RenderEntityType.STATIC;
                this._dynamicDrawInfoArr = [];
                this._node = null;
                this._renderTransform = null;
                this._stencilStage = Stage.DISABLED;
                this._colorDirty = true;
                this._enabled = false;
                this._useLocal = false;
                this._maskMode = MaskMode.NONE;
                this._color = Color.WHITE.clone();
                {
                  if (!this._nativeObj) {
                    this._nativeObj = new NativeRenderEntity(entityType);
                  }
                  this._renderEntityType = entityType;
                  this.initSharedBuffer();
                }
              }
              addDynamicRenderDrawInfo(renderDrawInfo) {
                {
                  if (renderDrawInfo) {
                    this._dynamicDrawInfoArr.push(renderDrawInfo);
                    this._nativeObj.addDynamicRenderDrawInfo(renderDrawInfo.nativeObj);
                  }
                }
              }
              removeDynamicRenderDrawInfo() {
                {
                  this._dynamicDrawInfoArr.pop();
                  this._nativeObj.removeDynamicRenderDrawInfo();
                }
              }
              clearDynamicRenderDrawInfos() {
                {
                  this._dynamicDrawInfoArr.length = 0;
                  this._nativeObj.clearDynamicRenderDrawInfos();
                }
              }
              clearStaticRenderDrawInfos() {
                {
                  this._nativeObj.clearStaticRenderDrawInfos();
                }
              }
              clearRenderDrawInfos() {
                {
                  if (this._renderEntityType === RenderEntityType.DYNAMIC) {
                    this.removeDynamicRenderDrawInfo();
                  } else if (this._renderEntityType === RenderEntityType.STATIC) {
                    this.clearStaticRenderDrawInfos();
                  }
                }
              }
              setDynamicRenderDrawInfo(renderDrawInfo, index) {
                {
                  if (renderDrawInfo) {
                    if (this._dynamicDrawInfoArr.length < index + 1) {
                      this._dynamicDrawInfoArr.push(renderDrawInfo);
                      this._nativeObj.addDynamicRenderDrawInfo(renderDrawInfo.nativeObj);
                    } else {
                      this._dynamicDrawInfoArr[index] = renderDrawInfo;
                      this._nativeObj.setDynamicRenderDrawInfo(renderDrawInfo.nativeObj, index);
                    }
                  }
                }
              }
              setMaskMode(mode) {
                {
                  this._uint8SharedBuffer[RenderEntityUInt8SharedBufferView.maskMode] = mode;
                }
                this._maskMode = mode;
              }
              setFillColorType(fillColorType) {
                {
                  this._uint8SharedBuffer[RenderEntityUInt8SharedBufferView.fillColorType] = fillColorType;
                }
              }
              getStaticRenderDrawInfo() {
                {
                  const nativeDrawInfo = this._nativeObj.getStaticRenderDrawInfo(this._nativeObj.staticDrawInfoSize++);
                  const drawInfo = new RenderDrawInfo(nativeDrawInfo);
                  return drawInfo;
                }
              }
              setNode(node) {
                {
                  if (this._node !== node) {
                    this._nativeObj.node = node;
                  }
                }
                this._node = node;
              }
              setRenderTransform(renderTransform) {
                {
                  if (this._renderTransform !== renderTransform) {
                    this._nativeObj.renderTransform = renderTransform;
                  }
                }
                this._renderTransform = renderTransform;
              }
              setStencilStage(stage) {
                {
                  if (this._stencilStage !== stage) {
                    this._nativeObj.stencilStage = stage;
                  }
                }
                this._stencilStage = stage;
              }
              initSharedBuffer() {
                {
                  const buffer = this._nativeObj.getEntitySharedBufferForJS();
                  let offset = 0;
                  this._uint32SharedBuffer = new Uint32Array(buffer, offset, RenderEntityUInt32SharedBufferView.count);
                  offset += RenderEntityUInt32SharedBufferView.count * 4;
                  this._uint8SharedBuffer = new Uint8Array(buffer, offset, RenderEntityUInt8SharedBufferView.count);
                  offset += RenderEntityUInt8SharedBufferView.count * 1;
                  this._boolSharedBuffer = new Uint8Array(buffer, offset, 1);
                }
              }
            } exports("h", RenderEntity);

            const DEFAULT_STRIDE = getAttributeStride(vfmtPosUvColor) >> 2;
            class BaseRenderData {
              get vertexCount() {
                return this._vc;
              }
              get indexCount() {
                return this._ic;
              }
              get stride() {
                return this._floatStride << 2;
              }
              get floatStride() {
                return this._floatStride;
              }
              get vertexFormat() {
                return this._vertexFormat;
              }
              get drawInfoType() {
                return this._drawInfoType;
              }
              set drawInfoType(type) {
                this._drawInfoType = type;
                if (this._renderDrawInfo) {
                  this._renderDrawInfo.setDrawInfoType(type);
                }
              }
              get renderDrawInfo() {
                return this._renderDrawInfo;
              }
              get material() {
                return this._material;
              }
              set material(val) {
                this._material = val;
                if (this._renderDrawInfo) {
                  this._renderDrawInfo.setMaterial(val);
                }
              }
              get dataHash() {
                return this._dataHash;
              }
              set dataHash(val) {
                this._dataHash = val;
                if (this._renderDrawInfo) {
                  this._renderDrawInfo.setDataHash(val);
                }
              }
              get multiOwner() {
                return this._multiOwner;
              }
              set multiOwner(val) {
                this._multiOwner = val;
              }
              get batcher() {
                if (!this._batcher) {
                  this._batcher = director.root.batcher2D;
                }
                return this._batcher;
              }
              constructor(vertexFormat = vfmtPosUvColor) {
                this.chunk = null;
                this._renderDrawInfo = null;
                this._material = null;
                this._dataHash = 0;
                this._isMeshBuffer = false;
                this._vc = 0;
                this._ic = 0;
                this._floatStride = 0;
                this._vertexFormat = vfmtPosUvColor;
                this._drawInfoType = RenderDrawInfoType.COMP;
                this._multiOwner = false;
                this._batcher = null;
                this._floatStride = vertexFormat === vfmtPosUvColor ? DEFAULT_STRIDE : getAttributeStride(vertexFormat) >> 2;
                this._vertexFormat = vertexFormat;
              }
              isValid() {
                return this._ic > 0 && this.chunk.vertexAccessor;
              }
              initRenderDrawInfo(comp, drawInfoType = RenderDrawInfoType.COMP) {
                {
                  const renderEntity = comp.renderEntity;
                  if (renderEntity.renderEntityType === RenderEntityType.STATIC) {
                    if (!this._renderDrawInfo) {
                      const drawInfo = renderEntity.getStaticRenderDrawInfo();
                      if (drawInfo) {
                        this._renderDrawInfo = drawInfo;
                      }
                    }
                  } else if (this.multiOwner === false) {
                    if (!this._renderDrawInfo) {
                      this._renderDrawInfo = new RenderDrawInfo();
                      renderEntity.addDynamicRenderDrawInfo(this._renderDrawInfo);
                    }
                  }
                  this.drawInfoType = drawInfoType;
                  this.setRenderDrawInfoAttributes();
                }
              }
              removeRenderDrawInfo(comp) {
                {
                  const renderEntity = comp.renderEntity;
                  if (renderEntity.renderEntityType === RenderEntityType.DYNAMIC) {
                    renderEntity.removeDynamicRenderDrawInfo();
                  } else if (renderEntity.renderEntityType === RenderEntityType.STATIC) {
                    renderEntity.clearStaticRenderDrawInfos();
                  }
                }
              }
              setRenderDrawInfoAttributes() {
                {
                  const renderDrawInfo = this._renderDrawInfo;
                  if (!renderDrawInfo) {
                    return;
                  }
                  const chunk = this.chunk;
                  if (chunk) {
                    renderDrawInfo.setBufferId(chunk.bufferId);
                    renderDrawInfo.setVertexOffset(chunk.vertexOffset);
                    renderDrawInfo.setVB(chunk.vb);
                    renderDrawInfo.setIB(chunk.ib);
                    const meshBuffer = chunk.meshBuffer;
                    if (meshBuffer) {
                      renderDrawInfo.setIndexOffset(meshBuffer.indexOffset);
                      renderDrawInfo.setVData(meshBuffer.vData.buffer);
                      renderDrawInfo.setIData(meshBuffer.iData.buffer);
                    }
                  }
                  renderDrawInfo.setVBCount(this._vc);
                  renderDrawInfo.setIBCount(this._ic);
                  renderDrawInfo.setDataHash(this.dataHash);
                  renderDrawInfo.setIsMeshBuffer(this._isMeshBuffer);
                  renderDrawInfo.setMaterial(this.material);
                  renderDrawInfo.setDrawInfoType(this._drawInfoType);
                }
              }
            } exports("B", BaseRenderData);
            class RenderData extends BaseRenderData {
              static add(vertexFormat = vfmtPosUvColor, accessor = null) {
                const rd = new RenderData(vertexFormat, accessor);
                if (!accessor) {
                  const batcher = director.root.batcher2D;
                  accessor = batcher.switchBufferAccessor(rd._vertexFormat);
                }
                rd._accessor = accessor;
                return rd;
              }
              static remove(data) {
                data.clear();
                data._accessor = null;
              }
              get dataLength() {
                return this._data.length;
              }
              set dataLength(length) {
                const data = this._data;
                if (data.length !== length) {
                  for (let i = data.length; i < length; i++) {
                    data.push({
                      x: 0,
                      y: 0,
                      z: 0,
                      u: 0,
                      v: 0,
                      color: Color.WHITE.clone()
                    });
                  }
                  data.length = length;
                }
                this.syncRender2dBuffer();
              }
              get data() {
                return this._data;
              }
              get vertDirty() {
                return this._vertDirty;
              }
              set vertDirty(val) {
                this._vertDirty = val;
                if (this._renderDrawInfo && val) {
                  this._renderDrawInfo.setVertDirty(val);
                }
              }
              get textureHash() {
                return this._textureHash;
              }
              set textureHash(val) {
                this._textureHash = val;
              }
              set frame(val) {
                this._frame = val;
                if (this._renderDrawInfo) {
                  if (this._frame) {
                    this._renderDrawInfo.setTexture(this._frame.getGFXTexture());
                    this._renderDrawInfo.setSampler(this._frame.getGFXSampler());
                  } else {
                    this._renderDrawInfo.setTexture(null);
                    this._renderDrawInfo.setSampler(null);
                  }
                }
              }
              get frame() {
                return this._frame;
              }
              get accessor() {
                return this._accessor;
              }
              constructor(vertexFormat = vfmtPosUvColor, accessor = null) {
                super(vertexFormat);
                this._vertDirty = true;
                this._textureHash = 0;
                this.indices = null;
                this.layer = 0;
                this.nodeDirty = true;
                this.passDirty = true;
                this.textureDirty = true;
                this.hashDirty = true;
                this._data = [];
                this._frame = null;
                this._accessor = null;
                this.vertexRow = 1;
                this.vertexCol = 1;
                if (!accessor) {
                  accessor = this.batcher.switchBufferAccessor(this._vertexFormat);
                }
                this._accessor = accessor;
              }
              resize(vertexCount, indexCount) {
                if (vertexCount === this._vc && indexCount === this._ic && this.chunk) return;
                this._vc = vertexCount;
                this._ic = indexCount;
                if (this.chunk) {
                  this._accessor.recycleChunk(this.chunk);
                  this.chunk = null;
                }
                this.chunk = this._accessor.allocateChunk(vertexCount, indexCount);
                this.updateHash();
                if (this.multiOwner === false && this._renderDrawInfo) {
                  const renderDrawInfo = this._renderDrawInfo;
                  const chunk = this.chunk;
                  const meshBuffer = chunk.meshBuffer;
                  renderDrawInfo.setDrawInfoType(this._drawInfoType);
                  renderDrawInfo.setBufferId(chunk.bufferId);
                  renderDrawInfo.setVertexOffset(chunk.vertexOffset);
                  renderDrawInfo.setIndexOffset(meshBuffer.indexOffset);
                  renderDrawInfo.setVB(chunk.vb);
                  renderDrawInfo.setIB(chunk.ib);
                  renderDrawInfo.setVData(meshBuffer.vData.buffer);
                  renderDrawInfo.setIData(meshBuffer.iData.buffer);
                  renderDrawInfo.setVBCount(this._vc);
                  renderDrawInfo.setIBCount(this._ic);
                }
              }
              updateSize(vertexCount, indexCount) {
                this._vc = vertexCount;
                this._ic = indexCount;
              }
              setRenderDrawInfoAttributes() {
                {
                  if (!this._renderDrawInfo) {
                    return;
                  }
                  this._renderDrawInfo.setAccId(this._accessor.id);
                  super.setRenderDrawInfoAttributes();
                  this._renderDrawInfo.setTexture(this.frame ? this.frame.getGFXTexture() : null);
                  this._renderDrawInfo.setSampler(this.frame ? this.frame.getGFXSampler() : null);
                }
              }
              fillDrawInfoAttributes(drawInfo) {
                {
                  if (!drawInfo) {
                    return;
                  }
                  drawInfo.setDrawInfoType(this._drawInfoType);
                  drawInfo.setAccAndBuffer(this._accessor.id, this.chunk.bufferId);
                  drawInfo.setVertexOffset(this.chunk.vertexOffset);
                  drawInfo.setIndexOffset(this.chunk.meshBuffer.indexOffset);
                  drawInfo.setVB(this.chunk.vb);
                  drawInfo.setIB(this.chunk.ib);
                  drawInfo.setVData(this.chunk.meshBuffer.vData.buffer);
                  drawInfo.setIData(this.chunk.meshBuffer.iData.buffer);
                  drawInfo.setVBCount(this._vc);
                  drawInfo.setIBCount(this._ic);
                  drawInfo.setDataHash(this.dataHash);
                  drawInfo.setIsMeshBuffer(this._isMeshBuffer);
                }
              }
              syncRender2dBuffer() {
                if (this.multiOwner === false) {
                  if (!this._renderDrawInfo) {
                    return;
                  }
                  this.renderDrawInfo.setStride(this.floatStride);
                  this.renderDrawInfo.setVBCount(this.dataLength);
                  this.renderDrawInfo.initRender2dBuffer();
                }
              }
              resizeAndCopy(vertexCount, indexCount) {
                if (vertexCount === this._vc && indexCount === this._ic && this.chunk) return;
                this._vc = vertexCount;
                this._ic = indexCount;
                const oldChunk = this.chunk;
                this.chunk = this._accessor.allocateChunk(vertexCount, indexCount);
                if (oldChunk) {
                  this.chunk.vb.set(oldChunk.vb);
                  this._accessor.recycleChunk(oldChunk);
                }
                this.updateHash();
              }
              getMeshBuffer() {
                if (this.chunk && this._accessor) {
                  return this._accessor.getMeshBuffer(this.chunk.bufferId);
                } else {
                  return null;
                }
              }
              updateNode(comp) {
                this.layer = comp.node.layer;
                this.nodeDirty = false;
                this.hashDirty = true;
              }
              updatePass(comp) {
                this.material = comp.getRenderMaterial(0);
                this.passDirty = false;
                this.hashDirty = true;
              }
              updateTexture(frame) {
                this.frame = frame;
                this.textureHash = frame.getHash();
                this.textureDirty = false;
                this.hashDirty = true;
              }
              updateHash() {
                const bid = this.chunk ? this.chunk.bufferId : -1;
                const hashString = `${bid}${this.layer} ${this.textureHash}`;
                this.dataHash = murmurhash2_32_gc(hashString, 666);
                this.hashDirty = false;
              }
              updateRenderData(comp, frame) {
                if (this.passDirty) {
                  this.material = comp.getRenderMaterial(0);
                  this.passDirty = false;
                  this.hashDirty = true;
                  if (this._renderDrawInfo) {
                    this._renderDrawInfo.setMaterial(this.material);
                  }
                }
                if (this.nodeDirty) {
                  const renderScene = comp.node.scene ? comp._getRenderScene() : null;
                  this.layer = comp.node.layer;
                  if (renderScene !== null) {
                    this.nodeDirty = false;
                  }
                  this.hashDirty = true;
                }
                if (this.textureDirty) {
                  this.frame = frame;
                  this.textureHash = frame.getHash();
                  this.textureDirty = false;
                  this.hashDirty = true;
                  if (this._renderDrawInfo) {
                    this._renderDrawInfo.setTexture(this.frame ? this.frame.getGFXTexture() : null);
                    this._renderDrawInfo.setSampler(this.frame ? this.frame.getGFXSampler() : null);
                  }
                }
                if (this.hashDirty) {
                  this.updateHash();
                  if (this._renderDrawInfo) {
                    this._renderDrawInfo.setDataHash(this.dataHash);
                  }
                }
                if (this.multiOwner === false) {
                  {
                    if (this._renderDrawInfo && this._renderDrawInfo.render2dBuffer) {
                      assert(this._renderDrawInfo.render2dBuffer.length === this._floatStride * this._data.length, 'Vertex count doesn\'t match.');
                    }
                  }
                  this._renderDrawInfo.fillRender2dBuffer(this._data);
                }
              }
              clear() {
                this.resize(0, 0);
                this._data.length = 0;
                this.indices = null;
                this.vertDirty = true;
                this.material = null;
                this.nodeDirty = true;
                this.passDirty = true;
                this.textureDirty = true;
                this.hashDirty = true;
                this.layer = 0;
                this.frame = null;
                this.textureHash = 0;
                this.dataHash = 0;
                if (this._renderDrawInfo) {
                  this._renderDrawInfo.clear();
                }
              }
              static createStaticVBAccessor(attributes, vCount, iCount) {
                const device = director.root.device;
                const accessor = new StaticVBAccessor(device, attributes, vCount, iCount);
                return accessor;
              }
            } exports("l", RenderData);
            class MeshRenderData extends BaseRenderData {
              static add(vertexFormat = vfmtPosUvColor) {
                const rd = new MeshRenderData();
                rd._floatStride = vertexFormat === vfmtPosUvColor ? DEFAULT_STRIDE : getAttributeStride(vertexFormat) >> 2;
                rd._vertexFormat = vertexFormat;
                return rd;
              }
              static remove(data) {
                data.clear();
              }
              set formatByte(value) {}
              get formatByte() {
                return this.stride;
              }
              get floatStride() {
                return this._floatStride;
              }
              get vDataOffset() {
                return this._byteLength >>> 2;
              }
              constructor(vertexFormat = vfmtPosUvColor) {
                super(vertexFormat);
                this._isMeshBuffer = true;
                this.vertexStart = 0;
                this.vertexRange = 0;
                this.indexStart = 0;
                this.indexRange = 0;
                this.lastFilledIndex = 0;
                this.lastFilledVertex = 0;
                this.frame = null;
                this._byteLength = 0;
                this._vertexBuffers = [];
                this._indexBuffer = null;
                this._iaPool = null;
                this._iaInfo = null;
                this.vData = new Float32Array(256 * this.stride);
                this.iData = new Uint16Array(256 * 6);
              }
              request(vertexCount, indexCount) {
                const byteOffset = this._byteLength + vertexCount * this.stride;
                const succeed = this.reserve(vertexCount, indexCount);
                if (!succeed) return false;
                this._vc += vertexCount;
                this._ic += indexCount;
                this._byteLength = byteOffset;
                this.vertexRange = this._vc;
                this.indexRange = this._ic;
                return true;
              }
              reserve(vertexCount, indexCount) {
                const newVBytes = this._byteLength + vertexCount * this.stride;
                const newICount = this.indexCount + indexCount;
                if (vertexCount + this.vertexCount > 65535) {
                  return false;
                }
                let byteLength = this.vData.byteLength;
                let indicesLength = this.iData.length;
                let vCount = this.vData.length;
                let iCount = this.iData.length;
                if (newVBytes > byteLength || newICount > indicesLength) {
                  while (byteLength < newVBytes || indicesLength < newICount) {
                    vCount *= 2;
                    iCount *= 2;
                    byteLength = vCount * 4;
                    indicesLength = iCount;
                  }
                  this._reallocBuffer(vCount, iCount);
                }
                return true;
              }
              resize(vertexCount, indexCount) {
                const byteLength = vertexCount * this.stride;
                assertIsTrue(vertexCount >= 0 && indexCount >= 0 && byteLength <= this.vData.byteLength && indexCount <= this.iData.length);
                this._vc = vertexCount;
                this._ic = indexCount;
                this._byteLength = byteLength;
                this.updateRange(0, vertexCount, 0, indexCount);
              }
              updateRange(vertOffset, vertexCount, indexOffset, indexCount) {
                assertIsTrue(vertexCount >= 0 && indexCount >= 0 && vertexCount <= this._vc && indexCount <= this._ic);
                this.vertexStart = vertOffset;
                this.indexStart = indexOffset;
                this.vertexRange = vertexCount;
                this.indexRange = indexCount;
              }
              requestIA(device) {
                this._initIAInfo(device);
                const ia = this._iaPool.add();
                ia.firstIndex = this.indexStart;
                ia.indexCount = this.indexRange;
                return ia;
              }
              uploadBuffers() {
                if (this._byteLength === 0 || !this._vertexBuffers[0] || !this._indexBuffer) {
                  return;
                }
                const indexCount = this._ic;
                const verticesData = new Float32Array(this.vData.buffer, 0, this._byteLength >> 2);
                const indicesData = new Uint16Array(this.iData.buffer, 0, indexCount);
                const vertexBuffer = this._vertexBuffers[0];
                if (this._byteLength > vertexBuffer.size) {
                  vertexBuffer.resize(this._byteLength);
                }
                vertexBuffer.update(verticesData);
                const indexBytes = indexCount << 1;
                if (indexBytes > this._indexBuffer.size) {
                  this._indexBuffer.resize(indexBytes);
                }
                this._indexBuffer.update(indicesData);
              }
              freeIAPool() {
                if (this._iaPool) {
                  this._iaPool.reset();
                }
              }
              reset() {
                this._vc = 0;
                this._ic = 0;
                this._byteLength = 0;
                this.vertexStart = 0;
                this.vertexRange = 0;
                this.indexStart = 0;
                this.indexRange = 0;
                this.lastFilledIndex = 0;
                this.lastFilledVertex = 0;
                this.material = null;
                this.freeIAPool();
              }
              clear() {
                this.reset();
                if (this._iaPool) {
                  this._iaPool.destroy();
                }
                if (this._vertexBuffers[0]) {
                  this._vertexBuffers[0].destroy();
                  this._vertexBuffers = [];
                }
                this._iaInfo = null;
                this.vData = new Float32Array(256 * this.stride);
                this.iData = new Uint16Array(256 * 6);
              }
              _initIAInfo(device) {
                if (!this._iaInfo) {
                  const vbStride = this.stride;
                  const vbs = this._vertexBuffers;
                  if (!vbs.length) {
                    vbs.push(device.createBuffer(new BufferInfo(BufferUsageBit.VERTEX | BufferUsageBit.TRANSFER_DST, MemoryUsageBit.DEVICE, vbStride, vbStride)));
                  }
                  const ibStride = Uint16Array.BYTES_PER_ELEMENT;
                  if (!this._indexBuffer) {
                    this._indexBuffer = device.createBuffer(new BufferInfo(BufferUsageBit.INDEX | BufferUsageBit.TRANSFER_DST, MemoryUsageBit.DEVICE, ibStride, ibStride));
                  }
                  this._iaInfo = new InputAssemblerInfo(this._vertexFormat, vbs, this._indexBuffer);
                  this._iaPool = new RecyclePool(() => device.createInputAssembler(this._iaInfo), 1, ia => {
                    ia.destroy();
                  });
                }
              }
              _reallocBuffer(vCount, iCount) {
                const oldVData = this.vData;
                this.vData = new Float32Array(vCount);
                if (oldVData) {
                  this.vData.set(oldVData, 0);
                }
                const oldIData = this.iData;
                this.iData = new Uint16Array(iCount);
                if (oldIData) {
                  this.iData.set(oldIData, 0);
                }
              }
              setRenderDrawInfoAttributes() {
                {
                  const renderDrawInfo = this._renderDrawInfo;
                  if (!renderDrawInfo) {
                    return;
                  }
                  renderDrawInfo.setVData(this.vData.buffer);
                  renderDrawInfo.setIData(this.iData.buffer);
                  renderDrawInfo.setVBCount(this._vc);
                  renderDrawInfo.setIBCount(this._ic);
                  renderDrawInfo.setVertexOffset(this.vertexStart);
                  renderDrawInfo.setIndexOffset(this.indexStart);
                  renderDrawInfo.setIsMeshBuffer(this._isMeshBuffer);
                  renderDrawInfo.setMaterial(this.material);
                  const frame = this.frame;
                  if (frame) {
                    renderDrawInfo.setTexture(frame.getGFXTexture());
                    renderDrawInfo.setSampler(frame.getGFXSampler());
                  }
                }
              }
              particleInitRenderDrawInfo(entity) {
                {
                  if (entity.renderEntityType === RenderEntityType.STATIC) {
                    if (!this._renderDrawInfo) {
                      const drawInfo = entity.getStaticRenderDrawInfo();
                      if (drawInfo) {
                        this._renderDrawInfo = drawInfo;
                      }
                    }
                  }
                }
              }
            } exports("M", MeshRenderData);

            var _dec$1, _dec2$1, _class$1, _class2$1, _initializer$1, _initializer2$1, _class3$1;
            const _vec2a = new Vec2();
            const _vec2b = new Vec2();
            const _vec3a = new Vec3();
            const _mat4_temp = new Mat4();
            const _matrix = new Mat4();
            const _worldMatrix = new Mat4();
            const _zeroMatrix = new Mat4(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
            const _rect = new Rect();
            let UITransform = exports("j", (_dec$1 = ccclass('cc.UITransform'), _dec2$1 = executionOrder(110), _dec$1(_class$1 = _dec2$1(_class$1 = disallowMultiple(_class$1 = (_class2$1 = (_class3$1 = class UITransform extends Component {
              constructor() {
                super();
                this._priority = 0;
                this._contentSize = _initializer$1 && _initializer$1();
                this._anchorPoint = _initializer2$1 && _initializer2$1();
              }
              get contentSize() {
                return this._contentSize;
              }
              set contentSize(value) {
                if (this._contentSize.equals(value)) {
                  return;
                }
                {
                  this._contentSize.set(value);
                  this.node.emit(NodeEventType.SIZE_CHANGED);
                }
                this._markRenderDataDirty();
              }
              get width() {
                return this._contentSize.width;
              }
              set width(value) {
                if (this._contentSize.width === value) {
                  return;
                }
                {
                  this._contentSize.width = value;
                  this.node.emit(NodeEventType.SIZE_CHANGED);
                }
                this._markRenderDataDirty();
              }
              get height() {
                return this._contentSize.height;
              }
              set height(value) {
                if (this.contentSize.height === value) {
                  return;
                }
                {
                  this._contentSize.height = value;
                  this.node.emit(NodeEventType.SIZE_CHANGED);
                }
                this._markRenderDataDirty();
              }
              get anchorPoint() {
                return this._anchorPoint;
              }
              set anchorPoint(value) {
                if (this._anchorPoint.equals(value)) {
                  return;
                }
                this._anchorPoint.set(value);
                this.node.emit(NodeEventType.ANCHOR_CHANGED, this._anchorPoint);
                this._markRenderDataDirty();
              }
              get anchorX() {
                return this._anchorPoint.x;
              }
              set anchorX(value) {
                if (this._anchorPoint.x === value) {
                  return;
                }
                this._anchorPoint.x = value;
                this.node.emit(NodeEventType.ANCHOR_CHANGED, this._anchorPoint);
                this._markRenderDataDirty();
              }
              get anchorY() {
                return this._anchorPoint.y;
              }
              set anchorY(value) {
                if (this._anchorPoint.y === value) {
                  return;
                }
                this._anchorPoint.y = value;
                this.node.emit(NodeEventType.ANCHOR_CHANGED, this._anchorPoint);
                this._markRenderDataDirty();
              }
              get priority() {
                return this._priority;
              }
              set priority(value) {
                if (this._priority === value) {
                  return;
                }
                if (this.node.getComponent('cc.RenderRoot2D')) {
                  warnID(6706);
                  return;
                }
                this._priority = value;
                if (this.node.parent) {
                  UITransform.insertChangeMap(this.node.parent);
                }
              }
              get visibility() {
                const camera = director.root.batcher2D.getFirstRenderCamera(this.node);
                return camera ? camera.visibility : 0;
              }
              get cameraPriority() {
                const camera = director.root.batcher2D.getFirstRenderCamera(this.node);
                return camera ? camera.priority : 0;
              }
              __preload() {
                this.node._uiProps.uiTransformComp = this;
              }
              onLoad() {
                if (this.node.parent) {
                  UITransform.insertChangeMap(this.node.parent);
                }
              }
              onEnable() {
                this.node.on(NodeEventType.PARENT_CHANGED, this._parentChanged, this);
                this._markRenderDataDirty();
              }
              onDisable() {
                this.node.off(NodeEventType.PARENT_CHANGED, this._parentChanged, this);
              }
              onDestroy() {
                this.node._uiProps.uiTransformComp = null;
              }
              setContentSize(size, height) {
                const locContentSize = this._contentSize;
                let locWidth;
                let locHeight;
                if (height === undefined) {
                  size = size;
                  if (approx(size.width, locContentSize.width, EPSILON) && approx(size.height, locContentSize.height, EPSILON)) {
                    return;
                  }
                  locWidth = size.width;
                  locHeight = size.height;
                } else {
                  size = size;
                  if (approx(size, locContentSize.width, EPSILON) && approx(height, locContentSize.height, EPSILON)) {
                    return;
                  }
                  locWidth = size;
                  locHeight = height;
                }
                {
                  locContentSize.width = locWidth;
                  locContentSize.height = locHeight;
                  this.node.emit(NodeEventType.SIZE_CHANGED);
                }
                this._markRenderDataDirty();
              }
              setAnchorPoint(point, y) {
                const locAnchorPoint = this._anchorPoint;
                if (y === undefined) {
                  point = point;
                  if (point.x === locAnchorPoint.x && point.y === locAnchorPoint.y) {
                    return;
                  }
                  locAnchorPoint.x = point.x;
                  locAnchorPoint.y = point.y;
                } else {
                  if (point === locAnchorPoint.x && y === locAnchorPoint.y) {
                    return;
                  }
                  locAnchorPoint.x = point;
                  locAnchorPoint.y = y;
                }
                this.node.emit(NodeEventType.ANCHOR_CHANGED, this._anchorPoint);
                this._markRenderDataDirty();
              }
              isHit(uiPoint) {
                const w = this._contentSize.width;
                const h = this._contentSize.height;
                const v2WorldPt = _vec2a;
                const testPt = _vec2b;
                const cameras = this._getRenderScene().cameras;
                for (let i = 0; i < cameras.length; i++) {
                  const camera = cameras[i];
                  if (!(camera.visibility & this.node.layer)) continue;
                  camera.node.getWorldRT(_mat4_temp);
                  const m12 = _mat4_temp.m12;
                  const m13 = _mat4_temp.m13;
                  const center = visibleRect.center;
                  _mat4_temp.m12 = center.x - (_mat4_temp.m00 * m12 + _mat4_temp.m04 * m13);
                  _mat4_temp.m13 = center.y - (_mat4_temp.m01 * m12 + _mat4_temp.m05 * m13);
                  Mat4.invert(_mat4_temp, _mat4_temp);
                  Vec2.transformMat4(v2WorldPt, uiPoint, _mat4_temp);
                  this.node.getWorldMatrix(_worldMatrix);
                  Mat4.invert(_mat4_temp, _worldMatrix);
                  if (Mat4.strictEquals(_mat4_temp, _zeroMatrix)) {
                    continue;
                  }
                  Vec2.transformMat4(testPt, v2WorldPt, _mat4_temp);
                  testPt.x += this._anchorPoint.x * w;
                  testPt.y += this._anchorPoint.y * h;
                  let hit = false;
                  if (testPt.x >= 0 && testPt.y >= 0 && testPt.x <= w && testPt.y <= h) {
                    hit = this._maskTest(v2WorldPt);
                  }
                  if (hit) {
                    return true;
                  }
                }
                return false;
              }
              hitTest(screenPoint, windowId = 0) {
                const w = this._contentSize.width;
                const h = this._contentSize.height;
                const v3WorldPt = _vec3a;
                const v2WorldPt = _vec2a;
                const testPt = _vec2b;
                const cameras = this._getRenderScene().cameras;
                for (let i = 0; i < cameras.length; i++) {
                  const camera = cameras[i];
                  if (!(camera.visibility & this.node.layer) || camera.window && !camera.window.swapchain) {
                    continue;
                  }
                  if (camera.systemWindowId !== windowId) {
                    continue;
                  }
                  Vec3.set(v3WorldPt, screenPoint.x, screenPoint.y, 0);
                  camera.screenToWorld(v3WorldPt, v3WorldPt);
                  Vec2.set(v2WorldPt, v3WorldPt.x, v3WorldPt.y);
                  this.node.getWorldMatrix(_worldMatrix);
                  Mat4.invert(_mat4_temp, _worldMatrix);
                  if (Mat4.strictEquals(_mat4_temp, _zeroMatrix)) {
                    continue;
                  }
                  Vec2.transformMat4(testPt, v2WorldPt, _mat4_temp);
                  testPt.x += this._anchorPoint.x * w;
                  testPt.y += this._anchorPoint.y * h;
                  let hit = false;
                  if (testPt.x >= 0 && testPt.y >= 0 && testPt.x <= w && testPt.y <= h) {
                    hit = this._maskTest(v2WorldPt);
                  }
                  if (hit) {
                    return true;
                  }
                }
                return false;
              }
              _maskTest(pointInWorldSpace) {
                var _this$node, _this$node$eventProce;
                const maskList = (_this$node = this.node) == null ? undefined : (_this$node$eventProce = _this$node.eventProcessor) == null ? undefined : _this$node$eventProce.maskList;
                if (maskList) {
                  let parent = this.node;
                  const length = maskList.length;
                  for (let i = 0, j = 0; parent && j < length; ++i, parent = parent.parent) {
                    const temp = maskList[j];
                    if (i === temp.index) {
                      if (parent === temp.comp.node) {
                        const comp = temp.comp;
                        if (comp && comp._enabled && !comp.isHit(pointInWorldSpace)) {
                          return false;
                        }
                        j++;
                      } else {
                        maskList.length = j;
                        break;
                      }
                    } else if (i > temp.index) {
                      maskList.length = j;
                      break;
                    }
                  }
                }
                return true;
              }
              convertToNodeSpaceAR(worldPoint, out) {
                this.node.getWorldMatrix(_worldMatrix);
                Mat4.invert(_mat4_temp, _worldMatrix);
                if (!out) {
                  out = new Vec3();
                }
                return Vec3.transformMat4(out, worldPoint, _mat4_temp);
              }
              convertToWorldSpaceAR(nodePoint, out) {
                this.node.getWorldMatrix(_worldMatrix);
                if (!out) {
                  out = new Vec3();
                }
                return Vec3.transformMat4(out, nodePoint, _worldMatrix);
              }
              getBoundingBox() {
                const rect = new Rect();
                this._selfBoundingBox(rect);
                Mat4.fromSRT(_matrix, this.node.rotation, this.node.position, this.node.scale);
                rect.transformMat4(_matrix);
                return rect;
              }
              getBoundingBoxToWorld() {
                const rect = new Rect();
                const locChildren = this.node.children;
                for (let i = 0; i < locChildren.length; ++i) {
                  const child = locChildren[i];
                  if (child && child.active) {
                    const uiTransform = child.getComponent(UITransform);
                    if (uiTransform && uiTransform.contentSize.width && uiTransform.contentSize.height) {
                      uiTransform._selfBoundingBox(_rect);
                      _rect.transformMat4(child.worldMatrix);
                      if (rect.width === 0) {
                        rect.set(_rect);
                      } else {
                        Rect.union(rect, rect, _rect);
                      }
                    }
                  }
                }
                if (this._contentSize.width && this._contentSize.height) {
                  this._selfBoundingBox(_rect);
                  _rect.transformMat4(this.node.worldMatrix);
                  if (rect.width === 0) {
                    rect.set(_rect);
                  } else {
                    Rect.union(rect, rect, _rect);
                  }
                }
                return rect;
              }
              getBoundingBoxTo(targetMat) {
                const rect = new Rect();
                const locChildren = this.node.children;
                Mat4.invert(_mat4_temp, targetMat);
                for (let i = 0; i < locChildren.length; ++i) {
                  const child = locChildren[i];
                  if (child && child.active) {
                    const uiTransform = child.getComponent(UITransform);
                    if (uiTransform && uiTransform.contentSize.width && uiTransform.contentSize.height) {
                      uiTransform._selfBoundingBox(_rect);
                      Mat4.multiply(_matrix, child.worldMatrix, _mat4_temp);
                      _rect.transformMat4(_matrix);
                      if (rect.width === 0) {
                        rect.set(_rect);
                      } else {
                        Rect.union(rect, rect, _rect);
                      }
                    }
                  }
                }
                if (this._contentSize.width && this._contentSize.height) {
                  this._selfBoundingBox(_rect);
                  Mat4.multiply(_matrix, this.node.worldMatrix, _mat4_temp);
                  _rect.transformMat4(_matrix);
                  if (rect.width === 0) {
                    rect.set(_rect);
                  } else {
                    Rect.union(rect, rect, _rect);
                  }
                }
                return rect;
              }
              getComputeAABB(out) {
                const width = this._contentSize.width;
                const height = this._contentSize.height;
                _rect.set(-this._anchorPoint.x * width, -this._anchorPoint.y * height, width, height);
                _rect.transformMat4(this.node.worldMatrix);
                const px = _rect.x + _rect.width * 0.5;
                const py = _rect.y + _rect.height * 0.5;
                const pz = this.node.worldPosition.z;
                const w = _rect.width / 2;
                const h = _rect.height / 2;
                const l = 0.001;
                if (out != null) {
                  AABB.set(out, px, py, pz, w, h, l);
                  return out;
                } else {
                  return new AABB(px, py, pz, w, h, l);
                }
              }
              _selfBoundingBox(out) {
                const width = this._contentSize.width;
                const height = this._contentSize.height;
                out.set(-this._anchorPoint.x * width, -this._anchorPoint.y * height, width, height);
                return out;
              }
              _parentChanged(node) {
                if (this.node.getComponent('cc.RenderRoot2D')) {
                  return;
                }
                if (this.node.parent) {
                  UITransform.insertChangeMap(this.node.parent);
                }
              }
              _markRenderDataDirty() {
                const uiComp = this.node._uiProps.uiComp;
                if (uiComp) {
                  uiComp._markForUpdateRenderData();
                }
              }
              static insertChangeMap(node) {
                const key = node.uuid;
                if (!UITransform.priorityChangeNodeMap.has(key)) {
                  UITransform.priorityChangeNodeMap.set(key, node);
                }
              }
              static _sortChildrenSibling(node) {
                const siblings = node.children;
                if (siblings) {
                  siblings.sort((a, b) => {
                    const aComp = a._getUITransformComp();
                    const bComp = b._getUITransformComp();
                    const ca = aComp ? aComp._priority : 0;
                    const cb = bComp ? bComp._priority : 0;
                    const diff = ca - cb;
                    if (diff === 0) return a.siblingIndex - b.siblingIndex;
                    return diff;
                  });
                }
              }
              static _sortSiblings() {
                UITransform.priorityChangeNodeMap.forEach((node, ID) => {
                  UITransform._sortChildrenSibling(node);
                  node._updateSiblingIndex();
                  node.emit('childrenSiblingOrderChanged');
                });
                UITransform.priorityChangeNodeMap.clear();
              }
              static _cleanChangeMap() {
                UITransform.priorityChangeNodeMap.clear();
              }
            }, _class3$1.EventType = NodeEventType, _class3$1.priorityChangeNodeMap = new Map(), _class3$1), (_initializer$1 = applyDecoratedInitializer(_class2$1.prototype, "_contentSize", [serializable], function () {
              return new Size(100, 100);
            }), _initializer2$1 = applyDecoratedInitializer(_class2$1.prototype, "_anchorPoint", [serializable], function () {
              return new Vec2(0.5, 0.5);
            })), _class2$1)) || _class$1) || _class$1) || _class$1));
            director.on(DirectorEvent.AFTER_UPDATE, UITransform._sortSiblings);
            director.on(DirectorEvent.BEFORE_SCENE_LAUNCH, UITransform._cleanChangeMap);

            var _dec, _dec2, _dec3, _dec4, _class, _class2, _initializer, _initializer2, _initializer3, _initializer4, _initializer5, _class3;
            ccenum(BlendFactor);
            ccenum(BlendOp);
            ccenum(ColorMask);
            let InstanceMaterialType; exports("I", InstanceMaterialType);
            (function (InstanceMaterialType) {
              InstanceMaterialType[InstanceMaterialType["ADD_COLOR"] = 0] = "ADD_COLOR";
              InstanceMaterialType[InstanceMaterialType["ADD_COLOR_AND_TEXTURE"] = 1] = "ADD_COLOR_AND_TEXTURE";
              InstanceMaterialType[InstanceMaterialType["GRAYSCALE"] = 2] = "GRAYSCALE";
              InstanceMaterialType[InstanceMaterialType["USE_ALPHA_SEPARATED"] = 3] = "USE_ALPHA_SEPARATED";
              InstanceMaterialType[InstanceMaterialType["USE_ALPHA_SEPARATED_AND_GRAY"] = 4] = "USE_ALPHA_SEPARATED_AND_GRAY";
            })(InstanceMaterialType || (exports("I", InstanceMaterialType = {})));
            let UIRenderer = exports("U", (_dec = ccclass('cc.UIRenderer'), _dec2 = requireComponent(UITransform), _dec3 = type(Material), _dec4 = type(Material), _dec(_class = _dec2(_class = (_class2 = (_class3 = class UIRenderer extends Renderer {
              constructor() {
                super();
                this._renderData = null;
                this._materials = _initializer && _initializer();
                this._customMaterial = _initializer2 && _initializer2();
                this._srcBlendFactor = _initializer3 && _initializer3();
                this._dstBlendFactor = _initializer4 && _initializer4();
                this._color = _initializer5 && _initializer5();
                this._stencilStage = Stage.DISABLED;
                this._assembler = null;
                this._postAssembler = null;
                this._renderFlag = true;
                this._instanceMaterialType = -1;
                this._srcBlendFactorCache = BlendFactor.SRC_ALPHA;
                this._dstBlendFactorCache = BlendFactor.ONE_MINUS_SRC_ALPHA;
                this._dirtyVersion = -1;
                this._internalId = -1;
                this._flagChangedVersion = -1;
                this._priority = 0;
                this._fillColorType = RenderEntityFillColorType.COLOR;
                this._lastParent = null;
                this._renderEntity = this.createRenderEntity();
                {
                  this.priority = SortingLayers.getDefaultPriority();
                }
              }
              get sharedMaterials() {
                return this._materials;
              }
              set sharedMaterials(val) {
                for (let i = 0; i < val.length; i++) {
                  if (val[i] !== this._materials[i]) {
                    this.setSharedMaterial(val[i], i);
                  }
                }
                if (val.length < this._materials.length) {
                  for (let i = val.length; i < this._materials.length; i++) {
                    this.setSharedMaterial(null, i);
                  }
                  this._materials.splice(val.length);
                }
              }
              get customMaterial() {
                return this._customMaterial;
              }
              set customMaterial(val) {
                this._customMaterial = val;
                this.updateMaterial();
              }
              get color() {
                return this._color;
              }
              set color(value) {
                if (this._color.equals(value)) {
                  return;
                }
                this._color.set(value);
                this._updateColor();
              }
              get renderData() {
                return this._renderData;
              }
              setRenderData(renderData) {
                this._renderData = renderData;
              }
              get stencilStage() {
                return this._stencilStage;
              }
              set stencilStage(val) {
                this._stencilStage = val;
                this._renderEntity.setStencilStage(val);
              }
              get srcBlendFactor() {
                return this._srcBlendFactor;
              }
              set srcBlendFactor(srcBlendFactor) {
                this._srcBlendFactor = srcBlendFactor;
              }
              get priority() {
                return this._priority;
              }
              set priority(val) {
                this._priority = val;
                {
                  this._renderEntity.setPriority(val);
                }
              }
              get batcher() {
                return director.root.batcher2D;
              }
              get renderEntity() {
                {
                  assert(Boolean(this._renderEntity), 'this._renderEntity should not be invalid');
                }
                return this._renderEntity;
              }
              getFillColorType() {
                return this._fillColorType;
              }
              setFillColorType(val) {
                this._fillColorType = val;
                {
                  this._renderEntity.setFillColorType(val);
                }
              }
              set _useVertexOpacity(val) {
                this.setFillColorType(RenderEntityFillColorType.VERTEX);
              }
              get _useVertexOpacity() {
                return this._fillColorType === RenderEntityFillColorType.VERTEX;
              }
              get useVertexOpacity() {
                return this._fillColorType === RenderEntityFillColorType.VERTEX;
              }
              onLoad() {
                this._renderEntity.setNode(this.node);
              }
              __preload() {
                this.node._uiProps.uiComp = this;
                if (this._flushAssembler) {
                  this._flushAssembler();
                }
              }
              onEnable() {
                this.node.on(NodeEventType.ANCHOR_CHANGED, this._nodeStateChange, this);
                this.node.on(NodeEventType.SIZE_CHANGED, this._nodeStateChange, this);
                this.node.on(NodeEventType.PARENT_CHANGED, this._colorDirty, this);
                if (!this._renderData && this._flushAssembler) {
                  this._flushAssembler();
                }
                this.updateMaterial();
                this._colorDirty();
                uiRendererManager.addRenderer(this);
                this._markForUpdateRenderData();
              }
              onRestore() {
                this.updateMaterial();
                this._markForUpdateRenderData();
              }
              _destroyData() {
                this.destroyRenderData();
                if (this._materials) {
                  for (let i = 0; i < this._materials.length; i++) {
                    this.setSharedMaterial(null, i, true);
                  }
                }
              }
              onDisable() {
                this.node.off(NodeEventType.ANCHOR_CHANGED, this._nodeStateChange, this);
                this.node.off(NodeEventType.SIZE_CHANGED, this._nodeStateChange, this);
                this.node.off(NodeEventType.PARENT_CHANGED, this._colorDirty, this);
                this.destroyRenderData();
                uiRendererManager.removeRenderer(this);
                this._renderFlag = false;
                this._renderEntity.enabled = false;
              }
              onDestroy() {
                this._renderEntity.setNode(null);
                if (this.node._uiProps.uiComp === this) {
                  this.node._uiProps.uiComp = null;
                }
                this._destroyData();
              }
              markForUpdateRenderData(enable = true) {
                this._markForUpdateRenderData(enable);
              }
              _markForUpdateRenderData(enable = true) {
                if (enable) {
                  const renderData = this._renderData;
                  if (renderData) {
                    renderData.vertDirty = true;
                  }
                  uiRendererManager.markDirtyRenderer(this);
                }
              }
              requestRenderData(drawInfoType = RenderDrawInfoType.COMP) {
                const data = RenderData.add();
                data.initRenderDrawInfo(this, drawInfoType);
                this._renderData = data;
                return data;
              }
              destroyRenderData() {
                this.renderEntity.clearRenderDrawInfos();
                if (!this._renderData) {
                  return;
                }
                RenderData.remove(this._renderData);
                this._renderData = null;
              }
              updateRenderer() {
                const assembler = this._assembler;
                if (assembler && assembler.updateRenderData) {
                  assembler.updateRenderData(this);
                }
                this._renderFlag = this._canRender();
                this._renderEntity.enabled = this._renderFlag;
              }
              fillBuffers(render) {
                if (this._renderFlag) {
                  this._render(render);
                }
              }
              postUpdateAssembler(render) {
                if (this._postAssembler && this._renderFlag) {
                  this._postRender(render);
                }
              }
              _render(render) {}
              _postRender(render) {}
              _canRender() {
                {
                  assert(this.isValid, 'this component should not be invalid!');
                }
                return this.getSharedMaterial(0) !== null && this._enabled && this._color.a > 0;
              }
              _postCanRender() {}
              updateMaterial() {
                if (this._customMaterial) {
                  if (this.getSharedMaterial(0) !== this._customMaterial) {
                    this.setSharedMaterial(this._customMaterial, 0);
                  }
                  return;
                }
                const mat = this._updateBuiltinMaterial();
                this.setSharedMaterial(mat, 0);
                if (this.stencilStage === Stage.ENTER_LEVEL || this.stencilStage === Stage.ENTER_LEVEL_INVERTED) {
                  this.getMaterialInstance(0).recompileShaders({
                    USE_ALPHA_TEST: true
                  });
                }
                this._updateBlendFunc();
              }
              _updateColor() {
                this._colorDirty();
                this.setEntityColor(this._color);
                const assembler = this._assembler;
                if (assembler) {
                  if (assembler.updateColor) {
                    assembler.updateColor(this);
                  }
                  const renderFlag = this._renderFlag;
                  this._renderFlag = this._canRender();
                  this.setEntityEnabled(this._renderFlag);
                  if (renderFlag !== this._renderFlag) {
                    const renderData = this.renderData;
                    if (renderData) {
                      renderData.vertDirty = true;
                    }
                  }
                }
              }
              setEntityColorDirty(dirty) {
                {
                  this._renderEntity.colorDirty = dirty;
                }
              }
              setEntityColor(color) {
                {
                  this._renderEntity.color = color;
                }
              }
              setEntityOpacity(opacity) {
                {
                  this.node._setLocalOpacity(opacity);
                }
              }
              setEntityEnabled(enabled) {
                {
                  this._renderEntity.enabled = enabled;
                }
              }
              _updateBlendFunc() {
                let target = this.getRenderMaterial(0).passes[0].blendState.targets[0];
                this._dstBlendFactorCache = target.blendDst;
                this._srcBlendFactorCache = target.blendSrc;
                if (this._dstBlendFactorCache !== this._dstBlendFactor || this._srcBlendFactorCache !== this._srcBlendFactor) {
                  target = this.getMaterialInstance(0).passes[0].blendState.targets[0];
                  target.blend = true;
                  target.blendDstAlpha = BlendFactor.ONE_MINUS_SRC_ALPHA;
                  target.blendDst = this._dstBlendFactor;
                  target.blendSrc = this._srcBlendFactor;
                  const targetPass = this.getMaterialInstance(0).passes[0];
                  targetPass.blendState.setTarget(0, target);
                  targetPass._updatePassHash();
                  this._dstBlendFactorCache = this._dstBlendFactor;
                  this._srcBlendFactorCache = this._srcBlendFactor;
                }
              }
              _nodeStateChange(transformType) {
                if (this._renderData) {
                  this._markForUpdateRenderData();
                }
                for (let i = 0; i < this.node.children.length; ++i) {
                  const child = this.node.children[i];
                  const renderComp = child.getComponent(UIRenderer);
                  if (renderComp) {
                    renderComp._markForUpdateRenderData();
                  }
                }
              }
              _colorDirty() {
                this.node._uiProps.colorDirty = true;
                this.setEntityColorDirty(true);
              }
              _onMaterialModified(idx, material) {
                if (this._renderData) {
                  this._markForUpdateRenderData();
                  this._renderData.passDirty = true;
                }
                super._onMaterialModified(idx, material);
              }
              _updateBuiltinMaterial() {
                let mat;
                switch (this._instanceMaterialType) {
                  case InstanceMaterialType.ADD_COLOR:
                    mat = builtinResMgr.get(`ui-base-material`);
                    break;
                  case InstanceMaterialType.GRAYSCALE:
                    mat = builtinResMgr.get(`ui-sprite-gray-material`);
                    break;
                  case InstanceMaterialType.USE_ALPHA_SEPARATED:
                    mat = builtinResMgr.get(`ui-sprite-alpha-sep-material`);
                    break;
                  case InstanceMaterialType.USE_ALPHA_SEPARATED_AND_GRAY:
                    mat = builtinResMgr.get(`ui-sprite-gray-alpha-sep-material`);
                    break;
                  default:
                    mat = builtinResMgr.get(`ui-sprite-material`);
                    break;
                }
                return mat;
              }
              setNodeDirty() {
                if (this._renderData) {
                  this._renderData.nodeDirty = true;
                }
              }
              setTextureDirty() {
                if (this._renderData) {
                  this._renderData.textureDirty = true;
                }
              }
              createRenderEntity() {
                return new RenderEntity(RenderEntityType.STATIC);
              }
            }, _class3.BlendState = BlendFactor, _class3.Assembler = null, _class3.PostAssembler = null, _class3), (_applyDecoratedDescriptor(_class2.prototype, "sharedMaterials", [override], Object.getOwnPropertyDescriptor(_class2.prototype, "sharedMaterials"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "customMaterial", [_dec3], Object.getOwnPropertyDescriptor(_class2.prototype, "customMaterial"), _class2.prototype), _initializer = applyDecoratedInitializer(_class2.prototype, "_materials", [override], function () {
              return [];
            }), _initializer2 = applyDecoratedInitializer(_class2.prototype, "_customMaterial", [_dec4], function () {
              return null;
            }), _initializer3 = applyDecoratedInitializer(_class2.prototype, "_srcBlendFactor", [serializable], function () {
              return BlendFactor.SRC_ALPHA;
            }), _initializer4 = applyDecoratedInitializer(_class2.prototype, "_dstBlendFactor", [serializable], function () {
              return BlendFactor.ONE_MINUS_SRC_ALPHA;
            }), _initializer5 = applyDecoratedInitializer(_class2.prototype, "_color", [serializable], function () {
              return Color.WHITE.clone();
            })), _class2)) || _class) || _class));
            cclegacy.internal.UIRenderer = UIRenderer;

        })
    };
}));
