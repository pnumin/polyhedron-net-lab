(function () {
  const THREE = window.THREE;
  const { SHAPE_DEFS, buildShapeModel, downloadNetSvg } = window.NetLab;

// State
let currentShapeId = 'tetrahedron';
let currentMode = 'explore'; // 'explore' | 'quiz'
let pullProgress = 0; // 0..1
let targetProgress = null; // when animating via button
let isPlaying = false;
let playDirection = 1;
let activeModel = null;

// Quiz State
let quizTarget = null;
let quizScore = { correct: 0, total: 0 };
let quizAnswered = false;

// DOM Elements
const canvas = document.getElementById('three-canvas');
const stageContainer = document.getElementById('stage-container');
const shapeGrid = document.getElementById('shape-grid');
const shapeSelectorCard = document.getElementById('shape-selector-card');
const infoCard = document.getElementById('info-card');
const quizCard = document.getElementById('quiz-card');
const guideOverlay = document.getElementById('guide-overlay');

const pullSlider = document.getElementById('pull-slider');
const pullPercentLabel = document.getElementById('pull-percent-label');
const statusText = document.getElementById('status-text');
const playPauseBtn = document.getElementById('play-pause-btn');
const pullActionBtn = document.getElementById('pull-action-btn');
const pullBtnText = document.getElementById('pull-btn-text');

const toggleString = document.getElementById('toggle-string');
const toggleXray = document.getElementById('toggle-xray');
const toggleCreases = document.getElementById('toggle-creases');
const toggleGrid = document.getElementById('toggle-grid');
const sectionSelect = document.getElementById('section-select');

// Three.js Setup
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
camera.position.set(4.2, 3.6, 4.6);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const controls = new THREE.OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.maxPolarAngle = Math.PI / 2 - 0.03;
controls.minDistance = 2.5;
controls.maxDistance = 14;
controls.target.set(0, 0.45, 0);

// Lights
const hemiLight = new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 0.9);
hemiLight.position.set(0, 10, 0);
scene.add(hemiLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 1.15);
dirLight.position.set(5, 8, 5);
dirLight.castShadow = true;
dirLight.shadow.mapSize.set(1024, 1024);
dirLight.shadow.camera.near = 1;
dirLight.shadow.camera.far = 22;
dirLight.shadow.camera.left = -5;
dirLight.shadow.camera.right = 5;
dirLight.shadow.camera.top = 5;
dirLight.shadow.camera.bottom = -5;
scene.add(dirLight);

// Ground Plane & Grid
const groundGeom = new THREE.PlaneGeometry(24, 24);
groundGeom.rotateX(-Math.PI / 2);
const groundMat = new THREE.ShadowMaterial({ opacity: 0.12 });
const ground = new THREE.Mesh(groundGeom, groundMat);
ground.position.y = -0.005;
ground.receiveShadow = true;
scene.add(ground);

const gridHelper = new THREE.GridHelper(12, 24, 0x94a3b8, 0xcbd5e1);
gridHelper.position.y = -0.004;
scene.add(gridHelper);

// Resize Handler
function handleResize() {
  const rect = stageContainer.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;
  camera.aspect = rect.width / rect.height;
  camera.updateProjectionMatrix();
  renderer.setSize(rect.width, rect.height, false);
}
window.addEventListener('resize', handleResize);
handleResize();

// Load a 3D Shape Model
function loadShape(shapeId, resetProgress = true) {
  currentShapeId = shapeId;
  if (activeModel) {
    scene.remove(activeModel.root);
  }
  activeModel = buildShapeModel(shapeId, { xray: toggleXray.checked });
  scene.add(activeModel.root);

  if (resetProgress) {
    setPullProgress(0);
    isPlaying = false;
    targetProgress = null;
    playPauseBtn.textContent = '▶';
  } else {
    activeModel.update(pullProgress);
  }

  applyViewToggles();
  updateInfoPanel(shapeId);
  renderShapeButtons();
}

function setPullProgress(val) {
  pullProgress = Math.max(0, Math.min(1, val));
  const pct = Math.round(pullProgress * 100);
  pullSlider.value = pct;
  pullPercentLabel.textContent = `당김 정도: ${pct}%`;

  if (pct === 0) {
    statusText.textContent = '펼친 상태 (0%) — 평면 전개도';
    pullBtnText.textContent = '당기기';
  } else if (pct === 100) {
    statusText.textContent = '입체 완성 (100%)';
    pullBtnText.textContent = '펼치기';
  } else {
    statusText.textContent = `접히는 중 (${pct}%)`;
    pullBtnText.textContent = pct < 50 ? '당기기' : '펼치기';
  }

  if (activeModel) {
    activeModel.update(pullProgress);
  }
}

function applyViewToggles() {
  if (!activeModel) return;
  activeModel.stringGroup.visible = toggleString.checked;

  const xray = toggleXray.checked;
  for (const mat of activeModel.materials) {
    mat.transparent = xray;
    mat.opacity = xray ? 0.58 : 1.0;
    mat.needsUpdate = true;
  }

  const showCreases = toggleCreases.checked;
  activeModel.root.traverse((obj) => {
    if (obj.userData.isCrease || obj.userData.isHole) {
      obj.visible = showCreases;
    }
  });

  gridHelper.visible = toggleGrid.checked;
  if (activeModel.setSectionMode && sectionSelect) {
    activeModel.setSectionMode(sectionSelect.value);
  }
}

// UI Rendering
function renderShapeButtons() {
  shapeGrid.innerHTML = '';
  for (const def of SHAPE_DEFS) {
    const btn = document.createElement('button');
    btn.className = `shape-btn ${def.id === currentShapeId ? 'active' : ''}`;
    btn.innerHTML = `
      <span class="shape-icon" style="background:${def.color}">${def.icon}</span>
      <span class="shape-btn-text">
        <strong>${def.shortName}</strong>
        <span>${def.category} · 면 ${def.faces}</span>
      </span>
    `;
    btn.addEventListener('click', () => loadShape(def.id, true));
    shapeGrid.appendChild(btn);
  }
}

function updateInfoPanel(shapeId) {
  const def = SHAPE_DEFS.find((d) => d.id === shapeId) || SHAPE_DEFS[0];
  document.getElementById('info-title').textContent = def.name;
  document.getElementById('info-category').textContent = def.category;
  document.getElementById('info-string-type').textContent = def.stringType;
  document.getElementById('stat-faces').textContent = def.faces;
  document.getElementById('stat-edges').textContent = def.edges;
  document.getElementById('stat-vertices').textContent = def.vertices;
  document.getElementById('euler-bar').innerHTML = `오일러 정리: <strong>${def.euler}</strong>`;
  document.getElementById('info-property').textContent = def.propertyDesc;
  document.getElementById('info-net-desc').textContent = def.netDesc;
  document.getElementById('info-inquiry').textContent = def.inquiryDesc;
}

// Mode Switching
document.querySelectorAll('.mode-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    const mode = tab.dataset.mode;
    if (mode === 'guide') {
      guideOverlay.classList.remove('hidden');
      return;
    }
    document.querySelectorAll('.mode-tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.mode === mode);
      t.setAttribute('aria-selected', t.dataset.mode === mode ? 'true' : 'false');
    });
    currentMode = mode;

    if (mode === 'explore') {
      shapeSelectorCard.classList.remove('hidden');
      infoCard.classList.remove('hidden');
      quizCard.classList.add('hidden');
    } else if (mode === 'quiz') {
      shapeSelectorCard.classList.add('hidden');
      infoCard.classList.add('hidden');
      quizCard.classList.remove('hidden');
      startQuizRound();
    }
  });
});

