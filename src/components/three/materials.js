import * as THREE from "three";

// Custom ocean shader: Gerstner wave displacement with fresnel reflection,
// depth-based color, sun specular, foam at peaks, and manual exponential fog.
export function createWaterMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uDeepColor: { value: new THREE.Color(0x041220) },
      uShallowColor: { value: new THREE.Color(0x0a4a4a) },
      uSkyColor: { value: new THREE.Color(0x2a4a6a) },
      uFoamColor: { value: new THREE.Color(0xc8e0e8) },
      uSunDir: { value: new THREE.Vector3(0.4, 0.7, 0.6).normalize() },
      uSunColor: { value: new THREE.Color(0xffcc88) },
      uFogColor: { value: new THREE.Color(0x0a1a16) },
      uFogDensity: { value: 0.026 },
      uOpacity: { value: 0.9 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying float vHeight;

      float waveH(vec2 p, vec2 dir, float wl, float amp, float speed) {
        float k = 6.28318 / wl;
        float c = speed * sqrt(9.8 / k);
        return amp * sin(k * dot(normalize(dir), p) - c * uTime);
      }
      float waveG(vec2 p, vec2 dir, float wl, float amp, float speed, vec2 gd) {
        float k = 6.28318 / wl;
        float c = speed * sqrt(9.8 / k);
        vec2 d = normalize(dir);
        return amp * k * dot(gd, d) * cos(k * dot(d, p) - c * uTime);
      }

      void main() {
        vec2 p = position.xy;
        vec2 d1 = vec2(1.0, 0.5);
        vec2 d2 = vec2(-0.6, 0.8);
        vec2 d3 = vec2(0.8, -0.3);
        vec2 d4 = vec2(-0.4, -0.9);

        float h = waveH(p, d1, 16.0, 0.32, 1.0)
                + waveH(p, d2, 9.0, 0.20, 1.3)
                + waveH(p, d3, 5.0, 0.12, 1.6)
                + waveH(p, d4, 2.8, 0.05, 2.2);

        float gx = waveG(p, d1, 16.0, 0.32, 1.0, vec2(1.0, 0.0))
                + waveG(p, d2, 9.0, 0.20, 1.3, vec2(1.0, 0.0))
                + waveG(p, d3, 5.0, 0.12, 1.6, vec2(1.0, 0.0))
                + waveG(p, d4, 2.8, 0.05, 2.2, vec2(1.0, 0.0));
        float gy = waveG(p, d1, 16.0, 0.32, 1.0, vec2(0.0, 1.0))
                + waveG(p, d2, 9.0, 0.20, 1.3, vec2(0.0, 1.0))
                + waveG(p, d3, 5.0, 0.12, 1.6, vec2(0.0, 1.0))
                + waveG(p, d4, 2.8, 0.05, 2.2, vec2(0.0, 1.0));

        vec3 pos = position;
        pos.z = h;
        vHeight = h;
        vec3 localNormal = normalize(vec3(-gx, -gy, 1.0));
        vNormal = normalize(normalMatrix * localNormal);
        vec4 worldPos = modelMatrix * vec4(pos, 1.0);
        vWorldPos = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uSkyColor;
      uniform vec3 uFoamColor;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform float uOpacity;
      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying float vHeight;

      void main() {
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        vec3 normal = normalize(vNormal);
        float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 4.0);
        fresnel = clamp(fresnel, 0.0, 1.0);
        float depthMix = smoothstep(-0.5, 0.4, vHeight);
        vec3 waterColor = mix(uDeepColor, uShallowColor, depthMix);
        vec3 reflectDir = reflect(-viewDir, normal);
        float skyFactor = smoothstep(0.0, 0.4, reflectDir.y);
        vec3 skyRefl = mix(uDeepColor, uSkyColor, skyFactor);
        vec3 halfDir = normalize(viewDir + uSunDir);
        float spec = pow(max(dot(normal, halfDir), 0.0), 120.0);
        float spec2 = pow(max(dot(normal, halfDir), 0.0), 20.0);
        float foam = smoothstep(0.40, 0.58, vHeight);
        float ripple = smoothstep(0.22, 0.32, vHeight) * 0.25;
        vec3 color = mix(waterColor, skyRefl, fresnel * 0.7);
        color += uSunColor * spec * 1.2;
        color += uSunColor * spec2 * 0.25;
        color = mix(color, uFoamColor, foam * 0.55);
        color = mix(color, uFoamColor * 0.7, ripple);
        float dist = length(cameraPosition - vWorldPos);
        float fogFactor = 1.0 - exp(-pow(uFogDensity * dist, 2.0));
        fogFactor = clamp(fogFactor, 0.0, 1.0);
        color = mix(color, uFogColor, fogFactor);
        gl_FragColor = vec4(color, uOpacity);
      }
    `,
    transparent: true,
    side: THREE.DoubleSide,
  });
}

// Animated caustics pattern for the ground — additive blended light ripples.
export function createCausticsMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vec2 uv = vUv * 8.0;
        float t = uTime * 0.35;
        float c = 0.0;
        for (int i = 0; i < 4; i++) {
          float fi = float(i);
          vec2 off = vec2(sin(t + fi * 1.7), cos(t * 1.3 + fi * 2.1)) * 0.3;
          c += sin((uv.x + off.x) * 3.14159) * sin((uv.y + off.y) * 3.14159);
        }
        c = abs(c) * 0.15;
        c = pow(c, 2.5);
        vec3 col = vec3(0.15, 0.4, 0.6) * c;
        gl_FragColor = vec4(col, c * 0.5);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}