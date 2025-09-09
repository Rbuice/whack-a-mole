import { useGame } from "./GameContext";
export default function Welcome() {
  const { startGame } = useGame();

  return (
    <header>
      <h1>Whack a Mole</h1>
      <p>
        Click on the moles to increase score. Click restart to start game over
      </p>
      <button id="start" className="starter" onClick={startGame}>
        Start Game
      </button>
    </header>
  );
}
