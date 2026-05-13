export const starGlowVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const starGlowFragmentShader = /* glsl */ `
  uniform vec3 uGlowColor;
  uniform float uGlowIntensity;
  uniform float uFalloff;
  
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);
    
    // Fresnel effect
    float fresnel = dot(viewDir, normal);
    fresnel = clamp(1.0 - fresnel, 0.0, 1.0);
    fresnel = pow(fresnel, uFalloff);
    
    vec3 finalColor = uGlowColor * fresnel * uGlowIntensity;
    
    gl_FragColor = vec4(finalColor, fresnel);
  }
`;
