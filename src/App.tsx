import React, { useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { PageTransition } from './components/PageTransition';
import {
  Course,
  CommunityNews,
  Comercio,
  TransparencyDocument,
  GalleryItem,
  PQRS,
  SalonReservation,
  AuditLog,
  SiteConfig
} from './types';
import { INITIAL_SITE_CONFIG } from './data/initialSiteConfig';
import {
  INITIAL_COURSES,
  INITIAL_NEWS,
  INITIAL_COMERCIOS,
  INITIAL_TRANSPARENCY_DOCS,
  INITIAL_GALLERY,
  INITIAL_PQRS,
  INITIAL_RESERVATIONS,
  INITIAL_AUDIT_LOGS
} from './data/initialCommunityData';

import { BackgroundLayer } from './components/BackgroundLayer';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';

import { AIConciergeModal } from './components/AIConciergeModal';
import { AdminDashboardModal } from './components/AdminDashboardModal';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { NewsPage } from './pages/NewsPage';
import { NewsDetailPage } from './pages/NewsDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { SalonReservationPage } from './pages/SalonReservationPage';
import { SalonCalendarPage } from './pages/SalonCalendarPage';
import { PqrsPage } from './pages/PqrsPage';
import { ComerciosPage } from './pages/ComerciosPage';
import { ComercioDetailPage } from './pages/ComerciosDetailPage';
import { TransparencyPage } from './pages/TransparencyPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { UbicacionPage } from './pages/UbicacionPage';

export default function App() {
  const location = useLocation();
  // Core State
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(INITIAL_SITE_CONFIG);
  const [coursesList, setCoursesList] = useState<Course[]>(INITIAL_COURSES);
  const [newsList, setNewsList] = useState<CommunityNews[]>(INITIAL_NEWS);
  const [comerciosList, setComerciosList] = useState<Comercio[]>(INITIAL_COMERCIOS);
  const [reservationsList, setReservationsList] = useState<SalonReservation[]>(INITIAL_RESERVATIONS);
  const [pqrsList, setPqrsList] = useState<PQRS[]>(INITIAL_PQRS);
  const [transparencyDocs, setTransparencyDocs] = useState<TransparencyDocument[]>(INITIAL_TRANSPARENCY_DOCS);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(INITIAL_GALLERY);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);

  // Modals State
  const [isAIConciergeOpen, setIsAIConciergeOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  // Audit Logs Helper
  const addAuditLog = (
    action: AuditLog['action'],
    module: AuditLog['module'],
    details: string
  ) => {
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleString('es-CO', { dateStyle: 'short', timeStyle: 'short' }),
      user: 'Superusuario / Directivo JAC',
      action,
      module,
      details
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  // --- COURSES HANDLERS ---
  const handleCreateCourse = (courseData: Omit<Course, 'id'>) => {
    const newCourse: Course = {
      ...courseData,
      id: `course-${Date.now()}`
    };
    setCoursesList((prev) => [...prev, newCourse]);
    addAuditLog('Crear', 'Cursos', `Creado nuevo curso "${newCourse.name}"`);
  };

  const handleEditCourse = (updatedCourse: Course) => {
    setCoursesList((prev) =>
      prev.map((c) => (c.id === updatedCourse.id ? updatedCourse : c))
    );
    addAuditLog('Editar', 'Cursos', `Editado curso "${updatedCourse.name}"`);
  };

  const handleDeleteCourse = (id: string) => {
    const item = coursesList.find((c) => c.id === id);
    setCoursesList((prev) => prev.filter((c) => c.id !== id));
    addAuditLog('Eliminar', 'Cursos', `Eliminado curso "${item?.name || id}"`);
  };

  // --- SITE CONFIG HANDLER ---
  const handleUpdateSiteConfig = (section: keyof SiteConfig, data: any) => {
    setSiteConfig((prev) => ({
      ...prev,
      [section]: data
    }));
    addAuditLog('Editar', 'Sitio Web', `Actualizada la sección "${section}" del sitio web`);
  };

  // --- COMERCIOS HANDLERS ---
  const handleRegisterComercio = (
    comercioData: Omit<Comercio, 'id' | 'createdAt' | 'status'>
  ) => {
    const newComercio: Comercio = {
      ...comercioData,
      id: `com-${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0]
    };
    setComerciosList((prev) => [newComercio, ...prev]);
    addAuditLog('Crear', 'Comercios', `Solicitud de registro del comercio "${newComercio.name}"`);
  };

  const handleApproveComercio = (id: string) => {
    setComerciosList((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: 'approved' } : c))
    );
    const item = comerciosList.find((c) => c.id === id);
    addAuditLog('Aprobar', 'Comercios', `Aprobada publicación del comercio "${item?.name || id}"`);
  };

  const handleRejectComercio = (id: string) => {
    setComerciosList((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: 'rejected' } : c))
    );
    const item = comerciosList.find((c) => c.id === id);
    addAuditLog('Rechazar', 'Comercios', `Rechazada solicitud del comercio "${item?.name || id}"`);
  };

  const handleEditComercio = (updatedComercio: Comercio) => {
    setComerciosList((prev) =>
      prev.map((c) => (c.id === updatedComercio.id ? updatedComercio : c))
    );
    addAuditLog('Editar', 'Comercios', `Actualizado comercio "${updatedComercio.name}"`);
  };

  const handleDeleteComercio = (id: string) => {
    const item = comerciosList.find((c) => c.id === id);
    setComerciosList((prev) => prev.filter((c) => c.id !== id));
    addAuditLog('Eliminar', 'Comercios', `Eliminado comercio "${item?.name || id}"`);
  };

  // --- SALON RESERVATIONS HANDLERS ---
  const handleRequestBooking = (
    bookingData: Omit<SalonReservation, 'id' | 'radicateCode' | 'createdAt' | 'status'>
  ): SalonReservation => {
    const radicateCode = `RES-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking: SalonReservation = {
      ...bookingData,
      id: `res-${Date.now()}`,
      radicateCode,
      status: 'pendiente',
      createdAt: new Date().toISOString().split('T')[0]
    };
    setReservationsList((prev) => [newBooking, ...prev]);
    addAuditLog('Crear', 'Reservas', `Radicada solicitud de reserva ${radicateCode} para el ${newBooking.date}`);
    return newBooking;
  };

  const handleApproveReservation = (id: string) => {
    setReservationsList((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'aprobada' } : r))
    );
    const item = reservationsList.find((r) => r.id === id);
    addAuditLog('Aprobar', 'Reservas', `Aprobada solicitud de reserva ${item?.radicateCode || id}`);
  };

  const handleRejectReservation = (id: string) => {
    setReservationsList((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'rechazada' } : r))
    );
    const item = reservationsList.find((r) => r.id === id);
    addAuditLog('Rechazar', 'Reservas', `Rechazada solicitud de reserva ${item?.radicateCode || id}`);
  };

  const handleEditReservation = (updatedRes: SalonReservation) => {
    setReservationsList((prev) =>
      prev.map((r) => (r.id === updatedRes.id ? updatedRes : r))
    );
    addAuditLog('Editar', 'Reservas', `Actualizada reserva ${updatedRes.radicateCode} (${updatedRes.applicantName})`);
  };

  const handleDeleteReservation = (id: string) => {
    const item = reservationsList.find((r) => r.id === id);
    setReservationsList((prev) => prev.filter((r) => r.id !== id));
    addAuditLog('Eliminar', 'Reservas', `Eliminada reserva ${item?.radicateCode || id}`);
  };

  // --- PQRS HANDLERS ---
  const handleCreatePqrs = (
    pqrsData: Omit<PQRS, 'id' | 'radicateCode' | 'status' | 'createdAt' | 'updatedAt'>
  ): PQRS => {
    const radicateCode = `PQRS-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    const nowStr = new Date().toISOString().split('T')[0];
    const newPqrs: PQRS = {
      ...pqrsData,
      id: `pqrs-${Date.now()}`,
      radicateCode,
      status: 'Recibida',
      createdAt: nowStr,
      updatedAt: nowStr
    };
    setPqrsList((prev) => [newPqrs, ...prev]);
    addAuditLog('Crear', 'PQRS', `Radicada nueva PQRS ${radicateCode} por ${newPqrs.applicantName}`);
    return newPqrs;
  };

  const handleRespondPqrs = (id: string, status: PQRS['status'], responseText: string) => {
    const nowStr = new Date().toISOString().split('T')[0];
    setPqrsList((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              status,
              response: responseText,
              updatedAt: nowStr
            }
          : p
      )
    );
    const item = pqrsList.find((p) => p.id === id);
    addAuditLog('Actualizar Estado', 'PQRS', `Actualizado radicado ${item?.radicateCode || id} a estado ${status}`);
  };

  const handleDeletePqrs = (id: string) => {
    const item = pqrsList.find((p) => p.id === id);
    setPqrsList((prev) => prev.filter((p) => p.id !== id));
    addAuditLog('Eliminar', 'PQRS', `Eliminada PQRS ${item?.radicateCode || id}`);
  };

  const handleClearAuditLogs = () => {
    setAuditLogs([]);
  };

  // --- NEWS HANDLERS ---
  const handleCreateNews = (newsData: Omit<CommunityNews, 'id'>) => {
    const newNews: CommunityNews = {
      ...newsData,
      id: `news-${Date.now()}`
    };
    setNewsList((prev) => [newNews, ...prev]);
    addAuditLog('Crear', 'Noticias', `Publicada nueva noticia "${newNews.title}"`);
  };

  const handleEditNews = (updatedNews: CommunityNews) => {
    setNewsList((prev) =>
      prev.map((n) => (n.id === updatedNews.id ? updatedNews : n))
    );
    addAuditLog('Editar', 'Noticias', `Editada noticia "${updatedNews.title}"`);
  };

  const handleDeleteNews = (id: string) => {
    const item = newsList.find((n) => n.id === id);
    setNewsList((prev) => prev.filter((n) => n.id !== id));
    addAuditLog('Eliminar', 'Noticias', `Eliminada noticia "${item?.title || id}"`);
  };

  // --- TRANSPARENCY DOCS HANDLERS ---
  const handleCreateDocument = (docData: Omit<TransparencyDocument, 'id' | 'downloads'>) => {
    const newDoc: TransparencyDocument = {
      ...docData,
      id: `doc-${Date.now()}`,
      downloads: 0
    };
    setTransparencyDocs((prev) => [newDoc, ...prev]);
    addAuditLog('Crear', 'Transparencia', `Publicado nuevo documento "${newDoc.title}"`);
  };

  const handleEditDocument = (updatedDoc: TransparencyDocument) => {
    setTransparencyDocs((prev) =>
      prev.map((d) => (d.id === updatedDoc.id ? updatedDoc : d))
    );
    addAuditLog('Editar', 'Transparencia', `Editado documento "${updatedDoc.title}"`);
  };

  const handleDeleteDocument = (id: string) => {
    const item = transparencyDocs.find((d) => d.id === id);
    setTransparencyDocs((prev) => prev.filter((d) => d.id !== id));
    addAuditLog('Eliminar', 'Transparencia', `Eliminado documento "${item?.title || id}"`);
  };

  // --- GALLERY HANDLERS ---
  const handleCreateGalleryItem = (itemData: Omit<GalleryItem, 'id'>) => {
    const newItem: GalleryItem = {
      ...itemData,
      id: `gal-${Date.now()}`
    };
    setGalleryItems((prev) => [newItem, ...prev]);
    addAuditLog('Crear', 'Galería', `Agregada nueva imagen "${newItem.title}"`);
  };

  const handleEditGalleryItem = (updatedItem: GalleryItem) => {
    setGalleryItems((prev) =>
      prev.map((g) => (g.id === updatedItem.id ? updatedItem : g))
    );
    addAuditLog('Editar', 'Galería', `Editada imagen "${updatedItem.title}"`);
  };

  const handleDeleteGalleryItem = (id: string) => {
    const item = galleryItems.find((g) => g.id === id);
    setGalleryItems((prev) => prev.filter((g) => g.id !== id));
    addAuditLog('Eliminar', 'Galería', `Eliminada imagen "${item?.title || id}"`);
  };

  return (
    <>
      {/* Resets scroll on route transition */}
      <ScrollToTop />

      <div className="min-h-screen bg-stone-950 text-stone-100 font-sans antialiased selection:bg-amber-500 selection:text-stone-950 relative overflow-x-hidden flex flex-col justify-between">
        
        {/* Dynamic Background Layer */}
        <BackgroundLayer />

        {/* Navigation Header */}
        <Navbar
          onOpenAIConcierge={() => setIsAIConciergeOpen(true)}
          onOpenAdminModal={() => setIsAdminModalOpen(true)}
        />

        {/* Main Content View Port */}
        <main className="relative z-10 flex-grow">
          <AnimatePresence mode="wait">
          <Routes location={location}>
            <Route
              path="/"
              element={
                <PageTransition>
                  <HomePage
                  coursesList={coursesList}
                  newsList={newsList}
                  comerciosList={comerciosList}
                  transparencyDocs={transparencyDocs}
                  galleryItems={galleryItems}
                  siteConfig={siteConfig}
                  onOpenAIConcierge={() => setIsAIConciergeOpen(true)}
                />
                </PageTransition>
              }
            />

            <Route path="/nosotros" element={<PageTransition><AboutPage config={siteConfig.about} /></PageTransition>} />

            <Route
              path="/noticias"
              element={
                <PageTransition>
                  <NewsPage
                  coursesList={coursesList}
                  newsList={newsList}
                  onOpenCreateNews={() => setIsAdminModalOpen(true)}
                />
                </PageTransition>
              }
            />

            <Route
              path="/noticias/:id"
              element={<PageTransition><NewsDetailPage newsList={newsList} /></PageTransition>}
            />

            <Route path="/servicios" element={<PageTransition><ServicesPage config={siteConfig.services} /></PageTransition>} />

            <Route
              path="/servicios/reserva"
              element={
                <PageTransition>
                  <SalonReservationPage
                  existingReservations={reservationsList}
                  onRequestBooking={handleRequestBooking}
                />
                </PageTransition>
              }
            />

            <Route
              path="/servicios/calendario"
              element={<PageTransition><SalonCalendarPage existingReservations={reservationsList} /></PageTransition>}
            />

            <Route
              path="/servicios/pqrs"
              element={
                <PageTransition>
                  <PqrsPage pqrsList={pqrsList} onCreatePqrs={handleCreatePqrs} />
                </PageTransition>
              }
            />

            <Route
              path="/comercios"
              element={
                <PageTransition>
                  <ComerciosPage
                  comercios={comerciosList}
                  onRegisterComercio={handleRegisterComercio}
                />
                </PageTransition>
              }
            />

            <Route
              path="/comercios/:id"
              element={<PageTransition><ComercioDetailPage comercios={comerciosList} /></PageTransition>}
            />

            <Route
              path="/transparencia"
              element={<PageTransition><TransparencyPage documents={transparencyDocs} /></PageTransition>}
            />

            <Route
              path="/galeria"
              element={<PageTransition><GalleryPage items={galleryItems} /></PageTransition>}
            />

            <Route path="/contacto" element={<PageTransition><ContactPage config={siteConfig.contact} /></PageTransition>} />

            <Route path="/ubicacion" element={<PageTransition><UbicacionPage config={siteConfig.location} /></PageTransition>} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          </AnimatePresence>
        </main>

        {/* Institutional Footer */}
        <Footer
          onOpenAIConcierge={() => setIsAIConciergeOpen(true)}
          onOpenAdminModal={() => setIsAdminModalOpen(true)}
          contactConfig={siteConfig.contact}
        />

        {/* AI Concierge Assistant Modal */}
        <AIConciergeModal
          isOpen={isAIConciergeOpen}
          onClose={() => setIsAIConciergeOpen(false)}
        />

        {/* Admin Board Panel Modal */}
        <AdminDashboardModal
          isOpen={isAdminModalOpen}
          onClose={() => setIsAdminModalOpen(false)}
          siteConfig={siteConfig}
          onUpdateSiteConfig={handleUpdateSiteConfig}
          comercios={comerciosList}
          onApproveComercio={handleApproveComercio}
          onRejectComercio={handleRejectComercio}
          onEditComercio={handleEditComercio}
          onDeleteComercio={handleDeleteComercio}
          reservations={reservationsList}
          onApproveReservation={handleApproveReservation}
          onRejectReservation={handleRejectReservation}
          onEditReservation={handleEditReservation}
          onDeleteReservation={handleDeleteReservation}
          pqrsList={pqrsList}
          onRespondPqrs={handleRespondPqrs}
          onDeletePqrs={handleDeletePqrs}
          newsList={newsList}
          onCreateNews={handleCreateNews}
          onEditNews={handleEditNews}
          onDeleteNews={handleDeleteNews}
          documents={transparencyDocs}
          onCreateDocument={handleCreateDocument}
          onEditDocument={handleEditDocument}
          onDeleteDocument={handleDeleteDocument}
          galleryItems={galleryItems}
          onCreateGalleryItem={handleCreateGalleryItem}
          onEditGalleryItem={handleEditGalleryItem}
          onDeleteGalleryItem={handleDeleteGalleryItem}
          auditLogs={auditLogs}
          onClearAuditLogs={handleClearAuditLogs}
          coursesList={coursesList}
          onCreateCourse={handleCreateCourse}
          onEditCourse={handleEditCourse}
          onDeleteCourse={handleDeleteCourse}
        />

      </div>
    </>
  );
}
