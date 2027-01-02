// Real-time 3D engine: title attract scene, third-person exploration/combat, and the driving mini-game.
import * as THREE from 'three';
import { buildWorld } from './world.js';
import { createHumanoid, createDogRig, animateRig, setRigWeapon, flashRig, createCar, setCarLights } from './models.js';
import { ZOMBIES, WEAPONS, CARS, LOCATIONS, DOG_LOOKS, THROWABLES, THROWABLE_IDS } from './data.js';
import { audio } from './audio.js';
import { rollContainerLoot, applyItem, itemLabel, makeCtx, attachMeta, damageChar, partyCap } from './game.js';
import { clamp, damp, TAU, angleDelta } from './utils.js';
import { grassTexture, roadTexture, glowTexture, moonTexture, asphaltTexture } from './textures.js';

// Stylized "Fortnite sunset / Minecraft daylight" skies: saturated, bright, readable.
const SKIES = {
  dusk: { top: '#3a63cf', horizon: '#ffae63', sun: '#ffe680', sunDir: [-0.42, 0.14, -0.9], fog: '#b79ad8', fogNear: 74, fogFar: 178, hemiSky: '#d9e8ff', hemiGround: '#a892b8', light: '#ffe0b0', lightPos: [-24, 22, -30], lightInt: 3.2, amb: 1.0, exposure: 1.06, stars: 0.25 },
  camp: { top: '#4a49c2', horizon: '#ff9273', sun: '#ffd98a', sunDir: [0.3, 0.1, -0.95], fog: '#b192cc', fogNear: 74, fogFar: 176, hemiSky: '#e2dcff', hemiGround: '#aa95b8', light: '#ffc690', lightPos: [18, 20, -28], lightInt: 3.1, amb: 1.0, exposure: 1.06, stars: 0.45 },
  border: { top: '#3b8ee8', horizon: '#cfeeff', sun: '#ffffff', sunDir: [-0.18, 0.3, -0.94], fog: '#bfe0ff', fogNear: 84, fogFar: 200, hemiSky: '#f0f8ff', hemiGround: '#bcd6a6', light: '#fff7e0', lightPos: [22, 30, -20], lightInt: 3.2, amb: 1.1, exposure: 1.08, stars: 0.0 },
  dawn: { top: '#4b5fd0', horizon: '#ffb56b', sun: '#ffe6a8', sunDir: [0.25, 0.1, -0.96], fog: '#b39cd2', fogNear: 76, fogFar: 182, hemiSky: '#e6e0ff', hemiGround: '#b49bb8', light: '#ffe6bc', lightPos: [20, 22, -32], lightInt: 3.1, amb: 1.0, exposure: 1.06, stars: 0.25 },
  title: { top: '#03060f', horizon: '#0c1c33', sun: '#a8c8ff', sunDir: [0.42, 0.3, -0.86], fog: '#09111f', fogNear: 30, fogFar: 118, hemiSky: '#5877b8', hemiGround: '#0c101c', light: '#a9c4ff', lightPos: [20, 26, -26], lightInt: 2.0, amb: 0.55, exposure: 0.98, stars: 1.0 },
};

