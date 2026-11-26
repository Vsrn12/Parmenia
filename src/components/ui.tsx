import type { ReactNode } from 'react';
import type { EstadoReserva } from '../types';

export function TituloSeccion({ children, extra }: { children: ReactNode; extra?: ReactNode }) {
  return (
    <div className="mb-5 mt-10 flex items-center gap-4">
      <h2 className="shrink-0 text-base font-bold text-lasalle-navy">{children}</h2>
      <div className="h-px flex-1 border-t border-dashed border-lasalle-navy/40" />
      {extra}
    </div>
  );
}

export function Encabezado({ titulo, subtitulo, accion }: { titulo: string; subtitulo?: string; accion?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold text-lasalle-navy">{titulo}</h1>
        {subtitulo && <p className="mt-1 text-sm text-slate-500">{subtitulo}</p>}
      </div>
      {accion}
    </div>
  );
}

const ESTILO_ESTADO: Record<EstadoReserva, string> = {
  aprobada: 'bg-verde-bg text-verde-text',
  pendiente: 'bg-rosa-bg text-rosa-text',
  rechazada: 'bg-slate-200 text-slate-600',
};
const TEXTO_ESTADO: Record<EstadoReserva, string> = {
  aprobada: 'Aprobada',
  pendiente: 'Pendiente',
  rechazada: 'Rechazada',
};

export function Pastilla({ estado }: { estado: EstadoReserva }) {
  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${ESTILO_ESTADO[estado]}`}>
      {TEXTO_ESTADO[estado]}
    </span>
  );
}

export function PastillaLibre({ libre }: { libre: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
        libre ? 'bg-verde-bg text-verde-text' : 'bg-rosa-bg text-rosa-text'
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${libre ? 'bg-verde-text' : 'bg-rosa-text'} animate-pulse`} />
      {libre ? 'Disponible ahora' : 'Ocupado ahora'}
    </span>
  );
}

/** Barra de progreso al estilo "Desarrollo de carrera" de la intranet. */
export function Barra({ valor, max, etiqueta }: { valor: number; max: number; etiqueta?: string }) {
  const pct = Math.max(0, Math.min(100, (valor / max) * 100));
  return (
    <div>
      <div className="mb-2 flex justify-between text-xs">
        <span className="font-medium text-tinta">{etiqueta}</span>
        <span className="text-slate-500">
          <b className="text-tinta">{valor}</b> / {max}
        </span>
      </div>
      <div className="relative h-2 rounded-full bg-lasalle-line/70">
        <div className="h-2 rounded-full bg-lasalle-blue transition-all duration-500" style={{ width: `${pct}%` }} />
        <div
          className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-lasalle-blue bg-white transition-all duration-500"
          style={{ left: `${pct}%` }}
        />
      </div>
      <div className="mt-1.5 text-right text-[11px] text-lasalle-blue">{Math.round(pct)}% del aforo</div>
    </div>
  );
}

export function Toast({ mensaje }: { mensaje: string | null }) {
  return (
    <div
      className={`fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 transition-all duration-300 ${
        mensaje ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <div className="rounded-xl bg-lasalle-navy px-5 py-3 text-sm text-white shadow-2xl">{mensaje}</div>
    </div>
  );
}
