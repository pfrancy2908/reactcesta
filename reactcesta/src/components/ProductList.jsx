import { useMemo, useState } from 'react';
import ProductCard from './ProductCard';

export default function ProductList({ products, onAdd }) {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const categories = ['Todos', ...new Set(products.map((product) => product.category))];
  const visibleProducts = useMemo(
    () => selectedCategory === 'Todos' ? products : products.filter((product) => product.category === selectedCategory),
    [products, selectedCategory],
  );

  return (
    <section className="catalog-section" aria-labelledby="catalogo-heading">
      <div className="section-heading-row">
        <div>
          <span className="eyebrow">Selección curada</span>
          <h2 id="catalogo-heading">Objetos con intención</h2>
        </div>
        <div className="filter-pills" role="group" aria-label="Filtrar por categoría">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-pill ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      <div className="row g-4">
        {visibleProducts.map((product) => (
          <div className="col-12 col-md-6 col-xl-4" key={product.id}>
            <ProductCard product={product} onAdd={onAdd} />
          </div>
        ))}
      </div>
      {visibleProducts.length === 0 && <div className="empty-state">No hay productos en esta categoría.</div>}
    </section>
  );
}
