import React, { useState } from "react";
import { motion } from "framer-motion";

import { BallCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { technologies, skillGroups } from "../constants";
import { textVariant } from "../utils/motion";
import { styles } from "../styles";

const Tech = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} text-center`}>My Tech Stack</p>
        <h2 className={`${styles.sectionHeadText} text-center`}>
          Technical Skills.
        </h2>
      </motion.div>

      <div className="flex flex-row flex-wrap justify-center gap-10 mt-10">
        {technologies.map((technology, index) => (
          <div
            className="w-28 h-28 cursor-pointer"
            key={technology.name}
            onMouseEnter={() => setActiveIndex(index)}
          >
            {index === activeIndex && <BallCanvas icon={technology.icon} />}
            {index !== activeIndex && (
              <div className="flex items-center justify-center h-full">
                <img
                  src={technology.icon}
                  alt={technology.name}
                  className="w-16 h-16 object-contain"
                />
              </div>
            )}
            <p className="text-white font-bold text-center text-sm">
              {technology.name}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="bg-tertiary rounded-2xl p-6 border border-[#915EFF]/20"
          >
            <h3 className="text-white font-bold text-[18px]">{group.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="text-[13px] text-white-100 bg-black-200 border border-[#915EFF]/30 rounded-full px-3 py-1"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "tech");
