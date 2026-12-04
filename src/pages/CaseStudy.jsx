import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";

import FlowDiagram from "../components/FlowDiagram";
import Footer from "../components/Footer";
import { projects } from "../constants";
import { caseStudies } from "../constants/caseStudies";
import { styles } from "../styles";

const CaseStudy = () => {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  const study = caseStudies[slug];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    if (project) {
      document.title = `${project.name} case study | Ayush Agarwal`;
    }
    return () => {
      document.title =
        "Ayush Agarwal | Frontend Engineer (React, Next.js, TypeScript)";
    };
  }, [project]);

  if (!project || !study) return <Navigate to="/" replace />;

  const others = projects.filter((p) => p.slug !== slug);

  return (
    <>
      <main className={`${styles.padding} max-w-5xl mx-auto pt-32`}>
        <Link
          to="/"
          className="text-secondary hover:text-fg text-[15px] inline-flex items-center gap-2"
        >
          <span aria-hidden="true">&larr;</span> Back to portfolio
        </Link>

        <p className={`${styles.sectionSubText} mt-8`}>Case study</p>
        <h1 className={styles.sectionHeadText}>{project.name}</h1>
        <p className="mt-3 text-white-100 text-[19px] leading-[30px] max-w-3xl">
          {study.tagline}
        </p>
        <p className="mt-2 text-accent-text text-[13px] font-semibold uppercase tracking-wide">
          {project.role}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={project.live_link}
            target="_blank"
            rel="noreferrer"
            className="bg-[#7c4dff] hover:bg-[#6a3de8] transition-colors py-3 px-6 rounded-xl text-white font-bold text-[15px]"
          >
            Live demo
          </a>
          <a
            href={project.source_code_link}
            target="_blank"
            rel="noreferrer"
            className="border border-[#915EFF] hover:bg-[#915EFF]/10 transition-colors py-3 px-6 rounded-xl text-fg font-bold text-[15px]"
          >
            Source code
          </a>
        </div>

        <img
          src={project.image}
          alt={`${project.name} screenshot`}
          className="mt-10 w-full rounded-2xl border border-[#915EFF]/20"
          decoding="async"
          fetchpriority="high"
        />

        <section className="mt-14" aria-labelledby="overview-heading">
          <h2 id="overview-heading" className="text-fg font-black text-[28px]">
            Overview
          </h2>
          <p className="mt-4 text-secondary text-[17px] leading-[30px] max-w-3xl">
            {study.overview}
          </p>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            {study.facts.map((fact) => (
              <div
                key={fact.label}
                className="bg-tertiary rounded-xl px-5 py-4 border border-[#915EFF]/20"
              >
                <dt className="text-secondary text-[12px] uppercase tracking-wide">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-fg text-[15px] font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-14" aria-labelledby="how-heading">
          <h2 id="how-heading" className="text-fg font-black text-[28px]">
            How it works
          </h2>
          <div className="mt-6 grid gap-5">
            {study.flows.map((flow) => (
              <FlowDiagram key={flow.title} title={flow.title} steps={flow.steps} />
            ))}
          </div>
        </section>

        <section className="mt-14" aria-labelledby="decisions-heading">
          <h2 id="decisions-heading" className="text-fg font-black text-[28px]">
            Key decisions
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {study.decisions.map((decision) => (
              <article
                key={decision.title}
                className="bg-tertiary rounded-2xl p-6 border border-[#915EFF]/20"
              >
                <h3 className="text-fg font-bold text-[18px]">{decision.title}</h3>
                <p className="mt-3 text-secondary text-[15px] leading-[26px]">
                  {decision.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-14" aria-labelledby="improve-heading">
          <h2 id="improve-heading" className="text-fg font-black text-[28px]">
            What I would improve next
          </h2>
          <ul className="mt-6 list-disc ml-5 space-y-3">
            {study.improvements.map((item) => (
              <li key={item} className="text-secondary text-[16px] leading-[27px] max-w-3xl">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16" aria-labelledby="more-heading">
          <h2 id="more-heading" className="text-fg font-black text-[28px]">
            More projects
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {others.map((p) => (
              <Link
                key={p.slug}
                to={`/projects/${p.slug}`}
                className="bg-tertiary rounded-2xl p-5 border border-[#915EFF]/20 hover:border-[#915EFF]/60 transition-colors"
              >
                <p className="text-fg font-bold text-[18px]">{p.name}</p>
                <p className="mt-2 text-secondary text-[14px] leading-[22px]">
                  {p.description}
                </p>
                <p className="mt-3 text-accent-text text-[14px] font-semibold">
                  Read the case study &rarr;
                </p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default CaseStudy;
