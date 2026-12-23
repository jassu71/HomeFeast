import { useState, useEffect } from "react";
import { Star, Clock, Plus, Search } from "lucide-react";

// Production and local API configuration
const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

const API_URL = `${API_BASE_URL}/api/foods`;

const categories = ["All", "Breakfast", "Lunch", "Dinner", "Snacks"];

const FOOD_IMAGES = {
  "Hyderabadi Chicken Biryani":
    "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=700&q=80",

  "Masala Dosa":
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzwHxlZbDVmrHtdLW5hM44i5Si5ehB9n14TRfwgTgQ9AQzfBuvwdObTQU_24k9YgGDZayKc-kBOY8nEyuQLPf-tMsIEq_8u_Xldh5FeNx8jw&s=10",

  "Idli with Sambar":
    "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=700&q=80",

  "Andhra Chicken Curry":
    "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=700&q=80",

  "Paneer Butter Masala":
    "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=700&q=80",

  "Crispy Samosa":
    "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80",

  "Vegetable Fried Rice":
    "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=80",

  "Andhra Veg Meals":
    "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80",

  "Poori with Potato Curry":
    "https://lookaside.instagram.com/seo/google_widget/crawler/?media_id=3731676475243486806",

  "Gobi Manchurian":
    "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=80",

  "Homemade Egg Fried Rice":
    "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=700&q=80",

  "Chicken 65":
    "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=700&q=80",
};

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80";

function FoodSection({ onAddToCart }) {
  const [meals, setMeals] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMeals = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`Unable to load meals. Status: ${response.status}`);
      }

      const data = await response.json();
      const foods = Array.isArray(data) ? data : data.foods || [];

      const availableFoods = foods
        .filter((food) => food.available !== false)
        .map((food) => ({
          ...food,
          id: food._id || food.id,
          cook: food.cook || "HomeFeast Home Cook",
          rating: food.rating || 4.8,
          time: food.time || "30-35 min",
          image: FOOD_IMAGES[food.name] || food.image || DEFAULT_IMAGE,
        }));

      setMeals(availableFoods);
    } catch (err) {
      console.error("Fetching meals failed:", err);
      setError(
        "Unable to load meals. Please check your backend connection."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMeals();
  }, []);

  const filteredMeals = meals.filter((meal) => {
    const matchesCategory =
      selectedCategory === "All" ||
      meal.category?.toLowerCase() === selectedCategory.toLowerCase();

    const search = searchTerm.trim().toLowerCase();

    const matchesSearch =
      meal.name?.toLowerCase().includes(search) ||
      meal.category?.toLowerCase().includes(search) ||
      meal.cook?.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  const handleImageError = (event) => {
    const image = event.currentTarget;

    if (!image.dataset.fallback) {
      image.dataset.fallback = "true";
      image.src = DEFAULT_IMAGE;
    } else {
      image.onerror = null;
      image.src = "https://placehold.co/600x400?text=Homemade+Food";
    }
  };

  return (
    <section className="food-section" id="explore">
      <div className="food-container">
        <div className="section-heading">
          <div>
            <span className="section-tag">MADE WITH LOVE</span>
            <h2>Popular Homemade Meals</h2>
            <p>
              Fresh, delicious food prepared by home cooks near you.
            </p>
          </div>

          <button
            type="button"
            className="view-all"
            onClick={fetchMeals}
          >
            Refresh meals ↻
          </button>
        </div>

        <div className="food-search">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search meals, categories or cooks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="category-filters">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              className={`category-btn ${
                selectedCategory === category ? "active" : ""
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {loading && (
          <p className="no-meals">Loading homemade meals...</p>
        )}

        {!loading && error && (
          <div className="no-meals">
            <p>{error}</p>
            <button type="button" onClick={fetchMeals}>
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && (
          <div className="food-grid">
            {filteredMeals.length > 0 ? (
              filteredMeals.map((meal) => (
                <div className="food-card" key={meal.id}>
                  <div className="food-image">
                    <img
                      src={meal.image}
                      alt={meal.name}
                      loading="lazy"
                      onError={handleImageError}
                    />

                    <span className="food-category">
                      {meal.category}
                    </span>
                  </div>

                  <div className="food-details">
                    <div className="food-title-row">
                      <h3>{meal.name}</h3>

                      <span className="food-rating">
                        <Star size={15} fill="currentColor" />
                        {meal.rating}
                      </span>
                    </div>

                    <p className="cook-name">
                      By {meal.cook}
                    </p>

                    {meal.description && (
                      <p className="cook-name">
                        {meal.description}
                      </p>
                    )}

                    <div className="food-bottom">
                      <div>
                        <h3 className="food-price">
                          ₹{meal.price}
                        </h3>

                        <span className="delivery-time">
                          <Clock size={14} />
                          {meal.time}
                        </span>
                      </div>

                      <button
                        type="button"
                        className="add-food-btn"
                        onClick={() => onAddToCart(meal)}
                        aria-label={`Add ${meal.name} to cart`}
                      >
                        <Plus size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="no-meals">
                No meals found. Try another search or category.
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default FoodSection;