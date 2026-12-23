import { useState } from "react";
import BackendPicker from "./components/BackendPicker";
import Footer from "./components/Footer";
import SiteHeader from "./components/SiteHeader";
import AgentSection from "./sections/AgentSection";
import GetStartedSection from "./sections/GetStartedSection";
import HeroSection from "./sections/HeroSection";
import ProductStorySection from "./sections/ProductStorySection";
import { backends, type Backend } from "./shared/backends";

const App = () => {
  const [backend, setBackend] = useState<Backend>("Spark Connect");
  const selectBackend = (name: Backend): void => {
    setBackend(name);
  };
  return (
    <div className="site-shell">
      <SiteHeader />
      <main id="top">
        <HeroSection />
        <section className="connection" aria-label="Supported backends">
          <div>
            <p className="section-kicker">Connect with</p>
            <BackendPicker backend={backend} onSelect={selectBackend} />
          </div>
          <p aria-live="polite">{backends[backend].description}</p>
          <a href="#start">Get IceGraph ↓</a>
        </section>
        <ProductStorySection />
        <AgentSection />
        <GetStartedSection backend={backend} onSelect={selectBackend} />
      </main>
      <Footer />
    </div>
  );
};
export default App;
