"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { HardcodedCube } from "./hardcoded-cube";

export function LoadingCube() {
  return (
    <div className="w-full h-screen bg-[#4a5456] flex items-center justify-center relative">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} castShadow />
        <directionalLight position={[-3, -3, -3]} intensity={0.3} />
        <HardcodedCube />
        <OrbitControls enableZoom={true} enablePan={false} />
      </Canvas>
      
      <div className="absolute bottom-8 left-8 text-white">
        <p className="text-sm uppercase tracking-wider mb-2 opacity-80">ELEMENT</p>
        <h1 className="text-4xl font-light">3D Cube Hero Section</h1>
      </div>
    </div>
  );
}
