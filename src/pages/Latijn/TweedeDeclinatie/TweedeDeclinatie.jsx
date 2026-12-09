import { useState } from "react";
import { NavLink } from "react-router";

import Level1 from "../../../components/Latijn/Level1";
import Level2 from "../../../components/Latijn/Level2";

function tweedeDeclinatie() {
  const [selectedLevel, setSelectedLevel] = useState(0);

  function selectLevel(levelNumber) {
    console.log("level selected: " + levelNumber);
    setSelectedLevel(levelNumber);
  }

  return (
    selectedLevel === 0 ? 
    <>
      <div>
        <h2 className="text-xl">Tweede Declinatie</h2>
        {/* <NavLink to="/latijn/tweededeclinatie/level1">Level 1</NavLink> */}
        <button onClick={() => selectLevel(1)} className="block border-2 p-2 rounded-xl my-2 w-full" autoFocus>
          Level 1
        </button>
        <button onClick={() => selectLevel(2)} className="block border-2 p-2 rounded-xl my-2 w-full" autoFocus>
          Level 2
        </button>
        {/* <NavLink to="/latijn/tweededeclinatie/level1">Level 1</NavLink> */}
      </div>
    </> : selectedLevel === 1 ?
    <Level1 declinatie={2} />
    : selectedLevel === 2 ?
    <Level2 declinatie={2} />
    : null
  );
}

export default tweedeDeclinatie;
