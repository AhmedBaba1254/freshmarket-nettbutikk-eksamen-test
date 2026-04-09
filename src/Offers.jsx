export default function Offers({
  offerEmail,
  setOfferEmail,
  offerDone,
  setOfferDone,
  handleOfferSignup,
  setPage
}) {
  return (
    <main>
      <section className="offers">
        <h2>Få tilbud</h2>

        {offerDone ? (
          <div className="success-box">
            <h3>✅ Du er registrert!</h3>
            <p>Du vil få tilbud på e-post.</p>
            <p>
              E-post: <strong>{offerEmail}</strong>
            </p>

            <div className="cart-actions">
              <button onClick={() => setPage("home")}>← Tilbake til butikk</button>
              <button
                onClick={() => {
                  setOfferDone(false);
                  setOfferEmail("");
                }}
              >
                Registrer ny e-post
              </button>
            </div>
          </div>
        ) : (
          <div className="checkout-form">
            <p>Skriv inn e-post for å få tilbud og nyheter.</p>

            <input
              type="email"
              placeholder="Skriv e-post"
              value={offerEmail}
              onChange={(e) => setOfferEmail(e.target.value)}
            />

            <div className="cart-actions">
              <button onClick={() => setPage("home")}>← Tilbake</button>
              <button onClick={handleOfferSignup}>Meld meg på</button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}