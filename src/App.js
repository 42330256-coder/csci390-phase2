import React, { useState } from "react";
import Navbar from "./Navbar";
import PartCard from "./PartCard";

const App = () => {
  const [selectedPart, setSelectedPart] = useState("None");
  const [activeFilter, setActiveFilter] = useState("All");

  const [totalBudget, setTotalBudget] = useState(1000);
  const [totalSpent, setTotalSpent] = useState(0);

  const pcPartsList = [
    {
      id: 1,
      name: "Intel Core i3-12100F",
      category: "Processor (CPU)",
      price: 80,
      useCase: "School/Work",
    },
    {
      id: 2,
      name: "Intel Arc A580 8GB",
      category: "Graphics Card (GPU)",
      price: 160,
      useCase: "School/Work",
    },
    {
      id: 3,
      name: "AMD Ryzen 5 7600X",
      category: "Processor (CPU)",
      price: 210,
      useCase: "Gaming",
    },
    {
      id: 4,
      name: "Nvidia RTX 4060 Ti",
      category: "Graphics Card (GPU)",
      price: 399,
      useCase: "Gaming",
    },
    {
      id: 5,
      name: "AMD Ryzen 9 7950X",
      category: "Processor (CPU)",
      price: 520,
      useCase: "Workstation",
    },
    {
      id: 6,
      name: "Nvidia RTX 4080 Super",
      category: "Graphics Card (GPU)",
      price: 999,
      useCase: "Workstation",
    },
    {
      id: 7,
      name: "Corsair Vengeance 16GB",
      category: "Memory (RAM)",
      price: 55,
      useCase: "All",
    },
  ];

  const handlePartSelection = (partName) => {
    setSelectedPart(partName);

    const foundPart = pcPartsList.find((part) => part.name === partName);
    if (foundPart) {
      setTotalSpent(totalSpent + foundPart.price);
    }
  };

  const remainingBalance = totalBudget - totalSpent;

  const filteredParts = pcPartsList.filter((part) => {
    if (activeFilter === "All") return true;
    return part.useCase === activeFilter || part.useCase === "All";
  });

  return (
    <div style={{ fontFamily: "Arial", paddingBottom: "50px" }}>
      <Navbar />

      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <h1>PC Builder Guide - Phase 2</h1>

        {}
        <div
          style={{
            backgroundColor: "#f9f9f9",
            border: "1px solid #ddd",
            padding: "20px",
            maxWidth: "450px",
            margin: "20px auto",
            borderRadius: "8px",
            boxShadow: "0px 2px 4px rgba(0,0,0,0.05)",
          }}
        >
          <h3 style={{ margin: "0 0 15px 0" }}>💰 Live Budget Tracker</h3>

          <div style={{ marginBottom: "15px" }}>
            <label style={{ fontWeight: "bold" }}>Your Max Budget: $</label>
            <input
              type="number"
              value={totalBudget}
              onChange={(e) => setTotalBudget(Number(e.target.value))}
              style={{
                padding: "6px",
                width: "90px",
                borderRadius: "4px",
                border: "1px solid #ccc",
              }}
            />
          </div>

          <p>
            Last Added:{" "}
            <strong style={{ color: "#3498db" }}>{selectedPart}</strong>
          </p>
          <p>
            Total Cost: <strong>${totalSpent}</strong>
          </p>

          {}
          <p
            style={{
              color: remainingBalance < 0 ? "#e74c3c" : "#2ecc71",
              fontWeight: "bold",
              fontSize: "1.1em",
            }}
          >
            Remaining: ${remainingBalance}{" "}
            {remainingBalance < 0 ? "(Budget Exceeded!)" : ""}
          </p>

          <button
            onClick={() => {
              setTotalSpent(0);
              setSelectedPart("None");
            }}
            style={{
              padding: "6px 12px",
              backgroundColor: "#7f8c8d",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              marginTop: "5px",
            }}
          >
            Clear Current Build
          </button>
        </div>
        {}

        {}
        <div style={{ margin: "25px 0" }}>
          <button
            onClick={() => setActiveFilter("All")}
            style={{
              padding: "10px 15px",
              margin: "5px",
              cursor: "pointer",
              borderRadius: "5px",
              border: "1px solid #ccc",
              backgroundColor: activeFilter === "All" ? "#3498db" : "#fff",
              color: activeFilter === "All" ? "#fff" : "#000",
            }}
          >
            Show All
          </button>
          <button
            onClick={() => setActiveFilter("School/Work")}
            style={{
              padding: "10px 15px",
              margin: "5px",
              cursor: "pointer",
              borderRadius: "5px",
              border: "1px solid #ccc",
              backgroundColor:
                activeFilter === "School/Work" ? "#3498db" : "#fff",
              color: activeFilter === "School/Work" ? "#fff" : "#000",
            }}
          >
            🎓 School / Work
          </button>
          <button
            onClick={() => setActiveFilter("Gaming")}
            style={{
              padding: "10px 15px",
              margin: "5px",
              cursor: "pointer",
              borderRadius: "5px",
              border: "1px solid #ccc",
              backgroundColor: activeFilter === "Gaming" ? "#3498db" : "#fff",
              color: activeFilter === "Gaming" ? "#fff" : "#000",
            }}
          >
            🎮 Gaming Build
          </button>
          <button
            onClick={() => setActiveFilter("Workstation")}
            style={{
              padding: "10px 15px",
              margin: "5px",
              cursor: "pointer",
              borderRadius: "5px",
              border: "1px solid #ccc",
              backgroundColor:
                activeFilter === "Workstation" ? "#3498db" : "#fff",
              color: activeFilter === "Workstation" ? "#fff" : "#000",
            }}
          >
            💼 Workstation
          </button>
        </div>

        <hr
          style={{ width: "60%", margin: "25px auto", borderColor: "#eee" }}
        />

        {/* Render Hardware List */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "15px",
          }}
        >
          {filteredParts.map((part) => (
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
    </div>
  );
};

export default App;
