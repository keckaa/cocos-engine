System.register(['./index-BE86i8q_.js', './mesh-renderer-G56JHjaX.js', './mesh.jsb-BvgHgJmc.js', './index-DuJlV67f.js', './skeleton.jsb-DhVNDQzs.js', './deprecated-B1JYX7RT.js', './find-DruSecV1.js', './global-exports-h5aS7I8G.js', './system-info-DPlhJ1GK.js', './create-mesh.jsb-vbFyM5KZ.js', './index.jsb-D91V585t.js', './device-DYzS-TSw.js', './pipeline-sub-state.jsb-BJuV4LAv.js', './buffer-BTfyu7KR.js', './util-CFLvtsfh.js', './capsule-sZJXPE60.js', './murmurhash2_gc-CyPc09FF.js', './node-event-bdeBGzxc.js', './asset.jsb-BaKWAoNp.js', './decorators-slbsje9p.js', './prefab-CPcDRscV.js', './layers-YjzJ_euR.js', './touch-DooqNo90.js', './asset-enum-TZuqglRl.js', './deprecated-DSPG3jOD.js', './renderer-D6GBU838.js', './define-BElxFVlb.js', './rendering-sub-mesh.jsb-DBGdHOi2.js', './render-texture.jsb-BSaEQkqH.js', './builtin-res-mgr.jsb-DI_DxWAn.js', './scene-asset.jsb-DPwy4RPu.js', './camera-component-CNk0vynr.js', './model-renderer-DZX4Dbig.js'], (function (exports) {
    'use strict';
    var MeshRenderer, Mesh, Mat4;
    return {
        setters: [function (module) {
            exports({ DirectionalLight: module.D, DirectionalLightComponent: module.D, LOD: module.b, LODGroup: module.c, Light: module.L, LightComponent: module.L, PointLight: module.P, RangedDirectionalLight: module.R, ReflectionProbe: module.d, ReflectionProbeManager: module.e, SphereLight: module.S, SphereLightComponent: module.S, SpotLight: module.a, SpotLightComponent: module.a, utils: module.u });
        }, function (module) {
            MeshRenderer = module.M;
            exports({ MeshRenderer: module.M, ModelComponent: module.M, ReflectionProbeType: module.R });
        }, function (module) {
            Mesh = module.M;
            exports("Mesh", module.M);
        }, function (module) {
            Mat4 = module.M;
        }, function (module) {
            exports("Skeleton", module.S);
        }, function (module) {
            exports({ BatchedSkinningModelComponent: module.a, SkinnedMeshBatchRenderer: module.a, SkinnedMeshRenderer: module.S, SkinnedMeshUnit: module.b, SkinningModelComponent: module.S, SkinningModelUnit: module.b });
        }, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
        execute: (function () {

            function checkMaterialisSame(comp1, comp2) {
              const matNum = comp1.sharedMaterials.length;
              if (matNum !== comp2.sharedMaterials.length) {
                return false;
              }
              for (let i = 0; i < matNum; i++) {
                if (comp1.getRenderMaterial(i) !== comp2.getRenderMaterial(i)) {
                  return false;
                }
              }
              return true;
            }
            class BatchingUtility {
              static batchStaticModel(staticModelRoot, batchedRoot) {
                const models = staticModelRoot.getComponentsInChildren(MeshRenderer);
                if (models.length < 2) {
                  console.error('the number of static models to batch is less than 2,it needn\'t batch.');
                  return false;
                }
                for (let i = 1; i < models.length; i++) {
                  if (!models[0].mesh.validateMergingMesh(models[i].mesh)) {
                    console.error(`the meshes of ${models[0].node.name} and ${models[i].node.name} can't be merged`);
                    return false;
                  }
                  if (!checkMaterialisSame(models[0], models[i])) {
                    console.error(`the materials of ${models[0].node.name} and ${models[i].node.name} can't be merged`);
                    return false;
                  }
                }
                const batchedMesh = new Mesh();
                const worldMat = new Mat4();
                const rootWorldMatInv = new Mat4();
                staticModelRoot.getWorldMatrix(rootWorldMatInv);
                Mat4.invert(rootWorldMatInv, rootWorldMatInv);
                for (let i = 0; i < models.length; i++) {
                  const comp = models[i];
                  comp.node.getWorldMatrix(worldMat);
                  Mat4.multiply(worldMat, rootWorldMatInv, worldMat);
                  batchedMesh.merge(models[i].mesh, worldMat);
                  comp.enabled = false;
                }
                const batchedModel = batchedRoot.addComponent(MeshRenderer);
                batchedModel.mesh = batchedMesh;
                batchedModel.sharedMaterials = models[0].sharedMaterials;
                return true;
              }
              static unbatchStaticModel(staticModelRoot, batchedRoot) {
                const models = staticModelRoot.getComponentsInChildren(MeshRenderer);
                for (let i = 0; i < models.length; i++) {
                  const comp = models[i];
                  comp.enabled = true;
                }
                const batchedModel = batchedRoot.getComponent(MeshRenderer);
                if (batchedModel) {
                  if (batchedModel.mesh) {
                    batchedModel.mesh.destroyRenderingMesh();
                  }
                  batchedModel.destroy();
                }
                return true;
              }
            } exports("BatchingUtility", BatchingUtility);

        })
    };
}));
