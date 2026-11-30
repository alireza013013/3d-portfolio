import { Html } from "@react-three/drei";
import "./index.css";
import { useThree } from "@react-three/fiber";

interface CubeTagProps {
  size: number;
  name: string;
  isOpen: boolean;
  onClick: () => void;
}

const CubeTag = ({ size, name, isOpen, onClick }: CubeTagProps) => {
  const canvasWidth = useThree((state) => state.size.width);
  const t = Math.max(0, Math.min(1, (canvasWidth - 320) / (1100 - 320)));
  const distanceFactorClose = 15 + (18 - 15) * t;

  const distanceFactorOpen = 8 + (10 - 8) * t;

  return (
    <Html
      position={[0, size / 2 + 0.8, 0]}
      center
      distanceFactor={isOpen ? distanceFactorOpen : distanceFactorClose}
      eps={-1}
      zIndexRange={[100, 0]}
    >
      <button
        className="information-cube-tag"
        onClick={onClick}
        type="button"
        aria-label={isOpen ? "Back" : "Explore experience"}
      >
        <span className="information-cube-tag__dot" aria-hidden="true" />
        <span>{isOpen ? "Back" : name}</span>
        <span className="information-cube-tag__arrow" aria-hidden="true">
          ↗
        </span>
      </button>
    </Html>
  );
};

export default CubeTag;
