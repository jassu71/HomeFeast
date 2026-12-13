
import {
  Package,
  Clock,
  CheckCircle,
  ShoppingBag,
} from "lucide-react";

function MyOrders({ orders = [], onContinueShopping }) {
  const getStatusIcon = (status) => {
    if (status === "Delivered") return <CheckCircle size={15} />;
    if (status === "Rejected") return <Package size={15} />;
    return <Clock size={15} />;
  };

  const getOrderDate = (order) => {
    if (order.orderDate) return order.orderDate;

    if (order.createdAt) {
      return new Date(order.createdAt).toLocaleString();
    }

    return "Date unavailable";
  };

  return (
    <section className="orders-section">
      <div className="orders-container">

        <div className="orders-heading">
          <div>
            <span className="section-tag">YOUR FOOD JOURNEY</span>
            <h1>My Orders</h1>
            <p>Keep track of your delicious homemade meals.</p>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="no-orders">
            <ShoppingBag size={55} />
            <h2>No orders yet</h2>
            <p>Your delicious journey starts with your first order.</p>

            <button onClick={onContinueShopping}>
              Explore Meals
            </button>
          </div>
        ) : (
          <div className="orders-list">

            {orders.map((order, index) => {
              const status = order.status || "Placed";

              return (
                <div
                  className="order-card"
                  key={order._id || order.orderId || index}
                >

                  <div className="order-card-header">
                    <div>
                      <span>ORDER ID</span>
                      <h3>{order.orderId}</h3>
                      <p>{getOrderDate(order)}</p>
                    </div>

                    <span className="order-status">
                      {getStatusIcon(status)}
                      {status}
                    </span>
                  </div>

                  <div className="order-food-list">
                    {order.items?.map((item, itemIndex) => (
                      <div
                        className="order-food-item"
                        key={item._id || item.id || itemIndex}
                      >
                        {item.image && (
                          <img src={item.image} alt={item.name} />
                        )}

                        <div>
                          <h4>{item.name}</h4>
                          <p>Quantity: {item.quantity}</p>
                        </div>

                        <strong>
                          ₹{Number(item.price) * Number(item.quantity)}
                        </strong>
                      </div>
                    ))}
                  </div>

                  <div className="order-card-footer">
                    <div>
                      <span>Total Amount</span>
                      <h3>₹{order.total}</h3>
                    </div>

                    <span className="order-placed">
                      {getStatusIcon(status)}
                      {status}
                    </span>
                  </div>

                </div>
              );
            })}

          </div>
        )}

        <button
          className="continue-shopping-btn"
          onClick={onContinueShopping}
        >
          Explore More Meals
        </button>

      </div>
    </section>
  );
}

export default MyOrders;
