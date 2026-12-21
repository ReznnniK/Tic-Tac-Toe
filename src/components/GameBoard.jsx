const initialBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

export default function GameBoard() {
  ///Grid 3x3
  return (
    <ol id="game-board">
      {initialBoard.map((row, index) => (
        <li key={index}>
          <ol>
            {row.map((symbol, colindex) => (
              <li key={colindex}>
                <button>{symbol}</button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}
