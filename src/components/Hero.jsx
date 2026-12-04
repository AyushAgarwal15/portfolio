import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import { styles } from "../styles";
import { heroRoles, resumeLink } from "../constants";
import { ComputerCanvas } from "./canvas";

const Hero = () => {
  // Roles to cycle through in the hero section (order matters)
  const roles = heroRoles;

  const maxRoleLength = Math.max(...roles.map((r) => r.length));

  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  // Only load the heavy 3D scene on capable, desktop-sized screens.
  const [use3D, setUse3D] = useState(false);
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 768px)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = navigator.connection && navigator.connection.saveData;
    const lowMemory = navigator.deviceMemory && navigator.deviceMemory <= 2;
    setUse3D(wide && !reduceMotion && !saveData && !lowMemory);
  }, []);

  // Typing effect configuration
  const typingSpeed = 90; // ms per character
  const pauseDelay = 1400; // pause after finishing a word

  // Typewriter logic
  useEffect(() => {
    let timeout;
    const currentRole = roles[roleIndex];

    if (charIndex < currentRole.length) {
      timeout = setTimeout(() => setCharIndex(charIndex + 1), typingSpeed);
    } else {
      // Word finished, wait then move to next
      timeout = setTimeout(() => {
        setCharIndex(0);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, pauseDelay);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, roleIndex]);

  return (
    <section className={`relative w-full min-h-screen lg:h-screen xl:h-auto mx-auto`}>
      <div
        className={`lg:absolute inset-0 top-[100px] pt-[100px] lg:pt-0  max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5 lg:z-10 lg:pointer-events-none`}
      >
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-[#915EFF]" />
          <div className="w-1 sm:h-80 h-40 violet-gradient" />
        </div>

        <div>
          <h1 className={`${styles.heroHeadText} text-fg`}>
            Hi 🙋‍♂️ <br className="block lg:hidden" /> I'm{" "}
            <span className="text-[#915EFF]">Ayush</span>
          </h1>
          {/* Animated rotating roles */}
          <p className="mt-2 text-white-100 text-[20px] sm:text-[22px] lg:text-[25px] leading-snug">
            A&nbsp;
            <span
              className="text-[#915EFF] hidden sm:inline-block"
            >
              {roles[roleIndex].substring(0, charIndex)}
            </span>
            <span
              className="text-[#915EFF] inline-block sm:hidden"
              style={{ minWidth: "min(100%, 14rem)" }}
            >
              {roles[roleIndex].substring(0, charIndex)}
            </span>
            &nbsp;– building fast, reliable products for 150+ hospitals.
          </p>
          <p className="mt-3 text-secondary text-[15px] sm:text-[17px] max-w-md xl:max-w-2xl">
            3 years with React, Next.js and TypeScript. Open to remote and
            senior-track frontend roles.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 pointer-events-auto w-fit">
            <a
              href="#contact"
              className="bg-[#915EFF] hover:bg-[#7d4de8] transition-colors py-3 px-6 rounded-xl text-white font-bold text-[15px]"
            >
              Contact me
            </a>
            <a
              href={resumeLink}
              target="_blank"
              rel="noreferrer"
              className="border border-[#915EFF] hover:bg-[#915EFF]/10 transition-colors py-3 px-6 rounded-xl text-fg font-bold text-[15px]"
            >
              View resume
            </a>
          </div>
        </div>
      </div>

      {use3D ? (
        <div className="w-full h-[250px] sm:h-[350px] md:h-[450px] lg:h-[650px] lg:translate-y-24 xl:translate-y-0 hero-fade-in">
          <ComputerCanvas />
        </div>
      ) : (
        // Lightweight still image for phones, slow connections and reduced-motion users
        <div className="w-full flex justify-center px-4 pb-10 hero-fade-in">
          <img
            src="/hero-desk.jpg"
            alt="A developer desk with a monitor showing code"
            width="880"
            height="340"
            className="poster-dark w-full max-w-3xl h-auto rounded-2xl"
            fetchpriority="high"
          />
          <img
            src="/hero-desk-light.jpg"
            alt=""
            aria-hidden="true"
            width="880"
            height="340"
            className="poster-light w-full max-w-3xl h-auto rounded-2xl"
          />
        </div>
      )}

      <div className="absolute xs:bottom-10 bottom-32 w-full lg:flex justify-center items-center hidden ">
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
