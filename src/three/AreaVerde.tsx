import { useMemo } from 'react';
import { mulberry32 } from '../lib/azar';
import { Caja, Etiqueta, type V3 } from './comunes';

const VERDES = ['#4E9F5B', '#5DB36A', '#3F8C4E', '#6CC07A'];
const ROPA = ['#0A8FD8', '#1B4A6B', '#F2C14E', '#E76F51', '#FFFFFF', '#8E7DBE', '#2A9D8F'];

function Arbol({ position, escala, color }: { position: V3; escala: number; color: string }) {
  return (
    <group position={position} scale={escala}>
      <mesh position={[0, 0.8, 0]} castShadow>
        <cylinderGeometry args={[0.14, 0.2, 1.6, 8]} />
        <meshStandardMaterial color="#7A5532" roughness={1} />
      </mesh>
      <mesh position={[0, 2.1, 0]} castShadow>
        <icosahedronGeometry args={[1.05, 0]} />
        <meshStandardMaterial color={color} roughness={0.9} flatShading />
      </mesh>
      <mesh position={[0.35, 2.75, 0.1]} castShadow>
        <icosahedronGeometry args={[0.7, 0]} />
        <meshStandardMaterial color={color} roughness={0.9} flatShading />
      </mesh>
    </group>
  );
}

function Toldo({ position, color, rot = 0 }: { position: V3; color: string; rot?: number }) {
  const h = 2.1;
  return (
    <group position={position} rotation={[0, rot, 0]}>
      {[
        [-0.9, -0.9],
        [0.9, -0.9],
        [-0.9, 0.9],
        [0.9, 0.9],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, h / 2, z]} castShadow>
          <cylinderGeometry args={[0.04, 0.04, h, 6]} />
          <meshStandardMaterial color="#DDE3E8" metalness={0.4} roughness={0.4} />
        </mesh>
      ))}
      <mesh position={[0, h + 0.4, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[1.45, 0.8, 4]} />
        <meshStandardMaterial color={color} roughness={0.6} flatShading />
      </mesh>
      <Caja position={[0, 0.75, 0.55]} size={[1.6, 0.06, 0.6]} color="#FFFFFF" />
      <Caja position={[0, 0.38, 0.55]} size={[1.5, 0.7, 0.04]} color={color} />
    </group>
  );
}

function Banca({ position, rot = 0 }: { position: V3; rot?: number }) {
  return (
    <group position={position} rotation={[0, rot, 0]}>
      <Caja position={[0, 0.42, 0]} size={[1.6, 0.08, 0.45]} color="#9C7148" />
      <Caja position={[0, 0.72, -0.2]} size={[1.6, 0.35, 0.06]} color="#9C7148" />
      <Caja position={[-0.65, 0.2, 0]} size={[0.08, 0.4, 0.4]} color="#2B3E50" />
      <Caja position={[0.65, 0.2, 0]} size={[0.08, 0.4, 0.4]} color="#2B3E50" />
    </group>
  );
}

function Farol({ position }: { position: V3 }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.4, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.07, 2.8, 8]} />
        <meshStandardMaterial color="#1B4A6B" />
      </mesh>
      <mesh position={[0, 2.9, 0]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#FFF6D8" emissive="#FFE7A0" emissiveIntensity={1} />
      </mesh>
    </group>
  );
}

