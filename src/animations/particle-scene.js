import * as THREE from 'three';

export function initParticleScene() {
  const canvas = document.getElementById('particle-scene');
  const hero = document.querySelector('.hero');
  if (!canvas || !hero || !window.WebGLRenderingContext) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: 'low-power'
    });
  } catch (error) {
    console.warn('WebGL is unavailable. The CSS hero background will be used instead.', error);
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 8.5);

  const isSmallScreen = window.matchMedia('(max-width: 760px)').matches;
  const count = isSmallScreen ? 720 : 1450;
  const positions = new Float32Array(count * 3);
  const startPositions = new Float32Array(count * 3);
  const randoms = new Float32Array(count);
  const colors = new Float32Array(count * 3);

  const blue = new THREE.Color('#80b8ff');
  const pale = new THREE.Color('#d9eaff');
  const violet = new THREE.Color('#9588ef');

  for (let i = 0; i < count; i += 1) {
    const index = i * 3;
    const y = 1 - (i / (count - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const angle = Math.PI * (3 - Math.sqrt(5)) * i;
    const distortion = 1 + Math.sin(angle * 3) * 0.08 + Math.cos(y * 12) * 0.035;
    const x = Math.cos(angle) * radius * distortion;
    const z = Math.sin(angle) * radius * distortion;
    const targetRadius = 2.05 + Math.sin(angle * 5) * 0.12;

    positions[index] = x * targetRadius;
    positions[index + 1] = y * targetRadius;
    positions[index + 2] = z * targetRadius;

    startPositions[index] = (Math.random() - 0.5) * 13;
    startPositions[index + 1] = (Math.random() - 0.5) * 9;
    startPositions[index + 2] = (Math.random() - 0.5) * 8;

    randoms[i] = Math.random();
    const color = blue.clone().lerp(pale, Math.random() * 0.45).lerp(violet, Math.random() * 0.2);
    colors[index] = color.r;
    colors[index + 1] = color.g;
    colors[index + 2] = color.b;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aStart', new THREE.BufferAttribute(startPositions, 3));
  geometry.setAttribute('aRandom', new THREE.BufferAttribute(randoms, 1));
  geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 1.6) }
    },
    vertexShader: `
      attribute vec3 aStart;
      attribute float aRandom;
      attribute vec3 aColor;
      uniform float uTime;
      uniform float uProgress;
      uniform vec2 uMouse;
      uniform float uPixelRatio;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        float progress = smoothstep(0.0, 1.0, uProgress);
        vec3 formed = mix(aStart, position, progress);
        float wave = sin(uTime * 0.55 + aRandom * 11.0 + formed.y * 1.4) * 0.035;
        formed += vec3(wave, cos(uTime * 0.4 + aRandom * 8.0) * 0.04, wave * 0.7);
        vec2 mousePoint = uMouse * vec2(3.4, 2.5);
        vec2 away = formed.xy - mousePoint;
        float influence = exp(-dot(away, away) * 0.55);
        formed.xy += normalize(away + vec2(0.0001)) * influence * 0.34;
        vec4 viewPosition = modelViewMatrix * vec4(formed, 1.0);
        gl_Position = projectionMatrix * viewPosition;
        float size = mix(1.2, 3.1, aRandom) * uPixelRatio;
        gl_PointSize = size * (7.0 / max(1.0, -viewPosition.z));
        vColor = aColor;
        vAlpha = mix(0.0, 0.82, progress) * (0.45 + aRandom * 0.55);
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vec2 centered = gl_PointCoord - vec2(0.5);
        float distanceToCenter = length(centered);
        float alpha = 1.0 - smoothstep(0.18, 0.5, distanceToCenter);
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(vColor, alpha * vAlpha);
      }
    `
  });

  const particles = new THREE.Points(geometry, material);
  const group = new THREE.Group();
  group.add(particles);

  const wireSphere = new THREE.Mesh(
    new THREE.IcosahedronGeometry(2.03, 1),
    new THREE.MeshBasicMaterial({ color: '#4c82c0', wireframe: true, transparent: true, opacity: 0.11 })
  );
  group.add(wireSphere);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(2.75, 0.004, 4, 180),
    new THREE.MeshBasicMaterial({ color: '#7daeff', transparent: true, opacity: 0.28 })
  );
  ring.rotation.x = 1.08;
  ring.rotation.y = -0.28;
  group.add(ring);
  scene.add(group);

  const pointer = new THREE.Vector2(0, 0);
  let targetMouseX = 0;
  let targetMouseY = 0;
  let frame = 0;
  let isVisible = true;
  let lastTime = 0;
  const sceneStartTime = performance.now();

  const onPointerMove = (event) => {
    targetMouseX = (event.clientX / window.innerWidth - 0.5) * 2;
    targetMouseY = -(event.clientY / window.innerHeight - 0.5) * 2;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const resize = () => {
    const width = hero.clientWidth;
    const height = hero.clientHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const observer = new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
    if (isVisible && !frame) frame = requestAnimationFrame(animate);
    if (!isVisible && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }, { threshold: 0.02 });
  observer.observe(hero);

  const animate = (timestamp) => {
    frame = 0;
    if (!isVisible || document.hidden) return;
    if (timestamp - lastTime < 28) {
      frame = requestAnimationFrame(animate);
      return;
    }
    lastTime = timestamp;

    const seconds = timestamp * 0.001;
    material.uniforms.uTime.value = seconds;
    material.uniforms.uProgress.value = Math.min(1, (timestamp - sceneStartTime) / 3200);
    pointer.x += (targetMouseX - pointer.x) * 0.035;
    pointer.y += (targetMouseY - pointer.y) * 0.035;
    material.uniforms.uMouse.value.copy(pointer);

    group.rotation.y = Math.sin(seconds * 0.18) * 0.18 + pointer.x * 0.12;
    group.rotation.x = Math.cos(seconds * 0.16) * 0.08 - pointer.y * 0.08;
    ring.rotation.z = seconds * 0.035;
    renderer.render(scene, camera);
    frame = requestAnimationFrame(animate);
  };

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    } else if (!document.hidden && isVisible && !frame) {
      frame = requestAnimationFrame(animate);
    }
  });

  frame = requestAnimationFrame(animate);

  window.addEventListener('beforeunload', () => {
    observer.disconnect();
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('resize', resize);
    cancelAnimationFrame(frame);
    geometry.dispose();
    material.dispose();
    wireSphere.geometry.dispose();
    wireSphere.material.dispose();
    ring.geometry.dispose();
    ring.material.dispose();
    renderer.dispose();
  }, { once: true });
}
