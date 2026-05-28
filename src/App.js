import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
import Builder from "./Builder";
import About from "./About";
import Contact from "./Contact";

const App = () => {
  return (
    <BrowserRouter>
      <div style={{ fontFamily: "Arial" }}>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/builder" element={<Builder />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
