export default function Cart({
  cart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
  totalPrice,
  setPage
}) {
  return (
    <main>
      <section className="cart-page">
        <h2>Handlekurv</h2>
        <p>Her ser du varene du har lagt til.</p>

        {cart.length === 0 ? (
          <>
            <p>Handlekurven er tom.</p>
            <button onClick={() => setPage("home")}>Tilbake til butikk</button>
          </>
        ) : (
          <>
            <ul className="cart-list">
              {cart.map((item, index) => (
                <li key={index} className="cart-item">
                  <div>
                    <strong>{item.name}</strong> - {item.price} kr
                  </div>

                  <div className="quantity-box">
                    <button onClick={() => decreaseQuantity(item.name)}>
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increaseQuantity(item.name)}>
                      +
                    </button>
                  </div>

                  <div className="item-sum">
                    Sum: {item.price * item.quantity} kr
                  </div>

                  <button onClick={() => removeFromCart(index)}>Fjern</button>
                </li>
              ))}
            </ul>

            <h3>Total: {totalPrice} kr</h3>

            <div className="cart-actions">
              <button onClick={() => setPage("home")}>← Tilbake til butikk</button>
              <button onClick={clearCart}>Tøm handlekurv</button>
              <button onClick={() => setPage("checkout")}>
                Gå til betaling
              </button>
            </div>
          </>
        )}
      </section>
    </main>
  );
}