import { NavLink } from "react-router";
import { useRef, useEffect } from "react";

function Latijn() {
  const linkRef = useRef(null);

  useEffect(() => {
    linkRef.current?.focus();
  });

  return (
    <>
      <div>
        <h2 className="text-4xl">Declinaties</h2>
        <NavLink
          className="block border-2 rounded-xl p-5 text-xl"
          to="/latijn/eerstedeclinatie" ref={linkRef}
        >
          Eerste Declinatie
        </NavLink>
        <NavLink
          className="block border-2 rounded-xl p-5 text-xl"
          to="/latijn/tweededeclinatie"
        >
          Tweede Declinatie
        </NavLink>
      </div>
    </>
  );
}

export default Latijn;
