
import { useState } from "react";
import { ArrowLeft, ShoppingBag } from "lucide-react";

function Checkout({ cartItems, onPlaceOrder, onBack }) {
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryFee = subtotal > 299 ? 0 : 30;
  const total = subtotal + deliveryFee;

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      await onPlaceOrder({
        customer,
        items: cartItems,
        subtotal,
        deliveryFee,
        total,
        orderDate: new Date().toLocaleString(),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="checkout-section">
      <div className="checkout-container">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={18} />
          Back to Cart
        </button>

        <h1>Complete Your Order</h1>

        <p className="checkout-subtitle">
          Just a few details before your homemade food arrives!
        </p>

        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <h2>Delivery Information</h2>

            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={customer.name}
              onChange={handleChange}
              required
            />

            <label>Mobile Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter 10-digit mobile number"
              value={customer.phone}
              onChange={handleChange}
              pattern="[6-9][0-9]{9}"
              maxLength="10"
              title="Enter a valid 10-digit Indian mobile number"
              required
            />

            <label>Delivery Address</label>
            <textarea
              name="address"
              placeholder="House number, street, area"
              value={customer.address}
              onChange={handleChange}
              required
            />

            <div className="address-row">
              <div>
                <label>City</label>
                <input
                  type="text"
                  name="city"
                  placeholder="Your city"
                  value={customer.city}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label>PIN Code</label>
                <input
                  type="text"
                  name="pincode"
                  placeholder="6-digit PIN"
                  value={customer.pincode}
                  onChange={handleChange}
                  pattern="[0-9]{6}"
                  maxLength="6"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="place-order-btn"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Placing Order..."
                : `Place Order – ₹${total}`}
            </button>
          </form>

          <div className="checkout-summary">
            <h2>
              <ShoppingBag size={21} />
              Order Summary
            </h2>

            {cartItems.map((item) => (
              <div className="checkout-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div>
                  <h3>{item.name}</h3>
                  <p>Quantity: {item.quantity}</p>
                </div>

                <strong>
                  ₹{item.price * item.quantity}
                </strong>
              </div>
            ))}

            <div className="checkout-total">
              <p>
                Subtotal
                <strong>₹{subtotal}</strong>
              </p>

              <p>
                Delivery Fee
                <strong>
                  {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
                </strong>
              </p>

              <h3>
                Total Amount
                <strong>₹{total}</strong>
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Checkout;
