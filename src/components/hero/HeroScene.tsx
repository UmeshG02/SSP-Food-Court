"use client";

import { Canvas } from "@react-three/fiber";
import { SpiceParticles } from "./Spices";

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-10 h-full w-full bg-transparent overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 55 }}
        gl={{ antialias: true, alpha: true }}
        className="h-full w-full bg-transparent"
      >
        {/* Ambient Warm Atmosphere */}
        <ambientLight intensity={0.5} color="#F5E6C8" />
        
        {/* Center Golden glow lighting */}
        <pointLight position={[0, -0.4, 0]} intensity={3} color="#FF9933" />
        
        {/* Highlighting side spot light */}
        <spotLight
          position={[5, 8, 5]}
          angle={0.4}
          penumbra={1}
          intensity={4}
          color="#D4AF37" // Golden spotlight
          castShadow
        />
        <spotLight
          position={[-5, -4, 2]}
          angle={0.6}
          penumbra={1}
          intensity={1.5}
          color="#FF9933" // Saffron accent fill
        />

        {/* Rising Saffron & Gold Powder Particles */}
        <SpiceParticles count={180} />
      </Canvas>
    </div>
  );
}
