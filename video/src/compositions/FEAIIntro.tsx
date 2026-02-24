import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const FEAIIntro = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ fps, frame, config: { damping: 100 } });
  const opacity = interpolate(frame, [0, 30], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #0f172a, #0d9488, #84cc16)",
        color: "white",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Segoe UI"
      }}
    >
      <div style={{ textAlign: "center", transform: `scale(${scale})`, opacity }}>
        <h1 style={{ fontSize: 120, margin: 0 }}>FEAI</h1>
        <p style={{ fontSize: 42, marginTop: 20 }}>Com Deus no controle e a tecnologia em nossas mãos.</p>
      </div>
    </AbsoluteFill>
  );
};
