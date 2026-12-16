import "../styles/Products.css";

// Products are displayed as compact cards and link directly to Whop checkout.
const products = [
  {
    id: "ai-starter-pack",
    category: "AI & Productivity",
    title: "AI Starter Pack",
    description:
      "Ready-to-use AI prompts and simple automation workflows for students, freelancers and beginners. Everything works with free tools.",
    includes: [
      "30 copy-and-paste prompts for studying, freelancing, content and coding",
      "5 step-by-step workflows built on free tools",
      "A prompt formula you can reuse to write your own prompts",
      "A troubleshooting guide for weak AI answers",
    ],
    image: "/products/ai-starter-pack-art.webp",
    imageAlt: "Illustration of a chat window with an AI prompt and a workflow card",
    price: "$1.99/per month",
    whopUrl: "https://whop.com/batman-9ca8/happy-87/",
    buttonLabel: "Buy on Whop",
  },
  {
    id: "alone-story",
    category: "Hollow Ink / Psychological Horror",
    title: "ALONE",
    description:
      "Living alone was always peaceful. Until strange photographs, unexplained messages, and something hiding beneath the bed shattered that peace. But what if the real question isn't who's inside your home… but who's trapped outside?",
    includes: [
      "A complete psychological horror short story",
      "A cinematic digital reading experience",
      "A disturbing twist you won't see coming",
    ],
    image: null,
    imageAlt: "ALONE, a psychological horror short story by Hollow Ink",
    whopUrl: "https://whop.com/hollow-ink-stories/hollow-ink-stories-51/",
    buttonLabel: "Get the story",
    cover: true,
  },
];

function Products() {
  return (
    <main className="products-page">
      <div className="products-hero">
        <div className="hero-badge">
          <span className="status-dot" />
          OUR PRODUCTS
        </div>
        <h1>
          Tools you can
          <span> use today.</span>
        </h1>
        <p>
          Practical guides, tools and original stories from Starrex Technologies.
          Pick one, check out on Whop, and get access right away.
        </p>
      </div>

      <div className="products-container">
        <div className="products-section-heading">
          <span className="section-label">AVAILABLE</span>
        </div>

        <div className="products-list">
          {products.map((product) => (
            <article
              className="product-card"
              key={product.id}
              aria-labelledby={`${product.id}-title`}
            >
              <div className="product-media">
                {product.cover ? (
                  <div className="product-cover" role="img" aria-label={product.imageAlt}>
                    <span className="cover-brand">HOLLOW INK</span>
                    <span className="cover-title">ALONE</span>
                    <span className="cover-subtitle">Some things are better left unnoticed.</span>
                    <span className="cover-edition">STORY NO. 001</span>
                  </div>
                ) : (
                  <img
                    className="product-image"
                    src={product.image}
                    alt={product.imageAlt}
                    width="900"
                    height="900"
                    loading="lazy"
                  />
                )}
              </div>

              <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3 id={`${product.id}-title`}>{product.title}</h3>
                <p className="product-description">{product.description}</p>

                <ul className="product-includes">
                  {product.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="product-buy">
                  {product.price && (
                    <span className="product-price">{product.price}</span>
                  )}
                  <a
                    href={product.whopUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="product-button"
                    aria-label={`${product.buttonLabel} — ${product.title} on Whop (opens in a new tab)`}
                  >
                    {product.buttonLabel}
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>

                <p className="product-note">
                  Checkout opens on Whop in a new tab. Digital access is provided
                  through your Whop account after purchase.
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

export default Products;
