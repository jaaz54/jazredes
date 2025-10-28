import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Products({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // API de ejemplo
  const API = "https://fakestoreapi.com/products?limit=8";

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetch(API)
      .then(res => {
        if (!res.ok) throw new Error("Error cargando productos");
        return res.json();
      })
      .then(data => { if (mounted) setProducts(data); })
      .catch(err => { if (mounted) setError(err.message); })
      .finally(() => { if (mounted) setLoading(false); });

    return () => mounted = false;
  }, []);

  if (loading) return <section className="container"><p>Cargando servicios...</p></section>;
  if (error) return <section className="container"><p>Error: {error}</p></section>;

  return (
    <section className="container">
      <h2>Servicios / Productos</h2>
      <div className="grid">
        {products.map(p => (
          <article key={p.id} className="card">
            <Link to={`/product/${p.id}`}>
              <img src={p.image} alt={p.title} className="card-img" />
            </Link>
            <h3>{p.title.length > 45 ? p.title.slice(0, 45) + "..." : p.title}</h3>
            <p className="price">${p.price}</p>
            <div className="card-actions">
              <button className="primary" onClick={() => addToCart(p)}>Agregar al carrito</button>
              <Link to={`/product/${p.id}`} className="ghost">Ver más</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
