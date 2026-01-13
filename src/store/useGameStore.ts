import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import type { BrickData, MaterialType } from '../types';

interface GameState {
  bricks: BrickData[];
  selectedBrickType: string | null;
  selectedColor: string;
  selectedMaterial: MaterialType;
  editingBrickId: string | null;

  // Actions
  addBrick: (brick: Omit<BrickData, 'id'>) => void;
  removeBrick: (id: string) => void;
  updateBrick: (id: string, updates: Partial<Omit<BrickData, 'id'>>) => void;
  setSelection: (type: string | null) => void;
  setColor: (color: string) => void;
  setMaterial: (material: MaterialType) => void;
  setEditingBrick: (id: string | null) => void;
  resetScene: () => void;
}

export const useGameStore = create<GameState>((set) => ({
  bricks: [],
  selectedBrickType: '2x4', // Default brick
  selectedColor: '#ef4444', // Red default
  selectedMaterial: 'plastic',
  editingBrickId: null,

  addBrick: (brickData) =>
    set((state) => ({
      bricks: [...state.bricks, { ...brickData, id: uuidv4() }],
    })),

  removeBrick: (id) =>
    set((state) => ({
      bricks: state.bricks.filter((b) => b.id !== id),
      editingBrickId: state.editingBrickId === id ? null : state.editingBrickId,
    })),

  updateBrick: (id, updates) =>
    set((state) => ({
      bricks: state.bricks.map((b) => (b.id === id ? { ...b, ...updates } : b)),
    })),

  setSelection: (type) => set({ selectedBrickType: type }),
  setColor: (color) => set({ selectedColor: color }),
  setMaterial: (material) => set({ selectedMaterial: material }),
  setEditingBrick: (id) => set({ editingBrickId: id, selectedBrickType: null }),
  resetScene: () => set({ bricks: [], editingBrickId: null }),
}));
