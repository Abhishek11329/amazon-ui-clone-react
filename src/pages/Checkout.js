import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Checkout.css";

function Checkout() {
  const { state } = useContext(CartContext);

  const cart = state.cart;

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>

      {/* BILLING SUMMARY */}
      <div className="summary">
        <h3>Order Summary</h3>

        {cart.map((item) => (
          <div key={item.id} className="summary-item">
            <span>
              {item.title} × {item.qty}
            </span>
            <span>₹ {item.price * item.qty}</span>
          </div>
        ))}

        <h4 className="total">Total: ₹ {total}</h4>
      </div>

      {/* SHIPPING FORM */}
      <div className="address">
        <h3>Shipping Address</h3>

        <input type="text" placeholder="Full Name" />
        <input type="text" placeholder="Address" />
        <input type="text" placeholder="City" />
        <input type="text" placeholder="Pincode" />

        <button className="place-btn">Place Order</button>
      </div>
    </div>
  );
}

export default Checkout;
