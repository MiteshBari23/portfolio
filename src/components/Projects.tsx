import { motion } from "framer-motion";
import { ArrowUpRight, Github, Download } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

type Project = {
  id: number;
  title: string;
  subtitle?: string;
  description: string;
  highlights?: string[];
  period: string;
  version?: string;
  tags: string[];
  github?: string;
  link?: string;
  image: string;
  imageFit?: string;
  installs?: string;
  install?: { chrome?: string; edge?: string; steps?: string[] };
};

const CREAM = "#E1E0CC";
const MUTED = "rgba(225,224,204,0.55)";
const HAIRLINE = "rgba(225,224,204,0.12)";

const TextLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="group/link inline-flex items-center gap-1.5 text-sm pb-0.5 border-b transition-colors"
    style={{ color: CREAM, borderColor: "rgba(225,224,204,0.25)" }}
  >
    {children}
  </a>
);

const InstallBlock = ({ project }: { project: Project }) => {
  const install = project.install;
  if (!install) return null;
  const stores = [
    install.chrome && { label: "Chrome Web Store", href: install.chrome },
    install.edge && { label: "Edge Add-ons", href: install.edge },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <div className="mt-8 pt-6 border-t" style={{ borderColor: HAIRLINE }}>
      <div className="flex items-center gap-2 mb-4">
        <Download className="w-3.5 h-3.5" style={{ color: MUTED }} />
        <span className="text-[10px] tracking-[0.3em] uppercase" style={{ color: MUTED }}>
          Install
        </span>
      </div>

      {stores.length > 0 && (
        <div className="flex flex-wrap gap-x-6 gap-y-3 mb-5">
          {stores.map((s) => (
            <TextLink key={s.label} href={s.href}>
              {s.label}
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
            </TextLink>
          ))}
        </div>
      )}

      {install.steps && install.steps.length > 0 && (
        <>
          {stores.length > 0 && (
            <p className="text-xs mb-3" style={{ color: MUTED }}>
              Or load it from source:
            </p>
          )}
          <ol className="space-y-2">
            {install.steps.map((step, i) => (
              <li key={step} className="flex gap-3 text-sm text-gray-400">
                <span className="font-mono text-xs pt-0.5" style={{ color: MUTED }}>
                  {i + 1}.
                </span>
                {i === 0 && step.startsWith("git ") ? (
                  <code className="font-mono text-xs text-gray-300 break-all pt-0.5">{step}</code>
                ) : (
                  <span>{step}</span>
                )}
              </li>
            ))}
          </ol>
        </>
      )}
    </div>
  );
};

const ProjectRow = ({ project, index }: { project: Project; index: number }) => {
  const href = project.link || project.github;
  const reversed = index % 2 === 1;

  return (
    <motion.article
      id={`project-${project.title.toLowerCase().replace(/\s+/g, "-")}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="group grid md:grid-cols-12 gap-8 md:gap-12 py-14 md:py-20 border-t items-center"
      style={{ borderColor: HAIRLINE }}
    >
      {/* Image */}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={project.title}
        className={`md:col-span-7 block overflow-hidden rounded-xl ${reversed ? "md:order-2" : ""}`}
      >
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className={`w-full transition-all duration-700 ease-out group-hover:scale-[1.03] ${
            project.imageFit === "contain"
              ? "h-auto"
              : "aspect-[16/10] object-cover opacity-80 group-hover:opacity-100"
          }`}
        />
      </a>

      {/* Text */}
      <div className={`md:col-span-5 ${reversed ? "md:order-1" : ""}`}>
        <div className="flex items-baseline gap-4 mb-5">
          <span className="font-serif italic text-4xl md:text-5xl leading-none" style={{ color: "rgba(225,224,204,0.25)" }}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-xs font-mono" style={{ color: MUTED }}>
            {project.period}
            {project.version && <span> · {project.version}</span>}
          </span>
        </div>

        <h3 className="text-3xl md:text-4xl font-normal mb-2" style={{ color: CREAM }}>
          <a href={href} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
            {project.title}
          </a>
        </h3>
        {project.subtitle && (
          <p className="font-serif italic text-base md:text-lg mb-4" style={{ color: MUTED }}>
            {project.subtitle}
          </p>
        )}

        {project.installs && (
          <p className="text-sm mb-4" style={{ color: CREAM }}>
            <span className="text-2xl font-normal mr-1.5">{project.installs}</span>
            <span style={{ color: MUTED }}>installs</span>
          </p>
        )}

        <p className="text-sm md:text-base text-gray-400 leading-relaxed mb-5">{project.description}</p>

        {project.highlights && (
          <ul className="space-y-1.5 mb-5">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm text-gray-400 leading-relaxed">
                <span className="mt-2 w-3 h-px shrink-0" style={{ background: MUTED }} />
                {h}
              </li>
            ))}
          </ul>
        )}

        <p className="text-xs font-mono mb-7 leading-relaxed" style={{ color: MUTED }}>
          {project.tags.join("  /  ")}
        </p>

        <div className="flex flex-wrap items-center gap-6">
          {project.link && (
            <TextLink href={project.link}>
              Live site
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
            </TextLink>
          )}
          {project.github && (
            <TextLink href={project.github}>
              <Github className="w-3.5 h-3.5" />
              Source
            </TextLink>
          )}
        </div>

        <InstallBlock project={project} />
      </div>
    </motion.article>
  );
};

export const Projects = () => {
  const projects = portfolioData.projects as Project[];

  return (
    <section id="projects" className="bg-black py-24 md:py-32 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 md:mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-[10px] sm:text-xs tracking-[0.3em] uppercase mb-6" style={{ color: "rgba(225,224,204,0.6)" }}>
              Selected work
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal" style={{ color: CREAM }}>
              Things I have <span className="font-serif italic">built.</span>
            </h2>
          </div>
          <p className="text-xs font-mono" style={{ color: MUTED }}>
            {String(projects.length).padStart(2, "0")} projects
          </p>
        </div>

        <div className="border-b" style={{ borderColor: HAIRLINE }}>
          {projects.map((project, index) => (
            <ProjectRow key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
