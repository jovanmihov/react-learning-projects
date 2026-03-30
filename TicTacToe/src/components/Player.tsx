import { useState } from "react"

export default function Player({name, symbol, isActive, changePlayerName}: 
    {name: string, symbol: string, isActive: boolean, changePlayerName: (newName: string) => void}) {
    const [isEditing, setIsEditing] = useState(false)

    function handleEdit(){
        setIsEditing(prev => !prev)
        console.log(isActive)
    }

    function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
        changePlayerName(event.target.value)
    }
    function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
        if (event.key === 'Enter') setIsEditing(false)
    }

    let displayName = <span className="player-name">{name}</span>
    if (isEditing) {
        displayName = <input type="text" value={name} onChange={handleChange} onKeyDown={handleKeyDown} />
    }

    return (<>
        <li className={isActive ? 'active' : undefined}>
            <span className="player">
                {displayName}
                <span className="player-symbol">{symbol}</span>
            </span>
            
            <button onClick={handleEdit}> {isEditing? 'Save' : 'Edit'} </button>
        </li>
    </>)
}