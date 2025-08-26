import useScoreStore from "../store/ScoreStore"


const Score = () => {
    const [score, maxScore] = useScoreStore(state => [state.score, state.maxScore]);

    return (
        <div className="w-80 m-auto flex justify-around py-12 italic">
            <h3 className="text-2xl">Puntaje: {score}</h3>
            <h3 className="text-2xl">Puntaje mas alto: {maxScore}</h3>
        </div>
    )
}

export default Score;