import { AlertTriangle, Check, ClipboardList, Gauge, X } from 'lucide-react';
import { Encabezado, Pastilla, TituloSeccion } from '../components/ui';
import { ESPACIOS, espacioPorId } from '../data';
import { aMinutos, fechaCorta, hoyISO } from '../lib/fechas';
import { REGLAS, cruces, porHora } from '../lib/reglas';
import type { EstadoReserva, Reserva } from '../types';

interface Props {
  reservas: Reserva[];
  onDecidir: (id: string, estado: EstadoReserva) => void;
}

export default function Admin({ reservas, onDecidir }: Props) {
  const hoy = hoyISO();
  const pendientes = reservas.filter((r) => r.estado === 'pendiente').sort(porHora);
  const aprobadasHoy = reservas.filter((r) => r.estado === 'aprobada' && r.fecha === hoy);
  const horasDisp = ((REGLAS.cierreMin - REGLAS.aperturaMin) / 60) * ESPACIOS.length;
  const horasUsadas = aprobadasHoy.reduce((s, r) => s + (aMinutos(r.fin) - aMinutos(r.inicio)) / 60, 0);
  const ocupacion = Math.round((horasUsadas / horasDisp) * 100);
  const historial = reservas.filter((r) => r.estado !== 'pendiente').sort(porHora).slice(-6).reverse();

  const kpis = [
    { titulo: 'Solicitudes pendientes', valor: pendientes.length, icono: ClipboardList, color: 'bg-rosa-bg text-rosa-text' },
    { titulo: 'Eventos aprobados hoy', valor: aprobadasHoy.length, icono: Check, color: 'bg-verde-bg text-verde-text' },
    { titulo: 'Ocupación de hoy', valor: `${ocupacion}%`, icono: Gauge, color: 'bg-celeste-bg text-lasalle-navy' },
  ];

  return (
    <div className="animar-entrada">
      <Encabezado titulo="Panel del administrador" subtitulo="Aprueba o rechaza solicitudes. El sistema bloquea las que generan cruces." />

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {kpis.map(({ titulo, valor, icono: Icono, color }) => (
          <div key={titulo} className="card flex items-center gap-4 p-5">
            <div className={`grid h-12 w-12 place-items-center rounded-xl ${color}`}>
              <Icono className="h-6 w-6" />
            </div>
            <div>
              <div className="text-2xl font-bold text-lasalle-navy">{valor}</div>
              <div className="text-xs text-slate-500">{titulo}</div>
            </div>
          </div>
        ))}
      </div>

      <TituloSeccion>Solicitudes por revisar</TituloSeccion>
      {pendientes.length === 0 ? (
        <div className="card p-8 text-center text-sm text-slate-500">No hay solicitudes pendientes. 🎉</div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {pendientes.map((r) => {
            const { conAprobadas, conPendientes } = cruces(r, reservas);
            const bloqueada = conAprobadas.length > 0;
            const esp = espacioPorId(r.espacioId);
            return (
              <div key={r.id} className="card flex flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-xs font-medium uppercase tracking-wide text-lasalle-blue">{esp.corto}</div>
                    <div className="mt-0.5 truncate text-base font-bold text-lasalle-navy">{r.titulo}</div>
                    <div className="text-xs text-slate-500">
                      {r.solicitante} · {r.rol}
                    </div>
                  </div>
                  <Pastilla estado={r.estado} />
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  {[
                    ['Fecha', fechaCorta(r.fecha)],
                    ['Horario', `${r.inicio}–${r.fin}`],
                    ['Aforo', `${r.aforo}/${esp.capacidad}`],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-lg bg-fondo py-2">
                      <div className="text-[10px] uppercase text-slate-400">{k}</div>
                      <div className="text-sm font-medium text-tinta">{v}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  <span className="rounded-full bg-lasalle-sky px-2.5 py-1 text-[11px] text-lasalle-navy">{r.tipo}</span>
                  {r.equipamiento.map((e) => (
                    <span key={e} className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] text-slate-600">
                      {e}
                    </span>
                  ))}
                </div>

                {bloqueada && (
                  <div className="mt-3 flex gap-2 rounded-lg bg-rosa-bg/50 p-3 text-xs text-rosa-text">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    Cruce con “{conAprobadas[0].titulo}” ya aprobada. No se puede aprobar.
                  </div>
                )}
                {!bloqueada && conPendientes.length > 0 && (
                  <div className="mt-3 flex gap-2 rounded-lg bg-amber-50 p-3 text-xs text-amber-800">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    Compite con {conPendientes.length} solicitud(es). Al aprobar esta, las otras quedarán bloqueadas.
                  </div>
                )}

                <div className="mt-auto flex gap-2 pt-4">
                  <button className="btn-primary flex-1" disabled={bloqueada} onClick={() => onDecidir(r.id, 'aprobada')}>
                    <Check className="h-4 w-4" /> Aprobar
                  </button>
                  <button
                    className="btn flex-1 border border-rosa-bg bg-white text-rosa-text hover:bg-rosa-bg/30"
                    onClick={() => onDecidir(r.id, 'rechazada')}
                  >
                    <X className="h-4 w-4" /> Rechazar
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <TituloSeccion>Historial reciente</TituloSeccion>
      <div className="card divide-y divide-lasalle-line">
        {historial.map((r) => (
          <div key={r.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3 text-sm">
            <span className="w-16 text-xs text-slate-500">{fechaCorta(r.fecha)}</span>
            <span className="min-w-0 flex-1 truncate font-medium text-lasalle-navy">{r.titulo}</span>
            <span className="text-xs text-slate-500">{espacioPorId(r.espacioId).corto}</span>
            <span className="text-xs text-slate-500">
              {r.inicio}–{r.fin}
            </span>
            <Pastilla estado={r.estado} />
          </div>
        ))}
      </div>
    </div>
  );
}
