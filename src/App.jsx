import './App.css'

const categories = ['All', 'Electronics', 'Fashion', 'Home', 'Books', 'Sports']
const deals = [
  { id: 1, title: 'Wireless Headphones', price: 2499, original: 4999, discount: 50, img: '🎧' },
  { id: 2, title: 'Smart Watch Pro', price: 3999, original: 7999, discount: 50, img: '⌚' },
  { id: 3, title: 'Running Shoes', price: 1999, original: 3499, discount: 43, img: '👟' },
  { id: 4, title: 'Laptop Stand', price: 899, original: 1499, discount: 40, img: '💻' },
  { id: 5, title: 'Bluetooth Speaker', price: 1299, original: 2499, discount: 48, img: '🔊' },
  { id: 6, title: 'Backpack', price: 799, original: 1299, discount: 38, img: '🎒' },
]

export default function App() {
  return (
    <div className="flipkart">
      <header className="header">
        <div className="header-top">
          <div className="logo">flip<span>kart</span></div>
          <div className="search-bar">
            <input placeholder="Search for products, brands and more" />
            <button>🔍</button>
          </div>
          <div className="header-actions">
            <span>Login</span>
            <span>Cart 🛒</span>
          </div>
        </div>
        <nav className="category-nav">
          {categories.map((c) => (
            <a key={c} href="#">{c}</a>
          ))}
        </nav>
      </header>

      <div className="banner">
        <div className="banner-content">
          <h2>Big Billion Days Sale</h2>
          <p>Up to 80% Off on Electronics & Fashion</p>
          <button>Shop Now</button>
        </div>
      </div>

      <section className="deals">
        <h2>🔥 Best Deals</h2>
        <div className="deals-grid">
          {deals.map((d) => (
            <div key={d.id} className="deal-card">
              <div className="deal-img">{d.img}</div>
              <h3>{d.title}</h3>
              <div className="price">
                <span className="current">₹{d.price}</span>
                <span className="original">₹{d.original}</span>
                <span className="discount">{d.discount}% off</span>
              </div>
              <button className="add-cart">Add to Cart</button>
            </div>
          ))}
        </div>
      </section>

      <section className="features">
        <div className="feature"><span>🚚</span><p>Free Delivery</p></div>
        <div className="feature"><span>💳</span><p>Easy EMI</p></div>
        <div className="feature"><span>🔄</span><p>7 Day Returns</p></div>
        <div className="feature"><span>🔒</span><p>Secure Payment</p></div>
      </section>

      <footer className="footer">
        <p>© 2026 Flipkart Clone — Assessment 2</p>
      </footer>
    </div>
  )
}
