import { Link, NavLink, Route, Routes } from 'react-router-dom';
import { products } from '../data/products';

function formatPrice(priceCents) {
  return `$${(priceCents / 100).toFixed(2)}`;
}

function Header() {
  return (
    <div className="header">
      <div className="left-section">
        <Link to="/" className="header-link">
          <img className="logo" src="/images/logo-white.png" alt="Company logo" />
          <img className="mobile-logo" src="/images/mobile-logo-white.png" alt="Company mobile logo" />
        </Link>
      </div>

      <div className="middle-section">
        <input className="search-bar" type="text" placeholder="Search" />
        <button className="search-button" type="button">
          <img className="search-icon" src="/images/icons/search-icon.png" alt="Search icon" />
        </button>
      </div>

      <div className="right-section">
        <NavLink className="orders-link header-link" to="/orders">
          <span className="orders-text">Orders</span>
        </NavLink>

        <NavLink className="cart-link header-link" to="/checkout">
          <img className="cart-icon" src="/images/icons/cart-icon.png" alt="Shopping cart icon" />
          <div className="cart-quantity">3</div>
          <div className="cart-text">Cart</div>
        </NavLink>
      </div>
    </div>
  );
}

function HomePage() {
  return (
    <div className="home-page">
      <div className="products-grid">
        {products.slice(0, 3).map((product) => (
          <div className="product-container" key={product.id}>
            <div className="product-image-container">
              <img className="product-image" src={`/${product.image}`} alt={product.name} />
            </div>

            <div className="product-name limit-text-to-2-lines">{product.name}</div>

            <div className="product-rating-container">
              <img className="product-rating-stars" src="/images/ratings/rating-45.png" alt="4.5 out of 5 stars" />
              <div className="product-rating-count link-primary">{product.rating.count}</div>
            </div>

            <div className="product-price">{formatPrice(product.priceCents)}</div>

            <div className="product-quantity-container">
              <select defaultValue="1">
                {Array.from({ length: 10 }, (_, index) => (
                  <option key={index + 1} value={index + 1}>
                    {index + 1}
                  </option>
                ))}
              </select>
            </div>

            <div className="product-spacer" />
            <button className="add-to-cart-button button-primary" type="button">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function OrdersPage() {
  return (
    <div className="orders-page">
      <div className="page-title"><title>Ecommerce Project</title></div>

      <div className="orders-grid">
        <div className="order-container">
          <div className="order-header">
            <div className="order-header-left-section">
              <div className="order-date">
                <div className="order-header-label">Order Placed:</div>
                <div>August 12</div>
              </div>
              <div className="order-total">
                <div className="order-header-label">Total:</div>
                <div>$35.06</div>
              </div>
            </div>

            <div className="order-header-right-section">
              <div className="order-header-label">Order ID:</div>
              <div>27cba69d-4c3d-4098-b42d-ac7fa62b7664</div>
            </div>
          </div>

          <div className="order-details-grid">
            <div className="product-image-container">
              <img src="/images/products/athletic-cotton-socks-6-pairs.jpg" alt="Socks" />
            </div>

            <div className="product-details">
              <div className="product-name">Black and Gray Athletic Cotton Socks - 6 Pairs</div>
              <div className="product-delivery-date">Arriving on: August 15</div>
              <div className="product-quantity">Quantity: 1</div>
              <button className="buy-again-button button-primary" type="button">
                <img className="buy-again-icon" src="/images/icons/buy-again.png" alt="Buy again" />
                <span className="buy-again-message">Add to Cart</span>
              </button>
            </div>

            <div className="product-actions">
              <Link to="/tracking">
                <button className="track-package-button button-secondary" type="button">
                  Track package
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CheckoutPage() {
  return (
    
    <div className="checkout-page">
      <div className="page-title"><title>Ecommerce Project</title></div>

      <div className="checkout-grid">
        <div className="order-summary">
          <div className="cart-item-container">
            <div className="delivery-date">Delivery date: Tuesday, June 21</div>

            <div className="cart-item-details-grid">
              <img className="product-image" src="/images/products/athletic-cotton-socks-6-pairs.jpg" alt="Socks" />

              <div className="cart-item-details">
                <div className="product-name">Black and Gray Athletic Cotton Socks - 6 Pairs</div>
                <div className="product-price">$10.90</div>
                <div className="product-quantity">
                  <span>
                    Quantity: <span className="quantity-label">2</span>
                  </span>
                  <span className="update-quantity-link link-primary">Update</span>
                  <span className="delete-quantity-link link-primary">Delete</span>
                </div>
              </div>

              <div className="delivery-options">
                <div className="delivery-options-title">Choose a delivery option:</div>
                <div className="delivery-option">
                  <input type="radio" checked className="delivery-option-input" name="delivery-option-1" readOnly />
                  <div>
                    <div className="delivery-option-date">Tuesday, June 21</div>
                    <div className="delivery-option-price">FREE Shipping</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="payment-summary">
          <div className="payment-summary-title">Payment Summary</div>
          <div className="payment-summary-row">
            <div>Items (3):</div>
            <div className="payment-summary-money">$42.75</div>
          </div>
          <div className="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div className="payment-summary-money">$47.74</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TrackingPage() {
  return (
    <div className="tracking-page">
      <div className="order-tracking">
        <Link className="back-to-orders-link link-primary" to="/orders">
          View all orders
        </Link>

        <div className="delivery-date">Arriving on Monday, June 13</div>
        <div className="product-info">Black and Gray Athletic Cotton Socks - 6 Pairs</div>
        <div className="product-info">Quantity: 1</div>

        <img className="product-image" src="/images/products/athletic-cotton-socks-6-pairs.jpg" alt="Tracked product" />

        <div className="progress-labels-container">
          <div className="progress-label">Preparing</div>
          <div className="progress-label current-status">Shipped</div>
          <div className="progress-label">Delivered</div>
        </div>

        <div className="progress-bar-container">
          <div className="progress-bar" />
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/tracking" element={<TrackingPage />} />
      </Routes>
    </>
  );
}

export default App;
