import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => {
        if (!res.ok) throw new Error("No se encontró el servicio");
        return res.json();
      })
      .then(data => setP(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <section className="container"><p>Cargando...</p></section>;
  if (error) return <section className="container"><p>Error: {error}</p></section>;
  if (!p) return null;

  return (
    <section className="container product-detail">
      <img src={p.image} alt={p.title} />
      <div className="detail-info">
        <h2>{p.title}</h2>
        <p className="price">${p.price}</p>
        <p>{p.description}</p>
        <button className="primary" onClick={() => addToCart(p)}>Agregar al carrito</button>
      </div>
    </section>
  );
}