function buildSky(scene, cfg, radius = 300) {
  const geo = new THREE.SphereGeometry(radius, 28, 16);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      top: { value: new THREE.Color(cfg.top) }, horizon: { value: new THREE.Color(cfg.horizon) },
      sun: { value: new THREE.Color(cfg.sun) }, sunDir: { value: new THREE.Vector3(...cfg.sunDir).normalize() },
    },
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform vec3 top; uniform vec3 horizon; uniform vec3 sun; uniform vec3 sunDir; varying vec3 vW;
      void main(){ vec3 d = normalize(vW - cameraPosition); float h = clamp(d.y * 1.5 + 0.06, 0.0, 1.0);
        vec3 c = mix(horizon, top, pow(h, 0.55));
        float s = max(dot(d, sunDir), 0.0);
        c += sun * pow(s, 90.0) * 1.6 + sun * pow(s, 7.0) * 0.25;
        gl_FragColor = vec4(c, 1.0); }`,
  });
  const m = new THREE.Mesh(geo, mat); m.frustumCulled = false; m.renderOrder = -10; scene.add(m);
  // sun glow sprite
  const sd = new THREE.Vector3(...cfg.sunDir).normalize().multiplyScalar(radius * 0.82);
  const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(cfg.sun), color: new THREE.Color(cfg.sun), transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  spr.position.copy(sd); spr.scale.setScalar(radius * 0.32); scene.add(spr);
  if (cfg.stars > 0) {
    const N = 260, pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const a = Math.random() * TAU, y = 0.12 + Math.random() * 0.85, r = Math.sqrt(1 - y * y) * radius * 0.94;
      pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = y * radius * 0.94; pos[i * 3 + 2] = Math.sin(a) * r;
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pm = new THREE.PointsMaterial({ color: 0xdfe8ff, size: 1.6, sizeAttenuation: false, transparent: true, opacity: cfg.stars, depthWrite: false, fog: false });
    scene.add(new THREE.Points(g, pm));
  }
  return m;
}

function setupLights(scene, cfg) {
  const hemi = new THREE.HemisphereLight(new THREE.Color(cfg.hemiSky), new THREE.Color(cfg.hemiGround), 1.25); scene.add(hemi);
  const sun = new THREE.DirectionalLight(new THREE.Color(cfg.light), cfg.lightInt);
  sun.position.set(...cfg.lightPos); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  const c = sun.shadow.camera; c.left = -36; c.right = 36; c.top = 36; c.bottom = -36; c.near = 1; c.far = 120;
  sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.03;
  scene.add(sun); scene.add(sun.target);
  const amb = new THREE.AmbientLight(new THREE.Color(cfg.hemiSky), cfg.amb); scene.add(amb);
  return { hemi, sun, amb };
}

const KEY = { x: 0, z: 0 };
function collideMove(pos, dx, dz, radius, colliders) {
  let nx = pos.x + dx;
  for (const c of colliders) {
    if (nx > c.minX - radius && nx < c.maxX + radius && pos.z > c.minZ - radius && pos.z < c.maxZ + radius) {
      if (dx > 0) nx = Math.min(nx, c.minX - radius); else if (dx < 0) nx = Math.max(nx, c.maxX + radius);
    }
  }
  pos.x = nx;
  let nz = pos.z + dz;
  for (const c of colliders) {
    if (pos.x > c.minX - radius && pos.x < c.maxX + radius && nz > c.minZ - radius && nz < c.maxZ + radius) {
      if (dz > 0) nz = Math.min(nz, c.minZ - radius); else if (dz < 0) nz = Math.max(nz, c.maxZ + radius);
    }
  }
  pos.z = nz;
}

const ZOMBIE_LOOKS = {
  shambler: { skin: '#7e9a6a', shirtColor: '#4a5a52', hairColor: '#2a2e26', pantsColor: '#3c3a34', hairStyle: 'short' },
  runner: { skin: '#9b8f7a', shirtColor: '#8a2f2a', hairColor: '#3a2a1e', pantsColor: '#2f2c30', hairStyle: 'spiky' },
  brute: { skin: '#6f7f5c', shirtColor: '#3c3f35', hairColor: '#1f231c', pantsColor: '#2a2b26', hairStyle: 'bald' },
  hound: { skin: '#7b7f6b', hairColor: '#4a4238', shirtColor: '#b33a2a' },
  raider: { skin: '#d9a07a', shirtColor: '#7a2f2a', hairColor: '#2b1c12', pantsColor: '#3a3a30', hairStyle: 'mohawk', accessory: 'bandana' },
};

export class GameEngine {
  constructor(canvas, floatLayer) {
    this.canvas = canvas;
    this.floatLayer = floatLayer;
    // Stylized blocky pipeline: crisp full-resolution render, nearest-neighbour block
    // textures (Minecraft), saturated cartoon lighting (Fortnite-esque).
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', alpha: false });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.1, 700);
    this.pixelScale = 1; this.lowRes = { w: 320, h: 240 };
    this.resize();
    this.scene = null;
    this.mode = null;
    this.paused = false;
    this.hooks = {};
    this.input = null;
    this.t = 0; this.last = performance.now();
    this.bound = false;
    this.resize = this.resize.bind(this);
    window.addEventListener('resize', this.resize);
    this._pointer = { x: 0, y: 0, has: false };
    canvas.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = canvas.getBoundingClientRect();
      this._pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      this._pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      this._pointer.has = true;
    });
    this.ray = new THREE.Raycaster();
    this.clock = new THREE.Clock();
    this._loop = this._loop.bind(this);
    requestAnimationFrame(this._loop);
  }

  setInput(inp) { this.input = inp; }
  setHooks(h) { this.hooks = h || {}; }
  setPaused(p) { this.paused = !!p; if (p && this.input) this.input.resetTransient(); }

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    if (this.camera) { this.camera.aspect = w / Math.max(1, h); this.camera.updateProjectionMatrix(); }
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.setSize(w, h);
  }

  _clearScene() {
    if (this.scene) {
      this.scene.traverse(o => {
        if (o.isMesh || o.isPoints || o.isLine || o.isSprite) {
          if (o.geometry && !o.geometry.userData?.shared) { /* keep cached world geometry (small) */ }
        }
      });
      this.scene = null;
    }
    if (this.floatLayer) this.floatLayer.innerHTML = '';
    this.floaters = [];
    if (this.input) this.input.resetTransient();
  }

  // ------------------------------------------------------------ TITLE ----
  startTitle() {
    this.stop();
    const cfg = SKIES.title;
    const scene = new THREE.Scene(); this.scene = scene;
    scene.fog = new THREE.Fog(new THREE.Color(cfg.fog), cfg.fogNear, cfg.fogFar);
    buildSky(scene, cfg, 300); setupLights(scene, cfg);
    this.renderer.toneMappingExposure = cfg.exposure;
    this.camera.fov = 50; this.camera.updateProjectionMatrix();

    // road running into the distance
    const roadMat = new THREE.MeshStandardMaterial({ map: roadTexture(), roughness: 0.92 });
    roadMat.map = roadMat.map.clone(); roadMat.map.wrapS = roadMat.map.wrapT = THREE.RepeatWrapping; roadMat.map.repeat.set(1, 26); roadMat.map.needsUpdate = true;
    const road = new THREE.Mesh(new THREE.PlaneGeometry(10.5, 260), roadMat); road.rotation.x = -Math.PI / 2; road.position.set(0, 0, -80); road.receiveShadow = true; scene.add(road);
    const groundMat = new THREE.MeshStandardMaterial({ map: grassTexture(), roughness: 1 });
    groundMat.map = groundMat.map.clone(); groundMat.map.wrapS = groundMat.map.wrapT = THREE.RepeatWrapping; groundMat.map.repeat.set(26, 26); groundMat.map.needsUpdate = true;
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(500, 500), groundMat); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.03; ground.receiveShadow = true; scene.add(ground);

    const car = createCar('sedan', CARS.sedan.color, { lights: true }); car.position.set(-1.1, 0, 2.5); car.rotation.y = 0.16; scene.add(car);
    // survivors
    const looks = [
      { skin: '#f2c9a5', hairColor: '#3b2416', shirtColor: '#c0392b', pantsColor: '#27364d', hairStyle: 'short', accessory: 'backpack' },
      { skin: '#9a6440', hairColor: '#1b1410', shirtColor: '#2f6fb5', pantsColor: '#2b2b30', hairStyle: 'spiky', accessory: 'none' },
      { skin: '#e0a77c', hairColor: '#d9b25f', shirtColor: '#2f8f6b', pantsColor: '#5a4632', hairStyle: 'long', accessory: 'glasses' },
      { skin: '#c68a5e', hairColor: '#6b3f1d', shirtColor: '#d98b2b', pantsColor: '#3f4a3a', hairStyle: 'cap', accessory: 'scarf' },
    ];
    this.titleRigs = looks.map((look, i) => {
      const rig = createHumanoid({ look });
      const x = -3.2 + i * 1.15, z = 5.4 + (i % 2) * 0.5;
      rig.group.position.set(x, 0, z); rig.group.rotation.y = Math.PI + (i - 1.5) * -0.12; rig.group.rotation.y = Math.PI - 0.15 + i * 0.1;
      scene.add(rig.group);
      setRigWeapon(rig, ['bat', 'pistol', 'crowbar', 'hockey'][i]);
      return rig;
    });
    const dog = createDogRig({ look: DOG_LOOKS[0] }); dog.group.position.set(1.4, 0, 4.6); dog.group.rotation.y = Math.PI + 0.4; scene.add(dog.group);
    this.titleDog = dog;
    // horde silhouettes pressed close behind the title logo, like a night-time mob
    this.titleHorde = [];
    for (let i = 0; i < 40; i++) {
      const z = -9 - Math.random() * 26, x = (Math.random() - 0.5) * 19;
      const zt = i % 6 === 0 ? 'runner' : 'shambler';
      const rig = createHumanoid({ zombie: true, zombieType: zt, simple: true, shadows: false, look: { ...ZOMBIE_LOOKS[zt], skin: i % 2 ? '#5d7a55' : '#4d6650' }, eyeColor: 0xd8ff6a });
      rig.group.position.set(x, 0, z); rig.group.rotation.y = Math.random() * 0.6 - 0.3 + Math.PI;
      rig.group.rotation.y = 0; scene.add(rig.group); rig.t = rig.t = Math.random() * 10;
      this.titleHorde.push(rig);
    }
    // wrecks & trees
    for (const [x, z, ry, col, type] of [[4.8, -16, 0.5, 0x5a3a3a, 'pickup'], [-5.2, -27, -0.3, 0x39503f, 'wagon'], [6.5, -44, 1.2, 0x4a5d6b, 'sedan']]) {
      const w = createCar(type, col, { lights: false, rough: 0.8 }); w.position.set(x, 0, z); w.rotation.y = ry; w.rotation.z = 0.06; scene.add(w);
    }
    for (let i = 0; i < 46; i++) {
      const side = i % 2 ? 1 : -1, x = side * (8 + Math.random() * 26), z = 8 - Math.random() * 130;
      const tr = makePine(); tr.position.set(x, 0, z); tr.scale.setScalar(0.8 + Math.random() * 0.7); scene.add(tr);
    }
    const moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: moonTexture(), transparent: true, opacity: 0.9, fog: false })); moon.scale.setScalar(26); moon.position.set(55, 62, -170); scene.add(moon);
    this.titleCam = { x: 0, y: 2.3, z: 12.5 };
    this.mode = 'title'; this.paused = false; this.t = 0;
  }

  // ----------------------------------------------------------- EXPLORE ----
  startExplore(state, loc, hooks) {
    this.stop();
    this.state = state; this.loc = loc; this.hooks = hooks || {};
    attachMeta(state, this.hooks.meta || { perkXp: {}, unlocked: [] });
    if (!state.throwables) state.throwables = { grenade: 0, molotov: 0, pipebomb: 0, throwing_axe: 0 };
    // Good Dog Whistle: if the car was full at the start, the dog joins as soon as a seat opens up.
    if (state.dogAtStart && state.party.length < partyCap(state)) {
      state.dogAtStart = false;
      makeCtx().dog(state);
      this.hooks.onPartyChanged?.();
    }
    const cfg = loc.type === 'border' ? SKIES.border : (loc.type === 'camp' || loc.type === 'bandit' || loc.type === 'farm') ? SKIES.camp : SKIES.dusk;
    const scene = new THREE.Scene(); this.scene = scene;
    scene.fog = new THREE.Fog(new THREE.Color(cfg.fog), cfg.fogNear, cfg.fogFar);
    buildSky(scene, cfg, 300); this.lights = setupLights(scene, cfg);
    this.renderer.toneMappingExposure = cfg.exposure;
    this.camera.fov = 58; this.camera.updateProjectionMatrix();
    audio.setEngine(0, 0);

    const world = buildWorld(loc); scene.add(world.group);
    this.world = world;
    this.colliders = world.colliders;
    this.t = 0; this.mode = 'explore'; this.paused = false;
    this.entities = []; this.enemies = []; this.particles = []; this.tracers = []; this.floaters = [];
    this.projectiles = []; this.rings = []; this.flashes = [];
    this.squadHold = false; this.prompt = null; this.finished = false; this.over = false;
    // Stylized storybook camera: low enough to show the sky + landmarks, pulled
    // back enough to read the whole fight (blocky toy characters, Fortnite-like framing).
    this.camYaw = 0; this.camPitch = 0.48; this.camDist = 12.5; this.shake = 0; this.hitStop = 0;
    this.spawnTimer = 2.5; this.spawnBudget = 0; this.siegeActive = false; this.siegeLeft = 0; this.exitOpen = true;
    this.waveT = 0; this.combatT = 0; this.lastHurtT = 0; this.defeatT = 0;
    this.aimPoint = new THREE.Vector3();

    // ---- party entities
    const humans = state.party.filter(c => c.playerIndex >= 0 && c.playerIndex !== undefined);
    const humanCount = humans.length ? Math.max(...humans.map(c => c.playerIndex)) + 1 : 0;
    let aiSpawnIdx = 0;
    const start = world.playerStart;
    const startOffsets = [[0, 0], [1.8, 0.55], [-1.8, 0.45], [0.7, 1.9], [-0.9, 1.9]];
    state.party.forEach((char, i) => {
      const isHuman = char.playerIndex >= 0 && char.playerIndex !== undefined && !char.isCompanion;
      const [ox, oz] = startOffsets[i % startOffsets.length];
      const ent = this._makePartyEntity(char, isHuman ? char.playerIndex : -1, start.x + ox, start.z + oz - (isHuman ? 0 : 0.4));
      ent.isHuman = isHuman; ent.follow = !isHuman;
      this.entities.push(ent); scene.add(ent.rig.group);
      if (!isHuman) aiSpawnIdx++;
    });
    this.playerCount = humanCount;
    this._assignLeaders();

    // ---- siege / border setup
    if (loc.objective === 'siege' || loc.objective === 'border') {
      this.siegeActive = true; this.siegeLeft = loc.siegeTime || 50;
      this.exitOpen = false;
      if (loc.type === 'border') {
        audio.play('horn');
        if (world.extra.barrierArm) world.extra.barrierArm.rotation.x = -0.15;
      }
      this.spawnBudget = Math.round((loc.hordeSize || 8) * (loc.objective === 'border' ? 3.4 : 2.6));
    }
    // ---- initial zombie population
    const spawns = world.zombieSpawns;
    const shuffled = spawns.map((s, i) => ({ s, k: Math.random() })).sort((a, b) => a.k - b.k).map(o => o.s);
    let si = 0;
    const takeSpot = () => shuffled[(si++) % Math.max(1, shuffled.length)] || { x: (Math.random() - 0.5) * 40, z: (Math.random() - 0.5) * 40 };
    const spawnType = (type) => { const p = takeSpot(); this._spawnEnemy(type, p.x + (Math.random() - 0.5) * 3, p.z + (Math.random() - 0.5) * 3); };
    const initList = [];
    for (let i = 0; i < Math.min(loc.shamblers || 0, 26); i++) initList.push('shambler');
    for (let i = 0; i < Math.min(loc.runners || 0, 9); i++) initList.push('runner');
    for (let i = 0; i < (loc.brutes || 0); i++) initList.push('brute');
    for (let i = 0; i < Math.min(loc.raiders || 0, 9); i++) initList.push('raider');
    if (loc.objective === 'trade' || loc.type === 'start') initList.length = 0;
    initList.forEach(t => spawnType(t));

    // ---- trader NPC presence
    if (world.npc) {
      this.npcRig = world.traderModel || null;
    }

    const exitCar = world.exitCar; if (exitCar) setCarLights(exitCar, true);

    // camera snap
    this._updateCamera(1, true);
    this.hooks.onHud?.();
  }

  _makePartyEntity(char, playerIndex, x, z) {
    const isDog = !!char.isDog;
    const rig = isDog ? createDogRig({ look: char.look }) : createHumanoid({ look: char.look, isRobot: !!char.isRobot, scale: 1 });
    const g = rig.group; g.position.set(x, 0, z); g.rotation.y = Math.PI;
    if (!isDog) setRigWeapon(rig, this._currentWeapon(char)?.id || 'fists');
    const ent = {
      char, rig, isDog, playerIndex, isHuman: playerIndex >= 0, follow: playerIndex < 0,
      gun: char.gun ? { ...char.gun } : null,
      yaw: Math.PI, aimYaw: Math.PI, moveX: 0, moveZ: 0, moving: 0,
      stam: 100, maxStam: 100, atkCd: 0, swingT: 0, swingDur: 0, shootT: 0, shootDur: 0.22,
      dodgeT: 0, dodgeCd: 0, dodgeDx: 0, dodgeDz: 0, invuln: 0, healT: 0, healCd: 0,
      hitFlash: 0, stepT: 0, speedBoost: 1, dead: false, deadT: 0, aiT: 0, aiWander: { x, z }, aiAtkCd: 0, holdPos: null,
      alive: true, rigT: Math.random() * 10,
    };
    ent.stamMax = 100;
    return ent;
  }

  _assignLeaders() {
    // The lowest-index living human is the leader companions follow.
    const humans = this.entities.filter(e => e.isHuman && e.char.alive);
    this.leader = humans[0] || this.entities.find(e => e.char.alive) || null;
    for (const e of this.entities) if (e.follow) e.leaderRef = this.leader;
  }

  _currentWeapon(char) {
    if (char.isDog) return null;
    // prefer gun if it has ammo and user is shooting; handled per action; default display melee
    if (char._useGun && char.gun) return WEAPONS[char.gun.id];
    return WEAPONS[char.melee?.id || 'fists'] || WEAPONS.fists;
  }

  // ------------------------------------------------------------ ENEMIES ---
  _spawnEnemy(type, x, z, fromPerimeter = false) {
    const def = ZOMBIES[type]; if (!def) return null;
    const isHound = type === 'hound';
    const rig = def.dog ? createDogRig({ zombie: true, look: { ...ZOMBIE_LOOKS.hound, skin: '#7b7f6b' } })
      : createHumanoid({ zombie: !def.human, zombieType: type, look: { ...(ZOMBIE_LOOKS[type] || ZOMBIE_LOOKS.shambler) }, eyeColor: def.eye });
    if (def.human) { setRigWeapon(rig, ['bat', 'crowbar', 'machete', 'board'][Math.floor(Math.random() * 4)]); rig.group.scale.setScalar(0.98 + Math.random() * 0.08); }
    const g = rig.group;
    if (!isHound) g.position.set(x, 0, z); else g.position.set(x, 0, z);
    rig.t = Math.random() * 10;
    g.rotation.y = Math.random() * TAU;
    this.scene.add(g);
    const e = {
      type, def, rig, enemy: true, human: !!def.human, dog: !!def.dog, hp: def.hp, maxHp: def.hp,
      dmg: def.dmg, speed: def.speed * (0.9 + Math.random() * 0.2), range: def.range, atkCd: 0.4 + Math.random() * 0.6, atkTimer: 0,
      atkT: 0, kbResist: def.kbResist || 0, vx: 0, vz: 0, hitFlash: 0, dead: false, deadT: 0, yaw: g.rotation.y, rigT: rig.t,
      alertT: 0, target: null, idleDir: Math.random() * TAU, idleT: 1 + Math.random() * 3, spawnT: fromPerimeter ? 0 : 0.25, warned: false,
    };
    this.enemies.push(e);
    return e;
  }

  _hitEnemy(e, dmg, kx, kz, kb, isGun) {
    if (e.dead) return;
    e.hp -= dmg;
    e.hitFlash = 0.22;
    flashRig(e.rig, 0xffe2d0, 0.75);
    const kbm = kb * (1 - e.kbResist);
    e.vx += kx * kbm * 1.6; e.vz += kz * kbm * 1.6;
    e.alertT = 8;
    this._blood(e.rig.group.position, isGun ? 5 : 3);
    if (e.hp <= 0) {
      e.dead = true; e.deadT = 0;
      this.state.kills = (this.state.kills || 0) + 1;
      audio.play('kill', { volume: 0.8 });
      this._floater(e.rig.group.position, e.type === 'brute' ? 'BRUTE DOWN' : this._killWord(), e.human ? '#ff8f6b' : '#ffe27a', e.type === 'brute');
      if (e.type === 'brute') { audio.play('roar', { volume: 0.5 }); this.shake = Math.max(this.shake, 0.35); }
      // raiders may drop ammo
      if (e.human && Math.random() < 0.7) {
        const kind = Math.random() < 0.5 ? 'ammoPistol' : 'shells';
        this.state.supplies[kind] = (this.state.supplies[kind] || 0) + 3;
        this._floater(e.rig.group.position, `+3 ${kind === 'ammoPistol' ? 'Pistol Ammo' : 'Shells'}`, '#9fe3ff');
        this.hooks.onHud?.();
      }
      this.hooks.onHud?.();
    }
  }

  _killWord() {
    return ['Down!', 'Smashed!', 'Lights out!', 'Crunch!', 'Bonk!'][Math.floor(Math.random() * 5)];
  }

  // ---------------------------------------------------------- EFFECTS -----
  _blood(pos, n = 4, color = 0x9c1f1f) {
    if (!this.scene || this._settings().blood === false) return;
    for (let i = 0; i < n && this.particles.length < 90; i++) {
      const m = new THREE.Mesh(this._pGeo(), this._pMat(color));
      m.position.set(pos.x + (Math.random() - 0.5) * 0.3, 1.0 + Math.random() * 0.5, pos.z + (Math.random() - 0.5) * 0.3);
      m.scale.setScalar(0.08 + Math.random() * 0.08);
      this.scene.add(m);
      this.particles.push({ m, vx: (Math.random() - 0.5) * 3.2, vy: 1.5 + Math.random() * 2.4, vz: (Math.random() - 0.5) * 3.2, life: 0.45 + Math.random() * 0.3, max: 0.7, grav: 9 });
    }
  }
  _sparks(pos, n = 4, color = 0xffd27a) {
    if (!this.scene) return;
    for (let i = 0; i < n && this.particles.length < 90; i++) {
      const m = new THREE.Mesh(this._pGeo(), this._pMat(color));
      m.position.set(pos.x, pos.y, pos.z); m.scale.setScalar(0.05 + Math.random() * 0.05);
      this.scene.add(m);
      this.particles.push({ m, vx: (Math.random() - 0.5) * 4, vy: Math.random() * 2.2, vz: (Math.random() - 0.5) * 4, life: 0.25 + Math.random() * 0.2, max: 0.45, grav: 4 });
    }
  }
  _pGeo() { if (!this._pg) { this._pg = new THREE.BoxGeometry(1, 1, 1); this._pg.userData.shared = true; } return this._pg; }
  _pMat(color) { if (!this._pm) this._pm = new Map(); if (!this._pm.has(color)) this._pm.set(color, new THREE.MeshBasicMaterial({ color })); return this._pm.get(color); }

  _tracer(from, to, color = 0xffe08a) {
    if (!this.scene) return;
    const geo = new THREE.BufferGeometry().setFromPoints([from.clone(), to.clone()]);
    const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.9 });
    const line = new THREE.Line(geo, mat); this.scene.add(line);
    this.tracers.push({ line, life: 0.09 });
  }

  _floater(pos, text, color = '#ffffff', big = false) {
    if (!this.floatLayer) return;
    const el = document.createElement('div');
    el.className = 'floater' + (big ? ' big' : '');
    el.textContent = text; el.style.color = color;
    this.floatLayer.appendChild(el);
    this.floaters.push({ el, x: pos.x + (Math.random() - 0.5) * 0.5, y: (pos.y || 0) + 2.2, z: pos.z, life: 1.05, max: 1.05, vy: 1.2 });
  }
  _fx(x, y, z, text, color, big) { this._floater({ x, y: y - 2.2, z }, text, color, big); }

  _updateFloaters(dt) {
    if (!this.floaters.length) return;
    const w = window.innerWidth, h = window.innerHeight;
    for (let i = this.floaters.length - 1; i >= 0; i--) {
      const f = this.floaters[i]; f.life -= dt; f.y += f.vy * dt;
      if (f.life <= 0) { f.el.remove(); this.floaters.splice(i, 1); continue; }
      tmpV.set(f.x, f.y, f.z).project(this.camera);
      if (tmpV.z > 1 || tmpV.z < -1) { f.el.style.opacity = '0'; continue; }
      const sx = (tmpV.x * 0.5 + 0.5) * w, sy = (-tmpV.y * 0.5 + 0.5) * h;
      f.el.style.transform = `translate(-50%, -50%) translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px) scale(${(0.85 + 0.25 * Math.min(1, (f.max - f.life) * 5)).toFixed(2)})`;
      f.el.style.opacity = String(clamp(f.life * 2.2, 0, 1));
    }
  }

  // ----------------------------------------------------------- UPDATE -----
  _loop() {
    requestAnimationFrame(this._loop);
    const dt = Math.min(0.05, Math.max(0.0005, (performance.now() - this.last) / 1000));
    this.last = performance.now();
    try {
      // Mode and scene can change mid-frame (e.g. exploring -> exit -> map), so re-check before rendering.
      if (this.mode === 'title') {
        this._updateTitle(dt);
        if (this.mode === 'title' && this.scene) this.renderer.render(this.scene, this.camera);
      } else if (this.mode === 'explore') {
        if (!this.paused) this._updateExplore(dt);
        if (this.mode === 'explore' && this.scene) {
          this._updateFloaters(this.paused ? 0 : dt);
          this.renderer.render(this.scene, this.camera);
        }
      } else if (this.mode === 'drive') {
        if (!this.paused) { this._updateDrive(dt); this._updateDrivePops(dt); }
        if (this.mode === 'drive' && this.dscene) this.renderer.render(this.dscene, this.camera);
      }
      if (this.mode && this.hooks.onFrame && !this.paused) this.hooks.onFrame(dt);
    } catch (err) {
      console.error('[engine] frame error', err);
    }
  }

  _updateTitle(dt) {
    this.t += dt;
    if (this.input) { this.input.update(dt); this.input.takeCamera(); }
    const tx = Math.sin(this.t * 0.13) * 1.4, tz = 11.2 + Math.cos(this.t * 0.11) * 0.8;
    this.camera.position.set(tx, 2.15 + Math.sin(this.t * 0.2) * 0.15, tz);
    this.camera.lookAt(0.2, 1.5, -2.5);
    if (this.titleRigs) this.titleRigs.forEach((rig, i) => {
      animateRig(rig, this.t, 0.05, { armed: true, phase: this.t * 1.2 + i });
      if (rig.parts.head) rig.parts.head.rotation.y = Math.sin(this.t * 0.5 + i * 1.7) * 0.3;
    });
    if (this.titleDog) animateRig(this.titleDog, this.t, 0, {});
    if (this.titleHorde) this.titleHorde.forEach((rig, i) => {
      const p = rig.group.position;
      p.z += dt * (i % 6 === 0 ? 0.9 : 0.45);
      if (p.z > 1.5) p.z = -32 - Math.random() * 8;
      animateRig(rig, this.t + i, 1, { zombie: true, phase: this.t * 3 + i });
    });
  }

  stop() {
    this._clearScene();
    this.mode = null; this.paused = false;
    this.entities = []; this.enemies = []; this.particles = []; this.tracers = []; this.floaters = []; this.drivePops = [];
    this.projectiles = []; this.rings = []; this.flashes = [];
    this.world = null; this.titleRigs = null; this.titleHorde = null; this.titleDog = null;
    this.dscene = null; this.dcar = null; this.obstacles = null;
    audio.setEngine(0, 0);
  }

  // Player options that affect the 3D presentation (set via hooks.meta.settings).
  _settings() { return (this.hooks && this.hooks.meta && this.hooks.meta.settings) || {}; }
  _shakeScale() { const v = this._settings().shake; return typeof v === 'number' ? Math.max(0, Math.min(2, v)) : 1; }

  // ------------------------------------------------------- EXPLORE LOGIC --
  _updateExplore(dt) {
    if (this.hitStop > 0) { this.hitStop -= dt; dt *= 0.15; }
    this.t += dt;
    const inp = this.input;
    const cam = inp ? inp.takeCamera() : { dx: 0, dy: 0, zoom: 0 };
    this.camYaw -= cam.dx * 0.006;
    this.camPitch = clamp(this.camPitch + cam.dy * 0.004, 0.3, 1.25);
    this.camDist = clamp(this.camDist + cam.zoom * 0.8, 6.5, 20);
    if (inp) inp.update(dt);

    const state = this.state, loc = this.loc, world = this.world, colliders = this.colliders;
    const pausedGame = this.hooks.isBlocked?.() === true;
    if (pausedGame) { this._updateFloaters(0); return; }

    // ---- aim point for P1 mouse
    if (inp && this._pointer.has && state.party.length) {
      this.ray.setFromCamera({ x: this._pointer.x, y: this._pointer.y }, this.camera);
      const o = this.ray.ray.origin, d = this.ray.ray.direction;
      if (Math.abs(d.y) > 0.0001) {
        const tt = (1.0 - o.y) / d.y;
        if (tt > 0 && tt < 80) this.aimPoint.set(o.x + d.x * tt, 0, o.z + d.z * tt);
      }
    }

    // ---- party update
    for (const e of this.entities) this._updatePartyEntity(e, dt, inp);
    // ---- enemies update
    this._updateEnemies(dt);
    // ---- interactables
    this._updateInteract(dt);
    // ---- throwables, blasts & effects
    this._updateProjectiles(dt);
    // ---- siege timer & spawning
    this._updateSiege(dt);

    // ---- particles & tracers
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i]; p.life -= dt; p.vy -= p.grav * dt;
      p.m.position.x += p.vx * dt; p.m.position.y += p.vy * dt; p.m.position.z += p.vz * dt;
      if (p.m.position.y < 0.03) { p.m.position.y = 0.03; p.vy *= -0.3; p.vx *= 0.5; p.vz *= 0.5; }
      p.m.scale.setScalar(Math.max(0.001, (p.life / p.max) * 0.12));
      if (p.life <= 0) { this.scene.remove(p.m); this.particles.splice(i, 1); }
    }
    for (let i = this.tracers.length - 1; i >= 0; i--) {
      const tr = this.tracers[i]; tr.life -= dt; tr.line.material.opacity = Math.max(0, tr.life / 0.09) * 0.9;
      if (tr.life <= 0) { this.scene.remove(tr.line); tr.line.geometry.dispose(); tr.line.material.dispose(); this.tracers.splice(i, 1); }
    }
    // loot beacons animation
    for (const s of world.lootSpots) {
      if (s.opened) continue;
      if (s.beacon) { s.beacon.rotation.y += dt * 2.2; s.beacon.position.y = 2.25 + Math.sin(this.t * 2.5 + s.phase) * 0.14; }
      if (s.ring) s.ring.material.opacity = 0.35 + 0.25 * Math.sin(this.t * 3 + s.phase);
    }
    if (world.rescue && !world.rescue.rescued) {
      const r = world.rescue;
      if (r.beacon) { r.beacon.rotation.y += dt * 2; r.beacon.position.y = 3.2 + Math.sin(this.t * 2.4) * 0.15; }
    }
    if (world.extra.blades) world.extra.blades.rotation.z += dt * 0.7;

    // ---- defeat check
    const anyAlive = this.entities.some(e => e.isHuman && e.char.alive);
    if (!anyAlive && !this.over) {
      this.defeatT += dt;
      if (this.defeatT > 1.6) { this.over = true; this.hooks.onDefeat?.(); }
    }
    this._updateCamera(dt, false);
  }

  _updateCamera(dt, snap) {
    if (!this.entities) return;
    const lead = this.entities.find(e => e.isHuman && e.char.alive) || this.entities[0];
    if (!lead) return;
    const tx = lead.rig.group.position.x, tz = lead.rig.group.position.z;
    const yaw = this.camYaw, pitch = this.camPitch, dist = this.camDist;
    // Look slightly ahead of the party (north by default) so storefronts,
    // landmarks and incoming zombies sit in frame instead of empty foreground.
    // Narrow portrait screens keep the party near the middle of the safe play area
    // so touch controls do not cover the characters.
    const narrow = this.camera.aspect < 0.85;
    const ahead = narrow ? 1.0 : 4.0;
    const effDist = dist + (narrow ? 2.4 : 0);
    const fx = tx - Math.sin(yaw) * ahead, fz = tz - Math.cos(yaw) * ahead;
    const ox = Math.sin(yaw) * Math.cos(pitch) * effDist, oz = Math.cos(yaw) * Math.cos(pitch) * effDist, oy = Math.sin(pitch) * effDist + 1.0;
    const tx2 = fx + ox, ty2 = Math.max(1.0, oy + 0.9), tz2 = fz + oz;
    if (snap) { this.camera.position.set(tx2, ty2, tz2); }
    else {
      this.camera.position.x = damp(this.camera.position.x, tx2, 9, dt);
      this.camera.position.y = damp(this.camera.position.y, ty2, 9, dt);
      this.camera.position.z = damp(this.camera.position.z, tz2, 9, dt);
    }
    if (this.shake > 0.001) {
      const s = this.shake * this._shakeScale(); this.shake = Math.max(0, this.shake - dt * 1.8);
      this.camera.position.x += (Math.random() - 0.5) * s * 0.6;
      this.camera.position.y += (Math.random() - 0.5) * s * 0.5;
      this.camera.position.z += (Math.random() - 0.5) * s * 0.6;
    }
    this.camera.lookAt(fx, narrow ? 1.35 : 1.15, fz);
    this.camera.updateMatrixWorld();
    if (this.lights && this.lights.sun) {
      const s = this.lights.sun;
      s.target.position.set(fx, 0, fz);
      s.position.set(fx + (s.userData.ox ?? (s.userData.ox = s.position.x)), s.userData.oy ?? (s.userData.oy = s.position.y), fz + (s.userData.oz ?? (s.userData.oz = s.position.z)));
    }
  }

  _moveVecFromInput(ix, iy) {
    const yaw = this.camYaw;
    const dx = ix * Math.cos(yaw) - iy * Math.sin(yaw);
    const dz = -ix * Math.sin(yaw) - iy * Math.cos(yaw);
    return { dx, dz };
  }

  _updatePartyEntity(e, dt, inp) {
    const char = e.char, g = e.rig.group, p = g.position, rig = e.rig;
    if (!char.alive) {
      if (!e.dead) {
        e.dead = true; e.deadT = 0;
        if (!this._floater) { /* noop */ }
      }
      e.deadT += dt;
      g.rotation.x = -Math.min(1, e.deadT * 2.4) * Math.PI * 0.48;
      g.position.y = Math.max(0, 0.12 - e.deadT * 0.05);
      return;
    }
    e.atkCd = Math.max(0, e.atkCd - dt); e.dodgeCd = Math.max(0, e.dodgeCd - dt);
    e.invuln = Math.max(0, e.invuln - dt); e.healCd = Math.max(0, e.healCd - dt);
    if (e.hitFlash > 0) { e.hitFlash -= dt; if (e.hitFlash <= 0) flashRig(rig, 0, 0); }
    // stamina
    const stamRegen = 17 * (1 + (char.mod?.staminaRegen || 0));
    e.stam = Math.min(e.stamMax, e.stam + stamRegen * dt);
    // rig timers
    if (e.swingT > 0) { e.swingT -= dt; if (e.swingT < 0) e.swingT = 0; }
    if (e.shootT > 0) { e.shootT -= dt; if (e.shootT < 0) e.shootT = 0; }

    const isHuman = e.isHuman;
    let ix = 0, iy = 0, sprint = false;
    const actions = {};
    if (isHuman && inp && e.playerIndex < 4) {
      const mv = inp.getMove(e.playerIndex);
      ix = mv.x; iy = mv.y;
      sprint = inp.isDown(e.playerIndex, 'sprint') && (Math.abs(ix) + Math.abs(iy) > 0.1) && e.stam > 2 && e.dodgeT <= 0;
      actions.attack = inp.consume(e.playerIndex, 'attack') || inp.isDown(e.playerIndex, 'attack');
      actions.shoot = inp.consume(e.playerIndex, 'shoot') || inp.isDown(e.playerIndex, 'shoot');
      actions.interact = false; // consumed by _updateInteract later this frame
      actions.dodge = inp.consume(e.playerIndex, 'dodge');
      actions.heal = inp.consume(e.playerIndex, 'heal');
      actions.throw = inp.consume(e.playerIndex, 'throw');
      if (inp.consume(e.playerIndex, 'squad')) this._squadOrder();
    } else {
      const ai = this._aiParty(e, dt);
      ix = ai.ix; iy = ai.iy; sprint = ai.sprint;
      actions.attack = ai.attack; actions.attackHeld = ai.attackHeld; actions.shoot = ai.shoot; actions.interact = false; actions.dodge = false; actions.heal = false;
    }

    // healing channel
    if (e.healT > 0) {
      e.healT -= dt;
      if (e.healT <= 0) {
        if (char.hp < char.maxHp && this.state.supplies.med > 0) {
          this.state.supplies.med -= 1;
          const healAmt = 1 + clamp(Math.round(char.mod?.heal || 0), 0, 3);
          const gained = Math.min(healAmt, char.maxHp - char.hp);
          char.hp += gained;
          audio.play('heal'); this._floater(p, `+${gained} HP`, '#7dffa8'); this.hooks.onHud?.();
        }
      }
      this._animateEntity(e, dt, 0, 0, {});
      return; // rooted while healing
    }
    if (actions.heal && e.healCd <= 0) {
      if (char.isDog || char.isRobot) { /* can't use medkits */ }
      else if (char.hp >= char.maxHp) { if (isHuman) this.hooks.onToast?.('Already at full health.', 'info'); }
      else if (this.state.supplies.med < 1) { if (isHuman) { this.hooks.onToast?.('No medkits left!', 'warn'); audio.play('deny'); } }
      else { e.healT = 1.0; e.healCd = 1.4; audio.play('click'); }
    }

    // convert move to world
    const len = Math.hypot(ix, iy);
    let dx = 0, dz = 0;
    if (len > 0.08) {
      const n = this._moveVecFromInput(ix, iy);
      dx = n.dx; dz = n.dz;
      const l2 = Math.hypot(dx, dz) || 1; dx /= l2; dz /= l2;
    }
    // ---- dodge
    const dodgeCost = Math.max(4, 16 * (1 + (char.mod?.dodgeCost || 0)));
    if (actions.dodge && e.dodgeCd <= 0 && e.dodgeT <= 0 && e.stam >= dodgeCost) {
      e.dodgeT = 0.26; e.dodgeCd = 0.75 * (1 + (char.mod?.dodgeCd || 0)); e.invuln = 0.34; e.stam -= dodgeCost;
      let ddx = dx, ddz = dz;
      if (!ddx && !ddz) { ddx = Math.sin(e.yaw); ddz = Math.cos(e.yaw); }
      e.dodgeDx = ddx; e.dodgeDz = ddz;
      audio.play('dodge', { volume: 0.7 });
    }

    // ---- throwables (grenade / Molotov / pipe bomb / throwing hatchet)
    if (actions.throw) this._throw(e);

    // ---- weapons & attack
    const meleeW = WEAPONS[char.melee?.id || 'fists'] || WEAPONS.fists;
    const gunW = char.gun ? WEAPONS[char.gun.id] : null;
    // A dog inherits its handler's Friend of Dog bonus.
    const dogMod = e.isDog ? clamp(this._partyBestMod('dogBonus'), 0, 1) : 0;
    // shooting
    const wantShoot = actions.shoot;
    if (wantShoot && gunW && e.atkCd <= 0 && e.dodgeT <= 0) {
      const ammoKey = gunW.ammo;
      if ((this.state.supplies[ammoKey] || 0) <= 0) {
        if (actions.shoot) { audio.play('empty'); if (isHuman) this.hooks.onToast?.(`Out of ${gunW.name} ammo!`, 'warn'); e.atkCd = 0.3; }
      } else {
        this._shoot(e, gunW);
      }
    }
    // melee
    if (actions.attack && e.atkCd <= 0 && e.dodgeT <= 0) {
      this._melee(e, meleeW);
    }
    // hold-to-attack for AI handled by aiAtkCd
    if (!isHuman && actions.attackHeld && e.atkCd <= 0 && !gunW && e.dodgeT <= 0) this._melee(e, meleeW);

    // ---- movement
    let speedMul = 1;
    if (char.mod?.speed) speedMul += char.mod.speed;
    // heavy weapon slow
    if (meleeW && WEAPONS[char.melee?.id] && (char.melee.id === 'sledge' || char.melee.id === 'chainsaw')) speedMul *= 0.9;
    if (meleeW && !gunW && char.melee?.id !== 'fists') speedMul *= 1.0;
    let speed = 4.7 * speedMul;
    if (char.isDog) speed = 5.6;
    if (sprint) { speed *= 1.42; e.stam = Math.max(0, e.stam - (13 * (1 + (char.mod?.sprintCost || 0))) * dt); if (e.stam <= 0) sprint = false; }
    if (e.swingT > 0) speed *= 0.45;
    if (e.shootT > 0) speed *= 0.7;
    let mx = 0, mz = 0;
    if (e.dodgeT > 0) {
      e.dodgeT -= dt; mx = e.dodgeDx * 15.5; mz = e.dodgeDz * 15.5;
      e.yaw = Math.atan2(e.dodgeDx, e.dodgeDz);
    } else if (dx || dz) {
      mx = dx * speed; mz = dz * speed;
      // face aim point for P1 when mouse moved recently; otherwise face move
      let face = Math.atan2(dx, dz);
      if (isHuman && e.playerIndex === 0 && inp && (inp.mouse.down[0] || inp.mouse.down[2] || e.swingT > 0 || e.shootT > 0) && this._pointer.has) {
        const apx = this.aimPoint.x - p.x, apz = this.aimPoint.z - p.z;
        if (Math.hypot(apx, apz) > 0.5) face = Math.atan2(apx, apz);
      }
      e.yaw = e.yaw + angleDelta(e.yaw, face) * Math.min(1, dt * 14);
    }
    if (e.dodgeT <= 0) {
      collideMove(p, mx * dt, mz * dt, 0.42, this.colliders);
    } else {
      collideMove(p, mx * dt, mz * dt, 0.42, this.colliders);
    }
    // keep inside world bounds safety
    const b = this.world.bounds; p.x = clamp(p.x, b.minX + 1, b.maxX - 1); p.z = clamp(p.z, b.minZ + 1, b.maxZ - 1);
    g.rotation.y = e.yaw; g.position.y = 0;
    const moving = (Math.abs(mx) + Math.abs(mz)) > 0.1 ? (sprint ? 1.25 : 1) : 0;
    e.moving = moving;
    e.moveX = mx; e.moveZ = mz;
    // footsteps
    if (moving > 0 && e.dodgeT <= 0) {
      e.stepT -= dt;
      if (e.stepT <= 0) { e.stepT = sprint ? 0.26 : 0.36; e.rig._step = true; }
    }
    // rig weapon display
    if (!char.isDog) {
      const useGun = gunW && (wantShoot || e.shootT > 0.02 || (char._useGun && !actions.attack));
      if (e.shootT > 0.02) char._useGun = true; else if (e.swingT > 0.02) char._useGun = false;
      const wid = char._useGun && gunW ? gunW.id : (char.melee?.id || 'fists');
      setRigWeapon(rig, wid);
    }
    this._animateEntity(e, dt, moving, e.dodgeT > 0 ? 1 : 0, {});
  }

  _animateEntity(e, dt, moving, dodge, extra) {
    const rig = e.rig;
    const swing = e.swingDur > 0 && e.swingT > 0 ? 1 - clamp(e.swingT / e.swingDur, 0, 1) : 0;
    const shoot = e.shootDur > 0 && e.shootT > 0 ? 1 - clamp(e.shootT / e.shootDur, 0, 1) : 0;
    const armed = !e.isDog && (e.char.melee?.id !== 'fists' || e.char.gun);
    if (e.char.isDog) { animateRig(rig, this.t, moving, { armed }); }
    else animateRig(rig, this.t, moving, { swing, shoot, armed: !!armed, phase: this.t * 9.5 * (moving > 1 ? 1.25 : 1) });
    if (dodge > 0) rig.body.rotation.x = 1.05;
    if (e.healT > 0) { rig.parts.armL.rotation.x = -1.1; rig.parts.armR.rotation.x = -1.1; rig.parts.armL.rotation.z = 0.3; rig.parts.armR.rotation.z = -0.3; }
  }

  _squadOrder() {
    this.squadHold = !this.squadHold;
    for (const e of this.entities) if (e.follow) e.holdPos = this.squadHold ? { x: e.rig.group.position.x, z: e.rig.group.position.z } : null;
    audio.play('click');
    this.hooks.onToast?.(this.squadHold ? 'Squad order: HOLD POSITION' : 'Squad order: FOLLOW ME', 'info');
  }

  // --------------------------------------------------- COMBAT: PLAYERS ---
  _aimDirFor(e) {
    const p = e.rig.group.position;
    if (e.isHuman && e.playerIndex === 0 && (e.char._useGun || true) && this._pointer.has) {
      const dx = this.aimPoint.x - p.x, dz = this.aimPoint.z - p.z, d = Math.hypot(dx, dz);
      if (d > 0.6 && d < 22) return { dx: dx / d, dz: dz / d };
    }
    return { dx: Math.sin(e.yaw), dz: Math.cos(e.yaw) };
  }

  _partyBestMod(key) {
    let v = 0;
    for (const ent of (this.entities || [])) if (ent.char && ent.char.alive) v = Math.max(v, ent.char.mod?.[key] || 0);
    return v;
  }

  _melee(e, w) {
    const char = e.char;
    if (e.stam < 6) return;
    const stamCost = Math.max(6, (w.stam || 6) * (1 + clamp(char.mod?.meleeCost || 0, -0.6, 1)));
    e.stam = Math.max(0, e.stam - stamCost); e.atkCd = w.cd || 0.5; e.swingDur = Math.min(0.34, (w.cd || 0.5) * 0.62); e.swingT = e.swingDur;
    e.char._useGun = false;
    audio.play('swing', { volume: 0.7 });
    // determine direction
    const p = e.rig.group.position;
    let fx, fz;
    if (e.isHuman && e.playerIndex === 0 && this._pointer.has) { const a = this._aimDirFor(e); fx = a.dx; fz = a.dz; e.yaw = Math.atan2(fx, fz); }
    else { fx = Math.sin(e.yaw); fz = Math.cos(e.yaw); }
    const reach = (e.isDog ? 1.9 : (w.range || 1.9));
    const arc = ((w.arc || 70) * Math.PI / 180) / 2 + 0.35;
    const dmgMul = 1 + (char.stats.strength - 2) * 0.09 + (char.mod?.meleeMul || 0) + (e.isDog ? clamp(this._partyBestMod('dogBonus'), 0, 1) : 0);
    const kbMul = 1 + (char.stats.strength - 2) * 0.08 + (char.flags?.grappler ? 0.15 : 0) + clamp(char.mod?.knockback || 0, 0, 2);
    let hits = 0;
    for (const en of this.enemies) {
      if (en.dead) continue;
      const ep = en.rig.group.position;
      const ddx = ep.x - p.x, ddz = ep.z - p.z, d = Math.hypot(ddx, ddz);
      const hitR = reach + (en.def.scale || 1) * 0.55 + (en.dog ? 0.2 : 0);
      if (d > hitR) continue;
      const ang = Math.acos(clamp((ddx * fx + ddz * fz) / (d || 1), -1, 1));
      if (ang > arc + (d < 0.9 ? 1.0 : 0)) continue;
      let dmg = (w.dmg || 1) * dmgMul;
      if (char.flags?.grappler) dmg *= 1.1;
      // backstab / katana flavor
      this._hitEnemy(en, dmg, ddx / (d || 1), ddz / (d || 1), (w.kb || 3) * kbMul, false);
      hits++;
      if (en.dead) this.hooks.onHud?.();
    }
    if (hits) {
      audio.play('hit', { volume: 0.85 }); this.hitStop = 0.035; this.shake = Math.max(this.shake, 0.14);
      // durability
      const md = char.melee;
      if (md && md.dur !== Infinity && md.id !== 'fists') {
        md.dur -= 1;
        if (md.dur <= 0) {
          const broken = WEAPONS[md.id]?.name || 'Weapon';
          char.melee = { id: 'fists', dur: Infinity };
          audio.play('break'); this._floater(p, `${broken} broke!`, '#ff9b6b'); this.hooks.onToast?.(`${char.name}'s ${broken} broke!`, 'warn');
        }
      }
      this.hooks.onHud?.();
    }
    this._noise(p.x, p.z, (w.noise || 1) * 3.5);
  }

  _shoot(e, w) {
    const char = e.char, p = e.rig.group.position;
    const key = w.ammo;
    this.state.supplies[key] = (this.state.supplies[key] || 0) - 1;
    e.atkCd = w.cd || 0.4; e.shootDur = Math.min(0.24, e.atkCd * 0.7); e.shootT = e.shootDur;
    char._useGun = true;
    const a = this._aimDirFor(e); let fx = a.dx, fz = a.dz;
    if (!(e.isHuman && e.playerIndex === 0 && this._pointer.has)) { fx = Math.sin(e.yaw); fz = Math.cos(e.yaw); }
    else { e.yaw = Math.atan2(fx, fz); e.rig.group.rotation.y = e.yaw; }
    // muzzle
    const muzzle = new THREE.Vector3(p.x + fx * 0.55 + fz * 0.25, 1.25, p.z + fz * 0.55 - fx * 0.25);
    let sfx = 'shootPistol';
    if (w.ammo === 'ammoRifle') sfx = 'shootRifle'; else if (w.ammo === 'shells') sfx = 'shootShotgun'; else if (w.id === 'silenced') sfx = 'shootSilenced';
    audio.play(sfx, { volume: 0.9 }); this.shake = Math.max(this.shake, w.ammo === 'shells' ? 0.28 : 0.12);
    this._sparks(muzzle, 4, 0xffe08a);
    const pellets = w.pellets || 1;
    const spread = (w.spread || 2) * (1 - clamp(char.mod?.accuracy || 0, 0, 0.75)) * Math.PI / 180;
    const dmgMul = (1 + (char.stats.shooting - 2) * 0.07 + (char.mod?.gunMul || 0)) * (e.isDog ? 1 + clamp(this._partyBestMod('dogBonus'), 0, 1) : 1);
    const hitSet = new Map();
    for (let i = 0; i < pellets; i++) {
      const ang = Math.atan2(fx, fz) + (Math.random() - 0.5) * spread * 2 * (pellets > 1 ? 1 : 0.6);
      const rdx = Math.sin(ang), rdz = Math.cos(ang);
      let best = null, bestT = w.range || 24;
      for (const en of this.enemies) {
        if (en.dead) continue;
        const ep = en.rig.group.position;
        const ox = ep.x - p.x, oz = ep.z - p.z;
        const t = ox * rdx + oz * rdz;
        if (t < 0.3 || t > bestT) continue;
        const perp = Math.abs(ox * rdz - oz * rdx);
        const rad = 0.62 * (en.def.scale || 1);
        if (perp < rad) { bestT = t; best = en; }
      }
      const end = new THREE.Vector3(p.x + rdx * bestT, best ? 1.1 : 1.2, p.z + rdz * bestT);
      this._tracer(muzzle, end, w.id === 'silenced' ? 0xaad4ff : 0xffe08a);
      if (best) {
        hitSet.set(best, (hitSet.get(best) || 0) + (w.dmg || 3) * dmgMul);
        this._blood(best.rig.group.position, 2, 0x9c1f1f);
      } else if (Math.random() < 0.4) this._sparks(end, 2, 0xd8d2c0);
    }
    const kbMul = 1 + clamp(char.mod?.knockback || 0, 0, 2);
    for (const [en, dmg] of hitSet) this._hitEnemy(en, dmg, fx, fz, (w.kb || 1.2) * kbMul, true);
    this._noise(p.x, p.z, (w.noise || 20) * (1 + clamp(char.mod?.noise || 0, -0.75, 0)));
    this.hooks.onHud?.();
  }

  // ------------------------------------------------------- THROWABLES -----
  _throw(e) {
    const state = this.state, char = e.char, p = e.rig.group.position;
    if (!state.throwables) state.throwables = { grenade: 0, molotov: 0, pipebomb: 0, throwing_axe: 0 };
    const id = THROWABLE_IDS.find(k => (state.throwables[k] || 0) > 0);
    if (!id) {
      if (e.isHuman) { audio.play('empty'); this.hooks.onToast?.('No throwables! Find grenades, Molotovs or axes while looting.', 'warn'); }
      return;
    }
    if (e.atkCd > 0.2) return;
    const def = THROWABLES[id];
    state.throwables[id] -= 1;
    let dx = Math.sin(e.yaw), dz = Math.cos(e.yaw), dist = 8.5;
    if (e.isHuman && e.playerIndex === 0 && this._pointer.has) {
      const ax = this.aimPoint.x - p.x, az = this.aimPoint.z - p.z, d = Math.hypot(ax, az);
      if (d > 0.6) { dx = ax / d; dz = az / d; dist = clamp(d, 2.2, 11.5); }
    } else if (Math.hypot(e.moveX || 0, e.moveZ || 0) > 0.2) {
      const d = Math.hypot(e.moveX, e.moveZ); dx = e.moveX / d; dz = e.moveZ / d;
    }
    e.yaw = Math.atan2(dx, dz); e.rig.group.rotation.y = e.yaw;
    e.atkCd = Math.max(e.atkCd, 0.5); e.swingT = 0.22; e.swingDur = 0.22; e.char._useGun = false;
    const color = id === 'grenade' ? 0x4c6b45 : id === 'molotov' ? 0xff8a3a : id === 'pipebomb' ? 0x56565f : 0xc9a45a;
    const geo = id === 'throwing_axe' ? new THREE.BoxGeometry(0.16, 0.44, 0.1) : new THREE.SphereGeometry(0.16, 8, 6);
    const mat = new THREE.MeshStandardMaterial({ color, emissive: id === 'molotov' ? 0xff5a1a : 0x000000, emissiveIntensity: id === 'molotov' ? 2 : 0, roughness: 0.55, flatShading: true });
    const mesh = new THREE.Mesh(geo, mat); mesh.castShadow = true;
    mesh.position.set(p.x + dx * 0.6, 1.35, p.z + dz * 0.6); this.scene.add(mesh);
    this.projectiles.push({ mesh, sx: mesh.position.x, sy: 1.35, sz: mesh.position.z, tx: p.x + dx * dist, tz: p.z + dz * dist, t: 0, dur: clamp(dist / 15, 0.32, 0.85), id, def, owner: e, spin: id === 'throwing_axe' ? 16 : 6 });
    audio.play('swing', { volume: 0.75 });
    this.hooks.onHud?.();
  }

  _updateProjectiles(dt) {
    if (this.projectiles && this.projectiles.length) {
      for (let i = this.projectiles.length - 1; i >= 0; i--) {
        const pr = this.projectiles[i]; pr.t += dt / pr.dur;
        const t = Math.min(1, pr.t);
        const x = pr.sx + (pr.tx - pr.sx) * t, z = pr.sz + (pr.tz - pr.sz) * t;
        pr.mesh.position.set(x, pr.sy + Math.sin(Math.PI * t) * 1.9 - t * 0.95, z);
        pr.mesh.rotation.x += dt * pr.spin; pr.mesh.rotation.z += dt * pr.spin * 0.6;
        if (pr.t >= 1) {
          this.scene.remove(pr.mesh); pr.mesh.geometry.dispose(); pr.mesh.material.dispose();
          this.projectiles.splice(i, 1);
          this._explode(pr);
        }
      }
    }
    if (this.rings && this.rings.length) {
      for (let i = this.rings.length - 1; i >= 0; i--) {
        const r = this.rings[i]; r.t += dt;
        const k = Math.min(1, r.t / r.dur);
        r.mesh.scale.setScalar(0.4 + k * r.max); r.mesh.material.opacity = 0.9 * (1 - k);
        if (k >= 1) { this.scene.remove(r.mesh); r.mesh.geometry.dispose(); r.mesh.material.dispose(); this.rings.splice(i, 1); }
      }
    }
    if (this.flashes && this.flashes.length) {
      for (let i = this.flashes.length - 1; i >= 0; i--) {
        const f = this.flashes[i]; f.t += dt;
        const k = Math.min(1, f.t / f.dur);
        f.light.intensity = 90 * (1 - k);
        if (k >= 1) { this.scene.remove(f.light); this.flashes.splice(i, 1); }
      }
    }
  }

  _explode(pr) {
    const { def, id, owner } = pr; const cx = pr.tx, cz = pr.tz;
    const km = 1 + clamp(owner?.char?.mod?.knockback || 0, 0, 2);
    const dmgMul = 1 + clamp(owner?.char?.mod?.throwMul || 0, 0, 1);
    let hits = 0;
    for (const en of (this.enemies || [])) {
      if (en.dead) continue;
      const ep = en.rig.group.position; const dx = ep.x - cx, dz = ep.z - cz; const d = Math.hypot(dx, dz);
      const rad = def.radius * (en.type === 'brute' ? 1.15 : 1);
      if (d > rad) continue;
      const fall = 1 - 0.45 * (d / rad);
      this._hitEnemy(en, def.dmg * fall * dmgMul, dx / (d || 1), dz / (d || 1), 8 * fall * km, false);
      hits++;
    }
    this._noise(cx, cz, 28 + def.radius * 2);
    const col = id === 'molotov' ? 0xff7a2a : id === 'grenade' ? 0x9fe07a : 0xffc36b;
    const center = { x: cx, y: 1.1, z: cz };
    this._sparks(center, 28, col); this._sparks(center, 16, 0xfff1b0);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.78, 32), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2; ring.position.set(cx, 0.14, cz); this.scene.add(ring);
    this.rings.push({ mesh: ring, t: 0, dur: 0.45, max: def.radius });
    const light = new THREE.PointLight(col, 90, def.radius * 3, 2); light.position.set(cx, 2.2, cz); this.scene.add(light);
    this.flashes.push({ light, t: 0, dur: 0.3 });
    this.shake = Math.max(this.shake, 0.5); audio.play('explode', { volume: 0.95 });
    if (hits) this._floater(center, `${hits} HIT${hits > 1 ? 'S' : ''}!`, '#ffd27a', true);
    this.hooks.onHud?.();
  }

  _noise(x, z, radius) {
    for (const en of this.enemies) {
      if (en.dead) continue;
      const p = en.rig.group.position;
      if (Math.hypot(p.x - x, p.z - z) < radius) en.alertT = Math.max(en.alertT, 7);
    }
  }

  // ----------------------------------------------------- AI COMPANIONS ---
  _aiParty(e, dt) {
    const p = e.rig.group.position, char = e.char;
    e.aiT -= dt; e.aiAtkCd = Math.max(0, e.aiAtkCd - dt);
    const out = { ix: 0, iy: 0, sprint: false, attack: false, attackHeld: false, shoot: false };
    // find nearest enemy
    let target = null, td = e.isDog ? 13 : 11;
    for (const en of this.enemies) {
      if (en.dead) continue;
      const d = Math.hypot(en.rig.group.position.x - p.x, en.rig.group.position.z - p.z);
      if (d < td) { td = d; target = en; }
    }
    const hold = e.holdPos;
    const leader = this.leader && this.leader.char.alive ? this.leader : this.entities.find(o => o.isHuman && o.char.alive);
    const lpos = leader ? leader.rig.group.position : p;
    // If holding position and enemy too far, stay
    if (hold) {
      const hd = Math.hypot(hold.x - p.x, hold.z - p.z);
      if (hd > 2.2 && !target) { const n = this._localFromWorld(hold.x - p.x, hold.z - p.z); out.ix = n.ix; out.iy = n.iy; return out; }
      if (target && td > 12) return out;
    } else if (lpos) {
      const distL = Math.hypot(lpos.x - p.x, lpos.z - p.z);
      if (distL > 4.2 && (!target || td > 5.5 || distL > 9)) {
        // follow leader
        const wx = (lpos.x - p.x), wz = (lpos.z - p.z);
        const n = this._localFromWorld(wx, wz);
        out.ix = n.ix; out.iy = n.iy; out.sprint = distL > 9;
        return out;
      }
    }
    if (target) {
      const tp = target.rig.group.position;
      const gunId = e.gun && e.gun.id; const gAmmo = gunId ? (this.state.supplies[WEAPONS[gunId].ammo] || 0) : 0;
      if (gunId && gAmmo > 0 && !e.isDog && td > 3.4 && td < 15) {
        e.yaw = Math.atan2(tp.x - p.x, tp.z - p.z);
        if (e.aiAtkCd <= 0) { out.shoot = true; e.aiAtkCd = 0.5 + Math.random() * 0.3; }
        return out;
      }
      const wx = tp.x - p.x, wz = tp.z - p.z, d = Math.hypot(wx, wz) || 1;
      const reach = e.isDog ? 1.75 : ((e.gun && (this.state.supplies[WEAPONS[e.gun.id].ammo] || 0) > 0) ? 7 : ((WEAPONS[char.melee?.id || 'fists']?.range) || 1.8) * 0.75);
      if (d > reach) {
        const n = this._localFromWorld(wx, wz);
        out.ix = n.ix; out.iy = n.iy;
        out.sprint = d > 6 && e.stam > 30;
      } else {
        e.yaw = Math.atan2(wx, wz);
        // face target & attack
        if (e.aiAtkCd <= 0) {
          // use melee directly via flags
          out.attack = true; out.attackHeld = true; e.aiAtkCd = 0.2;
        }
      }
      return out;
    }
    // idle wander near leader or hold point
    if (e.aiT <= 0) {
      e.aiT = 2 + Math.random() * 3;
      const cx = hold ? hold.x : lpos.x, cz = hold ? hold.z : lpos.z;
      e.aiWander = { x: cx + (Math.random() - 0.5) * 4, z: cz + (Math.random() - 0.5) * 4 };
    }
    const wx = e.aiWander.x - p.x, wz = e.aiWander.z - p.z;
    if (Math.hypot(wx, wz) > 0.8) {
      const n = this._localFromWorld(wx, wz); out.ix = n.ix * 0.55; out.iy = n.iy * 0.55;
      // face along movement
      e.yaw += angleDelta(e.yaw, Math.atan2(wx, wz)) * Math.min(1, dt * 8);
    }
    return out;
  }

  _localFromWorld(wx, wz) {
    const yaw = this.camYaw;
    return { ix: wx * Math.cos(yaw) - wz * Math.sin(yaw), iy: -wx * Math.sin(yaw) - wz * Math.cos(yaw) };
  }
  _aiWorldToLocal(out) { return out; }

  // --------------------------------------------------------- ENEMY AI -----
  _updateEnemies(dt) {
    const state = this.state, loc = this.loc, diff = loc.diffMul || { dmgMul: 1 };
    const aliveParty = this.entities.filter(e => e.char.alive);
    // despawn dead & animate
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i]; const g = e.rig.group, p = g.position;
      if (e.dead) {
        e.deadT += dt;
        g.rotation.x = -Math.min(1, e.deadT * 2.6) * Math.PI * 0.48;
        g.position.y = Math.max(-0.35, -e.deadT * 0.12);
        if (e.deadT > 2.2) { this.scene.remove(g); this.enemies.splice(i, 1); }
        continue;
      }
      if (e.hitFlash > 0) { e.hitFlash -= dt; if (e.hitFlash <= 0) flashRig(e.rig, 0, 0); }
      if (e.spawnT > 0) { e.spawnT -= dt; if (e.spawnT > 0) { continue; } }
      e.atkCd = Math.max(0, e.atkCd - dt);
      e.alertT = Math.max(0, e.alertT - dt);
      // target
      let target = null, td = 40;
      for (const pe of aliveParty) {
        const pp = pe.rig.group.position;
        const d = Math.hypot(pp.x - p.x, pp.z - p.z);
        // prefer closest; humans slightly preferred
        const bias = pe.isHuman ? 0.95 : 1.05;
        if (d * bias < td) { td = d * bias; target = pe; }
      }
      if (!target) { e.atkT = 0; continue; }
      const tp = target.rig.group.position;
      let dx = tp.x - p.x, dz = tp.z - p.z; const dist = Math.hypot(dx, dz) || 1; dx /= dist; dz /= dist;
      const aggro = e.alertT > 0 || this.siegeActive || dist < 30 || e.type === 'brute' || e.type === 'raider';
      // AI
      let mvx = 0, mvz = 0;
      if (e.human) {
        // raider: circles a bit then lunges
        if (dist > e.range * 0.85) { mvx = dx * e.speed; mvz = dz * e.speed; }
        else if (e.atkT <= 0 && e.atkCd <= 0) { e.atkT = 0.45; e.atkCd = e.def.atkCd + 0.2; e.hitDone = false; }
      } else if (aggro) {
        if (dist > e.range * 0.82) { mvx = dx * e.speed * (e.type === 'runner' ? 1.05 : 1); mvz = dz * e.speed; }
        else if (e.atkCd <= 0 && e.atkT <= 0) { e.atkT = 0.42; e.atkCd = e.def.atkCd; e.hitDone = false; }
      } else {
        // idle shuffling
        e.idleT -= dt; if (e.idleT <= 0) { e.idleT = 2 + Math.random() * 4; e.idleDir = Math.random() * TAU; }
        mvx = Math.sin(e.idleDir) * e.speed * 0.25; mvz = Math.cos(e.idleDir) * e.speed * 0.25;
      }
      // knockback velocity
      mvx += e.vx; mvz += e.vz;
      e.vx = damp(e.vx, 0, 7, dt); e.vz = damp(e.vz, 0, 7, dt);
      // separation from other enemies
      for (let j = 0; j < this.enemies.length; j += 4) {
        const o = this.enemies[j]; if (o === e || o.dead) continue;
        const op = o.rig.group.position, ddx = p.x - op.x, ddz = p.z - op.z; const dd = Math.hypot(ddx, ddz);
        const min = 0.75 + (e.def.scale || 1) * 0.3;
        if (dd < min && dd > 0.001) { mvx += (ddx / dd) * (min - dd) * 6; mvz += (ddz / dd) * (min - dd) * 6; }
      }
      collideMove(p, mvx * dt, mvz * dt, 0.42 * (e.def.scale || 1), this.colliders);
      const b = this.world.bounds; p.x = clamp(p.x, b.minX + 0.8, b.maxX - 0.8); p.z = clamp(p.z, b.minZ + 0.8, b.maxZ - 0.8);
      // facing
      const faceYaw = (mvx || mvz) && Math.hypot(mvx, mvz) > 0.4 ? Math.atan2(mvx, mvz) : Math.atan2(dx, dz);
      e.yaw += angleDelta(e.yaw, e.atkT > 0 ? Math.atan2(dx, dz) : faceYaw) * Math.min(1, dt * 7);
      g.rotation.y = e.yaw;
      // attack resolution
      if (e.atkT > 0) {
        e.atkT -= dt;
        if (!e.hitDone && e.atkT <= 0.14) {
          e.hitDone = true;
          if (dist < e.range + 0.95 && target.char.alive) {
            if (target.invuln > 0) {
              this._fx(target.rig.group.position.x, 1.6, target.rig.group.position.z, 'DODGE', '#8fe8ff');
            } else {
              this._damagePlayer(target, e);
            }
          }
        }
      }
      // animate
      const moving = Math.hypot(mvx, mvz) > 0.25 ? 1 : 0.25;
      const sw = e.atkT > 0 ? 1 - clamp(e.atkT / 0.42, 0, 1) : 0;
      if (e.def.dog) animateRig(e.rig, this.t + e.rigT, moving, { zombie: true, swing: sw });
      else animateRig(e.rig, this.t + e.rigT, moving, { zombie: !e.human, swing: sw, armed: e.human, phase: this.t * (e.type === 'runner' ? 13 : 6.5) + e.rigT });
    }
  }

  _damagePlayer(target, e) {
    const diff = this.loc.diffMul || { dmgMul: 1 };
    const dmg = Math.max(1, Math.round(e.dmg * diff.dmgMul));
    const char = target.char;
    const res = damageChar(this.state, char, dmg, e.type === 'raider' ? 'raider' : 'zombie');
    target.hitFlash = 0.18; flashRig(target.rig, 0xff3b2b, 0.85);
    audio.play('hurt', { volume: 0.8 }); this.shake = Math.max(this.shake, 0.3); this.hitStop = 0.04;
    const p = target.rig.group.position;
    this._fx(p.x, 1.7, p.z, `-${dmg}`, '#ff5a4a', true);
    this._blood(p, 2, 0xb02020);
    if (res.died) {
      this._fx(p.x, 2.0, p.z, `${char.name} IS DOWN`, '#ff8a6b', true);
      audio.play('defeat', { volume: 0.45 });
      this.hooks.onToast?.(`${char.name} has fallen!`, 'danger');
      if (char.isHuman) this.hooks.onHud?.();
      this.hooks.onPartyChanged?.();
      this._assignLeaders();
    } else if (res.saved) {
      this._fx(p.x, 2.1, p.z, 'SECOND WIND!', '#ffd27a', true);
    }
    this.hooks.onHud?.();
  }

  // -------------------------------------------------------- INTERACTION ---
  _updateInteract(dt) {
    const world = this.world, state = this.state;
    // Per-player interaction targets: in local co-op each survivor interacts with
    // whatever is closest to them, so one player standing by the car never steals
    // the prompt from a teammate looting a crate.
    const targets = [];
    for (const s of world.lootSpots) if (!s.opened) targets.push({ type: 'loot', x: s.x, z: s.z, label: 'Loot ' + (s.kind === 'crate' ? 'crate' : s.kind), spot: s });
    if (world.rescue && !world.rescue.rescued) targets.push({ type: 'rescue', x: world.rescue.x, z: world.rescue.z, label: 'Free survivor' });
    if (world.npc) targets.push({ type: 'trade', x: world.npc.x, z: world.npc.z, label: 'Trade with ' + world.npc.name });
    if (world.exit) targets.push({ type: 'exit', x: world.exit.x, z: world.exit.z, label: (world.exit.label || 'Leave') + (this.exitOpen ? '' : ' (locked)') });
    const pickFor = (e) => {
      const p = e.rig.group.position;
      let best = null, bestD = 2.4;
      for (const t of targets) {
        // The exit prompt gets a little extra reach so it is easy to find; the
        // consume check below uses the exact same reach so E never silently fails.
        const margin = t.type === 'exit' ? 0.7 : 0;
        const d = Math.hypot(p.x - t.x, p.z - t.z) - margin;
        if (d < bestD) { bestD = d; best = t; }
      }
      return best;
    };
    const consume = (e, t) => {
      if (!t) return;
      const p = e.rig.group.position;
      const d = Math.hypot(p.x - t.x, p.z - t.z);
      if (t.type === 'loot' && d < 2.8) {
        const spot = t.spot && !t.spot.opened ? t.spot : world.lootSpots.find(s => !s.opened && Math.hypot(s.x - t.x, s.z - t.z) < 0.01);
        if (spot) this._openLoot(spot);
      } else if (t.type === 'rescue' && d < 3.4) {
        this._rescue();
      } else if (t.type === 'trade' && d < 3.0) {
        audio.play('click'); this.hooks.onTrade?.();
      } else if (t.type === 'exit' && d < (world.exit.r || 3.8) + 0.7) {
        this._tryExit();
      }
    };
    let promptTarget = null, p1Target = null;
    for (const e of this.entities) {
      if (!e.isHuman || !e.char.alive) continue;
      const t0 = pickFor(e);
      const t = t0 ? { ...t0, ent: e } : null; // per-player copy so shared targets keep the right owner
      if (e.playerIndex === 0 && t) p1Target = t;
      if (t && !promptTarget) promptTarget = t;
      if (this.input && this.input.consume(e.playerIndex, 'interact')) consume(e, t);
    }
    const shown = p1Target || promptTarget;
    this.prompt = shown ? { type: shown.type, label: shown.label, locked: shown.type === 'exit' && !this.exitOpen, ent: shown.ent, playerIndex: shown.ent ? shown.ent.playerIndex : 0 } : null;
  }

  _openLoot(spot) {
    spot.opened = true;
    if (spot.beacon) spot.beacon.visible = false;
    if (spot.ring) spot.ring.visible = false;
    if (spot.group) { spot.group.rotation.z = 0.25; spot.group.rotation.x = -0.1; }
    const items = rollContainerLoot(this.state, this.loc, spot.kind, false);
    const labels = [];
    for (const it of items) {
      const res = applyItem(this.state, it);
      if (res) labels.push(res);
    }
    this.state.stats.looted = (this.state.stats.looted || 0) + 1;
    audio.play('chest', { volume: 0.9 });
    if (labels.length) {
      this._fx(spot.x, 2.4, spot.z, labels.join('  ·  '), '#ffd76a', true);
      this.hooks.onToast?.(`Looted: ${labels.join(', ')}`, 'loot');
    } else this._fx(spot.x, 2.4, spot.z, 'Empty...', '#c9c2b4');
    // small noise attracts nearby
    this._noise(spot.x, spot.z, 8);
    this.hooks.onHud?.();
  }

  _rescue() {
    const r = this.world.rescue; if (!r || r.rescued) return;
    r.rescued = true;
    if (r.beacon) r.beacon.visible = false;
    if (r.light) r.light.visible = false;
    if (r.cage) r.cage.visible = false;
    const ctx = makeCtx();
    const name = ctx.recruit(this.state, { quality: Math.max(0.85, this.loc.quality || 1) });
    if (name) {
      // spawn model at cage
      const ch = this.state.party[this.state.party.length - 1];
      const rig = createHumanoid({ look: ch.look, isRobot: !!ch.isRobot });
      rig.group.position.set(r.x, 0, r.z + 1.6);
      this.scene.add(rig.group);
      const ent = this._makePartyEntity(ch, -1, r.x, r.z + 1.6);
      ent.rig = rig; ent.follow = true; ent.isHuman = false; ent.leaderRef = this.leader;
      this.entities.push(ent);
      settleEntityRig(rig, this._currentWeapon(ch)?.id || 'fists');
      audio.play('levelup');
      this._fx(r.x, 2.6, r.z, `${name} JOINED!`, '#7dffa8', true);
      this.hooks.onToast?.(`${name} joined the party!`, 'good');
      this.hooks.onPartyChanged?.();
    } else {
      this.state.supplies.food += 3;
      this._fx(r.x, 2.6, r.z, '+3 Food', '#ffd76a');
      this.hooks.onToast?.('Party is full — they share their snacks instead (+3 food).', 'info');
    }
    this.hooks.onHud?.();
  }

  _tryExit() {
    if (!this.exitOpen) {
      audio.play('deny');
      this.hooks.onToast?.('The way is blocked until the siege is over!', 'warn');
      return;
    }
    if (this.finished) return;
    this.finished = true;
    audio.play('click');
    this.hooks.onExit?.();
  }

  _updateSiege(dt) {
    const world = this.world, loc = this.loc;
    if (!this.siegeActive) return;
    this.siegeLeft = Math.max(0, this.siegeLeft - dt);
    // waves
    this.spawnTimer -= dt;
    const alive = this.enemies.filter(e => !e.dead).length;
    if (this.siegeLeft > 0) {
      if (this.spawnTimer <= 0 && alive < 26 && this.spawnBudget > 0) {
        const n = Math.min(this.spawnBudget, 2 + Math.floor((this.loc.layer || 3) / 3) + (this.siegeLeft < 15 ? 2 : 0));
        for (let i = 0; i < n; i++) {
          const spots = world.perimeterSpawns.length ? world.perimeterSpawns : world.zombieSpawns;
          const sp = spots[Math.floor(Math.random() * spots.length)];
          if (!sp) break;
          const r = Math.random();
          let type = 'shambler';
          if (r < 0.22 + (loc.layer || 0) * 0.015) type = 'runner';
          else if (r > 0.93 && (loc.layer || 0) >= 5) type = 'brute';
          this._spawnEnemy(type, sp.x + (Math.random() - 0.5) * 3, sp.z + (Math.random() - 0.5) * 3, true);
          this.spawnBudget--;
        }
        this.spawnTimer = 4.2;
        if (alive === 0 || Math.random() < 0.5) audio.play('growl', { volume: 0.5 });
      }
    } else if (!this.exitOpen) {
      // siege complete — open exit
      this.exitOpen = true; this.hooks.onHud?.();
      audio.play('horn');
      const ex = world.exit;
      this._fx(ex.x, 3.2, ex.z, 'WAY OPEN!', '#7dffa8', true);
      this.hooks.onToast?.(loc.type === 'border' ? 'The barrier lifts! Cross into Canada!' : 'The horde thins out — get to the car and leave!', 'good');
      if (loc.type === 'border') {
        if (world.extra.gateCollider) { const i = this.colliders.indexOf(world.extra.gateCollider); if (i >= 0) this.colliders.splice(i, 1); }
        if (world.extra.barrierArm) world.extra.barrierArm.rotation.x = -1.35;
      }
    }
  }

  // ---------------------------------------------------------- MINIMAP -----
  getMinimap() {
    if (this.mode !== 'explore' || !this.world) return null;
    return {
      bounds: this.world.bounds,
      exit: this.world.exit, exitOpen: this.exitOpen,
      players: this.entities.map(e => ({ x: e.rig.group.position.x, z: e.rig.group.position.z, human: e.isHuman, alive: e.char.alive, idx: e.isHuman ? e.playerIndex : -1, leader: e === this.leader })),
      enemies: this.enemies.map(e => ({ x: e.rig.group.position.x, z: e.rig.group.position.z, dead: e.dead, human: e.human, brute: e.type === 'brute' })),
      loot: this.world.lootSpots.map(s => ({ x: s.x, z: s.z, opened: s.opened })),
      rescue: this.world.rescue ? { x: this.world.rescue.x, z: this.world.rescue.z, rescued: this.world.rescue.rescued } : null,
      npc: this.world.npc ? { x: this.world.npc.x, z: this.world.npc.z } : null,
      colliders: this.colliders.length,
    };
  }

  // ----------------------------------------------------------- DRIVING ----
  startDrive(state, cost, node, hooks) {
    this.stop();
    this.state = state; this.loc = node; this.hooks = hooks || {};
    const cfg = SKIES.dawn;
    const scene = new THREE.Scene(); this.dscene = scene; this.scene = scene;
    scene.fog = new THREE.Fog(new THREE.Color('#2a2c46'), 55, 230);
    this.camera.fov = 62; this.camera.updateProjectionMatrix();
    buildSky(scene, { ...cfg, fog: null }, 420);
    const lights = setupLights(scene, cfg); this.lights = lights;
    // keep shadow frustum modest
    lights.sun.shadow.camera.left = -30; lights.sun.shadow.camera.right = 30; lights.sun.shadow.camera.top = 30; lights.sun.shadow.camera.bottom = -30; lights.sun.shadow.camera.updateProjectionMatrix();
    this.renderer.toneMappingExposure = 1.08;

    // ground
    const gTex = grassTexture().clone(); gTex.wrapS = gTex.wrapT = THREE.RepeatWrapping; gTex.repeat.set(30, 60); gTex.needsUpdate = true;
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(600, 900), new THREE.MeshStandardMaterial({ map: gTex, roughness: 1 }));
    ground.rotation.x = -Math.PI / 2; ground.position.set(0, -0.04, -150); ground.receiveShadow = true; scene.add(ground);
    // road
    const rTex = roadTexture().clone(); rTex.wrapS = rTex.wrapT = THREE.RepeatWrapping; rTex.repeat.set(1, 44); rTex.needsUpdate = true;
    this.driveRoadTex = rTex;
    this.driveRoadLen = 620;
    const road = new THREE.Mesh(new THREE.PlaneGeometry(11.5, this.driveRoadLen), new THREE.MeshStandardMaterial({ map: rTex, roughness: 0.9 }));
    road.rotation.x = -Math.PI / 2; road.position.set(0, 0, -this.driveRoadLen / 2 + 40); road.receiveShadow = true; scene.add(road);
    // dashed centre line
    const dashMat = new THREE.MeshStandardMaterial({ color: 0xf2d98a, emissive: 0x6b5520, emissiveIntensity: 0.5, roughness: 0.8 });
    this.dashes = [];
    for (let i = 0; i < 26; i++) {
      const d = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.02, 3.4), dashMat);
      d.position.set(0, 0.03, 30 - i * 24); d.receiveShadow = false; scene.add(d); this.dashes.push(d);
    }
    const edgeMat = new THREE.MeshStandardMaterial({ color: 0xd9d4c4, roughness: 0.85 });
    for (const x of [-5.55, 5.55]) { const strip = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.02, this.driveRoadLen), edgeMat); strip.position.set(x, 0.025, -this.driveRoadLen / 2 + 40); scene.add(strip); }

    // player's car
    const carDef = CARS[state.car.type] || CARS.sedan;
    this.dcar = createCar(state.car.type, carDef.color, { lights: true, rough: 0.3 });
    this.dcar.position.set(0, 0, 0); this.dscene.add(this.dcar);
    const hl = new THREE.PointLight(0xffe0a8, 55, 38, 1.8); hl.position.set(0, 2.2, -4.5); this.dcar.add(hl);
    this.dcarX = 0; this.dcarVX = 0; this.driveSpeed = 22; this.driveTraveled = 0;
    this.driveTotal = Math.max(120, (cost.seconds || 36) * 27.5); this.driveDone = false; this.driveCrashes = 0; this.driveShake = 0;
    this.driveSpawnT = 1.1; this.ddriveT = 0; this.driveHudT = 0;
    this.driveSteerSmooth = 0;

    // roadside scenery
    this.dscenery = [];
    const addTree = (x, z, s) => { const tr = makePine(); tr.position.set(x, 0, z); tr.scale.setScalar(s); scene.add(tr); this.dscenery.push({ g: tr, kind: 'tree' }); };
    for (let i = 0; i < 64; i++) { const side = i % 2 ? 1 : -1; addTree(side * (8.5 + Math.random() * 34), 30 - Math.random() * this.driveRoadLen, 0.8 + Math.random() * 0.9); }
    for (let i = 0; i < 14; i++) {
      const side = i % 2 ? 1 : -1;
      const g = new THREE.Group(); g.position.set(side * 6.6, 0, 20 - i * 44);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 5.4, 6), new THREE.MeshStandardMaterial({ color: 0x4a4f57, roughness: 0.6 })); pole.position.y = 2.7; g.add(pole);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.1, 0.1), new THREE.MeshStandardMaterial({ color: 0x4a4f57 })); arm.position.set(-side * 0.7, 5.3, 0); g.add(arm);
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.12, 0.25), new THREE.MeshStandardMaterial({ color: 0xffe6b0, emissive: 0xffcf7a, emissiveIntensity: 1.8 })); lamp.position.set(-side * 1.35, 5.22, 0); g.add(lamp);
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture('#ffd58a'), color: 0xffd58a, transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending, depthWrite: false })); glow.scale.setScalar(3.2); glow.position.set(-side * 1.35, 5.2, 0); g.add(glow);
      scene.add(g); this.dscenery.push({ g, kind: 'lamp' });
    }
    // mountains silhouettes far ahead
    const mMat = new THREE.MeshStandardMaterial({ color: 0x2b3554, roughness: 1, flatShading: true });
    for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(40 + Math.random() * 30, 30 + Math.random() * 28, 5), mMat); m.position.set(-160 + i * 42 + Math.random() * 20, 6, -290 - Math.random() * 70); scene.add(m); }
    // moon
    const moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: moonTexture(), transparent: true, opacity: 0.95, fog: false })); moon.scale.setScalar(34); moon.position.set(-90, 78, -300); scene.add(moon);

    this.obstacles = [];
    this.camera.position.set(0, 4.4, 9.6); this.camera.lookAt(0, 1.2, -10);
    this.mode = 'drive'; this.paused = false; this.t = 0;
    audio.setMood('drive', 1); audio.setEngine(0.8, 22);
    this.hooks.onDriveHud?.({ progress: 0, speed: 22, crashes: 0, durability: state.car.durability, max: state.car.maxDurability });
  }

  _spawnObstacle() {
    const r = Math.random();
    const x = (Math.random() < 0.5 ? -1 : 1) * (1.6 + Math.random() * 2.9);
    const z = -150 - Math.random() * 30;
    if (r < 0.34) {
      const type = ['sedan', 'pickup', 'hatch', 'wagon', 'sports'][Math.floor(Math.random() * 5)];
      const col = [0x5a3a3a, 0x4a5d6b, 0x39503f, 0x6b4a3a, 0x707880][Math.floor(Math.random() * 5)];
      const g = createCar(type, col, { lights: false, rough: 0.85 }); g.position.set(x, 0, z); g.rotation.y = (Math.random() - 0.5) * 0.7 + (Math.random() < 0.5 ? Math.PI : 0); g.rotation.z = (Math.random() - 0.5) * 0.08;
      this.dscene.add(g); this.obstacles.push({ g, x, z, vx: 0, type: 'car', rad: 1.25, hit: false });
    } else if (r < 0.74) {
      const hound = Math.random() < 0.25;
      const rig = hound ? createDogRig({ zombie: true, look: ZOMBIE_LOOKS.hound }) : createHumanoid({ zombie: true, zombieType: Math.random() < 0.3 ? 'runner' : 'shambler', look: { ...ZOMBIE_LOOKS.shambler }, eyeColor: 0xd8ff6a });
      rig.group.position.set(x, 0, z); rig.t = Math.random() * 10;
      this.dscene.add(rig.group);
      this.obstacles.push({ g: rig.group, rig, x, z, vx: (Math.random() < 0.5 ? -1 : 1) * (0.4 + Math.random() * 1.1), type: 'zombie', dog: hound, rad: 0.55, hit: false });
    } else {
      const g = new THREE.Group();
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.0, 10), new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.55 })); b.position.y = 0.5; g.add(b);
      const b2 = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.0, 10), new THREE.MeshStandardMaterial({ color: 0xe8e2d2, roughness: 0.55 })); b2.position.y = 1.05; g.add(b2);
      g.position.set(x, 0, z); this.dscene.add(g); this.obstacles.push({ g, x, z, vx: 0, type: 'barrel', rad: 0.65, hit: false });
    }
  }

  _updateDrive(dt) {
    const inp = this.input; if (inp) { inp.update(dt); inp.takeCamera(); }
    const st = inp ? inp.steer() : { x: 0, boost: 0, brake: false };
    const state = this.state, cost = { seconds: this.driveTotal / 27.5 };
    // speed
    const targetSpeed = st.brake ? 12 : (st.boost ? 34 : 27.5);
    this.driveSpeed = damp(this.driveSpeed, targetSpeed, st.boost ? 1.4 : 1.0, dt);
    // steer
    this.driveSteerSmooth = damp(this.driveSteerSmooth, st.x, 7, dt);
    this.dcarX += this.driveSteerSmooth * 11.5 * dt;
    this.dcarX = clamp(this.dcarX, -4.45, 4.45);
    this.dcar.position.x = this.dcarX;
    this.dcar.rotation.y = -this.driveSteerSmooth * 0.16;
    this.dcar.rotation.z = -this.driveSteerSmooth * 0.06;
    const wheels = this.dcar.userData.car.wheels;
    for (const w of wheels) w.pivot.rotation.x -= (this.driveSpeed * dt) / 0.38;
    // road texture scroll
    this.driveRoadTex.offset.y += this.driveSpeed * dt * 0.016;
    // dashes & scenery recycle
    const move = this.driveSpeed * dt;
    for (const d of this.dashes) { d.position.z += move; if (d.position.z > 34) d.position.z -= 24 * 26; }
    for (const s of this.dscenery) {
      s.g.position.z += move;
      if (s.g.position.z > 36) { s.g.position.z -= this.driveRoadLen; }
    }
    // obstacles
    this.ddriveT += dt;
    this.driveSpawnT -= dt;
    if (this.driveSpawnT <= 0 && this.driveTraveled < this.driveTotal - 40) {
      this._spawnObstacle(); this.driveSpawnT = 0.62 + Math.random() * 0.75;
    }
    for (let i = this.obstacles.length - 1; i >= 0; i--) {
      const o = this.obstacles[i];
      o.z += move; if (o.type === 'zombie') { o.x += o.vx * dt; o.g.position.x = o.x; }
      o.g.position.z = o.z;
      if (o.rig) { const moving = o.hit ? 0 : 1; animateRig(o.rig, this.t + o.rig.t, moving, { zombie: true, phase: this.t * 5 + o.rig.t }); if (o.hit) { o.g.rotation.x = damp(o.g.rotation.x, -1.45, 10, dt); o.g.position.y = damp(o.g.position.y, 0.25, 10, dt); } }
      if (!o.hit && Math.abs(o.z) < 2.5 + o.rad * 0.6 && Math.abs(o.x - this.dcarX) < 1.05 + o.rad) {
        o.hit = true;
        if (o.type === 'zombie') {
          audio.play('squish', { volume: 0.9 }); this.driveSpeed *= 0.94; this.driveShake = Math.max(this.driveShake, 0.25);
          state.kills = (state.kills || 0) + 1; this._drivePop(o.x, 2.1, o.z, 'SPLAT!', '#a8e06a');
          if (o.type === 'zombie') { o.vx *= 3; o.z -= 1; }
        } else {
          audio.play('crash', { volume: 0.9 }); this.driveCrashes++;
          const dmg = o.type === 'barrel' ? 4 : 9 + Math.random() * 5;
          state.car.durability = Math.max(0, state.car.durability - dmg);
          this.driveSpeed *= 0.52; this.driveShake = Math.max(this.driveShake, 0.8);
          this._drivePop(o.x, 1.8, o.z, `CRASH! -${Math.round(dmg)}%`, '#ff7a5a');
          if (o.type !== 'barrel') { o.g.rotation.y += (Math.random() - 0.5) * 1.2; }
          if (state.car.durability <= 0) {
            state.car.broken = true;
            this._drivePop(this.dcarX, 2.6, -2, 'ENGINE DEAD', '#ff5a4a');
            this.hooks.onToast?.('The car gave out! You finish the leg on foot.', 'danger');
            this._finishDrive(); return;
          }
        }
      }
      if (o.z > 22) { this.dscene.remove(o.g); this.obstacles.splice(i, 1); }
    }
    // camera
    this.driveShake = Math.max(0, this.driveShake - dt * 2.2);
    const sh = this.driveShake * this._shakeScale();
    this.camera.position.set(this.dcarX * 0.55 + (Math.random() - 0.5) * sh, 4.4 + 0.3 * sh + Math.sin(this.t * 9) * 0.02, 9.7 + (Math.random() - 0.5) * sh);
    this.camera.lookAt(this.dcarX * 0.75, 1.15, -12);
    // lights follow
    if (this.lights?.sun) { this.lights.sun.position.set(18, 26, -26); this.lights.sun.target.position.set(this.dcarX, 0, -6); }
    // progress
    this.driveTraveled += move; this.t += dt;
    audio.setEngine(0.75 + (st.boost ? 0.25 : 0), this.driveSpeed);
    this.driveHudT -= dt;
    if (this.driveHudT <= 0) { this.driveHudT = 0.08; this.hooks.onDriveHud?.({ progress: clamp(this.driveTraveled / this.driveTotal, 0, 1), speed: this.driveSpeed, crashes: this.driveCrashes, durability: state.car.durability, max: state.car.maxDurability }); }
    if (this.driveTraveled >= this.driveTotal) this._finishDrive();
  }

  _drivePop(x, y, z, text, color) {
    if (!this.floatLayer) return;
    const el = document.createElement('div'); el.className = 'floater big drive-pop'; el.textContent = text; el.style.color = color;
    this.floatLayer.appendChild(el);
    this.drivePops = this.drivePops || [];
    this.drivePops.push({ el, x, y, z, life: 0.9, max: 0.9 });
  }

  _updateDrivePops(dt) {
    if (!this.drivePops || !this.drivePops.length) return;
    const w = window.innerWidth, h = window.innerHeight;
    for (let i = this.drivePops.length - 1; i >= 0; i--) {
      const f = this.drivePops[i]; f.life -= dt; f.y += dt * 1.2;
      if (f.life <= 0) { f.el.remove(); this.drivePops.splice(i, 1); continue; }
      tmpV.set(f.x, f.y, f.z).project(this.camera);
      const sx = (tmpV.x * 0.5 + 0.5) * w, sy = (-tmpV.y * 0.5 + 0.5) * h;
      f.el.style.transform = `translate(-50%,-50%) translate(${sx.toFixed(0)}px, ${sy.toFixed(0)}px) scale(${(1 + (1 - f.life / f.max) * 0.5).toFixed(2)})`;
      f.el.style.opacity = String(clamp(f.life * 2.5, 0, 1));
    }
  }

  _finishDrive() {
    if (this.driveDone) return;
    this.driveDone = true;
    audio.setEngine(0, 0);
    this.hooks.onDriveHud?.({ progress: 1, speed: this.driveSpeed, crashes: this.driveCrashes, durability: this.state.car.durability, max: this.state.car.maxDurability });
    this.hooks.onDriveDone?.();
  }
}

