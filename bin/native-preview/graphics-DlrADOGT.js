System.register(['./node-event-bdeBGzxc.js', './index-DuJlV67f.js', './global-exports-h5aS7I8G.js', './system-info-DPlhJ1GK.js', './builtin-res-mgr.jsb-DI_DxWAn.js', './director-C7LA2CyA.js', './ui-renderer-Cz5uOuyO.js', './prefab-CPcDRscV.js', './index.jsb-D91V585t.js', './deprecated-DSPG3jOD.js', './renderer-D6GBU838.js', './rendering-sub-mesh.jsb-DBGdHOi2.js', './asset.jsb-BaKWAoNp.js', './scene-asset.jsb-DPwy4RPu.js', './render-texture.jsb-BSaEQkqH.js', './device-DYzS-TSw.js'], (function (exports) {
    'use strict';
    var _applyDecoratedDescriptor, Color, Vec2, ccclass, type, override, applyDecoratedInitializer, executionOrder, serializable, cclegacy, ccenum, warnID, builtinResMgr, MeshRenderData, RenderDrawInfoType, vfmtPosColor, getComponentPerVertex, getAttributeStride, UIRenderer, InstanceMaterialType, NativeUIModelProxy, RenderEntity, RenderEntityType, deviceManager, RenderingSubMesh, Attribute, Format, BufferInfo, BufferUsageBit, MemoryUsageBit, PrimitiveMode;
    return {
        setters: [function (module) {
            _applyDecoratedDescriptor = module._;
        }, function (module) {
            Color = module.C;
            Vec2 = module.V;
            ccclass = module.c;
            type = module.t;
            override = module.o;
            applyDecoratedInitializer = module.a;
            executionOrder = module.E;
            serializable = module.s;
        }, function (module) {
            cclegacy = module.c;
        }, function (module) {
            ccenum = module.q;
            warnID = module.w;
        }, function (module) {
            builtinResMgr = module.b;
        }, null, function (module) {
            MeshRenderData = module.M;
            RenderDrawInfoType = module.d;
            vfmtPosColor = module.e;
            getComponentPerVertex = module.f;
            getAttributeStride = module.g;
            UIRenderer = module.U;
            InstanceMaterialType = module.I;
            NativeUIModelProxy = module.N;
            RenderEntity = module.h;
            RenderEntityType = module.i;
        }, null, function (module) {
            deviceManager = module.d;
        }, null, null, function (module) {
            RenderingSubMesh = module.R;
        }, null, null, null, function (module) {
            Attribute = module.J;
            Format = module.F;
            BufferInfo = module.K;
            BufferUsageBit = module.L;
            MemoryUsageBit = module.N;
            PrimitiveMode = module.y;
        }],
        execute: (function () {

            let LineCap; exports("a", LineCap);
            (function (LineCap) {
              LineCap[LineCap["BUTT"] = 0] = "BUTT";
              LineCap[LineCap["ROUND"] = 1] = "ROUND";
              LineCap[LineCap["SQUARE"] = 2] = "SQUARE";
            })(LineCap || (exports("a", LineCap = {})));
            ccenum(LineCap);
            let LineJoin; exports("L", LineJoin);
            (function (LineJoin) {
              LineJoin[LineJoin["BEVEL"] = 0] = "BEVEL";
              LineJoin[LineJoin["ROUND"] = 1] = "ROUND";
              LineJoin[LineJoin["MITER"] = 2] = "MITER";
            })(LineJoin || (exports("L", LineJoin = {})));
            ccenum(LineJoin);
            let PointFlags; exports("b", PointFlags);
            (function (PointFlags) {
              PointFlags[PointFlags["PT_CORNER"] = 1] = "PT_CORNER";
              PointFlags[PointFlags["PT_LEFT"] = 2] = "PT_LEFT";
              PointFlags[PointFlags["PT_BEVEL"] = 4] = "PT_BEVEL";
              PointFlags[PointFlags["PT_INNERBEVEL"] = 8] = "PT_INNERBEVEL";
            })(PointFlags || (exports("b", PointFlags = {})));
            ccenum(PointFlags);

            const PI = Math.PI;
            const min = Math.min;
            const max = Math.max;
            const cos = Math.cos;
            const sin = Math.sin;
            const abs = Math.abs;
            const sign = Math.sign;
            const KAPPA90 = 0.5522847493;
            function arc(ctx, cx, cy, r, startAngle, endAngle, counterclockwise) {
              counterclockwise = counterclockwise || false;
              let a = 0;
              let da = 0;
              let hda = 0;
              let kappa = 0;
              let dx = 0;
              let dy = 0;
              let x = 0;
              let y = 0;
              let tanx = 0;
              let tany = 0;
              let px = 0;
              let py = 0;
              let ptanx = 0;
              let ptany = 0;
              let i = 0;
              let ndivs = 0;
              da = endAngle - startAngle;
              if (counterclockwise) {
                if (abs(da) >= PI * 2) {
                  da = PI * 2;
                } else {
                  while (da < 0) {
                    da += PI * 2;
                  }
                }
              } else if (abs(da) >= PI * 2) {
                da = -PI * 2;
              } else {
                while (da > 0) {
                  da -= PI * 2;
                }
              }
              ndivs = max(1, min(abs(da) / (PI * 0.5) + 0.5, 5)) | 0;
              hda = da / ndivs / 2.0;
              kappa = abs(4.0 / 3.0 * (1 - cos(hda)) / sin(hda));
              if (!counterclockwise) {
                kappa = -kappa;
              }
              for (i = 0; i <= ndivs; i++) {
                a = startAngle + da * (i / ndivs);
                dx = cos(a);
                dy = sin(a);
                x = cx + dx * r;
                y = cy + dy * r;
                tanx = -dy * r * kappa;
                tany = dx * r * kappa;
                if (i === 0) {
                  ctx.moveTo(x, y);
                } else {
                  ctx.bezierCurveTo(px + ptanx, py + ptany, x - tanx, y - tany, x, y);
                }
                px = x;
                py = y;
                ptanx = tanx;
                ptany = tany;
              }
            }
            function ellipse(ctx, cx, cy, rx, ry) {
              ctx.moveTo(cx - rx, cy);
              ctx.bezierCurveTo(cx - rx, cy + ry * KAPPA90, cx - rx * KAPPA90, cy + ry, cx, cy + ry);
              ctx.bezierCurveTo(cx + rx * KAPPA90, cy + ry, cx + rx, cy + ry * KAPPA90, cx + rx, cy);
              ctx.bezierCurveTo(cx + rx, cy - ry * KAPPA90, cx + rx * KAPPA90, cy - ry, cx, cy - ry);
              ctx.bezierCurveTo(cx - rx * KAPPA90, cy - ry, cx - rx, cy - ry * KAPPA90, cx - rx, cy);
              ctx.close();
            }
            function roundRect(ctx, x, y, w, h, r) {
              if (r < 0.1) {
                ctx.rect(x, y, w, h);
              } else {
                const rx = min(r, abs(w) * 0.5) * sign(w);
                const ry = min(r, abs(h) * 0.5) * sign(h);
                ctx.moveTo(x, y + ry);
                ctx.lineTo(x, y + h - ry);
                ctx.bezierCurveTo(x, y + h - ry * (1 - KAPPA90), x + rx * (1 - KAPPA90), y + h, x + rx, y + h);
                ctx.lineTo(x + w - rx, y + h);
                ctx.bezierCurveTo(x + w - rx * (1 - KAPPA90), y + h, x + w, y + h - ry * (1 - KAPPA90), x + w, y + h - ry);
                ctx.lineTo(x + w, y + ry);
                ctx.bezierCurveTo(x + w, y + ry * (1 - KAPPA90), x + w - rx * (1 - KAPPA90), y, x + w - rx, y);
                ctx.lineTo(x + rx, y);
                ctx.bezierCurveTo(x + rx * (1 - KAPPA90), y, x, y + ry * (1 - KAPPA90), x, y + ry);
                ctx.close();
              }
            }
            function tesselateBezier(ctx, x1, y1, x2, y2, x3, y3, x4, y4, level, type) {
              let x12 = 0;
              let y12 = 0;
              let x23 = 0;
              let y23 = 0;
              let x34 = 0;
              let y34 = 0;
              let x123 = 0;
              let y123 = 0;
              let x234 = 0;
              let y234 = 0;
              let x1234 = 0;
              let y1234 = 0;
              let dx = 0;
              let dy = 0;
              let d2 = 0;
              let d3 = 0;
              if (level > 10) {
                return;
              }
              x12 = (x1 + x2) * 0.5;
              y12 = (y1 + y2) * 0.5;
              x23 = (x2 + x3) * 0.5;
              y23 = (y2 + y3) * 0.5;
              x34 = (x3 + x4) * 0.5;
              y34 = (y3 + y4) * 0.5;
              x123 = (x12 + x23) * 0.5;
              y123 = (y12 + y23) * 0.5;
              dx = x4 - x1;
              dy = y4 - y1;
              d2 = abs((x2 - x4) * dy - (y2 - y4) * dx);
              d3 = abs((x3 - x4) * dy - (y3 - y4) * dx);
              if ((d2 + d3) * (d2 + d3) < ctx.tessTol * (dx * dx + dy * dy)) {
                ctx.addPoint(x4, y4, type === 0 ? type | PointFlags.PT_BEVEL : type);
                return;
              }
              x234 = (x23 + x34) * 0.5;
              y234 = (y23 + y34) * 0.5;
              x1234 = (x123 + x234) * 0.5;
              y1234 = (y123 + y234) * 0.5;
              tesselateBezier(ctx, x1, y1, x12, y12, x123, y123, x1234, y1234, level + 1, 0);
              tesselateBezier(ctx, x1234, y1234, x234, y234, x34, y34, x4, y4, level + 1, type);
            }

            class Point extends Vec2 {
              constructor(x, y) {
                super(x, y);
                this.dx = 0;
                this.dy = 0;
                this.dmx = 0;
                this.dmy = 0;
                this.flags = 0;
                this.len = 0;
              }
              reset() {
                this.dx = 0;
                this.dy = 0;
                this.dmx = 0;
                this.dmy = 0;
                this.flags = 0;
                this.len = 0;
              }
            } exports("P", Point);
            class Path {
              constructor() {
                this.closed = false;
                this.bevel = 0;
                this.complex = true;
                this.points = [];
              }
              reset() {
                this.closed = false;
                this.bevel = 0;
                this.complex = true;
                this.points.length = 0;
              }
            }
            class Impl {
              constructor(comp) {
                this.dataOffset = 0;
                this.updatePathOffset = false;
                this.pathLength = 0;
                this.pathOffset = 0;
                this.paths = [];
                this.tessTol = 0.25;
                this.distTol = 0.01;
                this.fillColor = Color.WHITE.clone();
                this.lineCap = LineCap.BUTT;
                this.strokeColor = Color.BLACK.clone();
                this.lineJoin = LineJoin.MITER;
                this.lineWidth = 0;
                this.pointsOffset = 0;
                this._commandX = 0;
                this._commandY = 0;
                this._points = [];
                this._renderDataList = [];
                this._curPath = null;
                this._comp = comp;
              }
              moveTo(x, y) {
                if (this.updatePathOffset) {
                  this.pathOffset = this.pathLength;
                  this.updatePathOffset = false;
                }
                this._addPath();
                this.addPoint(x, y, PointFlags.PT_CORNER);
                this._commandX = x;
                this._commandY = y;
              }
              lineTo(x, y) {
                this.addPoint(x, y, PointFlags.PT_CORNER);
                this._commandX = x;
                this._commandY = y;
              }
              bezierCurveTo(c1x, c1y, c2x, c2y, x, y) {
                const path = this._curPath;
                const last = path.points[path.points.length - 1];
                if (!last) {
                  return;
                }
                if (last.x === c1x && last.y === c1y && c2x === x && c2y === y) {
                  this.lineTo(x, y);
                  return;
                }
                tesselateBezier(this, last.x, last.y, c1x, c1y, c2x, c2y, x, y, 0, PointFlags.PT_CORNER);
                this._commandX = x;
                this._commandY = y;
              }
              quadraticCurveTo(cx, cy, x, y) {
                const x0 = this._commandX;
                const y0 = this._commandY;
                this.bezierCurveTo(x0 + 2.0 / 3.0 * (cx - x0), y0 + 2.0 / 3.0 * (cy - y0), x + 2.0 / 3.0 * (cx - x), y + 2.0 / 3.0 * (cy - y), x, y);
              }
              arc(cx, cy, r, startAngle, endAngle, counterclockwise) {
                arc(this, cx, cy, r, startAngle, endAngle, counterclockwise);
              }
              ellipse(cx, cy, rx, ry) {
                ellipse(this, cx, cy, rx, ry);
                this._curPath.complex = false;
              }
              circle(cx, cy, r) {
                ellipse(this, cx, cy, r, r);
                this._curPath.complex = false;
              }
              rect(x, y, w, h) {
                this.moveTo(x, y);
                this.lineTo(x + w, y);
                this.lineTo(x + w, y + h);
                this.lineTo(x, y + h);
                this.close();
                this._curPath.complex = false;
              }
              roundRect(x, y, w, h, r) {
                roundRect(this, x, y, w, h, r);
                this._curPath.complex = false;
              }
              clear() {
                this.pathLength = 0;
                this.pathOffset = 0;
                this.pointsOffset = 0;
                this.dataOffset = 0;
                this._curPath = null;
                this.paths.length = 0;
                this._points.length = 0;
                const dataList = this._renderDataList;
                for (let i = 0, l = dataList.length; i < l; i++) {
                  const data = dataList[i];
                  if (!data) {
                    continue;
                  }
                  MeshRenderData.remove(data);
                  {
                    this._comp.renderEntity.clearRenderDrawInfos();
                  }
                }
                this._renderDataList.length = 0;
              }
              close() {
                this._curPath.closed = true;
              }
              requestRenderData() {
                const renderData = MeshRenderData.add();
                this._renderDataList.push(renderData);
                {
                  renderData.initRenderDrawInfo(this._comp, RenderDrawInfoType.MODEL);
                  renderData.material = this._comp.getMaterialInstance(0);
                  this._comp.setRenderData(renderData);
                }
                return renderData;
              }
              getRenderDataList() {
                if (this._renderDataList.length === 0) {
                  this.requestRenderData();
                }
                return this._renderDataList;
              }
              addPoint(x, y, flags) {
                const path = this._curPath;
                if (!path) {
                  return;
                }
                const points = this._points;
                const pathPoints = path.points;
                const offset = this.pointsOffset++;
                let pt = points[offset];
                if (!pt) {
                  pt = new Point(x, y);
                  points.push(pt);
                } else {
                  pt.x = x;
                  pt.y = y;
                }
                pt.flags = flags;
                pathPoints.push(pt);
              }
              _addPath() {
                const offset = this.pathLength;
                let path = this.paths[offset];
                if (!path) {
                  path = new Path();
                  this.paths.push(path);
                } else {
                  path.reset();
                }
                this.pathLength++;
                this._curPath = path;
                return path;
              }
            }

            var _dec, _dec2, _dec3, _dec4, _class, _class2, _initializer, _initializer2, _initializer3, _initializer4, _initializer5, _initializer6, _class3;
            const attributes = vfmtPosColor.concat([new Attribute('a_dist', Format.R32F)]);
            const componentPerVertex = getComponentPerVertex(attributes);
            const stride = getAttributeStride(attributes);
            let Graphics = exports("G", (_dec = ccclass('cc.Graphics'), _dec2 = executionOrder(110), _dec3 = type(LineJoin), _dec4 = type(LineCap), _dec(_class = _dec2(_class = (_class2 = (_class3 = class Graphics extends UIRenderer {
              get lineWidth() {
                return this._lineWidth;
              }
              set lineWidth(value) {
                this._lineWidth = value;
                if (!this.impl) {
                  return;
                }
                this.impl.lineWidth = value;
              }
              get lineJoin() {
                return this._lineJoin;
              }
              set lineJoin(value) {
                this._lineJoin = value;
                if (!this.impl) {
                  return;
                }
                this.impl.lineJoin = value;
              }
              get lineCap() {
                return this._lineCap;
              }
              set lineCap(value) {
                this._lineCap = value;
                if (!this.impl) {
                  return;
                }
                this.impl.lineCap = value;
              }
              get strokeColor() {
                return this._strokeColor;
              }
              set strokeColor(value) {
                if (!this.impl) {
                  return;
                }
                this._strokeColor.set(value);
                this.impl.strokeColor = this._strokeColor;
              }
              get fillColor() {
                return this._fillColor;
              }
              set fillColor(value) {
                if (!this.impl) {
                  return;
                }
                this._fillColor.set(value);
                this.impl.fillColor = this._fillColor;
              }
              get miterLimit() {
                return this._miterLimit;
              }
              set miterLimit(value) {
                this._miterLimit = value;
              }
              get color() {
                return this._color;
              }
              set color(value) {
                if (this._color === value) {
                  return;
                }
                this._color.set(value);
              }
              get graphicsNativeProxy() {
                return this._graphicsNativeProxy;
              }
              constructor() {
                super();
                this.impl = null;
                this.model = null;
                this._lineWidth = _initializer && _initializer();
                this._strokeColor = _initializer2 && _initializer2();
                this._lineJoin = _initializer3 && _initializer3();
                this._lineCap = _initializer4 && _initializer4();
                this._fillColor = _initializer5 && _initializer5();
                this._miterLimit = _initializer6 && _initializer6();
                this._isDrawing = false;
                this._isNeedUploadData = true;
                this._graphicsUseSubMeshes = [];
                this._instanceMaterialType = InstanceMaterialType.ADD_COLOR;
                this.impl = new Impl(this);
                {
                  this._graphicsNativeProxy = new NativeUIModelProxy();
                }
              }
              onRestore() {
                if (!this.impl) {
                  this._flushAssembler();
                }
              }
              onLoad() {
                super.onLoad();
                {
                  this._graphicsNativeProxy.initModel(this.node);
                  this.model = this._graphicsNativeProxy.getModel();
                }
                this._flushAssembler();
              }
              onEnable() {
                super.onEnable();
                this._updateMtlForGraphics();
              }
              onDestroy() {
                this._sceneGetter = null;
                {
                  this._graphicsNativeProxy.destroy();
                  this.model = null;
                }
                if (this.impl) {
                  this._isDrawing = false;
                  this.impl.clear();
                  this.impl = null;
                }
                super.onDestroy();
              }
              moveTo(x, y) {
                if (!this.impl) {
                  return;
                }
                this.impl.moveTo(x, y);
              }
              lineTo(x, y) {
                if (!this.impl) {
                  return;
                }
                this.impl.lineTo(x, y);
              }
              bezierCurveTo(c1x, c1y, c2x, c2y, x, y) {
                if (!this.impl) {
                  return;
                }
                this.impl.bezierCurveTo(c1x, c1y, c2x, c2y, x, y);
              }
              quadraticCurveTo(cx, cy, x, y) {
                if (!this.impl) {
                  return;
                }
                this.impl.quadraticCurveTo(cx, cy, x, y);
              }
              arc(cx, cy, r, startAngle, endAngle, counterclockwise) {
                if (!this.impl) {
                  return;
                }
                this.impl.arc(cx, cy, r, startAngle, endAngle, counterclockwise);
              }
              ellipse(cx, cy, rx, ry) {
                if (!this.impl) {
                  return;
                }
                this.impl.ellipse(cx, cy, rx, ry);
              }
              circle(cx, cy, r) {
                if (!this.impl) {
                  return;
                }
                this.impl.circle(cx, cy, r);
              }
              rect(x, y, w, h) {
                if (!this.impl) {
                  return;
                }
                this.impl.rect(x, y, w, h);
              }
              roundRect(x, y, w, h, r) {
                if (!this.impl) {
                  return;
                }
                this.impl.roundRect(x, y, w, h, r);
              }
              fillRect(x, y, w, h) {
                this.rect(x, y, w, h);
                this.fill();
              }
              clear() {
                if (!this.impl) {
                  return;
                }
                this.impl.clear();
                this._isDrawing = false;
                {
                  this._graphicsNativeProxy.clear();
                }
                this._markForUpdateRenderData();
              }
              close() {
                if (!this.impl) {
                  return;
                }
                this.impl.close();
              }
              stroke() {
                if (!this._assembler) {
                  this._flushAssembler();
                }
                this._isDrawing = true;
                this._isNeedUploadData = true;
                this._assembler.stroke(this);
              }
              fill() {
                if (!this._assembler) {
                  this._flushAssembler();
                }
                this._isDrawing = true;
                this._isNeedUploadData = true;
                this._assembler.fill(this);
              }
              _updateMtlForGraphics() {
                let mat;
                if (this._customMaterial) {
                  mat = this.getMaterialInstance(0);
                } else {
                  mat = builtinResMgr.get('ui-graphics-material');
                  this.setSharedMaterial(mat, 0);
                  mat = this.getMaterialInstance(0);
                  mat.recompileShaders({
                    USE_LOCAL: true
                  });
                }
              }
              activeSubModel(idx) {
                if (!this.model) {
                  warnID(4500, this.node.name);
                  return;
                }
                if (this.model.subModels.length <= idx) {
                  const gfxDevice = deviceManager.gfxDevice;
                  const vertexBuffer = gfxDevice.createBuffer(new BufferInfo(BufferUsageBit.VERTEX | BufferUsageBit.TRANSFER_DST, MemoryUsageBit.DEVICE, 65535 * stride, stride));
                  const indexBuffer = gfxDevice.createBuffer(new BufferInfo(BufferUsageBit.INDEX | BufferUsageBit.TRANSFER_DST, MemoryUsageBit.DEVICE, 65535 * Uint16Array.BYTES_PER_ELEMENT * 2, Uint16Array.BYTES_PER_ELEMENT));
                  const renderMesh = new RenderingSubMesh([vertexBuffer], attributes, PrimitiveMode.TRIANGLE_LIST, indexBuffer);
                  renderMesh.subMeshIdx = 0;
                  this.model.initSubModel(idx, renderMesh, this.getMaterialInstance(0));
                  this._graphicsUseSubMeshes.push(renderMesh);
                }
              }
              _uploadData() {
                const impl = this.impl;
                if (!impl) {
                  return;
                }
                const renderDataList = impl && impl.getRenderDataList();
                if (renderDataList.length <= 0 || !this.model) {
                  return;
                }
                const subModelList = this.model.subModels;
                for (let i = 0; i < renderDataList.length; i++) {
                  const renderData = renderDataList[i];
                  const ia = subModelList[i].inputAssembler;
                  if (renderData.lastFilledVertex === renderData.vertexStart) {
                    continue;
                  }
                  const vb = new Float32Array(renderData.vData.buffer, 0, renderData.vertexStart * componentPerVertex);
                  ia.vertexBuffers[0].update(vb);
                  ia.vertexCount = renderData.vertexStart;
                  const ib = new Uint16Array(renderData.iData.buffer, 0, renderData.indexStart);
                  ia.indexBuffer.update(ib);
                  ia.indexCount = renderData.indexStart;
                  renderData.lastFilledVertex = renderData.vertexStart;
                  renderData.lastFilledIndex = renderData.indexStart;
                }
                this._isNeedUploadData = false;
              }
              _render(render) {
                if (this._isNeedUploadData) {
                  if (this.impl) {
                    const renderDataList = this.impl.getRenderDataList();
                    const len = this.model.subModels.length;
                    if (renderDataList.length > len) {
                      for (let i = len; i < renderDataList.length; i++) {
                        this.activeSubModel(i);
                      }
                    }
                  }
                  this._uploadData();
                }
                render.commitModel(this, this.model, this.getMaterialInstance(0));
              }
              _flushAssembler() {
                const assembler = Graphics.Assembler.getAssembler(this);
                if (this._assembler !== assembler) {
                  this._assembler = assembler;
                }
              }
              _canRender() {
                if (!super._canRender()) {
                  return false;
                }
                {
                  return this._isDrawing;
                }
              }
              updateRenderer() {
                super.updateRenderer();
                {
                  if (this._isNeedUploadData) {
                    if (this.impl) {
                      const renderDataList = this.impl.getRenderDataList();
                      for (let i = 0; i < renderDataList.length; i++) {
                        renderDataList[i].setRenderDrawInfoAttributes();
                      }
                      this._graphicsNativeProxy.activeSubModels();
                    }
                    this._graphicsNativeProxy.uploadData();
                    this._isNeedUploadData = false;
                  }
                }
              }
              createRenderEntity() {
                return new RenderEntity(RenderEntityType.DYNAMIC);
              }
            }, _class3.LineJoin = LineJoin, _class3.LineCap = LineCap, _class3), (_applyDecoratedDescriptor(_class2.prototype, "lineJoin", [_dec3], Object.getOwnPropertyDescriptor(_class2.prototype, "lineJoin"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "lineCap", [_dec4], Object.getOwnPropertyDescriptor(_class2.prototype, "lineCap"), _class2.prototype), _applyDecoratedDescriptor(_class2.prototype, "color", [override], Object.getOwnPropertyDescriptor(_class2.prototype, "color"), _class2.prototype), _initializer = applyDecoratedInitializer(_class2.prototype, "_lineWidth", [serializable], function () {
              return 1;
            }), _initializer2 = applyDecoratedInitializer(_class2.prototype, "_strokeColor", [serializable], function () {
              return Color.BLACK.clone();
            }), _initializer3 = applyDecoratedInitializer(_class2.prototype, "_lineJoin", [serializable], function () {
              return LineJoin.MITER;
            }), _initializer4 = applyDecoratedInitializer(_class2.prototype, "_lineCap", [serializable], function () {
              return LineCap.BUTT;
            }), _initializer5 = applyDecoratedInitializer(_class2.prototype, "_fillColor", [serializable], function () {
              return Color.WHITE.clone();
            }), _initializer6 = applyDecoratedInitializer(_class2.prototype, "_miterLimit", [serializable], function () {
              return 10;
            })), _class2)) || _class) || _class));
            cclegacy.Graphics = Graphics;

        })
    };
}));
