import React from "react";
import { Composition } from "remotion";
import { EFFECTS } from "./effects.gen";
import { EffectDemo } from "./EffectDemo";

export const Root: React.FC = () => (
  <>
    {EFFECTS.map((e) => (
      <Composition key={e.name} id={`effect-${e.name}`} component={EffectDemo}
        durationInFrames={60} fps={30} width={1280} height={720}
        defaultProps={{ name: e.name }} />
    ))}
  </>
);
