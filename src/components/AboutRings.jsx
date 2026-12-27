import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Vector3 } from 'three';
import { makeBand, vertex, fragment } from './sculpture';

function Pair({ active, onReady }) {
  const pair = useRef(null);
  const angle = useRef(0.62);
  const ready = useRef(false);
  const geometry = useMemo(() => makeBand(1.61, 0.35), []);
  const uniforms = useMemo(() => ({ metal: { value: new Vector3(0.88, 0.44, 0.18) } }), []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, delta) => {
    if (!ready.current) {
      ready.current = true;
      onReady();
    }
    if (active) angle.current += Math.min(delta, 0.05) * 0.54;
    // Vary the tilt to sweep the reflections across the brushed faces.
    pair.current.children.forEach((ring, index) => {
      const side = index === 0 ? 1 : -1;
      ring.rotation.z = -side * angle.current;
      ring.rotation.x = 0.87 + 0.14 * Math.sin(angle.current * 1.5 + side);
    });
  });

  return (
    <group ref={pair}>
      {[1, -1].map(side => (
        <mesh key={side} geometry={geometry} position={[0, side * 1.18, side * 0.14]}
          rotation={[0.87, 0, -side * 0.62, 'ZXY']}>
          <shaderMaterial uniforms={uniforms} vertexShader={vertex} fragmentShader={fragment} />
        </mesh>
      ))}
    </group>
  );
}

export default function AboutRings(props) {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 44.5 }} dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      frameloop={props.active ? 'always' : 'demand'}>
      <Pair {...props} />
    </Canvas>
  );
}
