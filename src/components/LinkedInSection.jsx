import { motion } from "framer-motion";

import { styles } from "../styles";
import { linkedin } from "../constants/linkedin";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

// Static cards that link out to LinkedIn: no third-party widgets or scripts,
// so the section costs nothing in load time.
const LinkedInSection = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={`${styles.sectionSubText} text-center`}>Writing and community</p>
      <h2 className={`${styles.sectionHeadText} text-center`}>Sharing What I Learn.</h2>
    </motion.div>

    <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
      <motion.div
        variants={fadeIn("right", "spring", 0.1, 0.6)}
        className="bg-tertiary rounded-2xl p-8 border border-[#915EFF]/20 flex flex-col justify-between"
      >
        <div>
          <p className="text-accent-text font-black text-[56px] leading-none">
            {linkedin.followers}
          </p>
          <p className="mt-2 text-fg font-semibold text-[18px]">followers on LinkedIn</p>
          <p className="mt-4 text-secondary text-[15px] leading-[26px]">
            {linkedin.blurb}
          </p>
        </div>
        <a
          href={linkedin.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex w-fit bg-[#7c4dff] hover:bg-[#6a3de8] transition-colors py-3 px-6 rounded-xl text-white font-bold text-[15px]"
        >
          Follow on LinkedIn
        </a>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-3">
        {linkedin.posts.map((post, index) => (
          <motion.a
            key={post.url}
            variants={fadeIn("up", "spring", 0.15 * index, 0.6)}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-tertiary rounded-2xl p-6 border border-[#915EFF]/20 hover:border-[#915EFF]/60 transition-colors flex flex-col"
          >
            <h3 className="text-fg font-bold text-[17px] leading-snug">{post.title}</h3>
            <p className="mt-3 text-secondary text-[14px] leading-[23px] flex-1">
              {post.summary}
            </p>
            <p className="mt-4 text-[13px] text-secondary">
              <span className="text-fg font-semibold">{post.reactions}</span> reactions
            </p>
            <p className="mt-2 text-accent-text text-[14px] font-semibold">
              Read on LinkedIn <span aria-hidden="true">&rarr;</span>
            </p>
          </motion.a>
        ))}
      </div>
    </div>
  </>
);

export default SectionWrapper(LinkedInSection, "community");
