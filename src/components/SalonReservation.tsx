import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { SalonReservation } from '../types';
import { ModernIcon } from './ModernIcon';
import {
  CalendarCheck,
  Clock,
  Landmark,
  CheckCircle2,
  UsersRound,
  X,
  FileCheck,
  Sparkles,
  Info
} from 'lucide-react';

interface SalonReservationProps {
  existingReservations: SalonReservation[];
  onRequestBooking: (bookingData: Omit<SalonReservation, 'id' | 'radicateCode' | 'createdAt' | 'status'>) => SalonReservation;
}

export const SalonReservationSection: React.FC<SalonReservationProps> = ({
  existingReservations,
  onRequestBooking
}) => {
  const [selectedDate, setSelectedDate] = useState<string>('2026-08-25');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<string>('13:00 - 17:00');
  const [lastConfirmedReservation, setLastConfirmedReservation] = useState<SalonReservation | null>(null);

  const [formData, setFormData] = useState({
    applicantName: '',
    applicantPhone: '',
    applicantEmail: '',
    houseOrApartment: '',
    eventType: 'Cumpleaños Infantil',
    attendeesCount: 30,
    notes: ''
  });

  const timeSlots = [
    { range: '08:00 - 12:00', label: 'Jornada Mañana' },
    { range: '13:00 - 17:00', label: 'Jornada Tarde' },
    { range: '18:00 - 22:00', label: 'Jornada Noche' }
  ];

  const getSlotStatus = (date: string, range: string) => {
    const match = existingReservations.find((r) => r.date === date && r.timeRange === range);
    if (!match) return 'disponible';
    if (match.status === 'aprobada') return 'reservado';
    return 'pendiente';
  };

  const handleOpenModal = (slotRange: string) => {
    const status = getSlotStatus(selectedDate, slotRange);
    if (status !== 'disponible') return;
    setSelectedSlot(slotRange);
    setIsModalOpen(true);
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const created = onRequestBooking({
      ...formData,
      date: selectedDate,
      timeRange: selectedSlot
    });
    setLastConfirmedReservation(created);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setLastConfirmedReservation(null);
    setFormData({
      applicantName: '',
      applicantPhone: '',
      applicantEmail: '',
      houseOrApartment: '',
      eventType: 'Cumpleaños Infantil',
      attendeesCount: 30,
      notes: ''
    });
  };

  return (
    <section id="reservas" className="py-20 relative z-10 border-t border-stone-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
            Espacio Comunitario
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-100 tracking-tight">
            Reserva del Salón Comunal
          </h2>
          <p className="text-stone-400 text-sm font-light">
            Consulta la disponibilidad del Salón Comunal (Cl. 78 #111-51) y realiza tu solicitud en tres sencillos pasos.
          </p>
        </div>

        {/* Legend indicators */}
        <div className="flex flex-wrap items-center justify-center gap-6 mb-10 text-xs font-medium">
          <div className="flex items-center gap-2 text-emerald-400 bg-emerald-500/10 px-3.5 py-1.5 rounded-full border border-emerald-500/30">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            <span>🟢 Disponible</span>
          </div>
          <div className="flex items-center gap-2 text-amber-400 bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/30">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span>🟠 Solicitud Pendiente</span>
          </div>
          <div className="flex items-center gap-2 text-rose-400 bg-rose-500/10 px-3.5 py-1.5 rounded-full border border-rose-500/30">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
            <span>🔴 Reservado</span>
          </div>
        </div>

        {/* Interactive Calendar & Slots Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Date Picker */}
          <div className="lg:col-span-5 p-6 rounded-3xl bg-stone-900/60 border border-stone-800 backdrop-blur-xl space-y-4">
            <h3 className="font-serif text-lg font-bold text-stone-100 flex items-center gap-2">
              <ModernIcon icon={CalendarCheck} size="md" withBackground={false} className="w-5 h-5 text-amber-400"   />
              <span>Selecciona una Fecha</span>
            </h3>

            <div>
              <label className="block text-xs text-stone-400 mb-1">Fecha de tu Evento:</label>
              <input
                type="date"
                value={selectedDate}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-stone-950 border border-stone-800 text-stone-100 text-sm font-semibold focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="p-4 rounded-2xl bg-stone-950/60 border border-stone-800 text-xs text-stone-300 space-y-2">
              <p className="font-semibold text-amber-300 flex items-center gap-1.5">
                <ModernIcon icon={Info} size="sm" withBackground={false} className="w-4 h-4 text-amber-400"   />
                <span>Normas de Alquiler</span>
              </p>
              <ul className="space-y-1 text-stone-400 text-[11px] font-light list-disc list-inside">
                <li>Aforo máximo permitido: 80 personas.</li>
                <li>Música moderada hasta las 10:00 p.m.</li>
                <li>Depósito de garantía reembolsable tras inspección de aseo.</li>
              </ul>
            </div>
          </div>

          {/* Right: Time Slots Grid for Selected Date */}
          <div className="lg:col-span-7 p-6 rounded-3xl bg-stone-900/60 border border-stone-800 backdrop-blur-xl space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold text-stone-100 flex items-center gap-2">
                <ModernIcon icon={Clock} size="md" withBackground={false} className="w-5 h-5 text-amber-400"   />
                <span>Jornadas para {selectedDate}</span>
              </h3>
            </div>

            <div className="space-y-4">
              {timeSlots.map((slot) => {
                const status = getSlotStatus(selectedDate, slot.range);

                return (
                  <div
                    key={slot.range}
                    className={`p-5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      status === 'disponible'
                        ? 'bg-emerald-500/05 border-emerald-500/30 hover:border-emerald-400'
                        : status === 'pendiente'
                        ? 'bg-amber-500/05 border-amber-500/30'
                        : 'bg-rose-500/05 border-rose-500/30 opacity-80'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-2.5 h-2.5 rounded-full ${
                            status === 'disponible'
                              ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]'
                              : status === 'pendiente'
                              ? 'bg-amber-400'
                              : 'bg-rose-400'
                          }`}
                        />
                        <span className="font-bold text-sm text-stone-100">{slot.range}</span>
                        <span className="text-xs text-stone-400">({slot.label})</span>
                      </div>

                      <p className="text-xs text-stone-400 font-light">
                        {status === 'disponible' && 'Horario libre para reservación inmediata.'}
                        {status === 'pendiente' && 'Solicitud recibida en proceso de validación por la JAC.'}
                        {status === 'reservado' && 'Fecha y horario ocupado con reserva aprobada.'}
                      </p>
                    </div>

                    <div>
                      {status === 'disponible' ? (
                        <button
                          onClick={() => handleOpenModal(slot.range)}
                          className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs shadow-md shadow-amber-500/20 transition-all"
                        >
                          Solicitar Salón
                        </button>
                      ) : (
                        <span className="inline-block px-4 py-2 rounded-xl bg-stone-950 text-stone-500 text-xs font-medium border border-stone-800">
                          {status === 'pendiente' ? 'Pendiente' : 'Ocupado'}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

      {/* Modal Form: Solicitar Reserva */}
      {isModalOpen && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-stone-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-stone-900 border border-stone-800 p-6 sm:p-8 shadow-2xl text-left space-y-6">
            
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 p-2 rounded-xl bg-stone-800 text-stone-400 hover:text-stone-100 hover:bg-stone-700"
            >
              <ModernIcon icon={X} size="md" withBackground={false} className="w-5 h-5"   />
            </button>

            {lastConfirmedReservation ? (
              <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-4">
                <ModernIcon icon={FileCheck} size="sm" withBackground={false} className="w-14 h-14 text-emerald-400 mx-auto"   />
                <h3 className="font-serif text-2xl font-bold text-stone-100">¡Solicitud de Reserva Radicada!</h3>
                <p className="text-xs text-stone-300">
                  Tu solicitud ha sido registrada bajo el código de radicado:
                </p>
                <div className="p-3 rounded-xl bg-stone-950 border border-emerald-500/40 text-amber-300 font-mono font-bold text-base tracking-widest inline-block">
                  {lastConfirmedReservation.radicateCode}
                </div>
                <p className="text-stone-400 text-xs font-light leading-relaxed">
                  Conserva este código. La mesa directiva de la JAC te contactará al teléfono registrado para la verificación del comprobante de aseo.
                </p>
                <button
                  onClick={handleCloseModal}
                  className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold text-xs"
                >
                  Aceptar y Cerrar
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitBooking} className="space-y-4">
                <div className="space-y-1 border-b border-stone-800 pb-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
                    <ModernIcon icon={Sparkles} size="sm" withBackground={false} className="w-3.5 h-3.5"   />
                    <span>Reserva Salón Comunal</span>
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-stone-100">Formulario de Solicitud</h2>
                  <p className="text-stone-400 text-xs">
                    Fecha: <strong className="text-amber-300">{selectedDate}</strong> | Horario: <strong className="text-amber-300">{selectedSlot}</strong>
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">Nombre Completo *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej: Andrés Felipe Morales"
                      value={formData.applicantName}
                      onChange={(e) => setFormData({ ...formData, applicantName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">Dirección / Casa *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej: Calle 78 #110G-12"
                      value={formData.houseOrApartment}
                      onChange={(e) => setFormData({ ...formData, houseOrApartment: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">Teléfono de Contacto *</label>
                    <input
                      type="text"
                      required
                      placeholder="+57 310 000 0000"
                      value={formData.applicantPhone}
                      onChange={(e) => setFormData({ ...formData, applicantPhone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">Correo Electrónico *</label>
                    <input
                      type="email"
                      required
                      placeholder="correo@ejemplo.com"
                      value={formData.applicantEmail}
                      onChange={(e) => setFormData({ ...formData, applicantEmail: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">Tipo de Evento *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej: Cumpleaños, Asamblea, Primera Comunión"
                      value={formData.eventType}
                      onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">Número de Asistentes *</label>
                    <input
                      type="number"
                      max={80}
                      required
                      value={formData.attendeesCount}
                      onChange={(e) => setFormData({ ...formData, attendeesCount: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="pt-4 flex justify-end gap-3 border-t border-stone-800">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 text-xs font-bold shadow-lg shadow-amber-500/20"
                  >
                    Enviar Solicitud
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>,
        document.body
      )}

    </section>
  );
};
