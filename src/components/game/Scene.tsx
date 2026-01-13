import { Canvas } from '@react-three/fiber';
import { GameWorld } from './GameWorld';
import { Suspense } from 'react';

export const Scene = () => {
  return (
    <div style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0, overflow: 'hidden' }}>
      <Canvas
        className="block h-full w-full"
        shadows
        camera={{ position: [10, 10, 10], fov: 45 }}
        gl={{ preserveDrawingBuffer: true, antialias: true }}
        style={{ width: '100%', height: '100%' }}
      >
        <Suspense fallback={null}>
          <GameWorld />
        </Suspense>
      </Canvas>
    </div>
  );
};
