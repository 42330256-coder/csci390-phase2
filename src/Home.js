import React from "react";

const Home = () => {
  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px",
        fontFamily: "Arial",
        padding: "20px",
      }}
    >
      <h1>Welcome to PC Builder Guide 💻</h1>
      <p
        style={{
          fontSize: "1.2em",
          color: "#666",
          maxWidth: "600px",
          margin: "20px auto",
        }}
      >
        Your one-stop academic blueprint for planning, budgeting, and designing
        your next high-performance desktop system.
      </p>
      <div style={{ marginTop: "30px" }}>
        <p>
          Navigate to the <strong>PC Builder</strong> tab above to start
          configuring live setups!
        </p>
      </div>
    </div>
  );
};

export default Home;
