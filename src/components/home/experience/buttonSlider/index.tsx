import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "./index.css";
import { useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";

interface ButtonSliderProps {
  size: number;
  position?: [number, number, number];
  isOpen: boolean;
  isCardEntered: boolean;
  activeIndex: number;
  lengthList: number;
  changeSlide: (direction: -1 | 1) => void;
}

const ButtonSlider = ({
  size,
  position = [0, -size / 2 - 0.1, 0],
  isOpen,
  isCardEntered,
  activeIndex,
  changeSlide,
  lengthList,
}: ButtonSliderProps) => {
  const navRef = useRef<HTMLDivElement>(null);
  const { width, height } = useThree((state) => state.size);
  const clamp01 = (value: number) => Math.max(0, Math.min(1, value));
  const tWidth = clamp01((width - 320) / (1200 - 320));
  const tHeight = clamp01((height - 600) / (900 - 600));

  const t = Math.min(tWidth, tHeight);
  const distanceFactor = 4 + (4.5 - 4) * t;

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
    <Html
      position={position}
      center
      distanceFactor={distanceFactor}
      zIndexRange={[100, 0]}
    >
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
    </Html>
  );
};

export default ButtonSlider;
