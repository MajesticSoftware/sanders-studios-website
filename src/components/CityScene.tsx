'use client';

import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sky, Environment, MeshReflectorMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Brand colors
const COLORS = {
  obsidianBlack: '#0A0A0A',
  concreteGray: '#B8B8B8',
  warmSandstone: '#D9C9B4',
  slateBlue: '#3E4A5A',
  graphiteCharcoal: '#2F2F2F',
  agedBrass: '#C1A875',
  softIvory: '#F4EFE7',
};

// Brooklyn-style building with windows
function Building({ position, scale, color, hasWindows = true }: { 
  position: [number, number, number]; 
  scale: [number, number, number]; 
  color: string;
  hasWindows?: boolean;
}) {
  return (
    <group position={position}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={scale} />
        <meshStandardMaterial 
          color={color} 
          metalness={0.1} 
          roughness={0.8}
        />
      </mesh>
      {hasWindows && (
        <BuildingWindows scale={scale} />
      )}
    </group>
  );
}

// Window grid for buildings
function BuildingWindows({ scale }: { scale: [number, number, number] }) {
  const windowData = useMemo(() => {
    const windows: { pos: [number, number, number]; lit: boolean }[] = [];
    const rows = Math.floor(scale[1] / 0.5);
    const cols = Math.floor(scale[0] / 0.4);
    
    for (let i = 1; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        if (Math.random() > 0.2) {
          windows.push({
            pos: [
              -scale[0] / 2 + 0.25 + j * 0.4,
              -scale[1] / 2 + 0.3 + i * 0.5,
              scale[2] / 2 + 0.01
            ],
            lit: Math.random() > 0.4
          });
        }
      }
    }
    return windows;
  }, [scale]);

  return (
    <group>
      {windowData.map((w, i) => (
        <mesh key={i} position={w.pos}>
          <planeGeometry args={[0.18, 0.25]} />
          <meshBasicMaterial 
            color={w.lit ? COLORS.warmSandstone : COLORS.slateBlue} 
            transparent 
            opacity={w.lit ? 0.9 : 0.5} 
          />
        </mesh>
      ))}
    </group>
  );
}

// Brooklyn skyline with varied building heights
function BrooklynSkyline() {
  const buildings = useMemo(() => {
    const b: Array<{ 
      position: [number, number, number]; 
      scale: [number, number, number]; 
      color: string;
      hasWindows: boolean;
    }> = [];
    
    // Building colors - lighter palette
    const buildingColors = [
      COLORS.graphiteCharcoal,
      COLORS.slateBlue,
      '#4a5568', // slate gray
      '#5a6578', // lighter slate
      '#6b7280', // gray
    ];
    
    // Create rows of buildings at different distances
    // Far background buildings (silhouettes)
    for (let x = -30; x <= 30; x += 1.5) {
      const height = 2 + Math.random() * 6;
      const width = 0.6 + Math.random() * 0.6;
      b.push({
        position: [x + (Math.random() - 0.5) * 0.5, height / 2, -25 + Math.random() * 2],
        scale: [width, height, 0.8],
        color: '#1a202c',
        hasWindows: false
      });
    }
    
    // Mid-distance buildings
    for (let x = -25; x <= 25; x += 2) {
      const height = 1.5 + Math.random() * 4;
      const width = 0.8 + Math.random() * 0.8;
      const depth = 0.8 + Math.random() * 0.6;
      b.push({
        position: [x + (Math.random() - 0.5) * 0.8, height / 2, -18 + Math.random() * 3],
        scale: [width, height, depth],
        color: buildingColors[Math.floor(Math.random() * buildingColors.length)],
        hasWindows: Math.random() > 0.3
      });
    }
    
    // Near buildings with more detail
    for (let x = -20; x <= 20; x += 2.5) {
      const height = 1 + Math.random() * 3;
      const width = 1 + Math.random() * 1;
      const depth = 1 + Math.random() * 0.8;
      b.push({
        position: [x + (Math.random() - 0.5), height / 2, -12 + Math.random() * 2],
        scale: [width, height, depth],
        color: buildingColors[Math.floor(Math.random() * buildingColors.length)],
        hasWindows: true
      });
    }
    
    // Iconic tall buildings (like Brooklyn landmarks)
    const landmarks = [
      { x: -8, height: 8, width: 1.2 },
      { x: 0, height: 7, width: 1.5 },
      { x: 6, height: 6.5, width: 1.3 },
      { x: 12, height: 5.5, width: 1.1 },
      { x: -14, height: 6, width: 1.4 },
    ];
    
    landmarks.forEach(l => {
      b.push({
        position: [l.x, l.height / 2, -20],
        scale: [l.width, l.height, 1],
        color: COLORS.slateBlue,
        hasWindows: true
      });
    });
    
    return b;
  }, []);

  return (
    <group>
      {buildings.map((building, i) => (
        <Building key={i} {...building} />
      ))}
    </group>
  );
}

