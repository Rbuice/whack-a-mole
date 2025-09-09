import { createContext, useContext, useState } from "react";
const GameContext = createContext();
function randomMaker() {
  return Math.floor(Math.random() * 9);
}
export function GameProvider({ children }) {
  const [started, setStarted] = useState(false);
  const [score, setScore] = useState(0);
  const [active, setActive] = useState(randomMaker());
  const gamestate = started ? "playing" : "notplaying";

  const startGame = () => {
    setStarted(!started);
    setScore(0);
  };
  const addScore = () => {
    setScore(score + 1);
    setActive(randomMaker());
  };

  const value = { started, score, active, gamestate, startGame, addScore };
  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw Error("Game needs to be in Game Provider");
  }
  return context;
}
