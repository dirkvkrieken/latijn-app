import { Outlet, useLocation } from "react-router";
import Nav from "../components/Nav";

const Layout = () => {
  const location = useLocation();

  return (
    <div className="max-w-md m-auto mt-10 border-2 border-border rounded-2xl bg-gradient">
      {location.pathname !== "/" ? (
        <Nav name={location.pathname.startsWith("/latijn") ? "latijn" : ""} />
      ) : (
        ""
      )}
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
