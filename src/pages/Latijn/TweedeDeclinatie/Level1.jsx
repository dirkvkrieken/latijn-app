import data from "../../../data/tweededeclinatie.json";
// import { NavLink } from "react-router";

function level1() {
  console.log("level 1 loaded");
  return (
    <>
      <div>
        <h2 className="text-xl">Tweede Declinatie</h2>
        {/* <NavLink to="/latijn/eerstedeclinatie/level1">Level 1</NavLink> */}
        <table className=" border-collapse">
          <thead>
            <tr className="border-b">
              <th></th>
              <th>Enkelvoud</th>
              <th>Meervoud</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(data.vormen).map(([vormnaam, vorm]) => (
              <tr className="p-5" key={vormnaam}>
                <td>{vormnaam}</td>
                <td className="border-l-1">{vorm.ev}</td>
                <td>{vorm.mv}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default level1;