export default function AreaVerde({ resaltados }: { resaltados: number }) {
  const arboles = useMemo(() => {
    const r = mulberry32(11);
    return Array.from({ length: 22 }, (_, i) => {
      const ang = (i / 22) * Math.PI * 2 + r() * 0.2;
      const rad = 1 + r() * 0.12;
      return {
        pos: [Math.cos(ang) * 14.5 * rad, 0, Math.sin(ang) * 11 * rad] as V3,
        escala: 0.85 + r() * 0.6,
        color: VERDES[Math.floor(r() * VERDES.length)],
      };
    });
  }, []);

  const personas = useMemo(() => {
    const r = mulberry32(23);
    const total = Math.min(Math.round(resaltados / 2.5), 120);
    const lista: { pos: V3; color: string; alto: number }[] = [];
    let intentos = 0;
    while (lista.length < total && intentos < 2000) {
      intentos++;
      const x = (r() - 0.5) * 20;
      const z = (r() - 0.5) * 15;
      const enStand = Math.abs(x) < 8 && Math.abs(Math.abs(z) - 3.6) < 1.3;
      const enTarima = Math.abs(x) < 3.5 && z < -6.2;
      if (enStand || enTarima) continue;
      lista.push({ pos: [x, 0, z], color: ROPA[Math.floor(r() * ROPA.length)], alto: 0.85 + r() * 0.25 });
    }
    return lista;
  }, [resaltados]);

  const colores = ['#1B4A6B', '#0A8FD8', '#F4F6F8', '#0A8FD8'];

  return (
    <group>
      {/* Suelo */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <circleGeometry args={[24, 64]} />
        <meshStandardMaterial color="#B5DDA4" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} scale={[1, 0.76, 1]} receiveShadow>
        <circleGeometry args={[13.5, 64]} />
        <meshStandardMaterial color="#7FC46F" roughness={1} />
      </mesh>

      {/* Caminos */}
      <Caja position={[0, 0.01, 0]} size={[26, 0.04, 2.2]} color="#EDE6D6" sombra={false} />
      <Caja position={[0, 0.01, 2]} size={[2.2, 0.04, 18]} color="#EDE6D6" sombra={false} />

      {/* Tarima */}
      <group position={[0, 0, -8]}>
        <Caja position={[0, 0.3, 0]} size={[6, 0.6, 3]} color="#8C6A4A" />
        <Caja position={[0, 0.62, 1.45]} size={[6.02, 0.06, 0.12]} color="#1B4A6B" />
        <Caja position={[0, 2.2, -1.4]} size={[6, 3.2, 0.12]} color="#1B4A6B" />
        <Caja position={[0, 2.3, -1.32]} size={[5.2, 2.2, 0.04]} color="#0A8FD8" emisivo={0.4} sombra={false} />
        <Caja position={[-3.4, 0.9, 0.6]} size={[0.6, 1.8, 0.6]} color="#2B3E50" />
        <Caja position={[3.4, 0.9, 0.6]} size={[0.6, 1.8, 0.6]} color="#2B3E50" />
      </group>

      {/* Stands de feria */}
      {[-6, -2, 2, 6].map((x, i) => (
        <group key={x}>
          <Toldo position={[x, 0, -3.6]} color={colores[i]} />
          <Toldo position={[x, 0, 3.6]} color={colores[(i + 1) % 4]} rot={Math.PI} />
        </group>
      ))}

      {/* Bancas y faroles */}
      <Banca position={[-10, 0, 1.6]} rot={Math.PI} />
      <Banca position={[10, 0, 1.6]} rot={Math.PI} />
      <Banca position={[-10, 0, -1.6]} />
      <Banca position={[10, 0, -1.6]} />
      {[-12, -8, 8, 12].map((x) => (
        <Farol key={x} position={[x, 0, 1.3]} />
      ))}

      {arboles.map((a, i) => (
        <Arbol key={i} position={a.pos} escala={a.escala} color={a.color} />
      ))}

      {/* Asistentes (según el aforo estimado) */}
      {personas.map((p, i) => (
        <group key={i} position={p.pos} scale={p.alto}>
          <mesh position={[0, 0.5, 0]} castShadow>
            <capsuleGeometry args={[0.17, 0.5, 4, 8]} />
            <meshStandardMaterial color={p.color} roughness={0.7} />
          </mesh>
          <mesh position={[0, 1.05, 0]} castShadow>
            <sphereGeometry args={[0.15, 12, 12]} />
            <meshStandardMaterial color="#E6B89C" roughness={0.8} />
          </mesh>
        </group>
      ))}

      <Etiqueta position={[0, 4.4, -8]}>Tarima</Etiqueta>
      <Etiqueta position={[0, 3.6, -3.6]}>Zona de stands</Etiqueta>
    </group>
  );
}
