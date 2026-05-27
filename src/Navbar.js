import React from "react";

const Navbar = () => {
  return (
    <nav
      style={{
        backgroundColor: "#333",
        padding: "15px",
        display: "flex",
        justifyContent: "space-around",
      }}
    >
      <a href="#home" style={{ color: "white", textDecoration: "none" }}>
        Home
      </a>
      <a href="#parts" style={{ color: "white", textDecoration: "none" }}>
        PC Parts Guide
      </a>
      <a href="#builds" style={{ color: "white", textDecoration: "none" }}>
        Pre-Built Tiers
      </a>
      <a href="#contact" style={{ color: "white", textDecoration: "none" }}>
        Contact Us
      </a>
    </nav>
  );
};

export default Navbar;
