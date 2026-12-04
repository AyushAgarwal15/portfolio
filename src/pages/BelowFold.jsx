import { lazy, Suspense } from "react";

import {
  About,
  Contact,
  Education,
  Experience,
  HowIWork,
  StarsCanvas,
  Tech,
  Works,
} from "../components";
import Footer from "../components/Footer";
import LinkedInSection from "../components/LinkedInSection";
import OnVisible from "../components/OnVisible";

const Demo = lazy(() => import("../components/Demo"));

// Everything below the first screen lives in this chunk, so the first paint
// only needs the navbar, hero and stats strip.
const BelowFold = () => (
  <>
    <About />
    <Experience />
    <OnVisible id="demo-anchor" minHeight={760}>
      <Suspense fallback={null}>
        <Demo />
      </Suspense>
    </OnVisible>
    <HowIWork />
    <LinkedInSection />
    <Tech />
    <Works />
    <Education />

    <div className="bg-primary text-fg">
      <div className="relative z-0">
        <Contact />
        <StarsCanvas />
      </div>
      <Footer />
    </div>
  </>
);

export default BelowFold;
