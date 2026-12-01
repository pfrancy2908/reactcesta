import { Link } from 'react-router-dom';
import CartPanel from '../components/CartPanel';

export default function CartPage() {
  return (
    <main className="container-xl page-content inner-page">
      <div className="inner-heading">
        <span className="eyebrow">Tu selección</span>
        <h1>La cesta, a tu ritmo.</h1>
        <p>Revisa tus piezas, ajusta cantidades o vuelve al catálogo cuando quieras.</p>
      </div>
      <CartPanel />
      <div className="back-link-wrap"><Link to="/">← Volver al catálogo</Link></div>
    </main>
  );
}
