import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ cartCount, userLogged, setUserLogged }) {
  const nav = useNavigate();
  return (
    <nav className="navbar">
      <div className="nav-left">
        <h1 className="logo" onClick={() => nav("/")}>WebyRedesJaz</h1>
      </div>
      <ul className="nav-links">
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/products">Servicios</Link></li>
        <li><Link to="/cart">Carrito ({cartCount})</Link></li>
        <li>
          {userLogged ? (
            <button className="ghost" onClick={() => setUserLogged(false)}>Logout</button>
          ) : (
            <button className="primary" onClick={() => setUserLogged(true)}>Login</button>
          )}
        </li>
      </ul>
    </nav>
  );
}
