/* eslint-disable react-hooks/set-state-in-effect */
import { useRef, useEffect, useState } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import { useGameStore } from '../../store/useGameStore';
import { LegoBrick } from './LegoBrick';
import { BRICK_TYPES, snapToGrid } from '../../utils/brickUtils';
import * as THREE from 'three';
import type { MaterialType } from '../../types';

export const PreviewBrick = () => {
  const {
    selectedBrickType,
    selectedColor,
    selectedMaterial,
    addBrick,
    setSelection,
    editingBrickId,
    updateBrick,
    removeBrick,
    setEditingBrick,
    bricks,
  } = useGameStore();
  const { camera, raycaster, scene, gl } = useThree();
  const [position, setPosition] = useState<[number, number, number]>([0, 0, 0]);
  const [rotationIndex, setRotationIndex] = useState(0); // 0 or 1 for simple 90 deg rotation
  const groupRef = useRef<THREE.Group>(null);
  const pointerRef = useRef(new THREE.Vector2());

  // Получаем данные редактируемого блока
  const editingBrick = editingBrickId ? bricks.find((b) => b.id === editingBrickId) : null;
  const isEditing = !!editingBrick;

  // Инициализация позиции и ротации при редактировании
  useEffect(() => {
    if (editingBrick) {
      setPosition(editingBrick.position);
      setRotationIndex(editingBrick.rotation);
    }
  }, [editingBrickId]);

  // Handle Input Events (Keyboard & Mouse)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (key === 'r') {
        setRotationIndex((prev) => (prev + 1) % 2);
      } else if (key === 'escape') {
        if (isEditing) {
          setEditingBrick(null);
        } else {
          setSelection(null);
        }
      } else if (key === 'delete' && isEditing) {
        removeBrick(editingBrickId!);
        setEditingBrick(null);
      }
    };

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      setRotationIndex((prev) => (prev + 1) % 2);
    };

    window.addEventListener('keydown', handleKeyDown);
    gl.domElement.addEventListener('contextmenu', handleContextMenu);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      gl.domElement.removeEventListener('contextmenu', handleContextMenu);
    };
  }, [setSelection, gl, isEditing, editingBrickId, removeBrick, setEditingBrick]);

  // Raycasting Loop
  useFrame((state) => {
    if (!selectedBrickType && !isEditing) return;

    // Normalized mouse coordinates
    pointerRef.current.copy(state.pointer);
    raycaster.setFromCamera(pointerRef.current, camera);

    const intersects = raycaster.intersectObjects(scene.children, true);

    // Find the first relevant intersection
    const hit = intersects.find((i) => {
      return i.object.name !== 'preview' && i.object.parent?.name !== 'preview' && i.object.type === 'Mesh';
    });

    if (hit) {
      const brickType = isEditing ? editingBrick!.type : selectedBrickType;
      const brickData = BRICK_TYPES[brickType!];
      if (!brickData) return;

      const p = hit.point.clone();

      if (hit.face) {
        p.add(hit.face.normal.multiplyScalar(0.1));
      }

      const rot = rotationIndex;
      const snapped = snapToGrid(p, brickData.width, brickData.depth, rot);

      setPosition([snapped.x, snapped.y, snapped.z]);
    }
  });

  // Handle Global Click for Placement or Update
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (e.target !== gl.domElement) return;
      // Only place if we have a valid selection (Left Click)
      if (e.button !== 0) return; // 0 is Left Click

      if (isEditing) {
        // Обновляем позицию и ротацию редактируемого блока
        updateBrick(editingBrickId!, {
          position: position,
          rotation: rotationIndex,
        });
        setEditingBrick(null);
      } else if (selectedBrickType) {
        addBrick({
          type: selectedBrickType,
          position: position,
          rotation: rotationIndex,
          color: selectedColor,
          material: selectedMaterial,
        });
      }
    };

    gl.domElement.addEventListener('click', handleClick);
    return () => {
      gl.domElement.removeEventListener('click', handleClick);
    };
  }, [
    addBrick,
    updateBrick,
    selectedBrickType,
    position,
    rotationIndex,
    selectedColor,
    selectedMaterial,
    gl,
    isEditing,
    editingBrickId,
    setEditingBrick,
  ]);

  if (!selectedBrickType && !isEditing) return null;

  const displayType = isEditing ? editingBrick!.type : selectedBrickType!;
  const displayColor = isEditing ? editingBrick!.color : selectedColor;
  const displayMaterial = isEditing ? editingBrick!.material : selectedMaterial;

  return (
    <group ref={groupRef} position={position} rotation={[0, (rotationIndex * Math.PI) / 2, 0]}>
      <LegoBrick
        type={displayType}
        color={displayColor}
        material={displayMaterial as MaterialType}
        opacity={isEditing ? 0.7 : 0.5}
        transparent
        name="preview"
      />
    </group>
  );
};
