import React, { useState } from 'react';
import Header from './components/Header';
import Home from './components/Home';
import ServicePage from './components/ServicePage';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');

  const navigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans overflow-x-hidden">
      <Header onNavigate={navigate} />
      <main className="flex-grow">
        {currentPage === 'home' && <Home />}
        {['vitrine', 'ecommerce', 'fb_page', 'fb_ads', 'google_ads'].includes(currentPage) && (
          <ServicePage type={currentPage} onNavigate={navigate} />
        )}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
};

export default App;