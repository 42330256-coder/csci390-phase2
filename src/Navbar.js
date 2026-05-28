import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav
      style={{
        backgroundColor: "#2c3e50",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: "white",
      }}
    >
      <h2 style={{ margin: 0 }}>🖥️ TechSpecs</h2>

      <div>
        <Link
          to="/"
          style={{
            color: "white",
            marginRight: "20px",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          Home
        </Link>
        <Link
          to="/builder"
          style={{
            color: "white",
            marginRight: "20px",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          PC Builder
        </Link>
        <Link
          to="/about"
          style={{
            color: "white",
            marginRight: "20px",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          About
        </Link>
        <Link
          to="/contact"
          style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}
        >
          Contact
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
