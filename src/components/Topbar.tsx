import { Bell, ChevronDown, Menu } from 'lucide-react';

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

      <div className="flex items-center gap-2 select-none">
        <div className="grid h-9 w-9 place-items-center rounded-md bg-white text-lg font-bold text-lasalle-navy">LS</div>
        <div className="leading-none">
          <div className="text-xl font-bold tracking-tight">LaSalle</div>
          <div className="text-[13px] font-light tracking-wide text-white/90">Universidad</div>
        </div>
      </div>

      <span className="ml-3 hidden rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-sky-100 md:inline">
        Reserva de Espacios
      </span>

      <div className="ml-auto flex items-center gap-3 sm:gap-5">
        <button className="relative grid h-8 w-8 place-items-center rounded-full bg-lasalle-blue" aria-label="Notificaciones">
          <Bell className="h-4 w-4" fill="currentColor" />
          {pendientes > 0 && (
            <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-rosa-bg px-1 text-[10px] font-bold text-rosa-text">
              {pendientes}
            </span>
          )}
        </button>
        <div className="hidden text-right leading-tight sm:block">
          <div className="text-[13px] font-medium uppercase">Piero Adrian Delgado Chipana</div>
          <div className="text-xs text-white/80">pdelgadoc@ulasalle.edu.pe</div>
        </div>
        <div className="grid h-9 w-9 place-items-center rounded-full bg-white text-sm font-bold text-lasalle-navy ring-2 ring-white/40">
          PD
        </div>
        <ChevronDown className="hidden h-4 w-4 text-sky-300 sm:block" />
      </div>
    </header>
  );
}
