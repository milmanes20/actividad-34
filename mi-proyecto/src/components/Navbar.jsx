import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav>
      <Link to="/home" className={({isActive})=> isActive? "active": ""}>Inicio</Link>
      <Link to="/contacto" className={({isActive})=> isActive? "active": ""}>Contacto</Link>
    </nav>
  );
};

export default Navbar;
