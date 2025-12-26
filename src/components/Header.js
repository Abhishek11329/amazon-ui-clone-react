import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "./Header.css";

function Header({ search, setSearch }) {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="header">
      <h2>Amazon UI Clone</h2>

      {/* 🔍 SAME HEADER SEARCH */}
      <input
        type="text"
        placeholder="Search Amazon"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "6px", width: "300px" }}
      />

      <nav>
        <Link to="/">Home</Link>
        <Link to="/cart">Cart</Link>

        {user ? (
          <>
            <span style={{ marginLeft: "10px" }}>
              Hello, <b>{user.name}</b>
            </span>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </nav>
    </div>
  );
}

export default Header;
