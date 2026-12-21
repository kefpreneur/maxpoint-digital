import { useCallback, useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Services } from '@/components/Services';
import { Portfolio } from '@/components/Portfolio';
import { Testimonials } from '@/components/Testimonials';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { useServiceFromHash } from '@/hooks/useServiceFromHash';

export default function App() {
  const [presetService, setPresetService] = useState<string | null>(null);

  const handleServiceParam = useCallback((service: string) => {
    setPresetService(service);
  }, []);

  useServiceFromHash(handleServiceParam);

  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Testimonials />
        <Contact presetService={presetService} />
      </main>
      <Footer />
    </div>
  );
}
