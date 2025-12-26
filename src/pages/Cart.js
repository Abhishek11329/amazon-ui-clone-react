import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

import "./Cart.css";

function Cart() {
  const { state, dispatch } = useContext(CartContext);

  const total = state.cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  if (state.cart.length === 0) {
    return <h2 style={{ padding: "20px" }}>🛒 Cart is empty</h2>;
  }

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>

      {state.cart.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={item.image} alt={item.title} />

          <div className="cart-info">
            <h4>{item.title}</h4>
            <p>₹ {item.price}</p>

            <div className="qty-controls">
              <button
                onClick={() =>
                  dispatch({ type: "DECREASE_QTY", payload: item.id })
                }
              >
                −
              </button>

              <span>{item.qty}</span>

              <button
                onClick={() =>
                  dispatch({ type: "INCREASE_QTY", payload: item.id })
                }
              >
                +
              </button>
            </div>

            <button
              className="remove-btn"
              onClick={() =>
                dispatch({ type: "REMOVE", payload: item.id })
              }
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <h3 className="total">Total: ₹ {total}</h3>
      <Link to="/checkout">
  <button className="checkout-btn">
    Proceed to Checkout
  </button>
</Link>

    </div>
  );
}

export default Cart;
