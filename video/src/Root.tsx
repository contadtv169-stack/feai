import { Composition } from "remotion";
import { FEAIIntro } from "./compositions/FEAIIntro";

export const RemotionRoot = () => {
  return (
    <>
      <Composition id="FEAIIntro" component={FEAIIntro} durationInFrames={300} fps={30} width={1920} height={1080} />
    </>
  );
};
