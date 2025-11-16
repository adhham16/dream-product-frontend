import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";

const App = () => {
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  return (
      <Router>
          <Toaster position="top-right" reverseOrder={false} />

          <Routes>
          <Route path="/" element={<LoginPage setToken={setToken} />} />
          <Route path="/dashboard" element={<Dashboard token={token} />} />
        </Routes>
      </Router>
  );
};

export default App;
