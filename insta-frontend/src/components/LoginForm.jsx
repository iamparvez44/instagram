import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

// baseUrl ko variable bana lo taki future me change kar sake
const baseUrl = import.meta.env.VITE_API_BASE_URL;

let LoginForm = ({ setToken }) => {
  let user = {
    emailRef: useRef(),
    passwordRef: useRef(),
  };

  const navigate = useNavigate();

  let { emailRef, passwordRef } = user;

  let [loginSuccess, setloginSuccess] = useState(false);

  function handleLoginSubmit(e) {
    e.preventDefault();

    axios
      .post(`${baseUrl}/auth/login`, {
        email: emailRef.current.value,
        password: passwordRef.current.value,
      })
      .then((res) => {
        emailRef.current.value = "";
        passwordRef.current.value = "";

        setToken(res.data.data.token);
        setloginSuccess(true);

        navigate("/dashboard");
      })
      .catch((err) => console.log(err));
  }

  return (
    <>
      <form id="login-form" onSubmit={handleLoginSubmit}>
        <input type="email" placeholder="Enter UserName" ref={emailRef} />
        <input type="password" placeholder="Enter Password" ref={passwordRef} />

        <button id="login-btn">Login</button>
      </form>

      {loginSuccess && <h3>Login Success</h3>}
    </>
  );
};

export default LoginForm;
