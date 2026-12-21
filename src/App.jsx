import Player from "./components/Player";
import GameBoard from "./components/GameBoard";
function App() {
  return (
    <main>
      <div id="game-container">
        {" "}
        <ol id="players">
          <Player playerName={"Player 1"} playerSymbol={"X"} />
          <Player playerName={"Player 2"} playerSymbol={"O"} />
        </ol>{" "}
        <GameBoard />
      </div>
      LOG SECTION
    </main>
  );
}

export default App;
