export const nebulaVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vPosition;

  void main() {
    vUv = uv;
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const nebulaFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform float uOpacity;
  
  varying vec2 vUv;
  varying vec3 vPosition;

  // Simple pseudo-random and noise functions for FBM
  float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
  }

  float noise(vec2 st) {
    vec2 i = floor(st);
    vec2 f = fract(st);
    float a = random(i);
    float b = random(i + vec2(1.0, 0.0));
    float c = random(i + vec2(0.0, 1.0));
    float d = random(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a)* u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
  }

  float fbm(vec2 st) {
    float value = 0.0;
    float amplitude = 0.5;
    float frequency = 0.0;
    for (int i = 0; i < 3; i++) {
      value += amplitude * noise(st);
      st *= 2.0;
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    // Distort UVs slowly over time
    vec2 uv = vUv * 3.0;
    uv.y += uTime * 0.05;
    uv.x += uTime * 0.02;
    
    // Create volumetric cloud-like noise
    float n = fbm(uv + fbm(uv + uTime * 0.1));
    
    // Mix two colors based on noise
    vec3 color = mix(uColor1, uColor2, n);
    
    // Radial fade so the plane edges aren't visible
    float dist = distance(vUv, vec2(0.5));
    float radialAlpha = smoothstep(0.5, 0.2, dist);
    
    // Final alpha based on noise and radial fade
    float alpha = n * radialAlpha * uOpacity;
    
    gl_FragColor = vec4(color, alpha);
  }
`;
