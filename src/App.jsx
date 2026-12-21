import Player from "./components/Player";
import GameBoard from "./components/GameBoard";
import { useState } from "react";
function App() {
  const [selectedPlayer, setSelctedPlayer] = useState("X");

  const handleSelectSquare = () => {
    setSelctedPlayer((currentPlayer) => (currentPlayer === "X" ? "O" : "X"));
  };
  return (
    <main>
      <div id="game-container">
        {" "}
        <ol id="players" className="highlight-player">
          <Player
            playerName={"Player 1"}
            playerSymbol={"X"}
            isActive={selectedPlayer === "X"}
          />
          <Player
            playerName={"Player 2"}
            playerSymbol={"O"}
            isActive={selectedPlayer === "O"}
          />
        </ol>{" "}
        <GameBoard
          onSelectSquare={handleSelectSquare}
          currentSelectedPlayer={selectedPlayer}
        />
      </div>
      LOG SECTION
    </main>
  );
}

export default App;