function settleEntityRig(rig, wid) { if (rig && rig.group) { if (wid) setRigWeapon(rig, wid); rig.group.userData.rig = rig; } }

// Chunky voxel pine used in the title & drive scenes.
let PINE_GEO = null;
function makePine() {
  if (!PINE_GEO) {
    PINE_GEO = {
      trunk: new THREE.BoxGeometry(0.52, 2.6, 0.52),
      slab: new THREE.BoxGeometry(1, 1, 1),
      matTrunk: new THREE.MeshStandardMaterial({ color: 0x7a5232, roughness: 0.95 }),
      matLeaf: new THREE.MeshStandardMaterial({ color: 0x3e9b4c, roughness: 0.9 }),
      matLeaf2: new THREE.MeshStandardMaterial({ color: 0x4bb25a, roughness: 0.9 }),
      matLeaf3: new THREE.MeshStandardMaterial({ color: 0x58bf63, roughness: 0.9 }),
    };
  }
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(PINE_GEO.trunk, PINE_GEO.matTrunk); trunk.position.y = 1.3; trunk.castShadow = true; g.add(trunk);
  const slabs = [
    [3.3, 1.7, 3.3, 3.15, PINE_GEO.matLeaf],
    [2.4, 1.55, 2.4, 4.55, PINE_GEO.matLeaf2],
    [1.55, 1.4, 1.55, 5.8, PINE_GEO.matLeaf3],
  ];
  for (let i = 0; i < slabs.length; i++) {
    const [w, h, d, y, mat] = slabs[i];
    const c = new THREE.Mesh(PINE_GEO.slab, mat);
    c.position.y = y; c.scale.set(w, h, d); c.rotation.y = i * 0.24; c.castShadow = true; g.add(c);
  }
  return g;
}

const tmpV = new THREE.Vector3();
