import React, { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
const baseUrl = import.meta.env.VITE_API_BASE_URL;

let Dashboard = ({ token }) => {
  console.log("dashboard se hu", token);
  let navigate = useNavigate();

  let [joke, setJoke] = useState("");
  let [name, setName] = useState("");



  

  useEffect(() => {
    if (token) {
      zukuMsg();
    }
  }, [token]);

  function zukuMsg() {
    axios
      .get(`${baseUrl}/auth/zuku`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setJoke(res?.data?.data?.message);
        setName(res?.data?.data?.user?.name);

        console.log("testing");
      })
      .catch((err) => console.log("get api eerrr", err));
  }

  // this is log out API logic
  async function logout() {
    try {
      const response = await axios.delete(`${baseUrl}/auth/logout`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log("logout successful");
      localStorage.removeItem("token");
      navigate("/login");
    } catch (err) {
      console.log("logout API Error", err);
    }
  }

  return (
    <>
      <h1>Welcome to Real Insta</h1>
      <p>Name : {name}</p>
      <p>{joke}</p>

      <button onClick={logout}>LogOut</button>
    </>
  );
};

export default Dashboard;
