import "./ProductCard.css";

function ProductCard({ product }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.title} />
      <h4>{product.title}</h4>
      <p className="price">₹ {product.price}</p>
      <p className="rating">⭐ {product.rating}</p>
    </div>
  );
}

export default ProductCard;
