import { useState, useEffect } from "react";
import Card from "./components/Card";
import "./App.css";

function App() {
  const emojis = ["🍎", "🚗", "🐶", "🎈", "⭐", "⚽", "🎵", "🌸"];

  const createCards = () => {
    return [...emojis, ...emojis]
      .map((emoji) => ({
        id: crypto.randomUUID(),
        emoji,
        flipped: false,
        matched: false,
      }))
      .sort(() => Math.random() - 0.5);
  };
  const [cards, setCards] = useState(createCards());
  const [firstCard, setFirstCard] = useState(null);
  const [secondCard, setSecondCard] = useState(null);
  const [moves, setMoves] = useState(0);
  const [disabled, setDisabled] = useState(false);
  const [time, setTime] = useState(0);

  const [gameStarted, setGameStarted] = useState(false);
  const gameWon = cards.every((card) => card.matched);

  const handleCardClick = (clickedCard) => {
    if (!gameStarted) {
      setGameStarted(true);
    }

    if (clickedCard.flipped || clickedCard.matched || disabled) return;

    const updatedCards = cards.map((card) =>
      card.id === clickedCard.id ? { ...card, flipped: true } : card,
    );

    setCards(updatedCards);

    if (!firstCard) {
      setFirstCard(clickedCard);
    } else if (!secondCard) {
      setSecondCard(clickedCard);
      setMoves((prev) => prev + 1);
    }
  };
  useEffect(() => {
    if (!firstCard || !secondCard) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDisabled(true);

    if (firstCard.emoji === secondCard.emoji) {
      setCards((prevCards) =>
        prevCards.map((card) =>
          card.emoji === firstCard.emoji ? { ...card, matched: true } : card,
        ),
      );

      setFirstCard(null);
      setSecondCard(null);
      setDisabled(false);
    } else {
      setTimeout(() => {
        setCards((prevCards) =>
          prevCards.map((card) =>
            card.id === firstCard.id || card.id === secondCard.id
              ? { ...card, flipped: false }
              : card,
          ),
        );

        setFirstCard(null);
        setSecondCard(null);
        setDisabled(false);
      }, 1000);
    }
  }, [firstCard, secondCard]);
  useEffect(() => {
    if (!gameStarted || gameWon) return;

    const timer = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [gameStarted, gameWon]);

  const restartGame = () => {
    setCards(createCards());
    setFirstCard(null);
    setSecondCard(null);
    setMoves(0);

    setDisabled(false);
    setTime(0);
    setGameStarted(false);
  };

  if (gameWon) {
    return (
      <div className="container">
        <div className="winner">
          <h2>🎉 Congratulations! 🎉</h2>
          <h3>You Won!</h3>

          <p>Total Moves: {moves}</p>

          <p>
            Time: {String(Math.floor(time / 60)).padStart(2, "0")}:
            {String(time % 60).padStart(2, "0")}
          </p>

          <button onClick={restartGame}>Play Again</button>
        </div>
      </div>
    );
  }
  return (
    <div className="container">
      <h1>Memory Card Matching Game</h1>

      <div className="game-info">
        <p>Moves: {moves}</p>

        <p>
          Time: {String(Math.floor(time / 60)).padStart(2, "0")}:
          {String(time % 60).padStart(2, "0")}
        </p>

        <button onClick={restartGame}>Restart</button>
      </div>

      <div className="game-board">
        {cards.map((card) => (
          <Card
            key={card.id}
            value={card}
            onClick={() => handleCardClick(card)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
