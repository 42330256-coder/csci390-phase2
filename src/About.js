import React from "react";

const About = () => {
  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "Arial",
        maxWidth: "800px",
        margin: "0 auto",
      }}
    >
      <h2>📋 Project Specifications & Overview</h2>
      <p>
        This web application represents Phase 2 of the system development life
        cycle for the PC Builder Guide project.
      </p>

      <hr style={{ borderColor: "#eee", margin: "20px 0" }} />

      <h3>🎯 System Objectives (From Phase 1)</h3>
      <ul>
        <li>
          <strong>Dynamic Budget Tracking:</strong> Prevent budget overruns
          through real-time balance calculations.
        </li>
        <li>
          <strong>Use-Case Classification:</strong> Categorize computer hardware
          components dynamically to assist non-technical users.
        </li>
        <li>
          <strong>Single Page Architecture:</strong> Deliver instant, lag-free
          navigation using client-side routing structures.
        </li>
      </ul>

      <h3>💻 Development Stack</h3>
      <p>
        Built using React JS, ES6 Array manipulation methods, React Hooks
        (useState), and React Router DOM for routing protocols.
      </p>
    </div>
  );
};

export default About;
