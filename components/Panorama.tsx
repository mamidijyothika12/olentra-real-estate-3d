
"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, useTexture } from "@react-three/drei";
import { Suspense } from "react";
import * as THREE from "three";

function Sphere({ src }: { src: string }) {
  const texture = useTexture(src);
  texture.colorSpace = THREE.SRGBColorSpace;

  return (
    <mesh>
      <sphereGeometry args={[20, 64, 40]} />
      <meshBasicMaterial
        map={texture}
        side={THREE.BackSide}
      />
    </mesh>
  );
}

function FallbackRoom({ bedroom }: { bedroom: boolean }) {
  return (
    <>
      <color attach="background" args={[bedroom ? "#8d8274" : "#a4a18e"]} />
      <mesh>
        <sphereGeometry args={[20, 48, 32]} />
        <meshBasicMaterial
          color={bedroom ? "#a99b89" : "#c5c0ad"}
          side={THREE.BackSide}
        />
      </mesh>
    </>
  );
}

export default function Panorama({
  room,
}: {
  room: "living" | "bedroom";
}) {
  const src =
    room === "living"
      ? "/panorama/living.jpg"
      : "/panorama/bedroom.jpg";

  return (
    <div className="panorama">
      <Canvas camera={{ position: [0, 0, 0.1], fov: 75 }}>
        <Suspense fallback={<FallbackRoom bedroom={room === "bedroom"} />}>
          <Sphere src={src} />
        </Suspense>

        <OrbitControls
  makeDefault
  enablePan={false}
  enableZoom={true}
  enableRotate={true}
  rotateSpeed={0.6}
  minPolarAngle={0}
  maxPolarAngle={Math.PI}
/>
      </Canvas>

      <div className="panorama-overlay">
        <span>
          {room === "living" ? "THE SOCIAL HEART" : "A PRIVATE RETREAT"}
        </span>
        <strong>
          {room === "living" ? "Living + Kitchen" : "Principal Bedroom"}
        </strong>
      </div>
    </div>
  );
}
