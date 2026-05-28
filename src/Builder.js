import React, { useState } from "react";
import PartCard from "./PartCard";

const Builder = () => {
  const [selectedPart, setSelectedPart] = useState("None");
  const [activeFilter, setActiveFilter] = useState("All");
  const [totalSpent, setTotalSpent] = useState(0);

  const [totalBudget, setTotalBudget] = useState(1000);
  const [budgetError, setBudgetError] = useState("");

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

  const handleBudgetChange = (e) => {
    const rawValue = e.target.value;

    if (rawValue === "") {
      setTotalBudget("");
      setBudgetError("Budget cannot be empty.");
      return;
    }

    const numericValue = Number(rawValue);

    if (numericValue < 0) {
      setBudgetError("Negative budgets are not allowed!");
    } else if (numericValue > 50000) {
      setBudgetError("Budget limit exceeded ($50,000 max).");
    } else {
      setBudgetError("");
      setTotalBudget(numericValue);
    }
  };

  const handlePartSelection = (partName) => {
    setSelectedPart(partName);
    const foundPart = pcPartsList.find((part) => part.name === partName);
    if (foundPart) {
      setTotalSpent(totalSpent + foundPart.price);
    }
  };

  const currentBudgetLimit = totalBudget === "" ? 0 : totalBudget;
  const remainingBalance = currentBudgetLimit - totalSpent;

  const filteredParts = pcPartsList.filter((part) => {
    if (activeFilter === "All") return true;
    return part.useCase === activeFilter || part.useCase === "All";
  });

  return (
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
        }}
      >
        <h3>💰 Live Budget Tracker</h3>

        <div style={{ marginBottom: "10px" }}>
          <label style={{ fontWeight: "bold" }}>Your Max Budget: $</label>
          <input
            type="number"
            value={totalBudget}
            onChange={handleBudgetChange}
            style={{
              padding: "6px",
              width: "90px",
              border: budgetError ? "2px solid #e74c3c" : "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
        </div>

        {budgetError && (
          <p
            style={{
              color: "#e74c3c",
              fontSize: "0.85em",
              margin: "0 0 10px 0",
              fontWeight: "bold",
            }}
          >
            ⚠️ {budgetError}
          </p>
        )}

        <p>
          Last Added:{" "}
          <strong style={{ color: "#3498db" }}>{selectedPart}</strong>
        </p>
        <p>
          Total Cost: <strong>${totalSpent}</strong>
        </p>
        <p
          style={{
            color: remainingBalance < 0 ? "#e74c3c" : "#2ecc71",
            fontWeight: "bold",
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
          style={{ padding: "6px 12px" }}
        >
          Clear Build
        </button>
      </div>

      <div style={{ margin: "25px 0" }}>
        <button
          onClick={() => setActiveFilter("All")}
          style={{ padding: "10px 15px", margin: "5px" }}
        >
          Show All
        </button>
        <button
          onClick={() => setActiveFilter("School/Work")}
          style={{ padding: "10px 15px", margin: "5px" }}
        >
          🎓 School / Work
        </button>
        <button
          onClick={() => setActiveFilter("Gaming")}
          style={{ padding: "10px 15px", margin: "5px" }}
        >
          🎮 Gaming Build
        </button>
        <button
          onClick={() => setActiveFilter("Workstation")}
          style={{ padding: "10px 15px", margin: "5px" }}
        >
          💼 Workstation
        </button>
      </div>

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
  );
};

export default Builder;
