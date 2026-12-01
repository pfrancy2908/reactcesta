import { Link, useNavigate, useParams } from 'react-router-dom';
import { products, formatPrice } from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductDetailPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = products.find((item) => item.id === productId);

  if (!product) return <main className="container-xl page-content inner-page"><h1>Producto no encontrado</h1><Link to="/">Volver al catálogo</Link></main>;

  const handleAdd = () => {
    addToCart(product);
    navigate('/carrito');
  };

  return (
    <main className="container-xl page-content inner-page detail-page">
      <Link to="/" className="back-link">← Volver al catálogo</Link>
      <div className="row g-5 align-items-center mt-2">
        <div className="col-12 col-lg-6"><div className="detail-image-wrap" style={{ '--accent': product.color }}><img src={product.image} alt={`Imagen ampliada de ${product.name}`} /></div></div>
        <div className="col-12 col-lg-6 detail-copy"><span className="eyebrow">{product.category}</span><h1>{product.name}</h1><div className="detail-price">{formatPrice(product.price)}</div><p className="lead">{product.description}</p><p>{product.details}</p><div className="detail-rule" /><button type="button" className="btn btn-dark rounded-pill px-4" onClick={handleAdd}>Añadir a la cesta <span aria-hidden="true">↗</span></button></div>
      </div>
    </main>
  );
}
