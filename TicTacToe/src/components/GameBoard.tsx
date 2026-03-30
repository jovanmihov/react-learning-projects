
type Cell = "X" | "O" | null

const initialBoard: Cell[][] = [
    [null, null, null],
    [null, null, null],
    [null, null, null]
]

export default function GameBoard({movesLog, playMove}:
    {
        movesLog: ["X" | "O",number, number][],
        playMove: (row: number, column: number) => void
    }){
    
    let board: Cell[][] = initialBoard.map(row => [...row])
    movesLog.forEach(move => {
        const [player, row, column] = move
        board[row][column] = player
    })

    function handleClick(rowIndex: number, columnIndex: number) {
        playMove(rowIndex, columnIndex)
    }

    return (
    <>
        <ol id="game-board">
            {board.map((row,rowIndex) =>(
                <ol key={rowIndex}>
                    
                    {row.map((cell,colmnIndex) => (
                        <button key={colmnIndex} onClick={() => handleClick(rowIndex,colmnIndex)} disabled={cell!=null}>{cell}</button>
                    ))}
                </ol>
            ))}
        </ol>
    </>)
}