// Floating brass particles
function FloatingParticles() {
  const particlesRef = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const positions = new Float32Array(150 * 3);
    for (let i = 0; i < 150; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 50;
      positions[i * 3 + 1] = Math.random() * 15 + 2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30 - 10;
    }
    return positions;
  }, []);

  useFrame(({ clock }) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = clock.getElapsedTime() * 0.015;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particles, 3]}
        />
      </bufferGeometry>
      <pointsMaterial size={0.08} color={COLORS.agedBrass} transparent opacity={0.7} />
    </points>
  );
}

// Gentle camera animation
function AnimatedCamera() {
  useFrame(({ camera, clock }) => {
    const t = clock.getElapsedTime();
    camera.position.x = Math.sin(t * 0.08) * 3;
    camera.position.y = 4 + Math.sin(t * 0.1) * 0.5;
    camera.lookAt(0, 3, -15);
  });
  
  return null;
}

// Reflective ground plane
function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[100, 100]} />
      <MeshReflectorMaterial
        blur={[300, 100]}
        resolution={1024}
        mixBlur={1}
        mixStrength={0.3}
        roughness={1}
        depthScale={1}
        minDepthThreshold={0.4}
        maxDepthThreshold={1.2}
        color={COLORS.graphiteCharcoal}
        metalness={0.4}
        mirror={0.2}
      />
    </mesh>
  );
}

function Scene() {
  return (
    <>
      {/* Atmospheric fog - lighter for better visibility */}
      <fog attach="fog" args={[COLORS.slateBlue, 15, 50]} />
      
      {/* Sky with warm sunset/dawn feel */}
      <Sky 
        distance={450000}
        sunPosition={[100, 20, -100]}
        inclination={0.52}
        azimuth={0.25}
        turbidity={8}
        rayleigh={0.5}
        mieCoefficient={0.005}
        mieDirectionalG={0.8}
      />
      
      {/* Lighting - warmer and brighter */}
      <ambientLight intensity={0.4} color={COLORS.softIvory} />
      <directionalLight 
        position={[20, 30, 10]} 
        intensity={0.8} 
        color={COLORS.warmSandstone}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <pointLight position={[-15, 10, -20]} intensity={0.4} color={COLORS.agedBrass} />
      <pointLight position={[15, 8, -15]} intensity={0.3} color={COLORS.slateBlue} />
      
      <AnimatedCamera />
      <Ground />
      <BrooklynSkyline />
      <FloatingParticles />
      
      {/* Floating brass ring accent */}
      <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.4}>
        <mesh position={[0, 5, -12]}>
          <torusGeometry args={[2, 0.03, 16, 100]} />
          <meshStandardMaterial 
            color={COLORS.agedBrass} 
            emissive={COLORS.agedBrass} 
            emissiveIntensity={0.3}
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
      </Float>
      
      {/* Secondary floating element */}
      <Float speed={2} rotationIntensity={0.15} floatIntensity={0.3}>
        <mesh position={[-5, 6, -15]} rotation={[0, 0.5, 0.2]}>
          <torusGeometry args={[1, 0.02, 16, 80]} />
          <meshStandardMaterial 
            color={COLORS.warmSandstone} 
            emissive={COLORS.warmSandstone} 
            emissiveIntensity={0.2}
            metalness={0.8}
            roughness={0.3}
          />
        </mesh>
      </Float>
    </>
  );
}

export default function CityScene() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        shadows
        camera={{ position: [0, 4, 10], fov: 55 }}
        gl={{ antialias: true, alpha: true }}
      >
        {/* Lighter background - slate blue gradient */}
        <color attach="background" args={[COLORS.slateBlue]} />
        <Scene />
      </Canvas>
      {/* Gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/70 pointer-events-none" />
    </div>
  );
}
