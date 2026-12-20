import { Canvas } from '@react-three/fiber';
import { FloatingShapes } from './FloatingShapes';

export default function HeroScene({ active, ...props }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 44.5 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      frameloop={active ? 'always' : 'demand'}
    >
      <FloatingShapes {...props} active={active} />
    </Canvas>
  );
}
