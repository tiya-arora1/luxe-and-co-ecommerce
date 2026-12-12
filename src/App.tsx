import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  X,
  Minus,
  Plus,
  Trash2,
} from "lucide-react";
import "./App.css";

type Product = {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  tag?: string;
};

type CartItem = {
  product: Product;
  quantity: number;
};

const products: Product[] = [
  {
    id: 1,
    name: "The Dew Serum",
    category: "Serums",
    description: "A lightweight hydration-boosting daily serum.",
    price: 38,
    tag: "BESTSELLER",
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=800",
  },
  {
    id: 2,
    name: "Cloud Cream",
    category: "Moisturisers",
    description: "A comforting daily moisturiser for soft skin.",
    price: 42,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800",
  },
  {
    id: 3,
    name: "Rose Water Mist",
    category: "Essentials",
    description: "A refreshing mist for your everyday ritual.",
    price: 26,
    tag: "NEW",
    image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=800",
  },
  {
    id: 4,
    name: "Silk Cleansing Balm",
    category: "Cleansers",
    description: "A gentle balm to melt away daily impurities.",
    price: 34,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800",
  },
  {
    id: 5,
    name: "Golden Hour Oil",
    category: "Serums",
    description: "A silky facial oil for a luminous finish.",
    price: 48,
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800",
  },
  {
    id: 6,
    name: "Soft Touch Cleanser",
    category: "Cleansers",
    description: "A gentle everyday cleansing experience.",
    price: 29,
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800",
  },
];

