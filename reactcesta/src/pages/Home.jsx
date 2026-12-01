import { useState } from 'react';
import { Link } from 'react-router-dom';
import ProductList from '../components/ProductList';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

export default function Home() {
  const { addToCart } = useCart();
  const [notice, setNotice] = useState('');
  const handleAdd = (product) => {
    addToCart(product);
    setNotice(`${product.name} se sumó a tu cesta.`);
    window.setTimeout(() => setNotice(''), 2800);
  };

  return (
    <main>
      <section className="hero-section">
        <div className="container-xl position-relative">
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="eyebrow light">Catálogo consciente · edición 01</span>
              <h1>Elegir menos.<br /><em>Elegir mejor.</em></h1>
              <p>Objetos cotidianos, hechos para quedarse. Una colección de piezas útiles que le ponen intención a lo simple.</p>
              <div className="d-flex flex-wrap gap-3 mt-4">
                <a className="btn btn-light rounded-pill px-4" href="#catalogo-heading">Ver la selección <span aria-hidden="true">↓</span></a>
                <Link className="hero-text-link" to="/contacto">Hablemos <span aria-hidden="true">↗</span></Link>
              </div>
            </div>
            <div className="hero-art" aria-label="Composición visual con productos de la colección">
              <div className="hero-orbit orbit-one" />
              <div className="hero-orbit orbit-two" />
              <div className="hero-card hero-card-back"><img src={products[1].image} alt="Termo Norte de la colección" /></div>
              <div className="hero-card hero-card-front"><img src={products[0].image} alt="Bolso Costa de la colección" /><span>Hecho para el día a día</span></div>
              <div className="hero-sticker">01<br /><small>colección</small></div>
            </div>
          </div>
          <div className="hero-note"><span>↓</span> Diseñado con calma, pensado para durar</div>
        </div>
      </section>

      <section className="value-strip">
        <div className="container-xl row g-0">
          <div className="col-12 col-md-4 value-item"><span className="value-number">01</span><div><strong>Materiales honestos</strong><p>Elegimos texturas que envejecen bien.</p></div></div>
          <div className="col-12 col-md-4 value-item"><span className="value-number">02</span><div><strong>Compra con sentido</strong><p>Solo lo necesario, sin ruido alrededor.</p></div></div>
          <div className="col-12 col-md-4 value-item"><span className="value-number">03</span><div><strong>Hecho para acompañarte</strong><p>Diseño funcional que se adapta a ti.</p></div></div>
        </div>
      </section>

      <div className="container-xl page-content">
        {notice && <div className="toast-notice" role="status">{notice} <Link to="/carrito">Ver cesta</Link></div>}
        <ProductList products={products} onAdd={handleAdd} />
      </div>
    </main>
  );
}
