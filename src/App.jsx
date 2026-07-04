import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProfessionalVideo from "./components/ProfessionalVideo";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Projects from "./components/Projects";
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingContact from "./components/FloatingContact";

function App() {
  return (
    <div className="min-h-screen bg-ink text-paper font-body selection:bg-gold selection:text-ink">
      <Navbar />
      <Hero />
      <ProfessionalVideo />
      <Marquee />
      <About />
      <Projects />
      <Process />
      <Contact />
      <Footer />
      <FloatingContact />
    </div>
  );
}

export default App;
