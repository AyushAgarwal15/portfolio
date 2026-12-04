import { stats } from "../constants";

// Quick facts strip shown right under the hero.
const Highlights = () => (
  <section className="relative z-10 max-w-7xl mx-auto sm:px-16 px-6 pb-4">
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-tertiary rounded-2xl px-5 py-6 text-center border border-[#915EFF]/20"
        >
          <p className="text-accent-text font-black text-[32px] sm:text-[40px] leading-none">
            {stat.value}
          </p>
          <p className="mt-3 text-secondary text-[13px] sm:text-[15px] leading-snug">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  </section>
);

export default Highlights;
