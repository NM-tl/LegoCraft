import { Vector3 } from 'three';
import type { BrickType } from '../types';

export const BRICK_UNIT = 1; // 1 unit = 1 stud width/depth
export const BRICK_HEIGHT_UNIT = 0.8; // Standard Lego height ratio is 9.6mm/8mm = 1.2, but simpler may be 1:1 or 1:0.6. Let's use 0.6 for plate, 1.2 for brick?
// For simplicity in this simulator:
// Width/Depth = 1 unit
// Height = 1 unit (standard brick) or 0.33 (plate)
// Let's stick to 1x1x1 for now for easiest math, then scale visual mesh.

export const BRICK_TYPES: Record<string, BrickType> = {
  '1x1': { id: '1x1', name: '1x1 Brick', width: 1, depth: 1, height: 1 },
  '1x2': { id: '1x2', name: '1x2 Brick', width: 1, depth: 2, height: 1 },
  '1x3': { id: '1x3', name: '1x3 Brick', width: 1, depth: 3, height: 1 },
  '1x4': { id: '1x4', name: '1x4 Brick', width: 1, depth: 4, height: 1 },
  '2x2': { id: '2x2', name: '2x2 Brick', width: 2, depth: 2, height: 1 },
  '2x3': { id: '2x3', name: '2x3 Brick', width: 2, depth: 3, height: 1 },
  '2x4': { id: '2x4', name: '2x4 Brick', width: 2, depth: 4, height: 1 },
  '2x6': { id: '2x6', name: '2x6 Brick', width: 2, depth: 6, height: 1 },
  '2x8': { id: '2x8', name: '2x8 Brick', width: 2, depth: 8, height: 1 },
  'L-Shape': { id: 'L-Shape', name: 'L-Shape', width: 2, depth: 2, height: 1 }, // Special handling needed?
};

export const snapToGrid = (position: Vector3, width: number, depth: number, rotation: number) => {
  // Logic to snap center position so studs align with integer grid
  // If width is odd (1, 3), center is at 0.5, 1.5, etc.
  // If width is even (2, 4), center is at 1.0, 2.0, etc. (assuming grid lines at integers)

  // Rotating 90 degrees swaps width and depth dimensions logic in world space
  const safeRotation = rotation % 2 === 0 ? 0 : 1;
  const currentWidth = safeRotation === 0 ? width : depth;
  const currentDepth = safeRotation === 0 ? depth : width;

  const x = Math.round(position.x);
  const z = Math.round(position.z);

  let snappedX = x;
  let snappedZ = z;

  // Adjust for center offset if dimension is even
  if (currentWidth % 2 === 0) {
    // Logic depends on how we define the grid. Let's say lines are at 0, 1, 2.
    // A 2-wide brick centered at 1 spans 0 to 2. Correct.
    // A 1-wide brick centered at 0.5 spans 0 to 1.
    snappedX = Math.round(position.x);
  } else {
    snappedX = Math.floor(position.x) + 0.5;
  }

  if (currentDepth % 2 === 0) {
    snappedZ = Math.round(position.z);
  } else {
    snappedZ = Math.floor(position.z) + 0.5;
  }

  // Y snapping (simple stacking for MVP)
  const snappedY = Math.max(0.5, Math.round(position.y) + 0.5); // Closest half unit?
  // Actually, if we stack units of height 1.
  // Ground is 0. 1st brick center is 0.5. 2nd is 1.5.

  return new Vector3(snappedX, snappedY, snappedZ);
};
