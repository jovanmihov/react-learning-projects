type Player = "X" | "O";
type Cell = Player | null;

const WINNING_LINES = [
  // rows
  [
    [0, 0],
    [0, 1],
    [0, 2],
  ],
  [
    [1, 0],
    [1, 1],
    [1, 2],
  ],
  [
    [2, 0],
    [2, 1],
    [2, 2],
  ],
  // cols
  [
    [0, 0],
    [1, 0],
    [2, 0],
  ],
  [
    [0, 1],
    [1, 1],
    [2, 1],
  ],
  [
    [0, 2],
    [1, 2],
    [2, 2],
  ],
  // diagonals
  [
    [0, 0],
    [1, 1],
    [2, 2],
  ],
  [
    [0, 2],
    [1, 1],
    [2, 0],
  ],
] as const;

export function determineWinner(movesLog: ["X" | "O", number,number][]): Player | null {
  const board: Cell[][] = [
    [null, null, null],
    [null, null, null],
    [null, null, null],
  ];

  for (const move of movesLog) {
    board[move[1]][move[2]] = move[0];
  }

  for (const line of WINNING_LINES) {
    const [[r1, c1], [r2, c2], [r3, c3]] = line;

    const first = board[r1][c1];

    if (
      first !== null &&
      first === board[r2][c2] &&
      first === board[r3][c3]
    ) {
      return first;
    }
  }

  return null;
}