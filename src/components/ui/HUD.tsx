import { useState } from 'react';
import type * as React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { BRICK_TYPES } from '../../utils/brickUtils';
import clsx from 'clsx';
import { Box, Palette, Sparkles, Grid, Droplets, Layers } from 'lucide-react';
import type { MaterialType } from '../../types';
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
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

const COLORS = [
  { name: 'Red', value: '#ef4444' },
  { name: 'Orange', value: '#f97316' },
  { name: 'Amber', value: '#f59e0b' },
  { name: 'Yellow', value: '#eab308' },
  { name: 'Lime', value: '#84cc16' },
  { name: 'Green', value: '#22c55e' },
  { name: 'Emerald', value: '#10b981' },
  { name: 'Teal', value: '#14b8a6' },
  { name: 'Cyan', value: '#06b6d4' },
  { name: 'Sky', value: '#0ea5e9' },
  { name: 'Blue', value: '#3b82f6' },
  { name: 'Indigo', value: '#6366f1' },
  { name: 'Violet', value: '#8b5cf6' },
  { name: 'Purple', value: '#a855f7' },
  { name: 'Fuchsia', value: '#d946ef' },
  { name: 'Pink', value: '#ec4899' },
  { name: 'Rose', value: '#f43f5e' },
  { name: 'Slate', value: '#64748b' },
  { name: 'Gray', value: '#6b7280' },
  { name: 'Zinc', value: '#71717a' },
  { name: 'Neutral', value: '#737373' },
  { name: 'Stone', value: '#78716c' },
  { name: 'Black', value: '#111827' },
  { name: 'White', value: '#ffffff' },
];

const MATERIALS: {
  id: MaterialType;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  description: string;
}[] = [
  { id: 'plastic', label: 'Plastic', icon: Box, description: 'Standard LEGO brick material' },
  { id: 'metal', label: 'Metal', icon: Grid, description: 'Metallic reflective surface' },
  { id: 'glass', label: 'Glass', icon: Droplets, description: 'Transparent glass-like material' },
  { id: 'matte', label: 'Matte', icon: Sparkles, description: 'Non-reflective matte finish' },
];

type Tab = 'shapes' | 'colors' | 'materials';

