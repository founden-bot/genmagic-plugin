// Remotion composition that renders scenes produced by generate-remotion-assets.mjs
import React from "react";
import { AbsoluteFill, OffthreadVideo, Series } from "remotion";

export interface BatchScene {
  id: string;
  caption: string;
  durationInFrames: number;
  videoUrl: string | null;
}

export const BatchReel: React.FC<{ scenes: BatchScene[] }> = ({ scenes }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a", fontFamily: "Inter, sans-serif" }}>
      <Series>
        {scenes.map((scene) => (
          <Series.Sequence key={scene.id} durationInFrames={scene.durationInFrames}>
            <AbsoluteFill>
              {scene.videoUrl ? (
                <OffthreadVideo
                  src={scene.videoUrl}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : null}
              <AbsoluteFill
                style={{
                  justifyContent: "flex-end",
                  alignItems: "center",
                  padding: "0 64px 180px",
                }}
              >
                <div
                  style={{
                    backgroundColor: "rgba(0, 0, 0, 0.65)",
                    color: "#ffffff",
                    padding: "18px 28px",
                    borderRadius: 16,
                    fontSize: 44,
                    fontWeight: 700,
                    textAlign: "center",
                  }}
                >
                  {scene.caption}
                </div>
              </AbsoluteFill>
            </AbsoluteFill>
          </Series.Sequence>
        ))}
      </Series>
    </AbsoluteFill>
  );
};
