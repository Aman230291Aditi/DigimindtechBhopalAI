'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useMemo, useEffect, useState } from 'react';
import * as THREE from 'three';

// Custom Shader Material
const WaterMaterial = ({ uTime, colors }: { uTime: number; colors: { c1: string; c2: string; c3: string } }) => {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  // Convert hex colors to vectors
  const c1 = useMemo(() => new THREE.Color(colors.c1), [colors.c1]);
  const c2 = useMemo(() => new THREE.Color(colors.c2), [colors.c2]);
  const c3 = useMemo(() => new THREE.Color(colors.c3), [colors.c3]);

  // Pass params to shaders
  useFrame(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = uTime;
    }
  });

  return (
    <shaderMaterial
      ref={materialRef}
      uniforms={{
        uTime: { value: uTime },
        uColor1: { value: c1 },
        uColor2: { value: c2 },
        uColor3: { value: c3 },
        uDensity: { value: 1.2 },
        uSpeed: { value: 0.2 },
        uStrength: { value: 3.4 },
      }}
      vertexShader={`
        uniform float uTime;
        uniform float uDensity;
        uniform float uSpeed;
        uniform float uStrength;

        varying vec2 vUv;
        varying float vElevation;

        void main() {
          vUv = uv;

          vec3 pos = position;
          
          // Create the "water" wave displacement
          float wave1 = sin(pos.x * uDensity + uTime * uSpeed) * uStrength;
          float wave2 = cos(pos.y * uDensity * 0.7 + uTime * uSpeed * 0.8) * uStrength;
          float wave3 = sin((pos.x + pos.y) * uDensity * 0.5 + uTime * uSpeed * 1.2) * uStrength * 0.3;
          
          float elevation = (wave1 * 0.3 + wave2 * 0.5 + wave3 * 0.2);
          pos.z += elevation * 0.07; // Gentle displacement
          
          vElevation = elevation;

          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `}
      fragmentShader={`
        uniform vec3 uColor1;
        uniform vec3 uColor2;
        uniform vec3 uColor3;

        varying vec2 vUv;
        varying float vElevation;

        void main() {
          // Gradient mixing based on UV y and the wave elevation for movement
          float mixVal = vUv.y + (vElevation * 0.04);
          mixVal = clamp(mixVal, 0.0, 1.0);

          // 3-Step gradient
          vec3 color;
          if (mixVal < 0.5) {
            float m = mixVal / 0.5;
            color = mix(uColor1, uColor2, m);
          } else {
            float m = (mixVal - 0.5) / 0.5;
            color = mix(uColor2, uColor3, m);
          }

          // Slight "glossy" specular reflection effect
          float highlight = sin(vUv.y * 30.0 + vElevation * 10.0) * 0.1 + 0.9;
          
          gl_FragColor = vec4(color * highlight, 1.0);
        }
      `}
    />
  );
};

const Scene = ({ mouseX, mouseY }: { mouseX: number; mouseY: number }) => {
  const [uTime, setUTime] = useState(0);
  
  useFrame((state) => {
    setUTime(state.clock.getElapsedTime());
  });

  return (
    <mesh position={[mouseX * 0.1, mouseY * 0.1, 0]}>
      <planeGeometry args={[16, 9, 128, 128]} />
      <WaterMaterial 
        uTime={uTime} 
        colors={{ c1: '#94ffd1', c2: '#6bf5ff', c3: '#ffffff' }} 
      />
    </mesh>
  );
};

export default function GradientBackground() {
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse position to -1 to 1 range
      setMouseX((e.clientX / window.innerWidth) * 2 - 1);
      setMouseY((e.clientY / window.innerHeight) * -2 + 1);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="w-full h-screen overflow-hidden bg-black fixed top-0 left-0 -z-10">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight />
        <Scene mouseX={mouseX} mouseY={mouseY} />
      </Canvas>
    </div>
  );
}