import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";

import Hero from "./components/Hero";
import Highlights from "./components/Highlights";
import Navbar from "./components/Navbar";

// Everything below the first screen, and the case-study pages, are code-split
// so first load only needs the navbar, hero and stats strip.
const BelowFold = lazy(() => import("./pages/BelowFold"));
const CaseStudy = lazy(() => import("./pages/CaseStudy"));

const Home = () => {
  const { hash } = useLocation();
  // Mount the rest right away when arriving on a #section link; otherwise
  // wait until the browser is idle after the first paint.
  const [showRest, setShowRest] = useState(Boolean(hash));

  useEffect(() => {
    if (showRest) return undefined;
    const start = () => setShowRest(true);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 600);
    return () => clearTimeout(id);
  }, [showRest]);

  // A #section link (from the navbar or another page) needs the rest mounted now.
  useEffect(() => {
    if (hash) setShowRest(true);
  }, [hash]);

  // Scroll to the requested section once it has been rendered.
  useEffect(() => {
    if (!hash || !showRest) return undefined;
    const timer = setTimeout(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    }, 300);
    return () => clearTimeout(timer);
  }, [hash, showRest]);

  return (
    <>
      <div className="hero-bg">
        <Hero />
      </div>
      <Highlights />
      {showRest && (
        <Suspense fallback={<div style={{ minHeight: 2400 }} />}>
          <BelowFold />
        </Suspense>
      )}
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <div className="relative z-0 bg-primary">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/projects/:slug"
            element={
              <Suspense fallback={<div className="min-h-screen" />}>
                <CaseStudy />
              </Suspense>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
