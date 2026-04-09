import { useState, useEffect } from "react";
import "./style.css";

import Home from "./Home";
import Cart from "./Cart";
import Checkout from "./Checkout";
import Offers from "./Offers";

const products = [
  { name: "Eple", price: 20, image: "/images/apple.jpg", category: "Frukt" },
  { name: "Banan", price: 15, image: "/images/banana.jpg", category: "Frukt" },
  { name: "Melk", price: 30, image: "/images/milk.jpg", category: "Drikke" },
  { name: "Juice", price: 35, image: "/images/juice.jpg", category: "Drikke" },
  { name: "Brød", price: 25, image: "/images/bread.jpg", category: "Bakst" },
  { name: "Ost", price: 45, image: "/images/cheese.jpg", category: "Bakst" },
  { name: "Pizza", price: 55, image: "/images/pizza.jpg", category: "Bakst" },
  { name: "Sjokolade", price: 30, image: "/images/chocolate.jpg", category: "Bakst" },
  { name: "Cola", price: 20, image: "/images/cola.jpg", category: "Drikke" },
  { name: "Yoghurt", price: 25, image: "/images/yoghurt.jpg", category: "Drikke" },
  { name: "Egg", price: 40, image: "/images/egg.jpg", category: "Frukt" },
  { name: "Tomat", price: 18, image: "/images/tomato.jpg", category: "Frukt" }
];

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Alle");
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [favorites, setFavorites] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [page, setPage] = useState("home");

  const [orderDone, setOrderDone] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [offerEmail, setOfferEmail] = useState("");
  const [offerDone, setOfferDone] = useState(false);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    const existingProduct = cart.find((item) => item.name === product.name);

    if (existingProduct) {
      setCart(
        cart.map((item) =>
          item.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  const clearCart = () => {
    setCart([]);
  };

  const increaseQuantity = (name) => {
    setCart(
      cart.map((item) =>
        item.name === name
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (name) => {
    setCart(
      cart
        .map((item) =>
          item.name === name
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const toggleFavorite = (name) => {
    if (favorites.includes(name)) {
      setFavorites(favorites.filter((fav) => fav !== name));
    } else {
      setFavorites([...favorites, name]);
    }
  };

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === "Alle" || product.category === category;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handlePayment = () => {
    if (cart.length === 0) {
      alert("Handlekurven er tom.");
      return;
    }

    if (!name.trim() || !email.trim()) {
      alert("Skriv inn navn og e-post.");
      return;
    }

    setOrderDone(true);
  };

  const handleOfferSignup = () => {
    if (!offerEmail.trim()) {
      alert("Skriv inn e-post.");
      return;
    }

    setOfferDone(true);
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <header className="header">
        <div
          className="logo"
          onClick={() => setPage("home")}
          style={{ cursor: "pointer" }}
        >
          🛒 FreshMarket
        </div>

        <nav className="nav">
          <button onClick={() => setCategory("Alle")}>Alle</button>
          <button onClick={() => setCategory("Frukt")}>Frukt</button>
          <button onClick={() => setCategory("Drikke")}>Drikke</button>
          <button onClick={() => setCategory("Bakst")}>Bakst</button>
          <button onClick={() => setPage("offers")}>Tilbud</button>

          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀️" : "🌙"}
          </button>

          <span
            className="cart-count"
            onClick={() => setPage("cart")}
            style={{ cursor: "pointer" }}
          >
            🛍️ {cartCount}
          </span>
        </nav>
      </header>

      {page === "home" && (
        <Home
          search={search}
          setSearch={setSearch}
          filteredProducts={filteredProducts}
          addToCart={addToCart}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
        />
      )}

      {page === "cart" && (
        <Cart
          cart={cart}
          removeFromCart={removeFromCart}
          increaseQuantity={increaseQuantity}
          decreaseQuantity={decreaseQuantity}
          clearCart={clearCart}
          totalPrice={totalPrice}
          setPage={setPage}
        />
      )}

      {page === "checkout" && (
        <Checkout
          totalPrice={totalPrice}
          name={name}
          setName={setName}
          email={email}
          setEmail={setEmail}
          handlePayment={handlePayment}
          orderDone={orderDone}
          setOrderDone={setOrderDone}
          setPage={setPage}
          setCart={setCart}
        />
      )}

      {page === "offers" && (
        <Offers
          offerEmail={offerEmail}
          setOfferEmail={setOfferEmail}
          offerDone={offerDone}
          setOfferDone={setOfferDone}
          handleOfferSignup={handleOfferSignup}
          setPage={setPage}
        />
      )}

      <footer className="footer">
        <p>© 2026 FreshMarket | Om oss | Kontakt oss | Personvern</p>
      </footer>
    </div>
  );
}