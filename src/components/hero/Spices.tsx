"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// 1. Glowing Golden Bowl (Center of the universe)
export function GoldenBowl(props: any) {
  return (
    <group {...props}>
      {/* Outer Bowl Hemisphere (face up) */}
      <mesh castShadow receiveShadow rotation={[Math.PI, 0, 0]}>
        <sphereGeometry args={[1.0, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial 
          color="#D4AF37" // Luxurious Gold
          roughness={0.1} 
          metalness={0.9} 
          side={THREE.DoubleSide} 
        />
      </mesh>
      
      {/* Bowl Rim Highlight Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <torusGeometry args={[1.0, 0.04, 8, 32]} />
        <meshStandardMaterial color="#FFD700" roughness={0.05} metalness={0.95} />
      </mesh>

      {/* Internal Point Light to cast glowing light upwards */}
      <pointLight position={[0, 0.4, 0]} color="#FF9933" intensity={4} distance={6} decay={1.5} />
    </group>
  );
}

// 2. Saffron Thread (Thin curved red-orange strand)
export function SaffronThread(props: any) {
  const curve = useMemo(() => {
    const points = [
      new THREE.Vector3(0, -0.3, 0),
      new THREE.Vector3(0.06, -0.15, 0.03),
      new THREE.Vector3(-0.04, 0, -0.04),
      new THREE.Vector3(0.04, 0.15, 0.06),
      new THREE.Vector3(-0.02, 0.3, 0)
    ];
    return new THREE.CatmullRomCurve3(points);
  }, []);

  return (
    <group {...props}>
      <mesh castShadow>
        <tubeGeometry args={[curve, 20, 0.012, 8, false]} />
        <meshStandardMaterial 
          color="#FF3300" // Saffron Crimson Red
          roughness={0.2}
          emissive="#FF5500"
          emissiveIntensity={0.2}
        />
      </mesh>
    </group>
  );
}

// 3. Cardamom Pod (Green ribbed capsule)
export function CardamomPod(props: any) {
  return (
    <group {...props}>
      {/* Pod Body (scaled sphere for ellipsoid shape) */}
      <mesh castShadow scale={[0.18, 0.32, 0.18]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial 
          color="#8A9A5B" // Olive/Cardamom green
          roughness={0.7} 
        />
      </mesh>

      {/* Subtle ribbed surface details */}
      {Array.from({ length: 5 }).map((_, i) => {
        const angle = (i * Math.PI * 2) / 5;
        return (
          <mesh 
            key={i} 
            rotation={[0, angle, 0]} 
            position={[0, 0, 0]}
            scale={[0.185, 0.325, 0.185]}
          >
            <torusGeometry args={[0.98, 0.015, 4, 16, Math.PI]} />
            <meshStandardMaterial color="#708238" roughness={0.8} />
          </mesh>
        );
      })}

      {/* Tiny brown stem on top */}
      <mesh position={[0, 0.33, 0]}>
        <cylinderGeometry args={[0.01, 0.01, 0.06, 8]} />
        <meshStandardMaterial color="#5C4033" roughness={0.9} />
      </mesh>
    </group>
  );
}

// 4. Cinnamon Stick (Rolled wooden scrolls)
export function CinnamonStick(props: any) {
  return (
    <group {...props}>
      {/* First Roll */}
      <mesh castShadow position={[-0.04, 0, 0]} rotation={[0, 0, 0.05]}>
        <cylinderGeometry args={[0.06, 0.06, 0.7, 16, 1, true]} />
        <meshStandardMaterial 
          color="#7B3F00" // Cinnamon brown
          roughness={0.9} 
          side={THREE.DoubleSide} 
        />
      </mesh>

      {/* Second Roll (overlapping scroll shape) */}
      <mesh castShadow position={[0.04, 0.05, 0.02]} rotation={[0, 0, -0.05]}>
        <cylinderGeometry args={[0.05, 0.05, 0.65, 16, 1, true]} />
        <meshStandardMaterial 
          color="#6E260E" // Darker inner bark
          roughness={0.95} 
          side={THREE.DoubleSide} 
        />
      </mesh>
    </group>
  );
}

// 5. Star Anise (Eight-pointed spice star)
export function StarAnise(props: any) {
  const points = Array.from({ length: 8 });

  return (
    <group {...props}>
      {/* Center Core */}
      <mesh castShadow>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshStandardMaterial color="#3D2314" roughness={0.8} />
      </mesh>

      {/* 8 Radiating Pods */}
      {points.map((_, idx) => {
        const angle = (idx * Math.PI * 2) / 8;
        return (
          <group key={idx} rotation={[0, angle, 0.1]}>
            {/* Pod Body */}
            <mesh position={[0.15, 0, 0]} rotation={[0, 0, -Math.PI / 6]} castShadow>
              <coneGeometry args={[0.045, 0.22, 4]} />
              <meshStandardMaterial color="#3D2314" roughness={0.85} />
            </mesh>
            {/* Seed inside the open pod */}
            <mesh 
              position={[0.18, 0.02, 0]} 
              scale={[0.02, 0.04, 0.02]} 
              rotation={[0, 0, -Math.PI / 6]}
              castShadow
            >
              <sphereGeometry args={[1, 8, 8]} />
              <meshStandardMaterial 
                color="#8B4513" // Glossy brown seed
                roughness={0.1} 
                metalness={0.5} 
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

// 6. Clove (Small pin head spice bud)
export function Clove(props: any) {
  return (
    <group {...props}>
      {/* Stem */}
      <mesh castShadow position={[0, -0.05, 0]}>
        <cylinderGeometry args={[0.02, 0.015, 0.28, 8]} />
        <meshStandardMaterial color="#2B1B10" roughness={0.9} />
      </mesh>

      {/* Bud head */}
      <mesh castShadow position={[0, 0.1, 0]}>
        <sphereGeometry args={[0.055, 8, 8]} />
        <meshStandardMaterial color="#2B1B10" roughness={0.85} />
      </mesh>

      {/* Flower petals (4 small prongs under the head) */}
      {Array.from({ length: 4 }).map((_, i) => {
        const angle = (i * Math.PI) / 2;
        return (
          <mesh 
            key={i} 
            position={[Math.cos(angle) * 0.03, 0.08, Math.sin(angle) * 0.03]} 
            rotation={[0.3, angle, 0]}
          >
            <coneGeometry args={[0.015, 0.04, 4]} />
            <meshStandardMaterial color="#2B1B10" roughness={0.9} />
          </mesh>
        );
      })}
    </group>
  );
}

// 7. Red Chili (Glossy red curved capsule with green stem)
export function RedChili(props: any) {
  const curve = useMemo(() => {
    const points = [
      new THREE.Vector3(0, -0.35, 0),
      new THREE.Vector3(0.04, -0.15, 0.02),
      new THREE.Vector3(0.06, 0.05, 0.04),
      new THREE.Vector3(0.02, 0.22, 0.02),
      new THREE.Vector3(0, 0.32, 0)
    ];
    return new THREE.CatmullRomCurve3(points);
  }, []);

  return (
    <group {...props}>
      {/* Chili Body */}
      <mesh castShadow>
        <tubeGeometry args={[curve, 16, 0.04, 8, false]} />
        <meshStandardMaterial 
          color="#D32F2F" // Vibrant Glossy Red
          roughness={0.15} 
          metalness={0.1}
        />
      </mesh>

      {/* Green Stem */}
      <mesh position={[0, 0.34, 0]} rotation={[0.1, 0.1, -0.2]}>
        <cylinderGeometry args={[0.012, 0.01, 0.08, 8]} />
        <meshStandardMaterial color="#2E7D32" roughness={0.7} />
      </mesh>
      <mesh position={[0.01, 0.38, 0.01]} rotation={[0.4, 0, 0.3]}>
        <cylinderGeometry args={[0.008, 0.012, 0.06, 8]} />
        <meshStandardMaterial color="#1B5E20" roughness={0.8} />
      </mesh>
    </group>
  );
}

// 8. Rising Turmeric & Gold Dust Particle System
export function SpiceParticles({ count = 150 }) {
  const pointsRef = useRef<THREE.Points>(null);

  // Generate positions, velocities, and color indicators
  const [positions, velocities, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3); // velocities for X, Y, Z
    const col = new Float32Array(count * 3);

    const goldColor = new THREE.Color("#D4AF37");
    const saffronColor = new THREE.Color("#FF9933");

    for (let i = 0; i < count; i++) {
      // Start inside the bowl: small cylinder area
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 0.8;
      
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = -0.2 + Math.random() * 0.3; // slightly inside bowl Y
      pos[i * 3 + 2] = Math.sin(angle) * radius;

      // Velocities: upward drift with small random horizontal drafts
      vel[i * 3] = (Math.random() - 0.5) * 0.005; // X
      vel[i * 3 + 1] = 0.004 + Math.random() * 0.008; // Y (upward speed)
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.005; // Z

      // Colors: blend of Gold (#D4AF37) and Saffron Orange (#FF9933)
      const mixRatio = Math.random();
      const blendedColor = new THREE.Color().lerpColors(goldColor, saffronColor, mixRatio);
      col[i * 3] = blendedColor.r;
      col[i * 3 + 1] = blendedColor.g;
      col[i * 3 + 2] = blendedColor.b;
    }
    return [pos, vel, col];
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const geo = pointsRef.current.geometry;
    const posArr = geo.attributes.position.array as Float32Array;
    const time = state.clock.getElapsedTime();

    for (let i = 0; i < count; i++) {
      // Add a slight helical/spiral draft based on sine/cosine of time
      const index = i * 3;
      posArr[index] += velocities[index] + Math.sin(time + i) * 0.002; // X
      posArr[index + 1] += velocities[index + 1]; // Y
      posArr[index + 2] += velocities[index + 2] + Math.cos(time + i) * 0.002; // Z

      // Reset when particle floats too high
      if (posArr[index + 1] > 3.0) {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 0.6;
        posArr[index] = Math.cos(angle) * radius;
        posArr[index + 1] = -0.2; // reset inside bowl Y
        posArr[index + 2] = Math.sin(angle) * radius;
      }
    }
    geo.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        vertexColors
        transparent
        opacity={0.7}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
