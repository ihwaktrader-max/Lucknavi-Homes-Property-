import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import PropertyGrid from './components/PropertyGrid';
import Services from './components/Services';
import Footer from './components/Footer';
import AIConsultant from './components/AIConsultant';
import PropertyAdmin from './components/PropertyAdmin';

export default function App() {
  return (
    <div className="min-h-screen bg-editorial-paper text-editorial-ink">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <PropertyGrid />
        <Services />
      </main>
      <Footer />
      <AIConsultant />
      <PropertyAdmin />
    </div>
  );
}
