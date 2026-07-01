import { useState } from "react";


export default function Player({ initialName, symbol,isActive,onchangeName }) {

  const [playerName, setPlayerName] = useState(initialName);
  const [isEditing, setIsEditing] = useState(false);

  function handleEditClick() {
    setIsEditing((editing)=> !editing);
  
    onchangeName(symbol, playerName); // Call the onChangeName function with the symbol and new name when saving
  
  
  }

  function handleNameChange(event) {
    // get the new value from the input field and update the playerName state
    setPlayerName(event.target.value); // Update the playerName state with the new value from the input field

  }

  let editablePlayerName = <span className="player-name">{playerName}</span>;

  if (isEditing) {
    editablePlayerName = (
      <input type="text" required value={playerName} onChange={handleNameChange}></input>
    );

  }

  return (
    <li className={`player ${isActive ? "active" : ""}`}>
      <span className="player">
        {editablePlayerName}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={handleEditClick}>{isEditing ? "Save" : "Edit"}</button>
    </li>
  );
}