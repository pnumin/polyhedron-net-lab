(function (global) {
  const THREE = global.THREE;
  const NetLab = (global.NetLab = global.NetLab || {});

  const SHAPE_DEFS = [
  {
    id: 'tetrahedron',
    name: '정사면체 (삼각뿔)',
    shortName: '정사면체',
    icon: '△',
    color: '#0ea5e9',
    category: '정다면체',
    faces: 4,
    edges: 6,
    vertices: 4,
    euler: '4 − 6 + 4 = 2',
    stringType: '지그재그형',
    propertyDesc: '모든 면이 합동인 정삼각형이고, 한 꼭짓점에 모인 면이 3개로 모두 같은 정다면체입니다.',
    netDesc: '합동인 정삼각형 4개를 지그재그(큰 정삼각형 분할) 형태로 배치해 실을 당겨 완성합니다.',
    inquiryDesc: '밑면에 평행하게 자른 단면은 정삼각형입니다. 왜 정사면체가 정다면체인지 두 가지 조건으로 설명해 보세요.'
  },
  {
    id: 'cube',
    name: '정육면체',
    shortName: '정육면체',
    icon: '□',
    color: '#10b981',
    category: '정다면체',
    faces: 6,
    edges: 12,
    vertices: 8,
    euler: '8 − 12 + 6 = 2',
    stringType: '지그재그형',
    propertyDesc: '모든 면이 합동인 정사각형이고, 한 꼭짓점에 모인 면이 3개로 모두 같은 정다면체(정사각기둥)입니다.',
    netDesc: '합동인 정사각형 6개가 계단 모양으로 이어진 전개도를 지그재그 실로 감아 올립니다.',
    inquiryDesc: '밑면에 평행한 단면은 정사각형입니다. 마주 보는 면이 서로 평행하고 합동임을 관찰해 보세요.'
  },
  {
    id: 'cuboid',
    name: '직육면체',
    shortName: '직육면체',
    icon: '▭',
    color: '#8b5cf6',
    category: '다면체 (사각기둥)',
    faces: 6,
    edges: 12,
    vertices: 8,
    euler: '8 − 12 + 6 = 2',
    stringType: '지그재그형',
    propertyDesc: '6개의 면이 모두 직사각형인 사각기둥(육면체)입니다. 면의 크기가 모두 같지는 않아 정다면체는 아닙니다.',
    netDesc: '중앙 기둥(4면)과 양옆 날개(2면)로 이루어진 십자(+)형 직사각형 6개 전개도입니다.',
    inquiryDesc: '한 꼭짓점에 모인 면이 3개인데도 왜 정다면체가 아닌지 정육면체와 비교해 설명해 보세요.'
  },
  {
    id: 'octahedron',
    name: '정팔면체',
    shortName: '정팔면체',
    icon: '◇',
    color: '#ec4899',
    category: '정다면체',
    faces: 8,
    edges: 12,
    vertices: 6,
    euler: '6 − 12 + 8 = 2',
    stringType: '지그재그형',
    propertyDesc: '모든 면이 합동인 정삼각형이고, 한 꼭짓점에 모인 면이 4개로 모두 같은 정다면체입니다.',
    netDesc: '합동인 정삼각형 8개가 사선 형태로 이어져 있으며, 실을 당기면 대칭 입체로 접힙니다.',
    inquiryDesc: '정사면체와 마찬가지로 정삼각형으로만 이루어졌지만, 한 꼭짓점에 모인 면의 개수가 어떻게 다른지 비교해 보세요.'
  },
  {
    id: 'hex_prism',
    name: '육각기둥',
    shortName: '육각기둥',
    icon: '⬡',
    color: '#f59e0b',
    category: '다면체 (각기둥)',
    faces: 8,
    edges: 18,
    vertices: 12,
    euler: '12 − 18 + 8 = 2',
    stringType: '원형 모아당기기',
    propertyDesc: '서로 평행하고 합동인 두 밑면이 정육각형이고, 6개의 옆면이 모두 직사각형인 팔면체(각기둥)입니다.',
    netDesc: '정육각형 밑면 2개와 직사각형 옆면 6개가 방사형으로 펼쳐진 전개도를 원형 실로 모아 당깁니다.',
    inquiryDesc: 'n각기둥의 면(n+2), 모서리(3n), 꼭짓점(2n) 공식이 육각기둥(n=6)에서 성립하는지 직접 세어 확인해 보세요.'
  },
  {
    id: 'cylinder',
    name: '원기둥',
    shortName: '원기둥',
    icon: '◯',
    color: '#ef4444',
    category: '회전체',
    faces: 3,
    edges: 2,
    vertices: 0,
    euler: '회전체 (다각형 면이 아님)',
    stringType: '코르셋 교차형',
    propertyDesc: '직사각형을 한 변(회전축)을 중심으로 1회전 시켜 얻은 회전체입니다. 다각형으로만 둘러싸이지 않아 다면체가 아닙니다.',
    netDesc: '직사각형 옆면과 원형 밑면 2개로 구성되며, 옆면 가로 길이는 밑면의 원주(2πr)와 같습니다.',
    inquiryDesc: '단면 보기에서 회전축에 수직인 단면(원)과 회전축을 포함하는 단면(직사각형)의 모양을 비교해 설명해 보세요.'
  },
  {
    id: 'pent_pyramid',
    name: '오각뿔',
    shortName: '오각뿔',
    icon: '★',
    color: '#14b8a6',
    category: '다면체 (각뿔)',
    faces: 6,
    edges: 10,
    vertices: 6,
    euler: '6 − 10 + 6 = 2',
    stringType: '원형 모아당기기',
    propertyDesc: '밑면이 정오각형이고 5개의 옆면이 모두 삼각형인 육면체(각뿔)입니다.',
    netDesc: '정오각형 밑면과 삼각형 5개가 별 모양으로 펼쳐진 전개도를 원형으로 꿰어 위로 당깁니다.',
    inquiryDesc: 'n각뿔의 면(n+1), 모서리(2n), 꼭짓점(n+1) 개수가 오각뿔(n=5)에서 성립하는지 확인해 보세요.'
  }
];

const Y_AXIS = new THREE.Vector3(0, 1, 0);

/**
 * Create a 2D polygon mesh in the XZ plane (normal +Y), plus optional crease/border lines.
 */
function createPolygonFace(pointsXZ, material, showCrease = true) {
  const group = new THREE.Group();

  const shape = new THREE.Shape();
  // Map (x, z) -> Shape(x, -z) so rotating -PI/2 around X puts it back to (x, 0, z)
  shape.moveTo(pointsXZ[0].x, -pointsXZ[0].z);
  for (let i = 1; i < pointsXZ.length; i++) {
    shape.lineTo(pointsXZ[i].x, -pointsXZ[i].z);
  }
  shape.closePath();

  const geom = new THREE.ShapeGeometry(shape);
  geom.rotateX(-Math.PI / 2);

  const mesh = new THREE.Mesh(geom, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);

  // Subtle paper border
  const borderPts = [...pointsXZ, pointsXZ[0]].map((p) => new THREE.Vector3(p.x, 0.004, p.z));
  const borderGeom = new THREE.BufferGeometry().setFromPoints(borderPts);
  const borderMat = new THREE.LineBasicMaterial({
    color: 0x1e293b,
    transparent: true,
    opacity: showCrease ? 0.55 : 0.2
  });
  const borderLine = new THREE.Line(borderGeom, borderMat);
  borderLine.userData.isCrease = true;
  group.add(borderLine);

  return group;
}

/**
 * Attach a child face hinge along edge A -> B (ordered CCW around +Y in parent's XZ plane).
 * Rotating the returned hinge around its local +Z axis by +angle folds the child UPWARD (+Y) and INWARD.
 */
function createEdgeHinge(parentGroup, A, B, targetAngle) {
  const mid = new THREE.Vector3().addVectors(A, B).multiplyScalar(0.5);
  const edgeDir = new THREE.Vector3().subVectors(B, A).normalize();
  const outward = new THREE.Vector3().crossVectors(edgeDir, Y_AXIS).normalize();
  const zAxis = edgeDir.clone().negate();

  const basis = new THREE.Matrix4().makeBasis(outward, Y_AXIS, zAxis);
  const frame = new THREE.Group();
  frame.position.copy(mid);
  frame.quaternion.setFromRotationMatrix(basis);
  parentGroup.add(frame);

  const hinge = new THREE.Group();
  frame.add(hinge);
  return { hinge, targetAngle, edgeLength: A.distanceTo(B) };
}

/**
 * Helper to create a small hole marker (ring + anchor object for world-position string tracking).
 */
function addHoleAnchor(parentGroup, x, z, holeGroupList) {
  const anchor = new THREE.Object3D();
  anchor.position.set(x, 0.012, z);
  parentGroup.add(anchor);

  const ringGeom = new THREE.RingGeometry(0.032, 0.056, 16);
  ringGeom.rotateX(-Math.PI / 2);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x0f172a,
    side: THREE.DoubleSide
  });
  const ring = new THREE.Mesh(ringGeom, ringMat);
  ring.position.set(x, 0.008, z);
  ring.userData.isHole = true;
  parentGroup.add(ring);

  holeGroupList.push({ anchor, ring });
  return anchor;
}

