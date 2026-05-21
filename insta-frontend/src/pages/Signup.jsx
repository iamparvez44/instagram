import React from "react";

import SignupForm from "../components/SignupForm";

let Signup = ({setToken})=>{

    return(
        <>

        <SignupForm setToken= {setToken} ></SignupForm>
        
        </>
    )
}

export default Signup;