export const planetSurfaceVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vWorldNormal;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vWorldNormal = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const planetSurfaceFragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uSunDirection;
  uniform bool uShowCityLights;
  uniform float uTime;
  uniform float uRotationSpeed;

  varying vec3 vNormal;
  varying vec3 vWorldNormal;
  varying vec2 vUv;

  // Simple hash for noise
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 worldNormal = normalize(vWorldNormal);
    vec3 sunDir = normalize(uSunDirection);
    
    // Diffuse lighting
    float diff = max(dot(worldNormal, sunDir), 0.05); // Ambient floor
    vec3 baseColor = uColor;
    
    // Add subtle procedural detail (simulated landmasses/bands)
    float detail = hash(vUv * 100.0);
    baseColor *= (0.95 + detail * 0.05);

    vec3 finalColor = baseColor * diff;
    
    // City lights on the night side
    if (uShowCityLights) {
      float night = smoothstep(0.1, -0.2, dot(worldNormal, sunDir));
      
      // Procedural "city grid" sparkle
      float sparkle = hash(vUv * 200.0 + floor(uTime * 0.1));
      vec3 lightsColor = vec3(1.0, 0.7, 0.3) * night * (0.4 + sparkle * 0.2);
      
      // Masking lights so they aren't everywhere (pseudo-population density)
      float densityMask = hash(floor(vUv * 10.0));
      if (densityMask > 0.4) {
        finalColor += lightsColor;
      }
    }
    
    gl_FragColor = vec4(finalColor, 1.0);
  }
`;
