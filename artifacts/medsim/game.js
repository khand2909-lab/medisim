// MEDSIM Beta - Core Game Engine
// Built for efficiency: procedural 3D, structured scenarios, text/voice fallback

let scene, camera, renderer, controls;
let player, playerVelocity = new THREE.Vector3();
let moveForward = false, moveBackward = false, moveLeft = false, moveRight = false, sprint = false;
let clock = new THREE.Clock();
let raycaster = new THREE.Raycaster();
let interactables = [];
let currentScenario = null;
let patientState = {};
let playerActions = { assessments: [], investigations: [], treatments: [], history: [] };
let score = 0;
let startTime;

const SPEECH_RECOGNITION = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = SPEECH_RECOGNITION ? new SPEECH_RECOGNITION() : null;

function init() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0xa0d0d0);
  scene.fog = new THREE.Fog(0xa0d0d0, 20, 50);

  camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  document.body.appendChild(renderer.domElement);

  // Lighting - bright clinical
  const ambient = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambient);
  const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
  dirLight.position.set(10, 20, 10);
  dirLight.castShadow = true;
  scene.add(dirLight);

  buildHospital();
  createPlayer();
  setupControls();
  setupUI();

  window.addEventListener('resize', onWindowResize);
  animate();
}

function buildHospital() {
  // Floor
  const floorGeo = new THREE.PlaneGeometry(40, 40);
  const floorMat = new THREE.MeshLambertMaterial({ color: 0xe0e0e0 });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Walls - simple corridor + rooms
  createWall(-10, 0, 0, 1, 4, 20, 0xffffff); // left
  createWall(10, 0, 0, 1, 4, 20, 0xffffff); // right
  createWall(0, 0, -10, 20, 4, 1, 0xf0f0f0); // back
  createWall(0, 0, 10, 20, 4, 1, 0xf0f0f0); // front

  // ED area (left)
  createWall(-5, 0, -5, 1, 4, 10, 0xd0e0e0);
  // Bed in ED
  const bed = createFurniture(-7, 0.5, -7, 2, 0.5, 1, 0xcccccc);
  const patient = createCharacter(-7, 1, -7, 0xffccaa, true); // lying
  patient.userData = { type: 'patient', name: 'Mr. Smith' };
  interactables.push(patient);

  // Nurse
  const nurse = createCharacter(-6, 1, -5, 0x00a0a0);
  nurse.userData = { type: 'nurse' };

  // GP room (right)
  createWall(5, 0, 5, 1, 4, 8, 0xe0f0f0);
  createFurniture(7, 0.5, 6, 1.5, 0.8, 1, 0xddccaa); // desk

  // Ward (back)
  createWall(0, 0, -5, 8, 4, 1, 0xd0e0e0);
  for (let i = 0; i < 3; i++) {
    createFurniture(-2 + i*2, 0.5, -8, 1.5, 0.5, 0.8, 0xbbbbbb);
  }

  // Medical equipment
  createFurniture(-8, 1, -6, 0.3, 1.5, 0.3, 0x888888); // IV stand
  createFurniture(-6, 1.2, -6, 0.5, 0.3, 0.4, 0x333333); // monitor
}

function createWall(x, y, z, w, h, d, color) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const mat = new THREE.MeshLambertMaterial({ color });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y + h/2, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  scene.add(mesh);
  return mesh;
}

function createFurniture(x, y, z, w, h, d, color) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const mat = new THREE.MeshLambertMaterial({ color });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  scene.add(mesh);
  return mesh;
}

function createCharacter(x, y, z, color, lying = false) {
  const group = new THREE.Group();
  // Body
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.2, 0.3), new THREE.MeshLambertMaterial({ color }));
  body.position.y = 0.6;
  group.add(body);
  // Head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.25, 8, 8), new THREE.MeshLambertMaterial({ color: 0xffccaa }));
  head.position.y = 1.4;
  group.add(head);
  // Arms/legs simple
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.8, 0.15), new THREE.MeshLambertMaterial({ color }));
  arm.position.set(0.4, 0.5, 0);
  group.add(arm);
  const arm2 = arm.clone();
  arm2.position.x = -0.4;
  group.add(arm2);
  const leg = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.8, 0.2), new THREE.MeshLambertMaterial({ color: 0x333333 }));
  leg.position.set(0.15, -0.2, 0);
  group.add(leg);
  const leg2 = leg.clone();
  leg2.position.x = -0.15;
  group.add(leg2);

  group.position.set(x, y, z);
  if (lying) group.rotation.x = Math.PI / 2;
  group.castShadow = true;
  scene.add(group);
  return group;
}

function createPlayer() {
  player = createCharacter(0, 1, 0, 0xffffff); // doctor white coat
  camera.position.set(0, 1.6, 3);
  camera.lookAt(player.position);
}

