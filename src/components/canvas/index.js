import { lazy, Suspense, createElement, useEffect, useRef, useState } from "react";

// Three.js is heavy. Each canvas is:
//  1. split into its own chunk (loaded on demand),
//  2. mounted only when it is close to the viewport, and
//  3. optionally skipped entirely on small screens (decorative 3D),
// so phones and slow devices never download the 3D libraries or models.
const lazyCanvas = (loader, { desktopOnly = false } = {}) => {
  const Component = lazy(loader);

  const Wrapped = (props) => {
    const ref = useRef(null);
    const [show, setShow] = useState(false);

    useEffect(() => {
      if (desktopOnly && !window.matchMedia("(min-width: 768px)").matches) return;
      if (typeof IntersectionObserver === "undefined") {
        setShow(true);
        return;
      }
      const node = ref.current;
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setShow(true);
            observer.disconnect();
          }
        },
        { rootMargin: "400px" }
      );
      observer.observe(node);
      return () => observer.disconnect();
    }, []);

    return createElement(
      "div",
      { ref, className: "w-full h-full" },
      show
        ? createElement(Suspense, { fallback: null }, createElement(Component, props))
        : null
    );
  };

  return Wrapped;
};

export const MenCanvas = lazyCanvas(() => import("./Men"), { desktopOnly: true });
export const BallCanvas = lazyCanvas(() => import("./Ball"), { desktopOnly: true });
export const StarsCanvas = lazyCanvas(() => import("./Stars"), { desktopOnly: true });
export const ComputerCanvas = lazyCanvas(() => import("./Computers"));
