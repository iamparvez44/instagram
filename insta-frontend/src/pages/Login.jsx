import React from "react";

import LoginForm from "../components/LoginForm";

let Login = ({setToken})=>{

    return(
        <>

        <LoginForm setToken= {setToken} ></LoginForm>
        
        </>
    )
}

export default Login;