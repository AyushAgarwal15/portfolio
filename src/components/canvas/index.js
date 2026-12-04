import { lazy, Suspense, createElement } from "react";

// Three.js is heavy. Each canvas is loaded on demand so the page text and
// layout can render first, and the 3D libraries arrive in separate chunks.
const lazyCanvas = (loader) => {
  const Component = lazy(loader);
  const Wrapped = (props) =>
    createElement(
      Suspense,
      { fallback: null },
      createElement(Component, props)
    );
  return Wrapped;
};

export const MenCanvas = lazyCanvas(() => import("./Men"));
export const BallCanvas = lazyCanvas(() => import("./Ball"));
export const StarsCanvas = lazyCanvas(() => import("./Stars"));
export const ComputerCanvas = lazyCanvas(() => import("./Computers"));
