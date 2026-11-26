import { useMemo } from 'react';
import * as THREE from 'three';
import { Butaca, Caja, Etiqueta, PALETA, type V3 } from './comunes';

interface Props {
  filas: number;
  porFila: number;
  curvo?: boolean;
  resaltados: number;
}

interface Asiento {
  pos: V3;
  rot: number;
}

const ALTO_FILA = 0.28;

/** Sector de anillo (tarima curva de una fila) extruido hacia arriba. */
function TarimaCurva({ radio, apertura, alto, zCentro }: { radio: number; apertura: number; alto: number; zCentro: number }) {
  const geo = useMemo(() => {
    const a0 = -apertura / 2 - Math.PI / 2;
    const a1 = apertura / 2 - Math.PI / 2;
    const s = new THREE.Shape();
    s.absarc(0, 0, radio + 0.5, a0, a1, false);
    s.absarc(0, 0, radio - 0.5, a1, a0, true);
    s.closePath();
    return new THREE.ExtrudeGeometry(s, { depth: alto, bevelEnabled: false, curveSegments: 32 });
  }, [radio, apertura, alto]);
  return (
    <mesh geometry={geo} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, zCentro]} receiveShadow castShadow>
      <meshStandardMaterial color="#CDBB9E" roughness={0.9} />
    </mesh>
  );
}

