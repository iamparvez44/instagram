import React, { useEffect, useState } from "react";

import Signup from "./pages/Signup";
import LoginForm from "./components/LoginForm";
import Login from "./pages/Login";
import Dashboard from "./components/Dashboard";
import { Routes, Route } from "react-router-dom";
import { useNavigate } from "react-router-dom";

let App = () => {
  let [token, setToken] = useState("");
  const navigate = useNavigate();

  console.log("token is coming", token);


  return (
    <>
      <Routes>
        <Route path="/" element={<Signup setToken={setToken} />} />
        <Route path="/login" element={<Login setToken={setToken} />} />
        <Route path="/dashboard" element={<Dashboard token={token} />} />
      </Routes>
    </>
  );
};

export default App;
