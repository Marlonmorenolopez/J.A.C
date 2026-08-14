import React, { useState } from 'react';
import { ModernIcon } from './ModernIcon';
import { createPortal } from 'react-dom';
import { PQRS } from '../types';
import {
  ClipboardList,
  Search,
  PlusCircle,
  Clock,
  CheckCircle2,
  ScrollText,
  X,
  Sparkles,
  Send
} from 'lucide-react';

interface PqrsSectionProps {
  pqrsList: PQRS[];
  onCreatePqrs: (data: Omit<PQRS, 'id' | 'radicateCode' | 'status' | 'createdAt' | 'updatedAt'>) => PQRS;
}

export const PqrsSection: React.FC<PqrsSectionProps> = ({
  pqrsList,
  onCreatePqrs
}) => {
  const [searchCode, setSearchCode] = useState('');
  const [trackedItem, setTrackedItem] = useState<PQRS | null>(null);
  const [searchError, setSearchError] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newlyCreatedPqrs, setNewlyCreatedPqrs] = useState<PQRS | null>(null);

  const [formData, setFormData] = useState({
    category: 'Petición' as PQRS['category'],
    subject: '',
    description: '',
    applicantName: '',
    applicantEmail: '',
    applicantPhone: '',
    addressOrUnit: ''
  });

  const statuses: PQRS['status'][] = [
    'Recibida',
    'En revisión',
    'En proceso',
    'Respondida',
    'Cerrada'
  ];

  const handleTrackCode = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchError(false);
    const code = searchCode.trim().toUpperCase();
    const match = pqrsList.find((p) => p.radicateCode.toUpperCase() === code);
    if (match) {
      setTrackedItem(match);
    } else {
      setTrackedItem(null);
      setSearchError(true);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const created = onCreatePqrs(formData);
    setNewlyCreatedPqrs(created);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setNewlyCreatedPqrs(null);
    setFormData({
      category: 'Petición',
      subject: '',
      description: '',
      applicantName: '',
      applicantEmail: '',
      applicantPhone: '',
      addressOrUnit: ''
    });
  };

  return (
    <section id="pqrs" className="py-20 relative z-10 border-t border-stone-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">
              Atención Ciudadana
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-100 tracking-tight mt-2">
              Radicación & Consulta de PQRS
            </h2>
            <p className="text-stone-400 text-sm font-light mt-1">
              Envía Peticiones, Quejas, Reclamos o Sugerencias a la Junta de Acción Comunal y realiza seguimiento con tu radicado.
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-400 hover:to-purple-500 text-stone-950 font-semibold text-xs flex items-center gap-2 shadow-lg shadow-purple-500/20 transition-all self-start md:self-auto"
          >
            <ModernIcon icon={PlusCircle} size="sm" withBackground={false} className="w-4 h-4"  />
            <span>Radicar Nueva PQRS</span>
          </button>
        </div>

        {/* Tracking & Search Box */}
        <div className="max-w-3xl mx-auto p-6 rounded-3xl bg-stone-900/60 border border-stone-800 backdrop-blur-xl mb-12 space-y-4">
          <h3 className="font-serif text-lg font-bold text-stone-100 flex items-center gap-2">
            <ModernIcon icon={Search} size="md" withBackground={false} className="w-5 h-5 text-purple-400"  />
            <span>Consultar Estado de un Radicado</span>
          </h3>

          <form onSubmit={handleTrackCode} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="Ingresa tu número de radicado (Ej: PQRS-2026-00482)"
              value={searchCode}
              onChange={(e) => setSearchCode(e.target.value)}
              className="flex-1 px-4 py-3 rounded-2xl bg-stone-950 border border-stone-800 text-stone-100 text-xs font-mono uppercase focus:outline-none focus:border-purple-500"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-2xl bg-purple-500 hover:bg-purple-400 text-stone-950 font-bold text-xs shadow-md transition-all"
            >
              Consultar
            </button>
          </form>

          {searchError && (
            <p className="text-xs text-rose-400 font-light">
              No se encontró ninguna PQRS con el código ingresado. Verifica el número e intenta de nuevo.
            </p>
          )}

          {trackedItem && (
            <div className="pt-4 border-t border-stone-800 space-y-4 text-left animate-fadeIn">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-purple-300 bg-purple-500/20 px-2.5 py-1 rounded-full border border-purple-500/40">
                    {trackedItem.category}
                  </span>
                  <p className="font-mono font-bold text-base text-amber-300 mt-2">{trackedItem.radicateCode}</p>
                </div>
                <span className="text-xs text-stone-400">{trackedItem.createdAt}</span>
              </div>

              <div>
                <p className="font-bold text-stone-200 text-sm">{trackedItem.subject}</p>
                <p className="text-stone-400 text-xs font-light mt-1">{trackedItem.description}</p>
              </div>

              {/* Status Timeline */}
              <div className="pt-2">
                <p className="text-xs font-semibold text-stone-300 mb-3">Línea de Tiempo del Estado:</p>
                <div className="grid grid-cols-5 gap-1 text-center">
                  {statuses.map((st, idx) => {
                    const currentIdx = statuses.indexOf(trackedItem.status);
                    const isPassed = idx <= currentIdx;
                    return (
                      <div key={st} className="space-y-1">
                        <div
                          className={`h-2 rounded-full transition-all ${
                            isPassed ? 'bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.8)]' : 'bg-stone-800'
                          }`}
                        />
                        <p className={`text-[10px] ${isPassed ? 'text-purple-300 font-bold' : 'text-stone-600'}`}>
                          {st}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {trackedItem.response && (
                <div className="p-4 rounded-2xl bg-stone-950 border border-purple-500/30 text-xs text-stone-200 space-y-1">
                  <p className="font-bold text-purple-300">Respuesta Oficial de la JAC:</p>
                  <p className="font-light text-stone-300 leading-relaxed">{trackedItem.response}</p>
                </div>
              )}
            </div>
          )}
        </div>

      </div>

      {/* Modal: Radicar Nueva PQRS */}
      {isModalOpen && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-stone-950/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-stone-900 border border-stone-800 p-6 sm:p-8 shadow-2xl text-left space-y-6">
            
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 p-2 rounded-xl bg-stone-800 text-stone-400 hover:text-stone-100 hover:bg-stone-700"
            >
              <ModernIcon icon={X} size="md" withBackground={false} className="w-5 h-5"  />
            </button>

            {newlyCreatedPqrs ? (
              <div className="p-8 rounded-2xl bg-purple-500/10 border border-purple-500/30 text-center space-y-4">
                <ModernIcon icon={CheckCircle2} size="sm" withBackground={false} className="w-14 h-14 text-purple-400 mx-auto"  />
                <h3 className="font-serif text-2xl font-bold text-stone-100">¡PQRS Radicada Exitosamente!</h3>
                <p className="text-xs text-stone-300">Tu solicitud ha sido guardada bajo el número de radicado:</p>
                <div className="p-3 rounded-xl bg-stone-950 border border-purple-500/40 text-amber-300 font-mono font-bold text-lg tracking-widest inline-block">
                  {newlyCreatedPqrs.radicateCode}
                </div>
                <p className="text-stone-400 text-xs font-light leading-relaxed">
                  Recibirás respuesta en los plazos legales establecidos. Puedes consultar el progreso ingresando este código en cualquier momento.
                </p>
                <button
                  onClick={handleCloseModal}
                  className="px-6 py-2.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-stone-950 font-bold text-xs"
                >
                  Aceptar y Cerrar
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="space-y-1 border-b border-stone-800 pb-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold">
                    <ModernIcon icon={Sparkles} size="sm" withBackground={false} className="w-3.5 h-3.5"  />
                    <span>Portal Ciudadano Engativá</span>
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-stone-100">Radicar PQRS</h2>
                  <p className="text-stone-400 text-xs">Completa los campos para generar tu radicado oficial.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">Tipo de Solicitud *</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-purple-500"
                    >
                      <option value="Petición">Petición</option>
                      <option value="Queja">Queja</option>
                      <option value="Reclamo">Reclamo</option>
                      <option value="Sugerencia">Sugerencia</option>
                      <option value="Mantenimiento">Mantenimiento</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">Asunto Principal *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej: Mantenimiento de canecas en el parque"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">Descripción Detallada *</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Explica detalladamente la situación o sugerencia..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">Nombre Completo *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej: María Fernanda Gómez"
                      value={formData.applicantName}
                      onChange={(e) => setFormData({ ...formData, applicantName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">Dirección / Casa *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej: Calle 78 #111-34"
                      value={formData.addressOrUnit}
                      onChange={(e) => setFormData({ ...formData, addressOrUnit: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">Correo Electrónico *</label>
                    <input
                      type="email"
                      required
                      placeholder="correo@ejemplo.com"
                      value={formData.applicantEmail}
                      onChange={(e) => setFormData({ ...formData, applicantEmail: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">Teléfono Celular *</label>
                    <input
                      type="text"
                      required
                      placeholder="+57 300 000 0000"
                      value={formData.applicantPhone}
                      onChange={(e) => setFormData({ ...formData, applicantPhone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>

                <div className="pt-4 flex justify-end gap-3 border-t border-stone-800">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="px-4 py-2.5 rounded-xl bg-stone-800 text-stone-300 text-xs font-semibold"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-stone-950 font-bold text-xs shadow-lg shadow-purple-500/20 flex items-center gap-2"
                  >
                    <ModernIcon icon={Send} size="sm" withBackground={false} className="w-3.5 h-3.5"  />
                    <span>Generar Radicado</span>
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
