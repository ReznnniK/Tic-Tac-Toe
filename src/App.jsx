function App() {
  return (
    <main>
      <div id="game-container">
        {" "}
        <ol id="players">
          PLAYERS_SECTION
          <li>
            <span className="player-name">player1</span>
            <span className="player-symbol">X</span>
          </li>
          <li>
            <span className="player-name">player2</span>
            <span className="player-symbol">O</span>
          </li>
        </ol>{" "}
        GAME_BOARD_SECTION
      </div>
      LOG SECTION
    </main>
  );
}

export default App;
