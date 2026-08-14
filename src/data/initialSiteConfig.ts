import { SiteConfig } from '../types';

export const INITIAL_SITE_CONFIG: SiteConfig = {
  home: {
    heroTitle: 'Junta de Acción Comunal Villas de Granada',
    heroSubtitle: 'Portal Oficial Comunitario de la Localidad de Engativá, Bogotá D.C. Trabajos por el bienestar, la seguridad y el progreso de nuestro barrio.',
    heroBadge: 'Junta de Acción Comunal Engativá • Portal Oficial 2026',
    bannerImage: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1200&q=80',
    lema: 'Comunidad, Unidad y Fe',
    statsHabitantes: '12.500+',
    statsAnios: '35+',
    statsFamilias: '3.200+'
  },
  about: {
    title: 'Nuestra Historia y Organización',
    subtitle: 'Conoce la estructura institucional, personería jurídica y estatutos que rigen a la Junta de Acción Comunal de Villas de Granada en Engativá.',
    mision: 'Promover el desarrollo integral, la convivencia ciudadana, la seguridad comunitaria y el cuidado del medio ambiente y espacio público de Villas de Granada mediante una gestión participativa, ética y transparente.',
    vision: 'Consolidar a Villas de Granada como el barrio modelo en seguridad, integración vecinal, desarrollo económico local y gestión ambiental participativa en la localidad de Engativá para el año 2030.',
    leyJac: 'Ley 2166 de 2021 y Estatutos de la Comuna Engativá',
    personeriaJuridica: 'Personería Jurídica No. 0482 de la Alcaldía Mayor de Bogotá D.C.',
    bannerImage: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
    directivaMembers: [
      {
        id: 'dir-1',
        name: 'Dra. María Elena Velásquez',
        role: 'Presidenta Junta de Acción Comunal',
        email: 'presidencia@villasdegranada.org',
        phone: '+57 310 222 3344',
        photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
        bio: 'Líder comunitaria con más de 12 años de trayectoria en gestión de proyectos urbanos y seguridad en Engativá.'
      },
      {
        id: 'dir-2',
        name: 'Ing. Carlos Alberto Mendoza',
        role: 'Vicepresidente & Delegado Asojuntas',
        email: 'vicepresidencia@villasdegranada.org',
        phone: '+57 315 888 9900',
        photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
        bio: 'Especialista en infraestructura física y enlace directo con la Alcaldía Local de Engativá.'
      },
      {
        id: 'dir-3',
        name: 'Lic. Claudia Patricia Gómez',
        role: 'Secretaria General',
        email: 'secretaria@villasdegranada.org',
        phone: '+57 312 444 5566',
        photoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
        bio: 'Encargada de la custodia del libro de afiliados, archivo documental y atención al residente.'
      },
      {
        id: 'dir-4',
        name: 'Don Roberto Restrepo',
        role: 'Tesorero General',
        email: 'tesoreria@villasdegranada.org',
        phone: '+57 318 777 1122',
        photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
        bio: 'Administrador contable a cargo de la custodia del patrimonio comunal y recaudos del Salón.'
      }
    ]
  },
  services: {
    title: 'Servicios Comunales & Salón de Eventos',
    subtitle: 'Accede a la reserva del salón comunal, trámites de la junta, solicitudes PQRS y atención ciudadana.',
    salonAddress: 'Calle 78 #111-51, Villas de Granada, Bogotá D.C.',
    salonCapacity: 'Hasta 120 personas sentadas / 180 de pie',
    salonHourlyRate: '$35.000 COP / hora (Residentes Afiliados)',
    salonDeposit: '$100.000 COP (Depósito reembolsable de aseo y garantía)',
    salonRules: [
      'Horario máximo de eventos musicales o sonido: Hasta las 11:30 P.M.',
      'Prohibido el uso de pólvora o elementos pirotécnicos dentro o fuera del salón.',
      'Aforo estricto de máximo 120 invitados para garantizar la evacuación de emergencia.',
      'Entregar el salón en perfectas condiciones de aseo e inventario físico.'
    ],
    quickServices: [
      {
        id: 'qs-1',
        title: 'Reserva de Salón Comunal',
        category: 'Instalaciones',
        description: 'Solicita el alquiler del salón comunal para eventos familiares, asambleas o capacitaciones.',
        link: '/servicios/reserva',
        iconName: 'Calendar',
        badge: 'Popular'
      },
      {
        id: 'qs-2',
        title: 'Certificado de Residencia',
        category: 'Trámites JAC',
        description: 'Expedición oficial de constancia de residencia firmado por el Secretario y Presidente.',
        link: '/contacto',
        iconName: 'FileText'
      },
      {
        id: 'qs-3',
        title: 'Radicación de PQRS',
        category: 'Peticiones',
        description: 'Radica peticiones, quejas, reclamos y sugerencias con número de seguimiento.',
        link: '/servicios/pqrs',
        iconName: 'MessageSquare'
      },
      {
        id: 'qs-4',
        title: 'Directorio de Comercio Vecinal',
        category: 'Economía Local',
        description: 'Inscribe tu negocio o busca servicios locales en el catálogo del barrio.',
        link: '/comercios',
        iconName: 'Store',
        badge: 'Verificado'
      }
    ]
  },
  contact: {
    title: 'Contacto & Atención a la Comunidad',
    subtitle: 'Ponte en contacto con la mesa directiva de la Junta de Acción Comunal de Villas de Granada.',
    address: 'Calle 78 #111-51, Localidad Engativá, Bogotá D.C., Colombia',
    phone: '+57 601 800 9000',
    email: 'jac@villasdegranada.org',
    schedule: 'Martes y Jueves: 4:00 PM - 7:00 PM | Sábados: 9:00 AM - 12:00 PM',
    emergencyPhone: 'CAI Villas de Granada: 123 / +57 601 435 1212',
    whatsappNumber: '+57 310 800 9000',
    facebookUrl: 'https://facebook.com/JACVillasDeGranada',
    tiktokUrl: 'https://tiktok.com/@jacvillasdegranada',
    instagramUrl: 'https://instagram.com/jacvillasdegranada',
    youtubeUrl: 'https://youtube.com/@JACVillasDeGranada'
  },
  location: {
    title: '¿Dónde Estamos? • Salón Comunal',
    subtitle: 'Visítanos en el corazón de Villas de Granada en la localidad de Engativá, Bogotá, Colombia.',
    address: 'Cl. 78 #111-51, Engativá, Bogotá, D.C., Colombia',
    googleMapsEmbedUrl: 'https://maps.google.com/maps?q=4.7185,-74.1205&z=16&output=embed',
    googleMapsUrl: 'https://maps.app.goo.gl/4y32mAMsDW9ENLHk8',
    coordinates: '4.7185° N, 74.1205° W (Bogotá)',
    limitsNorth: 'Calle 80 (Portal de la 80 / Autopista Medellín)',
    limitsSouth: 'Calle 72 / Humedal Jaboque',
    limitsEast: 'Carrera 110 / Barrio Garcés Navas',
    limitsWest: 'Carrera 114 / Río Bogotá',
    sitpRoutes: [
      'Alimentador TransMilenio 1-1 y 1-2 desde Portal de la 80',
      'Rutas SITP C101, T21, 14, 201B por la Calle 80 y Carrera 112',
      'Rutas directas por Av. Ciudad de Cali'
    ]
  }
};