document.getElementById('close-guide-btn').addEventListener('click', () => {
  guideOverlay.classList.add('hidden');
});

guideOverlay.addEventListener('click', (e) => {
  if (e.target === guideOverlay) guideOverlay.classList.add('hidden');
});

// Quiz Logic
function startQuizRound() {
  quizAnswered = false;
  const feedbackEl = document.getElementById('quiz-feedback');
  feedbackEl.classList.add('hidden');

  const randIdx = Math.floor(Math.random() * SHAPE_DEFS.length);
  quizTarget = SHAPE_DEFS[randIdx];
  loadShape(quizTarget.id, true);
  setCameraPreset('top');

  // Pick 3 distractors
  const others = SHAPE_DEFS.filter((d) => d.id !== quizTarget.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
  const options = [quizTarget, ...others].sort(() => Math.random() - 0.5);

  const optionsEl = document.getElementById('quiz-options');
  optionsEl.innerHTML = '';
  for (const opt of options) {
    const btn = document.createElement('button');
    btn.className = 'quiz-opt-btn';
    btn.textContent = `${opt.icon} ${opt.shortName}`;
    btn.addEventListener('click', () => handleQuizAnswer(opt, btn));
    optionsEl.appendChild(btn);
  }
}

function handleQuizAnswer(selected, btnEl) {
  if (quizAnswered) return;
  quizAnswered = true;
  quizScore.total += 1;

  const isCorrect = selected.id === quizTarget.id;
  if (isCorrect) quizScore.correct += 1;

  document.getElementById('quiz-score').textContent = `${quizScore.correct} / ${quizScore.total}`;

  const allBtns = document.querySelectorAll('.quiz-opt-btn');
  allBtns.forEach((b) => {
    b.disabled = true;
    if (b.textContent.includes(quizTarget.shortName)) {
      b.classList.add('correct');
    } else if (b === btnEl && !isCorrect) {
      b.classList.add('wrong');
    }
  });

  const feedbackEl = document.getElementById('quiz-feedback');
  feedbackEl.classList.remove('hidden', 'ok', 'no');
  feedbackEl.classList.add(isCorrect ? 'ok' : 'no');
  feedbackEl.innerHTML = isCorrect
    ? `<strong>정답입니다!</strong> <strong>${quizTarget.name}</strong> (${quizTarget.category}) — ${quizTarget.propertyDesc}`
    : `아쉽네요! 정답은 <strong>${quizTarget.name}</strong> (${quizTarget.category})입니다. ${quizTarget.propertyDesc}`;

  setCameraPreset('iso');
  targetProgress = 1;
  isPlaying = false;
}

document.getElementById('quiz-pull-btn').addEventListener('click', () => {
  setCameraPreset('iso');
  targetProgress = pullProgress < 0.5 ? 1 : 0;
  isPlaying = false;
});

document.getElementById('quiz-next-btn').addEventListener('click', startQuizRound);

// Pull Controls
pullSlider.addEventListener('input', (e) => {
  isPlaying = false;
  targetProgress = null;
  playPauseBtn.textContent = '▶';
  setPullProgress(parseFloat(e.target.value) / 100);
});

playPauseBtn.addEventListener('click', () => {
  targetProgress = null;
  isPlaying = !isPlaying;
  if (isPlaying && pullProgress >= 0.99) playDirection = -1;
  if (isPlaying && pullProgress <= 0.01) playDirection = 1;
  playPauseBtn.textContent = isPlaying ? '❚❚' : '▶';
});

pullActionBtn.addEventListener('click', () => {
  isPlaying = false;
  playPauseBtn.textContent = '▶';
  targetProgress = pullProgress < 0.5 ? 1 : 0;
});

// Toggles
[toggleString, toggleXray, toggleCreases, toggleGrid, sectionSelect].forEach((el) => {
  if (el) el.addEventListener('change', applyViewToggles);
});

// Camera Presets
let camTargetPos = null;
function setCameraPreset(preset) {
  if (preset === 'iso') {
    camTargetPos = new THREE.Vector3(4.2, 3.6, 4.6);
  } else if (preset === 'top') {
    camTargetPos = new THREE.Vector3(0.01, 6.2, 0.01);
  } else if (preset === 'front') {
    camTargetPos = new THREE.Vector3(0, 2.0, 5.4);
  }
}

document.querySelectorAll('.cam-btn').forEach((btn) => {
  btn.addEventListener('click', () => setCameraPreset(btn.dataset.cam));
});

// SVG Download Buttons
document.getElementById('download-svg-btn').addEventListener('click', () => {
  downloadNetSvg(currentShapeId);
});

const templateButtonsEl = document.getElementById('template-buttons');
for (const def of SHAPE_DEFS) {
  const b = document.createElement('button');
  b.className = 'btn btn-outline btn-sm';
  b.textContent = `${def.icon} ${def.shortName} 도안 (.svg)`;
  b.addEventListener('click', () => downloadNetSvg(def.id));
  templateButtonsEl.appendChild(b);
}

// Animation Loop
let lastTime = performance.now();
function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  if (isPlaying) {
    let next = pullProgress + playDirection * dt * 0.45;
    if (next >= 1) {
      next = 1;
      playDirection = -1;
    } else if (next <= 0) {
      next = 0;
      playDirection = 1;
    }
    setPullProgress(next);
  } else if (targetProgress !== null) {
    const diff = targetProgress - pullProgress;
    if (Math.abs(diff) < 0.005) {
      setPullProgress(targetProgress);
      targetProgress = null;
    } else {
      setPullProgress(pullProgress + diff * Math.min(1, dt * 6.5));
    }
  }

  if (camTargetPos) {
    camera.position.lerp(camTargetPos, Math.min(1, dt * 6));
    if (camera.position.distanceTo(camTargetPos) < 0.03) {
      camera.position.copy(camTargetPos);
      camTargetPos = null;
    }
  }

  controls.update();
  renderer.render(scene, camera);
}

// Init
loadShape('tetrahedron', true);
requestAnimationFrame(animate);
})();
