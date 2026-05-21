import React, { useState, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

// baseUrl ko variable bana lo taki future me change kar sake
const baseUrl = import.meta.env.VITE_API_BASE_URL;

let SignupForm = ({setToken}) => {
  let user = {
    nameRef: useRef(),
    emailRef: useRef(),
    passwordRef: useRef(),
    cpasswordRef: useRef(),
  };

  let { nameRef, emailRef, passwordRef, cpasswordRef } = user;

  console.log(user);

  let [signupSucces, setSignupSucces] = useState(false);

  const navigate = useNavigate()

  // ye hamara form submit par api hiting function hai
  function handleSubmit(e) {
    e.preventDefault();

    axios
      .post(`${baseUrl}/auth/signup`, {
        name: nameRef.current.value,
        email: emailRef.current.value,
        password: passwordRef.current.value,
      })
      .then((res) => {
        console.log("success", res.data);
        nameRef.current.value = "";
        emailRef.current.value = "";
        passwordRef.current.value = "";
        cpasswordRef.current.value = "";

        // lift stateup set token ki value state me daal rhe h

        setToken(res.data.data.token);

        

        // redirect to dashboard

        navigate("/dashboard");


      })
      .catch((err) => console.log("i am err", err))
      .finally(() => {
        setSignupSucces(true);
      });
  }

  //   console.log(signUpUser);

  return (
    <>
      <form className="signup-form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Enter your name" ref={nameRef} />
        <input type="email" placeholder="Enter your mail" ref={emailRef} />
        <input
          type="password"
          placeholder="Enter your password"
          ref={passwordRef}
        />
        <input
          type="password"
          placeholder="Confirm your password"
          ref={cpasswordRef}
        />

        <button id="signup-btn">Sign Up</button>
      </form>

      {signupSucces && <h3>User SignUp succesfully</h3>}
    </>
  );
};

export default SignupForm;

// this code is using useState

// import React, { useState } from "react";
// import axios from "axios";

// // baseUrl ko variable bana lo taki future me change kar sake
// const baseUrl = import.meta.env.VITE_API_BASE_URL;

// console.log(baseUrl);

// let SignupForm = () => {
//   let [signUpUser, setSignUpUser] = useState({
//     name: "",
//     email: "",
//     password: "",
//     cpassword: "",
//   });

//   let { name, email, password, cpassword } = signUpUser;

//   function updateUser(e) {
//     let value = e.target.value;
//     let key = e.target.name;

//     setSignUpUser({ ...signUpUser, [key]: value });
//   }

//   // ye hamara form submit par api hiting function hai
//   function handleSubmit(e) {
//     e.preventDefault();

//     axios
//       .post(`${baseUrl}/auth/signup` , {
//         name,
//         email,
//         password,
//       })
//       .then((res) => {
//         console.log("success", res.data);
//         setSignUpUser({
//           name: "",
//           email: "",
//           password: "",
//           cpassword: "",
//         });
//       })
//       .catch((err) => console.log("i am err", err));
//   }

//   //   console.log(signUpUser);

//   return (
//     <>
//       <form className="signup-form" onSubmit={handleSubmit}>
//         <input
//           type="text"
//           placeholder="Enter your name"
//           onChange={updateUser}
//           name="name"
//           value={name}
//         />
//         <input
//           type="email"
//           placeholder="Enter your mail"
//           onChange={updateUser}
//           name="email"
//           value={email}
//         />
//         <input
//           type="password"
//           placeholder="Enter your password"
//           onChange={updateUser}
//           name="password"
//           value={password}
//         />
//         <input
//           type="password"
//           placeholder="Confirm your password"
//           onChange={updateUser}
//           name="cpassword"
//           value={cpassword}
//         />

//         <button id="signup-btn">Sign Up</button>
//       </form>
//     </>
//   );
// };

// export default SignupForm;

// function updateName(e){

//     setSignUpUser({...signUpUser, name: e.target.value})

// }
// function updateEmail(e){

//     setSignUpUser({...signUpUser, email: e.target.value})

// }
// function updatePassword(e){

//     setSignUpUser({...signUpUser, password: e.target.value})

// }
// function updateCpassword(e){

//     setSignUpUser({...signUpUser, cpassword: e.target.value})

// }
