import { Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Stars } from '@react-three/drei';

function CoreOrb() {
  const color = useMemo(() => ['#4F9CF9', '#7C5CFF'], []);
  return (
    <Float speed={1.2} rotationIntensity={0.6} floatIntensity={1.4}>
      <Sphere args={[1.3, 64, 64]}>
        <MeshDistortMaterial color={color[0]} distort={0.3} speed={1.6} roughness={0.2} metalness={0.7} />
      </Sphere>
    </Float>
  );
}

function HeroScene() {
  return (
    <div className="h-[340px] w-full md:h-[460px]">
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[2, 2, 2]} intensity={1.2} />
        <Suspense fallback={null}>
          <CoreOrb />
          <Stars radius={70} depth={60} count={1000} factor={2} saturation={0} fade speed={0.8} />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default HeroScene;
