import { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import BookingSection from './components/BookingSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  const [selectedServiceIds, setSelectedServiceIds] = useState([]);

  const handleToggleService = useCallback((serviceId) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId],
    );
  }, []);

  const handleClearServices = useCallback(() => {
    setSelectedServiceIds([]);
  }, []);

  return (
    <>
      <Navbar selectedCount={selectedServiceIds.length} />
      <main>
        <Hero />
        <About />
        <Services
          selectedServiceIds={selectedServiceIds}
          onToggleService={handleToggleService}
        />
        <Gallery />
        <BookingSection
          selectedServiceIds={selectedServiceIds}
          onToggleService={handleToggleService}
          onClearServices={handleClearServices}
        />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
