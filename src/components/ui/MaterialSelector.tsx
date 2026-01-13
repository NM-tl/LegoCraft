import { useGameStore } from '../../store/useGameStore';
import type { MaterialType } from '../../types';
import clsx from 'clsx';
import { Sparkles, Box, Droplets, Grid } from 'lucide-react';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const MATERIALS: { id: MaterialType; label: string; icon: any; description: string }[] = [
  { id: 'plastic', label: 'Plastic', icon: Box, description: 'Standard LEGO brick material with smooth finish' },
  { id: 'metal', label: 'Metal', icon: Grid, description: 'Metallic reflective surface with shine' },
  { id: 'glass', label: 'Glass', icon: Droplets, description: 'Transparent glass-like material' },
  { id: 'matte', label: 'Matte', icon: Sparkles, description: 'Non-reflective smooth matte finish' },
];

export const MaterialSelector = () => {
  const { selectedMaterial, setMaterial } = useGameStore();
  const currentMaterial = MATERIALS.find((m) => m.id === selectedMaterial) || MATERIALS[0];

  return (
    <div className="pointer-events-auto fixed right-6 bottom-24 z-50">
      <Drawer>
        <DrawerTrigger asChild>
          <Button
            variant="default"
            className="h-14 rounded-full border-2 border-white/20 bg-gradient-to-r from-purple-600 to-blue-600 px-5 shadow-2xl backdrop-blur-sm hover:from-purple-700 hover:to-blue-700"
          >
            <currentMaterial.icon size={20} className="mr-2" />
            <div className="flex flex-col items-start">
              <span className="text-xs opacity-70">Material</span>
              <span className="text-sm font-bold">{currentMaterial.label}</span>
            </div>
          </Button>
        </DrawerTrigger>
        <DrawerContent className="border-white/20 bg-black/95 backdrop-blur-xl">
          <div className="mx-auto w-full max-w-sm">
            <DrawerHeader>
              <DrawerTitle className="text-2xl text-white">Select Material</DrawerTitle>
              <DrawerDescription className="text-white/60">
                Choose the material finish for your bricks
              </DrawerDescription>
            </DrawerHeader>
            <div className="space-y-3 p-4">
              {MATERIALS.map((mat) => {
                const Icon = mat.icon;
                const isSelected = selectedMaterial === mat.id;
                return (
                  <button
                    key={mat.id}
                    onClick={() => setMaterial(mat.id)}
                    className={clsx(
                      'flex w-full items-center gap-4 rounded-xl border-2 p-4 transition-all duration-200',
                      isSelected
                        ? 'border-purple-500 bg-gradient-to-r from-purple-500/20 to-blue-500/20 shadow-lg shadow-purple-500/20'
                        : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10'
                    )}
                  >
                    <div
                      className={clsx(
                        'flex h-12 w-12 items-center justify-center rounded-lg',
                        isSelected ? 'bg-purple-500/30' : 'bg-white/10'
                      )}
                    >
                      <Icon size={24} className={isSelected ? 'text-purple-300' : 'text-white/60'} />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-2">
                        <span className={clsx('text-lg font-bold', isSelected ? 'text-white' : 'text-white/80')}>
                          {mat.label}
                        </span>
                        {isSelected && <Badge className="bg-purple-500/50 text-xs text-white">Active</Badge>}
                      </div>
                      <p className="mt-1 text-sm text-white/50">{mat.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>
            <DrawerFooter>
              <DrawerClose asChild>
                <Button variant="outline" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                  Close
                </Button>
              </DrawerClose>
            </DrawerFooter>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
};
