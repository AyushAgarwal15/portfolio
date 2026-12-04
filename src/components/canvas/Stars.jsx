import { useState, useRef, Suspense, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Preload } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";

import { useTheme } from "../../hooks/useTheme";

const Stars = (props) => {
  const ref = useRef();
  const theme = useTheme();
  const [sphere] = useState(() =>
    random.inSphere(new Float32Array(3000), { radius: 1.2 })
  );

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled {...props}>
        <PointMaterial
          transparent
          color={theme === "light" ? "#7c4dff" : "#f272c8"}
          size={0.002}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

const StarsCanvas = () => {
  const [mounted, setMounted] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Check if WebGL is supported
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) {
        setError(true);
      }
    } catch (e) {
      setError(true);
    }

    return () => setMounted(false);
  }, []);

  const handleContextLoss = (e) => {
    e.preventDefault();
  };

  if (error) return null;

  return (
    <div className="w-full h-auto absolute inset-0 z-[-1]">
      {mounted && (
        <Canvas
          camera={{ position: [0, 0, 1] }}
          dpr={[1, 1]}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", handleContextLoss, false);
          }}
        >
          <Suspense fallback={null}>
            <Stars />
          </Suspense>
          <Preload all />
        </Canvas>
      )}
    </div>
  );
};

export default StarsCanvas;
