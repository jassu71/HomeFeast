import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FoodSection from "./components/FoodSection";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import OrderSuccess from "./components/OrderSuccess";
import MyOrders from "./components/MyOrders";
import CookDashboard from "./pages/CookDashboard";
import Login from "./pages/Login";

import "./App.css";

// API configuration: Vercel production or local development
const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

const API_URL = `${API_BASE_URL}/api/orders`;

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState([]);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [isCookDashboard, setIsCookDashboard] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const [completedOrder, setCompletedOrder] = useState(null);

  const [loggedInUser, setLoggedInUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("homefeastUser")) || null;
    } catch {
      return null;
    }
  });

  // Fetch orders from MongoDB
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Unable to fetch orders");
        }

        const data = await response.json();

        setOrders(Array.isArray(data) ? data : data.orders || []);
      } catch (error) {
        console.error("Fetching orders failed:", error);
      }
    };

    fetchOrders();
  }, []);

  // Add food to cart
  const handleAddToCart = (meal) => {
    setCartItems((previousItems) => {
      const existingItem = previousItems.find(
        (item) => item.id === meal.id
      );

      if (existingItem) {
        return previousItems.map((item) =>
          item.id === meal.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousItems, { ...meal, quantity: 1 }];
    });
  };

  // Cart count
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Update quantity
  const handleUpdateQuantity = (id, change) => {
    setCartItems((previousItems) =>
      previousItems
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove item
  const handleRemoveItem = (id) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== id)
    );
  };

  // Place order
  const handlePlaceOrder = async (order) => {
    try {
      const newOrder = {
        orderId: "HF" + Date.now().toString().slice(-8),
        customerName: order.customer.name,
        phone: order.customer.phone,
        address: `${order.customer.address}, ${order.customer.city} - ${order.customer.pincode}`,
        items: order.items.map((item) => ({
          name: item.name,
          price: Number(item.price),
          quantity: Number(item.quantity),
        })),
        total: Number(order.total),
      };

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newOrder),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to place order");
      }

      const savedOrder = data.order || data;

      setOrders((previousOrders) => [
        savedOrder,
        ...previousOrders,
      ]);

      setCompletedOrder(savedOrder);
      setCartItems([]);
      setIsCheckoutOpen(false);
      setIsCartOpen(false);
      setIsOrdersOpen(false);
      setIsCookDashboard(false);
      setIsLoginOpen(false);
    } catch (error) {
      console.error("Order placement error:", error);
      alert(error.message || "Unable to place order. Please try again.");
    }
  };

  // Continue shopping
  const handleContinueShopping = () => {
    setCompletedOrder(null);
    setIsOrdersOpen(false);
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
    setIsCookDashboard(false);
    setIsLoginOpen(false);
  };

  // Open Cook Dashboard
  const handleCookClick = () => {
    setIsCookDashboard(true);
    setIsOrdersOpen(false);
    setIsCartOpen(false);
    setIsCheckoutOpen(false);
    setIsLoginOpen(false);
    setCompletedOrder(null);
  };

  // Open Orders
  const handleOrdersClick = () => {
    setIsOrdersOpen(true);
    setIsCartOpen(false);
    setIsCheckoutOpen(false);
    setIsCookDashboard(false);
    setIsLoginOpen(false);
    setCompletedOrder(null);
  };

  // Open Cart
  const handleCartClick = () => {
    setIsCartOpen(true);
    setIsCheckoutOpen(false);
    setIsOrdersOpen(false);
    setIsCookDashboard(false);
    setIsLoginOpen(false);
    setCompletedOrder(null);
  };

  // Open Login
  const handleLoginClick = () => {
    setIsLoginOpen(true);
    setIsCartOpen(false);
    setIsCheckoutOpen(false);
    setIsOrdersOpen(false);
    setIsCookDashboard(false);
    setCompletedOrder(null);
  };

  // Successful login
  const handleLoginSuccess = (data) => {
    const user = data.user || null;

    setLoggedInUser(user);

    if (user) {
      localStorage.setItem("homefeastUser", JSON.stringify(user));
    }

    setIsLoginOpen(false);

    if (user?.role === "cook") {
      setIsCookDashboard(true);
    } else {
      setIsCookDashboard(false);
    }

    setIsOrdersOpen(false);
    setIsCartOpen(false);
    setIsCheckoutOpen(false);
    setCompletedOrder(null);
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("homefeastToken");
    localStorage.removeItem("homefeastUser");

    setLoggedInUser(null);

    setIsCookDashboard(false);
    setIsLoginOpen(false);
    setIsOrdersOpen(false);
    setIsCartOpen(false);
    setIsCheckoutOpen(false);
    setCompletedOrder(null);
  };

  return (
    <div className="app">

      {/* Navbar */}
      <Navbar
        cartCount={cartCount}
        onCartClick={handleCartClick}
        onOrdersClick={handleOrdersClick}
        onCookClick={handleCookClick}
        onLoginClick={handleLoginClick}
        loggedInUser={loggedInUser}
        onLogout={handleLogout}
      />

      {/* Main Content */}
      {isLoginOpen ? (
        <Login
          onBack={() => setIsLoginOpen(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      ) : completedOrder ? (
        <OrderSuccess
          order={completedOrder}
          onContinueShopping={handleContinueShopping}
        />
      ) : isCookDashboard ? (
        <div style={{ padding: "30px 0", minHeight: "100vh" }}>
          <CookDashboard
            orders={orders}
            setOrders={setOrders}
          />
        </div>
      ) : isOrdersOpen ? (
        <MyOrders
          orders={orders}
          onContinueShopping={handleContinueShopping}
        />
      ) : (
        <>
          <Hero onCookClick={handleCookClick} />

          <FoodSection onAddToCart={handleAddToCart} />

          {isCartOpen && (
            <Cart
              cartItems={cartItems}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              onClose={() => setIsCartOpen(false)}
              onCheckout={() => {
                setIsCartOpen(false);
                setIsCheckoutOpen(true);
              }}
            />
          )}

          {isCheckoutOpen && (
            <Checkout
              cartItems={cartItems}
              onPlaceOrder={handlePlaceOrder}
              onBack={() => {
                setIsCheckoutOpen(false);
                setIsCartOpen(true);
              }}
            />
          )}
        </>
      )}
    </div>
  );
}

export default App;