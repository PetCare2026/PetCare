import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import logo from '../assets/images/logo-navbar.png';
import './NavBar.css';

/** PetCare/NavBar: marca a la izquierda y "Cerrar sesión" a la derecha. */
export function NavBar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="pc-navbar">
      <Link to="/dashboard" className="pc-navbar__brand" aria-label="PetCare — Ir al inicio">
        <img src={logo} alt="PetCare" />
      </Link>
      <button type="button" className="pc-navbar__logout" onClick={handleLogout}>
        <span>Cerrar sesión</span>
      </button>
    </header>
  );
}
