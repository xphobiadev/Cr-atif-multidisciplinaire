export default function AuroraBackground() {
  return (
    <>
      <div className="ambient-glow"></div>
      <canvas
        id="bg-canvas"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          zIndex: -2,
          pointerEvents: "none",
        }}
      ></canvas>

      <div className="aurora">
        <div className="grid-bg"></div>
      </div>
    </>
  );
}

