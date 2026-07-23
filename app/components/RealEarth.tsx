"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const RealEarth = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>();
  const scrollProgress = useRef(0);

  useEffect(() => {
    if (!mountRef.current) return;

    // --- Detect Three.js version for color space ---
    const isNewThree = typeof THREE.SRGBColorSpace !== "undefined";

    // --- Scene ---
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050510); // deep space

    // --- Camera ---
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 3.5);

    // --- Renderer ---
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    if (isNewThree) {
      renderer.outputColorSpace = THREE.SRGBColorSpace;
    } else {
      (renderer as any).gammaOutput = true;
    }
    mountRef.current.appendChild(renderer.domElement);

    // --- Lights ---
    const ambientLight = new THREE.AmbientLight(0x404060);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
    dirLight.position.set(5, 3, 5);
    scene.add(dirLight);

    // --- Stars background (optional) ---
    const starsGeometry = new THREE.BufferGeometry();
    const starsCount = 2000;
    const starPositions = new Float32Array(starsCount * 3);
    for (let i = 0; i < starsCount * 3; i += 3) {
      starPositions[i] = (Math.random() - 0.5) * 200;
      starPositions[i + 1] = (Math.random() - 0.5) * 200;
      starPositions[i + 2] = (Math.random() - 0.5) * 200;
    }
    starsGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starsMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.1 });
    const stars = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(stars);

    // --- Texture loader with fallback to CDN ---
    const loader = new THREE.TextureLoader();

    // Use CDN textures directly (no local files needed)
    const dayMap = loader.load("https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg");
    const nightMap = loader.load("https://threejs.org/examples/textures/planets/earth_lights_2048.png");
    const cloudMap = loader.load("https://threejs.org/examples/textures/planets/earth_clouds_1024.png");

    // Set color space for day texture
    if (isNewThree) {
      dayMap.colorSpace = THREE.SRGBColorSpace;
    } else if ("encoding" in dayMap && "sRGBEncoding" in THREE) {
      (dayMap as any).encoding = (THREE as any).sRGBEncoding;
    }

    // --- Earth material ---
    const earthMaterial = new THREE.MeshStandardMaterial({
      map: dayMap,
      emissiveMap: nightMap,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.6,
    });

    const earth = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 64), earthMaterial);
    scene.add(earth);

    // --- Clouds layer ---
    const cloudMaterial = new THREE.MeshStandardMaterial({
      map: cloudMap,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    const clouds = new THREE.Mesh(new THREE.SphereGeometry(1.01, 64, 64), cloudMaterial);
    scene.add(clouds);

    // --- Atmosphere glow ---
    const glowMaterial = new THREE.MeshPhongMaterial({
      color: 0x3399ff,
      transparent: true,
      opacity: 0.15,
      side: THREE.BackSide,
    });
    const glow = new THREE.Mesh(new THREE.SphereGeometry(1.15, 64, 64), glowMaterial);
    scene.add(glow);

    // --- Animation loop with scroll effect ---
    const animate = () => {
      // Map scroll progress (0..1) to rotation (0..2PI) and camera tilt
      const targetRotation = scrollProgress.current * Math.PI * 2;
      // Smoothly interpolate rotation for a nicer feel
      earth.rotation.y += (targetRotation - earth.rotation.y) * 0.05;
      clouds.rotation.y += (targetRotation - clouds.rotation.y) * 0.05;

      // Slight camera movement based on scroll
      const cameraTilt = scrollProgress.current * 0.5; // max tilt 0.5 rad
      camera.position.x = Math.sin(cameraTilt) * 3.5;
      camera.position.y = Math.sin(cameraTilt) * 0.5;
      camera.position.z = Math.cos(cameraTilt) * 3.5;
      camera.lookAt(0, 0, 0);

      // Rotate stars slowly
      stars.rotation.y += 0.0001;

      renderer.render(scene, camera);
      animationRef.current = requestAnimationFrame(animate);
    };
    animate();

    // --- Scroll handler ---
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.body.scrollHeight - window.innerHeight;
      scrollProgress.current = Math.min(1, Math.max(0, scrollY / maxScroll));
    };
    window.addEventListener("scroll", handleScroll);

    // --- Resize handler ---
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    // --- Cleanup ---
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      mountRef.current?.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="fixed inset-0 -z-10" />;
};

export default RealEarth;