import { useEffect, useRef, useState } from "react";

// Renders its children only when the placeholder is near the viewport, so
// heavy sections cost nothing until a visitor scrolls close to them.
const OnVisible = ({ children, minHeight = 600, rootMargin = "400px", id }) => {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      setShow(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShow(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [rootMargin]);

  return (
    <div ref={ref} id={id} style={show ? undefined : { minHeight }}>
      {show ? children : null}
    </div>
  );
};

export default OnVisible;
