/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { useMemo } from 'react';
import { BRICK_TYPES } from '../../utils/brickUtils';
import type { MaterialType } from '../../types';
import * as THREE from 'three';

interface LegoBrickProps {
  type: string;
  color: string;
  material: MaterialType;
  opacity?: number;
  transparent?: boolean;
}

const STUD_RADIUS = 0.3;
const STUD_HEIGHT = 0.2;
const STUD_SEGMENTS = 16;

export const LegoBrickGeometry = ({ width, depth, height }: { width: number; depth: number; height: number }) => {
  // Memoize geometry generation
  // @ts-expect-error unused for now
  const geometry = useMemo(() => {
    // Base block
    const baseGeo = new THREE.BoxGeometry(width, height, depth);
    baseGeo.translate(0, height / 2, 0); // Pivot at bottom center? Or center. Let's pivot at center, but visual is easier if bottom is 0 relative to object.
    // Wait, standard BoxGeometry is centered.
    // If we want pivot to be at the bottom center of the brick:
    // translate(0, height/2, 0).

    // Actually, merging geometries is expensive for every brick.
    // Better to return the group of meshes or use proper CSG.
    // For "Epic" performance with many bricks, we should use Instances, but for "Epic" variety, individual meshes are easier to manage first.
    // Let's just render a Group with a Box and Studs.
    return null;
  }, [width, depth, height]);

  return null;
};

export const LegoBrick = ({
  type,
  color,
  material,
  opacity = 1,
  transparent = false,
  ...props
}: LegoBrickProps & { [key: string]: any }) => {
  const brickData = BRICK_TYPES[type] || BRICK_TYPES['2x4'];
  const { width, depth, height } = brickData;

  const studs = useMemo(() => {
    const s = [];
    // Centered logic:
    // If width is 2, studs are at -0.5 and 0.5.
    // If width is 1, stud is at 0.
    // Start = - (width - 1) / 2
    for (let i = 0; i < width; i++) {
      for (let j = 0; j < depth; j++) {
        s.push({
          x: i - (width - 1) / 2,
          z: j - (depth - 1) / 2,
        });
      }
    }
    return s;
  }, [width, depth]);

  const matProps = useMemo(() => {
    const props: any = { color };
    if (transparent || opacity < 1) {
      props.transparent = true;
      props.opacity = opacity;
    }

    switch (material) {
      case 'glass':
        props.roughness = 0.05;
        props.metalness = 0.1;
        props.transmission = 0.95; // Higher transmission for clearer glass
        props.thickness = 0.1; // Less thickness might help look "lighter"
        props.transparent = true;
        props.opacity = 0.4; // Explicit opacity
        break;
      case 'metal':
        props.roughness = 0.2;
        props.metalness = 0.8;
        break;
      case 'matte':
        props.roughness = 0.8;
        props.metalness = 0.0;
        break;
      case 'plastic':
      default:
        props.roughness = 0.1; // Shiny plastic
        props.metalness = 0.0;
        break;
    }
    return props;
  }, [material, color, transparent, opacity]);

  return (
    <group {...props}>
      {/* Main Block - Centered at (0,0,0) so the Group position defines the center */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[width - 0.02, height, depth - 0.02]} /> {/* Slight gap for visual detail */}
        {material === 'glass' ? <meshPhysicalMaterial {...matProps} /> : <meshStandardMaterial {...matProps} />}
      </mesh>

      {/* Studs - Placed on top relative to center */}
      {studs.map((pos, idx) => (
        <mesh key={idx} position={[pos.x, height / 2 + STUD_HEIGHT / 2, pos.z]} castShadow receiveShadow>
          <cylinderGeometry args={[STUD_RADIUS, STUD_RADIUS, STUD_HEIGHT, STUD_SEGMENTS]} />
          {material === 'glass' ? <meshPhysicalMaterial {...matProps} /> : <meshStandardMaterial {...matProps} />}
        </mesh>
      ))}
    </group>
  );
};
