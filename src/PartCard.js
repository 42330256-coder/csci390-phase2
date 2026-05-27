import React from "react";

const PartCard = (props) => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "15px",
        margin: "15px auto",
        maxWidth: "300px",
        boxShadow: "2px 2px 5px rgba(0,0,0,0.1)",
      }}
    >
      <h3>{props.name}</h3>
      <p>
        <strong>Category:</strong> {props.category}
      </p>
      <p style={{ color: "#2ecc71", fontWeight: "bold" }}>
        Price: ${props.price}
      </p>

      {}
      <button
        onClick={() => props.onSelectPart(props.name)}
        style={{
          padding: "5px 10px",
          cursor: "pointer",
          backgroundColor: "#3498db",
          color: "white",
          border: "none",
          borderRadius: "4px",
        }}
      >
        Select Component
      </button>
    </div>
  );
};

export default PartCard;
