import { HyattComposition } from "./Hyatt";
import { Shorts } from "./Shorts";
import { Profile } from "./Profile";
import { Still } from "remotion";
import { Banner } from "./Banner";
import { FatalMistakesComposition } from "./FatalMistakes";
import { MyComposition } from "./Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <FatalMistakesComposition />
      <HyattComposition />
      <Shorts />
      <Still
        id="FatalMistakesProfile"
        width={800}
        height={800}
        component={Profile}
        defaultProps={{ roundPreview: false }}
      />
      <Still
        id="FatalMistakesBanner"
        width={2560}
        height={1440}
        component={Banner}
      />
    </>
  );
};
