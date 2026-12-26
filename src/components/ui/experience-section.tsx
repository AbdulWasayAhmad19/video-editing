import { FiArrowUpRight, FiDownload } from "react-icons/fi";
import { Inview } from "@/components/animation/springs/in-view";
import { portfolio } from "@/data/portfolio";

/** Work history, education and CV download. Content mirrors the CV and lives in `portfolio.ts`. */
export const ExperienceSection = () => (
  <section
    id="experience"
    aria-labelledby="experience-title"
    className="w-full bg-background py-24 px-4 md:px-8 xl:px-24 border-t border-border scroll-mt-20"
  >
    <div className="max-w-7xl mx-auto">
      <Inview mode="once" from={{ opacity: 0, y: 30 }} to={{ opacity: 1, y: 0 }}>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="flex flex-col gap-3">
            <span className="text-xs font-mono tracking-widest uppercase text-muted">05 / Experience</span>
            <h2
              id="experience-title"
              className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter text-foreground leading-none"
            >
              Where I&apos;ve <span className="text-accent">worked</span>
            </h2>
          </div>
          <a
            href={portfolio.header.cv}
            download
            className="inline-flex w-fit items-center gap-3 px-6 py-3 rounded-full bg-accent text-sm font-bold tracking-wide text-background hover:bg-accent-secondary transition-colors duration-[var(--duration-fast)] ease-entrance"
          >
            <FiDownload aria-hidden="true" />
            Download CV
          </a>
        </div>
      </Inview>

      <ol className="flex flex-col border-t border-border">
        {portfolio.experience.map((job, i) => (
          <li key={job.company} className="border-b border-border">
            <Inview mode="once" from={{ opacity: 0, y: 20 }} to={{ opacity: 1, y: 0 }} delayIn={i * 60}>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-12 py-8">
                <div className="flex flex-col gap-1">
                  <h3 className="text-2xl font-bold tracking-tight text-foreground">{job.company}</h3>
                  <p className="text-sm text-foreground/80">{job.role}</p>
                  <p className="text-sm text-muted">{job.period}</p>
                  {job.link && (
                    <a
                      href={job.link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-fit items-center gap-1 mt-1 text-sm font-bold text-accent hover:text-foreground transition-colors duration-[var(--duration-fast)] ease-entrance"
                    >
                      {job.link.label}
                      <FiArrowUpRight aria-hidden="true" />
                    </a>
                  )}
                </div>
                <ul className="lg:col-span-2 flex flex-col gap-2 list-disc pl-5 marker:text-accent text-muted leading-relaxed">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </Inview>
          </li>
        ))}
      </ol>

      <dl className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10">
        <div>
          <dt className="text-sm font-bold text-foreground mb-1">Education</dt>
          <dd className="text-muted">{portfolio.education}</dd>
        </div>
        <div>
          <dt className="text-sm font-bold text-foreground mb-1">Languages</dt>
          <dd className="text-muted">{portfolio.languages.join(", ")}</dd>
        </div>
      </dl>
    </div>
  </section>
);
