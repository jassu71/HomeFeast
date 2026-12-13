import { Search, MapPin, ArrowRight } from "lucide-react";

function Hero({ onCookClick }) {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <span className="hero-tag">
            FRESH • HOMEMADE • DELIVERED
          </span>

          <h1>
            Homemade food,<br />
            <span>made with love.</span>
          </h1>

          <p className="hero-description">
            Discover delicious homemade meals prepared by talented home cooks near you.
          </p>

          <div className="hero-search">
            <MapPin size={20} />
            <input
              type="text"
              placeholder="Enter your delivery location"
            />
            <button aria-label="Search meals">
              <Search size={20} />
              Search
            </button>
          </div>

          <div className="hero-buttons">
            <a href="#explore" className="explore-btn">
              Explore Meals <ArrowRight size={18} />
            </a>

        <button
  type="button"
  className="cook-btn"
  onClick={() => {
    if (onCookClick) {
      onCookClick();
    } else {
      console.error("onCookClick is not connected");
    }
  }}
>
  Become a Cook
</button>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
            alt="Fresh homemade food served in a bowl"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;