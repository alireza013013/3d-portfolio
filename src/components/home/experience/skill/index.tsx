import { useRef, type CSSProperties } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { technologies } from "../../../../constant/index";
import "./index.css";

gsap.registerPlugin(useGSAP);

const Skill = () => {
  const panelRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".container-skill-logo", {
        y: -12,
        autoAlpha: 0,
        delay: 1,
        duration: 0.35,
        stagger: 0.06,
        ease: "power2.out",
      });
    },
    { scope: panelRef },
  );

  return (
    <section
      ref={panelRef}
      className="skill-panel"
      aria-label="Skills and technologies"
      onClick={(event) => event.stopPropagation()}
    >
      {technologies.map(({ name, icon, color }) => (
        <div
          key={name}
          className="container-skill-logo"
          style={{ "--skill-color": color } as CSSProperties}
        >
          <img className="skill-logo" src={icon} alt={name} draggable={false} />
        </div>
      ))}
    </section>
  );
};

export default Skill;
