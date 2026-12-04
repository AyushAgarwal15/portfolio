import React, { useEffect, useState } from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import { styles } from "../styles";
import { github } from "../assets";
import { eye } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects, worksText } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const ProjectCard = ({
  index,
  slug,
  name,
  role,
  description,
  highlights = [],
  tags,
  image,
  source_code_link,
  live_link,
  disableMotion = false,
}) => {
  const Wrapper = disableMotion ? "div" : motion.div;

  return (
    <Wrapper
      {...(!disableMotion && {
        variants: fadeIn("up", "spring", index * 0.5, 0.75),
        initial: "hidden",
        whileInView: "show",
        viewport: { once: true },
      })}
    >
      <Tilt
        tiltMaxAngleX={45}
        tiltMaxAngleY={45}
        scale={1}
        transitionSpeed={450}
        className="bg-tertiary p-5 rounded-2xl w-full max-w-[380px]"
      >
        <div className="relative w-full h-[230px]">
          <img
            src={image}
            alt="project_image"
            className="w-full h-full object-cover object-top rounded-2xl"
          />
        </div>

        <div className="mt-5">
          <div className="flex justify-between m-3 card-img_hover flex-wrap">
            <h3 className="text-fg font-bold text-[24px]">{name}</h3>
            <div className="flex items-center gap-2">
              <div
                onClick={() => window.open(source_code_link, "_blank")}
                className="black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer"
              >
                <img
                  src={github}
                  alt="source code"
                  className="w-1/2 h-1/2 object-contain"
                />
              </div>
              <div
                onClick={() => window.open(live_link, "_blank")}
                className="black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer"
              >
                <img
                  src={eye}
                  alt="live demo"
                  className="w-9 h-9 object-contain pr-2"
                />
              </div>
            </div>
          </div>
          {role && (
            <p className="mx-3 text-accent-text text-[12px] font-semibold uppercase tracking-wide">
              {role}
            </p>
          )}
          <p className="mt-2 text-secondary text-[14px]">{description}</p>
          {highlights.length > 0 && (
            <ul className="mt-3 list-disc ml-5 space-y-1">
              {highlights.map((point) => (
                <li key={point} className="text-white-100 text-[13px] leading-[20px]">
                  {point}
                </li>
              ))}
            </ul>
          )}
        </div>

        {slug && (
          <Link
            to={`/projects/${slug}`}
            className="mt-4 inline-flex items-center gap-1 text-accent-text hover:text-fg text-[14px] font-semibold"
          >
            Read the case study <span aria-hidden="true">&rarr;</span>
          </Link>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <p
              key={`${name}-${tag.name}`}
              className={`text-[14px] ${tag.color}`}
            >
              #{tag.name}
            </p>
          ))}
        </div>
      </Tilt>
    </Wrapper>
  );
};

const Works = () => {
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsSmallScreen(window.innerWidth < 1024);

    // Set initial state
    handleResize();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <>
      {isSmallScreen ? (
        <>
          <div>
            <p className={`${styles.sectionSubText} `}>My work</p>
            <h2 className={`${styles.sectionHeadText}`}>Projects.</h2>
          </div>

          <div className="w-full flex">
            <p className="mt-3 text-secondary text-[17px] leading-[30px]">
              {worksText}
            </p>
          </div>
        </>
      ) : (
        <>
          <motion.div variants={textVariant()}>
            <p className={`${styles.sectionSubText} `}>My work</p>
            <h2 className={`${styles.sectionHeadText}`}>Projects.</h2>
          </motion.div>

          <div className="w-full flex">
            <motion.p
              variants={fadeIn("", "", 0.1, 1)}
              className="mt-3 text-secondary text-[17px] leading-[30px]"
            >
              {worksText}
            </motion.p>
          </div>
        </>
      )}

      <div className="mt-20 flex flex-wrap justify-center gap-7">
        {projects.map((project, index) => (
          <ProjectCard
            key={`project-${index}`}
            index={index}
            {...project}
            disableMotion={typeof window !== "undefined" && window.innerWidth < 640}
          />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "projects");
