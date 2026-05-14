export const planetSurfaceVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vWorldNormal;
  varying vec2 vUv;
  varying vec3 vPosition;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vWorldNormal = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
    vPosition = position;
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
  varying vec3 vPosition;

  // Improved hash function
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float hash3(vec3 p) {
    return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453123);
  }

  // 2D noise function
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  // Fractal Brownian Motion for terrain detail
  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    float frequency = 1.0;
    for (int i = 0; i < 5; i++) {
      value += amplitude * noise(p * frequency);
      amplitude *= 0.5;
      frequency *= 2.0;
    }
    return value;
  }

  // Voronoi for continental patterns
  float voronoi(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    float minDist = 1.0;
    
    for (int x = -1; x <= 1; x++) {
      for (int y = -1; y <= 1; y++) {
        vec2 neighbor = vec2(float(x), float(y));
        vec2 point = neighbor + hash(i + neighbor) - f;
        minDist = min(minDist, length(point));
      }
    }
    return minDist;
  }

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 worldNormal = normalize(vWorldNormal);
    vec3 sunDir = normalize(uSunDirection);
    
    // Generate procedural terrain detail
    vec2 uv = vUv * 8.0;
    
    // Continental-scale patterns
    float continents = fbm(uv * 0.5);
    float terrain = fbm(uv * 2.0);
    float detail = fbm(uv * 8.0);
    
    // Combine terrain layers
    float surfaceDetail = continents * 0.6 + terrain * 0.3 + detail * 0.1;
    
    // Create variation in base color
    vec3 baseColor = uColor;
    vec3 darkColor = uColor * 0.6;
    vec3 lightColor = uColor * 1.3;
    
    // Apply terrain variation
    vec3 terrainColor = mix(darkColor, lightColor, surfaceDetail);
    
    // Add subtle banding for gas giants
    float bands = sin(vPosition.y * 3.0 + uTime * 0.1) * 0.5 + 0.5;
    terrainColor = mix(terrainColor, terrainColor * (0.9 + bands * 0.2), 0.3);
    
    // Diffuse lighting with ambient
    float diff = max(dot(worldNormal, sunDir), 0.03);
    vec3 finalColor = terrainColor * diff;
    
    // City lights on the night side (Earth only)
    if (uShowCityLights) {
      float night = smoothstep(0.15, -0.1, dot(worldNormal, sunDir));
      
      // Procedural city distribution based on terrain
      float cityDensity = smoothstep(0.4, 0.6, surfaceDetail);
      float cityNoise = hash(vUv * 50.0);
      
      // Animated city lights
      float cityPulse = sin(uTime * 2.0 + hash(vUv * 100.0) * 6.28) * 0.3 + 0.7;
      
      vec3 lightsColor = vec3(1.0, 0.8, 0.4) * night * cityDensity * cityPulse * 0.6;
      
      // Add lights only in populated areas
      if (cityNoise > 0.3) {
        finalColor += lightsColor;
      }
    }
    
    // Subtle specular highlight for oceans
    float spec = pow(max(dot(reflect(-sunDir, worldNormal), normalize(cameraPosition - vWorldNormal)), 0.0), 32.0);
    finalColor += vec3(0.1, 0.15, 0.2) * spec * 0.3;
    
    gl_FragColor = vec4(finalColor, 1.0);
  }
`;
