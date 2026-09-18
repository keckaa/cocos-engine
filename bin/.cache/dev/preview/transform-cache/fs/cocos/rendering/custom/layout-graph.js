System.register("q-bundled:///fs/cocos/rendering/custom/layout-graph.js", ["../../../../virtual/internal%253Aconstants.js", "./graph.js", "../../gfx/index.js", "./types.js", "../../core/memop/index.js", "./serialization.js"], function (_export, _context) {
  "use strict";

  var COCOS_RUNTIME, HTML5, AdjI, ED, InEI, OutE, OutEI, findRelative, getPath, DescriptorSetLayoutInfo, Format, MemoryAccessBit, SampleType, ShaderStageFlagBit, Type, UniformBlock, ViewDimension, ParameterType, UpdateFrequency, RecyclePool, saveUniformBlock, loadUniformBlock, saveDescriptorSetLayoutInfo, loadDescriptorSetLayoutInfo, LayoutType, Layout, DescriptorTypeOrder, Descriptor, DescriptorBlock, DescriptorBlockFlattened, DescriptorBlockIndex, DescriptorGroupBlockIndex, DescriptorDB, RenderPhase, RenderPassType, LayoutGraphValue, LayoutGraphVertex, LayoutGraphComponent, LayoutGraph, UniformData, UniformBlockData, DescriptorData, DescriptorBlockData, DescriptorSetLayoutData, DescriptorSetData, PipelineLayoutData, ShaderBindingData, ShaderLayoutData, TechniqueData, EffectData, ShaderProgramData, RenderStageData, RenderPhaseData, LayoutGraphDataValue, LayoutGraphDataVertex, LayoutGraphDataComponent, LayoutGraphData, LayoutGraphObjectPool;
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
  function resetDescriptorSetLayoutInfo(info) {
    info.bindings.length = 0;
  }
  function getLayoutGraphValueName(e) {
    switch (e) {
      case LayoutGraphValue.RenderStage:
        return 'RenderStage';
      case LayoutGraphValue.RenderPhase:
        return 'RenderPhase';
      default:
        return '';
    }
  }
  function getLayoutGraphDataValueName(e) {
    switch (e) {
      case LayoutGraphDataValue.RenderStage:
        return 'RenderStage';
      case LayoutGraphDataValue.RenderPhase:
        return 'RenderPhase';
      default:
        return '';
    }
  }
  function createPool(Constructor) {
    return new RecyclePool(function () {
      return new Constructor();
    }, 16);
  }
  function saveDescriptor(a, v) {
    a.n(v.type);
    a.n(v.count);
  }
  function loadDescriptor(a, v) {
    v.type = a.n();
    v.count = a.n();
  }
  function saveDescriptorBlock(a, v) {
    a.n(v.descriptors.size); // Map<string, Descriptor>
    for (var _iterator11 = _createForOfIteratorHelperLoose(v.descriptors), _step11; !(_step11 = _iterator11()).done;) {
      var _step11$value = _step11.value,
        k1 = _step11$value[0],
        v1 = _step11$value[1];
      a.s(k1);
      saveDescriptor(a, v1);
    }
    a.n(v.uniformBlocks.size); // Map<string, UniformBlock>
    for (var _iterator12 = _createForOfIteratorHelperLoose(v.uniformBlocks), _step12; !(_step12 = _iterator12()).done;) {
      var _step12$value = _step12.value,
        _k = _step12$value[0],
        _v = _step12$value[1];
      a.s(_k);
      saveUniformBlock(a, _v);
    }
    a.n(v.capacity);
    a.n(v.count);
  }
  function loadDescriptorBlock(a, v) {
    var sz = 0;
    sz = a.n(); // Map<string, Descriptor>
    for (var i1 = 0; i1 !== sz; ++i1) {
      var k1 = a.s();
      var v1 = new Descriptor();
      loadDescriptor(a, v1);
      v.descriptors.set(k1, v1);
    }
    sz = a.n(); // Map<string, UniformBlock>
    for (var _i = 0; _i !== sz; ++_i) {
      var _k2 = a.s();
      var _v2 = new UniformBlock();
      loadUniformBlock(a, _v2);
      v.uniformBlocks.set(_k2, _v2);
    }
    v.capacity = a.n();
    v.count = a.n();
  }
  function saveDescriptorBlockFlattened(a, v) {
    a.n(v.descriptorNames.length); // string[]
    for (var _iterator13 = _createForOfIteratorHelperLoose(v.descriptorNames), _step13; !(_step13 = _iterator13()).done;) {
      var v1 = _step13.value;
      a.s(v1);
    }
    a.n(v.uniformBlockNames.length); // string[]
    for (var _iterator14 = _createForOfIteratorHelperLoose(v.uniformBlockNames), _step14; !(_step14 = _iterator14()).done;) {
      var _v3 = _step14.value;
      a.s(_v3);
    }
    a.n(v.descriptors.length); // Descriptor[]
    for (var _iterator15 = _createForOfIteratorHelperLoose(v.descriptors), _step15; !(_step15 = _iterator15()).done;) {
      var _v4 = _step15.value;
      saveDescriptor(a, _v4);
    }
    a.n(v.uniformBlocks.length); // UniformBlock[]
    for (var _iterator16 = _createForOfIteratorHelperLoose(v.uniformBlocks), _step16; !(_step16 = _iterator16()).done;) {
      var _v5 = _step16.value;
      saveUniformBlock(a, _v5);
    }
    a.n(v.capacity);
    a.n(v.count);
  }
  function loadDescriptorBlockFlattened(a, v) {
    var sz = 0;
    sz = a.n(); // string[]
    v.descriptorNames.length = sz;
    for (var i1 = 0; i1 !== sz; ++i1) {
      v.descriptorNames[i1] = a.s();
    }
    sz = a.n(); // string[]
    v.uniformBlockNames.length = sz;
    for (var _i2 = 0; _i2 !== sz; ++_i2) {
      v.uniformBlockNames[_i2] = a.s();
    }
    sz = a.n(); // Descriptor[]
    v.descriptors.length = sz;
    for (var _i3 = 0; _i3 !== sz; ++_i3) {
      var v1 = new Descriptor();
      loadDescriptor(a, v1);
      v.descriptors[_i3] = v1;
    }
    sz = a.n(); // UniformBlock[]
    v.uniformBlocks.length = sz;
    for (var _i4 = 0; _i4 !== sz; ++_i4) {
      var _v6 = new UniformBlock();
      loadUniformBlock(a, _v6);
      v.uniformBlocks[_i4] = _v6;
    }
    v.capacity = a.n();
    v.count = a.n();
  }
  function saveDescriptorBlockIndex(a, v) {
    a.n(v.updateFrequency);
    a.n(v.parameterType);
    a.n(v.descriptorType);
    a.n(v.visibility);
  }
  function loadDescriptorBlockIndex(a, v) {
    v.updateFrequency = a.n();
    v.parameterType = a.n();
    v.descriptorType = a.n();
    v.visibility = a.n();
  }
  function saveDescriptorGroupBlockIndex(a, v) {
    a.n(v.updateFrequency);
    a.n(v.parameterType);
    a.n(v.descriptorType);
    a.n(v.visibility);
    a.n(v.accessType);
    a.n(v.viewDimension);
    a.n(v.sampleType);
    a.n(v.format);
  }
  function loadDescriptorGroupBlockIndex(a, v) {
    v.updateFrequency = a.n();
    v.parameterType = a.n();
    v.descriptorType = a.n();
    v.visibility = a.n();
    v.accessType = a.n();
    v.viewDimension = a.n();
    v.sampleType = a.n();
    v.format = a.n();
  }
  function saveDescriptorDB(a, v) {
    a.n(v.blocks.size); // Map<string, DescriptorBlock>
    for (var _iterator17 = _createForOfIteratorHelperLoose(v.blocks), _step17; !(_step17 = _iterator17()).done;) {
      var _step17$value = _step17.value,
        k1 = _step17$value[0],
        v1 = _step17$value[1];
      saveDescriptorBlockIndex(a, JSON.parse(k1));
      saveDescriptorBlock(a, v1);
    }
    a.n(v.groupBlocks.size); // Map<string, DescriptorBlock>
    for (var _iterator18 = _createForOfIteratorHelperLoose(v.groupBlocks), _step18; !(_step18 = _iterator18()).done;) {
      var _step18$value = _step18.value,
        _k3 = _step18$value[0],
        _v7 = _step18$value[1];
      saveDescriptorGroupBlockIndex(a, JSON.parse(_k3));
      saveDescriptorBlock(a, _v7);
    }
  }
  function loadDescriptorDB(a, v) {
    var sz = 0;
    sz = a.n(); // Map<string, DescriptorBlock>
    for (var i1 = 0; i1 !== sz; ++i1) {
      var k1 = new DescriptorBlockIndex();
      loadDescriptorBlockIndex(a, k1);
      var v1 = new DescriptorBlock();
      loadDescriptorBlock(a, v1);
      v.blocks.set(JSON.stringify(k1), v1);
    }
    sz = a.n(); // Map<string, DescriptorBlock>
    for (var _i5 = 0; _i5 !== sz; ++_i5) {
      var _k4 = new DescriptorGroupBlockIndex();
      loadDescriptorGroupBlockIndex(a, _k4);
      var _v8 = new DescriptorBlock();
      loadDescriptorBlock(a, _v8);
      v.groupBlocks.set(JSON.stringify(_k4), _v8);
    }
  }
  function saveRenderPhase(a, v) {
    a.n(v.shaders.size); // Set<string>
    for (var _iterator19 = _createForOfIteratorHelperLoose(v.shaders), _step19; !(_step19 = _iterator19()).done;) {
      var v1 = _step19.value;
      a.s(v1);
    }
  }
  function loadRenderPhase(a, v) {
    var sz = 0;
    sz = a.n(); // Set<string>
    for (var i1 = 0; i1 !== sz; ++i1) {
      var v1 = a.s();
      v.shaders.add(v1);
    }
  }
  function saveLayoutGraph(a, g) {
    var numVertices = g.nv();
    var numEdges = g.ne();
    a.n(numVertices);
    a.n(numEdges);
    var numStages = 0;
    var numPhases = 0;
    for (var _iterator20 = _createForOfIteratorHelperLoose(g.v()), _step20; !(_step20 = _iterator20()).done;) {
      var v = _step20.value;
      switch (g.w(v)) {
        case LayoutGraphValue.RenderStage:
          numStages += 1;
          break;
        case LayoutGraphValue.RenderPhase:
          numPhases += 1;
          break;
        default:
          break;
      }
    }
    a.n(numStages);
    a.n(numPhases);
    for (var _iterator21 = _createForOfIteratorHelperLoose(g.v()), _step21; !(_step21 = _iterator21()).done;) {
      var _v9 = _step21.value;
      a.n(g.w(_v9));
      a.n(g.getParent(_v9));
      a.s(g.getName(_v9));
      saveDescriptorDB(a, g.getDescriptors(_v9));
      switch (g.w(_v9)) {
        case LayoutGraphValue.RenderStage:
          a.n(g.x[_v9].j);
          break;
        case LayoutGraphValue.RenderPhase:
          saveRenderPhase(a, g.x[_v9].j);
          break;
        default:
          break;
      }
    }
  }
  function loadLayoutGraph(a, g) {
    var numVertices = a.n();
    var numEdges = a.n();
    var numStages = a.n();
    var numPhases = a.n();
    for (var v = 0; v !== numVertices; ++v) {
      var _id = a.n();
      var u = a.n();
      var name = a.s();
      var descriptors = new DescriptorDB();
      loadDescriptorDB(a, descriptors);
      switch (_id) {
        case LayoutGraphValue.RenderStage:
          {
            var _renderStage = a.n();
            g.addVertex(LayoutGraphValue.RenderStage, _renderStage, name, descriptors, u);
            break;
          }
        case LayoutGraphValue.RenderPhase:
          {
            var _renderPhase = new RenderPhase();
            loadRenderPhase(a, _renderPhase);
            g.addVertex(LayoutGraphValue.RenderPhase, _renderPhase, name, descriptors, u);
            break;
          }
        default:
          break;
      }
    }
  }
  function saveUniformData(a, v) {
    a.n(v.uniformID);
    a.n(v.uniformType);
    a.n(v.offset);
    a.n(v.size);
  }
  function loadUniformData(a, v) {
    v.uniformID = a.n();
    v.uniformType = a.n();
    v.offset = a.n();
    v.size = a.n();
  }
  function saveUniformBlockData(a, v) {
    a.n(v.bufferSize);
    a.n(v.uniforms.length); // UniformData[]
    for (var _iterator22 = _createForOfIteratorHelperLoose(v.uniforms), _step22; !(_step22 = _iterator22()).done;) {
      var v1 = _step22.value;
      saveUniformData(a, v1);
    }
  }
  function loadUniformBlockData(a, v) {
    v.bufferSize = a.n();
    var sz = 0;
    sz = a.n(); // UniformData[]
    v.uniforms.length = sz;
    for (var i1 = 0; i1 !== sz; ++i1) {
      var v1 = new UniformData();
      loadUniformData(a, v1);
      v.uniforms[i1] = v1;
    }
  }
  function saveDescriptorData(a, v) {
    a.n(v.descriptorID);
    a.n(v.type);
    a.n(v.count);
  }
  function loadDescriptorData(a, v) {
    v.descriptorID = a.n();
    v.type = a.n();
    v.count = a.n();
  }
  function saveDescriptorBlockData(a, v) {
    a.n(v.type);
    a.n(v.visibility);
    a.n(v.offset);
    a.n(v.capacity);
    a.n(v.accessType);
    a.n(v.viewDimension);
    a.n(v.sampleType);
    a.n(v.format);
    a.n(v.descriptors.length); // DescriptorData[]
    for (var _iterator23 = _createForOfIteratorHelperLoose(v.descriptors), _step23; !(_step23 = _iterator23()).done;) {
      var v1 = _step23.value;
      saveDescriptorData(a, v1);
    }
  }
  function loadDescriptorBlockData(a, v) {
    v.type = a.n();
    v.visibility = a.n();
    v.offset = a.n();
    v.capacity = a.n();
    v.accessType = a.n();
    v.viewDimension = a.n();
    v.sampleType = a.n();
    v.format = a.n();
    var sz = 0;
    sz = a.n(); // DescriptorData[]
    v.descriptors.length = sz;
    for (var i1 = 0; i1 !== sz; ++i1) {
      var v1 = new DescriptorData();
      loadDescriptorData(a, v1);
      v.descriptors[i1] = v1;
    }
  }
  function saveDescriptorSetLayoutData(a, v) {
    a.n(v.slot);
    a.n(v.capacity);
    a.n(v.uniformBlockCapacity);
    a.n(v.samplerTextureCapacity);
    a.n(v.descriptorBlocks.length); // DescriptorBlockData[]
    for (var _iterator24 = _createForOfIteratorHelperLoose(v.descriptorBlocks), _step24; !(_step24 = _iterator24()).done;) {
      var v1 = _step24.value;
      saveDescriptorBlockData(a, v1);
    }
    a.n(v.uniformBlocks.size); // Map<number, UniformBlock>
    for (var _iterator25 = _createForOfIteratorHelperLoose(v.uniformBlocks), _step25; !(_step25 = _iterator25()).done;) {
      var _step25$value = _step25.value,
        k1 = _step25$value[0],
        _v10 = _step25$value[1];
      a.n(k1);
      saveUniformBlock(a, _v10);
    }
    a.n(v.bindingMap.size); // Map<number, number>
    for (var _iterator26 = _createForOfIteratorHelperLoose(v.bindingMap), _step26; !(_step26 = _iterator26()).done;) {
      var _step26$value = _step26.value,
        _k5 = _step26$value[0],
        _v11 = _step26$value[1];
      a.n(_k5);
      a.n(_v11);
    }
  }
  function loadDescriptorSetLayoutData(a, v) {
    v.slot = a.n();
    v.capacity = a.n();
    v.uniformBlockCapacity = a.n();
    v.samplerTextureCapacity = a.n();
    var sz = 0;
    sz = a.n(); // DescriptorBlockData[]
    v.descriptorBlocks.length = sz;
    for (var i1 = 0; i1 !== sz; ++i1) {
      var v1 = new DescriptorBlockData();
      loadDescriptorBlockData(a, v1);
      v.descriptorBlocks[i1] = v1;
    }
    sz = a.n(); // Map<number, UniformBlock>
    for (var _i6 = 0; _i6 !== sz; ++_i6) {
      var k1 = a.n();
      var _v12 = new UniformBlock();
      loadUniformBlock(a, _v12);
      v.uniformBlocks.set(k1, _v12);
    }
    sz = a.n(); // Map<number, number>
    for (var _i7 = 0; _i7 !== sz; ++_i7) {
      var _k6 = a.n();
      var _v13 = a.n();
      v.bindingMap.set(_k6, _v13);
    }
  }
  function saveDescriptorSetData(a, v) {
    saveDescriptorSetLayoutData(a, v.descriptorSetLayoutData);
    saveDescriptorSetLayoutInfo(a, v.descriptorSetLayoutInfo);
    // skip, v.descriptorSetLayout: DescriptorSetLayout
    // skip, v.descriptorSet: DescriptorSet
  }

  function loadDescriptorSetData(a, v) {
    loadDescriptorSetLayoutData(a, v.descriptorSetLayoutData);
    loadDescriptorSetLayoutInfo(a, v.descriptorSetLayoutInfo);
    // skip, v.descriptorSetLayout: DescriptorSetLayout
    // skip, v.descriptorSet: DescriptorSet
  }

  function savePipelineLayoutData(a, v) {
    a.n(v.descriptorSets.size); // Map<UpdateFrequency, DescriptorSetData>
    for (var _iterator27 = _createForOfIteratorHelperLoose(v.descriptorSets), _step27; !(_step27 = _iterator27()).done;) {
      var _step27$value = _step27.value,
        k1 = _step27$value[0],
        v1 = _step27$value[1];
      a.n(k1);
      saveDescriptorSetData(a, v1);
    }
    a.n(v.descriptorGroups.size); // Map<UpdateFrequency, DescriptorSetData>
    for (var _iterator28 = _createForOfIteratorHelperLoose(v.descriptorGroups), _step28; !(_step28 = _iterator28()).done;) {
      var _step28$value = _step28.value,
        _k7 = _step28$value[0],
        _v14 = _step28$value[1];
      a.n(_k7);
      saveDescriptorSetData(a, _v14);
    }
  }
  function loadPipelineLayoutData(a, v) {
    var sz = 0;
    sz = a.n(); // Map<UpdateFrequency, DescriptorSetData>
    for (var i1 = 0; i1 !== sz; ++i1) {
      var k1 = a.n();
      var v1 = new DescriptorSetData();
      loadDescriptorSetData(a, v1);
      v.descriptorSets.set(k1, v1);
    }
    sz = a.n(); // Map<UpdateFrequency, DescriptorSetData>
    for (var _i8 = 0; _i8 !== sz; ++_i8) {
      var _k8 = a.n();
      var _v15 = new DescriptorSetData();
      loadDescriptorSetData(a, _v15);
      v.descriptorGroups.set(_k8, _v15);
    }
  }
  function saveShaderBindingData(a, v) {
    a.n(v.descriptorBindings.size); // Map<number, number>
    for (var _iterator29 = _createForOfIteratorHelperLoose(v.descriptorBindings), _step29; !(_step29 = _iterator29()).done;) {
      var _step29$value = _step29.value,
        k1 = _step29$value[0],
        v1 = _step29$value[1];
      a.n(k1);
      a.n(v1);
    }
  }
  function loadShaderBindingData(a, v) {
    var sz = 0;
    sz = a.n(); // Map<number, number>
    for (var i1 = 0; i1 !== sz; ++i1) {
      var k1 = a.n();
      var v1 = a.n();
      v.descriptorBindings.set(k1, v1);
    }
  }
  function saveShaderLayoutData(a, v) {
    a.n(v.layoutData.size); // Map<UpdateFrequency, DescriptorSetLayoutData>
    for (var _iterator30 = _createForOfIteratorHelperLoose(v.layoutData), _step30; !(_step30 = _iterator30()).done;) {
      var _step30$value = _step30.value,
        k1 = _step30$value[0],
        v1 = _step30$value[1];
      a.n(k1);
      saveDescriptorSetLayoutData(a, v1);
    }
    a.n(v.bindingData.size); // Map<UpdateFrequency, ShaderBindingData>
    for (var _iterator31 = _createForOfIteratorHelperLoose(v.bindingData), _step31; !(_step31 = _iterator31()).done;) {
      var _step31$value = _step31.value,
        _k9 = _step31$value[0],
        _v16 = _step31$value[1];
      a.n(_k9);
      saveShaderBindingData(a, _v16);
    }
  }
  function loadShaderLayoutData(a, v) {
    var sz = 0;
    sz = a.n(); // Map<UpdateFrequency, DescriptorSetLayoutData>
    for (var i1 = 0; i1 !== sz; ++i1) {
      var k1 = a.n();
      var v1 = new DescriptorSetLayoutData();
      loadDescriptorSetLayoutData(a, v1);
      v.layoutData.set(k1, v1);
    }
    sz = a.n(); // Map<UpdateFrequency, ShaderBindingData>
    for (var _i9 = 0; _i9 !== sz; ++_i9) {
      var _k10 = a.n();
      var _v17 = new ShaderBindingData();
      loadShaderBindingData(a, _v17);
      v.bindingData.set(_k10, _v17);
    }
  }
  function saveTechniqueData(a, v) {
    a.n(v.passes.length); // ShaderLayoutData[]
    for (var _iterator32 = _createForOfIteratorHelperLoose(v.passes), _step32; !(_step32 = _iterator32()).done;) {
      var v1 = _step32.value;
      saveShaderLayoutData(a, v1);
    }
  }
  function loadTechniqueData(a, v) {
    var sz = 0;
    sz = a.n(); // ShaderLayoutData[]
    v.passes.length = sz;
    for (var i1 = 0; i1 !== sz; ++i1) {
      var v1 = new ShaderLayoutData();
      loadShaderLayoutData(a, v1);
      v.passes[i1] = v1;
    }
  }
  function saveEffectData(a, v) {
    a.n(v.techniques.size); // Map<string, TechniqueData>
    for (var _iterator33 = _createForOfIteratorHelperLoose(v.techniques), _step33; !(_step33 = _iterator33()).done;) {
      var _step33$value = _step33.value,
        k1 = _step33$value[0],
        v1 = _step33$value[1];
      a.s(k1);
      saveTechniqueData(a, v1);
    }
  }
  function loadEffectData(a, v) {
    var sz = 0;
    sz = a.n(); // Map<string, TechniqueData>
    for (var i1 = 0; i1 !== sz; ++i1) {
      var k1 = a.s();
      var v1 = new TechniqueData();
      loadTechniqueData(a, v1);
      v.techniques.set(k1, v1);
    }
  }
  function saveShaderProgramData(a, v) {
    savePipelineLayoutData(a, v.layout);
    // skip, v.pipelineLayout: PipelineLayout
  }

  function loadShaderProgramData(a, v) {
    loadPipelineLayoutData(a, v.layout);
    // skip, v.pipelineLayout: PipelineLayout
  }

  function saveRenderStageData(a, v) {
    a.n(v.descriptorVisibility.size); // Map<number, ShaderStageFlagBit>
    for (var _iterator34 = _createForOfIteratorHelperLoose(v.descriptorVisibility), _step34; !(_step34 = _iterator34()).done;) {
      var _step34$value = _step34.value,
        k1 = _step34$value[0],
        v1 = _step34$value[1];
      a.n(k1);
      a.n(v1);
    }
  }
  function loadRenderStageData(a, v) {
    var sz = 0;
    sz = a.n(); // Map<number, ShaderStageFlagBit>
    for (var i1 = 0; i1 !== sz; ++i1) {
      var k1 = a.n();
      var v1 = a.n();
      v.descriptorVisibility.set(k1, v1);
    }
  }
  function saveRenderPhaseData(a, v) {
    a.s(v.rootSignature);
    a.n(v.shaderPrograms.length); // ShaderProgramData[]
    for (var _iterator35 = _createForOfIteratorHelperLoose(v.shaderPrograms), _step35; !(_step35 = _iterator35()).done;) {
      var v1 = _step35.value;
      saveShaderProgramData(a, v1);
    }
    a.n(v.shaderIndex.size); // Map<string, number>
    for (var _iterator36 = _createForOfIteratorHelperLoose(v.shaderIndex), _step36; !(_step36 = _iterator36()).done;) {
      var _step36$value = _step36.value,
        k1 = _step36$value[0],
        _v18 = _step36$value[1];
      a.s(k1);
      a.n(_v18);
    }
    // skip, v.pipelineLayout: PipelineLayout
  }

  function loadRenderPhaseData(a, v) {
    v.rootSignature = a.s();
    var sz = 0;
    sz = a.n(); // ShaderProgramData[]
    v.shaderPrograms.length = sz;
    for (var i1 = 0; i1 !== sz; ++i1) {
      var v1 = new ShaderProgramData();
      loadShaderProgramData(a, v1);
      v.shaderPrograms[i1] = v1;
    }
    sz = a.n(); // Map<string, number>
    for (var _i10 = 0; _i10 !== sz; ++_i10) {
      var k1 = a.s();
      var _v19 = a.n();
      v.shaderIndex.set(k1, _v19);
    }
    // skip, v.pipelineLayout: PipelineLayout
  }

  function saveLayoutGraphData(a, g) {
    var numVertices = g.nv();
    var numEdges = g.ne();
    a.n(numVertices);
    a.n(numEdges);
    var numStages = 0;
    var numPhases = 0;
    for (var _iterator37 = _createForOfIteratorHelperLoose(g.v()), _step37; !(_step37 = _iterator37()).done;) {
      var v = _step37.value;
      switch (g.w(v)) {
        case LayoutGraphDataValue.RenderStage:
          numStages += 1;
          break;
        case LayoutGraphDataValue.RenderPhase:
          numPhases += 1;
          break;
        default:
          break;
      }
    }
    a.n(numStages);
    a.n(numPhases);
    for (var _iterator38 = _createForOfIteratorHelperLoose(g.v()), _step38; !(_step38 = _iterator38()).done;) {
      var _v20 = _step38.value;
      a.n(g.w(_v20));
      a.n(g.getParent(_v20));
      a.s(g.getName(_v20));
      a.n(g.getUpdate(_v20));
      savePipelineLayoutData(a, g.getLayout(_v20));
      switch (g.w(_v20)) {
        case LayoutGraphDataValue.RenderStage:
          saveRenderStageData(a, g.x[_v20].j);
          break;
        case LayoutGraphDataValue.RenderPhase:
          saveRenderPhaseData(a, g.x[_v20].j);
          break;
        default:
          break;
      }
    }
    a.n(g.valueNames.length); // string[]
    for (var _iterator39 = _createForOfIteratorHelperLoose(g.valueNames), _step39; !(_step39 = _iterator39()).done;) {
      var v1 = _step39.value;
      a.s(v1);
    }
    a.n(g.attributeIndex.size); // Map<string, number>
    for (var _iterator40 = _createForOfIteratorHelperLoose(g.attributeIndex), _step40; !(_step40 = _iterator40()).done;) {
      var _step40$value = _step40.value,
        k1 = _step40$value[0],
        _v21 = _step40$value[1];
      a.s(k1);
      a.n(_v21);
    }
    a.n(g.constantIndex.size); // Map<string, number>
    for (var _iterator41 = _createForOfIteratorHelperLoose(g.constantIndex), _step41; !(_step41 = _iterator41()).done;) {
      var _step41$value = _step41.value,
        _k11 = _step41$value[0],
        _v22 = _step41$value[1];
      a.s(_k11);
      a.n(_v22);
    }
    a.n(g.shaderLayoutIndex.size); // Map<string, number>
    for (var _iterator42 = _createForOfIteratorHelperLoose(g.shaderLayoutIndex), _step42; !(_step42 = _iterator42()).done;) {
      var _step42$value = _step42.value,
        _k12 = _step42$value[0],
        _v23 = _step42$value[1];
      a.s(_k12);
      a.n(_v23);
    }
    a.n(g.effects.size); // Map<string, EffectData>
    for (var _iterator43 = _createForOfIteratorHelperLoose(g.effects), _step43; !(_step43 = _iterator43()).done;) {
      var _step43$value = _step43.value,
        _k13 = _step43$value[0],
        _v24 = _step43$value[1];
      a.s(_k13);
      saveEffectData(a, _v24);
    }
  }
  function loadLayoutGraphData(a, g) {
    var numVertices = a.n();
    var numEdges = a.n();
    var numStages = a.n();
    var numPhases = a.n();
    for (var v = 0; v !== numVertices; ++v) {
      var _id2 = a.n();
      var u = a.n();
      var name = a.s();
      var update = a.n();
      var layout = new PipelineLayoutData();
      loadPipelineLayoutData(a, layout);
      switch (_id2) {
        case LayoutGraphDataValue.RenderStage:
          {
            var _renderStage2 = new RenderStageData();
            loadRenderStageData(a, _renderStage2);
            g.addVertex(LayoutGraphDataValue.RenderStage, _renderStage2, name, update, layout, u);
            break;
          }
        case LayoutGraphDataValue.RenderPhase:
          {
            var _renderPhase2 = new RenderPhaseData();
            loadRenderPhaseData(a, _renderPhase2);
            g.addVertex(LayoutGraphDataValue.RenderPhase, _renderPhase2, name, update, layout, u);
            break;
          }
        default:
          break;
      }
    }
    var sz = 0;
    sz = a.n(); // string[]
    g.valueNames.length = sz;
    for (var i1 = 0; i1 !== sz; ++i1) {
      g.valueNames[i1] = a.s();
    }
    sz = a.n(); // Map<string, number>
    for (var _i11 = 0; _i11 !== sz; ++_i11) {
      var k1 = a.s();
      var v1 = a.n();
      g.attributeIndex.set(k1, v1);
    }
    sz = a.n(); // Map<string, number>
    for (var _i12 = 0; _i12 !== sz; ++_i12) {
      var _k14 = a.s();
      var _v25 = a.n();
      g.constantIndex.set(_k14, _v25);
    }
    sz = a.n(); // Map<string, number>
    for (var _i13 = 0; _i13 !== sz; ++_i13) {
      var _k15 = a.s();
      var _v26 = a.n();
      g.shaderLayoutIndex.set(_k15, _v26);
    }
    sz = a.n(); // Map<string, EffectData>
    for (var _i14 = 0; _i14 !== sz; ++_i14) {
      var _k16 = a.s();
      var _v27 = new EffectData();
      loadEffectData(a, _v27);
      g.effects.set(_k16, _v27);
    }
  }
  _export({
    getLayoutGraphValueName: getLayoutGraphValueName,
    getLayoutGraphDataValueName: getLayoutGraphDataValueName,
    saveDescriptor: saveDescriptor,
    loadDescriptor: loadDescriptor,
    saveDescriptorBlock: saveDescriptorBlock,
    loadDescriptorBlock: loadDescriptorBlock,
    saveDescriptorBlockFlattened: saveDescriptorBlockFlattened,
    loadDescriptorBlockFlattened: loadDescriptorBlockFlattened,
    saveDescriptorBlockIndex: saveDescriptorBlockIndex,
    loadDescriptorBlockIndex: loadDescriptorBlockIndex,
    saveDescriptorGroupBlockIndex: saveDescriptorGroupBlockIndex,
    loadDescriptorGroupBlockIndex: loadDescriptorGroupBlockIndex,
    saveDescriptorDB: saveDescriptorDB,
    loadDescriptorDB: loadDescriptorDB,
    saveRenderPhase: saveRenderPhase,
    loadRenderPhase: loadRenderPhase,
    saveLayoutGraph: saveLayoutGraph,
    loadLayoutGraph: loadLayoutGraph,
    saveUniformData: saveUniformData,
    loadUniformData: loadUniformData,
    saveUniformBlockData: saveUniformBlockData,
    loadUniformBlockData: loadUniformBlockData,
    saveDescriptorData: saveDescriptorData,
    loadDescriptorData: loadDescriptorData,
    saveDescriptorBlockData: saveDescriptorBlockData,
    loadDescriptorBlockData: loadDescriptorBlockData,
    saveDescriptorSetLayoutData: saveDescriptorSetLayoutData,
    loadDescriptorSetLayoutData: loadDescriptorSetLayoutData,
    saveDescriptorSetData: saveDescriptorSetData,
    loadDescriptorSetData: loadDescriptorSetData,
    savePipelineLayoutData: savePipelineLayoutData,
    loadPipelineLayoutData: loadPipelineLayoutData,
    saveShaderBindingData: saveShaderBindingData,
    loadShaderBindingData: loadShaderBindingData,
    saveShaderLayoutData: saveShaderLayoutData,
    loadShaderLayoutData: loadShaderLayoutData,
    saveTechniqueData: saveTechniqueData,
    loadTechniqueData: loadTechniqueData,
    saveEffectData: saveEffectData,
    loadEffectData: loadEffectData,
    saveShaderProgramData: saveShaderProgramData,
    loadShaderProgramData: loadShaderProgramData,
    saveRenderStageData: saveRenderStageData,
    loadRenderStageData: loadRenderStageData,
    saveRenderPhaseData: saveRenderPhaseData,
    loadRenderPhaseData: loadRenderPhaseData,
    saveLayoutGraphData: saveLayoutGraphData,
    loadLayoutGraphData: loadLayoutGraphData
  });
  return {
    setters: [function (_virtualInternal253AconstantsJs) {
      COCOS_RUNTIME = _virtualInternal253AconstantsJs.COCOS_RUNTIME;
      HTML5 = _virtualInternal253AconstantsJs.HTML5;
    }, function (_graphJs) {
      AdjI = _graphJs.AdjI;
      ED = _graphJs.ED;
      InEI = _graphJs.InEI;
      OutE = _graphJs.OutE;
      OutEI = _graphJs.OutEI;
      findRelative = _graphJs.findRelative;
      getPath = _graphJs.getPath;
    }, function (_gfxIndexJs) {
      DescriptorSetLayoutInfo = _gfxIndexJs.DescriptorSetLayoutInfo;
      Format = _gfxIndexJs.Format;
      MemoryAccessBit = _gfxIndexJs.MemoryAccessBit;
      SampleType = _gfxIndexJs.SampleType;
      ShaderStageFlagBit = _gfxIndexJs.ShaderStageFlagBit;
      Type = _gfxIndexJs.Type;
      UniformBlock = _gfxIndexJs.UniformBlock;
      ViewDimension = _gfxIndexJs.ViewDimension;
    }, function (_typesJs) {
      ParameterType = _typesJs.ParameterType;
      UpdateFrequency = _typesJs.UpdateFrequency;
    }, function (_coreMemopIndexJs) {
      RecyclePool = _coreMemopIndexJs.RecyclePool;
    }, function (_serializationJs) {
      saveUniformBlock = _serializationJs.saveUniformBlock;
      loadUniformBlock = _serializationJs.loadUniformBlock;
      saveDescriptorSetLayoutInfo = _serializationJs.saveDescriptorSetLayoutInfo;
      loadDescriptorSetLayoutInfo = _serializationJs.loadDescriptorSetLayoutInfo;
    }],
    execute: function () {
      _export("LayoutType", LayoutType = {
        VULKAN: 0,
        WEBGPU: 1
      });
      _export("Layout", Layout = function Layout() {});
      Layout.type = LayoutType.VULKAN;
      Layout.isWebGPU = false;
      _export("DescriptorTypeOrder", DescriptorTypeOrder = {
        UNIFORM_BUFFER: 0,
        DYNAMIC_UNIFORM_BUFFER: 1,
        SAMPLER_TEXTURE: 2,
        SAMPLER: 3,
        TEXTURE: 4,
        STORAGE_BUFFER: 5,
        DYNAMIC_STORAGE_BUFFER: 6,
        STORAGE_IMAGE: 7,
        INPUT_ATTACHMENT: 8
      });
      _export("Descriptor", Descriptor = /*#__PURE__*/function () {
        function Descriptor(type) {
          if (type === void 0) {
            type = Type.UNKNOWN;
          }
          this.count = 1;
          this.type = type;
        }
        var _proto = Descriptor.prototype;
        _proto.reset = function reset(type) {
          this.type = type;
          this.count = 1;
        };
        return Descriptor;
      }());
      _export("DescriptorBlock", DescriptorBlock = /*#__PURE__*/function () {
        function DescriptorBlock() {
          this.descriptors = new Map();
          this.uniformBlocks = new Map();
          this.capacity = 0;
          this.count = 0;
        }
        var _proto2 = DescriptorBlock.prototype;
        _proto2.reset = function reset() {
          this.descriptors.clear();
          this.uniformBlocks.clear();
          this.capacity = 0;
          this.count = 0;
        };
        return DescriptorBlock;
      }());
      _export("DescriptorBlockFlattened", DescriptorBlockFlattened = /*#__PURE__*/function () {
        function DescriptorBlockFlattened() {
          this.descriptorNames = [];
          this.uniformBlockNames = [];
          this.descriptors = [];
          this.uniformBlocks = [];
          this.capacity = 0;
          this.count = 0;
        }
        var _proto3 = DescriptorBlockFlattened.prototype;
        _proto3.reset = function reset() {
          this.descriptorNames.length = 0;
          this.uniformBlockNames.length = 0;
          this.descriptors.length = 0;
          this.uniformBlocks.length = 0;
          this.capacity = 0;
          this.count = 0;
        };
        return DescriptorBlockFlattened;
      }());
      _export("DescriptorBlockIndex", DescriptorBlockIndex = function DescriptorBlockIndex(updateFrequency, parameterType, descriptorType, visibility) {
        if (updateFrequency === void 0) {
          updateFrequency = UpdateFrequency.PER_INSTANCE;
        }
        if (parameterType === void 0) {
          parameterType = ParameterType.CONSTANTS;
        }
        if (descriptorType === void 0) {
          descriptorType = DescriptorTypeOrder.UNIFORM_BUFFER;
        }
        if (visibility === void 0) {
          visibility = ShaderStageFlagBit.NONE;
        }
        this.updateFrequency = updateFrequency;
        this.parameterType = parameterType;
        this.descriptorType = descriptorType;
        this.visibility = visibility;
      });
      _export("DescriptorGroupBlockIndex", DescriptorGroupBlockIndex = function DescriptorGroupBlockIndex(updateFrequency, parameterType, descriptorType, visibility, accessType, viewDimension, sampleType, format) {
        if (updateFrequency === void 0) {
          updateFrequency = UpdateFrequency.PER_INSTANCE;
        }
        if (parameterType === void 0) {
          parameterType = ParameterType.CONSTANTS;
        }
        if (descriptorType === void 0) {
          descriptorType = DescriptorTypeOrder.UNIFORM_BUFFER;
        }
        if (visibility === void 0) {
          visibility = ShaderStageFlagBit.NONE;
        }
        if (accessType === void 0) {
          accessType = MemoryAccessBit.READ_ONLY;
        }
        if (viewDimension === void 0) {
          viewDimension = ViewDimension.UNKNOWN;
        }
        if (sampleType === void 0) {
          sampleType = SampleType.FLOAT;
        }
        if (format === void 0) {
          format = Format.UNKNOWN;
        }
        this.updateFrequency = updateFrequency;
        this.parameterType = parameterType;
        this.descriptorType = descriptorType;
        this.visibility = visibility;
        this.accessType = accessType;
        this.viewDimension = viewDimension;
        this.sampleType = sampleType;
        this.format = format;
      });
      _export("DescriptorDB", DescriptorDB = /*#__PURE__*/function () {
        function DescriptorDB() {
          this.blocks = new Map();
          this.groupBlocks = new Map();
        }
        var _proto4 = DescriptorDB.prototype;
        _proto4.reset = function reset() {
          this.blocks.clear();
          this.groupBlocks.clear();
        };
        return DescriptorDB;
      }());
      _export("RenderPhase", RenderPhase = /*#__PURE__*/function () {
        function RenderPhase() {
          this.shaders = new Set();
        }
        var _proto5 = RenderPhase.prototype;
        _proto5.reset = function reset() {
          this.shaders.clear();
        };
        return RenderPhase;
      }());
      _export("RenderPassType", RenderPassType = {
        SINGLE_RENDER_PASS: 0,
        RENDER_PASS: 1,
        RENDER_SUBPASS: 2
      }); //=================================================================
      // LayoutGraph
      //=================================================================
      // PolymorphicGraph Concept
      _export("LayoutGraphValue", LayoutGraphValue = {
        RenderStage: 0,
        RenderPhase: 1
      });
      //-----------------------------------------------------------------
      // Graph Concept
      _export("LayoutGraphVertex", LayoutGraphVertex = function LayoutGraphVertex(id, object) {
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
      _export("LayoutGraphComponent", LayoutGraphComponent = {
        Name: 0,
        Descriptors: 1
      });
      //-----------------------------------------------------------------
      // LayoutGraph Implementation
      _export("LayoutGraph", LayoutGraph = /*#__PURE__*/function () {
        function LayoutGraph() {
          //-----------------------------------------------------------------
          // Graph
          /** null vertex descriptor */
          this.N = 0xFFFFFFFF;
          this.x = [];
          this._names = [];
          this._descriptors = [];
        }
        var _proto6 = LayoutGraph.prototype;
        // type edge_descriptor = ED;
        //-----------------------------------------------------------------
        // IncidenceGraph
        // type out_edge_iterator = OutEI;
        // type degree_size_type = number;
        _proto6.edge = function edge(u, v) {
          for (var _iterator = _createForOfIteratorHelperLoose(this.x[u].o), _step; !(_step = _iterator()).done;) {
            var oe = _step.value;
            if (v === oe.target) {
              return true;
            }
          }
          return false;
        };
        _proto6.source = function source(e) {
          return e.source;
        };
        _proto6.target = function target(e) {
          return e.target;
        };
        _proto6.oe = function oe(v) {
          return new OutEI(this.x[v].o.values(), v);
        };
        _proto6.od = function od(v) {
          return this.x[v].o.length;
        }
        //-----------------------------------------------------------------
        // BidirectionalGraph
        // type in_edge_iterator = InEI;
        ;
        _proto6.ie = function ie(v) {
          return new InEI(this.x[v].i.values(), v);
        };
        _proto6.id = function id(v) {
          return this.x[v].i.length;
        };
        _proto6.d = function d(v) {
          return this.od(v) + this.id(v);
        }
        //-----------------------------------------------------------------
        // AdjacencyGraph
        // type adjacency_iterator = AdjI;
        ;
        _proto6.adj = function adj(v) {
          return new AdjI(this, this.oe(v));
        }
        //-----------------------------------------------------------------
        // VertexListGraph
        ;
        _proto6.v = function v() {
          return this.x.keys();
        };
        _proto6.nv = function nv() {
          return this.x.length;
        }
        //-----------------------------------------------------------------
        // EdgeListGraph
        ;
        _proto6.ne = function ne() {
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
        _proto6.clear = function clear() {
          // ComponentGraph
          this._names.length = 0;
          this._descriptors.length = 0;
          // Graph Vertices
          this.x.length = 0;
        };
        _proto6.addVertex = function addVertex(id, object, name, descriptors, u) {
          if (u === void 0) {
            u = 0xFFFFFFFF;
          }
          var vert = new LayoutGraphVertex(id, object);
          var v = this.x.length;
          this.x.push(vert);
          this._names.push(name);
          this._descriptors.push(descriptors);

          // ReferenceGraph
          if (u !== 0xFFFFFFFF) {
            this.addEdge(u, v);
          }
          return v;
        };
        _proto6.addEdge = function addEdge(u, v) {
          // update in/out edge list
          this.x[u].o.push(new OutE(v));
          this.x[v].i.push(new OutE(u));
          return new ED(u, v);
        }
        //-----------------------------------------------------------------
        // NamedGraph
        ;
        _proto6.vertexName = function vertexName(v) {
          return this._names[v];
        }
        //-----------------------------------------------------------------
        // ComponentGraph
        // skip setName, Name is constant in AddressableGraph
        ;
        _proto6.getName = function getName(v) {
          return this._names[v];
        };
        _proto6.getDescriptors = function getDescriptors(v) {
          return this._descriptors[v];
        }
        //-----------------------------------------------------------------
        // PolymorphicGraph
        ;
        _proto6.h = function h(id, v) {
          return this.x[v].t === id;
        };
        _proto6.w = function w(v) {
          return this.x[v].t;
        };
        _proto6.object = function object(v) {
          return this.x[v].j;
        };
        _proto6.value = function value(id, v) {
          if (this.x[v].t === id) {
            return this.x[v].j;
          } else {
            throw Error('value id not match');
          }
        };
        _proto6.visitVertex = function visitVertex(visitor, v) {
          var vert = this.x[v];
          switch (vert.t) {
            case LayoutGraphValue.RenderStage:
              return visitor.renderStage(vert.j);
            case LayoutGraphValue.RenderPhase:
              return visitor.renderPhase(vert.j);
            default:
              throw Error('polymorphic type not found');
          }
        };
        _proto6.j = function j(v) {
          return this.x[v].j;
        }
        //-----------------------------------------------------------------
        // ReferenceGraph
        // type reference_descriptor = ED;
        // type child_iterator = OutEI;
        // type parent_iterator = InEI;
        ;
        _proto6.reference = function reference(u, v) {
          for (var _iterator3 = _createForOfIteratorHelperLoose(this.x[u].o), _step3; !(_step3 = _iterator3()).done;) {
            var oe = _step3.value;
            if (v === oe.target) {
              return true;
            }
          }
          return false;
        };
        _proto6.parent = function parent(e) {
          return e.source;
        };
        _proto6.child = function child(e) {
          return e.target;
        };
        _proto6.children = function children(v) {
          return new OutEI(this.x[v].o.values(), v);
        };
        _proto6.numChildren = function numChildren(v) {
          return this.x[v].o.length;
        };
        _proto6.getParent = function getParent(v) {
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
        _proto6.addReference = function addReference(u, v) {
          return this.addEdge(u, v);
        }
        //-----------------------------------------------------------------
        // ParentGraph
        ;
        _proto6.locateChild = function locateChild(u, name) {
          if (u === 0xFFFFFFFF) {
            for (var _iterator4 = _createForOfIteratorHelperLoose(this.x.keys()), _step4; !(_step4 = _iterator4()).done;) {
              var v = _step4.value;
              var vert = this.x[v];
              if (vert.i.length === 0 && this._names[v] === name) {
                return v;
              }
            }
            return 0xFFFFFFFF;
          }
          for (var _iterator5 = _createForOfIteratorHelperLoose(this.x[u].o), _step5; !(_step5 = _iterator5()).done;) {
            var oe = _step5.value;
            var child = oe.target;
            if (name === this._names[child]) {
              return child;
            }
          }
          return 0xFFFFFFFF;
        }
        //-----------------------------------------------------------------
        // AddressableGraph
        ;
        _proto6.locate = function locate(absPath) {
          return findRelative(this, 0xFFFFFFFF, absPath);
        };
        _proto6.locateRelative = function locateRelative(path, start) {
          if (start === void 0) {
            start = 0xFFFFFFFF;
          }
          return findRelative(this, start, path);
        };
        _proto6.path = function path(v) {
          return getPath(this, v);
        };
        return LayoutGraph;
      }());
      _export("UniformData", UniformData = /*#__PURE__*/function () {
        function UniformData(uniformID, uniformType, offset) {
          if (uniformID === void 0) {
            uniformID = 0xFFFFFFFF;
          }
          if (uniformType === void 0) {
            uniformType = Type.UNKNOWN;
          }
          if (offset === void 0) {
            offset = 0;
          }
          this.size = 0;
          this.uniformID = uniformID;
          this.uniformType = uniformType;
          this.offset = offset;
        }
        var _proto7 = UniformData.prototype;
        _proto7.reset = function reset(uniformID, uniformType, offset) {
          this.uniformID = uniformID;
          this.uniformType = uniformType;
          this.offset = offset;
          this.size = 0;
        };
        return UniformData;
      }());
      _export("UniformBlockData", UniformBlockData = /*#__PURE__*/function () {
        function UniformBlockData() {
          this.bufferSize = 0;
          this.uniforms = [];
        }
        var _proto8 = UniformBlockData.prototype;
        _proto8.reset = function reset() {
          this.bufferSize = 0;
          this.uniforms.length = 0;
        };
        return UniformBlockData;
      }());
      _export("DescriptorData", DescriptorData = /*#__PURE__*/function () {
        function DescriptorData(descriptorID, type, count) {
          if (descriptorID === void 0) {
            descriptorID = 0;
          }
          if (type === void 0) {
            type = Type.UNKNOWN;
          }
          if (count === void 0) {
            count = 1;
          }
          this.descriptorID = descriptorID;
          this.type = type;
          this.count = count;
        }
        var _proto9 = DescriptorData.prototype;
        _proto9.reset = function reset(descriptorID, type, count) {
          this.descriptorID = descriptorID;
          this.type = type;
          this.count = count;
        };
        return DescriptorData;
      }());
      _export("DescriptorBlockData", DescriptorBlockData = /*#__PURE__*/function () {
        function DescriptorBlockData(type, visibility, capacity, accessType, viewDimension, sampleType, format) {
          if (type === void 0) {
            type = DescriptorTypeOrder.UNIFORM_BUFFER;
          }
          if (visibility === void 0) {
            visibility = ShaderStageFlagBit.NONE;
          }
          if (capacity === void 0) {
            capacity = 0;
          }
          if (accessType === void 0) {
            accessType = MemoryAccessBit.READ_ONLY;
          }
          if (viewDimension === void 0) {
            viewDimension = ViewDimension.UNKNOWN;
          }
          if (sampleType === void 0) {
            sampleType = SampleType.FLOAT;
          }
          if (format === void 0) {
            format = Format.UNKNOWN;
          }
          this.offset = 0;
          this.descriptors = [];
          this.type = type;
          this.visibility = visibility;
          this.capacity = capacity;
          this.accessType = accessType;
          this.viewDimension = viewDimension;
          this.sampleType = sampleType;
          this.format = format;
        }
        var _proto10 = DescriptorBlockData.prototype;
        _proto10.reset = function reset(type, visibility, capacity, accessType, viewDimension, sampleType, format) {
          this.type = type;
          this.visibility = visibility;
          this.offset = 0;
          this.capacity = capacity;
          this.accessType = accessType;
          this.viewDimension = viewDimension;
          this.sampleType = sampleType;
          this.format = format;
          this.descriptors.length = 0;
        };
        return DescriptorBlockData;
      }());
      _export("DescriptorSetLayoutData", DescriptorSetLayoutData = /*#__PURE__*/function () {
        function DescriptorSetLayoutData(slot, capacity, descriptorBlocks, uniformBlocks, bindingMap) {
          if (slot === void 0) {
            slot = 0xFFFFFFFF;
          }
          if (capacity === void 0) {
            capacity = 0;
          }
          if (descriptorBlocks === void 0) {
            descriptorBlocks = [];
          }
          if (uniformBlocks === void 0) {
            uniformBlocks = new Map();
          }
          if (bindingMap === void 0) {
            bindingMap = new Map();
          }
          this.uniformBlockCapacity = 0;
          this.samplerTextureCapacity = 0;
          this.slot = slot;
          this.capacity = capacity;
          this.descriptorBlocks = descriptorBlocks;
          this.uniformBlocks = uniformBlocks;
          this.bindingMap = bindingMap;
        }
        var _proto11 = DescriptorSetLayoutData.prototype;
        _proto11.reset = function reset(slot, capacity) {
          this.slot = slot;
          this.capacity = capacity;
          this.uniformBlockCapacity = 0;
          this.samplerTextureCapacity = 0;
          this.descriptorBlocks.length = 0;
          this.uniformBlocks.clear();
          this.bindingMap.clear();
        };
        return DescriptorSetLayoutData;
      }());
      _export("DescriptorSetData", DescriptorSetData = /*#__PURE__*/function () {
        function DescriptorSetData(descriptorSetLayoutData, descriptorSetLayout, descriptorSet) {
          if (descriptorSetLayoutData === void 0) {
            descriptorSetLayoutData = new DescriptorSetLayoutData();
          }
          if (descriptorSetLayout === void 0) {
            descriptorSetLayout = null;
          }
          if (descriptorSet === void 0) {
            descriptorSet = null;
          }
          this.descriptorSetLayoutInfo = new DescriptorSetLayoutInfo();
          this.descriptorSetLayoutData = descriptorSetLayoutData;
          this.descriptorSetLayout = descriptorSetLayout;
          this.descriptorSet = descriptorSet;
        }
        var _proto12 = DescriptorSetData.prototype;
        _proto12.reset = function reset(descriptorSetLayout, descriptorSet) {
          this.descriptorSetLayoutData.reset(0xFFFFFFFF, 0);
          resetDescriptorSetLayoutInfo(this.descriptorSetLayoutInfo);
          this.descriptorSetLayout = descriptorSetLayout;
          this.descriptorSet = descriptorSet;
        };
        return DescriptorSetData;
      }());
      _export("PipelineLayoutData", PipelineLayoutData = /*#__PURE__*/function () {
        function PipelineLayoutData() {
          this.descriptorSets = new Map();
          this.descriptorGroups = new Map();
        }
        var _proto13 = PipelineLayoutData.prototype;
        _proto13.reset = function reset() {
          this.descriptorSets.clear();
          this.descriptorGroups.clear();
        };
        _proto13.getSets = function getSets() {
          return (COCOS_RUNTIME || HTML5) && Layout.isWebGPU ? this.descriptorGroups : this.descriptorSets;
        };
        _proto13.getSet = function getSet(frequency) {
          return (COCOS_RUNTIME || HTML5) && Layout.isWebGPU ? this.descriptorGroups.get(frequency) : this.descriptorSets.get(frequency);
        };
        return PipelineLayoutData;
      }());
      _export("ShaderBindingData", ShaderBindingData = /*#__PURE__*/function () {
        function ShaderBindingData() {
          this.descriptorBindings = new Map();
        }
        var _proto14 = ShaderBindingData.prototype;
        _proto14.reset = function reset() {
          this.descriptorBindings.clear();
        };
        return ShaderBindingData;
      }());
      _export("ShaderLayoutData", ShaderLayoutData = /*#__PURE__*/function () {
        function ShaderLayoutData() {
          this.layoutData = new Map();
          this.bindingData = new Map();
        }
        var _proto15 = ShaderLayoutData.prototype;
        _proto15.reset = function reset() {
          this.layoutData.clear();
          this.bindingData.clear();
        };
        return ShaderLayoutData;
      }());
      _export("TechniqueData", TechniqueData = /*#__PURE__*/function () {
        function TechniqueData() {
          this.passes = [];
        }
        var _proto16 = TechniqueData.prototype;
        _proto16.reset = function reset() {
          this.passes.length = 0;
        };
        return TechniqueData;
      }());
      _export("EffectData", EffectData = /*#__PURE__*/function () {
        function EffectData() {
          this.techniques = new Map();
        }
        var _proto17 = EffectData.prototype;
        _proto17.reset = function reset() {
          this.techniques.clear();
        };
        return EffectData;
      }());
      _export("ShaderProgramData", ShaderProgramData = /*#__PURE__*/function () {
        function ShaderProgramData() {
          this.layout = new PipelineLayoutData();
          /*refcount*/
          this.pipelineLayout = null;
        }
        var _proto18 = ShaderProgramData.prototype;
        _proto18.reset = function reset() {
          this.layout.reset();
          this.pipelineLayout = null;
        };
        return ShaderProgramData;
      }());
      _export("RenderStageData", RenderStageData = /*#__PURE__*/function () {
        function RenderStageData() {
          this.descriptorVisibility = new Map();
        }
        var _proto19 = RenderStageData.prototype;
        _proto19.reset = function reset() {
          this.descriptorVisibility.clear();
        };
        return RenderStageData;
      }());
      _export("RenderPhaseData", RenderPhaseData = /*#__PURE__*/function () {
        function RenderPhaseData() {
          this.rootSignature = '';
          this.shaderPrograms = [];
          this.shaderIndex = new Map();
          /*refcount*/
          this.pipelineLayout = null;
        }
        var _proto20 = RenderPhaseData.prototype;
        _proto20.reset = function reset() {
          this.rootSignature = '';
          this.shaderPrograms.length = 0;
          this.shaderIndex.clear();
          this.pipelineLayout = null;
        };
        return RenderPhaseData;
      }()); //=================================================================
      // LayoutGraphData
      //=================================================================
      // PolymorphicGraph Concept
      _export("LayoutGraphDataValue", LayoutGraphDataValue = {
        RenderStage: 0,
        RenderPhase: 1
      });
      //-----------------------------------------------------------------
      // Graph Concept
      _export("LayoutGraphDataVertex", LayoutGraphDataVertex = function LayoutGraphDataVertex(id, object) {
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
      _export("LayoutGraphDataComponent", LayoutGraphDataComponent = {
        Name: 0,
        Update: 1,
        Layout: 2
      });
      //-----------------------------------------------------------------
      // LayoutGraphData Implementation
      _export("LayoutGraphData", LayoutGraphData = /*#__PURE__*/function () {
        function LayoutGraphData() {
          //-----------------------------------------------------------------
          // Graph
          /** null vertex descriptor */
          this.N = 0xFFFFFFFF;
          this.x = [];
          this._names = [];
          this._updateFrequencies = [];
          this._layouts = [];
          this.valueNames = [];
          this.attributeIndex = new Map();
          this.constantIndex = new Map();
          this.shaderLayoutIndex = new Map();
          this.effects = new Map();
          this.constantMacros = '';
        }
        var _proto21 = LayoutGraphData.prototype;
        // type edge_descriptor = ED;
        //-----------------------------------------------------------------
        // IncidenceGraph
        // type out_edge_iterator = OutEI;
        // type degree_size_type = number;
        _proto21.edge = function edge(u, v) {
          for (var _iterator6 = _createForOfIteratorHelperLoose(this.x[u].o), _step6; !(_step6 = _iterator6()).done;) {
            var oe = _step6.value;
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
          for (var _iterator7 = _createForOfIteratorHelperLoose(this.v()), _step7; !(_step7 = _iterator7()).done;) {
            var v = _step7.value;
            numEdges += this.od(v);
          }
          return numEdges;
        }
        //-----------------------------------------------------------------
        // MutableGraph
        ;
        _proto21.clear = function clear() {
          // Members
          this.valueNames.length = 0;
          this.attributeIndex.clear();
          this.constantIndex.clear();
          this.shaderLayoutIndex.clear();
          this.effects.clear();
          this.constantMacros = '';
          // ComponentGraph
          this._names.length = 0;
          this._updateFrequencies.length = 0;
          this._layouts.length = 0;
          // Graph Vertices
          this.x.length = 0;
        };
        _proto21.addVertex = function addVertex(id, object, name, update, layout, u) {
          if (u === void 0) {
            u = 0xFFFFFFFF;
          }
          var vert = new LayoutGraphDataVertex(id, object);
          var v = this.x.length;
          this.x.push(vert);
          this._names.push(name);
          this._updateFrequencies.push(update);
          this._layouts.push(layout);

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
        // skip setName, Name is constant in AddressableGraph
        ;
        _proto21.getName = function getName(v) {
          return this._names[v];
        };
        _proto21.getUpdate = function getUpdate(v) {
          return this._updateFrequencies[v];
        };
        _proto21.setUpdate = function setUpdate(v, value) {
          this._updateFrequencies[v] = value;
        };
        _proto21.getLayout = function getLayout(v) {
          return this._layouts[v];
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
            case LayoutGraphDataValue.RenderStage:
              return visitor.renderStage(vert.j);
            case LayoutGraphDataValue.RenderPhase:
              return visitor.renderPhase(vert.j);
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
          for (var _iterator8 = _createForOfIteratorHelperLoose(this.x[u].o), _step8; !(_step8 = _iterator8()).done;) {
            var oe = _step8.value;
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
        // ParentGraph
        ;
        _proto21.locateChild = function locateChild(u, name) {
          if (u === 0xFFFFFFFF) {
            for (var _iterator9 = _createForOfIteratorHelperLoose(this.x.keys()), _step9; !(_step9 = _iterator9()).done;) {
              var v = _step9.value;
              var vert = this.x[v];
              if (vert.i.length === 0 && this._names[v] === name) {
                return v;
              }
            }
            return 0xFFFFFFFF;
          }
          for (var _iterator10 = _createForOfIteratorHelperLoose(this.x[u].o), _step10; !(_step10 = _iterator10()).done;) {
            var oe = _step10.value;
            var child = oe.target;
            if (name === this._names[child]) {
              return child;
            }
          }
          return 0xFFFFFFFF;
        }
        //-----------------------------------------------------------------
        // AddressableGraph
        ;
        _proto21.locate = function locate(absPath) {
          return findRelative(this, 0xFFFFFFFF, absPath);
        };
        _proto21.locateRelative = function locateRelative(path, start) {
          if (start === void 0) {
            start = 0xFFFFFFFF;
          }
          return findRelative(this, start, path);
        };
        _proto21.path = function path(v) {
          return getPath(this, v);
        };
        return LayoutGraphData;
      }());
      _export("LayoutGraphObjectPool", LayoutGraphObjectPool = /*#__PURE__*/function () {
        function LayoutGraphObjectPool(renderCommon) {
          this.renderCommon = void 0;
          this.l = createPool(Layout);
          this.d = createPool(Descriptor);
          this.db = createPool(DescriptorBlock);
          this.dbf = createPool(DescriptorBlockFlattened);
          this.dbi = createPool(DescriptorBlockIndex);
          this.dgbi = createPool(DescriptorGroupBlockIndex);
          this.dd = createPool(DescriptorDB);
          this.rp = createPool(RenderPhase);
          this.lg = createPool(LayoutGraph);
          this.ud = createPool(UniformData);
          this.ubd = createPool(UniformBlockData);
          this.dd1 = createPool(DescriptorData);
          this.dbd = createPool(DescriptorBlockData);
          this.dsld = createPool(DescriptorSetLayoutData);
          this.dsd = createPool(DescriptorSetData);
          this.pld = createPool(PipelineLayoutData);
          this.sbd = createPool(ShaderBindingData);
          this.sld = createPool(ShaderLayoutData);
          this.td = createPool(TechniqueData);
          this.ed = createPool(EffectData);
          this.spd = createPool(ShaderProgramData);
          this.rsd = createPool(RenderStageData);
          this.rpd = createPool(RenderPhaseData);
          this.lgd = createPool(LayoutGraphData);
          this.renderCommon = renderCommon;
        }
        var _proto22 = LayoutGraphObjectPool.prototype;
        _proto22.reset = function reset() {
          this.l.reset(); // Layout
          this.d.reset(); // Descriptor
          this.db.reset(); // DescriptorBlock
          this.dbf.reset(); // DescriptorBlockFlattened
          this.dbi.reset(); // DescriptorBlockIndex
          this.dgbi.reset(); // DescriptorGroupBlockIndex
          this.dd.reset(); // DescriptorDB
          this.rp.reset(); // RenderPhase
          this.lg.reset(); // LayoutGraph
          this.ud.reset(); // UniformData
          this.ubd.reset(); // UniformBlockData
          this.dd1.reset(); // DescriptorData
          this.dbd.reset(); // DescriptorBlockData
          this.dsld.reset(); // DescriptorSetLayoutData
          this.dsd.reset(); // DescriptorSetData
          this.pld.reset(); // PipelineLayoutData
          this.sbd.reset(); // ShaderBindingData
          this.sld.reset(); // ShaderLayoutData
          this.td.reset(); // TechniqueData
          this.ed.reset(); // EffectData
          this.spd.reset(); // ShaderProgramData
          this.rsd.reset(); // RenderStageData
          this.rpd.reset(); // RenderPhaseData
          this.lgd.reset(); // LayoutGraphData
        };
        _proto22.createLayout = function createLayout() {
          var v = this.l.add(); // Layout
          return v;
        };
        _proto22.createDescriptor = function createDescriptor(type) {
          if (type === void 0) {
            type = Type.UNKNOWN;
          }
          var v = this.d.add(); // Descriptor
          v.reset(type);
          return v;
        };
        _proto22.createDescriptorBlock = function createDescriptorBlock() {
          var v = this.db.add(); // DescriptorBlock
          v.reset();
          return v;
        };
        _proto22.createDescriptorBlockFlattened = function createDescriptorBlockFlattened() {
          var v = this.dbf.add(); // DescriptorBlockFlattened
          v.reset();
          return v;
        };
        _proto22.createDescriptorBlockIndex = function createDescriptorBlockIndex(updateFrequency, parameterType, descriptorType, visibility) {
          if (updateFrequency === void 0) {
            updateFrequency = UpdateFrequency.PER_INSTANCE;
          }
          if (parameterType === void 0) {
            parameterType = ParameterType.CONSTANTS;
          }
          if (descriptorType === void 0) {
            descriptorType = DescriptorTypeOrder.UNIFORM_BUFFER;
          }
          if (visibility === void 0) {
            visibility = ShaderStageFlagBit.NONE;
          }
          var v = this.dbi.add(); // DescriptorBlockIndex
          v.updateFrequency = updateFrequency;
          v.parameterType = parameterType;
          v.descriptorType = descriptorType;
          v.visibility = visibility;
          return v;
        };
        _proto22.createDescriptorGroupBlockIndex = function createDescriptorGroupBlockIndex(updateFrequency, parameterType, descriptorType, visibility, accessType, viewDimension, sampleType, format) {
          if (updateFrequency === void 0) {
            updateFrequency = UpdateFrequency.PER_INSTANCE;
          }
          if (parameterType === void 0) {
            parameterType = ParameterType.CONSTANTS;
          }
          if (descriptorType === void 0) {
            descriptorType = DescriptorTypeOrder.UNIFORM_BUFFER;
          }
          if (visibility === void 0) {
            visibility = ShaderStageFlagBit.NONE;
          }
          if (accessType === void 0) {
            accessType = MemoryAccessBit.READ_ONLY;
          }
          if (viewDimension === void 0) {
            viewDimension = ViewDimension.UNKNOWN;
          }
          if (sampleType === void 0) {
            sampleType = SampleType.FLOAT;
          }
          if (format === void 0) {
            format = Format.UNKNOWN;
          }
          var v = this.dgbi.add(); // DescriptorGroupBlockIndex
          v.updateFrequency = updateFrequency;
          v.parameterType = parameterType;
          v.descriptorType = descriptorType;
          v.visibility = visibility;
          v.accessType = accessType;
          v.viewDimension = viewDimension;
          v.sampleType = sampleType;
          v.format = format;
          return v;
        };
        _proto22.createDescriptorDB = function createDescriptorDB() {
          var v = this.dd.add(); // DescriptorDB
          v.reset();
          return v;
        };
        _proto22.createRenderPhase = function createRenderPhase() {
          var v = this.rp.add(); // RenderPhase
          v.reset();
          return v;
        };
        _proto22.createLayoutGraph = function createLayoutGraph() {
          var v = this.lg.add(); // LayoutGraph
          v.clear();
          return v;
        };
        _proto22.createUniformData = function createUniformData(uniformID, uniformType, offset) {
          if (uniformID === void 0) {
            uniformID = 0xFFFFFFFF;
          }
          if (uniformType === void 0) {
            uniformType = Type.UNKNOWN;
          }
          if (offset === void 0) {
            offset = 0;
          }
          var v = this.ud.add(); // UniformData
          v.reset(uniformID, uniformType, offset);
          return v;
        };
        _proto22.createUniformBlockData = function createUniformBlockData() {
          var v = this.ubd.add(); // UniformBlockData
          v.reset();
          return v;
        };
        _proto22.createDescriptorData = function createDescriptorData(descriptorID, type, count) {
          if (descriptorID === void 0) {
            descriptorID = 0;
          }
          if (type === void 0) {
            type = Type.UNKNOWN;
          }
          if (count === void 0) {
            count = 1;
          }
          var v = this.dd1.add(); // DescriptorData
          v.reset(descriptorID, type, count);
          return v;
        };
        _proto22.createDescriptorBlockData = function createDescriptorBlockData(type, visibility, capacity, accessType, viewDimension, sampleType, format) {
          if (type === void 0) {
            type = DescriptorTypeOrder.UNIFORM_BUFFER;
          }
          if (visibility === void 0) {
            visibility = ShaderStageFlagBit.NONE;
          }
          if (capacity === void 0) {
            capacity = 0;
          }
          if (accessType === void 0) {
            accessType = MemoryAccessBit.READ_ONLY;
          }
          if (viewDimension === void 0) {
            viewDimension = ViewDimension.UNKNOWN;
          }
          if (sampleType === void 0) {
            sampleType = SampleType.FLOAT;
          }
          if (format === void 0) {
            format = Format.UNKNOWN;
          }
          var v = this.dbd.add(); // DescriptorBlockData
          v.reset(type, visibility, capacity, accessType, viewDimension, sampleType, format);
          return v;
        };
        _proto22.createDescriptorSetLayoutData = function createDescriptorSetLayoutData(slot, capacity) {
          if (slot === void 0) {
            slot = 0xFFFFFFFF;
          }
          if (capacity === void 0) {
            capacity = 0;
          }
          var v = this.dsld.add(); // DescriptorSetLayoutData
          v.reset(slot, capacity);
          return v;
        };
        _proto22.createDescriptorSetData = function createDescriptorSetData(descriptorSetLayout, descriptorSet) {
          if (descriptorSetLayout === void 0) {
            descriptorSetLayout = null;
          }
          if (descriptorSet === void 0) {
            descriptorSet = null;
          }
          var v = this.dsd.add(); // DescriptorSetData
          v.reset(descriptorSetLayout, descriptorSet);
          return v;
        };
        _proto22.createPipelineLayoutData = function createPipelineLayoutData() {
          var v = this.pld.add(); // PipelineLayoutData
          v.reset();
          return v;
        };
        _proto22.createShaderBindingData = function createShaderBindingData() {
          var v = this.sbd.add(); // ShaderBindingData
          v.reset();
          return v;
        };
        _proto22.createShaderLayoutData = function createShaderLayoutData() {
          var v = this.sld.add(); // ShaderLayoutData
          v.reset();
          return v;
        };
        _proto22.createTechniqueData = function createTechniqueData() {
          var v = this.td.add(); // TechniqueData
          v.reset();
          return v;
        };
        _proto22.createEffectData = function createEffectData() {
          var v = this.ed.add(); // EffectData
          v.reset();
          return v;
        };
        _proto22.createShaderProgramData = function createShaderProgramData() {
          var v = this.spd.add(); // ShaderProgramData
          v.reset();
          return v;
        };
        _proto22.createRenderStageData = function createRenderStageData() {
          var v = this.rsd.add(); // RenderStageData
          v.reset();
          return v;
        };
        _proto22.createRenderPhaseData = function createRenderPhaseData() {
          var v = this.rpd.add(); // RenderPhaseData
          v.reset();
          return v;
        };
        _proto22.createLayoutGraphData = function createLayoutGraphData() {
          var v = this.lgd.add(); // LayoutGraphData
          v.clear();
          return v;
        };
        return LayoutGraphObjectPool;
      }());
    }
  };
});