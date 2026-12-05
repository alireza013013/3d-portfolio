// import { OrbitControls } from "@react-three/drei";
import { useControls } from "leva";
import { Perf } from "r3f-perf";

// import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import Sun from "./sun";
import Lighting from "./lighting";
import CubeShell from "./cubeShell/index";
import InformationCube from "./InformationCube";
import Explore from "./explore";
import CompanyCube from "./companyCube";
import Skill from "./skill";
import ProjectCube from "./projectCube";
import { useState } from "react";
import { useThree } from "@react-three/fiber";
import { webProjects, motionProjects } from "../../../constant/index";

import { MathUtils, PerspectiveCamera } from "three";

const Experience = () => {
  const { backgroundColor } = useControls(
    "Environment",
    {
      backgroundColor: { value: "#17212a" },
    },
    { collapsed: true },
  );

  // const { size } = useThree();
  // const showPositionCube: [number, number, number] =
  //   size.width < 600 ? [0, 0, 18.5] : [0, 0, 17];
  // const [activeCubeId, setActiveCubeId] = useState<string | null>(null);

  const { width, height } = useThree((state) => state.size);
  const camera = useThree((state) => state.camera);
  const [activeCubeId, setActiveCubeId] = useState<string | null>(null);

  if (!(camera instanceof PerspectiveCamera)) {
    throw new Error("Experience requires a PerspectiveCamera");
  }

  const designSize = 320;
  const cubeSize = 2.2;
  const gutter = 12;
  const cameraZ = width < 600 ? 24 : 20;

  const facePx = Math.max(
    1,
    Math.min(designSize, width - 2 * gutter, height - 2 * gutter),
  );

  const halfFov = MathUtils.degToRad(camera.fov) / 2;
  const distanceToFace =
    (cubeSize * height * camera.zoom) / (2 * facePx * Math.tan(halfFov));

  const showPositionCube: [number, number, number] = [
    0,
    0,
    cameraZ - distanceToFace - cubeSize / 2,
  ];
  console.log("showPositionCube", showPositionCube);

  const contentScale = facePx / designSize;

  return (
    <>
      <Perf position="top-left" />
      {/* <OrbitControls enableZoom /> */}
      {/* <axesHelper args={[5]} /> */}

      <color args={[backgroundColor]} attach="background" />

      {/* <EffectComposer>
        <Bloom
          intensity={1.2}
          luminanceThreshold={0.8}
          luminanceSmoothing={0.3}
          mipmapBlur
        />
        <Vignette eskil={false} offset={0.25} darkness={0.85} />
      </EffectComposer> */}
      <Lighting />

      <Sun />

      <InformationCube
        tagName="Explore"
        position={[4.6, 3.1, 6]}
        content={<Explore />}
        showPositionCube={showPositionCube}
        cubeId="information"
        activeCubeId={activeCubeId}
        setActiveCubeId={setActiveCubeId}
      />
      <InformationCube
        tagName="Skill"
        position={[4.5, -4, 6]}
        content={<Skill />}
        showPositionCube={showPositionCube}
        cubeId="skill"
        activeCubeId={activeCubeId}
        setActiveCubeId={setActiveCubeId}
      />

      <CompanyCube
        position={[-1.6, 6, 6]}
        size={2.2}
        showPositionCube={showPositionCube}
        cubeId="company"
        activeCubeId={activeCubeId}
        setActiveCubeId={setActiveCubeId}
      />

      <ProjectCube
        position={[-1.8, -6.2, 6]}
        size={2.2}
        showPositionCube={showPositionCube}
        nameTag="Web App"
        cubeId="webApplication"
        activeCubeId={activeCubeId}
        projects={webProjects}
        setActiveCubeId={setActiveCubeId}
      />

      <ProjectCube
        position={[-5, 0, 6]}
        size={2.2}
        showPositionCube={showPositionCube}
        nameTag="3D Project"
        cubeId="3dProject"
        activeCubeId={activeCubeId}
        projects={motionProjects}
        setActiveCubeId={setActiveCubeId}
      />

      <CubeShell
        cubeCount={220}
        shellRadius={4.2}
        position={[0, 0, 0]}
        baseCubeSize={1.8}
        rotationSpeed={[0.02, 0.14, 0.01]}
        folderName="Inner Shell"
      />

      <CubeShell
        cubeCount={140}
        shellRadius={6.2}
        position={[0, 0, 0]}
        baseCubeSize={2.2}
        rotationSpeed={[-0.015, -0.07, 0.02]}
        folderName="Middle Shell"
      />

      <CubeShell
        cubeCount={70}
        shellRadius={8.5}
        position={[0, 0, 0]}
        baseCubeSize={3.0}
        rotationSpeed={[0.01, 0.03, -0.015]}
        folderName="Outer Shell"
      />

      <CubeShell
        cubeCount={30}
        shellRadius={16}
        position={[0, 0, 0]}
        baseCubeSize={4.0}
        rotationSpeed={[0.002, 0.006, -0.003]}
        folderName="Outer Shell 1"
      />
    </>
  );
};

export default Experience;
