import { useEffect, useRef, useState } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import { Toast } from './components/ui';
import { espacioPorId, reservasIniciales } from './data';
import { hoyISO } from './lib/fechas';
import Admin from './pages/Admin';
import Disponibilidad from './pages/Disponibilidad';
import Inicio from './pages/Inicio';
import Solicitar from './pages/Solicitar';
import type { EspacioId, EstadoReserva, Pagina, Reserva } from './types';

export default function App() {
  const [pagina, setPagina] = useState<Pagina>('inicio');
  const [reservas, setReservas] = useState<Reserva[]>(reservasIniciales);
  const [espacioSel, setEspacioSel] = useState<EspacioId>('benito');
  const [fechaVista, setFechaVista] = useState(hoyISO());
  const [menu, setMenu] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const temporizador = useRef<number>();

  const avisar = (m: string) => {
    setToast(m);
    window.clearTimeout(temporizador.current);
    temporizador.current = window.setTimeout(() => setToast(null), 3500);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pagina]);

  const irSolicitar = (id: EspacioId) => {
    setEspacioSel(id);
    setPagina('solicitar');
  };

  const crear = (r: Reserva) => {
    setReservas((l) => [...l, r]);
    setFechaVista(r.fecha);
    setPagina('disponibilidad');
    avisar(`Solicitud enviada: “${r.titulo}”. Te avisaremos por correo cuando sea revisada.`);
  };

  const decidir = (id: string, estado: EstadoReserva) => {
    setReservas((l) => l.map((r) => (r.id === id ? { ...r, estado } : r)));
    const r = reservas.find((x) => x.id === id);
    if (r) avisar(`${estado === 'aprobada' ? 'Aprobada' : 'Rechazada'}: “${r.titulo}” en ${espacioPorId(r.espacioId).corto}.`);
  };

  const pendientes = reservas.filter((r) => r.estado === 'pendiente').length;

  return (
    <div className="flex min-h-screen flex-col">
      <Topbar onMenu={() => setMenu((v) => !v)} pendientes={pendientes} />
      <div className="flex flex-1">
        <Sidebar pagina={pagina} onNavegar={setPagina} abierto={menu} onCerrar={() => setMenu(false)} />
        <main className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-12 xl:px-16">
          <div className="mx-auto max-w-7xl">
            {pagina === 'inicio' && (
              <Inicio
                reservas={reservas}
                espacioSel={espacioSel}
                onElegir={setEspacioSel}
                onSolicitar={irSolicitar}
                onVerDisponibilidad={() => setPagina('disponibilidad')}
              />
            )}
            {pagina === 'disponibilidad' && (
              <Disponibilidad reservas={reservas} fecha={fechaVista} onFecha={setFechaVista} onSolicitar={irSolicitar} />
            )}
            {pagina === 'solicitar' && (
              <Solicitar reservas={reservas} espacioId={espacioSel} onCambiarEspacio={setEspacioSel} onCrear={crear} />
            )}
            {pagina === 'admin' && <Admin reservas={reservas} onDecidir={decidir} />}
          </div>
          <footer className="mx-auto mt-16 max-w-7xl border-t border-lasalle-line pt-6 text-center text-xs text-slate-400">
            Prototipo · Parmenia Open Challenge 2026 · Universidad La Salle
          </footer>
        </main>
      </div>
      <Toast mensaje={toast} />
    </div>
  );
}