function regularPolygonXZ(sides, radius, startAngle = 0) {
  const pts = [];
  for (let i = 0; i < sides; i++) {
    const a = startAngle + (i * 2 * Math.PI) / sides;
    // CCW when viewed from +Y: x = r cos(a), z = -r sin(a)
    pts.push(new THREE.Vector3(radius * Math.cos(a), 0, -radius * Math.sin(a)));
  }
  return pts;
}

function rectXZ(x0, x1, z0, z1) {
  // CCW in XZ: (x0,z1) -> (x1,z1) -> (x1,z0) -> (x0,z0)
  return [
    new THREE.Vector3(x0, 0, z1),
    new THREE.Vector3(x1, 0, z1),
    new THREE.Vector3(x1, 0, z0),
    new THREE.Vector3(x0, 0, z0)
  ];
}

function eqTriangleFromEdge(len) {
  const h = (Math.sqrt(3) / 2) * len;
  // Attached along x=0, z from -len/2 to +len/2, tip at (h, 0, 0)
  // CCW in XZ: (0, len/2) -> (h, 0) -> (0, -len/2)
  return [
    new THREE.Vector3(0, 0, len / 2),
    new THREE.Vector3(h, 0, 0),
    new THREE.Vector3(0, 0, -len / 2)
  ];
}

