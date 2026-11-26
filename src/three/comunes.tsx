import { Html } from '@react-three/drei';
import type { ReactNode } from 'react';

export type V3 = [number, number, number];

export const PALETA = {
  piso: '#E9DCC6',
  pared: '#F7F9FB',
  zocalo: '#1B4A6B',
  asiento: '#A9BED0',
  asientoActivo: '#0A8FD8',
  patas: '#2B3E50',
  escenario: '#8C6A4A',
  escenarioBorde: '#1B4A6B',
  pantalla: '#0A8FD8',
};

export function Etiqueta({ position, children }: { position: V3; children: ReactNode }) {
  return (
    <Html position={position} center zIndexRange={[20, 0]}>
      <span className="label3d">{children}</span>
    </Html>
  );
}

export function Caja({
  position,
  size,
  color,
  rotation,
  sombra = true,
  emisivo,
  opacidad,
}: {
  position: V3;
  size: V3;
  color: string;
  rotation?: V3;
  sombra?: boolean;
  emisivo?: number;
  opacidad?: number;
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow={sombra} receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        roughness={0.75}
        emissive={emisivo ? color : '#000000'}
        emissiveIntensity={emisivo ?? 0}
        transparent={opacidad !== undefined}
        opacity={opacidad ?? 1}
      />
    </mesh>
  );
}

/** Butaca de auditorio. Mira hacia -Z en su sistema local. */
export function Butaca({ position, rotacion = 0, activa }: { position: V3; rotacion?: number; activa: boolean }) {
  const c = activa ? PALETA.asientoActivo : PALETA.asiento;
  return (
    <group position={position} rotation={[0, rotacion, 0]}>
      <Caja position={[0, 0.16, 0]} size={[0.42, 0.32, 0.36]} color={PALETA.patas} />
      <Caja position={[0, 0.36, 0]} size={[0.56, 0.1, 0.5]} color={c} emisivo={activa ? 0.25 : 0} />
      <Caja position={[0, 0.66, 0.22]} size={[0.56, 0.56, 0.1]} color={c} emisivo={activa ? 0.25 : 0} />
    </group>
  );
}
