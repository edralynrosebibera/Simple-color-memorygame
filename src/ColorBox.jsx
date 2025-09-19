export default function ColorBox({ color, revealed, onClick, blinking, disco }) {
  return (
    <div className="flip-card" onClick={onClick}>
      <div
        className={`flip-card-inner ${revealed ? "flipped" : ""} ${blinking ? "pulse" : ""} ${disco ? "disco" : ""}`}
      >
        <div className="flip-card-front"></div>
        <div
          className="flip-card-back"
          style={{ backgroundColor: color }}
        ></div>
      </div>
    </div>
  );
}
