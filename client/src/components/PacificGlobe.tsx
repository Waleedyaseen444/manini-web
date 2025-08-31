import { useEffect, useRef } from "react";
import * as THREE from "three";

interface PacificGlobeProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function PacificGlobe({ className = "", size = "md" }: PacificGlobeProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const globeRef = useRef<THREE.Group | null>(null);
  const frameId = useRef<number>();

  const sizeConfig = {
    sm: { width: 256, height: 256, radius: 80 },
    md: { width: 384, height: 384, radius: 120 },
    lg: { width: 448, height: 448, radius: 140 },
  };

  const config = sizeConfig[size];

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(75, config.width / config.height, 0.1, 1000);
    camera.position.z = config.radius * 2.5;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(config.width, config.height);
    renderer.setClearColor(0x000000, 0);
    rendererRef.current = renderer;
    mountRef.current.appendChild(renderer.domElement);

    // Globe group
    const globeGroup = new THREE.Group();
    globeRef.current = globeGroup;
    scene.add(globeGroup);

    // Create globe sphere with wireframe
    const sphereGeometry = new THREE.SphereGeometry(config.radius, 64, 32);
    const sphereMaterial = new THREE.MeshBasicMaterial({
      color: 0x4f7cff,
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    });
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    globeGroup.add(sphere);

    // Create inner glow sphere
    const glowGeometry = new THREE.SphereGeometry(config.radius * 0.98, 32, 16);
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      transparent: true,
      opacity: 0.1,
    });
    const glowSphere = new THREE.Mesh(glowGeometry, glowMaterial);
    globeGroup.add(glowSphere);

    // Create connection points (dots)
    const dotGeometry = new THREE.SphereGeometry(1.5, 8, 6);
    const dots: THREE.Mesh[] = [];

    // Pacific region coordinates (approximate lat/long to 3D)
    const pacificLocations = [
      { name: "Australia", lat: -25, lng: 135, color: 0xff6b6b },
      { name: "New Zealand", lat: -41, lng: 174, color: 0x4ecdc4 },
      { name: "Fiji", lat: -18, lng: 178, color: 0x45b7d1 },
      { name: "Tonga", lat: -21, lng: -175, color: 0x96ceb4 },
      { name: "Samoa", lat: -14, lng: -172, color: 0xfeca57 },
      { name: "Papua New Guinea", lat: -6, lng: 144, color: 0xff9ff3 },
      { name: "Vanuatu", lat: -16, lng: 167, color: 0x54a0ff },
      { name: "Solomon Islands", lat: -8, lng: 159, color: 0x5f27cd },
    ];

    pacificLocations.forEach((location, index) => {
      const dotMaterial = new THREE.MeshBasicMaterial({
        color: location.color,
        transparent: true,
        opacity: 0.8,
      });
      const dot = new THREE.Mesh(dotGeometry, dotMaterial);

      // Convert lat/lng to 3D coordinates
      const phi = (90 - location.lat) * (Math.PI / 180);
      const theta = (location.lng + 180) * (Math.PI / 180);

      const x = -(config.radius * Math.sin(phi) * Math.cos(theta));
      const y = config.radius * Math.cos(phi);
      const z = config.radius * Math.sin(phi) * Math.sin(theta);

      dot.position.set(x, y, z);
      
      // Add pulsing animation to dots
      const scale = 1 + Math.sin(Date.now() * 0.001 + index) * 0.3;
      dot.scale.setScalar(scale);
      
      globeGroup.add(dot);
      dots.push(dot);
    });

    // Create connection lines between Pacific locations
    const connectionMaterial = new THREE.LineBasicMaterial({
      color: 0x64ffda,
      transparent: true,
      opacity: 0.6,
    });

    // Connect some key routes
    const routes = [
      [0, 1], // Australia - New Zealand
      [0, 2], // Australia - Fiji
      [2, 3], // Fiji - Tonga
      [2, 4], // Fiji - Samoa
      [0, 5], // Australia - Papua New Guinea
      [2, 6], // Fiji - Vanuatu
    ];

    routes.forEach(([start, end]) => {
      const startLoc = pacificLocations[start];
      const endLoc = pacificLocations[end];
      
      if (startLoc && endLoc) {
        // Create curved connection line
        const startPhi = (90 - startLoc.lat) * (Math.PI / 180);
        const startTheta = (startLoc.lng + 180) * (Math.PI / 180);
        const endPhi = (90 - endLoc.lat) * (Math.PI / 180);
        const endTheta = (endLoc.lng + 180) * (Math.PI / 180);

        const startX = -(config.radius * Math.sin(startPhi) * Math.cos(startTheta));
        const startY = config.radius * Math.cos(startPhi);
        const startZ = config.radius * Math.sin(startPhi) * Math.sin(startTheta);

        const endX = -(config.radius * Math.sin(endPhi) * Math.cos(endTheta));
        const endY = config.radius * Math.cos(endPhi);
        const endZ = config.radius * Math.sin(endPhi) * Math.sin(endTheta);

        const curve = new THREE.QuadraticBezierCurve3(
          new THREE.Vector3(startX, startY, startZ),
          new THREE.Vector3((startX + endX) / 2 * 1.3, (startY + endY) / 2 * 1.3, (startZ + endZ) / 2 * 1.3),
          new THREE.Vector3(endX, endY, endZ)
        );

        const points = curve.getPoints(50);
        const connectionGeometry = new THREE.BufferGeometry().setFromPoints(points);
        const connectionLine = new THREE.Line(connectionGeometry, connectionMaterial);
        globeGroup.add(connectionLine);
      }
    });

    // Add ambient light
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    scene.add(ambientLight);

    // Add directional light
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(1, 1, 1);
    scene.add(directionalLight);

    // Animation loop
    let animationTime = 0;
    const animate = () => {
      frameId.current = requestAnimationFrame(animate);
      animationTime += 0.005;

      // Rotate globe
      if (globeRef.current) {
        globeRef.current.rotation.y = animationTime;
        globeRef.current.rotation.x = Math.sin(animationTime * 0.3) * 0.1;
      }

      // Animate dots
      dots.forEach((dot, index) => {
        const scale = 1 + Math.sin(animationTime * 2 + index) * 0.4;
        dot.scale.setScalar(scale);
      });

      renderer.render(scene, camera);
    };

    animate();

    // Handle window resize
    const handleResize = () => {
      if (rendererRef.current) {
        rendererRef.current.setSize(config.width, config.height);
        camera.aspect = config.width / config.height;
        camera.updateProjectionMatrix();
      }
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (frameId.current) {
        cancelAnimationFrame(frameId.current);
      }
      if (mountRef.current && rendererRef.current?.domElement) {
        mountRef.current.removeChild(rendererRef.current.domElement);
      }
      rendererRef.current?.dispose();
    };
  }, [size]);

  return (
    <div className={`globe-container ${className}`}>
      <div 
        ref={mountRef} 
        className={`relative mx-auto`}
        style={{ width: config.width, height: config.height }}
      />
      
      {/* Data flow labels */}
      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-center">
        <p className="text-sm text-muted-foreground font-medium">Live Pacific Payment Network</p>
        <div className="flex items-center justify-center space-x-4 mt-2 text-xs text-muted-foreground">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>Real-time</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-pacific-teal rounded-full animate-pulse" />
            <span>4 Hubs Connected</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-pacific-coral rounded-full animate-pulse" />
            <span>Data Flow</span>
          </div>
        </div>
      </div>
    </div>
  );
}
