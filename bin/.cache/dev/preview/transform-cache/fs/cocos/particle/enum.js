System.register("q-bundled:///fs/cocos/particle/enum.js", ["../core/index.js"], function (_export, _context) {
  "use strict";

  var Enum, ParticleSpace, ParticleCullingMode, ParticleAlignmentSpace, ParticleRenderMode, ParticleShapeType, ParticleEmitLocation, ParticleArcMode, ParticleTrailMode, ParticleTextureMode, ParticleModuleRandSeed;
  _export({
    ParticleSpace: void 0,
    ParticleCullingMode: void 0,
    ParticleAlignmentSpace: void 0,
    ParticleRenderMode: void 0,
    ParticleShapeType: void 0,
    ParticleEmitLocation: void 0,
    ParticleArcMode: void 0,
    ParticleTrailMode: void 0,
    ParticleTextureMode: void 0,
    ParticleModuleRandSeed: void 0
  });
  return {
    setters: [function (_coreIndexJs) {
      Enum = _coreIndexJs.Enum;
    }],
    execute: function () {
      (function (ParticleSpace) {
        ParticleSpace[ParticleSpace["World"] = 0] = "World";
        ParticleSpace[ParticleSpace["Local"] = 1] = "Local";
        ParticleSpace[ParticleSpace["Custom"] = 2] = "Custom";
      })(ParticleSpace || _export("ParticleSpace", ParticleSpace = {}));
      Enum(ParticleSpace);

      /**
       * @en Particle emitter culling mode
       * @zh 粒子的剔除模式。
       * @enum ParticleSystem.CullingMode
       */
      (function (ParticleCullingMode) {
        ParticleCullingMode[ParticleCullingMode["Pause"] = 0] = "Pause";
        ParticleCullingMode[ParticleCullingMode["PauseAndCatchup"] = 1] = "PauseAndCatchup";
        ParticleCullingMode[ParticleCullingMode["AlwaysSimulate"] = 2] = "AlwaysSimulate";
      })(ParticleCullingMode || _export("ParticleCullingMode", ParticleCullingMode = {}));
      Enum(ParticleCullingMode);

      /**
       * @en Particle emitter alignment space
       * @zh 粒子的对齐模式。
       * @enum ParticleSystemRenderer.AlignmentSpace
       */
      (function (ParticleAlignmentSpace) {
        ParticleAlignmentSpace[ParticleAlignmentSpace["World"] = 0] = "World";
        ParticleAlignmentSpace[ParticleAlignmentSpace["Local"] = 1] = "Local";
        ParticleAlignmentSpace[ParticleAlignmentSpace["View"] = 2] = "View";
      })(ParticleAlignmentSpace || _export("ParticleAlignmentSpace", ParticleAlignmentSpace = {}));
      Enum(ParticleAlignmentSpace);

      /**
       * 粒子的生成模式。
       * @enum ParticleSystemRenderer.RenderMode
       */
      (function (ParticleRenderMode) {
        ParticleRenderMode[ParticleRenderMode["Billboard"] = 0] = "Billboard";
        ParticleRenderMode[ParticleRenderMode["StrecthedBillboard"] = 1] = "StrecthedBillboard";
        ParticleRenderMode[ParticleRenderMode["HorizontalBillboard"] = 2] = "HorizontalBillboard";
        ParticleRenderMode[ParticleRenderMode["VerticalBillboard"] = 3] = "VerticalBillboard";
        ParticleRenderMode[ParticleRenderMode["Mesh"] = 4] = "Mesh";
      })(ParticleRenderMode || _export("ParticleRenderMode", ParticleRenderMode = {}));
      Enum(ParticleRenderMode);

      /**
       * 粒子发射器类型。
       * @enum shapeModule.ShapeType
       */
      (function (ParticleShapeType) {
        ParticleShapeType[ParticleShapeType["Box"] = 0] = "Box";
        ParticleShapeType[ParticleShapeType["Circle"] = 1] = "Circle";
        ParticleShapeType[ParticleShapeType["Cone"] = 2] = "Cone";
        ParticleShapeType[ParticleShapeType["Sphere"] = 3] = "Sphere";
        ParticleShapeType[ParticleShapeType["Hemisphere"] = 4] = "Hemisphere";
      })(ParticleShapeType || _export("ParticleShapeType", ParticleShapeType = {}));
      Enum(ParticleShapeType);

      /**
       * 粒子从发射器的哪个部位发射。
       * @enum shapeModule.EmitLocation
       */
      (function (ParticleEmitLocation) {
        ParticleEmitLocation[ParticleEmitLocation["Base"] = 0] = "Base";
        ParticleEmitLocation[ParticleEmitLocation["Edge"] = 1] = "Edge";
        ParticleEmitLocation[ParticleEmitLocation["Shell"] = 2] = "Shell";
        ParticleEmitLocation[ParticleEmitLocation["Volume"] = 3] = "Volume";
      })(ParticleEmitLocation || _export("ParticleEmitLocation", ParticleEmitLocation = {}));
      Enum(ParticleEmitLocation);

      /**
       * 粒子在扇形区域的发射方式。
       * @enum shapeModule.ArcMode
       */
      (function (ParticleArcMode) {
        ParticleArcMode[ParticleArcMode["Random"] = 0] = "Random";
        ParticleArcMode[ParticleArcMode["Loop"] = 1] = "Loop";
        ParticleArcMode[ParticleArcMode["PingPong"] = 2] = "PingPong";
      })(ParticleArcMode || _export("ParticleArcMode", ParticleArcMode = {}));
      Enum(ParticleArcMode);

      /**
       * 选择如何为粒子系统生成轨迹。
       * @enum trailModule.TrailMode
       */
      (function (ParticleTrailMode) {
        ParticleTrailMode[ParticleTrailMode["Particles"] = 0] = "Particles";
      })(ParticleTrailMode || _export("ParticleTrailMode", ParticleTrailMode = {}));
      Enum(ParticleTrailMode);

      /**
       * 纹理填充模式。
       * @enum trailModule.TextureMode
       */
      (function (ParticleTextureMode) {
        ParticleTextureMode[ParticleTextureMode["Stretch"] = 0] = "Stretch";
      })(ParticleTextureMode || _export("ParticleTextureMode", ParticleTextureMode = {}));
      Enum(ParticleTextureMode);
      (function (ParticleModuleRandSeed) {
        ParticleModuleRandSeed[ParticleModuleRandSeed["LIMIT"] = 23541] = "LIMIT";
        ParticleModuleRandSeed[ParticleModuleRandSeed["SIZE"] = 39825] = "SIZE";
        ParticleModuleRandSeed[ParticleModuleRandSeed["TEXTURE"] = 90794] = "TEXTURE";
        ParticleModuleRandSeed[ParticleModuleRandSeed["COLOR"] = 91041] = "COLOR";
        ParticleModuleRandSeed[ParticleModuleRandSeed["FORCE"] = 212165] = "FORCE";
        ParticleModuleRandSeed[ParticleModuleRandSeed["ROTATION"] = 125292] = "ROTATION";
        ParticleModuleRandSeed[ParticleModuleRandSeed["VELOCITY_X"] = 197866] = "VELOCITY_X";
        ParticleModuleRandSeed[ParticleModuleRandSeed["VELOCITY_Y"] = 156497] = "VELOCITY_Y";
        ParticleModuleRandSeed[ParticleModuleRandSeed["VELOCITY_Z"] = 984136] = "VELOCITY_Z";
      })(ParticleModuleRandSeed || _export("ParticleModuleRandSeed", ParticleModuleRandSeed = {}));
    }
  };
});