export type MaterialType = 'plastic' | 'metal' | 'glass' | 'matte';

export interface BrickType {
  id: string;
  name: string;
  width: number; // in studs
  depth: number; // in studs
  height: number; // relative to base unit
  model?: string;
}

export interface BrickData {
  id: string;
  type: string; // '1x1', '2x2', etc. maps to BrickType.id
  position: [number, number, number];
  rotation: number; // 0, 1, 2, 3
  color: string;
  material: MaterialType;
}
