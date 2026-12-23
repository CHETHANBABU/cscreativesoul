import React from "react";
import { useMemo, useState } from "react";

const instagramUrl = "https://www.instagram.com/cscreativesoul38/";
const whatsappNumber = "916362297394";
const whatsappDisplayNumber = "+91 63622 97394";

function whatsappUrl(message) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

const products = [
  {
    id: 1,
    name: "Sunny days bouquet",
    category: "Bouquets",
    price: "₹499",
    image: "/art/bouquet.svg",
    imageAlt: "A colorful bunch of fresh flowers",
    tag: "Bestseller",
    color: "lilac",
  },
  {
    id: 2,
    name: "Petal keepsake pendant",
    category: "Resin art",
    price: "₹349",
    image: "/art/pendant.svg",
    imageAlt: "Delicate handmade gold jewelry",
    tag: "Made to order",
    color: "peach",
  },
  {
    id: 3,
    name: "Little glow candle",
    category: "Candles",
    price: "₹299",
    image: "/art/candle.svg",
    imageAlt: "A warm candle glowing softly",
    tag: "New",
    color: "yellow",
  },
  {
    id: 4,
    name: "The forever rose",
    category: "Bouquets",
    price: "₹599",
    image: "/art/forever-rose.svg",
    imageAlt: "A thoughtful hand-tied floral bouquet",
    tag: "Customer fave",
    color: "pink",
  },
  {
    id: 5,
    name: "A little rakhi love",
    category: "Rakhis",
    price: "₹199",
    image: "/art/rakhi.svg",
    imageAlt: "A handcrafted bracelet with a little sparkle",
    tag: "Festive pick",
    color: "green",
  },
  {
    id: 6,
    name: "Tiny happy things",
    category: "Little gifts",
    price: "₹249",
    image: "/art/gift.svg",
    imageAlt: "A beautifully wrapped little gift",
    tag: "Gift-ready",
    color: "blue",
  },
  {
    id: 7,
    name: "Pastel tulip trio",
    category: "Pipe cleaner bouquets",
    price: "₹499",
    image: "/art/pipe-cleaner-tulips.svg",
    imageAlt: "A handmade bouquet of pastel pipe cleaner tulips",
    tag: "Never wilts",
    color: "peach",
  },
  {
    id: 8,
    name: "Sunny days, always",
    category: "Pipe cleaner bouquets",
    price: "₹649",
    image: "/art/pipe-cleaner-sunflowers.svg",
    imageAlt: "A handmade bouquet of cheerful pipe cleaner sunflowers",
    tag: "Handmade fave",
    color: "yellow",
  },
  {
    id: 9,
    name: "The wildflower bunch",
    category: "Pipe cleaner bouquets",
    price: "₹699",
    image: "/art/pipe-cleaner-daisies.svg",
    imageAlt: "A handmade bouquet of colorful pipe cleaner wildflowers",
    tag: "Keepsake blooms",
    color: "lilac",
  },
];

const categories = [
  { name: "All things lovely", filter: "All", mark: "✳", color: "cream" },
  { name: "Flower bouquets", filter: "Bouquets", mark: "✿", color: "pink" },
  { name: "Pipe cleaner bouquets", filter: "Pipe cleaner bouquets", mark: "❀", color: "green" },
  { name: "Resin keepsakes", filter: "Resin art", mark: "✧", color: "lilac" },
  { name: "Candles & calm", filter: "Candles", mark: "☼", color: "yellow" },
  { name: "Rakhis & rituals", filter: "Rakhis", mark: "❋", color: "green" },
  { name: "Little gifts", filter: "Little gifts", mark: "♡", color: "blue" },
];

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className={diagonal ? "arrow-icon arrow-icon--diagonal" : "arrow-icon"}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function Header({ cartCount, onCartClick }) {
  return (
    <>
      <div className="announcement">
        <span>Small batch, big heart</span>
        <span className="announcement__sparkle">✳</span>
        <span>Handmade just for you</span>
        <span className="announcement__sparkle">✳</span>
        <span>Made with love in India</span>
      </div>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="CS Creative Soul home">
          <span className="wordmark__flower">✿</span>
          <span>cs creative soul</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#collections">Collections</a>
          <a href="#about">Our little story</a>
          <a href="#kind-words">Kind words</a>
        </nav>
        <div className="header-actions">
          <a
            className="whatsapp-link"
            href={whatsappUrl("Hi CS Creative Soul! I'd love to know more about your handmade products.")}
            target="_blank"
            rel="noreferrer"
            aria-label={`Chat with CS Creative Soul on WhatsApp at ${whatsappDisplayNumber}`}
          >
            <WhatsAppIcon />
            <span>WhatsApp</span>
          </a>
          <a
            className="instagram-link"
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Visit CS Creative Soul on Instagram"
          >
            <InstagramIcon />
          </a>
          <button className="bag-button" onClick={onCartClick} aria-label={`Open bag, ${cartCount} items`}>
            <BagIcon />
            <span>Bag</span>
            <span className="bag-count">{cartCount}</span>
          </button>
        </div>
      </header>
    </>
  );
}

function InstagramIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="social-icon">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.7" cy="6.6" r="1" fill="currentColor" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="social-icon">
      <path d="M5 19l1.15-3.1a7.6 7.6 0 1 1 2.45 2.44L5 19Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M9 8.8c.35-.7.63-.72 1.05-.72h.35c.17 0 .4.04.52.37l.7 1.65c.1.23.1.42-.05.61l-.48.57c-.16.17-.26.3-.1.58.16.28.7 1.15 1.52 1.83.96.8 1.77 1.06 2.06 1.2.28.14.45.12.62-.08l.75-.88c.2-.22.38-.2.63-.1l1.48.7c.26.13.44.2.51.33.08.14.08.76-.3 1.48-.38.72-1.11.96-1.8 1.02-.57.05-1.3.07-2.1-.22-.5-.18-1.16-.42-2-1.02-1.4-1-2.3-2.14-2.57-2.52-.26-.38-.89-1.18-.89-2.25 0-1.08.54-1.64.73-1.95Z" fill="currentColor" transform="translate(-.6 -1)" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="social-icon">
      <path d="M5 8.5h14l1 12H4l1-12Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 9V6a3 3 0 0 1 6 0v3" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__copy">
        <p className="eyebrow"><span className="eyebrow__dot" /> A little handmade happiness</p>
        <h1>Little things,<br />made with <em>love.</em></h1>
        <p className="hero__description">
          Thoughtful, handmade treasures for the people, moments and little joys you want to hold onto.
        </p>
        <a href="#collections" className="button button--dark">
          Find your little something <ArrowIcon />
        </a>
        <div className="hero__note">
          <span className="hero__note-icon">✳</span>
          <span>Made slowly. Sent with so much love.</span>
        </div>
      </div>
      <div className="hero__visual">
        <div className="hero__sunburst">✳</div>
        <img
          className="hero__image"
          src="/art/hero-bouquet.svg"
          alt="A beautiful, cheerful bouquet of flowers"
        />
        <div className="hero__caption">
          <span className="hero__caption-sparkle">✳</span>
          <span>One-of-a-kind<br />just like you</span>
        </div>
        <div className="hero__handwritten">made by hand<br /><span>with heart ♡</span></div>
      </div>
      <div className="hero__vertical-note">A LITTLE JOY, DELIVERED &nbsp;·&nbsp; SINCE ALWAYS</div>
    </section>
  );
}

function CategoryBar({ activeCategory, onSelect }) {
  return (
    <section className="categories section-shell" aria-label="Shop by collection">
      <div className="section-heading section-heading--compact">
        <div>
          <p className="eyebrow">Good things, this way</p>
          <h2>Find your kind of <em>lovely.</em></h2>
        </div>
        <span className="categories__aside">A little something for<br />every kind of day <span>♡</span></span>
      </div>
      <div className="category-grid">
        {categories.map((category) => (
          <button
            className={`category-tile category-tile--${category.color}${activeCategory === category.filter ? " is-active" : ""}`}
            key={category.filter}
            onClick={() => onSelect(category.filter)}
            aria-pressed={activeCategory === category.filter}
          >
            <span className="category-tile__mark">{category.mark}</span>
            <span>{category.name}</span>
            <ArrowIcon diagonal />
          </button>
        ))}
      </div>
    </section>
  );
}

