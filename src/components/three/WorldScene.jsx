import { useEffect, useRef } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { stations } from "@/data/portfolio";
import { createEnvironment, updateEnvironment } from "./sceneElements";
import { createPositionalSounds } from "./positionalAudio";

export default function WorldScene({ onStationClick, onZoomStart, activeStation, reducedMotion, interactive = true, soundOn = true }) {
  const mountRef = useRef(null);
  const cbRef = useRef(onStationClick);
  cbRef.current = onStationClick;
  const soundOnRef = useRef(soundOn);
  soundOnRef.current = soundOn;
  const zoomStartCbRef = useRef(onZoomStart);
  zoomStartCbRef.current = onZoomStart;
  const soundsRef = useRef([]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let width = mount.clientWidth || window.innerWidth;
    let height = mount.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a1612);
    scene.fog = new THREE.FogExp2(0x0a1a16, 0.026);

    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 200);
    camera.position.set(0, 1.8, 14);

    // Positional audio listener (attached to camera for distance-based mixing)
    const listener = new THREE.AudioListener();
    camera.add(listener);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.appendChild(renderer.domElement);

    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.5, 0.4, 0.8);
    composer.addPass(bloomPass);
    composer.addPass(new OutputPass());

    scene.add(new THREE.AmbientLight(0x1a2a26, 0.4));
    scene.add(new THREE.HemisphereLight(0x2a4a3a, 0x0a1410, 0.3));
    const sun = new THREE.DirectionalLight(0xffb070, 1.3);
    sun.position.set(10, 14, 6);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.near = 1;
    sun.shadow.camera.far = 50;
    sun.shadow.camera.left = -18;
    sun.shadow.camera.right = 18;
    sun.shadow.camera.top = 18;
    sun.shadow.camera.bottom = -18;
    sun.shadow.bias = -0.0005;
    scene.add(sun);
    const fill = new THREE.DirectionalLight(0x4488cc, 0.3);
    fill.position.set(-8, 6, -8);
    scene.add(fill);
    const accent = new THREE.PointLight(0x0057ff, 0.9, 18);
    accent.position.set(0, 1, 0);
    scene.add(accent);

    const env = createEnvironment(scene, reducedMotion);

    // Positional sound sources — bird calls near trees, water near shore
    const sounds = createPositionalSounds(listener, scene);
    soundsRef.current = sounds;
    if (soundOnRef.current) sounds.forEach((s) => s.play());

    // Monolith stations
    const monoliths = [];
    const radius = 7;
    stations.forEach((s, i) => {
      const angle = (i / stations.length) * Math.PI * 2 - Math.PI / 2;
      const group = new THREE.Group();
      const slab = new THREE.Mesh(
        new THREE.BoxGeometry(1.4, 3.4, 0.25),
        new THREE.MeshStandardMaterial({ color: 0x1a1c1e, roughness: 0.3, metalness: 0.7, emissive: 0x001233, emissiveIntensity: 0.5 })
      );
      slab.position.y = 0.2;
      slab.castShadow = true;
      group.add(slab);
      const strip = new THREE.Mesh(
        new THREE.BoxGeometry(0.04, 3.0, 0.02),
        new THREE.MeshStandardMaterial({ color: 0x0057ff, emissive: 0x0057ff, emissiveIntensity: 1.8 })
      );
      strip.position.set(0.72, 0.2, 0.14);
      group.add(strip);
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.9, 1.05, 32),
        new THREE.MeshBasicMaterial({ color: 0x0057ff, transparent: true, opacity: 0.35, side: THREE.DoubleSide })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = -1.49;
      group.add(ring);
      const base = new THREE.Mesh(
        new THREE.BoxGeometry(1.8, 0.12, 0.7),
        new THREE.MeshStandardMaterial({ color: 0x121417, roughness: 0.8, metalness: 0.3 })
      );
      base.position.y = -1.5;
      base.receiveShadow = true;
      group.add(base);
      group.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
      group.lookAt(0, 0.5, 0);
      group.userData = { stationId: s.id, slab, strip, ring };
      scene.add(group);
      monoliths.push(group);
    });

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.5, 1),
      new THREE.MeshStandardMaterial({ color: 0x0057ff, emissive: 0x0057ff, emissiveIntensity: 1.4, wireframe: true })
    );
    core.position.set(0, 0.6, 0);
    scene.add(core);
    const coreGlow = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.7, 0),
      new THREE.MeshBasicMaterial({ color: 0x0057ff, transparent: true, opacity: 0.08 })
    );
    coreGlow.position.set(0, 0.6, 0);
    scene.add(coreGlow);

    const pCount = reducedMotion ? 200 : 800;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(pCount * 3);
    const pBase = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = pBase[i * 3] = (Math.random() - 0.5) * 44;
      pPos[i * 3 + 1] = pBase[i * 3 + 1] = Math.random() * 14 - 2;
      pPos[i * 3 + 2] = pBase[i * 3 + 2] = (Math.random() - 0.5) * 44;
    }
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0x6688cc, size: 0.035, transparent: true, opacity: 0.55, depthWrite: false }));
    scene.add(particles);

    const mouse = new THREE.Vector2(0, 0);
    const mouseTarget = new THREE.Vector2(0, 0);
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-2, -2);
    let hovered = null;
    let zooming = false, zoomGroup = null, zoomStart = 0;
    const zoomDuration = 0.7;
    const zoomFromPos = new THREE.Vector3();
    const zoomToPos = new THREE.Vector3();
    const zoomFromLook = new THREE.Vector3(0, 0.4, 0);
    const zoomToLook = new THREE.Vector3();
    let pendingStationId = null;

    function setPointer(e) {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    }
    function onMove(e) {
      lastInteraction = clock.getElapsedTime();
      autoPilotActive = false;
      setPointer(e);
      const rect = renderer.domElement.getBoundingClientRect();
      mouseTarget.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseTarget.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      if (!interactive || zooming) return;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(monoliths, true);
      const grp = hits.length ? hits[0].object.parent : null;
      if (grp !== hovered) {
        if (hovered) { hovered.userData.strip.material.emissiveIntensity = 1.8; hovered.userData.ring.material.opacity = 0.35; }
        hovered = grp;
        if (hovered) { hovered.userData.strip.material.emissiveIntensity = 3.5; hovered.userData.ring.material.opacity = 0.6; renderer.domElement.style.cursor = "pointer"; }
        else renderer.domElement.style.cursor = "default";
      }
    }
    function onClick(e) {
      lastInteraction = clock.getElapsedTime();
      autoPilotActive = false;
      if (!interactive || zooming) return;
      setPointer(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(monoliths, true);
      if (!hits.length) return;
      const grp = hits[0].object.parent;
      if (reducedMotion) { cbRef.current?.(grp.userData.stationId); return; }
      pendingStationId = grp.userData.stationId;
      zoomGroup = grp;
      zoomFromPos.copy(camera.position);
      const dir = grp.position.clone().normalize();
      zoomToPos.copy(grp.position).addScaledVector(dir, -2.4);
      zoomToPos.y = 0.8;
      zoomFromLook.set(0, 0.4, 0);
      zoomToLook.copy(grp.position);
      zoomStart = clock.getElapsedTime();
      zooming = true;
      zoomStartCbRef.current?.();
    }
    renderer.domElement.addEventListener("pointermove", onMove);
    renderer.domElement.addEventListener("click", onClick);

    function onResize() {
      width = mount.clientWidth || window.innerWidth;
      height = mount.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      composer.setSize(width, height);
    }
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let raf;

    // Cinematic auto-pilot drone path — glides around the island showcasing
    // terrain and monoliths, triggers after 15s of no user interaction.
    const autoPilotPath = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 1.8, 14),
      new THREE.Vector3(8, 3, 10),
      new THREE.Vector3(13, 5, 3),
      new THREE.Vector3(10, 4, -8),
      new THREE.Vector3(2, 3, -13),
      new THREE.Vector3(-8, 4, -10),
      new THREE.Vector3(-13, 5, -2),
      new THREE.Vector3(-10, 3, 8),
      new THREE.Vector3(0, 1.8, 14),
    ], true);
    let lastInteraction = 0;
    let autoPilotActive = false;
    let autoPilotStart = 0;
    const autoPilotDuration = 35;
    const autoPilotDelay = 15;
    let prevSoundOn = soundOnRef.current;

    function animate() {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      mouse.x += (mouseTarget.x - mouse.x) * 0.02;
      mouse.y += (mouseTarget.y - mouse.y) * 0.02;

      let zoomEase = 0;
      if (zooming) {
        const p = Math.min(1, (t - zoomStart) / zoomDuration);
        zoomEase = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      }

      updateEnvironment(env, t, reducedMotion);

      if (!reducedMotion) {
        const sa = t * 0.015;
        sun.position.set(Math.cos(sa) * 12, 11 + Math.sin(sa) * 4, Math.sin(sa) * 8);
        env.waterMat.uniforms.uSunDir.value.copy(sun.position).normalize();
      }

      monoliths.forEach((m, idx) => {
        m.position.y = reducedMotion || zooming ? 0 : Math.sin(t * 0.6 + idx) * 0.12;
        if (zooming && m === zoomGroup) {
          const s = 1 + zoomEase * 0.18;
          m.scale.set(s, s, s);
          m.userData.strip.material.emissiveIntensity = 3.5 + zoomEase * 2;
        } else m.scale.set(1, 1, 1);
      });

      core.rotation.y = t * 0.25;
      core.rotation.x = t * 0.15;
      coreGlow.rotation.y = -t * 0.15;
      coreGlow.scale.setScalar(1 + Math.sin(t * 1.5) * 0.06);

      const arr = particles.geometry.attributes.position.array;
      const driftX = mouse.x * 0.8;
      const driftY = mouse.y * 0.5;
      for (let i = 0; i < pCount; i++) {
        const i3 = i * 3;
        const phase = t * 0.3 + i * 0.7;
        arr[i3] = pBase[i3] + Math.sin(phase) * 0.15 + driftX * (0.3 + (i % 5) * 0.08);
        arr[i3 + 1] = pBase[i3 + 1] + Math.cos(phase * 0.8) * 0.12 + driftY * (0.2 + (i % 4) * 0.06);
        arr[i3 + 2] = pBase[i3 + 2] + Math.sin(phase * 0.5) * 0.1;
      }
      particles.geometry.attributes.position.needsUpdate = true;
      particles.rotation.y = t * 0.008;

      // Sound toggle
      if (soundOnRef.current !== prevSoundOn) {
        prevSoundOn = soundOnRef.current;
        soundsRef.current.forEach((s) => (soundOnRef.current ? s.play() : s.pause()));
      }

      if (zooming) {
        camera.position.lerpVectors(zoomFromPos, zoomToPos, zoomEase);
        camera.lookAt(zoomFromLook.clone().lerp(zoomToLook, zoomEase));
        if (zoomEase >= 1) { zooming = false; const id = pendingStationId; pendingStationId = null; cbRef.current?.(id); }
      } else if (!reducedMotion) {
        if (interactive && !autoPilotActive && (t - lastInteraction) > autoPilotDelay) {
          autoPilotActive = true;
          autoPilotStart = t;
        }
        if (autoPilotActive && interactive) {
          const progress = ((t - autoPilotStart) / autoPilotDuration) % 1;
          const point = autoPilotPath.getPointAt(progress);
          camera.position.copy(point);
          camera.lookAt(0, 0.4 + Math.sin(t * 0.3) * 0.3, 0);
        } else {
          const shakeX = Math.sin(t * 0.7) * 0.04 + Math.sin(t * 1.3) * 0.025;
          const shakeY = Math.cos(t * 0.5) * 0.03 + Math.sin(t * 2.1) * 0.02;
          camera.position.x = Math.sin(t * 0.06) * 2.5 + mouse.x * 0.8 + shakeX;
          camera.position.y = 1.8 + Math.sin(t * 0.1) * 0.2 + mouse.y * 0.3 + shakeY;
          camera.position.z = 14 + Math.cos(t * 0.04) * 1.5;
          camera.lookAt(0, 0.4, 0);
        }
      }

      composer.render();
    }
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      renderer.domElement.removeEventListener("pointermove", onMove);
      renderer.domElement.removeEventListener("click", onClick);
      soundsRef.current.forEach((s) => { try { s.pause(); s.disconnect(); } catch (e) {} });
      composer.dispose();
      renderer.dispose();
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) { if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose()); else o.material.dispose(); }
      });
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, [reducedMotion, interactive]);

  return <div ref={mountRef} className="absolute inset-0" aria-hidden="true" />;
}