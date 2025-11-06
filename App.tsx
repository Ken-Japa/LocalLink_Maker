import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import MakerForm from './components/MakerForm';
import CatalogView from './components/CatalogView';
import Header from './components/Header';
import SuccessPage from './components/SuccessPage';
import PlansPage from './components/PlansPage';

function App() {
  return (
    <HashRouter>
      <div className="min-h-screen bg-gray-100 text-gray-800 font-sans">
        <Header />
        <main className="p-4 sm:p-6 md:p-8">
          <Routes>
            <Route path="/" element={<MakerForm />} />
            <Route path="/success" element={<SuccessPage />} />
            <Route path="/plans" element={<PlansPage />} />
            <Route path="/@/:slug" element={<CatalogView />} />
            <Route path="/edit/:token" element={<MakerForm />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
}

export default App;