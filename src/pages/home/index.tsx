import { useEffect, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Leva, useControls } from "leva";

import Experience from "../../components/home/experience/index.tsx";

function CameraController() {
  const { camera, size } = useThree();

  const {
    mobileX,
    mobileY,
    mobileZ,
    desktopX,
    desktopY,
    desktopZ,
    breakpoint,
  } = useControls("Camera", {
    breakpoint: {
      value: 600,
      min: 300,
      max: 1200,
      step: 10,
    },
    mobileX: { value: 0, min: -10, max: 10, step: 0.1 },
    mobileY: { value: 0, min: -10, max: 10, step: 0.1 },
    mobileZ: { value: 24, min: 5, max: 50, step: 0.1 },
    desktopX: { value: 0, min: -10, max: 10, step: 0.1 },
    desktopY: { value: 0, min: -10, max: 10, step: 0.1 },
    desktopZ: { value: 20, min: 5, max: 50, step: 0.1 },
  });

  useEffect(() => {
    const isMobile = size.width < breakpoint;

    if (isMobile) {
      camera.position.set(mobileX, mobileY, mobileZ);
    } else {
      camera.position.set(desktopX, desktopY, desktopZ);
    }

    camera.updateProjectionMatrix();
  }, [
    size.width,
    breakpoint,
    mobileX,
    mobileY,
    mobileZ,
    desktopX,
    desktopY,
    desktopZ,
    camera,
  ]);

  return null;
}

export default function Home() {
  const [showDebug, setShowDebug] = useState(
    () => window.location.hash === "#debug",
  );

  useEffect(() => {
    const syncDebug = () => {
      setShowDebug(window.location.hash === "#debug");
    };

    window.addEventListener("hashchange", syncDebug);
    return () => window.removeEventListener("hashchange", syncDebug);
  }, []);

  return (
    <>
      <Leva hidden={!showDebug} />
      <Canvas camera={{ position: [0, 0, 20] }}>
        <CameraController />
        <Experience />
      </Canvas>
    </>
  );
}
