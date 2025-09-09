import { useState } from "react";
export default function Player({ initialName, symbol, isactive, onChangeName }) {

    const [playerName, setPlayerName] = useState(initialName);
    const [isEditing, setIsEditing] = useState(false);

    function handleChange(event) {
        setPlayerName(event.target.value);
      

    }

    function HandleEditClick() {
        setIsEditing((editing) => !editing);
          if (isEditing) {
            onChangeName(symbol, playerName);
        }
    }

    return (
        <li className={isactive ? "active" : undefined}>
            <span className="player">
                {isEditing ? <input type="text" required value={playerName} onChange={handleChange}></input> : <span className="player-name">{playerName}</span>}

                <span className="player-symbol">{symbol}</span>
            </span>
            <button onClick={HandleEditClick}>{isEditing ? "Save" : "Edit"}</button>
        </li>
    );
}