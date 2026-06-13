"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { Stars, OrbitControls, Billboard, Text, Ring } from "@react-three/drei";
import { CELESTIAL_BODIES, CelestialBody } from "@/lib/planets";
import { useRef, useState, useMemo, useEffect } from "react";
import * as THREE from "three";

interface SpaceCanvasProps {
  timeMultiplier: number;
  selectedContext: string | null;
  onSelectPlanet: (id: string) => void;
  showGrid?: boolean;
}

export default function SpaceScene({ timeMultiplier, selectedContext, onSelectPlanet, showGrid }: SpaceCanvasProps) {
  const controlsRef = useRef<any>(null);
  const timeRef = useRef(0);

  useEffect(() => {
    if (selectedContext && selectedContext === 'sun') {
        controlsRef.current?.target.set(0, 0, 0);
    }
  }, [selectedContext]);

  useFrame((state, delta) => {
    timeRef.current += delta * timeMultiplier;
    
    if (selectedContext && selectedContext !== 'sun') {
        const planet = CELESTIAL_BODIES.find(p => p.id === selectedContext);
        if (planet && controlsRef.current && planet.distance > 0) {
            const angle = timeRef.current * planet.orbitalSpeed;
            const x = Math.cos(angle) * planet.distance;
            const z = Math.sin(angle) * planet.distance;
            
            const targetPosition = new THREE.Vector3(x, 0, z);
            controlsRef.current.target.lerp(targetPosition, 0.1);
        }
    }
  });

  return (
    <>
      <color attach="background" args={["#020205"]} />
      
      <ambientLight intensity={0.1} />
      <pointLight position={[0, 0, 0]} intensity={2.5} color="#fffcf5" distance={150} decay={1.5} />
      
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

      {showGrid && <CelestialGrid />}

      {CELESTIAL_BODIES.map((body) => (
        <CelestialObject
          key={body.id}
          body={body}
          timeRef={timeRef}
          isSelected={selectedContext === body.id}
          onClick={() => onSelectPlanet(body.id)}
        />
      ))}

      <OrbitControls 
        ref={controlsRef} 
        enablePan={true} 
        enableZoom={true} 
        enableRotate={true}
        maxDistance={200}
        minDistance={2}
      />
    </>
  );
}

function CelestialObject({ body, timeRef, isSelected, onClick }: { body: CelestialBody, timeRef: React.MutableRefObject<number>, isSelected: boolean, onClick: () => void }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  const OrbitPath = useMemo(() => {
    if (body.distance === 0) return null;
    const points = [];
    const segments = 128;
    for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        points.push(new THREE.Vector3(Math.cos(theta) * body.distance, 0, Math.sin(theta) * body.distance));
    }
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    return (
        <line geometry={geometry}>
            <lineBasicMaterial attach="material" color="#ffffff" opacity={0.05} transparent linewidth={1} />
        </line>
    );
  }, [body.distance]);

  useFrame(() => {
    if (meshRef.current) {
        meshRef.current.rotation.y += body.rotationSpeed;
        
        if (body.distance > 0) {
            const angle = timeRef.current * body.orbitalSpeed;
            meshRef.current.position.x = Math.cos(angle) * body.distance;
            meshRef.current.position.z = Math.sin(angle) * body.distance;
        }
    }
  });

  const isSun = body.id === 'sun';
  const isSaturn = body.id === 'saturn';

  return (
    <group>
        {OrbitPath}
        <mesh ref={meshRef} onClick={(e) => { e.stopPropagation(); onClick(); }} onPointerOver={() => document.body.style.cursor = 'pointer'} onPointerOut={() => document.body.style.cursor = 'auto'}>
            <sphereGeometry args={[body.radius, 64, 64]} />
            {isSun ? (
                <meshBasicMaterial color={body.color} />
            ) : (
                <meshStandardMaterial 
                    color={body.color} 
                    roughness={0.8}
                    metalness={0.1}
                    emissive={isSelected ? new THREE.Color(body.color).multiplyScalar(0.2) : "#000000"} 
                />
            )}
            
            {/* Crude Rings for Saturn */}
            {isSaturn && (
                <mesh rotation={[Math.PI / 2 + 0.3, 0, 0]}>
                    <ringGeometry args={[body.radius * 1.4, body.radius * 2.2, 64]} />
                    <meshStandardMaterial color="#ead6b8" side={THREE.DoubleSide} transparent opacity={0.6} />
                </mesh>
            )}

            {/* Selection Highlight */}
            {isSelected && (
                 <mesh>
                 <sphereGeometry args={[body.radius * 1.2, 32, 32]} />
                 <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.3} />
               </mesh>
            )}
        </mesh>
        
        <PlanetLabel body={body} meshRef={meshRef} isSelected={isSelected} />
    </group>
  );
}

function PlanetLabel({ body, meshRef, isSelected }: { body: CelestialBody, meshRef: React.RefObject<THREE.Mesh | null>, isSelected: boolean }) {
    const labelRef = useRef<THREE.Group>(null);
    
    useFrame(() => {
        if (labelRef.current && meshRef.current) {
            labelRef.current.position.copy(meshRef.current.position);
            labelRef.current.position.y += body.radius + (isSelected ? 2 : 1);
        }
    });

    return (
        <group ref={labelRef}>
            <Billboard>
                <Text fontSize={isSelected ? 1.2 : 0.8} color="#f8fafc" anchorX="center" anchorY="bottom" outlineWidth={0.1} outlineColor="#000000" font="https://fonts.gstatic.com/s/jetbrainsmono/v18/tDbY2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKwJNVs.woff">
                    {body.name.toUpperCase()}
                </Text>
            </Billboard>
        </group>
    );
}

function CelestialGrid() {
  const radius = 180;
  return (
    <group>
      <mesh>
        <sphereGeometry args={[radius, 24, 12]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.05} />
      </mesh>
      
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[radius, radius + 0.5, 64]} />
        <meshBasicMaterial color="#22d3ee" side={THREE.DoubleSide} transparent opacity={0.2} />
      </mesh>

      {[...Array(24)].map((_, i) => {
        const angle = (i / 24) * Math.PI * 2;
        const x = Math.cos(angle) * (radius + 2);
        const z = Math.sin(angle) * (radius + 2);
        if (i % 2 !== 0) return null;
        return (
          <Billboard key={`ra-${i}`} position={[x, 0, z]}>
            <Text fontSize={4} color="#22d3ee" fillOpacity={0.5} font="https://fonts.gstatic.com/s/jetbrainsmono/v18/tDbY2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKwJNVs.woff">
              {`${i}h`}
            </Text>
          </Billboard>
        );
      })}

      {[...Array(17)].map((_, i) => {
        const dec = -80 + i * 10;
        if (dec === 0) return null;
        const phi = (90 - dec) * (Math.PI / 180);
        const y = Math.cos(phi) * (radius + 2);
        const r = Math.sin(phi) * (radius + 2);
        return (
          <Billboard key={`dec-${i}`} position={[r, y, 0]}>
            <Text fontSize={3} color="#22d3ee" fillOpacity={0.3} font="https://fonts.gstatic.com/s/jetbrainsmono/v18/tDbY2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKwJNVs.woff">
              {`${dec > 0 ? '+' : ''}${dec}°`}
            </Text>
          </Billboard>
        );
      })}
    </group>
  );
}
