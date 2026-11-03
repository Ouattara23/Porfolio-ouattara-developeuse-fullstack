import type { ReactNode } from "react";
import Image from "next/image";
import { FaGithub } from "react-icons/fa6";
import { LuArrowUpRight, LuCheck, LuImage } from "react-icons/lu";
import Badge from "@/components/Badge";
import ButtonLink from "@/components/ButtonLink";
import PlaceholderTag from "@/components/PlaceholderTag";
import Section from "@/components/Section";
import { SECTION_IDS } from "@/data/navigation";
import { projects } from "@/data/projects";
import { isFilled } from "@/lib/placeholder";
import type { Project } from "@/types";

interface ProjectLinkProps { label: string; url: string; icon: ReactNode }

function ProjectLink({ label, url, icon }: ProjectLinkProps) {
  return isFilled(url) ? (
    <ButtonLink href={url} variant="secondary" size="sm" external>{icon}{label}</ButtonLink>
  ) : (
    <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-border px-3 py-2 text-sm text-muted">{icon}{label}<PlaceholderTag /></span>
  );
}

function ProjectImage({ project }: { project: Project }) {
  return (
    <div className="project-image">
      {project.image ? (
        <Image src={project.image} alt={`Aperçu du projet ${project.name}`} fill sizes="(min-width: 1024px) 560px, 90vw" className="object-cover" />
      ) : (
        <div className="project-image-fallback" role="img" aria-label={`Aperçu du projet ${project.name}`}><LuImage aria-hidden="true" className="size-8" /><span>Étude de cas</span></div>
      )}
    </div>
  );
}

export default function Projects() {
  return (
    <Section id={SECTION_IDS.projects} eyebrow="Sélection · 2025—26" title="Des idées transformées en solutions utiles." description="Projets web et outils de gestion : une sélection de réalisations et de compétences mises en pratique." tone="muted">
      <ol className="project-list">
        {projects.map((project, index) => (
          <li key={project.id} className="project-row reveal-item">
            <div className="project-visual-wrap">
              <ProjectImage project={project} />
              <span className="project-index">0{index + 1}</span>
            </div>
            <div className="project-copy">
              <p className="project-category">{index === 2 ? "ERP / CRM" : "Développement web"}</p>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
              {project.highlights ? <ul className="project-highlights">{project.highlights.slice(0, 3).map((highlight) => <li key={highlight}><LuCheck aria-hidden="true" className="size-4" />{highlight}</li>)}</ul> : null}
              <ul aria-label={`Technologies de ${project.name}`} className="project-tech-list">{project.technologies.map((technology) => <li key={technology}><Badge>{technology}</Badge></li>)}</ul>
              {project.note ? <p className="mt-3 text-xs leading-relaxed text-muted">{project.note}</p> : null}
              <div className="project-links">
                <ProjectLink label="Voir le projet" url={project.projectUrl} icon={<LuArrowUpRight aria-hidden="true" className="size-4" />} />
                <ProjectLink label="Code source" url={project.githubUrl} icon={<FaGithub aria-hidden="true" className="size-4" />} />
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
