import ColorBox from "./ColorBox";

export default function GameBoard({ colors, revealed, onBoxClick, blinkingIndex, disco }) {
  return (
    <div className="game-board">
      {colors.map((color, index) => (
        <ColorBox
          key={index}
          color={color}
          revealed={revealed[index]}
          onClick={() => onBoxClick(index)}
          blinking={blinkingIndex === index}
          disco={disco}
        />
      ))}
    </div>
  );
}
