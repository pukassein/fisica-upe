
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import UnidadesPage from './pages/UnidadesPage';
import UnidadDetailPage from './pages/UnidadDetailPage';
import RecursosPage from './pages/RecursosPage';
import ActividadesPage from './pages/ActividadesPage';
import EvaluacionesPage from './pages/EvaluacionesPage';
import Modal from './components/Modal';

const App: React.FC = () => {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const hasSeenModal = sessionStorage.getItem('popupShown');
    if (!hasSeenModal) {
      setShowModal(true);
    }
  }, []);

  const handleCloseModal = () => {
    sessionStorage.setItem('popupShown', 'true');
    setShowModal(false);
  };
  
  return (
    <HashRouter>
       <Modal
        isOpen={showModal}
        onClose={handleCloseModal}
        title="Aviso Importante"
      >
        <p>Este sitio web es una demostración creada como parte de un Trabajo Final Integrador y <strong>no es un portal oficial</strong> de la universidad.</p>
        <p>Algunas funcionalidades pueden estar en desarrollo o ser simuladas con fines de muestra.</p>
      </Modal>
      <div className="flex flex-col min-h-screen font-sans">
        <Header />
        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/unidades" element={<UnidadesPage />} />
            <Route path="/unidades/:unidadId" element={<UnidadDetailPage />} />
            <Route path="/recursos" element={<RecursosPage />} />
            <Route path="/actividades" element={<ActividadesPage />} />
            <Route path="/evaluaciones" element={<EvaluacionesPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;