function ProductCard({ product, onAdd }) {
  const shareUrl = whatsappUrl(
    `Hi CS Creative Soul! I'm interested in ${product.name} (${product.price}). Could you share more details?`,
  );

  return (
    <article className="product-card">
      <div className={`product-card__image product-card__image--${product.color}`}>
        <img src={product.image} alt={product.imageAlt} loading="lazy" />
        <span className="product-card__tag">{product.tag}</span>
        <button className="product-card__add" onClick={() => onAdd(product)} aria-label={`Add ${product.name} to your bag`}>
          <span aria-hidden="true">+</span>
        </button>
        <a
          className="product-card__whatsapp"
          href={shareUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`Ask about ${product.name} on WhatsApp`}
        >
          <WhatsAppIcon />
        </a>
      </div>
      <div className="product-card__details">
        <div>
          <p className="product-card__category">{product.category}</p>
          <h3>{product.name}</h3>
        </div>
        <span className="product-card__price">{product.price}</span>
      </div>
    </article>
  );
}

function FeaturedProducts({ activeCategory, onAdd }) {
  const visibleProducts = useMemo(
    () => products.filter((product) => activeCategory === "All" || product.category === activeCategory),
    [activeCategory],
  );

  return (
    <section className="featured section-shell" id="collections">
      <div className="section-heading">
        <div>
          <p className="eyebrow">The handmade edit</p>
          <h2>{activeCategory === "All" ? <>Little things with a <em>lot of heart.</em></> : <>{activeCategory}, made with <em>love.</em></>}</h2>
        </div>
        <a
          className="text-link"
          href={instagramUrl}
          target="_blank"
          rel="noreferrer"
        >
          Explore everything <ArrowIcon />
        </a>
      </div>
      <div className={`product-grid${visibleProducts.length < 4 ? " product-grid--filtered" : ""}`}>
        {visibleProducts.length ? (
          visibleProducts.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)
        ) : (
          <p className="empty-products">A little collection is on its way. Ask us about something custom!</p>
        )}
      </div>
      <p className="custom-note">Looking for something just a little more <em>you?</em> <a href={instagramUrl} target="_blank" rel="noreferrer">We love a custom order <ArrowIcon /></a></p>
    </section>
  );
}

function StorySection() {
  return (
    <section className="story" id="about">
      <div className="story__ornament" aria-hidden="true">✳</div>
      <div className="story__image-wrap">
        <img
          src="/art/maker.svg"
          alt="A maker's hands preparing a thoughtful handwritten note"
          loading="lazy"
        />
        <span className="story__image-note">made with a little<br />extra heart ♡</span>
      </div>
      <div className="story__copy">
        <p className="eyebrow">From our hands to yours</p>
        <h2>Not just a thing.<br />A little <em>feeling.</em></h2>
        <p>
          Every petal, pour and tiny detail is made by hand, in small batches, with you in mind. Because the best gifts don’t have to be big — they just have to mean something.
        </p>
        <a className="button button--outline" href={instagramUrl} target="_blank" rel="noreferrer">
          Get to know us <ArrowIcon />
        </a>
        <span className="story__signature">With love, CS <span>♡</span></span>
      </div>
    </section>
  );
}

function ReviewSection() {
  return (
    <section className="kind-words section-shell" id="kind-words">
      <div className="kind-words__flower" aria-hidden="true">✿</div>
      <p className="eyebrow">A note from you</p>
      <blockquote>
        “It felt like someone made this just for me. The little details, the wrapping, all of it — I smiled before I even opened the box.”
      </blockquote>
      <div className="kind-words__attribution"><span>✳</span> A happy heart <span>✳</span></div>
      <p className="kind-words__footnote">Real love notes make our whole day. <a href={instagramUrl} target="_blank" rel="noreferrer">Share yours with us <ArrowIcon /></a></p>
    </section>
  );
}

