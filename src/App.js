import { useState, useEffect } from "react";
import GameBoard from "./GameBoard";
import GameStatus from "./GameStatus";

const COLOR_ORDER = [
  "pink", "blue", "red", "orange",
  "lightblue", "green", "lightgreen",
  "yellow", "violet"
];

export default function App() {
  const [shuffledColors, setShuffledColors] = useState([]);
  const [revealed, setRevealed] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [blinkingIndex, setBlinkingIndex] = useState(null);
  const [disco, setDisco] = useState(false);

  function shuffleColors() {
    const shuffled = [...COLOR_ORDER].sort(() => Math.random() - 0.5);
    setShuffledColors(shuffled);
    setRevealed(Array(shuffled.length).fill(false));
    setCurrentStep(0);
    setBlinkingIndex(null);
    setDisco(false);
  }

  useEffect(() => {
    shuffleColors();
  }, []);

  function handleBoxClick(index) {
    if (revealed[index] || blinkingIndex !== null || disco) return;

    setBlinkingIndex(index);

    setTimeout(() => {
      const selectedColor = shuffledColors[index];

      if (selectedColor === COLOR_ORDER[currentStep]) {
        const newRevealed = [...revealed];
        newRevealed[index] = true;
        setRevealed(newRevealed);

        if (currentStep === COLOR_ORDER.length - 1) {
          setTimeout(() => {
          alert("🎉 Congrats! You completed the sequence!");
          setDisco(true);
          setTimeout(() => {
          shuffleColors();
        }, 1500); 
      }, 500);
} else {
  setCurrentStep(prev => prev + 1);
}
      } else {
        setTimeout(() => {
          setRevealed(Array(shuffledColors.length).fill(false));
          setCurrentStep(0);
        }, 500);
      }

      setBlinkingIndex(null);
    }, 500);
  }

  return (
    <div>
      <GameStatus step={currentStep} />
      {shuffledColors.length > 0 && (
        <GameBoard
          colors={shuffledColors}
          revealed={revealed}
          onBoxClick={handleBoxClick}
          blinkingIndex={blinkingIndex}
          disco={disco}
        />
      )}
    </div>
  );
}
