import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "./index.css";

interface ButtonSliderProps {
  isOpen: boolean;
  isCardEntered: boolean;
  activeIndex: number;
  lengthList: number;
  changeSlide: (direction: -1 | 1) => void;
}

const ButtonSlider = ({
  isOpen,
  isCardEntered,
  activeIndex,
  changeSlide,
  lengthList,
}: ButtonSliderProps) => {
  const navRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!isOpen || !isCardEntered || !navRef.current) return;

      gsap.fromTo(
        navRef.current,
        { autoAlpha: 0, y: -15 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.45,
          ease: "power3.out",
        },
      );
    },
    {
      dependencies: [isOpen, isCardEntered],
      revertOnUpdate: true,
    },
  );

  return (
    <div
      ref={navRef}
      className="slider-nav"
      onClick={(event) => event.stopPropagation()}
      aria-label="slider navigation"
    >
      <button
        className="slider-nav__button"
        type="button"
        onClick={() => changeSlide(-1)}
        aria-label="Previous slide"
      >
        <span aria-hidden="true">←</span>
      </button>
      <span className="slider-nav__count" aria-live="polite">
        <span>{String(activeIndex + 1).padStart(2, "0")}</span>
        <span className="slider-nav__separator">/</span>
        <span>{String(lengthList).padStart(2, "0")}</span>
      </span>

      <button
        className="slider-nav__button"
        type="button"
        onClick={() => changeSlide(1)}
        aria-label="Next slide"
      >
        <span aria-hidden="true">→</span>
      </button>
    </div>
  );
};

export default ButtonSlider;
