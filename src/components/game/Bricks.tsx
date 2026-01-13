import { useGameStore } from '../../store/useGameStore';
import { LegoBrick } from './LegoBrick';
import { useState, useEffect } from 'react';

export const Bricks = () => {
  const bricks = useGameStore((state) => state.bricks);
  const editingBrickId = useGameStore((state) => state.editingBrickId);
  const setEditingBrick = useGameStore((state) => state.setEditingBrick);
  const [clickedBrickId, setClickedBrickId] = useState<string | null>(null);
  const [clickTimeout, setClickTimeout] = useState<number | null>(null);

  useEffect(() => {
    return () => {
      if (clickTimeout) clearTimeout(clickTimeout);
    };
  }, [clickTimeout]);

  const handleBrickClick = (brickId: string) => {
    if (clickedBrickId === brickId && clickTimeout) {
      clearTimeout(clickTimeout);
      setClickTimeout(null);
      setClickedBrickId(null);
      setEditingBrick(brickId);
    } else {
      setClickedBrickId(brickId);
      const timeout = setTimeout(() => {
        setClickedBrickId(null);
        setClickTimeout(null);
      }, 300);
      setClickTimeout(timeout);
    }
  };

  return (
    <group>
      {bricks.map((brick) => {
        // Не показываем блок, который редактируется
        if (brick.id === editingBrickId) return null;

        return (
          <group
            key={brick.id}
            position={brick.position}
            rotation={[0, (brick.rotation * Math.PI) / 2, 0]}
            onClick={(e) => {
              e.stopPropagation();
              handleBrickClick(brick.id);
            }}
          >
            <LegoBrick type={brick.type} color={brick.color} material={brick.material} />
          </group>
        );
      })}
    </group>
  );
};
