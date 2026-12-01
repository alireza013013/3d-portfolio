import { Html, useCursor } from "@react-three/drei";
import { useControls } from "leva";
import { useCallback, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import CubeTag from "../cubeTag";
import "./index.css";

import { useFrame, useThree } from "@react-three/fiber";

interface ProjectCubeProps {
  position?: [number, number, number];
  size?: number;
  startIndex?: number;
  showPositionCube: [number, number, number];
  cubeId: string;
  activeCubeId: string | null;
  setActiveCubeId: (id: string | null) => void;
}

interface FaceTransform {
  position: [number, number, number];
  rotation: [number, number, number];
}

const ProjectCube = ({
  position = [0, 0, 0],
  size = 2.2,
  startIndex = 0,
  showPositionCube,
  cubeId,
  activeCubeId,
  setActiveCubeId,
}: ProjectCubeProps) => {
  const materialProps = useControls("Project cube", {
    metalness: { value: 0.24, min: 0, max: 1, step: 0.001 },
    roughness: { value: 0.43, min: 0, max: 1, step: 0.001 },
    color: { value: "#000000" },
  });
  const [hovered, setHovered] = useState(false);

  useCursor(hovered);

  const rootRef = useRef<THREE.Group>(null);
  const rotationGroupRef = useRef<THREE.Group>(null);

  const initialIndex = Math.min(
    Math.max(Math.trunc(startIndex), 0),
    // companies.length - 1,
    0,
  );

  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [isOpen, setIsOpen] = useState(false);
  const isOpenRef = useRef(false);
  const isChangingRef = useRef(false);
  const [isCardEntered, setIsCardEntered] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  const handleCardEnterComplete = useCallback(() => {
    setIsCardEntered(true);
  }, []);

  const { contextSafe } = useGSAP();

  const changeProject = contextSafe((direction: -1 | 1) => {
    // const rotationGroup = rotationGroupRef.current;
    // if (!rotationGroup || companies.length < 2 || isChangingRef.current) {
    //   return;
    // }
    // isChangingRef.current = true;
    // const nextIndex =
    //   (activeIndex + direction + companies.length) % companies.length;
    // gsap.to(rotationGroup.rotation, {
    //   y: rotationGroup.rotation.y - direction * (Math.PI / 2),
    //   duration: 0.65,
    //   ease: "power2.inOut",
    //   onComplete: () => {
    //     setActiveIndex(nextIndex);
    //     isChangingRef.current = false;
    //   },
    // });
  });

  const getShortestTarget = (current: number) => {
    const twoPi = Math.PI * 2;
    return Math.round(current / twoPi) * twoPi;
  };

  const toggleCube = contextSafe(() => {
    const mesh = rootRef.current;
    const rotationMesh = rotationGroupRef.current;
    if (!mesh || !rotationMesh) return;

    const nextIsOpen = !isOpenRef.current;
    isOpenRef.current = nextIsOpen;
    gsap.killTweensOf(mesh.position);
    gsap.killTweensOf(rotationMesh.rotation);

    if (!isOpen) {
      gsap.to(mesh.position, {
        x: showPositionCube[0],
        y: showPositionCube[1],
        z: showPositionCube[2],
        duration: 0.5,
        ease: "power3.inOut",
      });

      gsap.to(rotationMesh.rotation, {
        x: getShortestTarget(rotationMesh.rotation.x),
        y: getShortestTarget(rotationMesh.rotation.y),
        z: getShortestTarget(rotationMesh.rotation.z),
        duration: 1.2,
        ease: "power3.out",
      });
      setActiveCubeId(cubeId);
    } else {
      setActiveCubeId(null);
      gsap.to(mesh.position, {
        x: position[0],
        y: position[1],
        z: position[2],
        duration: 0.5,
        ease: "power3.inOut",
      });
      setActiveIndex(0);
    }

    setIsCardEntered(false);
    setIsOpen((prev) => !prev);
  });

  const halfSize = size / 2 + 0.015;

  const faces: FaceTransform[] = [
    {
      position: [0, 0, halfSize],
      rotation: [0, 0, 0],
    },
    {
      position: [halfSize, 0, 0],
      rotation: [0, Math.PI / 2, 0],
    },
    {
      position: [0, 0, -halfSize],
      rotation: [0, Math.PI, 0],
    },
    {
      position: [-halfSize, 0, 0],
      rotation: [0, -Math.PI / 2, 0],
    },
  ];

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

  useFrame((_, delta) => {
    if (!rotationGroupRef.current) return;

    if (!isOpen) {
      rotationGroupRef.current.rotation.x += delta * 0.2;
      rotationGroupRef.current.rotation.y += delta * 0.1;
      rotationGroupRef.current.rotation.z += delta * 0.1;
    }
  });

  const { width, height } = useThree((state) => state.size);
  const clamp01 = (value: number) => Math.max(0, Math.min(1, value));
  const tWidth = clamp01((width - 320) / (1200 - 320));
  const tHeight = clamp01((height - 600) / (900 - 600));

  const t = Math.min(tWidth, tHeight);
  const distanceFactor = 4 + (4.5 - 4) * t;
  return (
    <group ref={rootRef} position={position}>
      <group
        ref={rotationGroupRef}
        rotation={[0, -initialIndex * (Math.PI / 2), 0]}
      >
        <mesh
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
          }}
          onPointerOut={() => setHovered(false)}
          onClick={toggleCube}
        >
          <boxGeometry args={[size, size, size]} />
          <meshStandardMaterial
            color={materialProps.color}
            metalness={materialProps.metalness}
            roughness={materialProps.roughness}
          />
        </mesh>

        {/* {isOpen &&
          (() => {
            const company = companies[activeIndex];
            const face = faces[activeIndex];
            if (!company || !face) return null;

            return (
              <Html
                key={company.id}
                position={face.position}
                rotation={face.rotation}
                center
                zIndexRange={[99, 0]}
                occlude
                distanceFactor={distanceFactor}
                eps={-1}
              >
                <CompanyCard
                  company={company}
                  onEnterComplete={handleCardEnterComplete}
                />
              </Html>
            );
          })()} */}
      </group>

      {(activeCubeId === null || activeCubeId === cubeId) && (
        <CubeTag size={size} name="Web" isOpen={isOpen} onClick={toggleCube} />
      )}

      {isOpen && (
        <Html
          position={[0, -size / 2 - 0.1, 0]}
          center
          distanceFactor={distanceFactor}
          zIndexRange={[100, 0]}
        >
          <div
            ref={navRef}
            className="company-nav"
            onClick={(event) => event.stopPropagation()}
            aria-label="Project navigation"
          >
            <button
              className="company-nav__button"
              type="button"
              onClick={() => changeProject(-1)}
              aria-label="Previous project"
            >
              <span aria-hidden="true">←</span>
            </button>

            <span className="company-nav__count" aria-live="polite">
              <span>{String(activeIndex + 1).padStart(2, "0")}</span>
              <span className="company-nav__separator">/</span>
              {/* <span>{String(companies.length).padStart(2, "0")}</span> */}
              <span>2</span>
            </span>

            <button
              className="company-nav__button"
              type="button"
              onClick={() => changeProject(1)}
              aria-label="Next project"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </Html>
      )}
    </group>
  );
};

export default ProjectCube;
