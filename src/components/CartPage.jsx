export default function CartPage({ cart, removeFromCart, clearCart }) {
  const total = cart.reduce((acc, item) => acc + (item.price || 0), 0);

  return (
    <section className="container">
      <h2>🛒 Tu Carrito</h2>
      {cart.length === 0 ? (
        <p>El carrito está vacío.</p>
      ) : (
        <>
          <ul className="cart-list">
            {cart.map((item, i) => (
              <li key={i} className="cart-item">
                <img src={item.image} alt={item.title} />
                <div>
                  <strong>{item.title}</strong>
                  <p className="price">${item.price}</p>
                </div>
                <button className="ghost" onClick={() => removeFromCart(i)}>Quitar</button>
              </li>
            ))}
          </ul>
          <p className="total">Total: ${total.toFixed(2)}</p>
          <div className="cart-actions">
            <a className="primary" href="/checkout">Finalizar compra</a>
            <button className="ghost" onClick={clearCart}>Vaciar carrito</button>
          </div>
        </>
      )}
    </section>
  );
}
