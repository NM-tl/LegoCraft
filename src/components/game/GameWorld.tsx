import { Grid, Environment, ContactShadows } from '@react-three/drei';
import { Bricks } from './Bricks';
import { PreviewBrick } from './PreviewBrick';
import { CameraController } from './CameraController';

export const GameWorld = () => {
  return (
    <>
      {/* Camera Controls */}
      <CameraController />

      {/* Lighting & Environment */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 20, 10]} intensity={1.5} castShadow shadow-mapSize={[2048, 2048]} />
      <Environment preset="city" />

      {/* Ground & Grid */}
      <group position={[0, -0.01, 0]}>
        <Grid
          infiniteGrid
          cellSize={1} // Primary grid lines (1 unit = 1 stud roughly, or adaptable)
          sectionSize={4}
          fadeDistance={50}
          sectionColor="#444"
          cellColor="#222"
        />
      </group>

      {/* Creating a subtle floor for shadows */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#111" />
      </mesh>
      <ContactShadows resolution={1024} scale={50} blur={1} opacity={0.5} far={10} color="#000000" />

      {/* Game Objects */}
      <Bricks />
      <PreviewBrick />
    </>
  );
};