/**
 * Build the 3D folding model for a given shapeId.
 * Returns { root, hinges, stringAnchors, pullOriginType, update(t), materials, holeObjects }
 */
  function buildShapeModel(shapeId, options = {}) {
  const root = new THREE.Group();
  const hinges = [];
  const holeObjects = [];
  const stringPathAnchors = [];

  const def = SHAPE_DEFS.find((d) => d.id === shapeId) || SHAPE_DEFS[0];
  const baseColor = new THREE.Color(def.color);

  const makeMat = (tint = 0) => {
    const c = baseColor.clone().offsetHSL(tint, 0, tint * 0.15);
    return new THREE.MeshStandardMaterial({
      color: c,
      roughness: 0.65,
      metalness: 0.05,
      side: THREE.DoubleSide,
      transparent: options.xray ?? false,
      opacity: options.xray ? 0.62 : 1.0
    });
  };

  const materials = [makeMat(0), makeMat(0.03), makeMat(-0.03)];

  if (shapeId === 'tetrahedron') {
    const side = 1.9;
    const R = side / Math.sqrt(3);
    const basePts = regularPolygonXZ(3, R, -Math.PI / 2);
    const baseFace = createPolygonFace(basePts, materials[0]);
    root.add(baseFace);

    const foldAngle = Math.PI - Math.acos(1 / 3);
    const tipAnchors = [];
    for (let i = 0; i < 3; i++) {
      const A = basePts[i];
      const B = basePts[(i + 1) % 3];
      const hObj = createEdgeHinge(baseFace, A, B, foldAngle);
      hinges.push(hObj);

      const triPts = eqTriangleFromEdge(side);
      const triFace = createPolygonFace(triPts, materials[(i % 2) + 1]);
      hObj.hinge.add(triFace);

      const h = (Math.sqrt(3) / 2) * side;
      tipAnchors.push(addHoleAnchor(triFace, h - 0.18, 0, holeObjects));
    }

    const baseAnchor = addHoleAnchor(baseFace, 0, 0, holeObjects);
    stringPathAnchors.push(baseAnchor, tipAnchors[0], tipAnchors[1], tipAnchors[2], tipAnchors[0]);
  } else if (shapeId === 'cube') {
    const s = 1.25;
    const half = s / 2;
    const sqBase = rectXZ(-half, half, -half, half);
    const f0 = createPolygonFace(sqBase, materials[0]);
    root.add(f0);

    const sqAttached = rectXZ(0, s, -half, half);
    const ang = Math.PI / 2;

    // S1 on +X edge of S0
    const h1 = createEdgeHinge(f0, new THREE.Vector3(half, 0, half), new THREE.Vector3(half, 0, -half), ang);
    hinges.push(h1);
    const f1 = createPolygonFace(sqAttached, materials[1]);
    h1.hinge.add(f1);

    // S2 on +Z edge of S1: (0, half) -> (s, half)
    const h2 = createEdgeHinge(f1, new THREE.Vector3(0, 0, half), new THREE.Vector3(s, 0, half), ang);
    hinges.push(h2);
    const f2 = createPolygonFace(sqAttached, materials[2]);
    h2.hinge.add(f2);

    // S3 on -Z edge of S2: (s, -half) -> (0, -half)
    const h3 = createEdgeHinge(f2, new THREE.Vector3(s, 0, -half), new THREE.Vector3(0, 0, -half), ang);
    hinges.push(h3);
    const f3 = createPolygonFace(sqAttached, materials[0]);
    h3.hinge.add(f3);

    // S4 on +Z edge of S3: (0, half) -> (s, half)
    const h4 = createEdgeHinge(f3, new THREE.Vector3(0, 0, half), new THREE.Vector3(s, 0, half), ang);
    hinges.push(h4);
    const f4 = createPolygonFace(sqAttached, materials[1]);
    h4.hinge.add(f4);

    // S5 on -Z edge of S4: (s, -half) -> (0, -half)
    const h5 = createEdgeHinge(f4, new THREE.Vector3(s, 0, -half), new THREE.Vector3(0, 0, -half), ang);
    hinges.push(h5);
    const f5 = createPolygonFace(sqAttached, materials[2]);
    h5.hinge.add(f5);

    // Zigzag string along staircase
    const a0 = addHoleAnchor(f0, -half + 0.16, 0, holeObjects);
    const a1 = addHoleAnchor(f1, s - 0.16, -half + 0.16, holeObjects);
    const a2 = addHoleAnchor(f2, s - 0.16, half - 0.16, holeObjects);
    const a3 = addHoleAnchor(f3, s - 0.16, -half + 0.16, holeObjects);
    const a4 = addHoleAnchor(f4, s - 0.16, half - 0.16, holeObjects);
    const a5 = addHoleAnchor(f5, s - 0.16, 0, holeObjects);
    stringPathAnchors.push(a0, a1, a2, a3, a4, a5);
  } else if (shapeId === 'cuboid') {
    const W = 1.55;
    const D = 1.05;
    const H = 1.05;

    const basePts = rectXZ(-W / 2, W / 2, -D / 2, D / 2);
    const fBase = createPolygonFace(basePts, materials[0]);
    root.add(fBase);

    // Front (+Z)
    const hFront = createEdgeHinge(fBase, new THREE.Vector3(-W / 2, 0, D / 2), new THREE.Vector3(W / 2, 0, D / 2), Math.PI / 2);
    hinges.push(hFront);
    const fFront = createPolygonFace(rectXZ(0, H, -W / 2, W / 2), materials[1]);
    hFront.hinge.add(fFront);

    // Back (-Z)
    const hBack = createEdgeHinge(fBase, new THREE.Vector3(W / 2, 0, -D / 2), new THREE.Vector3(-W / 2, 0, -D / 2), Math.PI / 2);
    hinges.push(hBack);
    const fBack = createPolygonFace(rectXZ(0, H, -W / 2, W / 2), materials[1]);
    hBack.hinge.add(fBack);

    // Top on far edge of Back
    const hTop = createEdgeHinge(fBack, new THREE.Vector3(H, 0, W / 2), new THREE.Vector3(H, 0, -W / 2), Math.PI / 2);
    hinges.push(hTop);
    const fTop = createPolygonFace(rectXZ(0, D, -W / 2, W / 2), materials[0]);
    hTop.hinge.add(fTop);

    // Left Wing (-X)
    const hLeft = createEdgeHinge(fBase, new THREE.Vector3(-W / 2, 0, -D / 2), new THREE.Vector3(-W / 2, 0, D / 2), Math.PI / 2);
    hinges.push(hLeft);
    const fLeft = createPolygonFace(rectXZ(0, H, -D / 2, D / 2), materials[2]);
    hLeft.hinge.add(fLeft);

    // Right Wing (+X)
    const hRight = createEdgeHinge(fBase, new THREE.Vector3(W / 2, 0, D / 2), new THREE.Vector3(W / 2, 0, -D / 2), Math.PI / 2);
    hinges.push(hRight);
    const fRight = createPolygonFace(rectXZ(0, H, -D / 2, D / 2), materials[2]);
    hRight.hinge.add(fRight);

    const aBase = addHoleAnchor(fBase, 0, 0, holeObjects);
    const aL = addHoleAnchor(fLeft, H - 0.15, 0, holeObjects);
    const aR = addHoleAnchor(fRight, H - 0.15, 0, holeObjects);
    const aF = addHoleAnchor(fFront, H - 0.15, 0, holeObjects);
    const aT = addHoleAnchor(fTop, D - 0.15, 0, holeObjects);
    stringPathAnchors.push(aBase, aL, aF, aR, aT);
  } else if (shapeId === 'octahedron') {
    const s = 1.45;
    const h = (Math.sqrt(3) / 2) * s;
    const R = s / Math.sqrt(3);
    const foldAng = Math.acos(1 / 3); // ~70.5288 deg

    // Base triangle T0
    const t0Pts = regularPolygonXZ(3, R, -Math.PI / 2);
    const t0 = createPolygonFace(t0Pts, materials[0]);
    root.add(t0);

    const triPts = eqTriangleFromEdge(s);

    // Helper to attach triangle to edge i of a triangle whose vertices are pts
    const attachTri = (parent, A, B, matIdx) => {
      const hObj = createEdgeHinge(parent, A, B, foldAng);
      hinges.push(hObj);
      const face = createPolygonFace(triPts, materials[matIdx]);
      hObj.hinge.add(face);
      return face;
    };

    // Edge 0 (right-bottom), Edge 1 (top-right? let's check), Edge 2 (left)
    // Attach 3 around T0: T1, T2, T3
    const t1 = attachTri(t0, t0Pts[0], t0Pts[1], 1);
    const t2 = attachTri(t0, t0Pts[1], t0Pts[2], 1);
    const t3 = attachTri(t0, t0Pts[2], t0Pts[0], 1);

    // On T1, attach T4 on edge (0, s/2)->(h, 0) and T5 on edge (h, 0)->(0, -s/2)
    const t4 = attachTri(t1, triPts[0], triPts[1], 2);
    const t5 = attachTri(t2, triPts[0], triPts[1], 2);
    const t6 = attachTri(t3, triPts[0], triPts[1], 2);

    // Top cap T7 attached to T4's edge (h, 0)->(0, -s/2)
    const t7 = attachTri(t4, triPts[1], triPts[2], 0);

    const a0 = addHoleAnchor(t0, 0, 0, holeObjects);
    const a1 = addHoleAnchor(t1, h - 0.16, 0, holeObjects);
    const a5 = addHoleAnchor(t5, h - 0.16, 0, holeObjects);
    const a6 = addHoleAnchor(t6, h - 0.16, 0, holeObjects);
    const a7 = addHoleAnchor(t7, h - 0.16, 0, holeObjects);
    stringPathAnchors.push(a0, a1, a5, a6, a7);
  } else if (shapeId === 'hex_prism') {
    const R = 0.92;
    const H = 1.3;
    const hexPts = regularPolygonXZ(6, R, 0);
    const fBase = createPolygonFace(hexPts, materials[0]);
    root.add(fBase);

    const sideLen = R; // for regular hexagon, side == radius
    const wallPts = rectXZ(0, H, -sideLen / 2, sideLen / 2);
    const wallAnchors = [];

    let firstWall = null;
    for (let i = 0; i < 6; i++) {
      const A = hexPts[i];
      const B = hexPts[(i + 1) % 6];
      const hObj = createEdgeHinge(fBase, A, B, Math.PI / 2);
      hinges.push(hObj);
      const wall = createPolygonFace(wallPts, materials[(i % 2) + 1]);
      hObj.hinge.add(wall);
      if (i === 0) firstWall = wall;
      wallAnchors.push(addHoleAnchor(wall, H - 0.15, 0, holeObjects));
    }

    // Top hexagon attached to outer edge of firstWall: (H, sideLen/2) -> (H, -sideLen/2)
    const hTop = createEdgeHinge(
      firstWall,
      new THREE.Vector3(H, 0, sideLen / 2),
      new THREE.Vector3(H, 0, -sideLen / 2),
      Math.PI / 2
    );
    hinges.push(hTop);

    // Top hex in hinge local space: edge is along x=0, z from -sideLen/2 to +sideLen/2.
    // Apothem = R * cos(PI/6). Center is at (apothem, 0, 0).
    const apothem = R * Math.cos(Math.PI / 6);
    const topHexPts = regularPolygonXZ(6, R, Math.PI / 6).map(
      (p) => new THREE.Vector3(p.x + apothem, 0, p.z)
    );
    const fTop = createPolygonFace(topHexPts, materials[0]);
    hTop.hinge.add(fTop);

    // Circular string around all 6 wall tips
    stringPathAnchors.push(...wallAnchors, wallAnchors[0]);
  } else if (shapeId === 'cylinder') {
    const R = 0.72;
    const H = 1.45;
    const C = 2 * Math.PI * R;
    const N = 32; // 32 vertical strips
    const dw = C / N;
    const halfW = dw / 2;

    const stripPts = rectXZ(-halfW, halfW, -H / 2, H / 2);
    const centerStrip = createPolygonFace(stripPts, materials[0], false);
    root.add(centerStrip);

    const stepAngle = (2 * Math.PI) / N;
    const rightPts = rectXZ(0, dw, -H / 2, H / 2);

    // Build 16 strips to the +X side
    let curParent = centerStrip;
    let curEdgeA = new THREE.Vector3(halfW, 0, H / 2);
    let curEdgeB = new THREE.Vector3(halfW, 0, -H / 2);
    let rightTip = null;
    for (let i = 0; i < N / 2; i++) {
      const hObj = createEdgeHinge(curParent, curEdgeA, curEdgeB, stepAngle);
      hinges.push(hObj);
      const strip = createPolygonFace(rightPts, materials[1], false);
      hObj.hinge.add(strip);
      curParent = strip;
      curEdgeA = new THREE.Vector3(dw, 0, H / 2);
      curEdgeB = new THREE.Vector3(dw, 0, -H / 2);
      if (i === N / 2 - 1) rightTip = strip;
    }

    // Build 16 strips to the -X side
    curParent = centerStrip;
    curEdgeA = new THREE.Vector3(-halfW, 0, -H / 2);
    curEdgeB = new THREE.Vector3(-halfW, 0, H / 2);
    let leftTip = null;
    for (let i = 0; i < N / 2; i++) {
      const hObj = createEdgeHinge(curParent, curEdgeA, curEdgeB, stepAngle);
      hinges.push(hObj);
      const strip = createPolygonFace(rightPts, materials[1], false);
      hObj.hinge.add(strip);
      curParent = strip;
      curEdgeA = new THREE.Vector3(dw, 0, H / 2);
      curEdgeB = new THREE.Vector3(dw, 0, -H / 2);
      if (i === N / 2 - 1) leftTip = strip;
    }

    // Top circle (-Z edge of centerStrip)
    const hTop = createEdgeHinge(
      centerStrip,
      new THREE.Vector3(halfW, 0, -H / 2),
      new THREE.Vector3(-halfW, 0, -H / 2),
      Math.PI / 2
    );
    hinges.push(hTop);
    const circlePtsTop = regularPolygonXZ(36, R, 0).map((p) => new THREE.Vector3(p.x + R, 0, p.z));
    hTop.hinge.add(createPolygonFace(circlePtsTop, materials[0]));

    // Bottom circle (+Z edge of centerStrip)
    const hBot = createEdgeHinge(
      centerStrip,
      new THREE.Vector3(-halfW, 0, H / 2),
      new THREE.Vector3(halfW, 0, H / 2),
      Math.PI / 2
    );
    hinges.push(hBot);
    const circlePtsBot = regularPolygonXZ(36, R, 0).map((p) => new THREE.Vector3(p.x + R, 0, p.z));
    hBot.hinge.add(createPolygonFace(circlePtsBot, materials[0]));

    // Corset lacing between leftTip and rightTip!
    const l1 = addHoleAnchor(leftTip, dw - 0.04, -H * 0.35, holeObjects);
    const r1 = addHoleAnchor(rightTip, dw - 0.04, -H * 0.35, holeObjects);
    const l2 = addHoleAnchor(leftTip, dw - 0.04, 0, holeObjects);
    const r2 = addHoleAnchor(rightTip, dw - 0.04, 0, holeObjects);
    const l3 = addHoleAnchor(leftTip, dw - 0.04, H * 0.35, holeObjects);
    const r3 = addHoleAnchor(rightTip, dw - 0.04, H * 0.35, holeObjects);
    stringPathAnchors.push(l1, r2, l3, r3, l2, r1);
  } else if (shapeId === 'pent_pyramid') {
    const R = 1.0;
    const H = 1.55;
    const pentPts = regularPolygonXZ(5, R, -Math.PI / 2);
    const fBase = createPolygonFace(pentPts, materials[0]);
    root.add(fBase);

    const sideLen = 2 * R * Math.sin(Math.PI / 5);
    const apothem = R * Math.cos(Math.PI / 5);
    const slantH = Math.sqrt(H * H + apothem * apothem);
    const foldAng = Math.PI - Math.atan2(H, apothem);

    const triPts = [
      new THREE.Vector3(0, 0, sideLen / 2),
      new THREE.Vector3(slantH, 0, 0),
      new THREE.Vector3(0, 0, -sideLen / 2)
    ];

    const tipAnchors = [];
    for (let i = 0; i < 5; i++) {
      const A = pentPts[i];
      const B = pentPts[(i + 1) % 5];
      const hObj = createEdgeHinge(fBase, A, B, foldAng);
      hinges.push(hObj);
      const tri = createPolygonFace(triPts, materials[(i % 2) + 1]);
      hObj.hinge.add(tri);
      tipAnchors.push(addHoleAnchor(tri, slantH - 0.18, 0, holeObjects));
    }

    // Circular gather string
    stringPathAnchors.push(...tipAnchors, tipAnchors[0]);
  }

  // Create dynamic 3D string line + PULL handle ring in world/root space
  const stringGroup = new THREE.Group();
  root.add(stringGroup);

  const stringMat = new THREE.LineBasicMaterial({ color: 0xd97706, linewidth: 2 });
  const stringGeom = new THREE.BufferGeometry();
  const stringLine = new THREE.Line(stringGeom, stringMat);
  stringGroup.add(stringLine);

  // Small golden pull bead/tab at the end of the string
  const pullBeadGeom = new THREE.SphereGeometry(0.08, 16, 16);
  const pullBeadMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    roughness: 0.3,
    metalness: 0.2
  });
  const pullBead = new THREE.Mesh(pullBeadGeom, pullBeadMat);
  stringGroup.add(pullBead);

  const update = (t) => {
    // Clamp t in [0, 1]
    const clamped = Math.max(0, Math.min(1, t));
    for (const h of hinges) {
      h.hinge.rotation.z = h.targetAngle * clamped;
    }
    root.updateMatrixWorld(true);

    // Update string path vertices in root-local coordinates
    if (stringPathAnchors.length > 0) {
      const pts = [];
      const tmp = new THREE.Vector3();
      for (const anchor of stringPathAnchors) {
        anchor.getWorldPosition(tmp);
        root.worldToLocal(tmp);
        pts.push(tmp.clone());
      }

      // Compute centroid/end point for the pull handle
      const lastPt = pts[pts.length - 1];
      const pullOffset = new THREE.Vector3(0, 0.55 + clamped * 0.55, 0.45);
      if (shapeId === 'pent_pyramid' || shapeId === 'tetrahedron') {
        pullOffset.set(0, 0.75 + clamped * 0.75, 0);
      }
      const handlePos = lastPt.clone().add(pullOffset);
      pts.push(handlePos);

      stringGeom.setFromPoints(pts);
      pullBead.position.copy(handlePos);
    }
  };

  // Cross-section & axis visualization group
  const crossSectionGroup = new THREE.Group();
  root.add(crossSectionGroup);

  const sectionMat = new THREE.MeshBasicMaterial({
    color: 0xf97316,
    transparent: true,
    opacity: 0.45,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const sectionEdgeMat = new THREE.LineBasicMaterial({ color: 0xea580c });

  const perpGroup = new THREE.Group();
  const axisGroup = new THREE.Group();
  crossSectionGroup.add(perpGroup);
  crossSectionGroup.add(axisGroup);

  if (shapeId === 'cylinder') {
    // Cylinder when folded is centered at (0, R=0.72, 0), axis along Z!
    const R = 0.72;
    const H = 1.45;
    const circGeom = new THREE.CircleGeometry(R * 1.02, 48);
    const circMesh = new THREE.Mesh(circGeom, sectionMat);
    circMesh.position.set(0, R, 0);
    perpGroup.add(circMesh);

    const rectGeom = new THREE.PlaneGeometry(R * 2.02, H * 1.02);
    rectGeom.rotateX(Math.PI / 2);
    const rectMesh = new THREE.Mesh(rectGeom, sectionMat);
    rectMesh.position.set(0, R, 0);
    axisGroup.add(rectMesh);

    // Axis of revolution line along Z at y = R
    const axPts = [new THREE.Vector3(0, R, -H * 0.78), new THREE.Vector3(0, R, H * 0.78)];
    const axGeom = new THREE.BufferGeometry().setFromPoints(axPts);
    const axLine = new THREE.Line(axGeom, new THREE.LineBasicMaterial({ color: 0xdc2626 }));
    axisGroup.add(axLine);
  } else {
    const sliceY = 0.58;
    const perpGeom = new THREE.PlaneGeometry(2.3, 2.3);
    perpGeom.rotateX(-Math.PI / 2);
    const perpMesh = new THREE.Mesh(perpGeom, sectionMat);
    perpMesh.position.y = sliceY;
    perpGroup.add(perpMesh);

    const perpBorder = new THREE.LineSegments(new THREE.EdgesGeometry(perpGeom), sectionEdgeMat);
    perpBorder.position.y = sliceY;
    perpGroup.add(perpBorder);

    const axGeom = new THREE.PlaneGeometry(2.3, 1.8);
    const axMesh = new THREE.Mesh(axGeom, sectionMat);
    axMesh.position.y = 0.85;
    axisGroup.add(axMesh);

    const axBorder = new THREE.LineSegments(new THREE.EdgesGeometry(axGeom), sectionEdgeMat);
    axBorder.position.y = 0.85;
    axisGroup.add(axBorder);
  }

  perpGroup.visible = false;
  axisGroup.visible = false;

  const setSectionMode = (mode) => {
    perpGroup.visible = mode === 'perp';
    axisGroup.visible = mode === 'axis';
  };

  update(0);

    return {
      root,
      hinges,
      materials,
      holeObjects,
      stringGroup,
      setSectionMode,
      update
    };
  }

  NetLab.SHAPE_DEFS = SHAPE_DEFS;
  NetLab.buildShapeModel = buildShapeModel;
})(window);
