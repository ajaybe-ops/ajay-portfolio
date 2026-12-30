import * as THREE from "three";
import { createWaterMaterial, createCausticsMaterial } from "./materials";

// ── INDIVIDUAL ELEMENTS ──────────────────────────────────────
export function createTree() {
  const group = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.16, 1.5, 6),
    new THREE.MeshStandardMaterial({ color: 0x2a1a10, roughness: 0.9 })
  );
  trunk.position.y = 0.75;
  trunk.castShadow = true;
  group.add(trunk);
  const foliage = new THREE.Group();
  const g = 0.15 + Math.random() * 0.1;
  for (let i = 0; i < 3; i++) {
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(1 - i * 0.22, 1.1, 8),
      new THREE.MeshStandardMaterial({ color: new THREE.Color(0.1, 0.25 + g, 0.12), roughness: 0.85 })
    );
    cone.position.y = 1.5 + i * 0.65;
    cone.castShadow = true;
    foliage.add(cone);
  }
  group.add(foliage);
  return group;
}

export function createPalm() {
  const group = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.14, 3.5, 6),
    new THREE.MeshStandardMaterial({ color: 0x3a2818, roughness: 0.9 })
  );
  trunk.position.y = 1.75;
  trunk.rotation.z = 0.06 + Math.random() * 0.06;
  trunk.castShadow = true;
  group.add(trunk);
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x1a4020, roughness: 0.7, side: THREE.DoubleSide });
  const leaves = new THREE.Group();
  for (let i = 0; i < 7; i++) {
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.35, 1.8, 4), leafMat);
    leaf.position.y = 3.5;
    leaf.rotation.x = Math.PI / 2.5;
    leaf.rotation.y = (i / 7) * Math.PI * 2;
    leaf.rotation.z = -0.35;
    leaf.scale.set(0.25, 1, 1);
    leaf.castShadow = true;
    leaves.add(leaf);
  }
  group.add(leaves);
  group.userData = { leaves };
  return group;
}

export function createRock() {
  const rock = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.7 + Math.random() * 0.5, 0),
    new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.9, metalness: 0.1, flatShading: true })
  );
  rock.castShadow = true;
  rock.receiveShadow = true;
  rock.scale.set(1, 0.5 + Math.random() * 0.3, 1);
  return rock;
}

export function createBird() {
  const group = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color: 0x1a1a2a, side: THREE.DoubleSide });
  const left = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.12), mat);
  left.position.x = -0.22;
  group.add(left);
  const right = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.12), mat);
  right.position.x = 0.22;
  group.add(right);
  return group;
}

export function createRainSystem(count) {
  if (count === 0) return { mesh: null, velocities: null, count: 0 };
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 6);
  const velocities = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const x = (Math.random() - 0.5) * 55;
    const y = Math.random() * 20;
    const z = (Math.random() - 0.5) * 55;
    positions[i * 6] = x; positions[i * 6 + 1] = y; positions[i * 6 + 2] = z;
    positions[i * 6 + 3] = x + 0.02; positions[i * 6 + 4] = y - 0.35; positions[i * 6 + 5] = z;
    velocities[i] = 0.15 + Math.random() * 0.1;
  }
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const mesh = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0x99bbcc, transparent: true, opacity: 0.22 }));
  return { mesh, velocities, count };
}

