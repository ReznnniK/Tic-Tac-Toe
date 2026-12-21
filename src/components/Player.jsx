import { useState } from "react";

export default function Player({ playerName, playerSymbol }) {
  const [isEditing, setIsEditing] = useState(false);
  const editPlayerName = () => setIsEditing(!isEditing);
  return (
    <li>
      <span className="player">
        {isEditing ? (
          <input className="player-name" placeholder="Edit Here"></input>
        ) : (
          <span className="player-name">{playerName}</span>
        )}
        <span className="player-symbol">{playerSymbol}</span>
      </span>
      <button onClick={editPlayerName}>Edit</button>
    </li>
  );
}
