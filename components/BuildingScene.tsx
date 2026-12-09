"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { useMemo } from "react";
import * as THREE from "three";

function Tower({ x, activeFloor, onFloorSelect }: { x: number; activeFloor: number; onFloorSelect: (n: number) => void }) {
  const floors = useMemo(() => Array.from({ length: 18 }, (_, i) => i), []);
  return <group position={[x, 0, 0]}>
    <mesh position={[0, 3.65, 0]} castShadow><boxGeometry args={[2.05, 7.3, 1.65]}/><meshStandardMaterial color="#b7b7a8" roughness={0.42} metalness={0.12}/></mesh>
    {floors.map(i => <mesh key={i} position={[0, 0.28 + i * 0.39, 0.84]} onClick={() => onFloorSelect(i + 1)}><boxGeometry args={[1.94, 0.28, 0.025]}/><meshStandardMaterial color={activeFloor === i + 1 ? "#c7a66a" : "#43554d"} emissive={activeFloor === i + 1 ? "#b98c48" : "#000000"} emissiveIntensity={activeFloor === i + 1 ? 0.8 : 0}/></mesh>)}
    {floors.map(i => <mesh key={`line-${i}`} position={[0, 0.48 + i * 0.39, 0.87]}><boxGeometry args={[2.06, 0.035, 0.03]}/><meshStandardMaterial color="#e4dfd2"/></mesh>)}
    <mesh position={[0, 7.42, 0]}><boxGeometry args={[2.25, 0.18, 1.85]}/><meshStandardMaterial color="#303d36"/></mesh>
    <mesh position={[0, 0.08, 0]}><boxGeometry args={[2.5, 0.16, 2.1]}/><meshStandardMaterial color="#303d36"/></mesh>
  </group>;
}

function SceneContent({ floor, onFloorSelect }: { floor: number; onFloorSelect: (n: number) => void }) {
  return <>
    <color attach="background" args={["#d8d9cf"]}/>
    <ambientLight intensity={1.2}/><directionalLight position={[5, 10, 6]} intensity={2.2} castShadow/>
    <Tower x={-1.45} activeFloor={floor} onFloorSelect={onFloorSelect}/><Tower x={1.45} activeFloor={floor} onFloorSelect={onFloorSelect}/>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-0.08,0]} receiveShadow><planeGeometry args={[200,200]}/><meshStandardMaterial color="#8e9b85"/></mesh>
    <mesh position={[0,0.04,2.2]}><boxGeometry args={[7,0.08,2.2]}/><meshStandardMaterial color="#c4c0b1"/></mesh>
    {Array.from({length:12},(_,i)=><mesh key={i} position={[(i%6-2.5)*1.25,0.42,3.2+Math.floor(i/6)*0.9]}><sphereGeometry args={[0.28,16,16]}/><meshStandardMaterial color="#526b55"/></mesh>)}
    <Environment preset="city"/>
  </>;
}

export default function BuildingScene({ floor, onFloorSelect, compact = false }: { floor: number; onFloorSelect: (n: number) => void; compact?: boolean }) {
  return <Canvas shadows camera={{ position: compact ? [8,7,11] : [9,8,12], fov: 35 }} dpr={[1,1.5]}>
    <SceneContent floor={floor} onFloorSelect={onFloorSelect}/>
    <OrbitControls enablePan={false} minDistance={compact ? 8 : 7} maxDistance={22} maxPolarAngle={Math.PI/2.05} autoRotate={!compact} autoRotateSpeed={0.35}/>
  </Canvas>;
}
