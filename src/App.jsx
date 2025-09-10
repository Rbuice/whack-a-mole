import { useGame } from "./components/GameContext";
import Game from "./components/Game";
import Welcome from "./components/Welcome";
export default function App() {
  const { started } = useGame();
  if (started) {
    return (
      <>
        <div className="gamedisp">
          <Game />
        </div>
      </>
    );
  } else {
    return (
      <>
        <div>
          <Welcome />
        </div>
      </>
    );
  }
}
