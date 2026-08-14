import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SalonReservation } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ModernIcon } from '../components/ModernIcon';
import { CalendarCheck as CalendarIcon, Clock, CheckCircle, AlertCircle, XCircle, ArrowRight, Info } from 'lucide-react';

interface SalonCalendarPageProps {
  existingReservations: SalonReservation[];
}

export const SalonCalendarPage: React.FC<SalonCalendarPageProps> = ({ existingReservations }) => {
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );

  const timeSlots = [
    { label: 'Mañana (08:00 AM - 12:00 PM)', code: '08:00 - 12:00' },
    { label: 'Tarde (01:00 PM - 05:00 PM)', code: '13:00 - 17:00' },
    { label: 'Noche (06:00 PM - 10:00 PM)', code: '18:00 - 22:00' }
  ];

  // Helper to check status of a date slot
  const getSlotStatus = (date: string, timeRange: string) => {
    const res = existingReservations.find(
      (r) => r.date === date && r.timeRange === timeRange
    );
    if (!res) return 'disponible';
    if (res.status === 'aprobada') return 'reservado';
    if (res.status === 'pendiente') return 'pendiente';
    return 'disponible';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 text-left">
      
      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: 'Servicios', path: '/servicios' },
          { label: 'Calendario de Disponibilidad' }
        ]}
      />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
          Ocupación en Tiempo Real
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-stone-100 tracking-tight">
          Calendario del Salón Comunal
        </h1>
        <p className="text-stone-400 text-sm font-light leading-relaxed">
          Consulta la disponibilidad de horarios por fecha para programar tus eventos comunales o familiares.
        </p>
      </div>

      {/* Legend Indicators */}
      <div className="flex flex-wrap items-center justify-center gap-6 p-4 rounded-2xl bg-stone-900/80 border border-stone-800 text-xs font-semibold">
        <div className="flex items-center gap-2 text-emerald-400">
          <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
          <span>🟢 Disponible</span>
        </div>
        <div className="flex items-center gap-2 text-amber-400">
          <span className="w-3 h-3 rounded-full bg-amber-500" />
          <span>🟠 Solicitud Pendiente</span>
        </div>
        <div className="flex items-center gap-2 text-rose-400">
          <span className="w-3 h-3 rounded-full bg-rose-500" />
          <span>🔴 Reservado / Confirmado</span>
        </div>
      </div>

      {/* Date Picker & Slots Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Date Selector Box */}
        <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-stone-900/60 border border-stone-800 backdrop-blur-xl space-y-4">
          <h2 className="font-serif text-xl font-bold text-stone-100 flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-amber-400" />
            <span>Seleccionar Fecha de Consulta</span>
          </h2>

          <div>
            <label className="block text-xs text-stone-400 mb-1">Fecha a consultar:</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-sm font-semibold focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="p-4 rounded-2xl bg-stone-950/80 border border-stone-800 space-y-2 text-xs text-stone-300">
            <p className="font-semibold text-amber-400 flex items-center gap-1.5">
              <ModernIcon icon={Info} size="sm" withBackground={false} className="w-4 h-4"   />
              <span>Condiciones de reserva</span>
            </p>
            <p className="font-light text-stone-400 leading-relaxed">
              Las solicitudes deben radicarse con mínimo 3 días de anticipación. El aforo máximo es de 120 personas y se requiere depósito de garantía reembolsable.
            </p>
          </div>
        </div>

        {/* Schedule Slots Status */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-stone-900/60 border border-stone-800 backdrop-blur-xl space-y-6">
          <div className="border-b border-stone-800 pb-4">
            <h2 className="font-serif text-xl font-bold text-stone-100">
              Disponibilidad para el: <span className="text-amber-400">{selectedDate}</span>
            </h2>
            <p className="text-xs text-stone-400 mt-1 font-light">
              Horarios divididos en tres franjas diarias.
            </p>
          </div>

          <div className="space-y-4">
            {timeSlots.map((slot) => {
              const status = getSlotStatus(selectedDate, slot.code);
              
              return (
                <div
                  key={slot.code}
                  className={`p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
                    status === 'disponible'
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                      : status === 'pendiente'
                      ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                      : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                  }`}
                >
                  <div className="space-y-1">
                    <p className="text-sm font-bold flex items-center gap-2">
                      <ModernIcon icon={Clock} size="sm" withBackground={false} className="w-4 h-4"   />
                      <span>{slot.label}</span>
                    </p>
                    <p className="text-xs opacity-80">
                      Estado: {status === 'disponible' ? 'Disponible para reservar' : status === 'pendiente' ? 'Solicitud en revisión por la junta' : 'Fecha totalmente reservada'}
                    </p>
                  </div>

                  <div>
                    {status === 'disponible' ? (
                      <Link
                        to="/servicios/reserva"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold text-xs transition-colors shadow-md shadow-emerald-500/20"
                      >
                        <span>Reservar</span>
                        <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-3.5 h-3.5"   />
                      </Link>
                    ) : (
                      <span className="inline-block px-3 py-1 rounded-lg bg-stone-950 text-stone-400 text-xs font-semibold">
                        {status === 'pendiente' ? 'Pendiente' : 'Ocupado'}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-stone-800 flex justify-end">
            <Link
              to="/servicios/reserva"
              className="px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20"
            >
              <span>Ir al Formulario de Reserva</span>
              <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-4 h-4"   />
            </Link>
          </div>

        </div>

      </div>

    </div>
  );
};
