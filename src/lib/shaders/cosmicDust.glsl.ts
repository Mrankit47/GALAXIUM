export const cosmicDustVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const cosmicDustFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColor;
  uniform float uOpacity;
  
  varying vec2 vUv;

  float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
  }

  void main() {
    vec2 uv = vUv;
    uv.y += uTime * 0.01;
    
    float noiseValue = random(uv + uTime * 0.001);
    
    float dist = distance(vUv, vec2(0.5));
    float radialFade = smoothstep(0.5, 0.1, dist);
    
    float finalAlpha = noiseValue * uOpacity * radialFade;
    
    gl_FragColor = vec4(uColor, finalAlpha);
  }
`;
