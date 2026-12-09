import { NavLink, useNavigate } from "react-router";
import { useEffect } from "react";
import Icon from "./Icon"

function Nav({ name }) {
  const navigate = useNavigate();
  const handleKeyDown = (e) => {
    // console.log(e.key);
      if (e.key === 'Escape') {
        navigate("/"); 
      }
    };

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);
  
  return (
    <nav className="p-5 flex justify-between border-b-1">
      <NavLink to={name}>{name}</NavLink>
      <NavLink to="/"><Icon name={"House"} size={24}/></NavLink>
    </nav>
  );
}
export default Nav;