const categories = [
  "All",
  "Cleansers",
  "Serums",
  "Moisturisers",
  "Essentials",
];

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [notice, setNotice] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const noticeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => window.clearTimeout(noticeTimer.current);
  }, []);

  function showNotice(message: string) {
    window.clearTimeout(noticeTimer.current);
    setNotice(message);

    noticeTimer.current = window.setTimeout(() => {
      setNotice("");
    }, 2800);
  }

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" ||
        product.category === activeCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  function addToCart(product: Product) {
    setCart((currentCart) => {
      const existing = currentCart.find(
        (item) => item.product.id === product.id
      );

      if (existing) {
        return currentCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { product, quantity: 1 }];
    });

    showNotice(`${product.name} added to your bag`);
  }

  function changeQuantity(id: number, amount: number) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.product.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeItem(id: number) {
    setCart((currentCart) =>
      currentCart.filter((item) => item.product.id !== id)
    );

    showNotice("Item removed from your bag");
  }

  function handleCheckout() {
    setCartOpen(false);
    showNotice("Checkout is coming in our next development stage.");
  }

  return (
    <div className="site-wrapper">
      <div className="announcement">
        A little luxury, delivered to your door. Free shipping over $75.
      </div>

      <header className="header">
        <button
          className="icon-button mobile-toggle"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle navigation"
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>

        <a href="#home" className="brand">
          LUXE<span>&</span>CO.
        </a>

        <nav className={`nav-links ${mobileMenu ? "nav-open" : ""}`}>
          <a href="#home" onClick={() => setMobileMenu(false)}>Home</a>
          <a href="#shop" onClick={() => setMobileMenu(false)}>Shop</a>
          <a href="#story" onClick={() => setMobileMenu(false)}>Our Story</a>
          <a href="#newsletter" onClick={() => setMobileMenu(false)}>Journal</a>
        </nav>

        <div className="header-actions">
          <label className="search-box">
            <Search size={17} />
            <input
              type="search"
              placeholder="Search..."
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                document.getElementById("shop")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
            />
          </label>

          <button
            className="icon-button bag-button"
            onClick={() => setCartOpen(true)}
            aria-label="Open shopping bag"
          >
            <ShoppingBag size={21} />
            <span className="bag-count">{cartCount}</span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" />

          <div className="hero-content">
            <span className="eyebrow">
              <Sparkles size={14} /> YOUR DAILY SKIN RITUAL
            </span>

            <h1>
              Skin that feels
              <br />
              like <em>you.</em>
            </h1>

            <p>
              Thoughtfully created skincare essentials.
              Simple rituals, beautiful results, and a little
              luxury in every day.
            </p>

            <a href="#shop" className="primary-button">
              EXPLORE THE COLLECTION <ArrowRight size={16} />
            </a>

            <div className="hero-note">
              CONSIDERED BEAUTY. EVERY SINGLE DAY.
            </div>
          </div>

          <div className="hero-side-note">
            LESS, BUT BETTER. — LUXE & CO.
          </div>
        </section>

        <section className="intro-section">
          <span className="eyebrow">A MORE THOUGHTFUL ROUTINE</span>

          <h2>
            Your skin deserves
            <br />
            a little <em>kindness.</em>
          </h2>

          <p>
            Skincare doesn't have to be complicated.
            Discover uncomplicated essentials designed
            to make everyday moments feel special.
          </p>
        </section>

        <section className="shop-section" id="shop">
          <div className="section-heading">
            <div>
              <span className="eyebrow">THE LUXE EDIT</span>
              <h2>Made for your <em>everyday.</em></h2>
            </div>

            <span className="product-count">
              {filteredProducts.length} PRODUCTS
            </span>
          </div>

          <div className="category-list">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category
                    ? "category-button active"
                    : "category-button"
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article
                className="product-card"
                key={product.id}
                role="button"
                tabIndex={0}
                aria-label={`View ${product.name} details`}
                onClick={() => setSelectedProduct(product)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedProduct(product);
                  }
                }}
              >
                <div className="product-image">
                  <img src={product.image} alt={product.name} />

                  {product.tag && (
                    <span className="product-tag">{product.tag}</span>
                  )}

                  <button
                    className="quick-add"
                    onClick={(event) => {
                      event.stopPropagation();
                      addToCart(product);
                    }}
                  >
                    ADD TO BAG <Plus size={15} />
                  </button>
                </div>

                <div className="product-info">
                  <div>
                    <span className="product-category">
                      {product.category}
                    </span>

                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                  </div>

                  <span className="product-price">
                    ${product.price.toFixed(2)}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="empty-products">
              <p>No products found. Try another search.</p>

              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </section>

        <section className="story-section" id="story">
          <div className="story-image">
            <img
              src="https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=1000"
              alt="Skincare products arranged in a warm minimalist setting"
            />
          </div>

          <div className="story-content">
            <span className="eyebrow">THE LUXE PHILOSOPHY</span>

            <h2>
              Beauty in the
              <br />
              <em>little things.</em>
            </h2>

            <p>
              We believe a skincare routine should feel
              less like another task and more like a moment
              you look forward to. Every product in our
              collection is selected with intention.
            </p>

            <a href="#newsletter" className="text-link">
              GET TO KNOW US <ArrowUpRight size={17} />
            </a>
          </div>
        </section>

        <section className="newsletter" id="newsletter">
          <span className="eyebrow">A NOTE FROM US TO YOU</span>

          <h2>A little something <em>lovely.</em></h2>

          <p>
            Join our community for skincare inspiration,
            thoughtful rituals and first access to new arrivals.
          </p>

          <Newsletter />
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="brand">LUXE<span>&</span>CO.</a>

        <p>
          Beauty in the everyday. © {new Date().getFullYear()} Luxe & Co.
        </p>

        <a href="#home" className="back-top">BACK TO TOP ↑</a>
      </footer>

      {notice && (
        <div className="toast" role="status">
          <Sparkles size={16} /> {notice}
        </div>
      )}

      {selectedProduct && (
        <div
          className="product-modal-backdrop"
          onClick={() => setSelectedProduct(null)}
        >
          <section
            className="product-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProduct.name} details`}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="product-modal-close"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product details"
            >
              <X size={22} />
            </button>

            <div className="product-modal-image">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
              />
            </div>

            <div className="product-modal-content">
              <span className="eyebrow">
                {selectedProduct.category}
              </span>

              {selectedProduct.tag && (
                <span className="product-modal-tag">
                  {selectedProduct.tag}
                </span>
              )}

              <h2>{selectedProduct.name}</h2>

              <p className="product-modal-description">
                {selectedProduct.description}
              </p>

              <span className="product-modal-price">
                ${selectedProduct.price.toFixed(2)}
              </span>

              <p className="product-modal-note">
                A thoughtful addition to your everyday skincare ritual.
              </p>

              <button
                className="primary-button product-modal-add"
                onClick={() => addToCart(selectedProduct)}
              >
                ADD TO BAG <ShoppingBag size={16} />
              </button>

              <button
                className="product-modal-continue"
                onClick={() => setSelectedProduct(null)}
              >
                CONTINUE SHOPPING
              </button>
            </div>
          </section>
        </div>
      )}

      {cartOpen && (
        <div
          className="drawer-backdrop"
          onClick={() => setCartOpen(false)}
        >
          <aside
            className="cart-drawer"
            onClick={(event) => event.stopPropagation()}
            aria-label="Shopping bag"
          >
            <div className="drawer-header">
              <h2>Your bag ({cartCount})</h2>

              <button
                className="icon-button"
                onClick={() => setCartOpen(false)}
                aria-label="Close bag"
              >
                <X />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <ShoppingBag size={38} />

                <h3>Your bag is waiting.</h3>

                <p>Looks like you haven't added anything yet.</p>

                <button
                  className="primary-button"
                  onClick={() => setCartOpen(false)}
                >
                  EXPLORE PRODUCTS
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.product.id}>
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                      />

                      <div className="cart-item-info">
                        <h3>{item.product.name}</h3>

                        <span>
                          ${item.product.price.toFixed(2)}
                        </span>

                        <div className="quantity-control">
                          <button
                            onClick={() =>
                              changeQuantity(item.product.id, -1)
                            }
                            aria-label="Decrease quantity"
                          >
                            <Minus size={13} />
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() =>
                              changeQuantity(item.product.id, 1)
                            }
                            aria-label="Increase quantity"
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                      </div>

                      <button
                        className="remove-button"
                        onClick={() => removeItem(item.product.id)}
                        aria-label={`Remove ${item.product.name}`}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div className="subtotal">
                    <span>Subtotal</span>
                    <strong>${subtotal.toFixed(2)}</strong>
                  </div>

                  <p>
                    Shipping and taxes calculated at checkout.
                  </p>

                  <button
                    className="primary-button checkout-button"
                    onClick={handleCheckout}
                  >
                    CONTINUE TO CHECKOUT <ArrowRight size={16} />
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email.trim()) return;

    setSubmitted(true);
    setEmail("");
  }

  return (
    <form
      className="newsletter-form"
      onSubmit={handleSubmit}
    >
      <input
        type="email"
        placeholder="Your email address"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />

      <button type="submit" aria-label="Subscribe">
        <ArrowRight />
      </button>

      {submitted && (
        <span className="newsletter-success">
          Thank you for joining our community!
        </span>
      )}
    </form>
  );
}

export default App;