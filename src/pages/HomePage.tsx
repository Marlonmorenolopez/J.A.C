import React from 'react';
import { ModernIcon } from '../components/ModernIcon';
import { Link } from 'react-router-dom';
import { Course, CommunityNews, Comercio, TransparencyDocument, GalleryItem, SiteConfig } from '../types';
import { LogoCoatOfArms } from '../components/LogoCoatOfArms';
import {
  CalendarCheck,
  Store,
  MapPinned,
  ArrowRight,
  Newspaper,
  ScrollText,
  Images,
  ClipboardList,
  ShieldCheck,
  Landmark,
  Sparkles,
  UsersRound,
  Award,
  ChevronDown,
  CheckCircle2
} from 'lucide-react';

interface HomePageProps {
  coursesList: Course[];
  newsList: CommunityNews[];
  comerciosList: Comercio[];
  transparencyDocs: TransparencyDocument[];
  galleryItems: GalleryItem[];
  siteConfig?: SiteConfig;
  onOpenAIConcierge: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  coursesList,
  newsList,
  comerciosList,
  transparencyDocs,
  galleryItems,
  siteConfig,
  onOpenAIConcierge,
}) => {
  // Teasers
  const featuredNews = newsList.slice(0, 3);
  const featuredComercios = comerciosList.filter(c => c.status === 'approved').slice(0, 3);

  const home = siteConfig?.home;
  const heroBadge = home?.heroBadge || 'J.A.C. Villas de Granada • Escudo Oficial';
  const heroTitle = home?.heroTitle || 'Villas de Granada';
  const heroSubtitle = home?.heroSubtitle || 'Una comunidad que construimos entre todos.';
  const heroDescription = home?.lema || 'Bienvenido al portal digital comunitario de Villas de Granada en Bogotá. Accede a la reserva del salón comunal, el directorio comercial de vecinos, radicación de PQRS, noticias y documentos oficiales.';

  const featuredDocs = transparencyDocs.slice(0, 3);
  const featuredGallery = galleryItems.slice(0, 4);

  return (
    <div className="space-y-12 pb-16">
      
            {/* 1. HERO SECTION */}
      <section className="relative pt-24 pb-12 md:pt-32 md:pb-16 overflow-hidden">
        {/* Full background video */}
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover opacity-30"
          >
            <source src="/Video_institucional_Villas_de_Granada.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/80 via-stone-950/60 to-stone-950/90" />
        </div>


        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-4 text-left">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-stone-100 tracking-tight leading-[1.15]">
                {heroTitle}
              </h1>

              {/* Action Buttons Group */}
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/servicios/reserva"
                  className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-semibold text-sm shadow-xl shadow-amber-500/20 hover:shadow-amber-500/30 flex items-center gap-2 transition-all transform hover:-translate-y-0.5"
                >
                  <ModernIcon icon={CalendarCheck} size="sm" withBackground={false} className="w-4 h-4"  />
                  <span>Reservar Salón Comunal</span>
                  <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-4 h-4"  />
                </Link>
                <Link
                  to="/comercios"
                  className="px-6 py-3.5 rounded-2xl bg-stone-900/90 hover:bg-stone-800 text-stone-100 border border-stone-800 hover:border-amber-500/40 font-semibold text-sm flex items-center gap-2 transition-all backdrop-blur-md"
                >
                  <ModernIcon icon={Store} size="sm" withBackground={false} className="w-4 h-4 text-amber-400"  />
                  <span>Directorio Comercial</span>
                </Link>
                <Link
                  to="/ubicacion"
                  className="px-5 py-3.5 rounded-2xl bg-stone-900/50 hover:bg-stone-800/80 text-stone-300 border border-stone-800 font-medium text-sm flex items-center gap-2 transition-all backdrop-blur-md"
                >
                  <ModernIcon icon={MapPinned} size="sm" withBackground={false} className="w-4 h-4 text-emerald-400"  />
                  <span>Cómo Llegar</span>
                </Link>
              </div>

              {/* AI Concierge Teaser */}
              <div className="pt-2">
                <div 
                  onClick={onOpenAIConcierge}
                  className="p-4 rounded-2xl bg-stone-900/60 border border-amber-500/20 hover:border-amber-500/50 transition-all cursor-pointer flex items-center justify-between gap-4 backdrop-blur-xl group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                      <ModernIcon icon={Sparkles} size="sm" withBackground={false} className="w-4 h-4"  />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-stone-200">¿Tienes dudas sobre trámites o eventos?</p>
                      <p className="text-[11px] text-stone-400">Pregunta al Granada AI Concierge sobre disponibilidad, parque, o comercios.</p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-amber-400 underline underline-offset-4 group-hover:text-amber-300">
                    Consultar AI →
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column Glass Visual */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden border border-amber-500/30 bg-stone-950/20 backdrop-blur-sm p-3 shadow-2xl group">
                <div className="relative h-[380px] sm:h-[440px] rounded-2xl overflow-hidden flex flex-col items-center justify-center bg-stone-950/20 p-6 text-center">
                  
                  

                  {/* 3D Floating Coat of Arms */}
                  <div className="relative z-10 my-auto flex flex-col items-center transform group-hover:scale-105 transition-transform duration-700">
                    <LogoCoatOfArms size="2xl" variant="hero-crest" />
                    
                    <div className="mt-4 space-y-1 max-w-xs">
                      <p className="font-serif text-lg font-bold text-amber-300 tracking-wide drop-shadow-md">
                        J.A.C. VILLAS DE GRANADA
                      </p>
                      <p className="text-[11px] text-stone-300 font-light tracking-widest uppercase">
                        Comunidad • Unidad • Fe
                      </p>
                    </div>
                  </div>

                  {/* Top Badge Overlay */}
                  <div className="absolute top-4 left-4 p-2.5 rounded-2xl bg-stone-950/80 backdrop-blur-md border border-stone-800 text-left space-y-0.5 z-20">
                    <p className="text-[10px] text-amber-400 uppercase tracking-wider font-semibold">Engativá, Bogotá</p>
                    <p className="text-[11px] font-bold text-stone-100 flex items-center gap-1">
                      <ModernIcon icon={Landmark} size="sm" withBackground={false} className="w-3.5 h-3.5 text-amber-400"  />
                      <span>Cl. 78 #111-51</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. COMERCIOS DESTACADOS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              Economía Local
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-100 mt-2">
              Comercios Destacados de Vecinos
            </h2>
          </div>
          <Link
            to="/comercios"
            className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            <span>Ver todos los comercios</span>
            <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-4 h-4"  />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredComercios.map((store) => (
            <Link
              key={store.id}
              to={`/comercios/${store.id}`}
              className="group rounded-3xl bg-stone-900/60 border border-stone-800/90 hover:border-emerald-500/40 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between space-y-4 text-left"
            >
              <div>
                <div className="relative h-40 rounded-2xl overflow-hidden mb-3 bg-stone-950">
                  <img
                    src={store.imageUrl}
                    alt={store.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 text-[10px] font-bold text-emerald-300 bg-stone-950/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-emerald-500/30">
                    {store.category}
                  </span>
                </div>
                <h3 className="font-serif text-base font-bold text-stone-100 group-hover:text-emerald-300 transition-colors">
                  {store.name}
                </h3>
                <p className="text-stone-400 text-xs line-clamp-2 font-light mt-1">
                  {store.description}
                </p>
                <p className="text-stone-400 text-xs mt-2 flex items-center gap-1.5">
                  <ModernIcon icon={MapPinned} size="sm" withBackground={false} className="w-3.5 h-3.5 text-amber-400"  />
                  <span className="truncate">{store.address}</span>
                </p>
              </div>
              <div className="pt-2 border-t border-stone-800/80 flex items-center justify-between text-xs font-semibold text-emerald-400">
                <span>Ver información y teléfono</span>
                <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-3.5 h-3.5"  />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. GALERÍA PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-rose-400 bg-rose-500/10 px-3 py-1 rounded-full border border-rose-500/20">
              Memorias Comunitarias
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-100 mt-2">
              Galería de Eventos & Obras
            </h2>
          </div>
          <Link
            to="/galeria"
            className="inline-flex items-center gap-2 text-xs font-bold text-rose-400 hover:text-rose-300 transition-colors"
          >
            <span>Ver galería completa</span>
            <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-4 h-4"  />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {featuredGallery.map((item) => (
            <Link
              key={item.id}
              to="/galeria"
              className="group relative rounded-2xl overflow-hidden border border-stone-800 h-48 bg-stone-950"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-transparent to-transparent opacity-80" />
              <p className="absolute bottom-3 left-3 right-3 text-xs font-bold text-stone-100 truncate text-left">
                {item.title}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. NOTICIAS DESTACADAS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              Boletín Informativo
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-100 mt-2">
              Noticias Destacadas
            </h2>
          </div>
          <Link
            to="/noticias"
            className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors"
          >
            <span>Ver todas las noticias</span>
            <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-4 h-4"  />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredNews.map((item) => (
            <Link
              key={item.id}
              to={`/noticias/${item.id}`}
              className="group rounded-3xl bg-stone-900/60 border border-stone-800/90 hover:border-amber-500/40 overflow-hidden backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between"
            >
              <div>
                <div className="relative h-44 overflow-hidden bg-stone-950">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent" />
                  <span className="absolute top-3 left-3 text-[10px] font-bold text-amber-300 bg-stone-950/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-amber-500/30">
                    {item.category}
                  </span>
                </div>
                <div className="p-5 space-y-2 text-left">
                  <p className="text-[11px] text-stone-400">{item.date} • {item.author}</p>
                  <h3 className="font-serif text-base font-bold text-stone-100 group-hover:text-amber-300 transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-stone-400 text-xs line-clamp-2 font-light">
                    {item.excerpt}
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0 text-left">
                <span className="text-xs font-semibold text-amber-400 flex items-center gap-1">
                  <span>Leer más</span>
                  <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-3.5 h-3.5"  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5.5. CURSOS DEL SALÓN COMUNAL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div className="text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
              Cursos y Actividades
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-100 mt-2">
              Salón Comunal
            </h2>
            <p className="text-stone-400 text-sm font-light mt-2 max-w-2xl">
              Conoce los cursos y talleres disponibles actualmente en nuestra sede. ¡Inscríbete!
            </p>
          </div>
        </div>

        {coursesList.filter(c => c.isActive).length === 0 ? (
          <div className="rounded-3xl border border-stone-800/80 p-12 text-center bg-stone-900/40">
            <ModernIcon icon={Award} size="lg" variant="stone" className="mx-auto opacity-50" />
            <h3 className="font-serif text-lg font-bold text-stone-300 mt-4">Sin cursos activos</h3>
            <p className="text-stone-500 text-xs mt-1">En este momento no hay cursos programados.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coursesList.filter(c => c.isActive).map((course) => (
              <div key={course.id} className="group rounded-3xl bg-stone-900/60 border border-stone-800 flex flex-col text-left hover:border-blue-500/50 transition-colors backdrop-blur-xl overflow-hidden">
                {course.imageUrl && (
                  <div className="relative h-48 overflow-hidden bg-stone-950">
                    <img src={course.imageUrl} alt={course.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-transparent to-transparent" />
                  </div>
                )}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
                      <ModernIcon icon={Award} size="lg" withBackground={false} className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-stone-100 bg-stone-800 border border-stone-700 px-3 py-1 rounded-full">
                      {course.rate}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-stone-100 mb-2">{course.name}</h3>
                  <p className="text-stone-400 text-xs font-light mb-4 flex-grow">{course.description}</p>
                  <div className="space-y-3 pt-4 border-t border-stone-800/60">
                    <div className="flex items-center gap-3 text-stone-300 text-xs">
                      <ModernIcon icon={CalendarCheck} size="sm" withBackground={false} className="w-4 h-4 text-emerald-400" />
                      <span>{course.schedule}</span>
                    </div>
                    <div className="flex items-center gap-3 text-stone-300 text-xs">
                      <ModernIcon icon={Store} size="sm" withBackground={false} className="w-4 h-4 text-amber-400" />
                      <span>Inscripciones: <a href={`https://wa.me/57${course.contactNumber.replace(/\D/g,'').replace(/^57/, '')}`} target="_blank" rel="noreferrer" className="text-stone-100 hover:text-amber-400 transition-colors">{course.contactNumber}</a></span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 8. UBICACIÓN PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-stone-900/60 border border-stone-800/80 p-6 sm:p-8 backdrop-blur-xl grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-7 space-y-4 text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              Sede Institucional
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-100">
              ¿Dónde estamos ubicados?
            </h2>
            <p className="text-stone-300 text-sm font-light">
              Calle 78 #111-51, Engativá, Bogotá. Cerca al Portal de la 80 y la Avenida Ciudad de Cali.
            </p>
            <div className="pt-2">
              <Link
                to="/ubicacion"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs transition-colors shadow-lg shadow-amber-500/20"
              >
                <ModernIcon icon={MapPinned} size="sm" withBackground={false} className="w-4 h-4"  />
                <span>Ver mapa de ubicación y cómo llegar</span>
                <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-4 h-4"  />
              </Link>
            </div>
          </div>
          <div className="md:col-span-5 rounded-2xl overflow-hidden border border-stone-800 h-52 bg-stone-950 relative">
            <iframe
              title="Sede Comunal Preview"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              src="https://maps.google.com/maps?q=4.7185,-74.1205&z=15&output=embed"
            />
          </div>
        </div>
      </section>

      {/* 2. PRESENTACIÓN BREVE (Nuestra Historia) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-stone-900/60 border border-stone-800/80 p-6 sm:p-8 backdrop-blur-xl relative overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-4 text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                Sobre Nuestra Comunidad
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-100">
                Un barrio tradicional con visión de futuro digital
              </h2>
              <p className="text-stone-300 text-sm leading-relaxed font-light">
                Villas de Granada es un sector residencial emblemático de Engativá. Nuestra Junta de Acción Comunal velará siempre por la seguridad, el civismo, el deporte y el bienestar social de todas las familias.
              </p>
              <div className="pt-2">
                <Link
                  to="/nosotros"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs transition-colors shadow-lg shadow-amber-500/20"
                >
                  <span>Conocer nuestra historia</span>
                  <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-4 h-4"  />
                </Link>
              </div>
            </div>
            <div className="md:col-span-4 flex justify-center">
              <div className="p-6 rounded-2xl bg-stone-950/80 border border-stone-800 text-center space-y-2">
                <ModernIcon icon={Award} size="sm" withBackground={false} className="w-10 h-10 text-amber-400 mx-auto"  />
                <h3 className="font-serif text-lg font-bold text-stone-100">JAC Personería Jurídica IDPAC</h3>
                <p className="text-xs text-stone-400 font-light">Trabajando con transparencia por los parques, el salón comunal y la convivencia vecinal.</p>
              </div>
            </div>
          </div>
          {/* Metrics Stats */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-stone-800/80">
            <div className="p-4 rounded-2xl bg-stone-900/40 border border-stone-800/80 backdrop-blur-md text-left">
              <p className="text-2xl sm:text-3xl font-extrabold text-amber-400 font-serif">2,500+</p>
              <p className="text-xs text-stone-400 mt-1 flex items-center gap-1.5">
                <ModernIcon icon={UsersRound} size="sm" withBackground={false} className="w-3.5 h-3.5 text-amber-500"  />
                <span>Residentes Activos</span>
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-stone-900/40 border border-stone-800/80 backdrop-blur-md text-left">
              <p className="text-2xl sm:text-3xl font-extrabold text-stone-100 font-serif">35+</p>
              <p className="text-xs text-stone-400 mt-1 flex items-center gap-1.5">
                <ModernIcon icon={Store} size="sm" withBackground={false} className="w-3.5 h-3.5 text-emerald-400"  />
                <span>Comercios Vecinales</span>
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-stone-900/40 border border-stone-800/80 backdrop-blur-md text-left">
              <p className="text-2xl sm:text-3xl font-extrabold text-stone-100 font-serif">100%</p>
              <p className="text-xs text-stone-400 mt-1 flex items-center gap-1.5">
                <ModernIcon icon={CalendarCheck} size="sm" withBackground={false} className="w-3.5 h-3.5 text-blue-400"  />
                <span>Reservas Digitales</span>
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-stone-900/40 border border-stone-800/80 backdrop-blur-md text-left">
              <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-serif">24/7</p>
              <p className="text-xs text-stone-400 mt-1 flex items-center gap-1.5">
                <ModernIcon icon={ScrollText} size="sm" withBackground={false} className="w-3.5 h-3.5 text-emerald-400"  />
                <span>Consulta PQRS y Documentos</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TRANSPARENCIA PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-stone-900/60 border border-stone-800/80 p-6 sm:p-8 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              Gestión Abierta
            </span>
            <h2 className="font-serif text-2xl font-bold text-stone-100">
              Transparencia Institucional
            </h2>
            <p className="text-stone-400 text-xs max-w-xl font-light">
              Garantizamos el acceso público a las decisiones, informes de tesorería y normatividad interna.
            </p>
          </div>
          <Link
            to="/transparencia"
            className="px-6 py-3 rounded-2xl bg-stone-950 hover:bg-stone-800 text-emerald-400 border border-emerald-500/40 font-bold text-xs flex items-center gap-2 transition-colors whitespace-nowrap shadow-lg"
          >
            <ModernIcon icon={ScrollText} size="sm" withBackground={false} className="w-4 h-4"  />
            <span>Ver Portal de Transparencia</span>
            <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-4 h-4"  />
          </Link>
        </div>
      </section>

      {/* 5. SERVICIOS DESTACADOS (Accesos Directos) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-6 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
            Trámites Digitales
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-100">
            Servicios Comunitarios
          </h2>
          <p className="text-stone-400 text-xs font-light">
            Selecciona el trámite que deseas realizar.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link
            to="/servicios/reserva"
            className="group p-6 rounded-3xl bg-stone-900/60 border border-stone-800 hover:border-amber-500/50 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 text-left space-y-3"
          >
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
              <ModernIcon icon={CalendarCheck} size="lg" withBackground={false} className="w-6 h-6"  />
            </div>
            <h3 className="font-serif text-lg font-bold text-stone-100 group-hover:text-amber-300">Reserva de Salón</h3>
            <p className="text-stone-400 text-xs font-light">Solicita el espacio comunal para cumpleaños, asambleas o reuniones familiares.</p>
            <span className="text-xs font-bold text-amber-400 flex items-center gap-1 pt-2">
              <span>Ir a Reserva</span>
              <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-3.5 h-3.5"  />
            </span>
          </Link>

          <Link
            to="/servicios/calendario"
            className="group p-6 rounded-3xl bg-stone-900/60 border border-stone-800 hover:border-emerald-500/50 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 text-left space-y-3"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
              <ModernIcon icon={CalendarCheck} size="lg" withBackground={false} className="w-6 h-6"  />
            </div>
            <h3 className="font-serif text-lg font-bold text-stone-100 group-hover:text-emerald-300">Calendario</h3>
            <p className="text-stone-400 text-xs font-light">Consulta las fechas disponibles, pendientes y reservadas en tiempo real.</p>
            <span className="text-xs font-bold text-emerald-400 flex items-center gap-1 pt-2">
              <span>Ver Disponibilidad</span>
              <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-3.5 h-3.5"  />
            </span>
          </Link>

          <Link
            to="/servicios/pqrs"
            className="group p-6 rounded-3xl bg-stone-900/60 border border-stone-800 hover:border-blue-500/50 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 text-left space-y-3"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
              <ModernIcon icon={ClipboardList} size="lg" withBackground={false} className="w-6 h-6"  />
            </div>
            <h3 className="font-serif text-lg font-bold text-stone-100 group-hover:text-blue-300">Sistema PQRS</h3>
            <p className="text-stone-400 text-xs font-light">Radica peticiones, quejas, reclamos y sugerencias ante la junta con número de seguimiento.</p>
            <span className="text-xs font-bold text-blue-400 flex items-center gap-1 pt-2">
              <span>Radicar PQRS</span>
              <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-3.5 h-3.5"  />
            </span>
          </Link>

          <Link
            to="/transparencia"
            className="group p-6 rounded-3xl bg-stone-900/60 border border-stone-800 hover:border-purple-500/50 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 text-left space-y-3"
          >
            <div className="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
              <ModernIcon icon={ScrollText} size="lg" withBackground={false} className="w-6 h-6"  />
            </div>
            <h3 className="font-serif text-lg font-bold text-stone-100 group-hover:text-purple-300">Documentos JAC</h3>
            <p className="text-stone-400 text-xs font-light">Descarga actas de asamblea, informes de gestión, estatutos y presupuestos.</p>
            <span className="text-xs font-bold text-purple-400 flex items-center gap-1 pt-2">
              <span>Ver Documentos</span>
              <ModernIcon icon={ArrowRight} size="sm" withBackground={false} className="w-3.5 h-3.5"  />
            </span>
          </Link>
        </div>
      </section>

    </div>
  );
};
export default HomePage;
