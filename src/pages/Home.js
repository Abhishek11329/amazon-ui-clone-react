import products from "../data/products";
import { Link } from "react-router-dom";
import "./Home.css";

function Home({ search }) {
  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Products</h2>

      {/* 👇 YAHAN SE GRID START */}
      <div className="products-grid">
        {filteredProducts.length === 0 && <p>No product found</p>}

        {filteredProducts.map((p) => (
          <div className="product-card" key={p.id}>
            <img src={p.image} alt={p.title} />
            <h3>{p.title}</h3>
            <p>₹ {p.price}</p>

            <Link to={`/product/${p.id}`}>View Details</Link>
          </div>
        ))}
      </div>
      {/* 👆 GRID END */}
    </div>
  );
}

export default Home;
