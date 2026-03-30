import { useState } from 'react'
import './App.css'
import GameBoard from './components/GameBoard'
import Player from './components/Player'
import { determineWinner } from './determineWinner'

function App() {
    const [movesLog, setMovesLog] = useState<["X" | "O", number,number][]>([])
    const [players, setPlayers] = useState({
        X: "Player 1",
        O: "Player 2",
        draw: "Draw"
    })
    const activePlayer: "X" | "O" = (movesLog.length % 2 === 0) ? "X" : "O"

    const winner: "X" | "O" | null = determineWinner(movesLog)

    function playMove(row: number, column: number) {
        if (winner) return
        setMovesLog(prev => [...prev, [activePlayer ,row, column]])
    }

    function changePlayerName(player: "X" | "O", newName: string) {
        setPlayers(prev => ({...prev, [player]: newName}))
    }

    function resetGame() {
        setMovesLog([])
    }

    const message = winner ? `${players[winner]} wins!` : (movesLog.length === 9 ? "It's a draw!" : null)

  return (
    <>
      <main>
        <div id="game-container">
            <ol id="players" className="highlight-player">
                <Player name={players.X} symbol='X' isActive={activePlayer === 'X'} changePlayerName={(newName:string) => changePlayerName("X",newName)} />
                <Player name={players.O} symbol='O' isActive={activePlayer === 'O'} changePlayerName={(newName:string) => changePlayerName("X",newName)} />
            </ol>

            
            <GameBoard movesLog={movesLog} playMove={playMove}/>
            {(winner || movesLog.length === 9) && <div id="game-over">
                <h2>{message}</h2>
                <button onClick={resetGame}>Reset Game</button>
            </div>}
        </div>
        <div id="log">
            <h2>Moves Log</h2>
            <ol>
                {movesLog.map((move, index) => (
                    <li key={index}>{index+1}. {players[move[0]]} moved to ({move[1]}, {move[2]})</li>
                ))}
            </ol>
        </div>
      </main>
    </>
  )
}

export default App
