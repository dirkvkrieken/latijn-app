import { NavLink } from "react-router";
import { useState } from "react";
import Level1 from "@/components/Latijn/Level1"

function eersteDeclinatie() {
  const [selectedLevel, setSelectedLevel] = useState(0);

  function selectLevel() {
    console.log("level 1 selected");
    setSelectedLevel(1);
  }
  return (
    selectedLevel === 0 ?
    <>
      <div className="p-5">
        <h2 className="text-xl">Eerste Declinatie</h2>
        <button onClick={selectLevel} className="block border-2 p-2 rounded-xl my-2 w-full" autoFocus>
          Level 1
        </button>
      </div>
    </>
    : selectedLevel === 1 ?
    <Level1 declinatie={1}/>
    : null
  );
}

export default eersteDeclinatie;
