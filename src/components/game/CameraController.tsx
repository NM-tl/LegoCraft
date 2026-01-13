/* eslint-disable no-prototype-builtins */
import { useRef } from 'react';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { useGameStore } from '../../store/useGameStore';

export const CameraController = () => {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { selectedBrickType } = useGameStore();

  // Actually, simpler implementation with a hook:
  useKeyboardRotation(controlsRef);

  const isPlacing = !!selectedBrickType;

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      minDistance={5}
      maxDistance={50}
      maxPolarAngle={Math.PI / 2 - 0.1}
      enableRotate={!isPlacing}
      enablePan={!isPlacing}
    />
  );
};

// Hook helper
import { useEffect } from 'react';

function useKeyboardRotation(controlsRef: React.RefObject<OrbitControlsImpl | null>) {
  useEffect(() => {
    const keys = {
      ArrowLeft: false,
      ArrowRight: false,
      ArrowUp: false,
      ArrowDown: false,
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (keys.hasOwnProperty(e.code)) keys[e.code as keyof typeof keys] = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (keys.hasOwnProperty(e.code)) keys[e.code as keyof typeof keys] = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    let animationFrame: number;
    const loop = () => {
      if (controlsRef.current) {
        const speed = 0.05; // rotation step per frame
        if (keys.ArrowLeft) controlsRef.current.setAzimuthalAngle(controlsRef.current.getAzimuthalAngle() + speed);
        if (keys.ArrowRight) controlsRef.current.setAzimuthalAngle(controlsRef.current.getAzimuthalAngle() - speed);

        // Optional: Pitch with Up/Down? Or maybe Zoom? User said "rotation". Usually Azimuth.
        // Let's allow polar angle change too?
        if (keys.ArrowUp) controlsRef.current.setPolarAngle(Math.max(0.1, controlsRef.current.getPolarAngle() - speed));
        if (keys.ArrowDown)
          controlsRef.current.setPolarAngle(Math.min(Math.PI / 2 - 0.1, controlsRef.current.getPolarAngle() + speed));

        controlsRef.current.update();
      }
      animationFrame = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      cancelAnimationFrame(animationFrame);
    };
  }, []);
}
