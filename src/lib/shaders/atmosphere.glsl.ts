export const atmosphereVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vWorldNormal;
  varying vec3 vViewPosition;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vWorldNormal = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const atmosphereFragmentShader = /* glsl */ `
  uniform vec3 uAtmosphereColor;
  uniform float uAtmosphereIntensity;
  uniform float uRimPower;
  uniform vec3 uSunDirection;
  
  varying vec3 vNormal;
  varying vec3 vWorldNormal;
  varying vec3 vViewPosition;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 worldNormal = normalize(vWorldNormal);
    vec3 viewDir = normalize(vViewPosition);
    
    // Day/Night Terminator
    float sunDot = dot(worldNormal, normalize(uSunDirection));
    float terminator = smoothstep(-0.2, 0.2, sunDot); // soft fade into night
    
    // Rim lighting math
    float rim = 1.0 - max(dot(viewDir, normal), 0.0);
    rim = smoothstep(0.6, 1.0, rim);
    rim = pow(rim, uRimPower);
    
    vec3 finalColor = uAtmosphereColor * rim * uAtmosphereIntensity * terminator;
    
    gl_FragColor = vec4(finalColor, rim * 0.8 * terminator);
  }
`;
