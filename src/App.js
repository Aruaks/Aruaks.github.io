import React from "react";
import { HashRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import NavBar from "./components/Navbar";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import "./style.css";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <NavBar />
        <div className="main-section">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Navigate to="/"/>} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;