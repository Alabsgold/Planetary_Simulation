"use client";

import { Canvas } from "@react-three/fiber";
import SpaceScene from "@/components/SpaceCanvas";

export default function CanvasWrapper({ timeMultiplier, selectedContext, onSelectPlanet, showGrid }: any) {
  return (
    <Canvas camera={{ position: [0, 40, 60], fov: 45 }}>
        <SpaceScene 
            timeMultiplier={timeMultiplier} 
            selectedContext={selectedContext} 
            onSelectPlanet={onSelectPlanet} 
            showGrid={showGrid}
        />
    </Canvas>
  );
}