export default function Auditorio({ filas, porFila, curvo = false, resaltados }: Props) {
  // Dimensiones generales de la sala
  const ancho = curvo ? 24 : 13;
  const zFondo = curvo ? -8 : -5.2; // pared del escenario
  const zCentro = curvo ? -4 : 0; // centro del abanico (solo curvo)
  const zIniFilas = 1.6;
  const largo = curvo ? 19.5 : zIniFilas + filas + 1.5 - zFondo;
  const zMedio = zFondo + largo / 2;
  const altoPared = curvo ? 6 : 4.6;

  const { asientos, tarimas } = useMemo(() => {
    const asientos: Asiento[] = [];
    const tarimas: { r: number; radio: number; apertura: number }[] = [];
    for (let r = 0; r < filas; r++) {
      const y = r * ALTO_FILA;
      if (curvo) {
        const radio = 4.6 + r * 0.95;
        const apertura = Math.min(1.35, Math.max(0.8, 7.5 / radio));
        tarimas.push({ r, radio, apertura: apertura + 0.12 });
        for (let c = 0; c < porFila; c++) {
          const t = -apertura / 2 + (apertura * c) / (porFila - 1);
          asientos.push({ pos: [radio * Math.sin(t), y, zCentro + radio * Math.cos(t)], rot: t });
        }
      } else {
        for (let c = 0; c < porFila; c++) {
          const pasillo = c >= porFila / 2 ? 0.45 : -0.45;
          asientos.push({ pos: [(c - (porFila - 1) / 2) * 0.72 + pasillo, y, zIniFilas + r], rot: 0 });
        }
      }
    }
    return { asientos, tarimas };
  }, [filas, porFila, curvo, zCentro]);

  const escenarioZ = curvo ? -5.9 : -3.6;
  const escenarioAncho = curvo ? 12 : 9;
  const escenarioProf = curvo ? 3.6 : 3;

  return (
    <group>
      {/* Piso */}
      <Caja position={[0, -0.05, zMedio]} size={[ancho, 0.1, largo]} color={PALETA.piso} sombra={false} />

      {/* Pared del fondo (escenario) */}
      <Caja position={[0, altoPared / 2, zFondo - 0.15]} size={[ancho, altoPared, 0.3]} color={PALETA.pared} />
      <Caja position={[0, 0.25, zFondo]} size={[ancho, 0.5, 0.32]} color={PALETA.zocalo} />

      {/* Paredes laterales tipo maqueta (cortadas) */}
      {[-1, 1].map((lado) => (
        <group key={lado}>
          <Caja position={[(lado * ancho) / 2, 0.7, zMedio]} size={[0.3, 1.4, largo]} color={PALETA.pared} />
          <Caja position={[(lado * ancho) / 2, 1.45, zMedio]} size={[0.34, 0.1, largo]} color={PALETA.zocalo} />
        </group>
      ))}
      <Caja position={[0, 0.7, zFondo + largo]} size={[ancho, 1.4, 0.3]} color={PALETA.pared} />

      {/* Escenario */}
      <Caja position={[0, 0.35, escenarioZ]} size={[escenarioAncho, 0.7, escenarioProf]} color={PALETA.escenario} />
      <Caja
        position={[0, 0.66, escenarioZ + escenarioProf / 2 - 0.05]}
        size={[escenarioAncho + 0.02, 0.08, 0.12]}
        color={PALETA.escenarioBorde}
      />
      {/* Atril */}
      <group position={[curvo ? 3.2 : 2.6, 0.7, escenarioZ + 0.4]}>
        <Caja position={[0, 0.55, 0]} size={[0.7, 1.1, 0.5]} color={PALETA.zocalo} />
        <Caja position={[0, 1.13, 0.05]} size={[0.8, 0.06, 0.6]} color="#2C6A93" />
      </group>
      {/* Mesa de honor (solo auditorio grande) */}
      {curvo && (
        <group position={[-1.2, 0.7, escenarioZ - 0.3]}>
          <Caja position={[0, 0.4, 0]} size={[4.2, 0.8, 0.9]} color="#F4F6F8" />
          <Caja position={[0, 0.82, 0]} size={[4.3, 0.06, 1]} color={PALETA.zocalo} />
        </group>
      )}

      {/* Pantalla */}
      <group position={[0, curvo ? 3.6 : 2.85, zFondo + 0.05]}>
        <Caja position={[0, 0, 0]} size={[curvo ? 7.4 : 5.4, curvo ? 3.5 : 2.7, 0.08]} color="#16324A" />
        <Caja position={[0, 0, 0.05]} size={[curvo ? 7 : 5, curvo ? 3.1 : 2.3, 0.04]} color={PALETA.pantalla} emisivo={0.55} sombra={false} />
      </group>

      {/* Focos del escenario */}
      {[-1, 0, 1].map((i) => (
        <group key={i} position={[i * (curvo ? 4 : 3), altoPared - 0.4, escenarioZ + 1]}>
          <mesh>
            <cylinderGeometry args={[0.18, 0.25, 0.35, 16]} />
            <meshStandardMaterial color="#FFF6D8" emissive="#FFE7A0" emissiveIntensity={1.2} />
          </mesh>
        </group>
      ))}

      {/* Graderías */}
      {curvo
        ? tarimas
            .filter((t) => t.r > 0)
            .map((t) => (
              <TarimaCurva key={t.r} radio={t.radio} apertura={t.apertura} alto={t.r * ALTO_FILA} zCentro={zCentro} />
            ))
        : Array.from({ length: filas - 1 }, (_, i) => i + 1).map((r) => (
            <Caja
              key={r}
              position={[0, (r * ALTO_FILA) / 2, zIniFilas + r]}
              size={[porFila * 0.72 + 1.6, r * ALTO_FILA, 1]}
              color="#CDBB9E"
            />
          ))}

      {/* Butacas */}
      {asientos.map((a, i) => (
        <Butaca key={i} position={a.pos} rotacion={a.rot} activa={i < resaltados} />
      ))}

      <Etiqueta position={[0, curvo ? 5.8 : 4.5, zFondo + 0.2]}>Pantalla</Etiqueta>
      <Etiqueta position={[0, 1.4, escenarioZ + 0.6]}>Escenario</Etiqueta>
      <Etiqueta position={[0, (filas - 1) * ALTO_FILA + 1.6, curvo ? zCentro + 4.6 + (filas - 1) * 0.95 : zIniFilas + filas - 1]}>
        {filas * porFila} butacas
      </Etiqueta>
    </group>
  );
}
