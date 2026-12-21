import { useState } from "react";

export default function Player({ playerName, playerSymbol, isActive }) {
  const [nameState, setName] = useState(playerName);
  const [isEditing, setIsEditing] = useState(false);
  const editPlayerName = () => {
    setIsEditing((editing) => !editing);
    //playerName = newName ? newName : playerName;
  };
  const handleChange = (event) => setName(event.target.value);
  return (
    <li className={isActive ? "active" : undefined}>
      <span className="player">
        {isEditing ? (
          <input
            className="player-name"
            type="text"
            required
            placeholder="Edit Here"
            value={nameState}
            onChange={handleChange}
            /**2 way binding updating state in element and assigning to same element */
          ></input>
        ) : (
          <span className="player-name">{nameState}</span>
        )}
        <span className="player-symbol">{playerSymbol}</span>
      </span>
      <button onClick={editPlayerName}>{!isEditing ? "Edit" : "Save"}</button>
    </li>
  );
}
