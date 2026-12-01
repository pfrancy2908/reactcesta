import { Link } from 'react-router-dom';
import { formatPrice } from '../data/products';
import { useCart } from '../context/CartContext';

export default function CartPanel({ compact = false }) {
  const { items, totalPrice, increase, decrease, remove, clear } = useCart();

  if (items.length === 0) {
    return (
      <div className="empty-state text-center">
        <span className="empty-icon" aria-hidden="true">○</span>
        <h2>Tu cesta está esperando</h2>
        <p>Agrega una pieza del catálogo y aparecerá aquí.</p>
        <Link to="/" className="btn btn-dark rounded-pill">Explorar catálogo</Link>
      </div>
    );
  }

  return (
    <div className={`cart-panel ${compact ? 'cart-panel-compact' : ''}`}>
      <div className="cart-items">
        {items.map((item) => (
          <article className="cart-item" key={item.id}>
            <img src={item.image} alt="" className="cart-item-image" />
            <div className="cart-item-info">
              <div className="d-flex justify-content-between gap-2">
                <h3>{item.name}</h3>
                <button type="button" className="remove-button" onClick={() => remove(item.id)} aria-label={`Eliminar ${item.name}`}>×</button>
              </div>
              <span className="cart-item-price">{formatPrice(item.price)}</span>
              <div className="quantity-control" aria-label={`Cantidad de ${item.name}`}>
                <button type="button" onClick={() => decrease(item.id)} aria-label="Disminuir cantidad">−</button>
                <span>{item.quantity}</span>
                <button type="button" onClick={() => increase(item.id)} aria-label="Aumentar cantidad">+</button>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="cart-summary">
        <div className="d-flex justify-content-between"><span>Subtotal</span><strong>{formatPrice(totalPrice)}</strong></div>
        <small>Envío calculado al confirmar la compra.</small>
        {!compact && <div className="d-flex flex-wrap gap-2 mt-4"><Link to="/contacto" className="btn btn-dark rounded-pill flex-grow-1">Continuar</Link><button type="button" className="btn btn-outline-secondary rounded-pill" onClick={clear}>Vaciar</button></div>}
      </div>
    </div>
  );
}
