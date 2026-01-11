'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

function Building({ position, scale, color }: { position: [number, number, number]; scale: [number, number, number]; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  return (
    <mesh ref={meshRef} position={position} castShadow receiveShadow>
      <boxGeometry args={scale} />
      <meshStandardMaterial 
        color={color} 
        metalness={0.3} 
        roughness={0.7}
        emissive={color}
        emissiveIntensity={0.05}
      />
    </mesh>
  );
}

function Windows({ position, scale }: { position: [number, number, number]; scale: [number, number, number] }) {
  const windowsRef = useRef<THREE.InstancedMesh>(null);
  
  const windowPositions = useMemo(() => {
    const positions: THREE.Matrix4[] = [];
    const rows = Math.floor(scale[1] / 0.4);
    const cols = Math.floor(scale[0] / 0.3);
    
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        if (Math.random() > 0.3) {
          const matrix = new THREE.Matrix4();
          matrix.setPosition(
            position[0] - scale[0] / 2 + 0.2 + j * 0.3,
            position[1] - scale[1] / 2 + 0.3 + i * 0.4,
            position[2] + scale[2] / 2 + 0.01
          );
          positions.push(matrix);
        }
      }
    }
    return positions;
  }, [position, scale]);

  return (
    <instancedMesh ref={windowsRef} args={[undefined, undefined, windowPositions.length]}>
      <planeGeometry args={[0.15, 0.2]} />
      <meshBasicMaterial color="#ffdd88" transparent opacity={0.8} />
    </instancedMesh>
  );
}

function CityBuildings() {
  const buildings = useMemo(() => {
    const b: Array<{ position: [number, number, number]; scale: [number, number, number]; color: string }> = [];
    const colors = ['#1a1a2e', '#16213e', '#0f3460', '#1a1a1a', '#2d2d44'];
    
    for (let x = -20; x <= 20; x += 2) {
      for (let z = -15; z <= -5; z += 2) {
        const height = 1 + Math.random() * 4;
        const width = 0.8 + Math.random() * 0.8;
        const depth = 0.8 + Math.random() * 0.8;
        b.push({
          position: [x + Math.random() * 0.5, height / 2, z + Math.random() * 0.5],
          scale: [width, height, depth],
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
    }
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

function FloatingParticles() {
  const particlesRef = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const positions = new Float32Array(200 * 3);
    for (let i = 0; i < 200; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 1] = Math.random() * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return positions;
  }, []);

  useFrame(({ clock }) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={200}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#ff6b35" transparent opacity={0.6} />
    </points>
  );
}

function AnimatedCamera() {
  useFrame(({ camera, clock }) => {
    camera.position.x = Math.sin(clock.getElapsedTime() * 0.1) * 2;
    camera.position.y = 3 + Math.sin(clock.getElapsedTime() * 0.15) * 0.5;
    camera.lookAt(0, 2, -10);
  });
  
  return null;
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[100, 100]} />
      <meshStandardMaterial color="#0a0a0a" metalness={0.8} roughness={0.2} />
    </mesh>
  );
}

function Scene() {
  return (
    <>
      <fog attach="fog" args={['#0a0a0a', 5, 30]} />
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#ff6b35" />
      <pointLight position={[-10, 5, -10]} intensity={0.3} color="#4a90d9" />
      <spotLight
        position={[0, 15, 0]}
        angle={0.5}
        penumbra={1}
        intensity={0.5}
        color="#ffffff"
        castShadow
      />
      
      <AnimatedCamera />
      <Ground />
      <CityBuildings />
      <FloatingParticles />
      <Stars radius={50} depth={50} count={1000} factor={2} saturation={0} fade speed={1} />
      
      <Float speed={2} rotationIntensity={0.1} floatIntensity={0.5}>
        <mesh position={[0, 3, -8]}>
          <torusGeometry args={[1.5, 0.05, 16, 100]} />
          <meshStandardMaterial color="#ff6b35" emissive="#ff6b35" emissiveIntensity={0.5} />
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
        camera={{ position: [0, 3, 8], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={['#0a0a0a']} />
        <Scene />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80 pointer-events-none" />
    </div>
  );
}