function setupControls() {
  document.addEventListener('keydown', (e) => {
    switch (e.code) {
      case 'KeyW': moveForward = true; break;
      case 'KeyS': moveBackward = true; break;
      case 'KeyA': moveLeft = true; break;
      case 'KeyD': moveRight = true; break;
      case 'ShiftLeft': sprint = true; break;
      case 'KeyE': interact(); break;
    }
  });
  document.addEventListener('keyup', (e) => {
    switch (e.code) {
      case 'KeyW': moveForward = false; break;
      case 'KeyS': moveBackward = false; break;
      case 'KeyA': moveLeft = false; break;
      case 'KeyD': moveRight = false; break;
      case 'ShiftLeft': sprint = false; break;
    }
  });

  // Simple mouse look for camera
  let euler = new THREE.Euler(0, 0, 0, 'YXZ');
  document.addEventListener('mousemove', (e) => {
    if (document.pointerLockElement) {
      euler.y -= e.movementX * 0.002;
      euler.x -= e.movementY * 0.002;
      euler.x = Math.max(-Math.PI/2, Math.min(Math.PI/2, euler.x));
      camera.quaternion.setFromEuler(euler);
    }
  });
  document.body.addEventListener('click', () => {
    document.body.requestPointerLock();
  });
}

function interact() {
  // Simple proximity check
  const dist = player.position.distanceTo(interactables[0].position);
  if (dist < 3 && !currentScenario) {
    startSepsisScenario();
  }
}

function startSepsisScenario() {
  currentScenario = 'sepsis';
  startTime = Date.now();
  patientState = {
    hr: 120, bp: '90/50', rr: 28, spo2: 91, temp: 38.8, gcs: 14, news: 8,
    diagnosis: 'Sepsis secondary to pneumonia',
    improved: false
  };
  updateObs();
  document.getElementById('action-panel').style.display = 'block';
  document.getElementById('chat-panel').style.display = 'block';
  addTranscript('Nurse: Doctor, we have a 68-year-old gentleman who has become increasingly breathless. His observations are deteriorating. Suspected sepsis.');
  addTranscript('Patient: I feel really unwell and short of breath...');
  playerActions = { assessments: [], investigations: [], treatments: [], history: [] };
}

function assess(system) {
  playerActions.assessments.push(system);
  let finding = '';
  switch (system) {
    case 'airway': finding = 'Airway patent, no stridor. Patient speaking in sentences.'; break;
    case 'breathing': finding = 'RR 28, SpO2 91% on air. Bibasal crackles. Using accessory muscles.'; break;
    case 'circulation': finding = 'HR 120, BP 90/50. Cool peripheries. Cap refill 4s.'; break;
    case 'disability': finding = 'GCS 14 (E4 V4 M6). Blood glucose 6.2. Pupils equal reactive.'; break;
    case 'exposure': finding = 'Temp 38.8. No rash. Mild abdominal tenderness.'; break;
  }
  addTranscript(`Assessment (${system}): ${finding}`);
  // Physiology update slightly
  if (system === 'breathing' && !patientState.improved) patientState.spo2 -= 1;
  updateObs();
}

function requestInvest(type) {
  playerActions.investigations.push(type);
  let result = '';
  if (type === 'bloods') result = 'WBC 18.2, CRP 180, Lactate 3.8, U&E normal, Troponin negative.';
  else if (type === 'cxr') result = 'Right lower lobe consolidation consistent with pneumonia.';
  else if (type === 'ecg') result = 'Sinus tachycardia, no acute ST changes.';
  addTranscript(`Investigation (${type}): ${result}`);
}

function giveTreatment(tx) {
  playerActions.treatments.push(tx);
  if (tx === 'oxygen') { patientState.spo2 = Math.min(98, patientState.spo2 + 4); patientState.rr -= 2; }
  else if (tx === 'fluids') { patientState.bp = '105/65'; patientState.hr -= 10; }
  else if (tx === 'antibiotics') { patientState.improved = true; patientState.temp -= 0.5; }
  updateObs();
  addTranscript(`Treatment given: ${tx}. Patient state updated.`);
}

function escalate() {
  playerActions.treatments.push('escalate');
  addTranscript('Escalated to ICU. Senior review requested.');
}

function endScenario() {
  calculateScore();
  const grade = getGrade(score);
  document.getElementById('feedback').style.display = 'block';
  document.getElementById('feedback').innerHTML = `
    <h2>OVERALL GRADE: ${grade}</h2>
    <p>TOTAL SCORE: ${score}/100</p>
    <p>Well done: Recognised sepsis, performed A-E, appropriate investigations and treatment.</p>
    <p>Missed: Could have requested senior earlier. Consider CURB-65 for pneumonia.</p>
    <p>Model answer: A-E, O2, fluids, cultures, antibiotics (e.g. co-amoxiclav + clarithromycin), lactate, escalate if shock persists.</p>
  `;
  document.getElementById('action-panel').style.display = 'none';
}

