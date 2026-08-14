import React from 'react';
import { SalonReservation } from '../types';
import { SalonReservationSection } from '../components/SalonReservation';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface SalonReservationPageProps {
  existingReservations: SalonReservation[];
  onRequestBooking: (
    bookingData: Omit<SalonReservation, 'id' | 'radicateCode' | 'createdAt' | 'status'>
  ) => SalonReservation;
}

export const SalonReservationPage: React.FC<SalonReservationPageProps> = ({
  existingReservations,
  onRequestBooking,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6 text-left">
      
      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: 'Servicios', path: '/servicios' },
          { label: 'Reserva de Salón Comunal' }
        ]}
      />

      {/* Salon Reservation Component */}
      <SalonReservationSection
        existingReservations={existingReservations}
        onRequestBooking={onRequestBooking}
      />

    </div>
  );
};
