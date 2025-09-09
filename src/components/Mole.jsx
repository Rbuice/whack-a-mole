import { useGame } from "./GameContext";
export default function Mole({ name }) {
  const { active, addScore } = useGame();

  if (name === active) {
    return (
      <div>
        <img src="../../mole.png" alt="Mole" onClick={addScore} />
        <img src="../../hole.png" alt="Hole" />
      </div>
    );
  } else {
    return (
      <div>
        <img src="../../hole.png" alt="Hole" />
      </div>
    );
  }
}
