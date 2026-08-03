import React from "react";
import { AbsoluteFill, CanvasImage, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { EFFECTS } from "./effects.gen";

const W = 1280, H = 720;
const SRC = staticFile("sample.svg");
const BY_NAME = Object.fromEntries(EFFECTS.map((e) => [e.name, e]));

// Only a serializable string crosses the props boundary; the effect descriptor
// (which holds functions) is looked up from the in-bundle map.
export const EffectDemo: React.FC<{ name: string }> = ({ name }) => {
  const entry = BY_NAME[name];
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const reveal = interpolate(frame, [6, durationInFrames * 0.8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const edge = reveal * W;
  return (
    <AbsoluteFill style={{ backgroundColor: "#0d1113" }}>
      <Img src={SRC} style={{ width: W, height: H, objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, width: edge, overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, width: W, height: H }}>
          <CanvasImage src={SRC} width={W} height={H} effects={[entry.effect]} />
        </div>
      </div>
      <div style={{ position: "absolute", top: 0, left: edge - 2, width: 4, height: H, backgroundColor: "#5fe4ff", boxShadow: "0 0 18px #5fe4ff" }} />
      <div style={{ position: "absolute", left: 28, bottom: 26, font: "700 26px 'Arial',sans-serif", color: "#0d1113", background: "#5fe4ff", padding: "8px 16px", borderRadius: 999 }}>{entry.title}</div>
      <div style={{ position: "absolute", right: 28, bottom: 26, font: "600 22px monospace", color: "#fff", background: "rgba(8,10,12,.6)", padding: "6px 12px", borderRadius: 999 }}>SOURCE</div>
    </AbsoluteFill>
  );
};