function Newsletter() {
  return (
    <section className="newsletter">
      <div className="newsletter__sparkle" aria-hidden="true">✳</div>
      <div>
        <p className="eyebrow">A happy little inbox</p>
        <h2>Good things, <em>occasionally.</em></h2>
        <p>Follow along for new makes, little love notes and first dibs on the good stuff.</p>
      </div>
      <a className="button button--outline" href={instagramUrl} target="_blank" rel="noreferrer">
        Find us on Instagram <ArrowIcon />
      </a>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <a className="wordmark wordmark--footer" href="#home">
        <span className="wordmark__flower">✿</span>
        <span>cs creative soul</span>
      </a>
      <p>Handmade slowly, sent with love. <span>♡</span></p>
      <div className="footer__links">
        <a href="#collections">The good stuff</a>
        <a href={instagramUrl} target="_blank" rel="noreferrer"><InstagramIcon /> Say hello</a>
        <a
          className="footer__whatsapp"
          href={whatsappUrl("Hi CS Creative Soul! I'd love to know more about your handmade products.")}
          target="_blank"
          rel="noreferrer"
        >
          <WhatsAppIcon /> {whatsappDisplayNumber}
        </a>
      </div>
      <span className="footer__copyright">© CS Creative Soul</span>
    </footer>
  );
}

function CartDrawer({ cart, onClose, onRemove }) {
  const itemCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  const cartProducts = products.filter((product) => cart[product.id]);

  return (
    <div className="drawer-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <div className="cart-drawer__heading">
          <div>
            <p className="eyebrow">A bag full of lovely</p>
            <h2 id="cart-title">Your little bag <span>({itemCount})</span></h2>
          </div>
          <button className="drawer-close" onClick={onClose} aria-label="Close shopping bag">×</button>
        </div>
        {cartProducts.length ? (
          <>
            <div className="cart-drawer__items">
              {cartProducts.map((product) => (
                <div className="cart-item" key={product.id}>
                  <img src={product.image} alt="" />
                  <div className="cart-item__details">
                    <span className="product-card__category">{product.category}</span>
                    <strong>{product.name}</strong>
                    <span>{cart[product.id]} × {product.price}</span>
                  </div>
                  <button className="cart-item__remove" onClick={() => onRemove(product.id)} aria-label={`Remove one ${product.name}`}>−</button>
                </div>
              ))}
            </div>
            <div className="cart-drawer__bottom">
              <p>We’ll help you make it yours over on Instagram.</p>
              <a className="button button--dark button--full" href={instagramUrl} target="_blank" rel="noreferrer" onClick={onClose}>
                Ask us to order <ArrowIcon />
              </a>
            </div>
          </>
        ) : (
          <div className="cart-drawer__empty">
            <span aria-hidden="true">✿</span>
            <h3>Nothing in your bag just yet.</h3>
            <p>Let’s find a little something lovely.</p>
            <button className="button button--dark" onClick={onClose}>Browse the good stuff <ArrowIcon /></button>
          </div>
        )}
      </aside>
    </div>
  );
}

function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const cartCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);

  function addToCart(product) {
    setCart((current) => ({ ...current, [product.id]: (current[product.id] || 0) + 1 }));
    setAnnouncement(`${product.name} added to your bag`);
    window.setTimeout(() => setAnnouncement(""), 2600);
  }

  function removeFromCart(productId) {
    setCart((current) => {
      const next = { ...current };
      if (next[productId] > 1) next[productId] -= 1;
      else delete next[productId];
      return next;
    });
  }

  return (
    <>
      <Header cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />
      <main>
        <Hero />
        <CategoryBar activeCategory={activeCategory} onSelect={setActiveCategory} />
        <FeaturedProducts activeCategory={activeCategory} onAdd={addToCart} />
        <StorySection />
        <ReviewSection />
        <Newsletter />
      </main>
      <Footer />
      <div className="sr-only" role="status" aria-live="polite">{announcement}</div>
      {announcement && <div className="toast" aria-hidden="true">✳ &nbsp; {announcement}</div>}
      {isCartOpen && (
        <CartDrawer
          cart={cart}
          onClose={() => setIsCartOpen(false)}
          onRemove={removeFromCart}
        />
      )}
    </>
  );
}

export default App;
