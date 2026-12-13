
import {
  CheckCircle,
  Package,
  MapPin,
  Clock,
  ShoppingBag,
} from "lucide-react";

function OrderSuccess({ order, onContinueShopping }) {
  // Support both old frontend order format and MongoDB order format
  const customerName = order.customer?.name || order.customerName || "";
  const customerPhone = order.customer?.phone || order.phone || "";

  const customerAddress = order.customer?.address || order.address || "";
  const customerCity = order.customer?.city || "";
  const customerPincode = order.customer?.pincode || "";

  const orderDate =
    order.orderDate ||
    (order.createdAt
      ? new Date(order.createdAt).toLocaleString()
      : new Date().toLocaleString());

  return (
    <section className="success-section">
      <div className="success-container">

        {/* Success Message */}

        <div className="success-icon">
          <CheckCircle size={65} />
        </div>

        <h1>Order Placed Successfully!</h1>

        <p className="success-message">
          Thank you for choosing HomeFeast.
          Your homemade food is being prepared with love!
        </p>

        {/* Order ID */}

        <div className="order-id-box">
          <span>YOUR ORDER ID</span>
          <h2>{order.orderId}</h2>
          <p>Order Date: {orderDate}</p>
        </div>

        {/* Order Details */}

        <div className="success-details">

          <div className="success-card">

            <h2>
              <Package size={21} />
              Order Details
            </h2>

            {order.items?.map((item, index) => (
              <div
                className="success-item"
                key={item._id || item.id || index}
              >
                <div>
                  <h3>{item.name}</h3>
                  <p>Quantity: {item.quantity}</p>
                </div>

                <strong>
                  ₹{Number(item.price) * Number(item.quantity)}
                </strong>
              </div>
            ))}

            <div className="success-total">
              <span>Total Amount</span>
              <strong>₹{order.total}</strong>
            </div>

          </div>

          <div className="success-card">

            <h2>
              <MapPin size={21} />
              Delivery Information
            </h2>

            <h3>{customerName}</h3>

            <p>{customerAddress}</p>

            {customerCity && (
              <p>
                {customerCity}
                {customerPincode ? ` - ${customerPincode}` : ""}
              </p>
            )}

            <p>Mobile: {customerPhone}</p>

            <div className="delivery-estimate">
              <Clock size={19} />
              <span>Estimated delivery: 30–45 minutes</span>
            </div>

          </div>

        </div>

        {/* Continue Shopping */}

        <button
          className="continue-shopping-btn"
          onClick={onContinueShopping}
        >
          <ShoppingBag size={19} />
          Continue Shopping
        </button>

      </div>
    </section>
  );
}

export default OrderSuccess;