import { useState } from 'react';
import Hero from '../sections/Hero.jsx';
import Products from '../sections/Products.jsx';
import Combo from '../sections/Combo.jsx';
import DemoSection from '../sections/DemoSection.jsx';
import Benefits from '../sections/Benefits.jsx';
import HowToBuy from '../sections/HowToBuy.jsx';
import Testimonials from '../sections/Testimonials.jsx';
import Faq from '../sections/Faq.jsx';
import DemoModal from '../components/DemoModal.jsx';
import MobileBuyBar from '../components/MobileBuyBar.jsx';

export default function Home() {
  const [demoId, setDemoId] = useState(null);
  return (
    <>
      <Hero />
      <Products onDemo={setDemoId} />
      <Combo />
      <DemoSection onDemo={setDemoId} />
      <Benefits />
      <HowToBuy />
      <Testimonials />
      <Faq />
      <MobileBuyBar />
      {demoId && <DemoModal productId={demoId} onClose={() => setDemoId(null)} />}
    </>
  );
}
