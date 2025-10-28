import { Navigate } from "react-router-dom";

export default function Checkout({ cart, userLogged }) {
  const total = cart.reduce((acc, item) => acc + (item.price || 0), 0);

  if (!userLogged) {
    // redirige a inicio si no está logueado (simulado)
    return <Navigate to="/" replace />;
  }

  if (cart.length === 0) {
    return (
      <section className="container">
        <h2>Checkout</h2>
        <p>No hay productos en el carrito.</p>
      </section>
    );
  }

  return (
    <section className="container">
      <h2>Checkout</h2>
      <p>Total a pagar: ${total.toFixed(2)}</p>
      <p>Simulación: al estar logueado podés completar la compra.</p>
      <button className="primary" onClick={() => alert("Compra finalizada (simulada) - buen trabajo!")}>Pagar</button>
    </section>
  );
}
