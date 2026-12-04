import { BrowserRouter } from "react-router-dom";

import {
  About,
  Contact,
  Experience,
  Hero,
  Highlights,
  HowIWork,
  Navbar,
  Tech,
  Works,
  Education,
  StarsCanvas,
} from "./components";
import Footer from "./components/Footer";

const App = () => {
  return (
    <BrowserRouter>
      <div className="relative z-0 bg-primary">
        {/* Navbar sits outside the hero so it can follow the chosen theme once scrolled */}
        <Navbar />

        {/* The hero and the contact/footer area stay dark in both themes */}
        <div
          data-theme="dark"
          className="bg-primary bg-hero-pattern bg-cover bg-no-repeat bg-center"
        >
          <Hero />
        </div>

        <Highlights />
        <About />
        <Experience />
        <HowIWork />
        <Tech />
        <Works />
        <Education />

        <div data-theme="dark" className="bg-primary text-fg">
          <div className="relative z-0">
            <Contact />
            <StarsCanvas />
          </div>
          <Footer />
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