export const HUD = () => {
  const { selectedBrickType, setSelection, selectedColor, setColor, selectedMaterial, setMaterial } = useGameStore();
  const [activeTab, setActiveTab] = useState<Tab>('shapes');
  const [isOpen, setIsOpen] = useState(false);
  const brickTypes = Object.values(BRICK_TYPES);

  // Logic: Filter colors if 'glass' is selected
  const visibleColors =
    selectedMaterial === 'glass' ? COLORS.filter((c) => ['#ffffff', '#3b82f6', '#eab308'].includes(c.value)) : COLORS;

  const handleMaterialSelect = (matId: MaterialType) => {
    setMaterial(matId);
    // "when i choose material - glass, default color must be white"
    if (matId === 'glass') {
      setColor('#ffffff');
    }
  };

  return (
    <div className="pointer-events-auto absolute right-0 bottom-2 left-0 z-[100] flex justify-center">
      <Drawer open={isOpen} onOpenChange={setIsOpen}>
        <DrawerTrigger asChild>
          <Button className="cursor-pointer rounded-2xl border-1 border-white/20 bg-white/1 p-4 text-white shadow-2xl backdrop-blur-md transition-all duration-300 hover:translate-y-[-2px] hover:bg-white/4">
            <Layers size={24} />
          </Button>
        </DrawerTrigger>
        <DrawerContent className="z-[100] max-h-[80vh] border-white/20 bg-black/95 backdrop-blur-xl">
          <div className="pb-safe mx-auto w-full max-w-4xl">
            <DrawerHeader>
              <DrawerTitle className="text-2xl text-white">Build Options</DrawerTitle>
              <DrawerDescription className="text-white/60">
                Select shapes, colors, and materials for your bricks
              </DrawerDescription>
            </DrawerHeader>

            {/* Tabs */}
            <div className="mb-4 flex justify-center gap-2 px-4">
              <Button
                variant={activeTab === 'shapes' ? 'default' : 'outline'}
                onClick={() => setActiveTab('shapes')}
                className={clsx(
                  'flex items-center gap-2',
                  activeTab === 'shapes'
                    ? 'bg-blue-600 hover:bg-blue-700'
                    : 'border-white/20 bg-white/5 text-white hover:bg-white/10'
                )}
              >
                <Box size={18} />
                Shapes
              </Button>
              <Button
                variant={activeTab === 'colors' ? 'default' : 'outline'}
                onClick={() => setActiveTab('colors')}
                className={clsx(
                  'flex items-center gap-2',
                  activeTab === 'colors'
                    ? 'bg-blue-600 hover:bg-blue-700'
                    : 'border-white/20 bg-white/5 text-white hover:bg-white/10'
                )}
              >
                <Palette size={18} />
                Colors
              </Button>
              <Button
                variant={activeTab === 'materials' ? 'default' : 'outline'}
                onClick={() => setActiveTab('materials')}
                className={clsx(
                  'flex items-center gap-2',
                  activeTab === 'materials'
                    ? 'bg-blue-600 hover:bg-blue-700'
                    : 'border-white/20 bg-white/5 text-white hover:bg-white/10'
                )}
              >
                <Sparkles size={18} />
                Materials
              </Button>
            </div>

            {/* Content */}
            <div className="max-h-[50vh] overflow-y-auto px-4 pb-4">
              {/* Shapes View */}
              {activeTab === 'shapes' && (
                <ScrollArea className="w-full">
                  <div className="flex flex-nowrap items-center gap-3 pb-4">
                    {brickTypes.map((brick) => (
                      <button
                        key={brick.id}
                        onClick={() => {
                          setSelection(brick.id);
                          setIsOpen(false);
                        }}
                        className={clsx(
                          'flex h-24 min-w-28 flex-col items-center justify-center rounded-xl border-2 transition-all duration-200',
                          selectedBrickType === brick.id
                            ? 'border-blue-500 bg-blue-500/30 shadow-lg shadow-blue-500/30'
                            : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10'
                        )}
                        title={brick.name}
                      >
                        <Box
                          size={28}
                          className={clsx('mb-2', selectedBrickType === brick.id ? 'text-blue-300' : 'text-white/60')}
                        />
                        <span
                          className={clsx(
                            'text-[10px] font-bold uppercase',
                            selectedBrickType === brick.id ? 'text-white' : 'text-white/60'
                          )}
                        >
                          {brick.id}
                        </span>
                      </button>
                    ))}
                  </div>
                  <ScrollBar orientation="horizontal" />
                </ScrollArea>
              )}

              {/* Colors View */}
              {activeTab === 'colors' && (
                <ScrollArea className="w-full">
                  <div className="flex flex-nowrap items-center gap-3 p-4">
                    {visibleColors.map((c) => (
                      <button
                        key={c.value}
                        onClick={() => {
                          setColor(c.value);
                          setIsOpen(false);
                        }}
                        className={clsx(
                          'h-6 w-6 flex-shrink-0 rounded-full border-4 transition-all duration-200 hover:scale-110',
                          selectedColor === c.value
                            ? 'scale-110 border-white shadow-[0_0_20px_white]'
                            : 'border-white/30 hover:border-white/60'
                        )}
                        style={{ backgroundColor: c.value }}
                        title={c.name}
                      />
                    ))}
                  </div>
                  <ScrollBar orientation="horizontal" />
                </ScrollArea>
              )}

              {/* Materials View */}
              {activeTab === 'materials' && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {MATERIALS.map((mat) => {
                    const Icon = mat.icon;
                    const isSelected = selectedMaterial === mat.id;
                    return (
                      <button
                        key={mat.id}
                        onClick={() => {
                          handleMaterialSelect(mat.id);
                          setIsOpen(false);
                        }}
                        className={clsx(
                          'flex items-center gap-4 rounded-xl border-2 p-4 transition-all duration-200',
                          isSelected
                            ? 'border-purple-500 bg-purple-500/20 shadow-lg shadow-purple-500/20'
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
              )}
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
