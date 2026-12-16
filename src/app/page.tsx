import Header from "../components/Header";
import Hero from "../components/Hero";
import Clients from "../components/Clients";
import About from "../components/About";
import Services from "../components/Services";
import Process from "../components/Process";
import Work from "../components/Work";
import Experience from "../components/Experience";
import Skills from "../components/Skills";
import Cta from "../components/Cta";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Effects from "../components/Effects";

export default function Home() {
  return (
    <>
      <div id="top" />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Clients />
        <About />
        <Services />
        <Process />
        <Work />
        <Experience />
        <Skills />
        <Cta />
        <Contact />
      </main>
      <Footer />
      <Effects />
    </>
  );
}
