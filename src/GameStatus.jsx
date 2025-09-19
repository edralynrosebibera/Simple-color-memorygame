export default function GameStatus({ step }) {
  const COLOR_ORDER = [
    "pink", "blue", "red", "orange",
    "lightblue", "green", "lightgreen",
    "yellow", "violet"
  ];

  return (
    <div className="game-status">
      <h2 className="status-title">Find the colors as it follows:</h2>
      <div className="color-sequence">
        {COLOR_ORDER.map((color, index) => (
          <div
            key={index}
            className={`sequence-box ${step > index ? "done" : ""} ${step === index ? "current" : ""}`}
            style={{ backgroundColor: color }}
          ></div>
        ))}
      </div>
    </div>
  );
}
