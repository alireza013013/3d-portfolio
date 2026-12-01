import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

import "./index.css";
import playIcon from "../../../../assets/play-solid.svg";

export interface Project {
  id: string;
  imgSrc: string;
  name: string;
  description: string;
  url: string;
}
interface ProjectCardProps {
  project: Project;
  onEnterComplete: () => void;
}

const ProjectCard = ({ project, onEnterComplete }: ProjectCardProps) => {
  const cardRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const card = cardRef.current;
      if (!card) return;

      gsap
        .timeline({
          defaults: { ease: "power2.out" },
          onComplete: onEnterComplete,
        })
        .from(card, {
          y: 16,
          autoAlpha: 0,
          delay: 1,
          duration: 0.38,
          clearProps: "transform,opacity,visibility",
        })
        .from(
          ".project-card-title, .project-card-description",
          {
            y: 8,
            autoAlpha: 0,
            duration: 0.25,
            stagger: 0.07,
            clearProps: "transform,opacity,visibility",
          },
          "-=0.16",
        );
    },
    {
      scope: cardRef,
      dependencies: [project.id],
      revertOnUpdate: true,
    },
  );

  return (
    <article ref={cardRef} className="project-card" id={project.id}>
      <img
        className="project-card-image"
        src={project.imgSrc}
        alt={`${project.name} project preview`}
        loading="lazy"
      />

      <div className="project-card-info">
        <h4 className="project-card-title">{project.name}</h4>
        <p className="project-card-description">{project.description}</p>
      </div>

      <a
        className="project-card-link"
        href={project.url}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${project.name} project`}
      >
        <img className="project-card-play-icon" src={playIcon} alt="" />
      </a>
    </article>
  );
};

export default ProjectCard;
