import { lazy, Suspense } from "react";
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
import OnVisible from "./components/OnVisible";

// The demo is code-split and only mounted when a visitor scrolls near it.
const Demo = lazy(() => import("./components/Demo"));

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
        <OnVisible id="demo-anchor" minHeight={760}>
          <Suspense fallback={null}>
            <Demo />
          </Suspense>
        </OnVisible>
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
