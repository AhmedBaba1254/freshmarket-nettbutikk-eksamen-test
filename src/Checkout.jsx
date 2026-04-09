export default function Checkout({
  totalPrice,
  name,
  setName,
  email,
  setEmail,
  handlePayment,
  orderDone,
  setOrderDone,
  setPage,
  setCart
}) {
  return (
    <main>
      <section className="checkout">
        <h2>Betaling</h2>

        {orderDone ? (
          <div className="success-box">
            <h3>✅ Takk for kjøpet!</h3>
            <p>Bestillingen din er registrert.</p>
            <p>
              Navn: <strong>{name}</strong>
            </p>
            <p>
              E-post: <strong>{email}</strong>
            </p>
            <p>
              Sum: <strong>{totalPrice} kr</strong>
            </p>

            <div className="cart-actions">
              <button onClick={() => setPage("cart")}>← Tilbake til handlekurv</button>
              <button
                onClick={() => {
                  setCart([]);
                  setOrderDone(false);
                  setPage("home");
                }}
              >
                Tilbake til butikk
              </button>
            </div>
          </div>
        ) : (
          <div className="checkout-form">
            <p>Fyll inn informasjonen din for å betale.</p>
            <p>
              Total å betale: <strong>{totalPrice} kr</strong>
            </p>

            <input
              type="text"
              placeholder="Skriv navn"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="email"
              placeholder="Skriv e-post"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <div className="cart-actions">
              <button onClick={() => setPage("cart")}>← Tilbake</button>
              <button onClick={handlePayment}>Betal nå</button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}