'use client';

import { useEffect, useState } from 'react';
import { Html } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { useRenderStore } from '@/store/renderStore';

export function DebugOverlay() {
  const [visible, setVisible] = useState(false);
  const { gl, camera } = useThree();
  const qualityPreset = useRenderStore((state) => state.qualityPreset);

  useEffect(() => {
    if (process.env.NODE_ENV !== 'development') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '`') setVisible((v) => !v);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (!visible) return null;

  return (
    <Html position={[-1, 1, 0]} center style={{ pointerEvents: 'none' }}>
      <div className="bg-black/80 backdrop-blur-md text-green-400 p-4 rounded border border-green-500/30 font-mono text-xs whitespace-pre">
        <h3 className="text-green-300 font-bold mb-2">GALAXIUM DEV HUD</h3>
        <p>Quality Tier: {qualityPreset}</p>
        <p>Renderer DPR: {gl.getPixelRatio()}</p>
        <p>Draw Calls: {gl.info.render.calls}</p>
        <p>Triangles: {gl.info.render.triangles}</p>
        <p>Geometries: {gl.info.memory.geometries}</p>
        <p>Textures: {gl.info.memory.textures}</p>
        <p>Camera: [{camera.position.x.toFixed(1)}, {camera.position.y.toFixed(1)}, {camera.position.z.toFixed(1)}]</p>
      </div>
    </Html>
  );
}
