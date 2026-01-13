import { useState, useEffect } from 'react';
import logo from '../../assets/legocraft-logo.webp';
import { Button } from '@/components/ui/button';
import { useGameStore } from '../../store/useGameStore';
import {
  Eraser,
  GamepadDirectional,
  RotateCw,
  Layers,
  Keyboard,
  BrushCleaning,
  SquareMousePointer,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

const CONTROLS_SEEN_KEY = 'legocraft-controls-seen';

export const Nav = () => {
  const { resetScene } = useGameStore();
  const [isControlsOpen, setIsControlsOpen] = useState(false);

  useEffect(() => {
    const hasSeenControls = localStorage.getItem(CONTROLS_SEEN_KEY);

    if (!hasSeenControls) {
      setTimeout(() => {
        setIsControlsOpen(true);
      }, 1000);
    }
  }, []);

  const handleControlsClose = (open: boolean) => {
    setIsControlsOpen(open);

    if (!open) {
      localStorage.setItem(CONTROLS_SEEN_KEY, 'true');
    }
  };

  return (
    <div className="absolute inset-0 top-0 z-50 flex h-fit w-full items-center justify-between gap-3 bg-white/1 p-2 backdrop-blur-md">
      <div className="flex h-10 w-10 items-center rounded-full shadow-xl">
        <img src={logo} alt="LegoСraft" className="h-full w-full rounded-full object-cover" />
      </div>
      <div className="flex items-center gap-3">
        <Dialog open={isControlsOpen} onOpenChange={handleControlsClose}>
          <DialogTrigger asChild>
            <Button
              variant="default"
              size="sm"
              className="cursor-pointer rounded-lg text-white shadow-lg transition-all duration-300 hover:bg-blue-200 hover:text-black hover:shadow-blue-500/20"
              title="Controls info"
            >
              <GamepadDirectional size={16} />
              Controls
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl border-white/20 bg-black/20 text-white backdrop-blur-xl">
            <DialogHeader>
              <DialogTitle className="text-2xl text-white">LegoCraft Controls</DialogTitle>
              <DialogDescription className="text-white/60">Learn how to build and navigate</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-1 gap-4 py-4 md:grid-cols-2">
              {/* Left Column */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-3 transition-all duration-300 hover:bg-white/10">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/20">
                    <RotateCw size={20} className="animate-spin-slow text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-white">Right Click</h3>
                    <p className="text-sm text-white/60">Rotate brick / element</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-3 transition-all duration-300 hover:bg-white/10">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/20">
                    <Keyboard size={20} className="animate-bounce text-purple-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-white">ESC Key</h3>
                    <p className="text-sm text-white/60">Free camera mode, without bricks</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-3 transition-all duration-300 hover:bg-white/10">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/20">
                    <GamepadDirectional size={20} className="animate-wiggle text-orange-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-white">Camera Control</h3>
                    <p className="text-sm text-white/60">Drag to rotate, scroll to zoom</p>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-3 transition-all duration-300 hover:bg-white/10">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/20">
                    <Layers size={20} className="animate-pulse text-green-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-white">Layers Button</h3>
                    <p className="text-sm text-white/60">Choose bricks, colors & materials</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-3 transition-all duration-300 hover:bg-white/10">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/20">
                    <SquareMousePointer size={20} className="animate-cursor-move text-orange-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-white">Select brick</h3>
                    <p className="text-sm text-white/60">Double click to select and move</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-3 transition-all duration-300 hover:bg-white/10">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-500/20">
                    <BrushCleaning size={20} className="animate-shake text-red-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-white">Delete element</h3>
                    <p className="text-sm text-white/60">Select brick and press "Delete"</p>
                  </div>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
        <Button
          variant="destructive"
          size="sm"
          onClick={() => {
            if (confirm('Clear all bricks?')) resetScene();
          }}
          className="cursor-pointer rounded-lg text-white shadow-lg transition-all duration-300 hover:bg-red-700 hover:text-black hover:shadow-red-500/20"
          title="Clear Scene"
        >
          <Eraser size={16} />
          Clear All
        </Button>
      </div>
    </div>
  );
};
