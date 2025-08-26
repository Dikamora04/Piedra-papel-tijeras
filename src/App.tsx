import { useMemo } from "react";
import { STEPS } from "./constants/steps";
import PlayModule from "./modules/PlayModules";
import SelectionModule from "./modules/SelectionModule";
import useGameStore from "./store/GameStore";
import GameOverModule from "./modules/GameOverModule";
import Score from "./components/Score";

const renderModule = (step: STEPS) => {
  switch (step) {
    case STEPS.SELECTION:
      return <SelectionModule/>
    case STEPS.PLAY:
      return <PlayModule/>
    case STEPS.GAMEOVER:
      return <GameOverModule/>
    default:
      return null;
  }
}

function App() {
  const step = useGameStore(state => state.step);
  const module = useMemo(() => renderModule(step), [step]);

  return (
    <>
    <h1 className="text-center font-extrabold text-5xl pt-12 text-cyan-600  font-mono">Piedra, Papel o Tijera</h1>
    <br></br>
    <Score/>
      {module}

    <span className="text-rose-500 font-extrabold">Diana Morales</span>
    </>
  )
}

export default App
