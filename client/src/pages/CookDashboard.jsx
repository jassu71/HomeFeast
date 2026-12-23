import { useState, useEffect } from "react";

import {
  ChefHat,
  Utensils,
  ShoppingBag,
  IndianRupee,
  Plus,
  Pencil,
  Trash2,
  CheckCircle,
  XCircle,
} from "lucide-react";

// Production and local development API configuration
const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

const ORDER_API = `${API_BASE_URL}/api/orders`;
const FOOD_API = `${API_BASE_URL}/api/foods`;

function CookDashboard({ orders = [], setOrders }) {
  const [foodItems, setFoodItems] = useState([]);

  const [newFood, setNewFood] = useState({
    name: "",
    category: "Lunch",
    price: "",
  });

  const [editingFoodId, setEditingFoodId] = useState(null);

  const [editFood, setEditFood] = useState({
    name: "",
    category: "Lunch",
    price: "",
  });

  const [updatingFood, setUpdatingFood] = useState(false);
  const [updatingOrder, setUpdatingOrder] = useState(null);
  const [loadingFoods, setLoadingFoods] = useState(true);
  const [foodActionLoading, setFoodActionLoading] = useState(false);

  // Fetch food items
  const fetchFoods = async () => {
    try {
      setLoadingFoods(true);

      const response = await fetch(FOOD_API);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch menu");
      }

      setFoodItems(Array.isArray(data) ? data : data.foods || []);
    } catch (error) {
      console.error("Fetching foods failed:", error);
      alert("Unable to load menu from server.");
    } finally {
      setLoadingFoods(false);
    }
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  // Add food item
  const handleAddFood = async (e) => {
    e.preventDefault();

    if (!newFood.name.trim() || Number(newFood.price) <= 0) {
      alert("Please enter a valid food name and price.");
      return;
    }

    try {
      setFoodActionLoading(true);

      const response = await fetch(FOOD_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: newFood.name.trim(),
          category: newFood.category,
          price: Number(newFood.price),
          available: true,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to add food");
      }

      const savedFood = data.food || data;

      setFoodItems((previousItems) => [
        savedFood,
        ...previousItems,
      ]);

      setNewFood({
        name: "",
        category: "Lunch",
        price: "",
      });

      alert("Food item added successfully!");
    } catch (error) {
      console.error("Adding food failed:", error);
      alert(error.message || "Unable to add food item.");
    } finally {
      setFoodActionLoading(false);
    }
  };

  // Start editing food
  const handleStartEdit = (item) => {
    setEditingFoodId(item._id);

    setEditFood({
      name: item.name,
      category: item.category,
      price: String(item.price),
    });
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingFoodId(null);

    setEditFood({
      name: "",
      category: "Lunch",
      price: "",
    });
  };

  // Update food item in MongoDB
  const handleUpdateFood = async (e) => {
    e.preventDefault();

    if (
      !editFood.name.trim() ||
      !Number.isFinite(Number(editFood.price)) ||
      Number(editFood.price) <= 0
    ) {
      alert("Enter a valid food name and price.");
      return;
    }

    try {
      setUpdatingFood(true);

      const response = await fetch(
        `${FOOD_API}/${encodeURIComponent(editingFoodId)}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: editFood.name.trim(),
            category: editFood.category,
            price: Number(editFood.price),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update food");
      }

      const updatedFood = data.food;

      setFoodItems((previousItems) =>
        previousItems.map((item) =>
          item._id === editingFoodId
            ? { ...item, ...updatedFood }
            : item
        )
      );

      handleCancelEdit();

      alert("Food item updated successfully!");
    } catch (error) {
      console.error("Updating food failed:", error);
      alert(error.message || "Unable to update food item.");
    } finally {
      setUpdatingFood(false);
    }
  };

  // Delete food item
  const handleDeleteFood = async (id) => {
    try {
      const response = await fetch(
        `${FOOD_API}/${encodeURIComponent(id)}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete food");
      }

      setFoodItems((previousItems) =>
        previousItems.filter((item) => item._id !== id)
      );
    } catch (error) {
      console.error("Deleting food failed:", error);
      alert(error.message || "Unable to delete food item.");
    }
  };

  // Toggle availability
  const handleToggleAvailability = async (id) => {
    try {
      const response = await fetch(
        `${FOOD_API}/${encodeURIComponent(id)}/availability`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update availability");
      }

      const updatedFood = data.food;

      setFoodItems((previousItems) =>
        previousItems.map((item) =>
          item._id === id
            ? { ...item, ...updatedFood }
            : item
        )
      );
    } catch (error) {
      console.error("Availability update failed:", error);
      alert(error.message || "Unable to update availability.");
    }
  };

  // Update order status
  const handleOrderStatus = async (orderId, status) => {
    try {
      setUpdatingOrder(orderId);

      const response = await fetch(
        `${ORDER_API}/${encodeURIComponent(orderId)}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update order status");
      }

      const updatedOrder = data.order || data;

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order.orderId === orderId
            ? { ...order, ...updatedOrder, status }
            : order
        )
      );
    } catch (error) {
      console.error("Order status update failed:", error);
      alert(error.message || "Failed to update order status");
    } finally {
      setUpdatingOrder(null);
    }
  };

  const pendingOrders = orders.filter(
    (order) =>
      order.status === "Placed" ||
      order.status === "Pending"
  ).length;

  const totalEarnings = orders
    .filter(
      (order) =>
        order.status === "Accepted" ||
        order.status === "Delivered"
    )
    .reduce(
      (total, order) => total + Number(order.total || 0),
      0
    );

  return (
    <section className="cook-dashboard">
      <div className="cook-container">

        <div className="cook-heading">
          <div>
            <span>HOMEFEAST PARTNER</span>
            <h1>Cook Dashboard</h1>
            <p>Manage your kitchen and grow your food business.</p>
          </div>

          <div className="cook-profile">
            <ChefHat size={30} />
            <div>
              <h3>My Kitchen</h3>
              <p>Home Cook</p>
            </div>
          </div>
        </div>

        {/* Dashboard statistics */}
        <div className="cook-stats">
          <div className="cook-stat-card">
            <Utensils size={25} />
            <p>Total Food Items</p>
            <h2>{foodItems.length}</h2>
          </div>

          <div className="cook-stat-card">
            <ShoppingBag size={25} />
            <p>Total Orders</p>
            <h2>{orders.length}</h2>
          </div>

          <div className="cook-stat-card">
            <CheckCircle size={25} />
            <p>Pending Orders</p>
            <h2>{pendingOrders}</h2>
          </div>

          <div className="cook-stat-card">
            <IndianRupee size={25} />
            <p>Accepted/Delivered Order Value</p>
            <h2>₹{totalEarnings}</h2>
          </div>
        </div>

        {/* Add Food */}
        <div className="cook-section">
          <h2>Add New Food Item</h2>

          <form className="add-food-form" onSubmit={handleAddFood}>
            <input
              type="text"
              placeholder="Food name"
              value={newFood.name}
              onChange={(e) =>
                setNewFood({
                  ...newFood,
                  name: e.target.value,
                })
              }
              required
            />

            <select
              value={newFood.category}
              onChange={(e) =>
                setNewFood({
                  ...newFood,
                  category: e.target.value,
                })
              }
            >
              <option value="Breakfast">Breakfast</option>
              <option value="Lunch">Lunch</option>
              <option value="Dinner">Dinner</option>
              <option value="Snacks">Snacks</option>
            </select>

            <input
              type="number"
              placeholder="Price in ₹"
              min="1"
              value={newFood.price}
              onChange={(e) =>
                setNewFood({
                  ...newFood,
                  price: e.target.value,
                })
              }
              required
            />

            <button type="submit" disabled={foodActionLoading}>
              <Plus size={18} />
              {foodActionLoading ? "Adding..." : "Add Food"}
            </button>
          </form>
        </div>

        {/* Manage Menu */}
        <div className="cook-section">
          <h2>Manage Your Menu</h2>

          <div className="cook-food-list">
            {loadingFoods ? (
              <p>Loading menu...</p>
            ) : foodItems.length === 0 ? (
              <p>No food items yet. Add your first menu item!</p>
            ) : (
              foodItems.map((item) => (
                <div className="cook-food-card" key={item._id}>
                  {editingFoodId === item._id ? (
                    <form
                      onSubmit={handleUpdateFood}
                      className="edit-food-form"
                    >
                      <input
                        type="text"
                        placeholder="Food name"
                        value={editFood.name}
                        onChange={(e) =>
                          setEditFood({
                            ...editFood,
                            name: e.target.value,
                          })
                        }
                        required
                      />

                      <select
                        value={editFood.category}
                        onChange={(e) =>
                          setEditFood({
                            ...editFood,
                            category: e.target.value,
                          })
                        }
                      >
                        <option value="Breakfast">Breakfast</option>
                        <option value="Lunch">Lunch</option>
                        <option value="Dinner">Dinner</option>
                        <option value="Snacks">Snacks</option>
                      </select>

                      <input
                        type="number"
                        min="1"
                        placeholder="Price"
                        value={editFood.price}
                        onChange={(e) =>
                          setEditFood({
                            ...editFood,
                            price: e.target.value,
                          })
                        }
                        required
                      />

                      <button
                        type="submit"
                        disabled={updatingFood}
                      >
                        {updatingFood ? "Saving..." : "Save"}
                      </button>

                      <button
                        type="button"
                        onClick={handleCancelEdit}
                        disabled={updatingFood}
                      >
                        Cancel
                      </button>
                    </form>
                  ) : (
                    <>
                      <div>
                        <h3>{item.name}</h3>
                        <p>{item.category}</p>
                        <strong>₹{item.price}</strong>
                      </div>

                      <div className="cook-food-actions">
                        <button
                          className="availability-btn available"
                          onClick={() => handleStartEdit(item)}
                          aria-label={`Edit ${item.name}`}
                        >
                          <Pencil size={18} />
                          Edit
                        </button>

                        <button
                          className={
                            item.available
                              ? "availability-btn available"
                              : "availability-btn unavailable"
                          }
                          onClick={() =>
                            handleToggleAvailability(item._id)
                          }
                        >
                          {item.available
                            ? "Available"
                            : "Unavailable"}
                        </button>

                        <button
                          className="delete-food-btn"
                          onClick={() =>
                            handleDeleteFood(item._id)
                          }
                          aria-label={`Delete ${item.name}`}
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Incoming Orders */}
        <div className="cook-section">
          <h2>Incoming Orders</h2>

          <div className="cook-orders-list">
            {orders.length === 0 ? (
              <p>No customer orders yet. New orders will appear here.</p>
            ) : (
              orders.map((order) => (
                <div className="cook-order-card" key={order.orderId}>
                  <div>
                    <span>{order.orderId}</span>

                    <h3>
                      {order.items?.length
                        ? order.items
                            .map(
                              (item) =>
                                `${item.name} × ${item.quantity}`
                            )
                            .join(", ")
                        : "Food Order"}
                    </h3>

                    <p>
                      Customer: {order.customerName || "Customer"}
                    </p>

                    <p>
                      Phone: {order.phone || "Not provided"}
                    </p>

                    <strong>
                      ₹{Number(order.total || 0)}
                    </strong>
                  </div>

                  <div className="cook-order-actions">
                    {(order.status === "Placed" ||
                      order.status === "Pending") && (
                      <>
                        <button
                          className="accept-btn"
                          disabled={updatingOrder === order.orderId}
                          onClick={() =>
                            handleOrderStatus(
                              order.orderId,
                              "Accepted"
                            )
                          }
                        >
                          <CheckCircle size={16} />
                          Accept
                        </button>

                        <button
                          className="reject-btn"
                          disabled={updatingOrder === order.orderId}
                          onClick={() =>
                            handleOrderStatus(
                              order.orderId,
                              "Rejected"
                            )
                          }
                        >
                          <XCircle size={16} />
                          Reject
                        </button>
                      </>
                    )}

                    {order.status === "Accepted" && (
                      <button
                        className="accept-btn"
                        disabled={updatingOrder === order.orderId}
                        onClick={() =>
                          handleOrderStatus(
                            order.orderId,
                            "Delivered"
                          )
                        }
                      >
                        <CheckCircle size={16} />
                        Mark Delivered
                      </button>
                    )}

                    {updatingOrder === order.orderId && (
                      <span>Updating...</span>
                    )}

                    {order.status === "Rejected" && (
                      <span className="order-result rejected">
                        Rejected
                      </span>
                    )}

                    {order.status === "Delivered" && (
                      <span className="order-result delivered">
                        Delivered
                      </span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </section>
  );
}

export default CookDashboard;