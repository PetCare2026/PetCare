import { useNavigate } from 'react-router-dom';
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
      <div className="pc-navbar__brand">
        <img src={logo} alt="PetCare" />
      </div>
      <button type="button" className="pc-navbar__logout" onClick={handleLogout}>
        <span>Cerrar sesión</span>
      </button>
    </header>
  );
}
