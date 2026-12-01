import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { totalItems } = useCart();
  const navClass = ({ isActive }) => `nav-link ${isActive ? 'active' : ''}`;

  return (
    <header className="site-header">
      <div className="container-xl">
        <nav className="navbar navbar-expand-lg px-0" aria-label="Navegación principal">
          <NavLink className="brand-mark" to="/" end>
            <span className="brand-symbol" aria-hidden="true">r/</span>
            <span>reactcesta</span>
          </NavLink>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#main-navigation" aria-controls="main-navigation" aria-expanded="false" aria-label="Abrir menú">
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="main-navigation">
            <div className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
              <NavLink className={navClass} to="/" end>Catálogo</NavLink>
              <NavLink className={navClass} to="/contacto">Contacto</NavLink>
              <NavLink className="nav-cart" to="/carrito" aria-label={`Carrito con ${totalItems} productos`}>
                Cesta <span className="cart-badge">{totalItems}</span>
              </NavLink>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
