import React, { useState } from "react";
import Navbar from "./Navbar";
import PartCard from "./PartCard";

const App = () => {
  const [selectedPart, setSelectedPart] = useState("None");

  const pcPartsList = [
    {
      id: 1,
      name: "Intel Core i5-12400F",
      category: "Processor (CPU)",
      price: 120,
    },
    {
      id: 2,
      name: "Nvidia RTX 4060 Ti",
      category: "Graphics Card (GPU)",
      price: 399,
    },
    {
      id: 3,
      name: "Corsair Vengeance 16GB",
      category: "Memory (RAM)",
      price: 55,
    },
    {
      id: 4,
      name: "Samsung 980 Pro 1TB",
      category: "Storage (SSD)",
      price: 95,
    },
  ];

  const handlePartSelection = (partName) => {
    setSelectedPart(partName);
  };

  return (
    <div style={{ fontFamily: "Arial" }}>
      <Navbar />

      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <h1>PC Builder Guide - Phase 2</h1>

        <div
          style={{
            backgroundColor: "#f1f2f6",
            padding: "10px",
            display: "inline-block",
            borderRadius: "5px",
            marginBottom: "20px",
          }}
        >
          <h3>
            Currently Selected Component:{" "}
            <span style={{ color: "#3498db" }}>{selectedPart}</span>
          </h3>
        </div>

        <p>Explore individual hardware component recommendations below.</p>

        {}
        {pcPartsList.map((part) => (
          <PartCard
            key={part.id}
            name={part.name}
            category={part.category}
            price={part.price}
            onSelectPart={handlePartSelection}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
