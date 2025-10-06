import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Mi Proyecto</h2>
      <div className="links">
        <Link to="/">Inicio</Link>
        <Link to="/servicios">Servicios</Link>   {/* Nuevo enlace */}
        <Link to="/contacto">Contacto</Link>
        <Link to="/api">API Clima</Link>          {/* Nuevo enlace */}      
      </div>
    </nav>
  );
}

export default Navbar;
