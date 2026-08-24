import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LcsLayout } from './lcstubos_components/LcsLayout';
import { LcsHomePage } from './lcstubos_pages/LcsHomePage';
import { LcsProdutosPage } from './lcstubos_pages/LcsProdutosPage';
import { LcsSobrePage } from './lcstubos_pages/LcsSobrePage';
import { LcsContatoPage } from './lcstubos_pages/LcsContatoPage';
import { LcsServicosPage } from './lcstubos_pages/LcsServicosPage';
import { LcsBlogPage } from './lcstubos_pages/LcsBlogPage';
import { LcsBlogPostGuiaAcoPage } from './lcstubos_pages/LcsBlogPostGuiaAcoPage';
import { LcsBlogPostCorteLaserPlasmaPage } from './lcstubos_pages/LcsBlogPostCorteLaserPlasmaPage';
import { LcsBlogPostProtecaoAcoPage } from './lcstubos_pages/LcsBlogPostProtecaoAcoPage';
import { LcsNotFoundPage } from './lcstubos_pages/LcsNotFoundPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    } else {
      const el = document.getElementById(hash.substring(1));
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [pathname, hash]);
  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <LcsLayout>
        <Routes>
          <Route path="/" element={<LcsHomePage />} />
          <Route path="/Produtos" element={<LcsProdutosPage />} />
          <Route path="/Sobre" element={<LcsSobrePage />} />
          <Route path="/Contato" element={<LcsContatoPage />} />
          <Route path="/Servicos" element={<LcsServicosPage />} />
          <Route path="/Blog" element={<LcsBlogPage />} />
          <Route path="/BlogPostGuiaAco" element={<LcsBlogPostGuiaAcoPage />} />
          <Route path="/BlogPostCorteLaserPlasma" element={<LcsBlogPostCorteLaserPlasmaPage />} />
          <Route path="/BlogPostProtecaoAco" element={<LcsBlogPostProtecaoAcoPage />} />
          <Route path="*" element={<LcsNotFoundPage />} />
        </Routes>
      </LcsLayout>
    </BrowserRouter>
  );
}

export default App;
