import { Canvas } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import type { EspacioId } from '../types';
import Auditorio from './Auditorio';
import AreaVerde from './AreaVerde';

interface Props {
  espacioId: EspacioId;
  /** Butacas resaltadas o personas visibles (aforo estimado). */
  resaltados?: number;
  autoRotar?: boolean;
}

const CAMARAS: Record<EspacioId, { pos: [number, number, number]; objetivo: [number, number, number] }> = {
  ludolfo: { pos: [10, 8.5, 13], objetivo: [0, 1, 1.5] },
  benito: { pos: [15, 13, 17], objetivo: [0, 1.2, 1] },
  'area-verde': { pos: [17, 14, 19], objetivo: [0, 0, 0] },
};

export default function Scene3D({ espacioId, resaltados = 0, autoRotar = true }: Props) {
  const cam = CAMARAS[espacioId];
  return (
    <Canvas key={espacioId} shadows dpr={[1, 2]} camera={{ position: cam.pos, fov: 42 }}>
      <color attach="background" args={['#EAF3FA']} />
      <fog attach="fog" args={['#EAF3FA', 35, 70]} />
      <hemisphereLight args={['#FFFFFF', '#B9D3E6', 0.95]} />
      <ambientLight intensity={0.25} />
      <directionalLight
        position={[10, 18, 8]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
        shadow-bias={-0.0005}
      />

      {espacioId === 'ludolfo' && <Auditorio filas={7} porFila={10} resaltados={resaltados} />}
      {espacioId === 'benito' && <Auditorio filas={10} porFila={10} curvo resaltados={resaltados} />}
      {espacioId === 'area-verde' && <AreaVerde resaltados={resaltados} />}

      <ContactShadows position={[0, -0.09, 0]} opacity={0.35} scale={60} blur={2.5} far={12} />
      <OrbitControls
        makeDefault
        target={cam.objetivo}
        autoRotate={autoRotar}
        autoRotateSpeed={0.5}
        enablePan={false}
        enableDamping
        minDistance={7}
        maxDistance={40}
        maxPolarAngle={Math.PI / 2.15}
      />
    </Canvas>
  );
}
