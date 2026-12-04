import { motion } from "framer-motion";

import { styles } from "../styles";
import { howIWork } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const HowIWork = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={`${styles.sectionSubText} text-center`}>Beyond writing code</p>
      <h2 className={`${styles.sectionHeadText} text-center`}>How I Work.</h2>
    </motion.div>

    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {howIWork.map((item, index) => (
        <motion.div
          key={item.title}
          variants={fadeIn("up", "spring", index * 0.2, 0.6)}
          className="bg-tertiary rounded-2xl p-6 border border-[#915EFF]/20"
        >
          <h3 className="text-white font-bold text-[20px]">{item.title}</h3>
          <p className="mt-3 text-secondary text-[15px] leading-[26px]">
            {item.text}
          </p>
        </motion.div>
      ))}
    </div>
  </>
);

export default SectionWrapper(HowIWork, "how-i-work");
