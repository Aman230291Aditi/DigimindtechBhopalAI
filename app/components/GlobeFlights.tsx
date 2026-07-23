"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";

const GlobeFlights = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 3;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    mountRef.current.appendChild(renderer.domElement);

    // Globe
    const geometry = new THREE.SphereGeometry(1, 64, 64);
    const texture = new THREE.TextureLoader().load(
      "https://threejs.org/examples/textures/earth_atmos_2048.jpg"
    );

    const material = new THREE.MeshStandardMaterial({ map: texture });
    const globe = new THREE.Mesh(geometry, material);
    scene.add(globe);

    // Light
    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(5, 3, 5);
    scene.add(light);

    // 🌍 Convert lat/lng to 3D position
    const latLngToVector3 = (lat: number, lng: number, radius = 1) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lng + 180) * (Math.PI / 180);

      return new THREE.Vector3(
        -radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
      );
    };

    // Example: India → USA
    const start = latLngToVector3(28.6139, 77.2090); // Delhi
    const end = latLngToVector3(40.7128, -74.0060); // New York

    // Curve
    const curve = new THREE.QuadraticBezierCurve3(
      start,
      start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(1.5),
      end
    );

    const points = curve.getPoints(100);
    const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);

    const lineMaterial = new THREE.LineBasicMaterial({ color: 0xff0000 });

    const curveObject = new THREE.Line(lineGeometry, lineMaterial);
    scene.add(curveObject);

    // ✈️ Moving dot
    const dotGeometry = new THREE.SphereGeometry(0.02, 16, 16);
    const dotMaterial = new THREE.MeshBasicMaterial({ color: 0xffff00 });
    const dot = new THREE.Mesh(dotGeometry, dotMaterial);
    scene.add(dot);

    let progress = { t: 0 };

    gsap.to(progress, {
      t: 1,
      duration: 3,
      repeat: -1,
      ease: "power1.inOut",
      onUpdate: () => {
        const point = curve.getPoint(progress.t);
        dot.position.set(point.x, point.y, point.z);
      },
    });

    // Animate globe
    const animate = () => {
      requestAnimationFrame(animate);
      globe.rotation.y += 0.002;
      renderer.render(scene, camera);
    };

    animate();

    // Resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      mountRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0" />;
};

export default GlobeFlights;