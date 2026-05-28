import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
import Builder from "./Builder";

const App = () => {
  return (
    <BrowserRouter>
      <div style={{ fontFamily: "Arial" }}>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/builder" element={<Builder />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