export function createLightRays() {
  const group = new THREE.Group();
  const rayMat = new THREE.MeshBasicMaterial({ color: 0xffcc88, transparent: true, opacity: 0.025, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  for (let i = 0; i < 5; i++) {
    const ray = new THREE.Mesh(new THREE.ConeGeometry(2.5, 18, 6, 1, true), rayMat);
    ray.position.set(-7 + i * 3.5 + Math.random() * 2, 4, -5 + i * 2 + Math.random() * 2);
    ray.rotation.z = 0.25 + Math.random() * 0.15;
    ray.rotation.x = Math.random() * 0.2;
    group.add(ray);
  }
  return group;
}

// ── ENVIRONMENT CREATION ────────────────────────────────────
export function createEnvironment(scene, reducedMotion) {
  const env = {};

  // Water
  const waterMat = createWaterMaterial();
  const water = new THREE.Mesh(new THREE.PlaneGeometry(90, 90, 48, 48), waterMat);
  water.rotation.x = -Math.PI / 2;
  water.position.y = -1.82;
  scene.add(water);
  env.waterMat = waterMat;

  // Island ground
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(11, 64),
    new THREE.MeshStandardMaterial({ color: 0x152016, roughness: 0.92, metalness: 0.05 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -1.78;
  ground.receiveShadow = true;
  scene.add(ground);

  // Caustics on ground
  const causticsMat = createCausticsMaterial();
  const caustics = new THREE.Mesh(new THREE.CircleGeometry(11, 32), causticsMat);
  caustics.rotation.x = -Math.PI / 2;
  caustics.position.y = -1.76;
  scene.add(caustics);
  env.causticsMat = causticsMat;

  // Trees
  const trees = [];
  for (let i = 0; i < 14; i++) {
    const angle = (i / 14) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
    const dist = 14 + Math.random() * 9;
    const tree = createTree();
    tree.position.set(Math.cos(angle) * dist, -1.78, Math.sin(angle) * dist);
    tree.scale.setScalar(0.7 + Math.random() * 0.7);
    tree.userData.swayPhase = Math.random() * Math.PI * 2;
    tree.userData.swayAmount = 0.015 + Math.random() * 0.02;
    scene.add(tree);
    trees.push(tree);
  }
  env.trees = trees;

  // Palms (near shoreline)
  const palms = [];
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const dist = 10 + Math.random() * 3;
    const palm = createPalm();
    palm.position.set(Math.cos(angle) * dist, -1.78, Math.sin(angle) * dist);
    palm.scale.setScalar(0.8 + Math.random() * 0.4);
    palm.userData.swayPhase = Math.random() * Math.PI * 2;
    palm.userData.swayAmount = 0.02 + Math.random() * 0.02;
    scene.add(palm);
    palms.push(palm);
  }
  env.palms = palms;

  // Rocks
  for (let i = 0; i < 8; i++) {
    const angle = Math.random() * Math.PI * 2;
    const dist = 9 + Math.random() * 4;
    const rock = createRock();
    rock.position.set(Math.cos(angle) * dist, -1.5, Math.sin(angle) * dist);
    rock.rotation.y = Math.random() * Math.PI * 2;
    scene.add(rock);
  }

  // Grass (instanced)
  const grassCount = reducedMotion ? 0 : 200;
  const grassGeo = new THREE.PlaneGeometry(0.06, 0.35);
  grassGeo.translate(0, 0.175, 0);
  const grass = new THREE.InstancedMesh(grassGeo, new THREE.MeshStandardMaterial({ color: 0x1e3a1e, roughness: 0.85, side: THREE.DoubleSide }), grassCount);
  const grassData = [];
  for (let i = 0; i < grassCount; i++) {
    const a = Math.random() * Math.PI * 2;
    const d = 2 + Math.random() * 8.5;
    grassData.push({ x: Math.cos(a) * d, z: Math.sin(a) * d, rotY: Math.random() * Math.PI * 2, sc: 0.6 + Math.random() * 0.7, phase: Math.random() * Math.PI * 2 });
  }
  grass.receiveShadow = true;
  scene.add(grass);
  env.grass = grass;
  env.grassData = grassData;
  env.grassMatrix = new THREE.Matrix4();
  env.grassCount = grassCount;

  // Mist
  const mistCount = reducedMotion ? 0 : 50;
  const mistGeo = new THREE.BufferGeometry();
  const mistPos = new Float32Array(mistCount * 3);
  const mistBase = new Float32Array(mistCount * 3);
  for (let i = 0; i < mistCount; i++) {
    mistPos[i * 3] = mistBase[i * 3] = (Math.random() - 0.5) * 55;
    mistPos[i * 3 + 1] = mistBase[i * 3 + 1] = Math.random() * 5 - 1;
    mistPos[i * 3 + 2] = mistBase[i * 3 + 2] = (Math.random() - 0.5) * 55;
  }
  mistGeo.setAttribute("position", new THREE.BufferAttribute(mistPos, 3));
  const mist = new THREE.Points(mistGeo, new THREE.PointsMaterial({ color: 0x88aa90, size: 3, transparent: true, opacity: 0.07, depthWrite: false }));
  scene.add(mist);
  env.mist = mist;
  env.mistBase = mistBase;
  env.mistCount = mistCount;

  // Fireflies
  const flyCount = reducedMotion ? 0 : 70;
  const flyGeo = new THREE.BufferGeometry();
  const flyPos = new Float32Array(flyCount * 3);
  const flyBase = new Float32Array(flyCount * 3);
  for (let i = 0; i < flyCount; i++) {
    const r = 2.5 + Math.random() * 11;
    const a = Math.random() * Math.PI * 2;
    flyPos[i * 3] = flyBase[i * 3] = Math.cos(a) * r;
    flyPos[i * 3 + 1] = flyBase[i * 3 + 1] = Math.random() * 3.5;
    flyPos[i * 3 + 2] = flyBase[i * 3 + 2] = Math.sin(a) * r;
  }
  flyGeo.setAttribute("position", new THREE.BufferAttribute(flyPos, 3));
  const fireflies = new THREE.Points(flyGeo, new THREE.PointsMaterial({ color: 0x33aaff, size: 0.13, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending }));
  scene.add(fireflies);
  env.fireflies = fireflies;
  env.flyBase = flyBase;
  env.flyCount = flyCount;

  // Birds
  const birds = [];
  if (!reducedMotion) {
    for (let i = 0; i < 5; i++) {
      const bird = createBird();
      bird.userData = { radius: 11 + Math.random() * 7, speed: 0.12 + Math.random() * 0.08, phase: Math.random() * Math.PI * 2, height: 5 + Math.random() * 4 };
      scene.add(bird);
      birds.push(bird);
    }
  }
  env.birds = birds;

  // Rain
  const rainData = createRainSystem(reducedMotion ? 0 : 200);
  if (rainData.mesh) scene.add(rainData.mesh);
  env.rainData = rainData;

  // Light rays
  scene.add(createLightRays());

  return env;
}

// ── ENVIRONMENT UPDATE ──────────────────────────────────────
export function updateEnvironment(env, t, reducedMotion) {
  env.waterMat.uniforms.uTime.value = t;
  env.causticsMat.uniforms.uTime.value = t;

  if (reducedMotion) return;

  // Tree + palm sway
  env.trees.forEach((tree) => {
    tree.rotation.z = Math.sin(t * 0.5 + tree.userData.swayPhase) * tree.userData.swayAmount;
    tree.children[1].rotation.z = Math.sin(t * 0.7 + tree.userData.swayPhase) * tree.userData.swayAmount * 0.6;
  });
  env.palms.forEach((palm) => {
    palm.rotation.z = Math.sin(t * 0.4 + palm.userData.swayPhase) * palm.userData.swayAmount;
    palm.userData.leaves.rotation.z = Math.sin(t * 0.6 + palm.userData.swayPhase) * palm.userData.swayAmount * 1.5;
  });

  // Grass wind
  if (env.grassCount > 0) {
    for (let i = 0; i < env.grassCount; i++) {
      const d = env.grassData[i];
      const wind = Math.sin(t * 1.1 + d.phase) * 0.12;
      env.grassMatrix.makeRotationY(d.rotY + wind);
      env.grassMatrix.scale(new THREE.Vector3(d.sc, d.sc, d.sc));
      env.grassMatrix.setPosition(d.x, -1.78, d.z);
      env.grass.setMatrixAt(i, env.grassMatrix);
    }
    env.grass.instanceMatrix.needsUpdate = true;
  }

  // Mist drift
  if (env.mistCount > 0) {
    const mArr = env.mist.geometry.attributes.position.array;
    for (let i = 0; i < env.mistCount; i++) {
      mArr[i * 3] = env.mistBase[i * 3] + Math.sin(t * 0.06 + i) * 1.8;
      mArr[i * 3 + 1] = env.mistBase[i * 3 + 1] + Math.sin(t * 0.08 + i * 0.5) * 0.4;
      mArr[i * 3 + 2] = env.mistBase[i * 3 + 2] + Math.cos(t * 0.05 + i) * 1.8;
    }
    env.mist.geometry.attributes.position.needsUpdate = true;
  }

  // Fireflies
  if (env.flyCount > 0) {
    const fArr = env.fireflies.geometry.attributes.position.array;
    for (let i = 0; i < env.flyCount; i++) {
      const i3 = i * 3;
      fArr[i3] = env.flyBase[i3] + Math.sin(t * 0.5 + i * 0.7) * 1.5;
      fArr[i3 + 1] = env.flyBase[i3 + 1] + Math.sin(t * 0.8 + i) * 0.8;
      fArr[i3 + 2] = env.flyBase[i3 + 2] + Math.cos(t * 0.4 + i * 0.5) * 1.5;
    }
    env.fireflies.geometry.attributes.position.needsUpdate = true;
    env.fireflies.material.opacity = 0.5 + Math.sin(t * 3) * 0.3;
  }

  // Birds
  env.birds.forEach((bird) => {
    const d = bird.userData;
    const a = t * d.speed + d.phase;
    bird.position.set(Math.cos(a) * d.radius, d.height + Math.sin(t * 0.5 + d.phase) * 0.5, Math.sin(a) * d.radius);
    bird.rotation.y = -a + Math.PI / 2;
    bird.children[0].rotation.z = Math.sin(t * 8 + d.phase) * 0.4;
    bird.children[1].rotation.z = -Math.sin(t * 8 + d.phase) * 0.4;
  });

  // Rain
  if (env.rainData.count > 0) {
    const rPos = env.rainData.mesh.geometry.attributes.position.array;
    for (let i = 0; i < env.rainData.count; i++) {
      const v = env.rainData.velocities[i];
      rPos[i * 6 + 1] -= v;
      rPos[i * 6 + 4] -= v;
      if (rPos[i * 6 + 1] < -2) {
        const y = 15 + Math.random() * 5;
        rPos[i * 6 + 1] = y;
        rPos[i * 6 + 4] = y - 0.35;
      }
    }
    env.rainData.mesh.geometry.attributes.position.needsUpdate = true;
  }
}