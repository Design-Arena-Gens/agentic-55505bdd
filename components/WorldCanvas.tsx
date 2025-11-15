'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { OrthographicCamera } from '@react-three/drei';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

function RotatingGlobe() {
  const group = useRef<THREE.Group>(null);
  const wireframeGeometry = useMemo(
    () => new THREE.WireframeGeometry(new THREE.SphereGeometry(1.02, 30, 30)),
    []
  );

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.18;
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      Math.sin(Date.now() * 0.0001) * 0.2,
      0.02
    );
  });

  const particles = useMemo(() => {
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 800;
    const positions = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount; i += 1) {
      const radius = 1.05 + Math.random() * 0.12;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    return particlesGeometry;
  }, []);

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[1, 28, 28]} />
        <meshStandardMaterial color="#bfa06a" wireframe transparent opacity={0.3} />
      </mesh>

      <lineSegments>
        <primitive object={wireframeGeometry} attach="geometry" />
        <lineBasicMaterial color="#f0dcc0" opacity={0.2} transparent />
      </lineSegments>

      <points geometry={particles}>
        <pointsMaterial size={0.016} color="#f5f1e6" sizeAttenuation transparent opacity={0.65} />
      </points>

      <mesh rotation={[Math.PI / 2.1, 0, 0]}>
        <ringGeometry args={[1.15, 1.45, 64]} />
        <meshBasicMaterial
          color="#8aa7ff"
          opacity={0.08}
          transparent
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

export function WorldCanvas() {
  return (
    <div className="world-canvas">
      <Canvas shadows dpr={[1, 1.8]} gl={{ alpha: true }}>
        <color attach="background" args={['#05070f']} />
        <OrthographicCamera makeDefault position={[0, 0, 3]} zoom={220} />
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={0.9} color="#f5f1e6" />
        <pointLight position={[-6, -2, -3]} intensity={0.6} color="#7cb8ff" />
        <RotatingGlobe />
      </Canvas>
    </div>
  );
}
