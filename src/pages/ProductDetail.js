import { useParams } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import products from "../data/products";

function ProductDetail() {
  const { id } = useParams();
  const { dispatch } = useContext(CartContext);

  const product = products.find(
    (item) => item.id === Number(id)
  );

  return (
    <div style={{ padding: "20px" }}>
      <img
        src={product.image}
        alt={product.title}
        style={{ width: "300px" }}
      />

      <h2>{product.title}</h2>
      <p>₹ {product.price}</p>

      <button
        onClick={() =>
          dispatch({ type: "ADD_TO_CART", payload: product })
        }
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductDetail;
