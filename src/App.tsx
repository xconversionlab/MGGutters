/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutAndReviewsSection } from './components/AboutAndReviewsSection';
import { EstimateSection } from './components/EstimateSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServiceAreaSection } from './components/ServiceAreaSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>('seamless-gutters');

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <Header />
      <main>
        <Hero />
        <ServicesSection onSelectService={setSelectedServiceId} />
        <WhyChooseUsSection />
        <ServiceAreaSection />
        <AboutAndReviewsSection />
        <EstimateSection
          selectedServiceId={selectedServiceId}
          onSelectService={setSelectedServiceId}
        />
      </main>
      <Footer />
    </div>
  );
}
