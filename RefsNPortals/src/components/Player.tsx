import { useState, useRef } from 'react';

export default function Player() {
    const inputValue = useRef<HTMLInputElement>(null);
    const [name,setName] = useState("unknown entity");

    function handleClick(){
        setName(inputValue.current?.value || "unknown entity");
        inputValue.current!.value = "";
    }

  return (
    <section id="player">
      <h2>Welcome {name}</h2>
      <p>
        <input type="text" ref={inputValue} />
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}