function calculateScore() {
  score = 50; // base
  if (playerActions.assessments.length >= 4) score += 15;
  if (playerActions.investigations.includes('bloods') && playerActions.investigations.includes('cxr')) score += 15;
  if (playerActions.treatments.includes('oxygen') && playerActions.treatments.includes('fluids') && playerActions.treatments.includes('antibiotics')) score += 25;
  if (playerActions.treatments.includes('escalate')) score += 10;
  if (patientState.spo2 > 95) score += 5;
  score = Math.min(100, Math.max(0, score));
}

function getGrade(s) {
  if (s >= 95) return 'A+';
  if (s >= 85) return 'A';
  if (s >= 75) return 'B';
  if (s >= 65) return 'C';
  if (s >= 55) return 'D';
  if (s >= 50) return 'E';
  if (s >= 40) return 'F';
  if (s >= 30) return 'G';
  return 'U';
}

function updateObs() {
  document.getElementById('hr').textContent = patientState.hr;
  document.getElementById('bp').textContent = patientState.bp;
  document.getElementById('rr').textContent = patientState.rr;
  document.getElementById('spo2').textContent = patientState.spo2 + '%';
  document.getElementById('temp').textContent = patientState.temp + '°C';
  document.getElementById('gcs').textContent = patientState.gcs;
  document.getElementById('news').textContent = patientState.news;
}

function addTranscript(text) {
  const div = document.getElementById('transcript');
  div.innerHTML += `<div>${text}</div>`;
  div.scrollTop = div.scrollHeight;
  // TTS
  if ('speechSynthesis' in window) {
    const utter = new SpeechSynthesisUtterance(text.replace(/Nurse:|Patient:|Assessment.*:|Investigation.*:|Treatment.*:/g, ''));
    speechSynthesis.speak(utter);
  }
}

function setupUI() {
  document.getElementById('start-btn').onclick = () => {
    document.getElementById('main-menu').style.display = 'none';
    document.getElementById('hud').style.display = 'block';
    startSepsisScenario(); // direct to main feature
  };
  document.getElementById('explore-btn').onclick = () => {
    document.getElementById('main-menu').style.display = 'none';
    document.getElementById('hud').style.display = 'block';
  };
  document.getElementById('send-btn').onclick = () => {
    const input = document.getElementById('chat-input');
    if (input.value) {
      playerActions.history.push(input.value);
      addTranscript('You: ' + input.value);
      // Simple patient response
      let response = 'I\'ve been feeling breathless for a day. It started after a cough.';
      if (input.value.toLowerCase().includes('pain')) response = 'No chest pain really, more short of breath.';
      if (input.value.toLowerCase().includes('history')) response = 'I have high blood pressure, no allergies.';
      addTranscript('Patient: ' + response);
      input.value = '';
    }
  };
  if (recognition) {
    recognition.continuous = false;
    recognition.onresult = (e) => {
      const text = e.results[0][0].transcript;
      document.getElementById('chat-input').value = text;
      document.getElementById('send-btn').click();
    };
    document.getElementById('talk-btn').onclick = () => recognition.start();
  } else {
    document.getElementById('talk-btn').style.display = 'none';
  }
}

function animate() {
  requestAnimationFrame(animate);
  const delta = clock.getDelta();

  // Movement
  const speed = sprint ? 5 : 2.5;
  const direction = new THREE.Vector3();
  if (moveForward) direction.z -= 1;
  if (moveBackward) direction.z += 1;
  if (moveLeft) direction.x -= 1;
  if (moveRight) direction.x += 1;
  direction.normalize().multiplyScalar(speed * delta);
  // Relative to camera yaw
  const yaw = Math.atan2(camera.position.x - player.position.x, camera.position.z - player.position.z);
  const move = new THREE.Vector3(direction.x, 0, direction.z).applyAxisAngle(new THREE.Vector3(0,1,0), yaw);
  player.position.add(move);

  // Camera follow third-person
  const offset = new THREE.Vector3(0, 2, 4).applyAxisAngle(new THREE.Vector3(0,1,0), Math.atan2(camera.position.x - player.position.x, camera.position.z - player.position.z));
  camera.position.copy(player.position).add(offset);
  camera.lookAt(player.position.x, player.position.y + 1, player.position.z);

  // Simple walk animation
  if (moveForward || moveBackward || moveLeft || moveRight) {
    player.children[3].rotation.x = Math.sin(Date.now() * 0.01) * 0.5; // legs
    player.children[4].rotation.x = -Math.sin(Date.now() * 0.01) * 0.5;
  }

  // Dynamic deterioration if no treatment
  if (currentScenario && !patientState.improved && Date.now() - startTime > 30000) {
    patientState.hr += 0.1;
    patientState.spo2 = Math.max(85, patientState.spo2 - 0.05);
    updateObs();
  }

  renderer.render(scene, camera);
}

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

init();