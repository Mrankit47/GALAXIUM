'use client';

export function SpaceLighting() {
  return (
    <group>
      {/* Deep space ambient darkness */}
      <ambientLight intensity={0.05} />
      
      {/* Distant star directional key light */}
      <directionalLight 
        position={[50, 20, 10]} 
        intensity={1.2} 
        color="#e3f2fd"
        castShadow
      />
      
      {/* Subtle rim light for depth separation */}
      <directionalLight 
        position={[-50, -20, -10]} 
        intensity={0.4} 
        color="#fce4ec"
      />
    </group>
  );
}
