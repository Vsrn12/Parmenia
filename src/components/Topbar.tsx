import { Bell, ChevronDown, Menu } from 'lucide-react';
import logoUls from '../assets/logo-uls.svg';

export default function Topbar({ onMenu, pendientes }: { onMenu: () => void; pendientes: number }) {
  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-3 bg-lasalle-navy px-4 text-white shadow-md sm:px-6">
      <button
        onClick={onMenu}
        className="rounded-lg p-2 text-sky-300 transition hover:bg-white/10"
        aria-label="Abrir menú"
      >
        <Menu className="h-7 w-7" strokeWidth={2.5} />
      </button>

      {/* El SVG viene en azul marino; se muestra en blanco sobre la barra */}
      <img src={logoUls} alt="Universidad La Salle" className="h-8 w-auto select-none brightness-0 invert sm:h-9" draggable={false} />

      <div className="ml-auto flex items-center gap-3 sm:gap-5">
        <button className="relative grid h-6 w-6 place-items-center rounded-full bg-lasalle-blue" aria-label="Notificaciones">
          <Bell className="h-3 w-3" fill="currentColor" />
          {pendientes > 0 && (
            <span className="absolute -right-1.5 -top-1.5 grid h-3.5 min-w-3.5 place-items-center rounded-full bg-rosa-bg px-0.5 text-[9px] font-bold text-rosa-text">
              {pendientes}
            </span>
          )}
        </button>
        <div className="hidden text-right leading-tight sm:block">
          <div className="text-xs font-medium uppercase">Piero Adrian Delgado Chipana</div>
          <div className="text-[10px] text-white/75">pdelgadoc@ulasalle.edu.pe</div>
        </div>
        <div className="grid h-9 w-9 place-items-center rounded-full bg-white text-sm font-bold text-lasalle-navy ring-2 ring-white/40">
          PD
        </div>
        <ChevronDown className="hidden h-4 w-4 text-sky-300 sm:block" />
      </div>
    </header>
  );
}
