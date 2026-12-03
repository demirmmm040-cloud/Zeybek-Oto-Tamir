/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {ServicesSection} from './components/ServicesSection';
import {WhyUsSection} from './components/WhyUsSection';
import {MasterCraftSection} from './components/MasterCraftSection';
import {TestimonialsSection} from './components/TestimonialsSection';
import {GallerySection} from './components/GallerySection';
import {CtaSection} from './components/CtaSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {MobileWhatsAppButton} from './components/MobileWhatsAppButton';

export default function App() {
  const [selectedService, setSelectedService] = useState('');

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const contactEl = document.getElementById('iletisim');
    if (contactEl) {
      contactEl.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F3] text-[#101113]">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <ServicesSection onSelectService={handleSelectService} />
        <WhyUsSection />
        <MasterCraftSection />
        <TestimonialsSection />
        <GallerySection />
        <CtaSection />
        <ContactSection
          selectedService={selectedService}
          onClearSelectedService={() => setSelectedService('')}
        />
      </main>

      <Footer />
      <MobileWhatsAppButton />
    </div>
  );
}
