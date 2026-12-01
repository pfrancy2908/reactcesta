import { Link } from 'react-router-dom';
import { formatPrice } from '../data/products';

export default function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card h-100">
      <Link to={`/producto/${product.id}`} className="product-image-link" aria-label={`Ver detalle de ${product.name}`}>
        <div className="product-image-wrap" style={{ '--accent': product.color }}>
          <img src={product.image} alt={`Imagen del producto ${product.name}`} className="product-image" loading="lazy" />
          <span className="product-category">{product.category}</span>
        </div>
      </Link>
      <div className="product-card-body d-flex flex-column">
        <div className="d-flex justify-content-between gap-3 align-items-start">
          <h3 className="product-name"><Link to={`/producto/${product.id}`}>{product.name}</Link></h3>
          <span className="product-price">{formatPrice(product.price)}</span>
        </div>
        <p className="product-description">{product.description}</p>
        <button type="button" className="btn btn-dark mt-auto rounded-pill" onClick={() => onAdd(product)}>
          Añadir a la cesta <span aria-hidden="true">+</span>
        </button>
      </div>
    </article>
  );
}
