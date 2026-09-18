System.register("q-bundled:///fs/cocos/rendering/custom/render-graph.js", ["./graph.js", "../../gfx/index.js", "./types.js", "../../core/memop/index.js"], function (_export, _context) {
  "use strict";

  var AdjI, ED, InEI, OutE, OutEI, AccessFlagBit, ClearFlagBit, Color, Format, LoadOp, SampleCount, ShaderStageFlagBit, StoreOp, TextureFlagBit, TextureType, Viewport, AccessType, AttachmentType, ClearValueType, LightInfo, QueueHint, ResourceDimension, ResourceFlags, ResourceResidency, SceneFlags, RecyclePool, ClearValue, RasterView, ComputeView, ResourceDesc, ResourceTraits, RenderSwapchain, ResourceStates, ManagedBuffer, PersistentBuffer, ManagedTexture, PersistentTexture, ManagedResource, Subpass, SubpassGraphVertex, SubpassGraphComponent, SubpassGraph, RasterSubpass, ComputeSubpass, RasterPass, PersistentRenderPassAndFramebuffer, FormatView, SubresourceView, ResourceGraphValue, ResourceGraphVertex, ResourceGraphComponent, ResourceGraph, ComputePass, ResolvePass, CopyPass, MovePass, RaytracePass, ClearView, RenderQueue, CullingFlags, SceneData, Dispatch, BlitType, Blit, RenderData, RenderGraphValue, RenderGraphVertex, RenderGraphComponent, RenderGraph, RenderGraphObjectPool;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
  function _createForOfIteratorHelperLoose(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (it) return (it = it.call(o)).next.bind(it); if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; return function () { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
  function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
  function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; } /*
                                                                                                                                                                                       Copyright (c) 2021-2024 Xiamen Yaji Software Co., Ltd.
                                                                                                                                                                                      
                                                                                                                                                                                       https://www.cocos.com
                                                                                                                                                                                      
                                                                                                                                                                                       Permission is hereby granted, free of charge, to any person obtaining a copy
                                                                                                                                                                                       of this software and associated documentation files (the "Software"), to deal
                                                                                                                                                                                       in the Software without restriction, including without limitation the rights to
                                                                                                                                                                                       use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies
                                                                                                                                                                                       of the Software, and to permit persons to whom the Software is furnished to do so,
                                                                                                                                                                                       subject to the following conditions:
                                                                                                                                                                                      
                                                                                                                                                                                       The above copyright notice and this permission notice shall be included in
                                                                                                                                                                                       all copies or substantial portions of the Software.
                                                                                                                                                                                      
                                                                                                                                                                                       THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
                                                                                                                                                                                       IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
                                                                                                                                                                                       FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
                                                                                                                                                                                       AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
                                                                                                                                                                                       LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
                                                                                                                                                                                       OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
                                                                                                                                                                                       THE SOFTWARE.
                                                                                                                                                                                      */ /**
                                                                                                                                                                                          * ========================= !DO NOT CHANGE THE FOLLOWING SECTION MANUALLY! =========================
                                                                                                                                                                                          * The following section is auto-generated.
                                                                                                                                                                                          * ========================= !DO NOT CHANGE THE FOLLOWING SECTION MANUALLY! =========================
                                                                                                                                                                                          */ /* eslint-disable max-len */
  function resetColor(v) {
    v.x = 0;
    v.y = 0;
    v.z = 0;
    v.w = 0;
  }
  function resetViewport(v) {
    v.left = 0;
    v.top = 0;
    v.width = 0;
    v.height = 0;
    v.minDepth = 0;
    v.maxDepth = 1;
  }
  function getResourceGraphValueName(e) {
    switch (e) {
      case ResourceGraphValue.Managed:
        return 'Managed';
      case ResourceGraphValue.ManagedBuffer:
        return 'ManagedBuffer';
      case ResourceGraphValue.ManagedTexture:
        return 'ManagedTexture';
      case ResourceGraphValue.PersistentBuffer:
        return 'PersistentBuffer';
      case ResourceGraphValue.PersistentTexture:
        return 'PersistentTexture';
      case ResourceGraphValue.Framebuffer:
        return 'Framebuffer';
      case ResourceGraphValue.Swapchain:
        return 'Swapchain';
      case ResourceGraphValue.FormatView:
        return 'FormatView';
      case ResourceGraphValue.SubresourceView:
        return 'SubresourceView';
      default:
        return '';
    }
  }
  function getRenderGraphValueName(e) {
    switch (e) {
      case RenderGraphValue.RasterPass:
        return 'RasterPass';
      case RenderGraphValue.RasterSubpass:
        return 'RasterSubpass';
      case RenderGraphValue.ComputeSubpass:
        return 'ComputeSubpass';
      case RenderGraphValue.Compute:
        return 'Compute';
      case RenderGraphValue.Resolve:
        return 'Resolve';
      case RenderGraphValue.Copy:
        return 'Copy';
      case RenderGraphValue.Move:
        return 'Move';
      case RenderGraphValue.Raytrace:
        return 'Raytrace';
      case RenderGraphValue.Queue:
        return 'Queue';
      case RenderGraphValue.Scene:
        return 'Scene';
      case RenderGraphValue.Blit:
        return 'Blit';
      case RenderGraphValue.Dispatch:
        return 'Dispatch';
      case RenderGraphValue.Clear:
        return 'Clear';
      case RenderGraphValue.Viewport:
        return 'Viewport';
      default:
        return '';
    }
  }
  function createPool(Constructor) {
    return new RecyclePool(function () {
      return new Constructor();
    }, 16);
  }
  _export({
    getResourceGraphValueName: getResourceGraphValueName,
    getRenderGraphValueName: getRenderGraphValueName
  });
  return {
    setters: [function (_graphJs) {
      AdjI = _graphJs.AdjI;
      ED = _graphJs.ED;
      InEI = _graphJs.InEI;
      OutE = _graphJs.OutE;
      OutEI = _graphJs.OutEI;
    }, function (_gfxIndexJs) {
      AccessFlagBit = _gfxIndexJs.AccessFlagBit;
      ClearFlagBit = _gfxIndexJs.ClearFlagBit;
      Color = _gfxIndexJs.Color;
      Format = _gfxIndexJs.Format;
      LoadOp = _gfxIndexJs.LoadOp;
      SampleCount = _gfxIndexJs.SampleCount;
      ShaderStageFlagBit = _gfxIndexJs.ShaderStageFlagBit;
      StoreOp = _gfxIndexJs.StoreOp;
      TextureFlagBit = _gfxIndexJs.TextureFlagBit;
      TextureType = _gfxIndexJs.TextureType;
      Viewport = _gfxIndexJs.Viewport;
    }, function (_typesJs) {
      AccessType = _typesJs.AccessType;
      AttachmentType = _typesJs.AttachmentType;
      ClearValueType = _typesJs.ClearValueType;
      LightInfo = _typesJs.LightInfo;
      QueueHint = _typesJs.QueueHint;
      ResourceDimension = _typesJs.ResourceDimension;
      ResourceFlags = _typesJs.ResourceFlags;
      ResourceResidency = _typesJs.ResourceResidency;
      SceneFlags = _typesJs.SceneFlags;
    }, function (_coreMemopIndexJs) {
      RecyclePool = _coreMemopIndexJs.RecyclePool;
    }],
    execute: function () {
      _export("ClearValue", ClearValue = /*#__PURE__*/function () {
        function ClearValue(x, y, z, w) {
          if (x === void 0) {
            x = 0;
          }
          if (y === void 0) {
            y = 0;
          }
          if (z === void 0) {
            z = 0;
          }
          if (w === void 0) {
            w = 0;
          }
          this.x = x;
          this.y = y;
          this.z = z;
          this.w = w;
        }
        var _proto = ClearValue.prototype;
        _proto.reset = function reset(x, y, z, w) {
          this.x = x;
          this.y = y;
          this.z = z;
          this.w = w;
        };
        return ClearValue;
      }());
      _export("RasterView", RasterView = /*#__PURE__*/function () {
        function RasterView(slotName, accessType, attachmentType, loadOp, storeOp, clearFlags, clearColor, shaderStageFlags) {
          if (slotName === void 0) {
            slotName = '';
          }
          if (accessType === void 0) {
            accessType = AccessType.WRITE;
          }
          if (attachmentType === void 0) {
            attachmentType = AttachmentType.RENDER_TARGET;
          }
          if (loadOp === void 0) {
            loadOp = LoadOp.LOAD;
          }
          if (storeOp === void 0) {
            storeOp = StoreOp.STORE;
          }
          if (clearFlags === void 0) {
            clearFlags = ClearFlagBit.ALL;
          }
          if (clearColor === void 0) {
            clearColor = new Color();
          }
          if (shaderStageFlags === void 0) {
            shaderStageFlags = ShaderStageFlagBit.NONE;
          }
          this.slotName1 = '';
          this.slotID = 0;
          this.slotName = slotName;
          this.accessType = accessType;
          this.attachmentType = attachmentType;
          this.loadOp = loadOp;
          this.storeOp = storeOp;
          this.clearFlags = clearFlags;
          this.clearColor = clearColor;
          this.shaderStageFlags = shaderStageFlags;
        }
        var _proto2 = RasterView.prototype;
        _proto2.reset = function reset(slotName, accessType, attachmentType, loadOp, storeOp, clearFlags, shaderStageFlags) {
          this.slotName = slotName;
          this.slotName1 = '';
          this.accessType = accessType;
          this.attachmentType = attachmentType;
          this.loadOp = loadOp;
          this.storeOp = storeOp;
          this.clearFlags = clearFlags;
          resetColor(this.clearColor);
          this.slotID = 0;
          this.shaderStageFlags = shaderStageFlags;
        };
        return RasterView;
      }());
      _export("ComputeView", ComputeView = /*#__PURE__*/function () {
        function ComputeView(name, accessType, clearFlags, clearValueType, clearValue, shaderStageFlags) {
          if (name === void 0) {
            name = '';
          }
          if (accessType === void 0) {
            accessType = AccessType.READ;
          }
          if (clearFlags === void 0) {
            clearFlags = ClearFlagBit.NONE;
          }
          if (clearValueType === void 0) {
            clearValueType = ClearValueType.NONE;
          }
          if (clearValue === void 0) {
            clearValue = new ClearValue();
          }
          if (shaderStageFlags === void 0) {
            shaderStageFlags = ShaderStageFlagBit.NONE;
          }
          this.plane = 0;
          this.name = name;
          this.accessType = accessType;
          this.clearFlags = clearFlags;
          this.clearValueType = clearValueType;
          this.clearValue = clearValue;
          this.shaderStageFlags = shaderStageFlags;
        }
        var _proto3 = ComputeView.prototype;
        _proto3.reset = function reset(name, accessType, clearFlags, clearValueType, shaderStageFlags) {
          this.name = name;
          this.accessType = accessType;
          this.plane = 0;
          this.clearFlags = clearFlags;
          this.clearValueType = clearValueType;
          this.clearValue.reset(0, 0, 0, 0);
          this.shaderStageFlags = shaderStageFlags;
        };
        return ComputeView;
      }());
      _export("ResourceDesc", ResourceDesc = /*#__PURE__*/function () {
        function ResourceDesc() {
          this.dimension = ResourceDimension.BUFFER;
          this.alignment = 0;
          this.width = 0;
          this.height = 0;
          this.depthOrArraySize = 0;
          this.mipLevels = 0;
          this.format = Format.UNKNOWN;
          this.sampleCount = SampleCount.X1;
          this.textureFlags = TextureFlagBit.NONE;
          this.flags = ResourceFlags.NONE;
          this.viewType = TextureType.TEX2D;
        }
        var _proto4 = ResourceDesc.prototype;
        _proto4.reset = function reset() {
          this.dimension = ResourceDimension.BUFFER;
          this.alignment = 0;
          this.width = 0;
          this.height = 0;
          this.depthOrArraySize = 0;
          this.mipLevels = 0;
          this.format = Format.UNKNOWN;
          this.sampleCount = SampleCount.X1;
          this.textureFlags = TextureFlagBit.NONE;
          this.flags = ResourceFlags.NONE;
          this.viewType = TextureType.TEX2D;
        };
        return ResourceDesc;
      }());
      _export("ResourceTraits", ResourceTraits = /*#__PURE__*/function () {
        function ResourceTraits(residency) {
          if (residency === void 0) {
            residency = ResourceResidency.MANAGED;
          }
          this.residency = residency;
        }
        var _proto5 = ResourceTraits.prototype;
        _proto5.reset = function reset(residency) {
          this.residency = residency;
        };
        return ResourceTraits;
      }());
      _export("RenderSwapchain", RenderSwapchain = /*#__PURE__*/function () {
        function RenderSwapchain(swapchain, isDepthStencil) {
          if (swapchain === void 0) {
            swapchain = null;
          }
          if (isDepthStencil === void 0) {
            isDepthStencil = false;
          }
          /*pointer*/
          this.renderWindow = null;
          this.currentID = 0;
          this.numBackBuffers = 0;
          this.generation = 0xFFFFFFFF;
          this.swapchain = swapchain;
          this.isDepthStencil = isDepthStencil;
        }
        var _proto6 = RenderSwapchain.prototype;
        _proto6.reset = function reset(swapchain, isDepthStencil) {
          this.swapchain = swapchain;
          this.renderWindow = null;
          this.currentID = 0;
          this.numBackBuffers = 0;
          this.generation = 0xFFFFFFFF;
          this.isDepthStencil = isDepthStencil;
        };
        return RenderSwapchain;
      }());
      _export("ResourceStates", ResourceStates = /*#__PURE__*/function () {
        function ResourceStates() {
          this.states = AccessFlagBit.NONE;
        }
        var _proto7 = ResourceStates.prototype;
        _proto7.reset = function reset() {
          this.states = AccessFlagBit.NONE;
        };
        return ResourceStates;
      }());
      _export("ManagedBuffer", ManagedBuffer = /*#__PURE__*/function () {
        function ManagedBuffer(buffer) {
          if (buffer === void 0) {
            buffer = null;
          }
          this.fenceValue = 0;
          this.buffer = buffer;
        }
        var _proto8 = ManagedBuffer.prototype;
        _proto8.reset = function reset(buffer) {
          this.buffer = buffer;
          this.fenceValue = 0;
        };
        return ManagedBuffer;
      }());
      _export("PersistentBuffer", PersistentBuffer = /*#__PURE__*/function () {
        function PersistentBuffer(buffer) {
          if (buffer === void 0) {
            buffer = null;
          }
          this.fenceValue = 0;
          this.buffer = buffer;
        }
        var _proto9 = PersistentBuffer.prototype;
        _proto9.reset = function reset(buffer) {
          this.buffer = buffer;
          this.fenceValue = 0;
        };
        return PersistentBuffer;
      }());
      _export("ManagedTexture", ManagedTexture = /*#__PURE__*/function () {
        function ManagedTexture(texture) {
          if (texture === void 0) {
            texture = null;
          }
          this.fenceValue = 0;
          this.texture = texture;
        }
        var _proto10 = ManagedTexture.prototype;
        _proto10.reset = function reset(texture) {
          this.texture = texture;
          this.fenceValue = 0;
        };
        return ManagedTexture;
      }());
      _export("PersistentTexture", PersistentTexture = /*#__PURE__*/function () {
        function PersistentTexture(texture) {
          if (texture === void 0) {
            texture = null;
          }
          this.fenceValue = 0;
          this.texture = texture;
        }
        var _proto11 = PersistentTexture.prototype;
        _proto11.reset = function reset(texture) {
          this.texture = texture;
          this.fenceValue = 0;
        };
        return PersistentTexture;
      }());
      _export("ManagedResource", ManagedResource = /*#__PURE__*/function () {
        function ManagedResource() {
          this.unused = 0;
        }
        var _proto12 = ManagedResource.prototype;
        _proto12.reset = function reset() {
          this.unused = 0;
        };
        return ManagedResource;
      }());
      _export("Subpass", Subpass = /*#__PURE__*/function () {
        function Subpass() {
          this.rasterViews = new Map();
          this.computeViews = new Map();
          this.resolvePairs = [];
        }
        var _proto13 = Subpass.prototype;
        _proto13.reset = function reset() {
          this.rasterViews.clear();
          this.computeViews.clear();
          this.resolvePairs.length = 0;
        };
        return Subpass;
      }()); //=================================================================
      // SubpassGraph
      //=================================================================
      // Graph Concept
      _export("SubpassGraphVertex", SubpassGraphVertex = function SubpassGraphVertex() {
        /** Out edge list */
        this.o = [];
        /** In edge list */
        this.i = [];
      }); //-----------------------------------------------------------------
      // ComponentGraph Concept
      _export("SubpassGraphComponent", SubpassGraphComponent = {
        Name: 0,
        Subpass: 1
      });
      //-----------------------------------------------------------------
      // SubpassGraph Implementation
      _export("SubpassGraph", SubpassGraph = /*#__PURE__*/function () {
        function SubpassGraph() {
          //-----------------------------------------------------------------
          // Graph
          /** null vertex descriptor */
          this.N = 0xFFFFFFFF;
          this.x = [];
          this._names = [];
          this._subpasses = [];
        }
        var _proto14 = SubpassGraph.prototype;
        // type edge_descriptor = ED;
        //-----------------------------------------------------------------
        // IncidenceGraph
        // type out_edge_iterator = OutEI;
        // type degree_size_type = number;
        _proto14.edge = function edge(u, v) {
          for (var _iterator = _createForOfIteratorHelperLoose(this.x[u].o), _step; !(_step = _iterator()).done;) {
            var oe = _step.value;
            if (v === oe.target) {
              return true;
            }
          }
          return false;
        };
        _proto14.source = function source(e) {
          return e.source;
        };
        _proto14.target = function target(e) {
          return e.target;
        };
        _proto14.oe = function oe(v) {
          return new OutEI(this.x[v].o.values(), v);
        };
        _proto14.od = function od(v) {
          return this.x[v].o.length;
        }
        //-----------------------------------------------------------------
        // BidirectionalGraph
        // type in_edge_iterator = InEI;
        ;
        _proto14.ie = function ie(v) {
          return new InEI(this.x[v].i.values(), v);
        };
        _proto14.id = function id(v) {
          return this.x[v].i.length;
        };
        _proto14.d = function d(v) {
          return this.od(v) + this.id(v);
        }
        //-----------------------------------------------------------------
        // AdjacencyGraph
        // type adjacency_iterator = AdjI;
        ;
        _proto14.adj = function adj(v) {
          return new AdjI(this, this.oe(v));
        }
        //-----------------------------------------------------------------
        // VertexListGraph
        ;
        _proto14.v = function v() {
          return this.x.keys();
        };
        _proto14.nv = function nv() {
          return this.x.length;
        }
        //-----------------------------------------------------------------
        // EdgeListGraph
        ;
        _proto14.ne = function ne() {
          var numEdges = 0;
          for (var _iterator2 = _createForOfIteratorHelperLoose(this.v()), _step2; !(_step2 = _iterator2()).done;) {
            var v = _step2.value;
            numEdges += this.od(v);
          }
          return numEdges;
        }
        //-----------------------------------------------------------------
        // MutableGraph
        ;
        _proto14.clear = function clear() {
          // ComponentGraph
          this._names.length = 0;
          this._subpasses.length = 0;
          // Graph Vertices
          this.x.length = 0;
        };
        _proto14.addVertex = function addVertex(name, subpass) {
          var vert = new SubpassGraphVertex();
          var v = this.x.length;
          this.x.push(vert);
          this._names.push(name);
          this._subpasses.push(subpass);
          return v;
        };
        _proto14.addEdge = function addEdge(u, v) {
          // update in/out edge list
          this.x[u].o.push(new OutE(v));
          this.x[v].i.push(new OutE(u));
          return new ED(u, v);
        }
        //-----------------------------------------------------------------
        // NamedGraph
        ;
        _proto14.vertexName = function vertexName(v) {
          return this._names[v];
        }
        //-----------------------------------------------------------------
        // ComponentGraph
        ;
        _proto14.getName = function getName(v) {
          return this._names[v];
        };
        _proto14.setName = function setName(v, value) {
          this._names[v] = value;
        };
        _proto14.getSubpass = function getSubpass(v) {
          return this._subpasses[v];
        };
        return SubpassGraph;
      }());
      _export("RasterSubpass", RasterSubpass = /*#__PURE__*/function () {
        function RasterSubpass(subpassID, count, quality) {
          if (subpassID === void 0) {
            subpassID = 0xFFFFFFFF;
          }
          if (count === void 0) {
            count = 1;
          }
          if (quality === void 0) {
            quality = 0;
          }
          this.rasterViews = new Map();
          this.computeViews = new Map();
          this.resolvePairs = [];
          this.viewport = new Viewport();
          this.showStatistics = false;
          this.subpassID = subpassID;
          this.count = count;
          this.quality = quality;
        }
        var _proto15 = RasterSubpass.prototype;
        _proto15.reset = function reset(subpassID, count, quality) {
          this.rasterViews.clear();
          this.computeViews.clear();
          this.resolvePairs.length = 0;
          resetViewport(this.viewport);
          this.subpassID = subpassID;
          this.count = count;
          this.quality = quality;
          this.showStatistics = false;
        };
        return RasterSubpass;
      }());
      _export("ComputeSubpass", ComputeSubpass = /*#__PURE__*/function () {
        function ComputeSubpass(subpassID) {
          if (subpassID === void 0) {
            subpassID = 0xFFFFFFFF;
          }
          this.rasterViews = new Map();
          this.computeViews = new Map();
          this.subpassID = subpassID;
        }
        var _proto16 = ComputeSubpass.prototype;
        _proto16.reset = function reset(subpassID) {
          this.rasterViews.clear();
          this.computeViews.clear();
          this.subpassID = subpassID;
        };
        return ComputeSubpass;
      }());
      _export("RasterPass", RasterPass = /*#__PURE__*/function () {
        function RasterPass() {
          this.rasterViews = new Map();
          this.computeViews = new Map();
          this.attachmentIndexMap = new Map();
          this.textures = new Map();
          this.subpassGraph = new SubpassGraph();
          this.width = 0;
          this.height = 0;
          this.count = 1;
          this.quality = 0;
          this.viewport = new Viewport();
          this.versionName = '';
          this.version = 0;
          this.hashValue = 0;
          this.showStatistics = false;
        }
        var _proto17 = RasterPass.prototype;
        _proto17.reset = function reset() {
          this.rasterViews.clear();
          this.computeViews.clear();
          this.attachmentIndexMap.clear();
          this.textures.clear();
          this.subpassGraph.clear();
          this.width = 0;
          this.height = 0;
          this.count = 1;
          this.quality = 0;
          resetViewport(this.viewport);
          this.versionName = '';
          this.version = 0;
          this.hashValue = 0;
          this.showStatistics = false;
        };
        return RasterPass;
      }());
      _export("PersistentRenderPassAndFramebuffer", PersistentRenderPassAndFramebuffer = /*#__PURE__*/function () {
        function PersistentRenderPassAndFramebuffer(renderPass, framebuffer) {
          if (renderPass === void 0) {
            renderPass = null;
          }
          if (framebuffer === void 0) {
            framebuffer = null;
          }
          this.clearColors = [];
          this.clearDepth = 0;
          this.clearStencil = 0;
          this.renderPass = renderPass;
          this.framebuffer = framebuffer;
        }
        var _proto18 = PersistentRenderPassAndFramebuffer.prototype;
        _proto18.reset = function reset(renderPass, framebuffer) {
          this.renderPass = renderPass;
          this.framebuffer = framebuffer;
          this.clearColors.length = 0;
          this.clearDepth = 0;
          this.clearStencil = 0;
        };
        return PersistentRenderPassAndFramebuffer;
      }());
      _export("FormatView", FormatView = /*#__PURE__*/function () {
        function FormatView() {
          this.format = Format.UNKNOWN;
        }
        var _proto19 = FormatView.prototype;
        _proto19.reset = function reset() {
          this.format = Format.UNKNOWN;
        };
        return FormatView;
      }());
      _export("SubresourceView", SubresourceView = /*#__PURE__*/function () {
        function SubresourceView() {
          /*refcount*/
          this.textureView = null;
          this.format = Format.UNKNOWN;
          this.indexOrFirstMipLevel = 0;
          this.numMipLevels = 0;
          this.firstArraySlice = 0;
          this.numArraySlices = 0;
          this.firstPlane = 0;
          this.numPlanes = 0;
        }
        var _proto20 = SubresourceView.prototype;
        _proto20.reset = function reset() {
          this.textureView = null;
          this.format = Format.UNKNOWN;
          this.indexOrFirstMipLevel = 0;
          this.numMipLevels = 0;
          this.firstArraySlice = 0;
          this.numArraySlices = 0;
          this.firstPlane = 0;
          this.numPlanes = 0;
        };
        return SubresourceView;
      }()); //=================================================================
      // ResourceGraph
      //=================================================================
      // PolymorphicGraph Concept
      _export("ResourceGraphValue", ResourceGraphValue = {
        Managed: 0,
        ManagedBuffer: 1,
        ManagedTexture: 2,
        PersistentBuffer: 3,
        PersistentTexture: 4,
        Framebuffer: 5,
        Swapchain: 6,
        FormatView: 7,
        SubresourceView: 8
      });
      //-----------------------------------------------------------------
      // Graph Concept
      _export("ResourceGraphVertex", ResourceGraphVertex = function ResourceGraphVertex(id, object) {
        /** Out edge list */
        this.o = [];
        /** In edge list */
        this.i = [];
        /** Polymorphic object Id */
        this.t = void 0;
        /** Polymorphic object */
        this.j = void 0;
        this.id = id;
        this.object = object;
        this.t = id;
        this.j = object;
      }); //-----------------------------------------------------------------
      // ComponentGraph Concept
      _export("ResourceGraphComponent", ResourceGraphComponent = {
        Name: 0,
        Desc: 1,
        Traits: 2,
        States: 3,
        Sampler: 4
      });
      //-----------------------------------------------------------------
      // ResourceGraph Implementation
      _export("ResourceGraph", ResourceGraph = /*#__PURE__*/function () {
        function ResourceGraph() {
          //-----------------------------------------------------------------
          // Graph
          /** null vertex descriptor */
          this.N = 0xFFFFFFFF;
          this.x = [];
          this._names = [];
          this._descs = [];
          this._traits = [];
          this._states = [];
          this._samplerInfo = [];
          this._valueIndex = new Map();
          this.renderPasses = new Map();
          this.nextFenceValue = 0;
          this.version = 0;
        }
        var _proto21 = ResourceGraph.prototype;
        // type edge_descriptor = ED;
        //-----------------------------------------------------------------
        // IncidenceGraph
        // type out_edge_iterator = OutEI;
        // type degree_size_type = number;
        _proto21.edge = function edge(u, v) {
          for (var _iterator3 = _createForOfIteratorHelperLoose(this.x[u].o), _step3; !(_step3 = _iterator3()).done;) {
            var oe = _step3.value;
            if (v === oe.target) {
              return true;
            }
          }
          return false;
        };
        _proto21.source = function source(e) {
          return e.source;
        };
        _proto21.target = function target(e) {
          return e.target;
        };
        _proto21.oe = function oe(v) {
          return new OutEI(this.x[v].o.values(), v);
        };
        _proto21.od = function od(v) {
          return this.x[v].o.length;
        }
        //-----------------------------------------------------------------
        // BidirectionalGraph
        // type in_edge_iterator = InEI;
        ;
        _proto21.ie = function ie(v) {
          return new InEI(this.x[v].i.values(), v);
        };
        _proto21.id = function id(v) {
          return this.x[v].i.length;
        };
        _proto21.d = function d(v) {
          return this.od(v) + this.id(v);
        }
        //-----------------------------------------------------------------
        // AdjacencyGraph
        // type adjacency_iterator = AdjI;
        ;
        _proto21.adj = function adj(v) {
          return new AdjI(this, this.oe(v));
        }
        //-----------------------------------------------------------------
        // VertexListGraph
        ;
        _proto21.v = function v() {
          return this.x.keys();
        };
        _proto21.nv = function nv() {
          return this.x.length;
        }
        //-----------------------------------------------------------------
        // EdgeListGraph
        ;
        _proto21.ne = function ne() {
          var numEdges = 0;
          for (var _iterator4 = _createForOfIteratorHelperLoose(this.v()), _step4; !(_step4 = _iterator4()).done;) {
            var v = _step4.value;
            numEdges += this.od(v);
          }
          return numEdges;
        }
        //-----------------------------------------------------------------
        // MutableGraph
        ;
        _proto21.clear = function clear() {
          // Members
          this.renderPasses.clear();
          this.nextFenceValue = 0;
          this.version = 0;
          // UuidGraph
          this._valueIndex.clear();
          // ComponentGraph
          this._names.length = 0;
          this._descs.length = 0;
          this._traits.length = 0;
          this._states.length = 0;
          this._samplerInfo.length = 0;
          // Graph Vertices
          this.x.length = 0;
        };
        _proto21.addVertex = function addVertex(id, object, name, desc, traits, states, sampler, u) {
          if (u === void 0) {
            u = 0xFFFFFFFF;
          }
          var vert = new ResourceGraphVertex(id, object);
          var v = this.x.length;
          this.x.push(vert);
          this._names.push(name);
          this._descs.push(desc);
          this._traits.push(traits);
          this._states.push(states);
          this._samplerInfo.push(sampler);
          // UuidGraph
          this._valueIndex.set(name, v);

          // ReferenceGraph
          if (u !== 0xFFFFFFFF) {
            this.addEdge(u, v);
          }
          return v;
        };
        _proto21.addEdge = function addEdge(u, v) {
          // update in/out edge list
          this.x[u].o.push(new OutE(v));
          this.x[v].i.push(new OutE(u));
          return new ED(u, v);
        }
        //-----------------------------------------------------------------
        // NamedGraph
        ;
        _proto21.vertexName = function vertexName(v) {
          return this._names[v];
        }
        //-----------------------------------------------------------------
        // ComponentGraph
        ;
        _proto21.getName = function getName(v) {
          return this._names[v];
        };
        _proto21.setName = function setName(v, value) {
          this._names[v] = value;
        };
        _proto21.getDesc = function getDesc(v) {
          return this._descs[v];
        };
        _proto21.getTraits = function getTraits(v) {
          return this._traits[v];
        };
        _proto21.getStates = function getStates(v) {
          return this._states[v];
        };
        _proto21.getSampler = function getSampler(v) {
          return this._samplerInfo[v];
        }
        //-----------------------------------------------------------------
        // PolymorphicGraph
        ;
        _proto21.h = function h(id, v) {
          return this.x[v].t === id;
        };
        _proto21.w = function w(v) {
          return this.x[v].t;
        };
        _proto21.object = function object(v) {
          return this.x[v].j;
        };
        _proto21.value = function value(id, v) {
          if (this.x[v].t === id) {
            return this.x[v].j;
          } else {
            throw Error('value id not match');
          }
        };
        _proto21.visitVertex = function visitVertex(visitor, v) {
          var vert = this.x[v];
          switch (vert.t) {
            case ResourceGraphValue.Managed:
              return visitor.managed(vert.j);
            case ResourceGraphValue.ManagedBuffer:
              return visitor.managedBuffer(vert.j);
            case ResourceGraphValue.ManagedTexture:
              return visitor.managedTexture(vert.j);
            case ResourceGraphValue.PersistentBuffer:
              return visitor.persistentBuffer(vert.j);
            case ResourceGraphValue.PersistentTexture:
              return visitor.persistentTexture(vert.j);
            case ResourceGraphValue.Framebuffer:
              return visitor.framebuffer(vert.j);
            case ResourceGraphValue.Swapchain:
              return visitor.swapchain(vert.j);
            case ResourceGraphValue.FormatView:
              return visitor.formatView(vert.j);
            case ResourceGraphValue.SubresourceView:
              return visitor.subresourceView(vert.j);
            default:
              throw Error('polymorphic type not found');
          }
        };
        _proto21.j = function j(v) {
          return this.x[v].j;
        }
        //-----------------------------------------------------------------
        // ReferenceGraph
        // type reference_descriptor = ED;
        // type child_iterator = OutEI;
        // type parent_iterator = InEI;
        ;
        _proto21.reference = function reference(u, v) {
          for (var _iterator5 = _createForOfIteratorHelperLoose(this.x[u].o), _step5; !(_step5 = _iterator5()).done;) {
            var oe = _step5.value;
            if (v === oe.target) {
              return true;
            }
          }
          return false;
        };
        _proto21.parent = function parent(e) {
          return e.source;
        };
        _proto21.child = function child(e) {
          return e.target;
        };
        _proto21.children = function children(v) {
          return new OutEI(this.x[v].o.values(), v);
        };
        _proto21.numChildren = function numChildren(v) {
          return this.x[v].o.length;
        };
        _proto21.getParent = function getParent(v) {
          if (v === 0xFFFFFFFF) {
            return 0xFFFFFFFF;
          }
          var list = this.x[v].i;
          if (list.length === 0) {
            return 0xFFFFFFFF;
          } else {
            return list[0].target;
          }
        }
        //-----------------------------------------------------------------
        // MutableReferenceGraph
        ;
        _proto21.addReference = function addReference(u, v) {
          return this.addEdge(u, v);
        }
        //-----------------------------------------------------------------
        // UuidGraph
        ;
        _proto21.contains = function contains(key) {
          return this._valueIndex.has(key);
        };
        _proto21.vertex = function vertex(key) {
          return this._valueIndex.get(key);
        };
        _proto21.find = function find(key) {
          var v = this._valueIndex.get(key);
          if (v === undefined) return 0xFFFFFFFF;
          return v;
        };
        return ResourceGraph;
      }());
      _export("ComputePass", ComputePass = /*#__PURE__*/function () {
        function ComputePass() {
          this.computeViews = new Map();
          this.textures = new Map();
        }
        var _proto22 = ComputePass.prototype;
        _proto22.reset = function reset() {
          this.computeViews.clear();
          this.textures.clear();
        };
        return ComputePass;
      }());
      _export("ResolvePass", ResolvePass = /*#__PURE__*/function () {
        function ResolvePass() {
          this.resolvePairs = [];
        }
        var _proto23 = ResolvePass.prototype;
        _proto23.reset = function reset() {
          this.resolvePairs.length = 0;
        };
        return ResolvePass;
      }());
      _export("CopyPass", CopyPass = /*#__PURE__*/function () {
        function CopyPass() {
          this.copyPairs = [];
          this.uploadPairs = [];
        }
        var _proto24 = CopyPass.prototype;
        _proto24.reset = function reset() {
          this.copyPairs.length = 0;
          this.uploadPairs.length = 0;
        };
        return CopyPass;
      }());
      _export("MovePass", MovePass = /*#__PURE__*/function () {
        function MovePass() {
          this.movePairs = [];
        }
        var _proto25 = MovePass.prototype;
        _proto25.reset = function reset() {
          this.movePairs.length = 0;
        };
        return MovePass;
      }());
      _export("RaytracePass", RaytracePass = /*#__PURE__*/function () {
        function RaytracePass() {
          this.computeViews = new Map();
        }
        var _proto26 = RaytracePass.prototype;
        _proto26.reset = function reset() {
          this.computeViews.clear();
        };
        return RaytracePass;
      }());
      _export("ClearView", ClearView = /*#__PURE__*/function () {
        function ClearView(slotName, clearFlags, clearColor) {
          if (slotName === void 0) {
            slotName = '';
          }
          if (clearFlags === void 0) {
            clearFlags = ClearFlagBit.ALL;
          }
          if (clearColor === void 0) {
            clearColor = new Color();
          }
          this.slotName = slotName;
          this.clearFlags = clearFlags;
          this.clearColor = clearColor;
        }
        var _proto27 = ClearView.prototype;
        _proto27.reset = function reset(slotName, clearFlags) {
          this.slotName = slotName;
          this.clearFlags = clearFlags;
          resetColor(this.clearColor);
        };
        return ClearView;
      }());
      _export("RenderQueue", RenderQueue = /*#__PURE__*/function () {
        function RenderQueue(hint, phaseID, passLayoutID) {
          if (hint === void 0) {
            hint = QueueHint.RENDER_OPAQUE;
          }
          if (phaseID === void 0) {
            phaseID = 0xFFFFFFFF;
          }
          if (passLayoutID === void 0) {
            passLayoutID = 0xFFFFFFFF;
          }
          this.viewport = null;
          this.hint = hint;
          this.phaseID = phaseID;
          this.passLayoutID = passLayoutID;
        }
        var _proto28 = RenderQueue.prototype;
        _proto28.reset = function reset(hint, phaseID, passLayoutID) {
          this.hint = hint;
          this.phaseID = phaseID;
          this.passLayoutID = passLayoutID;
          this.viewport = null;
        };
        return RenderQueue;
      }());
      _export("CullingFlags", CullingFlags = {
        NONE: 0,
        CAMERA_FRUSTUM: 1,
        LIGHT_FRUSTUM: 2,
        LIGHT_BOUNDS: 4
      });
      _export("SceneData", SceneData = /*#__PURE__*/function () {
        function SceneData(scene, camera, flags, light, cullingFlags, shadingLight) {
          if (scene === void 0) {
            scene = null;
          }
          if (camera === void 0) {
            camera = null;
          }
          if (flags === void 0) {
            flags = SceneFlags.NONE;
          }
          if (light === void 0) {
            light = new LightInfo();
          }
          if (cullingFlags === void 0) {
            cullingFlags = CullingFlags.CAMERA_FRUSTUM;
          }
          if (shadingLight === void 0) {
            shadingLight = null;
          }
          this.scene = scene;
          this.camera = camera;
          this.light = light;
          this.flags = flags;
          this.cullingFlags = cullingFlags;
          this.shadingLight = shadingLight;
        }
        var _proto29 = SceneData.prototype;
        _proto29.reset = function reset(scene, camera, flags, cullingFlags, shadingLight) {
          this.scene = scene;
          this.camera = camera;
          this.light.reset(null, 0, false, null);
          this.flags = flags;
          this.cullingFlags = cullingFlags;
          this.shadingLight = shadingLight;
        };
        return SceneData;
      }());
      _export("Dispatch", Dispatch = /*#__PURE__*/function () {
        function Dispatch(material, passID, threadGroupCountX, threadGroupCountY, threadGroupCountZ) {
          if (material === void 0) {
            material = null;
          }
          if (passID === void 0) {
            passID = 0;
          }
          if (threadGroupCountX === void 0) {
            threadGroupCountX = 0;
          }
          if (threadGroupCountY === void 0) {
            threadGroupCountY = 0;
          }
          if (threadGroupCountZ === void 0) {
            threadGroupCountZ = 0;
          }
          this.material = material;
          this.passID = passID;
          this.threadGroupCountX = threadGroupCountX;
          this.threadGroupCountY = threadGroupCountY;
          this.threadGroupCountZ = threadGroupCountZ;
        }
        var _proto30 = Dispatch.prototype;
        _proto30.reset = function reset(material, passID, threadGroupCountX, threadGroupCountY, threadGroupCountZ) {
          this.material = material;
          this.passID = passID;
          this.threadGroupCountX = threadGroupCountX;
          this.threadGroupCountY = threadGroupCountY;
          this.threadGroupCountZ = threadGroupCountZ;
        };
        return Dispatch;
      }());
      _export("BlitType", BlitType = {
        FULLSCREEN_QUAD: 0,
        DRAW_2D: 1,
        DRAW_PROFILE: 2,
        DRAW_3D: 3
      });
      _export("Blit", Blit = /*#__PURE__*/function () {
        function Blit(material, passID, sceneFlags, camera, blitType) {
          if (material === void 0) {
            material = null;
          }
          if (passID === void 0) {
            passID = 0;
          }
          if (sceneFlags === void 0) {
            sceneFlags = SceneFlags.NONE;
          }
          if (camera === void 0) {
            camera = null;
          }
          if (blitType === void 0) {
            blitType = BlitType.FULLSCREEN_QUAD;
          }
          this.models = [];
          this.material = material;
          this.passID = passID;
          this.sceneFlags = sceneFlags;
          this.camera = camera;
          this.blitType = blitType;
        }
        var _proto31 = Blit.prototype;
        _proto31.reset = function reset(material, passID, sceneFlags, camera, blitType) {
          this.material = material;
          this.passID = passID;
          this.sceneFlags = sceneFlags;
          this.camera = camera;
          this.blitType = blitType;
          this.models.length = 0;
        };
        return Blit;
      }());
      _export("RenderData", RenderData = /*#__PURE__*/function () {
        function RenderData() {
          this.constants = new Map();
          this.buffers = new Map();
          this.textures = new Map();
          this.samplers = new Map();
          this.custom = '';
        }
        var _proto32 = RenderData.prototype;
        _proto32.reset = function reset() {
          this.constants.clear();
          this.buffers.clear();
          this.textures.clear();
          this.samplers.clear();
          this.custom = '';
        };
        return RenderData;
      }()); //=================================================================
      // RenderGraph
      //=================================================================
      // PolymorphicGraph Concept
      _export("RenderGraphValue", RenderGraphValue = {
        RasterPass: 0,
        RasterSubpass: 1,
        ComputeSubpass: 2,
        Compute: 3,
        Resolve: 4,
        Copy: 5,
        Move: 6,
        Raytrace: 7,
        Queue: 8,
        Scene: 9,
        Blit: 10,
        Dispatch: 11,
        Clear: 12,
        Viewport: 13
      });
      //-----------------------------------------------------------------
      // Graph Concept
      _export("RenderGraphVertex", RenderGraphVertex = function RenderGraphVertex(id, object) {
        /** Out edge list */
        this.o = [];
        /** In edge list */
        this.i = [];
        /** Child edge list */
        this.c = [];
        /** Parent edge list */
        this.p = [];
        /** Polymorphic object Id */
        this.t = void 0;
        /** Polymorphic object */
        this.j = void 0;
        this.id = id;
        this.object = object;
        this.t = id;
        this.j = object;
      }); //-----------------------------------------------------------------
      // ComponentGraph Concept
      _export("RenderGraphComponent", RenderGraphComponent = {
        Name: 0,
        Layout: 1,
        Data: 2,
        Valid: 3
      });
      //-----------------------------------------------------------------
      // RenderGraph Implementation
      _export("RenderGraph", RenderGraph = /*#__PURE__*/function () {
        function RenderGraph() {
          //-----------------------------------------------------------------
          // Graph
          /** null vertex descriptor */
          this.N = 0xFFFFFFFF;
          this.x = [];
          this._names = [];
          this._layoutNodes = [];
          this._data = [];
          this._valid = [];
          this.index = new Map();
          this.sortedVertices = [];
          this.globalRenderData = new RenderData();
        }
        var _proto33 = RenderGraph.prototype;
        // type edge_descriptor = ED;
        //-----------------------------------------------------------------
        // IncidenceGraph
        // type out_edge_iterator = OutEI;
        // type degree_size_type = number;
        _proto33.edge = function edge(u, v) {
          for (var _iterator6 = _createForOfIteratorHelperLoose(this.x[u].o), _step6; !(_step6 = _iterator6()).done;) {
            var oe = _step6.value;
            if (v === oe.target) {
              return true;
            }
          }
          return false;
        };
        _proto33.source = function source(e) {
          return e.source;
        };
        _proto33.target = function target(e) {
          return e.target;
        };
        _proto33.oe = function oe(v) {
          return new OutEI(this.x[v].o.values(), v);
        };
        _proto33.od = function od(v) {
          return this.x[v].o.length;
        }
        //-----------------------------------------------------------------
        // BidirectionalGraph
        // type in_edge_iterator = InEI;
        ;
        _proto33.ie = function ie(v) {
          return new InEI(this.x[v].i.values(), v);
        };
        _proto33.id = function id(v) {
          return this.x[v].i.length;
        };
        _proto33.d = function d(v) {
          return this.od(v) + this.id(v);
        }
        //-----------------------------------------------------------------
        // AdjacencyGraph
        // type adjacency_iterator = AdjI;
        ;
        _proto33.adj = function adj(v) {
          return new AdjI(this, this.oe(v));
        }
        //-----------------------------------------------------------------
        // VertexListGraph
        ;
        _proto33.v = function v() {
          return this.x.keys();
        };
        _proto33.nv = function nv() {
          return this.x.length;
        }
        //-----------------------------------------------------------------
        // EdgeListGraph
        ;
        _proto33.ne = function ne() {
          var numEdges = 0;
          for (var _iterator7 = _createForOfIteratorHelperLoose(this.v()), _step7; !(_step7 = _iterator7()).done;) {
            var v = _step7.value;
            numEdges += this.od(v);
          }
          return numEdges;
        }
        //-----------------------------------------------------------------
        // MutableGraph
        ;
        _proto33.clear = function clear() {
          // Members
          this.index.clear();
          this.sortedVertices.length = 0;
          this.globalRenderData.reset();
          // ComponentGraph
          this._names.length = 0;
          this._layoutNodes.length = 0;
          this._data.length = 0;
          this._valid.length = 0;
          // Graph Vertices
          this.x.length = 0;
        };
        _proto33.addVertex = function addVertex(id, object, name, layout, data, valid, u) {
          if (u === void 0) {
            u = 0xFFFFFFFF;
          }
          var vert = new RenderGraphVertex(id, object);
          var v = this.x.length;
          this.x.push(vert);
          this._names.push(name);
          this._layoutNodes.push(layout);
          this._data.push(data);
          this._valid.push(valid);

          // ReferenceGraph
          if (u !== 0xFFFFFFFF) {
            this.x[u].c.push(new OutE(v));
            vert.p.push(new OutE(u));
          }
          return v;
        };
        _proto33.addEdge = function addEdge(u, v) {
          // update in/out edge list
          this.x[u].o.push(new OutE(v));
          this.x[v].i.push(new OutE(u));
          return new ED(u, v);
        }
        //-----------------------------------------------------------------
        // NamedGraph
        ;
        _proto33.vertexName = function vertexName(v) {
          return this._names[v];
        }
        //-----------------------------------------------------------------
        // ComponentGraph
        ;
        _proto33.getName = function getName(v) {
          return this._names[v];
        };
        _proto33.setName = function setName(v, value) {
          this._names[v] = value;
        };
        _proto33.getLayout = function getLayout(v) {
          return this._layoutNodes[v];
        };
        _proto33.setLayout = function setLayout(v, value) {
          this._layoutNodes[v] = value;
        };
        _proto33.getData = function getData(v) {
          return this._data[v];
        };
        _proto33.getValid = function getValid(v) {
          return this._valid[v];
        };
        _proto33.setValid = function setValid(v, value) {
          this._valid[v] = value;
        }
        //-----------------------------------------------------------------
        // PolymorphicGraph
        ;
        _proto33.h = function h(id, v) {
          return this.x[v].t === id;
        };
        _proto33.w = function w(v) {
          return this.x[v].t;
        };
        _proto33.object = function object(v) {
          return this.x[v].j;
        };
        _proto33.value = function value(id, v) {
          if (this.x[v].t === id) {
            return this.x[v].j;
          } else {
            throw Error('value id not match');
          }
        };
        _proto33.visitVertex = function visitVertex(visitor, v) {
          var vert = this.x[v];
          switch (vert.t) {
            case RenderGraphValue.RasterPass:
              return visitor.rasterPass(vert.j);
            case RenderGraphValue.RasterSubpass:
              return visitor.rasterSubpass(vert.j);
            case RenderGraphValue.ComputeSubpass:
              return visitor.computeSubpass(vert.j);
            case RenderGraphValue.Compute:
              return visitor.compute(vert.j);
            case RenderGraphValue.Resolve:
              return visitor.resolve(vert.j);
            case RenderGraphValue.Copy:
              return visitor.copy(vert.j);
            case RenderGraphValue.Move:
              return visitor.move(vert.j);
            case RenderGraphValue.Raytrace:
              return visitor.raytrace(vert.j);
            case RenderGraphValue.Queue:
              return visitor.queue(vert.j);
            case RenderGraphValue.Scene:
              return visitor.scene(vert.j);
            case RenderGraphValue.Blit:
              return visitor.blit(vert.j);
            case RenderGraphValue.Dispatch:
              return visitor.dispatch(vert.j);
            case RenderGraphValue.Clear:
              return visitor.clear(vert.j);
            case RenderGraphValue.Viewport:
              return visitor.viewport(vert.j);
            default:
              throw Error('polymorphic type not found');
          }
        };
        _proto33.j = function j(v) {
          return this.x[v].j;
        }
        //-----------------------------------------------------------------
        // ReferenceGraph
        // type reference_descriptor = ED;
        // type child_iterator = OutEI;
        // type parent_iterator = InEI;
        ;
        _proto33.reference = function reference(u, v) {
          for (var _iterator8 = _createForOfIteratorHelperLoose(this.x[u].c), _step8; !(_step8 = _iterator8()).done;) {
            var oe = _step8.value;
            if (v === oe.target) {
              return true;
            }
          }
          return false;
        };
        _proto33.parent = function parent(e) {
          return e.source;
        };
        _proto33.child = function child(e) {
          return e.target;
        };
        _proto33.children = function children(v) {
          return new OutEI(this.x[v].c.values(), v);
        };
        _proto33.numChildren = function numChildren(v) {
          return this.x[v].c.length;
        };
        _proto33.getParent = function getParent(v) {
          if (v === 0xFFFFFFFF) {
            return 0xFFFFFFFF;
          }
          var list = this.x[v].p;
          if (list.length === 0) {
            return 0xFFFFFFFF;
          } else {
            return list[0].target;
          }
        }
        //-----------------------------------------------------------------
        // MutableReferenceGraph
        ;
        _proto33.addReference = function addReference(u, v) {
          // update in/out edge list
          this.x[u].c.push(new OutE(v));
          this.x[v].p.push(new OutE(u));
          return new ED(u, v);
        };
        return RenderGraph;
      }());
      _export("RenderGraphObjectPool", RenderGraphObjectPool = /*#__PURE__*/function () {
        function RenderGraphObjectPool(renderCommon) {
          this.renderCommon = void 0;
          this.cv = createPool(ClearValue);
          this.rv = createPool(RasterView);
          this.cv1 = createPool(ComputeView);
          this.rd = createPool(ResourceDesc);
          this.rt = createPool(ResourceTraits);
          this.rs = createPool(RenderSwapchain);
          this.rs1 = createPool(ResourceStates);
          this.mb = createPool(ManagedBuffer);
          this.pb = createPool(PersistentBuffer);
          this.mt = createPool(ManagedTexture);
          this.pt = createPool(PersistentTexture);
          this.mr = createPool(ManagedResource);
          this.s = createPool(Subpass);
          this.sg = createPool(SubpassGraph);
          this.rs2 = createPool(RasterSubpass);
          this.cs = createPool(ComputeSubpass);
          this.rp = createPool(RasterPass);
          this.prpaf = createPool(PersistentRenderPassAndFramebuffer);
          this.fv = createPool(FormatView);
          this.sv = createPool(SubresourceView);
          this.rg = createPool(ResourceGraph);
          this.cp = createPool(ComputePass);
          this.rp1 = createPool(ResolvePass);
          this.cp1 = createPool(CopyPass);
          this.mp = createPool(MovePass);
          this.rp2 = createPool(RaytracePass);
          this.cv2 = createPool(ClearView);
          this.rq = createPool(RenderQueue);
          this.sd = createPool(SceneData);
          this.d = createPool(Dispatch);
          this.b = createPool(Blit);
          this.rd1 = createPool(RenderData);
          this.rg1 = createPool(RenderGraph);
          this.renderCommon = renderCommon;
        }
        var _proto34 = RenderGraphObjectPool.prototype;
        _proto34.reset = function reset() {
          this.cv.reset(); // ClearValue
          this.rv.reset(); // RasterView
          this.cv1.reset(); // ComputeView
          this.rd.reset(); // ResourceDesc
          this.rt.reset(); // ResourceTraits
          this.rs.reset(); // RenderSwapchain
          this.rs1.reset(); // ResourceStates
          this.mb.reset(); // ManagedBuffer
          this.pb.reset(); // PersistentBuffer
          this.mt.reset(); // ManagedTexture
          this.pt.reset(); // PersistentTexture
          this.mr.reset(); // ManagedResource
          this.s.reset(); // Subpass
          this.sg.reset(); // SubpassGraph
          this.rs2.reset(); // RasterSubpass
          this.cs.reset(); // ComputeSubpass
          this.rp.reset(); // RasterPass
          this.prpaf.reset(); // PersistentRenderPassAndFramebuffer
          this.fv.reset(); // FormatView
          this.sv.reset(); // SubresourceView
          this.rg.reset(); // ResourceGraph
          this.cp.reset(); // ComputePass
          this.rp1.reset(); // ResolvePass
          this.cp1.reset(); // CopyPass
          this.mp.reset(); // MovePass
          this.rp2.reset(); // RaytracePass
          this.cv2.reset(); // ClearView
          this.rq.reset(); // RenderQueue
          this.sd.reset(); // SceneData
          this.d.reset(); // Dispatch
          this.b.reset(); // Blit
          this.rd1.reset(); // RenderData
          this.rg1.reset(); // RenderGraph
        };
        _proto34.createClearValue = function createClearValue(x, y, z, w) {
          if (x === void 0) {
            x = 0;
          }
          if (y === void 0) {
            y = 0;
          }
          if (z === void 0) {
            z = 0;
          }
          if (w === void 0) {
            w = 0;
          }
          var v = this.cv.add(); // ClearValue
          v.reset(x, y, z, w);
          return v;
        };
        _proto34.createRasterView = function createRasterView(slotName, accessType, attachmentType, loadOp, storeOp, clearFlags, shaderStageFlags) {
          if (slotName === void 0) {
            slotName = '';
          }
          if (accessType === void 0) {
            accessType = AccessType.WRITE;
          }
          if (attachmentType === void 0) {
            attachmentType = AttachmentType.RENDER_TARGET;
          }
          if (loadOp === void 0) {
            loadOp = LoadOp.LOAD;
          }
          if (storeOp === void 0) {
            storeOp = StoreOp.STORE;
          }
          if (clearFlags === void 0) {
            clearFlags = ClearFlagBit.ALL;
          }
          if (shaderStageFlags === void 0) {
            shaderStageFlags = ShaderStageFlagBit.NONE;
          }
          var v = this.rv.add(); // RasterView
          v.reset(slotName, accessType, attachmentType, loadOp, storeOp, clearFlags, shaderStageFlags);
          return v;
        };
        _proto34.createComputeView = function createComputeView(name, accessType, clearFlags, clearValueType, shaderStageFlags) {
          if (name === void 0) {
            name = '';
          }
          if (accessType === void 0) {
            accessType = AccessType.READ;
          }
          if (clearFlags === void 0) {
            clearFlags = ClearFlagBit.NONE;
          }
          if (clearValueType === void 0) {
            clearValueType = ClearValueType.NONE;
          }
          if (shaderStageFlags === void 0) {
            shaderStageFlags = ShaderStageFlagBit.NONE;
          }
          var v = this.cv1.add(); // ComputeView
          v.reset(name, accessType, clearFlags, clearValueType, shaderStageFlags);
          return v;
        };
        _proto34.createResourceDesc = function createResourceDesc() {
          var v = this.rd.add(); // ResourceDesc
          v.reset();
          return v;
        };
        _proto34.createResourceTraits = function createResourceTraits(residency) {
          if (residency === void 0) {
            residency = ResourceResidency.MANAGED;
          }
          var v = this.rt.add(); // ResourceTraits
          v.reset(residency);
          return v;
        };
        _proto34.createRenderSwapchain = function createRenderSwapchain(swapchain, isDepthStencil) {
          if (swapchain === void 0) {
            swapchain = null;
          }
          if (isDepthStencil === void 0) {
            isDepthStencil = false;
          }
          var v = this.rs.add(); // RenderSwapchain
          v.reset(swapchain, isDepthStencil);
          return v;
        };
        _proto34.createResourceStates = function createResourceStates() {
          var v = this.rs1.add(); // ResourceStates
          v.reset();
          return v;
        };
        _proto34.createManagedBuffer = function createManagedBuffer(buffer) {
          if (buffer === void 0) {
            buffer = null;
          }
          var v = this.mb.add(); // ManagedBuffer
          v.reset(buffer);
          return v;
        };
        _proto34.createPersistentBuffer = function createPersistentBuffer(buffer) {
          if (buffer === void 0) {
            buffer = null;
          }
          var v = this.pb.add(); // PersistentBuffer
          v.reset(buffer);
          return v;
        };
        _proto34.createManagedTexture = function createManagedTexture(texture) {
          if (texture === void 0) {
            texture = null;
          }
          var v = this.mt.add(); // ManagedTexture
          v.reset(texture);
          return v;
        };
        _proto34.createPersistentTexture = function createPersistentTexture(texture) {
          if (texture === void 0) {
            texture = null;
          }
          var v = this.pt.add(); // PersistentTexture
          v.reset(texture);
          return v;
        };
        _proto34.createManagedResource = function createManagedResource() {
          var v = this.mr.add(); // ManagedResource
          v.reset();
          return v;
        };
        _proto34.createSubpass = function createSubpass() {
          var v = this.s.add(); // Subpass
          v.reset();
          return v;
        };
        _proto34.createSubpassGraph = function createSubpassGraph() {
          var v = this.sg.add(); // SubpassGraph
          v.clear();
          return v;
        };
        _proto34.createRasterSubpass = function createRasterSubpass(subpassID, count, quality) {
          if (subpassID === void 0) {
            subpassID = 0xFFFFFFFF;
          }
          if (count === void 0) {
            count = 1;
          }
          if (quality === void 0) {
            quality = 0;
          }
          var v = this.rs2.add(); // RasterSubpass
          v.reset(subpassID, count, quality);
          return v;
        };
        _proto34.createComputeSubpass = function createComputeSubpass(subpassID) {
          if (subpassID === void 0) {
            subpassID = 0xFFFFFFFF;
          }
          var v = this.cs.add(); // ComputeSubpass
          v.reset(subpassID);
          return v;
        };
        _proto34.createRasterPass = function createRasterPass() {
          var v = this.rp.add(); // RasterPass
          v.reset();
          return v;
        };
        _proto34.createPersistentRenderPassAndFramebuffer = function createPersistentRenderPassAndFramebuffer(renderPass, framebuffer) {
          if (renderPass === void 0) {
            renderPass = null;
          }
          if (framebuffer === void 0) {
            framebuffer = null;
          }
          var v = this.prpaf.add(); // PersistentRenderPassAndFramebuffer
          v.reset(renderPass, framebuffer);
          return v;
        };
        _proto34.createFormatView = function createFormatView() {
          var v = this.fv.add(); // FormatView
          v.reset();
          return v;
        };
        _proto34.createSubresourceView = function createSubresourceView() {
          var v = this.sv.add(); // SubresourceView
          v.reset();
          return v;
        };
        _proto34.createResourceGraph = function createResourceGraph() {
          var v = this.rg.add(); // ResourceGraph
          v.clear();
          return v;
        };
        _proto34.createComputePass = function createComputePass() {
          var v = this.cp.add(); // ComputePass
          v.reset();
          return v;
        };
        _proto34.createResolvePass = function createResolvePass() {
          var v = this.rp1.add(); // ResolvePass
          v.reset();
          return v;
        };
        _proto34.createCopyPass = function createCopyPass() {
          var v = this.cp1.add(); // CopyPass
          v.reset();
          return v;
        };
        _proto34.createMovePass = function createMovePass() {
          var v = this.mp.add(); // MovePass
          v.reset();
          return v;
        };
        _proto34.createRaytracePass = function createRaytracePass() {
          var v = this.rp2.add(); // RaytracePass
          v.reset();
          return v;
        };
        _proto34.createClearView = function createClearView(slotName, clearFlags) {
          if (slotName === void 0) {
            slotName = '';
          }
          if (clearFlags === void 0) {
            clearFlags = ClearFlagBit.ALL;
          }
          var v = this.cv2.add(); // ClearView
          v.reset(slotName, clearFlags);
          return v;
        };
        _proto34.createRenderQueue = function createRenderQueue(hint, phaseID, passLayoutID) {
          if (hint === void 0) {
            hint = QueueHint.RENDER_OPAQUE;
          }
          if (phaseID === void 0) {
            phaseID = 0xFFFFFFFF;
          }
          if (passLayoutID === void 0) {
            passLayoutID = 0xFFFFFFFF;
          }
          var v = this.rq.add(); // RenderQueue
          v.reset(hint, phaseID, passLayoutID);
          return v;
        };
        _proto34.createSceneData = function createSceneData(scene, camera, flags, cullingFlags, shadingLight) {
          if (scene === void 0) {
            scene = null;
          }
          if (camera === void 0) {
            camera = null;
          }
          if (flags === void 0) {
            flags = SceneFlags.NONE;
          }
          if (cullingFlags === void 0) {
            cullingFlags = CullingFlags.CAMERA_FRUSTUM;
          }
          if (shadingLight === void 0) {
            shadingLight = null;
          }
          var v = this.sd.add(); // SceneData
          v.reset(scene, camera, flags, cullingFlags, shadingLight);
          return v;
        };
        _proto34.createDispatch = function createDispatch(material, passID, threadGroupCountX, threadGroupCountY, threadGroupCountZ) {
          if (material === void 0) {
            material = null;
          }
          if (passID === void 0) {
            passID = 0;
          }
          if (threadGroupCountX === void 0) {
            threadGroupCountX = 0;
          }
          if (threadGroupCountY === void 0) {
            threadGroupCountY = 0;
          }
          if (threadGroupCountZ === void 0) {
            threadGroupCountZ = 0;
          }
          var v = this.d.add(); // Dispatch
          v.reset(material, passID, threadGroupCountX, threadGroupCountY, threadGroupCountZ);
          return v;
        };
        _proto34.createBlit = function createBlit(material, passID, sceneFlags, camera, blitType) {
          if (material === void 0) {
            material = null;
          }
          if (passID === void 0) {
            passID = 0;
          }
          if (sceneFlags === void 0) {
            sceneFlags = SceneFlags.NONE;
          }
          if (camera === void 0) {
            camera = null;
          }
          if (blitType === void 0) {
            blitType = BlitType.FULLSCREEN_QUAD;
          }
          var v = this.b.add(); // Blit
          v.reset(material, passID, sceneFlags, camera, blitType);
          return v;
        };
        _proto34.createRenderData = function createRenderData() {
          var v = this.rd1.add(); // RenderData
          v.reset();
          return v;
        };
        _proto34.createRenderGraph = function createRenderGraph() {
          var v = this.rg1.add(); // RenderGraph
          v.clear();
          return v;
        };
        return RenderGraphObjectPool;
      }());
    }
  };
});