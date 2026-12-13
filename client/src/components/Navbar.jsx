
import {
  MapPin,
  ShoppingBag,
  User,
  Menu,
  ClipboardList,
} from "lucide-react";

function Navbar({
  onCookClick,
  cartCount = 0,
  onCartClick,
  onOrdersClick,
  onLoginClick,
  loggedInUser,
  onLogout,
}) {
  return (
    <nav className="navbar">
      <div className="nav-container">

        {/* Logo */}
        <a href="/" className="logo">
          Home<span>Feast</span>
        </a>

        {/* Navigation Links */}
        <div className="nav-links">
          <a href="/">Home</a>

          <a href="#explore">Explore Meals</a>

          <a
            href="#cook-dashboard"
            onClick={(e) => {
              e.preventDefault();
              onCookClick?.();
            }}
          >
            Become a Cook
          </a>
        </div>

        {/* Navigation Actions */}
        <div className="nav-actions">

          <button className="location-btn">
            <MapPin size={17} />
            Location
          </button>

          {/* Orders */}
          <button
            className="icon-btn orders-btn"
            onClick={onOrdersClick}
            aria-label="My Orders"
            title="My Orders"
          >
            <ClipboardList size={20} />
          </button>

          {/* Cart */}
          <button
            className="icon-btn cart-button"
            onClick={onCartClick}
            aria-label={`Shopping cart, ${cartCount} items`}
          >
            <ShoppingBag size={20} />

            {cartCount > 0 && (
              <span className="cart-count">
                {cartCount}
              </span>
            )}
          </button>

          {/* Authentication */}
          {loggedInUser ? (
            <div className="navbar-user">
              <span className="navbar-welcome">
                <User size={17} />
                Hi, {loggedInUser.name}
              </span>

              <button
                className="logout-btn"
                onClick={onLogout}
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              className="login-btn"
              onClick={onLoginClick}
            >
              <User size={17} />
              Login
            </button>
          )}

        </div>

        {/* Mobile Menu */}
        <button
          className="mobile-menu"
          aria-label="Open menu"
        >
          <Menu size={25} />
        </button>

      </div>
    </nav>
  );
}

export default Navbar;
