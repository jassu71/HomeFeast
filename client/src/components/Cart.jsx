import { Plus, Minus, Trash2, ShoppingBag, X } from "lucide-react";

function Cart({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClose,
  onCheckout,
}) {
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-overlay">
      <div className="cart-panel">

        <div className="cart-header">
          <div>
            <h2>Your Cart</h2>
            <p>{cartItems.length} different items</p>
          </div>

          <button className="cart-close" onClick={onClose}>
            <X size={22} />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <ShoppingBag size={55} />
            <h3>Your cart is empty</h3>
            <p>Add some delicious homemade meals!</p>
            <button onClick={onClose}>Explore Meals</button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((item) => (
                <div className="cart-item" key={item.id}>

                  <img src={item.image} alt={item.name} />

                  <div className="cart-item-details">
                    <h3>{item.name}</h3>
                    <p>{item.cook}</p>
                    <strong>₹{item.price}</strong>

                    <div className="quantity-controls">
                      <button
                        onClick={() =>
                          onUpdateQuantity(item.id, -1)
                        }
                      >
                        <Minus size={15} />
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() =>
                          onUpdateQuantity(item.id, 1)
                        }
                      >
                        <Plus size={15} />
                      </button>
                    </div>
                  </div>

                  <button
                    className="remove-item"
                    onClick={() => onRemoveItem(item.id)}
                    aria-label={`Remove ${item.name}`}
                  >
                    <Trash2 size={18} />
                  </button>

                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div className="subtotal-row">
                <span>Subtotal</span>
                <strong>₹{subtotal}</strong>
              </div>

              <div className="subtotal-row">
                <span>Delivery</span>
                <span>Calculated at checkout</span>
              </div>

              <div className="total-row">
                <span>Total</span>
                <strong>₹{subtotal}</strong>
              </div>

             <button
  className="checkout-btn"
  onClick={onCheckout}
>
  Proceed to Checkout
</button>
            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default Cart;