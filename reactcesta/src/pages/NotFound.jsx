import { Link } from 'react-router-dom';

export default function NotFound() {
  return <main className="container-xl page-content inner-page text-center"><span className="eyebrow">404</span><h1>Esta página tomó otro camino.</h1><p className="mb-4">Volvamos a un lugar conocido.</p><Link to="/" className="btn btn-dark rounded-pill">Ir al catálogo</Link></main>;
}
