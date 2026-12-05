import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { useControls } from "leva";
import { BlendFunction, KernelSize, VignetteTechnique } from "postprocessing";
import { HalfFloatType, UnsignedByteType } from "three";

const blendOptions = Object.fromEntries(
  Object.entries(BlendFunction).filter(
    ([name, value]) =>
      typeof value === "number" && name !== "SKIP" && name !== "SET",
  ),
) as Record<string, BlendFunction>;

const Effect = () => {
  const composer = useControls(
    "Composer",
    {
      enabled: true,
      multisampling: { value: 8, options: [0, 2, 4, 8] },
      frameBufferType: {
        value: HalfFloatType,
        options: {
          "Half Float (HDR)": HalfFloatType,
          "Unsigned Byte": UnsignedByteType,
        },
      },
      depthBuffer: true,
      stencilBuffer: false,
      autoClear: true,
      renderPriority: { value: 1, min: 1, max: 10, step: 1 },
      enableNormalPass: false,
      resolutionScale: { value: 1, min: 0.25, max: 1, step: 0.05 },
    },
    { collapsed: true },
  );

  const { enabled: bloomEnabled, ...bloomProps } = useControls(
    "Bloom",
    {
      enabled: true,
      intensity: { value: 0.67, min: 0, max: 5, step: 0.01 },
      luminanceThreshold: { value: 0, min: 0, max: 3, step: 0.01 },
      luminanceSmoothing: { value: 0.03, min: 0, max: 1, step: 0.01 },
      opacity: { value: 1, min: 0, max: 1, step: 0.01 },
      blendFunction: { value: BlendFunction.ADD, options: blendOptions },

      mipmapBlur: true,
      radius: { value: 0.85, min: 0, max: 1, step: 0.01 },
      levels: { value: 8, min: 1, max: 10, step: 1 },

      kernelSize: {
        value: KernelSize.LARGE,
        options: {
          "Very Small": KernelSize.VERY_SMALL,
          Small: KernelSize.SMALL,
          Medium: KernelSize.MEDIUM,
          Large: KernelSize.LARGE,
          "Very Large": KernelSize.VERY_LARGE,
          Huge: KernelSize.HUGE,
        },
      },
      resolutionScale: { value: 0.5, min: 0.1, max: 1, step: 0.05 },
      resolutionX: { value: -1, min: -1, max: 2048, step: 1 },
      resolutionY: { value: -1, min: -1, max: 2048, step: 1 },
    },
    { collapsed: true },
  );

  const { enabled: vignetteEnabled, ...vignetteProps } = useControls(
    "Vignette",
    {
      enabled: true,
      offset: { value: 0.5, min: 0, max: 1, step: 0.01 },
      darkness: { value: 0.5, min: 0, max: 1, step: 0.01 },
      opacity: { value: 1, min: 0, max: 1, step: 0.01 },
      blendFunction: { value: BlendFunction.NORMAL, options: blendOptions },
      technique: {
        value: VignetteTechnique.DEFAULT,
        options: {
          Default: VignetteTechnique.DEFAULT,
          Eskil: VignetteTechnique.ESKIL,
        },
      },
    },
    { collapsed: true },
  );

  const { enabled, enableNormalPass, resolutionScale, ...composerProps } =
    composer;

  if (!enabled || (!bloomEnabled && !vignetteEnabled)) return null;

  return (
    <EffectComposer
      {...composerProps}
      enableNormalPass={enableNormalPass}
      resolutionScale={enableNormalPass ? resolutionScale : undefined}
    >
      <>
        {bloomEnabled && <Bloom {...bloomProps} />}
        {vignetteEnabled && <Vignette {...vignetteProps} />}
      </>
    </EffectComposer>
  );
};

export default Effect;
