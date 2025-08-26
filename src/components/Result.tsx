import { STATUS } from "../constants/status";
import { Status } from "../types/status";


interface ResultProps {
    status: Status | null;
}

export const Result: React.FC<ResultProps> = ({ status }) => {
    switch(status) {
        case STATUS.WIN:
            return <span className="text-3xl text-center text-green-600 block">Ganaste!</span>
        case STATUS.LOSE:
            return <span className="text-3xl text-center block text-red-600">Perdiste!</span>
        case STATUS.DRAW:
            return <span className="text-3xl text-center block text-teal-600">Empate!</span>
        default:
            return null;
    }
}