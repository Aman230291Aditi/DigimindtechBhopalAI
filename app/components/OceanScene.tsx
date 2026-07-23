"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const RealEarth = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const earthRef = useRef<THREE.Mesh>();
  const cloudsRef = useRef<THREE.Mesh>();
  const cameraRef = useRef<THREE.PerspectiveCamera>();
  const rendererRef = useRef<THREE.WebGLRenderer>();

  useEffect(() => {
    if (!mountRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const isNewThree = typeof THREE.SRGBColorSpace !== "undefined";

    // --- Scene ---
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050510);

    // --- Camera ---
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0.5, 5);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // --- Renderer ---
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    if (isNewThree) {
      renderer.outputColorSpace = THREE.SRGBColorSpace;
    } else {
      (renderer as any).gammaOutput = true;
    }
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // --- Lights ---
    const ambientLight = new THREE.AmbientLight(0x404060);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
    dirLight.position.set(5, 3, 5);
    scene.add(dirLight);

    const backLight = new THREE.PointLight(0x4466aa, 0.5);
    backLight.position.set(-3, -1, -3);
    scene.add(backLight);

    // --- Stars (enhanced) ---
    const starsGeometry = new THREE.BufferGeometry();
    const starsCount = 4000;
    const starPositions = new Float32Array(starsCount * 3);
    const starColors = new Float32Array(starsCount * 3);
    for (let i = 0; i < starsCount * 3; i += 3) {
      const r = 80 + Math.random() * 40;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPositions[i + 2] = r * Math.cos(phi);

      const colorVal = 0.8 + Math.random() * 0.4;
      starColors[i] = colorVal;
      starColors[i + 1] = colorVal * (0.8 + Math.random() * 0.2);
      starColors[i + 2] = 1.0;
    }
    starsGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    starsGeometry.setAttribute("color", new THREE.BufferAttribute(starColors, 3));
    const starsMaterial = new THREE.PointsMaterial({
      size: 0.15,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });
    const stars = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(stars);

    // --- High‑Quality Textures ---
    const loader = new THREE.TextureLoader();
    const dayMap = loader.load("https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_atmos_2048.jpg");
    const nightMap = loader.load("https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_lights_2048.png");
    const cloudMap = loader.load("https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_clouds_1024.png");
    const specularMap = loader.load("https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_specular_2048.png");
    const normalMap = loader.load("https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_normal_2048.png");

    if (isNewThree) {
      dayMap.colorSpace = THREE.SRGBColorSpace;
    } else if ("encoding" in dayMap && "sRGBEncoding" in THREE) {
      (dayMap as any).encoding = (THREE as any).sRGBEncoding;
    }

    // --- Earth Material (Phong for specular) ---
    const earthMaterial = new THREE.MeshPhongMaterial({
      map: dayMap,
      specularMap: specularMap,
      specular: new THREE.Color(0x333333),
      shininess: 5,
      emissiveMap: nightMap,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.6,
      normalMap: normalMap,
      normalScale: new THREE.Vector2(0.5, 0.5),
    });

    const earth = new THREE.Mesh(new THREE.SphereGeometry(1, 128, 128), earthMaterial);
    scene.add(earth);
    earthRef.current = earth;

    // --- Clouds ---
    const cloudMaterial = new THREE.MeshPhongMaterial({
      map: cloudMap,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const clouds = new THREE.Mesh(new THREE.SphereGeometry(1.01, 128, 128), cloudMaterial);
    scene.add(clouds);
    cloudsRef.current = clouds;

    // --- Atmosphere Glow ---
    const glowMaterial = new THREE.MeshPhongMaterial({
      color: 0x3399ff,
      transparent: true,
      opacity: 0.1,
      side: THREE.BackSide,
      emissive: 0x113366,
    });
    const glow = new THREE.Mesh(new THREE.SphereGeometry(1.2, 64, 64), glowMaterial);
    scene.add(glow);

    // --- Outer Rings ---
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0x88aaff,
      transparent: true,
      opacity: 0.05,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const ring1 = new THREE.Mesh(new THREE.SphereGeometry(1.3, 64, 64), ringMaterial);
    scene.add(ring1);
    const ring2 = new THREE.Mesh(new THREE.SphereGeometry(1.4, 64, 64), ringMaterial);
    scene.add(ring2);

    // --- GSAP ScrollTrigger Timeline ---
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.2,
        invalidateOnRefresh: true,
      },
    });

    // Animate camera position (no direct rotation assignment)
    tl.fromTo(
      camera.position,
      { x: 0, y: 0.5, z: 5 },
      {
        x: 1.2,
        y: 0.2,
        z: 1.8,
        ease: "power1.inOut",
        duration: 1,
      },
      0
    );

    // Earth rotation
    tl.to(
      earth.rotation,
      {
        y: Math.PI * 2.3,
        ease: "none",
        duration: 1,
      },
      0
    );

    // Clouds rotation (slightly faster)
    tl.to(
      clouds.rotation,
      {
        y: Math.PI * 2.5,
        ease: "none",
        duration: 1,
      },
      0
    );

    // Atmosphere opacity change
    tl.to(
      glowMaterial,
      {
        opacity: 0.18,
        ease: "sine.inOut",
        duration: 0.8,
      },
      0.2
    );

    // Stars slow rotation
    tl.to(
      stars.rotation,
      {
        y: Math.PI * 0.3,
        ease: "none",
        duration: 1,
      },
      0
    );

    ScrollTrigger.refresh();

    // --- Animation Loop ---
    const animate = () => {
      requestAnimationFrame(animate);

      // Always look at Earth center
      camera.lookAt(0, 0, 0);

      // Subtle star movement when not scrolling
      if (!ScrollTrigger.isScrolling) {
        stars.rotation.y += 0.00005;
      }

      renderer.render(scene, camera);
    };
    animate();

    // --- Resize Handler ---
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleResize);

    // --- Cleanup ---
    return () => {
      window.removeEventListener("resize", handleResize);
      ScrollTrigger.getAll().forEach((st) => st.kill());
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="fixed inset-0 -z-10" />;
};

export default RealEarth;