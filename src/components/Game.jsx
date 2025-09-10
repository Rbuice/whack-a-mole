import { useGame } from "./GameContext";
import Mole from "./Mole";
export default function Game() {
  const { score, startGame } = useGame();
  const moles = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  return (
    <div>
      <header>
        <h1>Whack a Mole</h1>
        <div className="scoreres">
          <h2 className="score">Score: {score}</h2>
          <button id="restart" className="restarter" onClick={startGame}>
            Restart
          </button>
        </div>
      </header>
      <div>
        <ul className="moleyard">
          {moles?.map((moleid, i) => (
            <Mole key={moleid} name={i} />
          ))}
        </ul>
      </div>
    </div>
  );
}
