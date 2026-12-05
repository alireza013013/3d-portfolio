import { Html, useCursor } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useControls } from "leva";
import { useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import CubeTag from "../cubeTag";
import "./index.css";

interface InformationCubeProps {
  tagName: string;
  position?: [number, number, number];
  size?: number;
  content: ReactNode;
  showPositionCube: [number, number, number];
  cubeId: string;
  activeCubeId: string | null;
  setActiveCubeId: (id: string | null) => void;
}

const InformationCube = ({
  tagName,
  position = [5, 4, 6],
  size = 2.2,
  content,
  showPositionCube,
  cubeId,
  activeCubeId,
  setActiveCubeId,
}: InformationCubeProps) => {
  const materialProps = useControls("information cube", {
    metalness: {
      value: 0.24,
      min: 0,
      max: 1,
      step: 0.001,
    },
    roughness: {
      value: 0.43,
      min: 0,
      max: 1,
      step: 0.001,
    },
    color: { value: "#000000" },
  });
  const [hovered, setHovered] = useState(false);

  useCursor(hovered);

  const meshRef = useRef<THREE.Mesh>(null);
  const rootRef = useRef<THREE.Group>(null);
  const [isShowInformation, setIsShowInformation] = useState(false);

  const { contextSafe } = useGSAP();

  const getShortestTarget = (current: number) => {
    const twoPi = Math.PI * 2;
    return Math.round(current / twoPi) * twoPi;
  };

  const camera = useThree((state) => state.camera);

  const logFrontFaceSize = () => {
    const mesh = meshRef.current;
    if (!mesh) return;

    mesh.updateWorldMatrix(true, false);
    camera.updateWorldMatrix(true, false);

    const half = size / 2;

    const corners = [
      new THREE.Vector3(-half, -half, half),
      new THREE.Vector3(half, -half, half),
      new THREE.Vector3(half, half, half),
      new THREE.Vector3(-half, half, half),
    ];

    const points = corners.map((corner) => {
      // تبدیل از مختصات محلی به جهانی، بعد تصویر کردن با دوربین
      const ndc = corner.applyMatrix4(mesh.matrixWorld).project(camera);

      return {
        x: ((ndc.x + 1) / 2) * width,
        y: ((1 - ndc.y) / 2) * height,
      };
    });

    const xs = points.map(({ x }) => x);
    const ys = points.map(({ y }) => y);

    const widthPx = Math.max(...xs) - Math.min(...xs);
    const heightPx = Math.max(...ys) - Math.min(...ys);

    console.log(`[${tagName}] Front face (CSS px)`, {
      width: Number(widthPx.toFixed(2)),
      height: Number(heightPx.toFixed(2)),
    });
  };

  const showInformation = contextSafe(() => {
    const rootMesh = rootRef.current;
    const mesh = meshRef.current;
    if (!mesh || !rootMesh) return;

    gsap.killTweensOf(rootMesh.position);
    gsap.killTweensOf(mesh.rotation);

    if (!isShowInformation) {
      gsap.to(rootMesh.position, {
        x: showPositionCube[0],
        y: showPositionCube[1],
        z: showPositionCube[2],
        duration: 0.5,
        ease: "power3.inOut",
      });

      gsap.to(mesh.rotation, {
        x: getShortestTarget(mesh.rotation.x),
        y: getShortestTarget(mesh.rotation.y),
        z: getShortestTarget(mesh.rotation.z),
        duration: 1.2,
        ease: "power3.out",
        onComplete: logFrontFaceSize,
      });
      setActiveCubeId(cubeId);
    } else {
      setActiveCubeId(null);
      gsap.to(rootMesh.position, {
        x: position[0],
        y: position[1],
        z: position[2],
        duration: 0.5,
        ease: "power3.inOut",
      });
    }

    setIsShowInformation((prev) => !prev);
  });

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    if (!isShowInformation) {
      meshRef.current.rotation.x += delta * 0.1;
      meshRef.current.rotation.y += delta * 0.2;
      meshRef.current.rotation.z += delta * 0.4;
    }
  });

  const { width, height } = useThree((state) => state.size);

  return (
    <group ref={rootRef} position={position}>
      <mesh
        ref={meshRef}
        onClick={showInformation}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[size, size, size]} />
        <meshStandardMaterial
          color={materialProps.color}
          metalness={materialProps.metalness}
          roughness={materialProps.roughness}
        />
        {isShowInformation && (
          <Html position={[0, 0, size / 2 + 0.01]} center zIndexRange={[99, 0]}>
            {content}
          </Html>
        )}
      </mesh>
      {(activeCubeId === null || activeCubeId === cubeId) && (
        <CubeTag
          size={size}
          name={tagName}
          isOpen={isShowInformation}
          onClick={showInformation}
        />
      )}
    </group>
  );
};

export default InformationCube;
