export default function Home({
  search,
  setSearch,
  filteredProducts,
  addToCart,
  favorites,
  toggleFavorite
}) {
  return (
    <>
      <section className="hero">
        <h1>Velkommen til FreshMarket!</h1>
        <p>Handle ferske varer enkelt på nett</p>

        <input
          type="text"
          placeholder="Søk produkter..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      <main>
        <div className="products">
          {filteredProducts.map((product) => (
            <div className="product" key={product.name}>
              <button
                type="button"
                className={`heart ${
                  favorites.includes(product.name) ? "active" : ""
                }`}
                onClick={() => toggleFavorite(product.name)}
                aria-label={`Favoritt ${product.name}`}
              >
                {favorites.includes(product.name) ? "❤️" : "🤍"}
              </button>

              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>{product.price} kr</p>

              <button onClick={() => addToCart(product)}>Legg i kurv</button>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}