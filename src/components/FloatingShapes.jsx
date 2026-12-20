import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Euler, MathUtils, Quaternion, Vector3 } from 'three';
import { makeBand, vertex, fragment } from './sculpture';

const bands = [
  [1.96, 0.33, [0.67, 0.74, 0.87]],
  [1.61, 0.35, [0.88, 0.44, 0.18]],
  [1.26, 0.34, [0.14, 0.39, 0.76]],
];

export function FloatingShapes({ input, active, aligned, onReady, speed = 1 }) {
  const group = useRef();
  const firstFrame = useRef(true);
  const time = useRef(0);
  const angles = useMemo(() => new Euler(0, 0, 0, 'ZXY'), []);
  const orientation = useMemo(() => new Quaternion(), []);
  const rings = useMemo(
    () =>
      bands.map(([radius, width, rgb]) => ({
        geometry: makeBand(radius, width),
        uniforms: { metal: { value: new Vector3(...rgb) } },
      })),
    [],
  );
  useEffect(() => () => rings.forEach((r) => r.geometry.dispose()), [rings]);
  useFrame((_, delta) => {
    if (firstFrame.current) {
      firstFrame.current = false;
      onReady();
    }
    const dt = active ? Math.min(delta, 0.05) : 0;
    const t = (time.current += dt * speed);
    const { x, y, turn } = input.current;
    const target = group.current;
    target.rotation.x = MathUtils.lerp(target.rotation.x, y * 0.85, 1 - Math.exp(-dt * 6));
    target.rotation.y = MathUtils.lerp(target.rotation.y, x * 0.96 + turn, 1 - Math.exp(-dt * 6));
    target.rotation.z = 0.18 * Math.sin(t * 0.64);
    target.children.forEach((band, i) => {
      // Rotate each band in its own plane, then turn the entire assembly.
      const tilt = 0.26 + i * 0.43 + t * (i === 1 ? -0.61 : 0.49);
      const roll = -0.46 + i * 1.12 + t * 0.28 + Math.sin(t * 0.73 + i) * 0.32;
      angles.set(aligned ? 0.96 : tilt, 0, aligned ? -0.48 : roll);
      orientation.setFromEuler(angles);
      band.quaternion.slerp(orientation, t === 0 ? 1 : 1 - Math.exp(-dt * 5));
    });
  });
  return (
    <group ref={group}>
      {rings.map(({ geometry, uniforms }, i) => (
        <mesh key={i} geometry={geometry}>
          <shaderMaterial uniforms={uniforms} vertexShader={vertex} fragmentShader={fragment} />
        </mesh>
      ))}
    </group>
  );
}
