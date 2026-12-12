import Nav from './components/Nav';
import Hero from './components/Hero';
import MachineScene from './components/MachineScene';
import Capabilities from './components/Capabilities';
import Dashboard from './components/Dashboard';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useSmoothScroll } from './hooks/useSmoothScroll';

function App() {
  useSmoothScroll();

  return (
    <div className="w-full bg-white">
      <Nav />
      <main>
        <Hero />
        <MachineScene />
        <Capabilities />
        <Dashboard />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
