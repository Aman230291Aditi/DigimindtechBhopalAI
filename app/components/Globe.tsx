"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";
import { useRef, useMemo } from "react";

function GlobeMesh() {
  const pointsRef = useRef<any>(null);
  const linesRef = useRef<THREE.LineSegments>(null!);

  const { positions, linePositions } = useMemo(() => {
    const radius = 2;
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const count = isMobile ? 500 : 1200;

    const pts: number[] = [];
    const lines: number[] = [];
    const temp: THREE.Vector3[] = [];

    // Generate sphere points
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = 2 * Math.PI * Math.random();

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      pts.push(x, y, z);
      temp.push(new THREE.Vector3(x, y, z));
    }

    // Connect nearby points
    for (let i = 0; i < temp.length; i++) {
      for (let j = i + 1; j < temp.length; j++) {
        const dist = temp[i].distanceTo(temp[j]);

        if (dist < 0.35) {
          lines.push(
            temp[i].x,
            temp[i].y,
            temp[i].z,
            temp[j].x,
            temp[j].y,
            temp[j].z
          );
        }
      }
    }

    return {
      positions: new Float32Array(pts),
      linePositions: new Float32Array(lines),
    };
  }, []);

  // Animation loop
  useFrame(({ mouse, clock }) => {
    const t = clock.getElapsedTime();

    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.0015;
      pointsRef.current.rotation.x = mouse.y * 0.3;

      // subtle breathing scale
      const scale = 1 + Math.sin(t * 0.5) * 0.02;
      pointsRef.current.scale.set(scale, scale, scale);
    }

    if (linesRef.current) {
      linesRef.current.rotation.y += 0.0015;
      linesRef.current.rotation.x = mouse.y * 0.3;
    }
  });

  return (
    <>
      {/* POINTS */}
      <Points ref={pointsRef} positions={positions} stride={3}>
        <PointMaterial
          transparent
          size={0.015}
          color="#4f9cff"
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>

      {/* CONNECTION LINES */}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={linePositions}
            count={linePositions.length / 3}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#4f9cff"
          transparent
          opacity={0.2}
        />
      </lineSegments>
    </>
  );
}

export default function PremiumGlobe() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
        <ambientLight intensity={0.4} />
        <fog attach="fog" args={["#000", 3, 10]} />
        <GlobeMesh />
      </Canvas>
    </div>
  );
}