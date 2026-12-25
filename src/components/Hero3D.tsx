import React, { useRef, useState, useEffect, Suspense, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

// Detect WebGL capability safely
function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

// Interactive 3D Twisted Sculpture
interface SculptureProps {
  reducedMotion: boolean;
}

const Sculpture: React.FC<SculptureProps> = ({ reducedMotion }) => {
  const meshRef = useRef<THREE.Mesh>(null!);
  const ringRef = useRef<THREE.Group>(null!);
  const targetRotation = useRef({ x: 0, y: 0 });
  const scrollOffset = useRef(0);

  // Smooth pointer interaction
  useEffect(() => {
    if (reducedMotion) return;

    const handlePointerMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 1.2;
      const y = (e.clientY / innerHeight - 0.5) * 1.2;
      targetRotation.current = { x: y * 0.7, y: x * 0.9 };
    };

    const handleScroll = () => {
      scrollOffset.current = window.scrollY / (window.innerHeight || 1);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [reducedMotion]);

  useFrame((state) => {
    if (!meshRef.current) return;

    if (reducedMotion) {
      meshRef.current.rotation.set(0.4, 0.5, 0.1);
      return;
    }

    const t = state.clock.getElapsedTime();
    const scrollEffect = scrollOffset.current * 0.8;

    // Smooth lerp towards pointer position + idle rotation + scroll tilt
    const targetX = targetRotation.current.x + Math.sin(t * 0.25) * 0.15 + scrollEffect * 0.3;
    const targetY = targetRotation.current.y + t * 0.18 + scrollEffect * 0.5;

    meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetX, 0.05);
    meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetY, 0.05);
    meshRef.current.rotation.z = Math.sin(t * 0.15) * 0.08;

    if (ringRef.current) {
      ringRef.current.rotation.x = -meshRef.current.rotation.x * 0.6;
      ringRef.current.rotation.y = -t * 0.12;
    }
  });

  // Procedural dark metallic material with high specularity
  const sculptureMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#101411'),
        metalness: 0.92,
        roughness: 0.22,
        wireframe: false,
      }),
    []
  );

  const ringMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: new THREE.Color('#B4FF63'),
        wireframe: true,
        transparent: true,
        opacity: 0.18,
      }),
    []
  );

  return (
    <group>
      {/* Main Twisted Torus Sculpture */}
      <Float speed={reducedMotion ? 0 : 1.2} rotationIntensity={0.2} floatIntensity={0.3}>
        <mesh ref={meshRef} material={sculptureMaterial}>
          <torusKnotGeometry args={[1.35, 0.38, 128, 32, 2, 3]} />
        </mesh>

        {/* Subtle accent orbital rings */}
        <group ref={ringRef}>
          <mesh material={ringMaterial} rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[2.1, 0.015, 12, 64]} />
          </mesh>
          <mesh material={ringMaterial} rotation={[-Math.PI / 4, 0.4, 0]}>
            <torusGeometry args={[2.3, 0.01, 12, 64]} />
          </mesh>
        </group>
      </Float>
    </group>
  );
};

// Fallback CSS/SVG representation if WebGL is unavailable or reduced motion is preferred
const VisualFallback: React.FC = () => (
  <div
    style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
    }}
    aria-hidden="true"
  >
    <svg
      viewBox="0 0 300 300"
      width="280"
      height="280"
      style={{
        filter: 'drop-shadow(0 0 24px rgba(180, 255, 99, 0.2))',
      }}
    >
      <circle cx="150" cy="150" r="110" fill="none" stroke="#292F29" strokeWidth="1.5" strokeDasharray="6 6" />
      <circle cx="150" cy="150" r="90" fill="#141814" stroke="#B4FF63" strokeWidth="1" strokeOpacity="0.4" />
      <path
        d="M 90 150 C 90 100, 210 100, 210 150 C 210 200, 90 200, 90 150 Z"
        fill="none"
        stroke="#B4FF63"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="210" cy="150" r="6" fill="#B4FF63" />
    </svg>
  </div>
);

// Error boundary wrapper for 3D canvas
class CanvasErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.warn('Hero3D WebGL context error caught, using fallback:', error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export const Hero3D: React.FC = () => {
  const [webGLSupported] = useState(() => isWebGLAvailable());
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const listener = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  if (!webGLSupported) {
    return <VisualFallback />;
  }

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        touchAction: 'pan-y', // ensure touch scrolling isn't blocked on mobile devices
      }}
      aria-hidden="true"
    >
      <CanvasErrorBoundary fallback={<VisualFallback />}>
        <Suspense fallback={<VisualFallback />}>
          <Canvas
            camera={{ position: [0, 0, 5.2], fov: 45 }}
            dpr={[1, Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 2)]}
            gl={{
              antialias: true,
              powerPreference: 'high-performance',
              alpha: true,
            }}
            style={{
              width: '100%',
              height: '100%',
              pointerEvents: 'auto',
            }}
          >
            {/* Ambient Lighting */}
            <ambientLight intensity={0.6} color="#1b241c" />

            {/* Key directional light */}
            <directionalLight position={[4, 5, 4]} intensity={1.5} color="#ffffff" />

            {/* Neon lime rim accent light */}
            <pointLight position={[-4, -3, 2]} intensity={4.5} color="#B4FF63" distance={12} />
            <pointLight position={[3, -4, -2]} intensity={2.5} color="#B4FF63" distance={10} />

            {/* Top soft fill */}
            <spotLight position={[0, 6, 2]} intensity={1.2} angle={0.6} penumbra={0.8} color="#9eff45" />

            {/* Animated interactive 3D sculpture */}
            <Sculpture reducedMotion={reducedMotion} />
          </Canvas>
        </Suspense>
      </CanvasErrorBoundary>
    </div>
  );
};
