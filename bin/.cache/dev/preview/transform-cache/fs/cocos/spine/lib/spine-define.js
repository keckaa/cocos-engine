System.register("q-bundled:///fs/cocos/spine/lib/spine-define.js", ["./spine-core.js", "./spine-version.js", "../../core/index.js"], function (_export, _context) {
  "use strict";

  var spine, SPINE_VERSION, js;
  function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
  function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
  function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); } /*
                                                                                                                                                                                                                                                                                                                                                                                             Copyright (c) 2023 Xiamen Yaji Software Co., Ltd.
                                                                                                                                                                                                                                                                                                                                                                                            
                                                                                                                                                                                                                                                                                                                                                                                             https://www.cocos.com/
                                                                                                                                                                                                                                                                                                                                                                                            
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
                                                                                                                                                                                                                                                                                                                                                                                            */ /* eslint @typescript-eslint/no-explicit-any: "off" */ /* eslint @typescript-eslint/no-unsafe-argument: "off" */
  function resizeArray(array, newSize) {
    if (!array) return new Array(newSize);
    if (newSize === array.length) return array;
    if (newSize < array.length) return array.slice(0, newSize);else return new Array(newSize);
  }
  function overrideDefineArrayProp(prototype, getPropVector, name) {
    var _name = "_" + name;
    Object.defineProperty(prototype, name, {
      get: function get() {
        var vectors = getPropVector.call(this);
        var count = vectors.size();
        var array = this[_name];
        array = resizeArray(array, count);
        for (var i = 0; i < count; i++) array[i] = vectors.get(i);
        this[_name] = array;
        return array;
      }
    });
  }
  function overrideDefineArrayArrayProp(prototype, getPropVector, name) {
    var _name = "_" + name;
    Object.defineProperty(prototype, name, {
      get: function get() {
        var vectors = getPropVector.call(this);
        var count = vectors.size();
        var array = this[_name];
        array = resizeArray(array, count);
        for (var i = 0; i < count; i++) {
          var vectorI = vectors.get(i);
          var countJ = vectorI.size();
          var arrayJ = array[i];
          arrayJ = resizeArray(arrayJ, countJ);
          for (var j = 0; j < countJ; j++) arrayJ[j] = vectorI.get(j);
          array[i] = arrayJ;
        }
        this[_name] = array;
        // eslint-disable-next-line @typescript-eslint/no-unsafe-return
        return array;
      }
    });
  }
  function overrideDefineArrayFunction(prototype, getPropVector, name) {
    var _name = "_" + name;
    Object.defineProperty(prototype, name, {
      value: function value() {
        var vectors = getPropVector.call(this);
        var count = vectors.size();
        var array = this[_name];
        array = resizeArray(array, count);
        for (var i = 0; i < count; i++) array[i] = vectors.get(i);
        this[_name] = array;
        return array;
      }
    });
  }
  function overrideClass(wasm) {
    spine.wasmUtil = wasm.SpineWasmUtil;
    spine.wasmUtil.wasm = wasm;
    spine.wasmUtil.spineWasmInit();
    for (var k in wasm) {
      var v = wasm[k];
      if (!spine[k]) {
        spine[k] = v;
      }
    }
  }
  function overrideProperty_IkConstraintData() {
    var prototype = spine.IkConstraintData.prototype;
    overrideDefineArrayProp(prototype, prototype.getBones, 'bones');
  }
  function overrideProperty_PathConstraintData() {
    var prototype = spine.PathConstraintData.prototype;
    overrideDefineArrayProp(prototype, prototype.getBones, 'bones');
  }
  function overrideProperty_VertexAttachment() {
    var prototype = spine.VertexAttachment.prototype;
    overrideDefineArrayProp(prototype, prototype.getBones, 'bones');
    overrideDefineArrayProp(prototype, prototype.getVertices, 'vertices');
    var originComputeWorldVertices = prototype.computeWorldVertices;
    var vectors = new spine.SPVectorFloat();
    Object.defineProperty(prototype, 'computeWorldVertices', {
      value: function value(slot, start, count, worldVertices, offset, stride) {
        var length = worldVertices.length;
        vectors.resize(length, 0);
        for (var i = 0; i < length; i++) vectors.set(i, worldVertices[i]);
        originComputeWorldVertices.call(this, slot, start, count, vectors, offset, stride);
        for (var _i = 0; _i < length; _i++) worldVertices[_i] = vectors.get(_i);
      }
    });
  }
  function overrideProperty_MeshAttachment() {
    var prototype = spine.MeshAttachment.prototype;
    overrideDefineArrayProp(prototype, prototype.getRegionUVs, 'regionUVs');
    overrideDefineArrayProp(prototype, prototype.getUVs, 'uvs');
    overrideDefineArrayProp(prototype, prototype.getTriangles, 'triangles');
    overrideDefineArrayProp(prototype, prototype.getEdges, 'edges');
  }
  function overrideProperty_PathAttachment() {
    var prototype = spine.PathAttachment.prototype;
    overrideDefineArrayProp(prototype, prototype.getLengths, 'lengths');
  }
  function overrideProperty_RegionAttachment() {
    var prototype = spine.RegionAttachment.prototype;
    overrideDefineArrayProp(prototype, prototype.getOffset, 'offset');
    var getUVs = prototype.getUVs;
    var setUVs = prototype.setUVs;
    var _uvs = '_uvs';
    Object.defineProperty(prototype, 'uvs', {
      get: function get() {
        var vectors = getUVs.call(this);
        var count = vectors.size();
        var array = prototype[_uvs];
        array = resizeArray(array, count);
        for (var i = 0; i < count; i++) array[i] = vectors.get(i);
        prototype[_uvs] = array;
        return array;
      },
      set: function set(value) {
        setUVs.call(this, value[0], value[1], value[2], value[3], value[4] === 1);
      }
    });
    var originComputeWorldVertices = prototype.computeWorldVertices;
    var vectors = new spine.SPVectorFloat();
    Object.defineProperty(prototype, 'computeWorldVertices', {
      value: function value(bone, worldVertices, offset, stride) {
        var length = worldVertices.length;
        vectors.resize(length, 0);
        for (var i = 0; i < length; i++) vectors.set(i, worldVertices[i]);
        originComputeWorldVertices.call(this, bone, vectors, offset, stride);
        for (var _i2 = 0; _i2 < length; _i2++) worldVertices[_i2] = vectors.get(_i2);
      }
    });
  }
  function overrideProperty_IkConstraint() {
    var prototype = spine.IkConstraint.prototype;
    overrideDefineArrayProp(prototype, prototype.getBones, 'bones');
  }
  function overrideProperty_PathConstraint() {
    var prototype = spine.PathConstraint.prototype;
    overrideDefineArrayProp(prototype, prototype.getBones, 'bones');
  }
  function overrideProperty_TransformConstraintData() {
    var prototype = spine.TransformConstraintData.prototype;
    overrideDefineArrayProp(prototype, prototype.getBones, 'bones');
  }
  function overrideProperty_TransformConstraint() {
    var prototype = spine.TransformConstraint.prototype;
    overrideDefineArrayProp(prototype, prototype.getBones, 'bones');
  }
  function overrideProperty_Bone() {
    var prototype = spine.Bone.prototype;
    overrideDefineArrayProp(prototype, prototype.getChildren, 'children');
  }
  function overrideProperty_Slot() {
    var prototype = spine.Slot.prototype;
    overrideDefineArrayProp(prototype, prototype.getDeform, 'deform');
  }
  function overrideProperty_Skin() {
    var prototype = spine.Skin.prototype;
    overrideDefineArrayProp(prototype, prototype.getBones, 'bones');
    overrideDefineArrayProp(prototype, prototype.getAttachments, 'attachments');
    overrideDefineArrayProp(prototype, prototype.getConstraints, 'constraints');
    overrideDefineArrayFunction(prototype, prototype.getAttachments, 'getAttachments');
    var originGetAttachmentsForSlot = prototype.getAttachmentsForSlot;
    Object.defineProperty(prototype, 'getAttachmentsForSlot', {
      value: function value(slotIndex, attachments) {
        var vectors = originGetAttachmentsForSlot.call(this, slotIndex);
        var count = vectors.size();
        attachments.length = count;
        for (var i = 0; i < count; i++) {
          attachments[i] = vectors.get(i);
        }
        vectors["delete"]();
      }
    });
    var originFindNamesForSlot = prototype.findNamesForSlot;
    Object.defineProperty(prototype, 'findNamesForSlot', {
      value: function value(slotIndex, names) {
        var vectors = originFindNamesForSlot.call(this, slotIndex);
        var count = vectors.size();
        names.length = count;
        for (var i = 0; i < count; i++) {
          names[i] = vectors.get(i);
        }
        vectors["delete"]();
      }
    });
  }
  function overrideProperty_SkinEntry() {
    var prototype = spine.SkinEntry.prototype;
    var propertyPolyfills = [['name', prototype.getName], ['attachment', prototype.getAttachment]];
    propertyPolyfills.forEach(function (prop) {
      js.getset(prototype, prop[0], prop[1]);
    });
  }
  function overrideProperty_SkeletonData() {
    var prototype = spine.SkeletonData.prototype;
    overrideDefineArrayProp(prototype, prototype.getBones, 'bones');
    overrideDefineArrayProp(prototype, prototype.getSlots, 'slots');
    overrideDefineArrayProp(prototype, prototype.getSkins, 'skins');
    overrideDefineArrayProp(prototype, prototype.getAnimations, 'animations');
    overrideDefineArrayProp(prototype, prototype.getEvents, 'events');
    overrideDefineArrayProp(prototype, prototype.getIkConstraints, 'ikConstraints');
    overrideDefineArrayProp(prototype, prototype.getTransformConstraints, 'transformConstraints');
    overrideDefineArrayProp(prototype, prototype.getPathConstraints, 'pathConstraints');
  }
  function overrideProperty_RotateTimeline() {
    var prototype = spine.RotateTimeline.prototype;
    overrideDefineArrayProp(prototype, prototype.getFrames, 'frames');
  }
  function overrideProperty_ColorTimeline() {
    var prototype = spine.ColorTimeline.prototype;
    overrideDefineArrayProp(prototype, prototype.getFrames, 'frames');
  }
  function overrideProperty_Timeline() {
    var prototype = spine.Timeline.prototype;
    overrideDefineArrayProp(prototype, prototype.getFrames, 'frames');
  }
  function overrideProperty_AttachmentTimeline() {
    var prototype = spine.AttachmentTimeline.prototype;
    if (SPINE_VERSION === '3.8') {
      overrideDefineArrayProp(prototype, prototype.getFrames, 'frames');
    }
    overrideDefineArrayProp(prototype, prototype.getAttachmentNames, 'attachmentNames');
  }
  function overrideProperty_DeformTimeline() {
    var prototype = spine.DeformTimeline.prototype;
    overrideDefineArrayProp(prototype, prototype.getFrames, 'frames');
    overrideDefineArrayArrayProp(prototype, prototype.getFrameVertices, 'frameVertices');
  }
  function overrideProperty_EventTimeline() {
    var prototype = spine.EventTimeline.prototype;
    overrideDefineArrayProp(prototype, prototype.getFrames, 'frames');
    overrideDefineArrayProp(prototype, prototype.getEvents, 'events');
  }
  function overrideProperty_DrawOrderTimeline() {
    var prototype = spine.DrawOrderTimeline.prototype;
    overrideDefineArrayProp(prototype, prototype.getFrames, 'frames');
  }
  function overrideProperty_AnimationState() {
    var prototype = spine.AnimationState.prototype;
    overrideDefineArrayProp(prototype, prototype.getTracks, 'tracks');
  }
  function overrideProperty_Animation() {
    var prototype = spine.Animation.prototype;
    overrideDefineArrayProp(prototype, prototype.getTimelines, 'timelines');
  }
  function overrideProperty_Skeleton() {
    var prototype = spine.Skeleton.prototype;
    overrideDefineArrayProp(prototype, prototype.getBones, 'bones');
    overrideDefineArrayProp(prototype, prototype.getSlots, 'slots');
    overrideDefineArrayProp(prototype, prototype.getDrawOrder, 'drawOrder');
    overrideDefineArrayProp(prototype, prototype.getIkConstraints, 'ikConstraints');
    overrideDefineArrayProp(prototype, prototype.getTransformConstraints, 'transformConstraints');
    overrideDefineArrayProp(prototype, prototype.getPathConstraints, 'pathConstraints');
    overrideDefineArrayProp(prototype, prototype.getUpdateCacheList, '_updateCache');
  }
  function overrideSpineDefine(wasm) {
    overrideClass(wasm);
    overrideProperty_IkConstraintData();
    overrideProperty_PathConstraintData();
    overrideProperty_MeshAttachment();
    overrideProperty_PathAttachment();
    overrideProperty_RegionAttachment();
    overrideProperty_VertexAttachment();
    overrideProperty_IkConstraint();
    overrideProperty_PathConstraint();
    overrideProperty_TransformConstraintData();
    overrideProperty_TransformConstraint();
    overrideProperty_Bone();
    overrideProperty_Slot();
    overrideProperty_Skin();
    overrideProperty_SkinEntry();
    overrideProperty_SkeletonData();
    overrideProperty_RotateTimeline();
    if (SPINE_VERSION === '3.8') {
      overrideProperty_ColorTimeline();
    } else if (SPINE_VERSION === '4.2') {
      overrideProperty_Timeline();
    }
    overrideProperty_AttachmentTimeline();
    overrideProperty_DeformTimeline();
    overrideProperty_EventTimeline();
    overrideProperty_DrawOrderTimeline();
    overrideProperty_AnimationState();
    overrideProperty_Animation();
    overrideProperty_Skeleton();
  }
  _export("overrideSpineDefine", overrideSpineDefine);
  return {
    setters: [function (_spineCoreJs) {
      spine = _spineCoreJs.default;
    }, function (_spineVersionJs) {
      SPINE_VERSION = _spineVersionJs.SPINE_VERSION;
    }, function (_coreIndexJs) {
      js = _coreIndexJs.js;
    }],
    execute: function () {}
  };
});