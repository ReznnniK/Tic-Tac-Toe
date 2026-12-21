import { useState } from "react";
const initialBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

export default function GameBoard({ onSelectSquare, currentSelectedPlayer }) {
  const [gameBoard, setGameBoard] = useState(initialBoard);

  ///Grid 3x3
  const handleClick = (rowIndex, colIndex) => {
    setGameBoard((prevGameBoard) => {
      // do not edit them directly, use deep copy prevGameBoard[rowIndex][colindex] = "X";<-wrong approach
      // because you updateing refernce type value immediatly even before hook is evaluating update
      // it can lead to bugs and side effects if you have multiple state updates
      const newGameBoard = [
        ...prevGameBoard.map((innerArray) => [...innerArray]), //deep copy by using spread and map
      ];
      newGameBoard[rowIndex][colIndex] = currentSelectedPlayer;
      return newGameBoard;
    });
    onSelectSquare();
  };
  return (
    <ol id="game-board">
      {gameBoard.map((row, rowIndex) => (
        <li key={rowIndex}>
          <ol>
            {row.map((symbol, colIndex) => (
              <li key={colIndex}>
                <button onClick={() => handleClick(rowIndex, colIndex)}>
                  {symbol}
                </button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}
