import { CalendarDays, CalendarPlus, ChevronDown, Home, ShieldCheck, X } from 'lucide-react';
import estrella from '../assets/iso-logoestrella.svg';
import type { Pagina } from '../types';

const ITEMS: { id: Pagina; texto: string; icono: typeof Home }[] = [
  { id: 'inicio', texto: 'Inicio', icono: Home },
  { id: 'disponibilidad', texto: 'Disponibilidad', icono: CalendarDays },
  { id: 'solicitar', texto: 'Solicitar reserva', icono: CalendarPlus },
  { id: 'admin', texto: 'Panel administrador', icono: ShieldCheck },
];

interface Props {
  pagina: Pagina;
  onNavegar: (p: Pagina) => void;
  abierto: boolean;
  onCerrar: () => void;
}

function Contenido({ pagina, onNavegar }: Pick<Props, 'pagina' | 'onNavegar'>) {
  return (
    <nav className="p-2">
      <div className="mb-1 flex items-center gap-3 rounded-lg bg-lasalle-sky px-3 py-2.5 text-sm font-medium text-lasalle-blue">
        <img src={estrella} alt="" className="h-5 w-5" draggable={false} />
        Espacios
        <ChevronDown className="ml-auto h-4 w-4" />
      </div>
      <ul className="space-y-0.5">
        {ITEMS.map(({ id, texto, icono: Icono }) => {
          const activo = pagina === id;
          return (
            <li key={id}>
              <button
                onClick={() => onNavegar(id)}
                className={`flex w-full items-center gap-3 rounded-lg py-2.5 pl-8 pr-3 text-left text-[13px] transition ${
                  activo ? 'bg-lasalle-sky/70 font-medium text-lasalle-blue' : 'text-tinta hover:bg-slate-50'
                }`}
              >
                <Icono className={`h-5 w-5 ${activo ? 'text-lasalle-blue' : 'text-lasalle-navy'}`} strokeWidth={1.5} />
                {texto}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default function Sidebar({ pagina, onNavegar, abierto, onCerrar }: Props) {
  return (
    <>
      {/* Escritorio */}
      <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-60 shrink-0 overflow-y-auto border-r border-lasalle-line bg-white lg:block">
        <Contenido pagina={pagina} onNavegar={onNavegar} />
      </aside>

      {/* Móvil / tablet: cajón deslizable */}
      <div
        className={`fixed inset-0 z-50 bg-lasalle-navy/40 backdrop-blur-[2px] transition-opacity lg:hidden ${
          abierto ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onCerrar}
      />
      <aside
        className={`fixed left-0 top-0 z-50 h-full w-72 bg-white shadow-2xl transition-transform duration-300 lg:hidden ${
          abierto ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between bg-lasalle-navy px-4 text-white">
          <span className="font-bold">Menú</span>
          <button onClick={onCerrar} className="rounded-lg p-2 hover:bg-white/10" aria-label="Cerrar menú">
            <X className="h-5 w-5" />
          </button>
        </div>
        <Contenido
          pagina={pagina}
          onNavegar={(p) => {
            onNavegar(p);
            onCerrar();
          }}
        />
      </aside>
    </>
  );
}
