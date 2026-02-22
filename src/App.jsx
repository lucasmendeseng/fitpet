import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Toaster } from '@/components/ui/toaster';
import HomePage from '@/pages/HomePage';
import UnitsPage from '@/pages/UnitsPage';
import PrecosPage from '@/pages/PrecosPage';
// Note: NutritionPage is technically subsumed by PrecosPage/Nutricao tab, 
// but we keep the route if direct access is needed or for SEO legacy.
// Ideally, we redirect /nutricao to /precos/nutricao

function App() {
  return (
    <div className="min-h-screen bg-white font-sans flex flex-col">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/unidades" element={<UnitsPage />} />
          
          {/* New Pricing Structure */}
          <Route path="/precos" element={<PrecosPage />} />
          <Route path="/precos/:category" element={<PrecosPage />} />

          {/* Legacy Redirects/Support */}
          <Route path="/planos" element={<Navigate to="/precos/reabi" replace />} />
          <Route path="/nutricao" element={<Navigate to="/precos/nutricao" replace />} />
          
        </Routes>
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}

export default App;