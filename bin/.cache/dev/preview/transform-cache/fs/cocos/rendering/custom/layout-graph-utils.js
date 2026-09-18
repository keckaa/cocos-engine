System.register("q-bundled:///fs/cocos/rendering/custom/layout-graph-utils.js", ["../../../../virtual/internal%253Aconstants.js", "../../core/index.js", "../../gfx/index.js", "../define.js", "./layout-graph.js", "./types.js"], function (_export, _context) {
  "use strict";

  var COCOS_RUNTIME, HTML5, assert, error, warn, API, DescriptorSetInfo, DescriptorSetLayoutBinding, DescriptorSetLayoutInfo, DescriptorType, Feature, Format, FormatFeatureBit, GetTypeSize, MemoryAccessBit, PipelineLayoutInfo, SampleType, Type, UniformBlock, ViewDimension, UBOForwardLightEnum, UBOSkinning, DescriptorBlockData, DescriptorData, DescriptorSetLayoutData, DescriptorTypeOrder, Layout, LayoutGraphDataValue, LayoutType, ParameterType, UpdateFrequency, INVALID_ID, ENABLE_SUBPASS, DEFAULT_UNIFORM_COUNTS, DYNAMIC_UNIFORM_BLOCK, _emptyDescriptorSetLayout, _emptyPipelineLayout;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
  function _createForOfIteratorHelperLoose(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (it) return (it = it.call(o)).next.bind(it); if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; return function () { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
  function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
  function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; } /****************************************************************************
                                                                                                                                                                                       Copyright (c) 2021-2023 Xiamen Yaji Software Co., Ltd.
                                                                                                                                                                                      
                                                                                                                                                                                       http://www.cocos.com
                                                                                                                                                                                      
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
                                                                                                                                                                                      ****************************************************************************/ /* eslint-disable max-len */
  // get DescriptorType from DescriptorTypeOrder
  function getGfxDescriptorType(type) {
    switch (type) {
      case DescriptorTypeOrder.UNIFORM_BUFFER:
        return DescriptorType.UNIFORM_BUFFER;
      case DescriptorTypeOrder.DYNAMIC_UNIFORM_BUFFER:
        return DescriptorType.DYNAMIC_UNIFORM_BUFFER;
      case DescriptorTypeOrder.SAMPLER_TEXTURE:
        return DescriptorType.SAMPLER_TEXTURE;
      case DescriptorTypeOrder.SAMPLER:
        return DescriptorType.SAMPLER;
      case DescriptorTypeOrder.TEXTURE:
        return DescriptorType.TEXTURE;
      case DescriptorTypeOrder.STORAGE_BUFFER:
        return DescriptorType.STORAGE_BUFFER;
      case DescriptorTypeOrder.DYNAMIC_STORAGE_BUFFER:
        return DescriptorType.DYNAMIC_STORAGE_BUFFER;
      case DescriptorTypeOrder.STORAGE_IMAGE:
        return DescriptorType.STORAGE_IMAGE;
      case DescriptorTypeOrder.INPUT_ATTACHMENT:
        return DescriptorType.INPUT_ATTACHMENT;
      default:
        error('DescriptorType not found');
        return DescriptorType.INPUT_ATTACHMENT;
    }
  }

  // get DescriptorTypeOrder from DescriptorType
  function getDescriptorTypeOrder(type) {
    switch (type) {
      case DescriptorType.UNIFORM_BUFFER:
        return DescriptorTypeOrder.UNIFORM_BUFFER;
      case DescriptorType.DYNAMIC_UNIFORM_BUFFER:
        return DescriptorTypeOrder.DYNAMIC_UNIFORM_BUFFER;
      case DescriptorType.SAMPLER_TEXTURE:
        return DescriptorTypeOrder.SAMPLER_TEXTURE;
      case DescriptorType.SAMPLER:
        return DescriptorTypeOrder.SAMPLER;
      case DescriptorType.TEXTURE:
        return DescriptorTypeOrder.TEXTURE;
      case DescriptorType.STORAGE_BUFFER:
        return DescriptorTypeOrder.STORAGE_BUFFER;
      case DescriptorType.DYNAMIC_STORAGE_BUFFER:
        return DescriptorTypeOrder.DYNAMIC_STORAGE_BUFFER;
      case DescriptorType.STORAGE_IMAGE:
        return DescriptorTypeOrder.STORAGE_IMAGE;
      case DescriptorType.INPUT_ATTACHMENT:
        return DescriptorTypeOrder.INPUT_ATTACHMENT;
      case DescriptorType.UNKNOWN:
      default:
        error('DescriptorTypeOrder not found');
        return DescriptorTypeOrder.INPUT_ATTACHMENT;
    }
  }

  // find passID using name
  function getCustomPassID(lg, name) {
    return lg.locateChild(lg.N, name || 'default');
  }

  // find subpassID using name
  function getCustomSubpassID(lg, passID, name) {
    return lg.locateChild(passID, name);
  }

  // find phaseID using subpassOrPassID and phase name
  function getCustomPhaseID(lg, subpassOrPassID, name) {
    if (name === undefined) {
      return lg.locateChild(subpassOrPassID, 'default');
    }
    if (typeof name === 'number') {
      return lg.locateChild(subpassOrPassID, name.toString());
    }
    return lg.locateChild(subpassOrPassID, name);
  }
  function getUniformBlockSize(blockMembers) {
    var prevSize = 0;
    for (var _iterator = _createForOfIteratorHelperLoose(blockMembers), _step; !(_step = _iterator()).done;) {
      var m = _step.value;
      if (m.count) {
        prevSize += GetTypeSize(m.type) * m.count;
        continue;
      }
      var iter = DEFAULT_UNIFORM_COUNTS.get(m.name);
      if (iter !== undefined) {
        prevSize += GetTypeSize(m.type) * iter;
        continue;
      }
      if (m.name === 'cc_joints') {
        var sz = GetTypeSize(m.type) * UBOSkinning.LAYOUT.members[0].count;
        assert(sz !== UBOSkinning.SIZE);
        prevSize += sz;
        continue;
      }
      error("Invalid uniform count: " + m.name);
    }
    assert(!!prevSize);
    return prevSize;
  }

  // sort descriptorBlocks using DescriptorBlockIndex
  function sortDescriptorBlocks(lhs, rhs) {
    var lhsIndex = JSON.parse(lhs[0]);
    var rhsIndex = JSON.parse(rhs[0]);
    var lhsValue = lhsIndex.updateFrequency * 10000 + lhsIndex.parameterType * 1000 + lhsIndex.descriptorType * 100 + lhsIndex.visibility;
    var rhsValue = rhsIndex.updateFrequency * 10000 + rhsIndex.parameterType * 1000 + rhsIndex.descriptorType * 100 + rhsIndex.visibility;
    return lhsValue - rhsValue;
  }
  function sortDescriptorGroupBlocks(lhs, rhs) {
    var lhsIndex = JSON.parse(lhs[0]);
    var rhsIndex = JSON.parse(rhs[0]);
    var lhsValue = lhsIndex.updateFrequency * 1000000000 + lhsIndex.parameterType * 100000000 + lhsIndex.descriptorType * 10000000 + lhsIndex.visibility * 1000000 + lhsIndex.accessType * 100000 + lhsIndex.viewDimension * 10000 + lhsIndex.sampleType * 1000 + lhsIndex.format;
    var rhsValue = rhsIndex.updateFrequency * 1000000000 + rhsIndex.parameterType * 100000000 + rhsIndex.descriptorType * 10000000 + rhsIndex.visibility * 1000000 + rhsIndex.accessType * 100000 + rhsIndex.viewDimension * 10000 + rhsIndex.sampleType * 1000 + rhsIndex.format;
    return lhsValue - rhsValue;
  }

  // get descriptor nameID from name
  function getOrCreateDescriptorID(lg, name) {
    var nameID = lg.attributeIndex.get(name);
    if (nameID === undefined) {
      var newID = lg.valueNames.length;
      lg.attributeIndex.set(name, newID);
      lg.valueNames.push(name);
      return newID;
    }
    return nameID;
  }
  function createDescriptorInfo(layoutData, info) {
    info.bindings.length = 0;
    for (var i = 0; i < layoutData.descriptorBlocks.length; ++i) {
      var block = layoutData.descriptorBlocks[i];
      var slot = block.offset;
      for (var j = 0; j < block.descriptors.length; ++j) {
        var d = block.descriptors[j];
        var binding = new DescriptorSetLayoutBinding();
        binding.binding = slot;
        binding.descriptorType = getGfxDescriptorType(block.type);
        binding.count = d.count;
        binding.stageFlags = block.visibility;
        binding.access = block.accessType;
        binding.viewDimension = block.viewDimension;
        binding.sampleType = block.sampleType;
        binding.format = block.format;
        binding.immutableSamplers = [];
        info.bindings.push(binding);
        slot += d.count;
      }
    }
  }
  function createDescriptorSetLayout(device, layoutData) {
    var info = new DescriptorSetLayoutInfo();
    createDescriptorInfo(layoutData, info);
    if (device) {
      return device.createDescriptorSetLayout(info);
    } else {
      return null;
    }
  }
  function createGfxDescriptorSetsAndPipelines(device, g) {
    for (var i = 0; i < g._layouts.length; ++i) {
      var ppl = g.getLayout(i);
      var sets = ppl.getSets();
      sets.forEach(function (value, key) {
        var level = value;
        var layoutData = level.descriptorSetLayoutData;
        if (device) {
          var layout = createDescriptorSetLayout(device, layoutData);
          if (layout) {
            level.descriptorSetLayout = layout;
            level.descriptorSet = device.createDescriptorSet(new DescriptorSetInfo(layout));
          }
        } else {
          createDescriptorInfo(layoutData, level.descriptorSetLayoutInfo);
        }
      });
    }
  }

  // lookup DescriptorBlockData from Map
  function getDescriptorBlockData(map, index) {
    var key = JSON.stringify(index);
    var block = map.get(key);
    if (block) {
      return block;
    }
    var newBlock = new DescriptorBlockData(index.descriptorType, index.visibility, 0);
    map.set(key, newBlock);
    return newBlock;
  }
  function getDescriptorGroupBlockData(map, index) {
    var key = JSON.stringify(index);
    var block = map.get(key);
    if (block) {
      return block;
    }
    var newBlock = new DescriptorBlockData(index.descriptorType, index.visibility, 0, index.accessType, index.viewDimension, index.sampleType, index.format);
    map.set(key, newBlock);
    return newBlock;
  }
  function getViewDimension(type) {
    switch (type) {
      case Type.SAMPLER1D:
      case Type.TEXTURE1D:
      case Type.IMAGE1D:
        return ViewDimension.TEX1D;
      case Type.SAMPLER2D:
      case Type.TEXTURE2D:
      case Type.IMAGE2D:
        return ViewDimension.TEX2D;
      case Type.SAMPLER2D_ARRAY:
      case Type.TEXTURE2D_ARRAY:
      case Type.IMAGE2D_ARRAY:
        return ViewDimension.TEX2D_ARRAY;
      case Type.SAMPLER_CUBE:
      case Type.TEXTURE_CUBE:
      case Type.IMAGE_CUBE:
        return ViewDimension.TEXCUBE;
      case Type.SAMPLER3D:
      case Type.TEXTURE3D:
      case Type.IMAGE3D:
        return ViewDimension.TEX3D;
      default:
        return ViewDimension.UNKNOWN;
    }
  }

  // make DescriptorSetLayoutData from effect directly
  function makeDescriptorSetLayoutData(lg, rate, set, descriptors) {
    var map = new Map();
    var uniformBlocks = new Map();
    for (var i = 0; i < descriptors.blocks.length; i++) {
      var cb = descriptors.blocks[i];
      var block = (COCOS_RUNTIME || HTML5) && Layout.isWebGPU ? getDescriptorGroupBlockData(map, {
        updateFrequency: rate,
        parameterType: ParameterType.TABLE,
        descriptorType: DescriptorTypeOrder.UNIFORM_BUFFER,
        visibility: cb.stageFlags,
        accessType: MemoryAccessBit.READ_ONLY,
        viewDimension: ViewDimension.BUFFER,
        sampleType: SampleType.FLOAT,
        format: Format.UNKNOWN
      }) : getDescriptorBlockData(map, {
        updateFrequency: rate,
        parameterType: ParameterType.TABLE,
        descriptorType: DescriptorTypeOrder.UNIFORM_BUFFER,
        visibility: cb.stageFlags
      });
      var nameID = getOrCreateDescriptorID(lg, cb.name);
      block.descriptors.push(new DescriptorData(nameID, Type.UNKNOWN, 1));
      // add uniform buffer
      uniformBlocks.set(nameID, new UniformBlock(set, 0xFFFFFFFF, cb.name, cb.members, 1));
    }
    for (var _i = 0; _i < descriptors.samplerTextures.length; _i++) {
      var samplerTexture = descriptors.samplerTextures[_i];
      var _block = (COCOS_RUNTIME || HTML5) && Layout.isWebGPU ? getDescriptorGroupBlockData(map, {
        updateFrequency: rate,
        parameterType: ParameterType.TABLE,
        descriptorType: DescriptorTypeOrder.SAMPLER_TEXTURE,
        visibility: samplerTexture.stageFlags,
        accessType: MemoryAccessBit.READ_ONLY,
        viewDimension: getViewDimension(samplerTexture.type),
        sampleType: samplerTexture.sampleType,
        format: Format.UNKNOWN
      }) : getDescriptorBlockData(map, {
        updateFrequency: rate,
        parameterType: ParameterType.TABLE,
        descriptorType: DescriptorTypeOrder.SAMPLER_TEXTURE,
        visibility: samplerTexture.stageFlags
      });
      var _nameID = getOrCreateDescriptorID(lg, samplerTexture.name);
      _block.descriptors.push(new DescriptorData(_nameID, samplerTexture.type, samplerTexture.count));
    }
    for (var _i2 = 0; _i2 < descriptors.samplers.length; _i2++) {
      var sampler = descriptors.samplers[_i2];
      var _block2 = (COCOS_RUNTIME || HTML5) && Layout.isWebGPU ? getDescriptorGroupBlockData(map, {
        updateFrequency: rate,
        parameterType: ParameterType.TABLE,
        descriptorType: DescriptorTypeOrder.SAMPLER,
        visibility: sampler.stageFlags,
        accessType: MemoryAccessBit.READ_ONLY,
        viewDimension: ViewDimension.UNKNOWN,
        sampleType: SampleType.FLOAT,
        format: Format.UNKNOWN
      }) : getDescriptorBlockData(map, {
        updateFrequency: rate,
        parameterType: ParameterType.TABLE,
        descriptorType: DescriptorTypeOrder.SAMPLER,
        visibility: sampler.stageFlags
      });
      var _nameID2 = getOrCreateDescriptorID(lg, sampler.name);
      _block2.descriptors.push(new DescriptorData(_nameID2, Type.SAMPLER, sampler.count));
    }
    for (var _i3 = 0; _i3 < descriptors.textures.length; _i3++) {
      var texture = descriptors.textures[_i3];
      var _block3 = (COCOS_RUNTIME || HTML5) && Layout.isWebGPU ? getDescriptorGroupBlockData(map, {
        updateFrequency: rate,
        parameterType: ParameterType.TABLE,
        descriptorType: DescriptorTypeOrder.TEXTURE,
        visibility: texture.stageFlags,
        accessType: MemoryAccessBit.READ_ONLY,
        viewDimension: getViewDimension(texture.type),
        sampleType: texture.sampleType,
        format: Format.UNKNOWN
      }) : getDescriptorBlockData(map, {
        updateFrequency: rate,
        parameterType: ParameterType.TABLE,
        descriptorType: DescriptorTypeOrder.TEXTURE,
        visibility: texture.stageFlags
      });
      var _nameID3 = getOrCreateDescriptorID(lg, texture.name);
      _block3.descriptors.push(new DescriptorData(_nameID3, texture.type, texture.count));
    }
    for (var _i4 = 0; _i4 < descriptors.buffers.length; _i4++) {
      var buffer = descriptors.buffers[_i4];
      var _block4 = (COCOS_RUNTIME || HTML5) && Layout.isWebGPU ? getDescriptorGroupBlockData(map, {
        updateFrequency: rate,
        parameterType: ParameterType.TABLE,
        descriptorType: DescriptorTypeOrder.STORAGE_BUFFER,
        visibility: buffer.stageFlags,
        accessType: MemoryAccessBit.READ_ONLY,
        viewDimension: ViewDimension.BUFFER,
        sampleType: SampleType.FLOAT,
        format: Format.UNKNOWN
      }) : getDescriptorBlockData(map, {
        updateFrequency: rate,
        parameterType: ParameterType.TABLE,
        descriptorType: DescriptorTypeOrder.STORAGE_BUFFER,
        visibility: buffer.stageFlags
      });
      var _nameID4 = getOrCreateDescriptorID(lg, buffer.name);
      _block4.descriptors.push(new DescriptorData(_nameID4, Type.UNKNOWN, 1));
    }
    for (var _i5 = 0; _i5 < descriptors.images.length; _i5++) {
      var image = descriptors.images[_i5];
      var _block5 = (COCOS_RUNTIME || HTML5) && Layout.isWebGPU ? getDescriptorGroupBlockData(map, {
        updateFrequency: rate,
        parameterType: ParameterType.TABLE,
        descriptorType: DescriptorTypeOrder.STORAGE_IMAGE,
        visibility: image.stageFlags,
        accessType: MemoryAccessBit.READ_ONLY,
        viewDimension: getViewDimension(image.type),
        sampleType: SampleType.FLOAT,
        format: Format.UNKNOWN // TODO(zhouzhenglong): Add storage image format
      }) : getDescriptorBlockData(map, {
        updateFrequency: rate,
        parameterType: ParameterType.TABLE,
        descriptorType: DescriptorTypeOrder.STORAGE_IMAGE,
        visibility: image.stageFlags
      });
      var _nameID5 = getOrCreateDescriptorID(lg, image.name);
      _block5.descriptors.push(new DescriptorData(_nameID5, image.type, image.count));
    }
    for (var _i6 = 0; _i6 < descriptors.subpassInputs.length; _i6++) {
      var subpassInput = descriptors.subpassInputs[_i6];
      var _block6 = (COCOS_RUNTIME || HTML5) && Layout.isWebGPU ? getDescriptorGroupBlockData(map, {
        updateFrequency: rate,
        parameterType: ParameterType.TABLE,
        descriptorType: DescriptorTypeOrder.INPUT_ATTACHMENT,
        visibility: subpassInput.stageFlags,
        accessType: MemoryAccessBit.READ_ONLY,
        viewDimension: ViewDimension.TEX2D,
        sampleType: SampleType.FLOAT,
        format: Format.UNKNOWN
      }) : getDescriptorBlockData(map, {
        updateFrequency: rate,
        parameterType: ParameterType.TABLE,
        descriptorType: DescriptorTypeOrder.INPUT_ATTACHMENT,
        visibility: subpassInput.stageFlags
      });
      var _nameID6 = getOrCreateDescriptorID(lg, subpassInput.name);
      _block6.descriptors.push(new DescriptorData(_nameID6, Type.UNKNOWN, subpassInput.count));
    }

    // sort blocks
    var flattenedBlocks = (COCOS_RUNTIME || HTML5) && Layout.isWebGPU ? Array.from(map).sort(sortDescriptorGroupBlocks) : Array.from(map).sort(sortDescriptorBlocks);
    var data = new DescriptorSetLayoutData(set, 0);
    // calculate bindings
    var capacity = 0;
    for (var _iterator2 = _createForOfIteratorHelperLoose(flattenedBlocks), _step2; !(_step2 = _iterator2()).done;) {
      var _step2$value = _step2.value,
        key = _step2$value[0],
        _block7 = _step2$value[1];
      var index = JSON.parse(key);
      _block7.offset = capacity;
      for (var _iterator3 = _createForOfIteratorHelperLoose(_block7.descriptors), _step3; !(_step3 = _iterator3()).done;) {
        var d = _step3.value;
        if (index.descriptorType === DescriptorTypeOrder.UNIFORM_BUFFER) {
          // update uniform buffer binding
          var ub = uniformBlocks.get(d.descriptorID);
          if (!ub) {
            error("Uniform block not found for " + d.descriptorID);
            continue;
          }
          assert(ub.binding === 0xFFFFFFFF);
          ub.binding = _block7.capacity;
          // add uniform buffer to output
          data.uniformBlocks.set(d.descriptorID, ub);
        }
        // update block capacity
        var binding = data.bindingMap.get(d.descriptorID);
        if (binding !== undefined) {
          error("Duplicated descriptor " + d.descriptorID);
        }
        data.bindingMap.set(d.descriptorID, _block7.offset + _block7.capacity);
        _block7.capacity += d.count;
      }
      // increate total capacity
      capacity += _block7.capacity;
      data.capacity += _block7.capacity;
      if (index.descriptorType === DescriptorTypeOrder.UNIFORM_BUFFER || index.descriptorType === DescriptorTypeOrder.DYNAMIC_UNIFORM_BUFFER) {
        data.uniformBlockCapacity += _block7.capacity;
      } else if (index.descriptorType === DescriptorTypeOrder.SAMPLER_TEXTURE) {
        data.samplerTextureCapacity += _block7.capacity;
      }
      data.descriptorBlocks.push(_block7);
    }
    return data;
  }

  // fill DescriptorSetLayoutInfo from DescriptorSetLayoutData
  function initializeDescriptorSetLayoutInfo(layoutData, info) {
    info.bindings.length = 0;
    for (var i = 0; i < layoutData.descriptorBlocks.length; ++i) {
      var block = layoutData.descriptorBlocks[i];
      var slot = block.offset;
      for (var j = 0; j < block.descriptors.length; ++j) {
        var d = block.descriptors[j];
        var binding = new DescriptorSetLayoutBinding();
        binding.binding = slot;
        binding.descriptorType = getGfxDescriptorType(block.type);
        binding.count = d.count;
        binding.stageFlags = block.visibility;
        binding.access = block.accessType;
        binding.viewDimension = block.viewDimension;
        binding.sampleType = block.sampleType;
        binding.format = block.format;
        binding.immutableSamplers = [];
        info.bindings.push(binding);
        slot += d.count;
      }
    }
  }
  function populatePipelineLayoutInfo(layout, rate, info) {
    var set = layout.getSet(rate);
    if (set && set.descriptorSetLayout) {
      info.setLayouts.push(set.descriptorSetLayout);
    } else {
      info.setLayouts.push(_emptyDescriptorSetLayout);
    }
  }
  function generateConstantMacros(device, constantMacros) {
    constantMacros = "\n  #define CC_DEVICE_SUPPORT_FLOAT_TEXTURE " + (device.getFormatFeatures(Format.RGBA32F) & (FormatFeatureBit.RENDER_TARGET | FormatFeatureBit.SAMPLED_TEXTURE) ? '1' : '0') + "\n  #define CC_DEVICE_MAX_VERTEX_UNIFORM_VECTORS " + device.capabilities.maxVertexUniformVectors + "\n  #define CC_DEVICE_MAX_FRAGMENT_UNIFORM_VECTORS " + device.capabilities.maxFragmentUniformVectors + "\n  #define CC_DEVICE_CAN_BENEFIT_FROM_INPUT_ATTACHMENT " + (device.hasFeature(Feature.INPUT_ATTACHMENT_BENEFIT) ? '1' : '0') + "\n  #define CC_PLATFORM_ANDROID_AND_WEBGL 0\n  #define CC_ENABLE_WEBGL_HIGHP_STRUCT_VALUES 0\n  #define CC_JOINT_UNIFORM_CAPACITY " + UBOSkinning.JOINT_UNIFORM_CAPACITY;
  }

  // initialize layout graph module
  function initializeLayoutGraphData(device, lg) {
    Layout.type = device.gfxAPI === API.WEBGPU ? LayoutType.WEBGPU : LayoutType.VULKAN;
    Layout.isWebGPU = device.gfxAPI === API.WEBGPU;
    // create descriptor sets
    _emptyDescriptorSetLayout = device.createDescriptorSetLayout(new DescriptorSetLayoutInfo());
    _emptyPipelineLayout = device.createPipelineLayout(new PipelineLayoutInfo());
    for (var _iterator4 = _createForOfIteratorHelperLoose(lg.v()), _step4; !(_step4 = _iterator4()).done;) {
      var v = _step4.value;
      var layoutData = lg.getLayout(v);
      var sets = layoutData.getSets();
      for (var _iterator6 = _createForOfIteratorHelperLoose(sets), _step6; !(_step6 = _iterator6()).done;) {
        var _step6$value = _step6.value,
          _ = _step6$value[0],
          set = _step6$value[1];
        if (set.descriptorSetLayout !== null) {
          warn('descriptor set layout already initialized. It will be overwritten');
        }
        initializeDescriptorSetLayoutInfo(set.descriptorSetLayoutData, set.descriptorSetLayoutInfo);
        set.descriptorSetLayout = device.createDescriptorSetLayout(set.descriptorSetLayoutInfo);
      }
    }
    // create pipeline layouts
    for (var _iterator5 = _createForOfIteratorHelperLoose(lg.v()), _step5; !(_step5 = _iterator5()).done;) {
      var _v = _step5.value;
      if (!lg.h(LayoutGraphDataValue.RenderPhase, _v)) {
        continue;
      }
      var subpassOrPassID = lg.getParent(_v);
      var phaseID = _v;
      var passLayout = lg.getLayout(subpassOrPassID);
      var phaseLayout = lg.getLayout(phaseID);
      var info = new PipelineLayoutInfo();
      populatePipelineLayoutInfo(passLayout, UpdateFrequency.PER_PASS, info);
      populatePipelineLayoutInfo(phaseLayout, UpdateFrequency.PER_PHASE, info);
      populatePipelineLayoutInfo(phaseLayout, UpdateFrequency.PER_BATCH, info);
      populatePipelineLayoutInfo(phaseLayout, UpdateFrequency.PER_INSTANCE, info);
      var phase = lg.j(phaseID);
      phase.pipelineLayout = device.createPipelineLayout(info);
    }
  }

  // terminate layout graph module
  function terminateLayoutGraphData(lg) {
    for (var _iterator7 = _createForOfIteratorHelperLoose(lg.v()), _step7; !(_step7 = _iterator7()).done;) {
      var v = _step7.value;
      var layoutData = lg.getLayout(v);
      var sets = layoutData.getSets();
      for (var _iterator8 = _createForOfIteratorHelperLoose(sets), _step8; !(_step8 = _iterator8()).done;) {
        var _step8$value = _step8.value,
          _ = _step8$value[0],
          set = _step8$value[1];
        if (set.descriptorSetLayout !== null) {
          set.descriptorSetLayout.destroy();
        }
      }
    }
    _emptyPipelineLayout.destroy();
    _emptyDescriptorSetLayout.destroy();
  }

  // get empty descriptor set layout
  function getEmptyDescriptorSetLayout() {
    return _emptyDescriptorSetLayout;
  }

  // get empty pipeline layout
  function getEmptyPipelineLayout() {
    return _emptyPipelineLayout;
  }

  // get descriptor set from LayoutGraphData (not from ProgramData)
  function getOrCreateDescriptorSetLayout(lg, subpassOrPassID, phaseID, rate) {
    if (rate < UpdateFrequency.PER_PASS) {
      var phaseData = lg.getLayout(phaseID);
      var _data = phaseData.getSet(rate);
      if (_data) {
        if (!_data.descriptorSetLayout) {
          error('descriptor set layout not initialized');
          return _emptyDescriptorSetLayout;
        }
        return _data.descriptorSetLayout;
      }
      return _emptyDescriptorSetLayout;
    }
    assert(rate === UpdateFrequency.PER_PASS);
    assert(subpassOrPassID === lg.getParent(phaseID));
    var passData = lg.getLayout(subpassOrPassID);
    var data = passData.getSet(rate);
    if (data) {
      if (!data.descriptorSetLayout) {
        error('descriptor set layout not initialized');
        return _emptyDescriptorSetLayout;
      }
      return data.descriptorSetLayout;
    }
    return _emptyDescriptorSetLayout;
  }

  // getDescriptorSetLayout from LayoutGraphData
  function getDescriptorSetLayout(lg, subpassOrPassID, phaseID, rate) {
    if (rate < UpdateFrequency.PER_PASS) {
      var phaseData = lg.getLayout(phaseID);
      var _data2 = phaseData.getSet(rate);
      if (_data2) {
        if (!_data2.descriptorSetLayout) {
          error('descriptor set layout not initialized');
          return null;
        }
        return _data2.descriptorSetLayout;
      }
      return null;
    }
    assert(rate === UpdateFrequency.PER_PASS);
    assert(subpassOrPassID === lg.getParent(phaseID));
    var passData = lg.getLayout(subpassOrPassID);
    var data = passData.getSet(rate);
    if (data) {
      if (!data.descriptorSetLayout) {
        error('descriptor set layout not initialized');
        return null;
      }
      return data.descriptorSetLayout;
    }
    return null;
  }
  function getProgramID(lg, phaseID, programName) {
    assert(phaseID !== lg.N);
    var phase = lg.j(phaseID);
    var programID = phase.shaderIndex.get(programName);
    if (programID === undefined) {
      return INVALID_ID;
    }
    return programID;
  }
  function getDescriptorNameID(lg, name) {
    var nameID = lg.attributeIndex.get(name);
    if (nameID === undefined) {
      return INVALID_ID;
    }
    return nameID;
  }
  function getDescriptorName(lg, nameID) {
    if (nameID >= lg.valueNames.length) {
      return '';
    }
    return lg.valueNames[nameID];
  }
  function getPerPassDescriptorSetLayoutData(lg, subpassOrPassID) {
    assert(subpassOrPassID !== lg.N);
    var node = lg.getLayout(subpassOrPassID);
    var set = node.getSet(UpdateFrequency.PER_PASS);
    if (set === undefined) {
      return null;
    }
    return set.descriptorSetLayoutData;
  }
  function getPerPhaseDescriptorSetLayoutData(lg, phaseID) {
    assert(phaseID !== lg.N);
    var node = lg.getLayout(phaseID);
    var set = node.getSet(UpdateFrequency.PER_PHASE);
    if (set === undefined) {
      return null;
    }
    return set.descriptorSetLayoutData;
  }
  function getPerBatchDescriptorSetLayoutData(lg, phaseID, programID) {
    assert(phaseID !== lg.N);
    var phase = lg.j(phaseID);
    assert(programID < phase.shaderPrograms.length);
    var program = phase.shaderPrograms[programID];
    var set = program.layout.getSet(UpdateFrequency.PER_BATCH);
    if (set === undefined) {
      return null;
    }
    return set.descriptorSetLayoutData;
  }
  function getPerInstanceDescriptorSetLayoutData(lg, phaseID, programID) {
    assert(phaseID !== lg.N);
    var phase = lg.j(phaseID);
    assert(programID < phase.shaderPrograms.length);
    var program = phase.shaderPrograms[programID];
    var set = program.layout.getSet(UpdateFrequency.PER_INSTANCE);
    if (set === undefined) {
      return null;
    }
    return set.descriptorSetLayoutData;
  }
  function getBinding(layout, nameID) {
    var binding = layout.bindingMap.get(nameID);
    if (binding === undefined) {
      return 0xFFFFFFFF;
    }
    return binding;
  }
  _export({
    getGfxDescriptorType: getGfxDescriptorType,
    getDescriptorTypeOrder: getDescriptorTypeOrder,
    getCustomPassID: getCustomPassID,
    getCustomSubpassID: getCustomSubpassID,
    getCustomPhaseID: getCustomPhaseID,
    getUniformBlockSize: getUniformBlockSize,
    sortDescriptorBlocks: sortDescriptorBlocks,
    sortDescriptorGroupBlocks: sortDescriptorGroupBlocks,
    getOrCreateDescriptorID: getOrCreateDescriptorID,
    createGfxDescriptorSetsAndPipelines: createGfxDescriptorSetsAndPipelines,
    makeDescriptorSetLayoutData: makeDescriptorSetLayoutData,
    initializeDescriptorSetLayoutInfo: initializeDescriptorSetLayoutInfo,
    populatePipelineLayoutInfo: populatePipelineLayoutInfo,
    generateConstantMacros: generateConstantMacros,
    initializeLayoutGraphData: initializeLayoutGraphData,
    terminateLayoutGraphData: terminateLayoutGraphData,
    getEmptyDescriptorSetLayout: getEmptyDescriptorSetLayout,
    getEmptyPipelineLayout: getEmptyPipelineLayout,
    getOrCreateDescriptorSetLayout: getOrCreateDescriptorSetLayout,
    getDescriptorSetLayout: getDescriptorSetLayout,
    getProgramID: getProgramID,
    getDescriptorNameID: getDescriptorNameID,
    getDescriptorName: getDescriptorName,
    getPerPassDescriptorSetLayoutData: getPerPassDescriptorSetLayoutData,
    getPerPhaseDescriptorSetLayoutData: getPerPhaseDescriptorSetLayoutData,
    getPerBatchDescriptorSetLayoutData: getPerBatchDescriptorSetLayoutData,
    getPerInstanceDescriptorSetLayoutData: getPerInstanceDescriptorSetLayoutData,
    getBinding: getBinding
  });
  return {
    setters: [function (_virtualInternal253AconstantsJs) {
      COCOS_RUNTIME = _virtualInternal253AconstantsJs.COCOS_RUNTIME;
      HTML5 = _virtualInternal253AconstantsJs.HTML5;
    }, function (_coreIndexJs) {
      assert = _coreIndexJs.assert;
      error = _coreIndexJs.error;
      warn = _coreIndexJs.warn;
    }, function (_gfxIndexJs) {
      API = _gfxIndexJs.API;
      DescriptorSetInfo = _gfxIndexJs.DescriptorSetInfo;
      DescriptorSetLayoutBinding = _gfxIndexJs.DescriptorSetLayoutBinding;
      DescriptorSetLayoutInfo = _gfxIndexJs.DescriptorSetLayoutInfo;
      DescriptorType = _gfxIndexJs.DescriptorType;
      Feature = _gfxIndexJs.Feature;
      Format = _gfxIndexJs.Format;
      FormatFeatureBit = _gfxIndexJs.FormatFeatureBit;
      GetTypeSize = _gfxIndexJs.GetTypeSize;
      MemoryAccessBit = _gfxIndexJs.MemoryAccessBit;
      PipelineLayoutInfo = _gfxIndexJs.PipelineLayoutInfo;
      SampleType = _gfxIndexJs.SampleType;
      Type = _gfxIndexJs.Type;
      UniformBlock = _gfxIndexJs.UniformBlock;
      ViewDimension = _gfxIndexJs.ViewDimension;
    }, function (_defineJs) {
      UBOForwardLightEnum = _defineJs.UBOForwardLightEnum;
      UBOSkinning = _defineJs.UBOSkinning;
    }, function (_layoutGraphJs) {
      DescriptorBlockData = _layoutGraphJs.DescriptorBlockData;
      DescriptorData = _layoutGraphJs.DescriptorData;
      DescriptorSetLayoutData = _layoutGraphJs.DescriptorSetLayoutData;
      DescriptorTypeOrder = _layoutGraphJs.DescriptorTypeOrder;
      Layout = _layoutGraphJs.Layout;
      LayoutGraphDataValue = _layoutGraphJs.LayoutGraphDataValue;
      LayoutType = _layoutGraphJs.LayoutType;
    }, function (_typesJs) {
      ParameterType = _typesJs.ParameterType;
      UpdateFrequency = _typesJs.UpdateFrequency;
    }],
    execute: function () {
      _export("INVALID_ID", INVALID_ID = 0xFFFFFFFF);
      _export("ENABLE_SUBPASS", ENABLE_SUBPASS = true);
      _export("DEFAULT_UNIFORM_COUNTS", DEFAULT_UNIFORM_COUNTS = new Map([['cc_lightPos', UBOForwardLightEnum.LIGHTS_PER_PASS], ['cc_lightColor', UBOForwardLightEnum.LIGHTS_PER_PASS], ['cc_lightSizeRangeAngle', UBOForwardLightEnum.LIGHTS_PER_PASS], ['cc_lightDir', UBOForwardLightEnum.LIGHTS_PER_PASS], ['cc_lightBoundingSizeVS', UBOForwardLightEnum.LIGHTS_PER_PASS]]));
      _export("DYNAMIC_UNIFORM_BLOCK", DYNAMIC_UNIFORM_BLOCK = new Set(['CCCamera', 'CCForwardLight', 'CCUILocal']));
    }
  };
});