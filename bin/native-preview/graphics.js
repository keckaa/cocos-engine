System.register(['./base.js', './graphics-DlrADOGT.js', './global-exports-h5aS7I8G.js', './index-DuJlV67f.js', './system-info-DPlhJ1GK.js', './asset.jsb-BaKWAoNp.js', './decorators-slbsje9p.js', './prefab-CPcDRscV.js', './node-event-bdeBGzxc.js', './layers-YjzJ_euR.js', './touch-DooqNo90.js', './asset-enum-TZuqglRl.js', './index.jsb-D91V585t.js', './device-DYzS-TSw.js', './pipeline-sub-state.jsb-BJuV4LAv.js', './deprecated-DSPG3jOD.js', './texture-buffer-pool-BcSRi9pt.js', './renderer-D6GBU838.js', './find-DruSecV1.js', './index.jsb-D7uXUWox.js', './define-BElxFVlb.js', './director-C7LA2CyA.js', './scene-asset.jsb-DPwy4RPu.js', './builtin-res-mgr.jsb-DI_DxWAn.js', './deprecated-DS59_Yaw.js', './camera-component-CNk0vynr.js', './render-texture.jsb-BSaEQkqH.js', './model-renderer-DZX4Dbig.js', './deprecated-DBFjT-9T.js', './instantiate-BAgky8vt.js', './rendering-sub-mesh.jsb-DBGdHOi2.js', './impl-bU6NgPXV.js', './cached-array-YfLDnUmz.js', './murmurhash2_gc-CyPc09FF.js', './move-DhX43gjw.js', './ui-renderer-Cz5uOuyO.js', './sorting-layers-CC2tE0Mf.js'], (function (exports) {
    'use strict';
    var LineJoin, LineCap, Point, PointFlags, Graphics, cclegacy, Color, Vec3;
    return {
        setters: [null, function (module) {
            LineJoin = module.L;
            LineCap = module.a;
            Point = module.P;
            PointFlags = module.b;
            Graphics = module.G;
            exports("Graphics", module.G);
        }, function (module) {
            cclegacy = module.c;
        }, function (module) {
            Color = module.C;
            Vec3 = module.g;
        }, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
        execute: (function () {

            class Aim {
              constructor(i, x, y) {
                this.prev = null;
                this.next = null;
                this.z = null;
                this.prevZ = null;
                this.nextZ = null;
                this.steiner = false;
                this.i = i;
                this.x = x;
                this.y = y;
              }
            }
            function linkedList(datas, start, end, dim, clockwise) {
              let i = 0;
              let last = null;
              if (clockwise === signedArea(datas, start, end, dim) > 0) {
                for (i = start; i < end; i += dim) {
                  last = insertNode(i, datas[i], datas[i + 1], last);
                }
              } else {
                for (i = end - dim; i >= start; i -= dim) {
                  last = insertNode(i, datas[i], datas[i + 1], last);
                }
              }
              if (last && equals(last, last.next)) {
                removeNode(last);
                last = last.next;
              }
              return last;
            }
            function filterPoints(start, end = null) {
              if (!start) {
                return start;
              }
              if (!end) {
                end = start;
              }
              let p = start;
              let again = false;
              do {
                again = false;
                if (!p.steiner && (equals(p, p.next) || area(p.prev, p, p.next) === 0)) {
                  removeNode(p);
                  p = end = p.prev;
                  if (p === p.next) {
                    return null;
                  }
                  again = true;
                } else {
                  p = p.next;
                }
              } while (again || p !== end);
              return end;
            }
            function earcutLinked(ear, triangles, dim, minX, minY, size, pass = 0) {
              if (!ear) {
                return;
              }
              if (!pass && size) {
                indexCurve(ear, minX, minY, size);
              }
              let stop = ear;
              let prev = null;
              let next = null;
              while (ear.prev !== ear.next) {
                prev = ear.prev;
                next = ear.next;
                if (size ? isEarHashed(ear, minX, minY, size) : isEar(ear)) {
                  triangles.push(prev.i / dim);
                  triangles.push(ear.i / dim);
                  triangles.push(next.i / dim);
                  removeNode(ear);
                  ear = next.next;
                  stop = next.next;
                  continue;
                }
                ear = next;
                if (ear === stop) {
                  if (!pass) {
                    earcutLinked(filterPoints(ear), triangles, dim, minX, minY, size, 1);
                  } else if (pass === 1) {
                    ear = cureLocalIntersections(ear, triangles, dim);
                    earcutLinked(ear, triangles, dim, minX, minY, size, 2);
                  } else if (pass === 2) {
                    splitEarcut(ear, triangles, dim, minX, minY, size);
                  }
                  break;
                }
              }
            }
            function isEar(ear) {
              const a = ear.prev;
              const b = ear;
              const c = ear.next;
              if (area(a, b, c) >= 0) {
                return false;
              }
              let p = ear.next.next;
              while (p !== ear.prev) {
                if (pointInTriangle(a.x, a.y, b.x, b.y, c.x, c.y, p.x, p.y) && area(p.prev, p, p.next) >= 0) {
                  return false;
                }
                p = p.next;
              }
              return true;
            }
            function isEarHashed(ear, minX, minY, size) {
              const a = ear.prev;
              const b = ear;
              const c = ear.next;
              if (area(a, b, c) >= 0) {
                return false;
              }
              const minTX = a.x < b.x ? a.x < c.x ? a.x : c.x : b.x < c.x ? b.x : c.x;
              const minTY = a.y < b.y ? a.y < c.y ? a.y : c.y : b.y < c.y ? b.y : c.y;
              const maxTX = a.x > b.x ? a.x > c.x ? a.x : c.x : b.x > c.x ? b.x : c.x;
              const maxTY = a.y > b.y ? a.y > c.y ? a.y : c.y : b.y > c.y ? b.y : c.y;
              const minZ = zOrder(minTX, minTY, minX, minY, size);
              const maxZ = zOrder(maxTX, maxTY, minX, minY, size);
              let p = ear.nextZ;
              while (p && p.z <= maxZ) {
                if (p !== ear.prev && p !== ear.next && pointInTriangle(a.x, a.y, b.x, b.y, c.x, c.y, p.x, p.y) && area(p.prev, p, p.next) >= 0) {
                  return false;
                }
                p = p.nextZ;
              }
              p = ear.prevZ;
              while (p && p.z >= minZ) {
                if (p !== ear.prev && p !== ear.next && pointInTriangle(a.x, a.y, b.x, b.y, c.x, c.y, p.x, p.y) && area(p.prev, p, p.next) >= 0) {
                  return false;
                }
                p = p.prevZ;
              }
              return true;
            }
            function cureLocalIntersections(start, triangles, dim) {
              let p = start;
              do {
                const a = p.prev;
                const b = p.next.next;
                if (!equals(a, b) && intersects(a, p, p.next, b) && locallyInside(a, b) && locallyInside(b, a)) {
                  triangles.push(a.i / dim);
                  triangles.push(p.i / dim);
                  triangles.push(b.i / dim);
                  removeNode(p);
                  removeNode(p.next);
                  p = start = b;
                }
                p = p.next;
              } while (p !== start);
              return p;
            }
            function splitEarcut(start, triangles, dim, minX, minY, size) {
              let a = start;
              do {
                let b = a.next.next;
                while (b !== a.prev) {
                  if (a.i !== b.i && isValidDiagonal(a, b)) {
                    let c = splitPolygon(a, b);
                    a = filterPoints(a, a.next);
                    c = filterPoints(c, c.next);
                    earcutLinked(a, triangles, dim, minX, minY, size);
                    earcutLinked(c, triangles, dim, minX, minY, size);
                    return;
                  }
                  b = b.next;
                }
                a = a.next;
              } while (a !== start);
            }
            function indexCurve(start, minX, minY, size) {
              let p = start;
              do {
                if (p.z === null) {
                  p.z = zOrder(p.x, p.y, minX, minY, size);
                }
                p.prevZ = p.prev;
                p.nextZ = p.next;
                p = p.next;
              } while (p !== start);
              p.prevZ.nextZ = null;
              p.prevZ = null;
              sortLinked(p);
            }
            function sortLinked(list) {
              let i = 0;
              let p = null;
              let q = null;
              let e = null;
              let tail = null;
              let numMerges = 0;
              let pSize = 0;
              let qSize = 0;
              let inSize = 1;
              do {
                p = list;
                list = null;
                tail = null;
                numMerges = 0;
                while (p) {
                  numMerges++;
                  q = p;
                  pSize = 0;
                  for (i = 0; i < inSize; i++) {
                    pSize++;
                    q = q.nextZ;
                    if (!q) {
                      break;
                    }
                  }
                  qSize = inSize;
                  while (pSize > 0 || qSize > 0 && q) {
                    if (pSize === 0) {
                      e = q;
                      q = q.nextZ;
                      qSize--;
                    } else if (qSize === 0 || !q) {
                      e = p;
                      p = p.nextZ;
                      pSize--;
                    } else if (p.z <= q.z) {
                      e = p;
                      p = p.nextZ;
                      pSize--;
                    } else {
                      e = q;
                      q = q.nextZ;
                      qSize--;
                    }
                    if (tail) {
                      tail.nextZ = e;
                    } else {
                      list = e;
                    }
                    e.prevZ = tail;
                    tail = e;
                  }
                  p = q;
                }
                tail.nextZ = null;
                inSize *= 2;
              } while (numMerges > 1);
              return list;
            }
            function zOrder(x, y, minX, minY, size) {
              x = 32767 * (x - minX) / size;
              y = 32767 * (y - minY) / size;
              x = (x | x << 8) & 0x00FF00FF;
              x = (x | x << 4) & 0x0F0F0F0F;
              x = (x | x << 2) & 0x33333333;
              x = (x | x << 1) & 0x55555555;
              y = (y | y << 8) & 0x00FF00FF;
              y = (y | y << 4) & 0x0F0F0F0F;
              y = (y | y << 2) & 0x33333333;
              y = (y | y << 1) & 0x55555555;
              return x | y << 1;
            }
            function pointInTriangle(ax, ay, bx, by, cx, cy, px, py) {
              return (cx - px) * (ay - py) - (ax - px) * (cy - py) >= 0 && (ax - px) * (by - py) - (bx - px) * (ay - py) >= 0 && (bx - px) * (cy - py) - (cx - px) * (by - py) >= 0;
            }
            function isValidDiagonal(a, b) {
              return a.next.i !== b.i && a.prev.i !== b.i && !intersectsPolygon(a, b) && locallyInside(a, b) && locallyInside(b, a) && middleInside(a, b);
            }
            function area(p, q, r) {
              return (q.y - p.y) * (r.x - q.x) - (q.x - p.x) * (r.y - q.y);
            }
            function equals(p1, p2) {
              return p1.x === p2.x && p1.y === p2.y;
            }
            function intersects(p1, q1, p2, q2) {
              if (equals(p1, q1) && equals(p2, q2) || equals(p1, q2) && equals(p2, q1)) {
                return true;
              }
              return area(p1, q1, p2) > 0 !== area(p1, q1, q2) > 0 && area(p2, q2, p1) > 0 !== area(p2, q2, q1) > 0;
            }
            function intersectsPolygon(a, b) {
              let p = a;
              do {
                if (p.i !== a.i && p.next.i !== a.i && p.i !== b.i && p.next.i !== b.i && intersects(p, p.next, a, b)) {
                  return true;
                }
                p = p.next;
              } while (p !== a);
              return false;
            }
            function locallyInside(a, b) {
              return area(a.prev, a, a.next) < 0 ? area(a, b, a.next) >= 0 && area(a, a.prev, b) >= 0 : area(a, b, a.prev) < 0 || area(a, a.next, b) < 0;
            }
            function middleInside(a, b) {
              let p = a;
              let inside = false;
              const px = (a.x + b.x) / 2;
              const py = (a.y + b.y) / 2;
              do {
                if (p.y > py !== p.next.y > py && px < (p.next.x - p.x) * (py - p.y) / (p.next.y - p.y) + p.x) {
                  inside = !inside;
                }
                p = p.next;
              } while (p !== a);
              return inside;
            }
            function splitPolygon(a, b) {
              const a2 = new Aim(a.i, a.x, a.y);
              const b2 = new Aim(b.i, b.x, b.y);
              const an = a.next;
              const bp = b.prev;
              a.next = b;
              b.prev = a;
              a2.next = an;
              an.prev = a2;
              b2.next = a2;
              a2.prev = b2;
              bp.next = b2;
              b2.prev = bp;
              return b2;
            }
            function insertNode(i, x, y, last) {
              const p = new Aim(i, x, y);
              if (!last) {
                p.prev = p;
                p.next = p;
              } else {
                p.next = last.next;
                p.prev = last;
                last.next.prev = p;
                last.next = p;
              }
              return p;
            }
            function removeNode(p) {
              p.next.prev = p.prev;
              p.prev.next = p.next;
              if (p.prevZ) {
                p.prevZ.nextZ = p.nextZ;
              }
              if (p.nextZ) {
                p.nextZ.prevZ = p.prevZ;
              }
            }
            function signedArea(datas, start, end, dim) {
              let sum = 0;
              for (let i = start, j = end - dim; i < end; i += dim) {
                sum += (datas[j] - datas[i]) * (datas[i + 1] + datas[j + 1]);
                j = i;
              }
              return sum;
            }
            function earcut(datas, holeIndices, dim) {
              dim = dim || 3;
              const outerLen = datas.length;
              let outerNode = linkedList(datas, 0, outerLen, dim, true);
              const triangles = [];
              if (!outerNode) {
                return triangles;
              }
              let minX = 0;
              let minY = 0;
              let maxX = 0;
              let maxY = 0;
              let x = 0;
              let y = 0;
              let size = 0;
              if (datas.length > 80 * dim) {
                minX = maxX = datas[0];
                minY = maxY = datas[1];
                for (let i = dim; i < outerLen; i += dim) {
                  x = datas[i];
                  y = datas[i + 1];
                  if (x < minX) {
                    minX = x;
                  }
                  if (y < minY) {
                    minY = y;
                  }
                  if (x > maxX) {
                    maxX = x;
                  }
                  if (y > maxY) {
                    maxY = y;
                  }
                }
                size = Math.max(maxX - minX, maxY - minY);
              }
              earcutLinked(outerNode, triangles, dim, minX, minY, size);
              return triangles;
            }

            const MAX_VERTEX = 65535;
            const MAX_INDICES = MAX_VERTEX * 2;
            const PI = Math.PI;
            const min = Math.min;
            const max = Math.max;
            const ceil = Math.ceil;
            const acos = Math.acos;
            const cos = Math.cos;
            const sin = Math.sin;
            const atan2 = Math.atan2;
            const attrBytes = 8;
            let _renderData = null;
            let _impl = null;
            const _curColor = new Color();
            const vec3_temps = [];
            for (let i = 0; i < 4; i++) {
              vec3_temps.push(new Vec3());
            }
            function curveDivs(r, arc, tol) {
              const da = acos(r / (r + tol)) * 2.0;
              return max(2, ceil(arc / da));
            }
            function clamp(v, minNum, maxNum) {
              if (v < minNum) {
                return minNum;
              } else if (v > maxNum) {
                return maxNum;
              }
              return v;
            }
            class GraphicsAssembler {
              updateRenderData(graphics) {
                {
                  if (graphics.renderData) {
                    graphics.renderData.material = graphics.getMaterialInstance(0);
                  }
                }
              }
              getRenderData(graphics, vertexCount) {
                if (!_impl) {
                  return null;
                }
                const renderDataList = _impl.getRenderDataList();
                let renderData = renderDataList[_impl.dataOffset];
                if (!renderData) {
                  return null;
                }
                let meshBuffer = renderData;
                const maxVertexCount = meshBuffer ? meshBuffer.vertexStart + vertexCount : 0;
                if (maxVertexCount > MAX_VERTEX || maxVertexCount * 3 > MAX_INDICES) {
                  ++_impl.dataOffset;
                  if (_impl.dataOffset < renderDataList.length) {
                    renderData = renderDataList[_impl.dataOffset];
                  } else {
                    renderData = _impl.requestRenderData();
                    renderDataList[_impl.dataOffset] = renderData;
                  }
                  meshBuffer = renderData;
                }
                if (meshBuffer && meshBuffer.vertexCount < maxVertexCount) {
                  meshBuffer.request(vertexCount, vertexCount * 3);
                }
                return renderData;
              }
              stroke(graphics) {
                Color.copy(_curColor, graphics.strokeColor);
                if (!graphics.impl) {
                  return;
                }
                this._flattenPaths(graphics.impl);
                this._expandStroke(graphics);
                graphics.impl.updatePathOffset = true;
                this.end(graphics);
              }
              fill(graphics) {
                Color.copy(_curColor, graphics.fillColor);
                this._expandFill(graphics);
                if (graphics.impl) {
                  graphics.impl.updatePathOffset = true;
                }
                this.end(graphics);
              }
              end(graphics) {
                graphics._markForUpdateRenderData();
              }
              _expandStroke(graphics) {
                const w = graphics.lineWidth * 0.5;
                const lineCap = graphics.lineCap;
                const lineJoin = graphics.lineJoin;
                const miterLimit = graphics.miterLimit;
                _impl = graphics.impl;
                if (!_impl) {
                  return;
                }
                const nCap = curveDivs(w, PI, _impl.tessTol);
                this._calculateJoins(_impl, w, lineJoin, miterLimit);
                const paths = _impl.paths;
                let vertexCount = 0;
                for (let i = _impl.pathOffset, l = _impl.pathLength; i < l; i++) {
                  const path = paths[i];
                  const pointsLength = path.points.length;
                  if (lineJoin === LineJoin.ROUND) {
                    vertexCount += (pointsLength + path.bevel * (nCap + 2) + 1) * 2;
                  } else {
                    vertexCount += (pointsLength + path.bevel * 5 + 1) * 2;
                  }
                  if (!path.closed) {
                    if (lineCap === LineCap.ROUND) {
                      vertexCount += (nCap * 2 + 2) * 2;
                    } else {
                      vertexCount += (3 + 3) * 2;
                    }
                  }
                }
                const meshBuffer = _renderData = this.getRenderData(graphics, vertexCount);
                if (!meshBuffer) {
                  return;
                }
                const vData = meshBuffer.vData;
                const iData = meshBuffer.iData;
                for (let i = _impl.pathOffset, l = _impl.pathLength; i < l; i++) {
                  const path = paths[i];
                  const pts = path.points;
                  const pointsLength = pts.length;
                  const offset = meshBuffer.vertexStart;
                  let p0;
                  let p1;
                  let start = 0;
                  let end = 0;
                  const loop = path.closed;
                  if (loop) {
                    p0 = pts[pointsLength - 1];
                    p1 = pts[0];
                    start = 0;
                    end = pointsLength;
                  } else {
                    p0 = pts[0];
                    p1 = pts[1];
                    start = 1;
                    end = pointsLength - 1;
                  }
                  p1 = p1 || p0;
                  if (!loop) {
                    const dPos = new Point(p1.x, p1.y);
                    dPos.subtract(p0);
                    dPos.normalize();
                    const dx = dPos.x;
                    const dy = dPos.y;
                    if (lineCap === LineCap.BUTT) {
                      this._buttCapStart(p0, dx, dy, w, 0);
                    } else if (lineCap === LineCap.SQUARE) {
                      this._buttCapStart(p0, dx, dy, w, w);
                    } else if (lineCap === LineCap.ROUND) {
                      this._roundCapStart(p0, dx, dy, w, nCap);
                    }
                  }
                  for (let j = start; j < end; ++j) {
                    if (lineJoin === LineJoin.ROUND) {
                      this._roundJoin(p0, p1, w, w, nCap);
                    } else if ((p1.flags & (PointFlags.PT_BEVEL | PointFlags.PT_INNERBEVEL)) !== 0) {
                      this._bevelJoin(p0, p1, w, w);
                    } else {
                      this._vSet(p1.x + p1.dmx * w, p1.y + p1.dmy * w, 1);
                      this._vSet(p1.x - p1.dmx * w, p1.y - p1.dmy * w, -1);
                    }
                    p0 = p1;
                    p1 = pts[j + 1];
                  }
                  if (loop) {
                    const vDataOffset = offset * attrBytes;
                    this._vSet(vData[vDataOffset], vData[vDataOffset + 1], 1);
                    this._vSet(vData[vDataOffset + attrBytes], vData[vDataOffset + attrBytes + 1], -1);
                  } else {
                    const dPos = new Point(p1.x, p1.y);
                    dPos.subtract(p0);
                    dPos.normalize();
                    const dx = dPos.x;
                    const dy = dPos.y;
                    if (lineCap === LineCap.BUTT) {
                      this._buttCapEnd(p1, dx, dy, w, 0);
                    } else if (lineCap === LineCap.SQUARE) {
                      this._buttCapEnd(p1, dx, dy, w, w);
                    } else if (lineCap === LineCap.ROUND) {
                      this._roundCapEnd(p1, dx, dy, w, nCap);
                    }
                  }
                  let indicesOffset = meshBuffer.indexStart;
                  for (let begin = offset + 2, over = meshBuffer.vertexStart; begin < over; begin++) {
                    iData[indicesOffset++] = begin - 2;
                    iData[indicesOffset++] = begin - 1;
                    iData[indicesOffset++] = begin;
                  }
                  meshBuffer.indexStart = indicesOffset;
                }
                _renderData = null;
                _impl = null;
              }
              _expandFill(graphics) {
                _impl = graphics.impl;
                if (!_impl) {
                  return;
                }
                const paths = _impl.paths;
                let vertexCount = 0;
                for (let i = _impl.pathOffset, l = _impl.pathLength; i < l; i++) {
                  const path = paths[i];
                  const pointsLength = path.points.length;
                  vertexCount += pointsLength;
                }
                const renderData = _renderData = this.getRenderData(graphics, vertexCount);
                if (!renderData) {
                  return;
                }
                const meshBuffer = renderData;
                const vData = meshBuffer.vData;
                const iData = meshBuffer.iData;
                for (let i = _impl.pathOffset, l = _impl.pathLength; i < l; i++) {
                  const path = paths[i];
                  const pts = path.points;
                  const pointsLength = pts.length;
                  if (pointsLength === 0) {
                    continue;
                  }
                  const vertexOffset = renderData.vertexStart;
                  for (let j = 0; j < pointsLength; ++j) {
                    this._vSet(pts[j].x, pts[j].y);
                  }
                  let indicesOffset = renderData.indexStart;
                  if (path.complex) {
                    const earcutData = [];
                    for (let j = vertexOffset, end = renderData.vertexStart; j < end; j++) {
                      let vDataOffset = j * attrBytes;
                      earcutData.push(vData[vDataOffset++]);
                      earcutData.push(vData[vDataOffset++]);
                      earcutData.push(vData[vDataOffset++]);
                    }
                    const newIndices = earcut(earcutData, null, 3);
                    if (!newIndices || newIndices.length === 0) {
                      continue;
                    }
                    for (let j = 0, nIndices = newIndices.length; j < nIndices; j++) {
                      iData[indicesOffset++] = newIndices[j] + vertexOffset;
                    }
                  } else {
                    const first = vertexOffset;
                    for (let start = vertexOffset + 2, end = meshBuffer.vertexStart; start < end; start++) {
                      iData[indicesOffset++] = first;
                      iData[indicesOffset++] = start - 1;
                      iData[indicesOffset++] = start;
                    }
                  }
                  meshBuffer.indexStart = indicesOffset;
                }
                _renderData = null;
                _impl = null;
              }
              _calculateJoins(impl, w, lineJoin, miterLimit) {
                let iw = 0.0;
                if (w > 0.0) {
                  iw = 1 / w;
                }
                const paths = impl.paths;
                for (let i = impl.pathOffset, l = impl.pathLength; i < l; i++) {
                  const path = paths[i];
                  const pts = path.points;
                  const ptsLength = pts.length;
                  let p0 = pts[ptsLength - 1];
                  let p1 = pts[0];
                  path.bevel = 0;
                  for (let j = 0; j < ptsLength; j++) {
                    let dmr2 = 0;
                    let cross = 0;
                    let limit = 0;
                    const dlx0 = p0.dy;
                    const dly0 = -p0.dx;
                    const dlx1 = p1.dy;
                    const dly1 = -p1.dx;
                    p1.dmx = (dlx0 + dlx1) * 0.5;
                    p1.dmy = (dly0 + dly1) * 0.5;
                    dmr2 = p1.dmx * p1.dmx + p1.dmy * p1.dmy;
                    if (dmr2 > 0.000001) {
                      let scale = 1 / dmr2;
                      if (scale > 600) {
                        scale = 600;
                      }
                      p1.dmx *= scale;
                      p1.dmy *= scale;
                    }
                    cross = p1.dx * p0.dy - p0.dx * p1.dy;
                    if (cross > 0) {
                      p1.flags |= PointFlags.PT_LEFT;
                    }
                    limit = max(11, min(p0.len, p1.len) * iw);
                    if (dmr2 * limit * limit < 1) {
                      p1.flags |= PointFlags.PT_INNERBEVEL;
                    }
                    if (p1.flags & PointFlags.PT_CORNER) {
                      if (dmr2 * miterLimit * miterLimit < 1 || lineJoin === LineJoin.BEVEL || lineJoin === LineJoin.ROUND) {
                        p1.flags |= PointFlags.PT_BEVEL;
                      }
                    }
                    if ((p1.flags & (PointFlags.PT_BEVEL | PointFlags.PT_INNERBEVEL)) !== 0) {
                      path.bevel++;
                    }
                    p0 = p1;
                    p1 = pts[j + 1];
                  }
                }
              }
              _flattenPaths(impl) {
                const paths = impl.paths;
                for (let i = impl.pathOffset, l = impl.pathLength; i < l; i++) {
                  const path = paths[i];
                  const pts = path.points;
                  let p0 = pts[pts.length - 1];
                  let p1 = pts[0];
                  if (pts.length > 2 && p0.equals(p1)) {
                    path.closed = true;
                    pts.pop();
                    p0 = pts[pts.length - 1];
                  }
                  for (let j = 0, size = pts.length; j < size; j++) {
                    const dPos = new Point(p1.x, p1.y);
                    dPos.subtract(p0);
                    p0.len = dPos.length();
                    if (dPos.x || dPos.y) {
                      dPos.normalize();
                    }
                    p0.dx = dPos.x;
                    p0.dy = dPos.y;
                    p0 = p1;
                    p1 = pts[j + 1];
                  }
                }
              }
              _chooseBevel(bevel, p0, p1, w) {
                const x = p1.x;
                const y = p1.y;
                let x0 = 0;
                let y0 = 0;
                let x1 = 0;
                let y1 = 0;
                if (bevel !== 0) {
                  x0 = x + p0.dy * w;
                  y0 = y - p0.dx * w;
                  x1 = x + p1.dy * w;
                  y1 = y - p1.dx * w;
                } else {
                  x0 = x1 = x + p1.dmx * w;
                  y0 = y1 = y + p1.dmy * w;
                }
                return [x0, y0, x1, y1];
              }
              _buttCapStart(p, dx, dy, w, d) {
                const px = p.x - dx * d;
                const py = p.y - dy * d;
                const dlx = dy;
                const dly = -dx;
                this._vSet(px + dlx * w, py + dly * w, 1);
                this._vSet(px - dlx * w, py - dly * w, -1);
              }
              _buttCapEnd(p, dx, dy, w, d) {
                const px = p.x + dx * d;
                const py = p.y + dy * d;
                const dlx = dy;
                const dly = -dx;
                this._vSet(px + dlx * w, py + dly * w, 1);
                this._vSet(px - dlx * w, py - dly * w, -1);
              }
              _roundCapStart(p, dx, dy, w, nCap) {
                const px = p.x;
                const py = p.y;
                const dlx = dy;
                const dly = -dx;
                for (let i = 0; i < nCap; i++) {
                  const a = i / (nCap - 1) * PI;
                  const ax = cos(a) * w;
                  const ay = sin(a) * w;
                  this._vSet(px - dlx * ax - dx * ay, py - dly * ax - dy * ay, 1);
                  this._vSet(px, py, 0);
                }
                this._vSet(px + dlx * w, py + dly * w, 1);
                this._vSet(px - dlx * w, py - dly * w, -1);
              }
              _roundCapEnd(p, dx, dy, w, nCap) {
                const px = p.x;
                const py = p.y;
                const dlx = dy;
                const dly = -dx;
                this._vSet(px + dlx * w, py + dly * w, 1);
                this._vSet(px - dlx * w, py - dly * w, -1);
                for (let i = 0; i < nCap; i++) {
                  const a = i / (nCap - 1) * PI;
                  const ax = cos(a) * w;
                  const ay = sin(a) * w;
                  this._vSet(px, py, 0);
                  this._vSet(px - dlx * ax + dx * ay, py - dly * ax + dy * ay, 1);
                }
              }
              _roundJoin(p0, p1, lw, rw, nCap) {
                const dlx0 = p0.dy;
                const dly0 = -p0.dx;
                const dlx1 = p1.dy;
                const dly1 = -p1.dx;
                const p1x = p1.x;
                const p1y = p1.y;
                if ((p1.flags & PointFlags.PT_LEFT) !== 0) {
                  const out = this._chooseBevel(p1.flags & PointFlags.PT_INNERBEVEL, p0, p1, lw);
                  const lx0 = out[0];
                  const ly0 = out[1];
                  const lx1 = out[2];
                  const ly1 = out[3];
                  const a0 = atan2(-dly0, -dlx0);
                  let a1 = atan2(-dly1, -dlx1);
                  if (a1 > a0) {
                    a1 -= PI * 2;
                  }
                  this._vSet(lx0, ly0, 1);
                  this._vSet(p1x - dlx0 * rw, p1.y - dly0 * rw, -1);
                  const n = clamp(ceil((a0 - a1) / PI) * nCap, 2, nCap);
                  for (let i = 0; i < n; i++) {
                    const u = i / (n - 1);
                    const a = a0 + u * (a1 - a0);
                    const rx = p1x + cos(a) * rw;
                    const ry = p1y + sin(a) * rw;
                    this._vSet(p1x, p1y, 0);
                    this._vSet(rx, ry, -1);
                  }
                  this._vSet(lx1, ly1, 1);
                  this._vSet(p1x - dlx1 * rw, p1y - dly1 * rw, -1);
                } else {
                  const out = this._chooseBevel(p1.flags & PointFlags.PT_INNERBEVEL, p0, p1, -rw);
                  const rx0 = out[0];
                  const ry0 = out[1];
                  const rx1 = out[2];
                  const ry1 = out[3];
                  const a0 = atan2(dly0, dlx0);
                  let a1 = atan2(dly1, dlx1);
                  if (a1 < a0) {
                    a1 += PI * 2;
                  }
                  this._vSet(p1x + dlx0 * rw, p1y + dly0 * rw, 1);
                  this._vSet(rx0, ry0, -1);
                  const n = clamp(ceil((a1 - a0) / PI) * nCap, 2, nCap);
                  for (let i = 0; i < n; i++) {
                    const u = i / (n - 1);
                    const a = a0 + u * (a1 - a0);
                    const lx = p1x + cos(a) * lw;
                    const ly = p1y + sin(a) * lw;
                    this._vSet(lx, ly, 1);
                    this._vSet(p1x, p1y, 0);
                  }
                  this._vSet(p1x + dlx1 * rw, p1y + dly1 * rw, 1);
                  this._vSet(rx1, ry1, -1);
                }
              }
              _bevelJoin(p0, p1, lw, rw) {
                let rx0 = 0;
                let ry0 = 0;
                let rx1 = 0;
                let ry1 = 0;
                let lx0 = 0;
                let ly0 = 0;
                let lx1 = 0;
                let ly1 = 0;
                const dlx0 = p0.dy;
                const dly0 = -p0.dx;
                const dlx1 = p1.dy;
                const dly1 = -p1.dx;
                if (p1.flags & PointFlags.PT_LEFT) {
                  const out = this._chooseBevel(p1.flags & PointFlags.PT_INNERBEVEL, p0, p1, lw);
                  lx0 = out[0];
                  ly0 = out[1];
                  lx1 = out[2];
                  ly1 = out[3];
                  this._vSet(lx0, ly0, 1);
                  this._vSet(p1.x - dlx0 * rw, p1.y - dly0 * rw, -1);
                  this._vSet(lx1, ly1, 1);
                  this._vSet(p1.x - dlx1 * rw, p1.y - dly1 * rw, -1);
                } else {
                  const out = this._chooseBevel(p1.flags & PointFlags.PT_INNERBEVEL, p0, p1, -rw);
                  rx0 = out[0];
                  ry0 = out[1];
                  rx1 = out[2];
                  ry1 = out[3];
                  this._vSet(p1.x + dlx0 * lw, p1.y + dly0 * lw, 1);
                  this._vSet(rx0, ry0, -1);
                  this._vSet(p1.x + dlx1 * lw, p1.y + dly1 * lw, 1);
                  this._vSet(rx1, ry1, -1);
                }
              }
              _vSet(x, y, distance = 0) {
                if (!_renderData) {
                  return;
                }
                const meshBuffer = _renderData;
                let dataOffset = meshBuffer.vertexStart * attrBytes;
                const vData = meshBuffer.vData;
                vData[dataOffset++] = x;
                vData[dataOffset++] = y;
                vData[dataOffset++] = 0;
                Color.toArray(vData, _curColor, dataOffset);
                dataOffset += 4;
                vData[dataOffset++] = distance;
                meshBuffer.vertexStart++;
              }
            }
            const graphicsAssembler = new GraphicsAssembler();

            const graphicsAssemblerManager = exports("graphicsAssembler", {
              getAssembler(sprite) {
                return graphicsAssembler;
              }
            });
            Graphics.Assembler = graphicsAssemblerManager;

            cclegacy.UI.graphicsAssembler = graphicsAssemblerManager;

        })
    };
}));
