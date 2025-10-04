import { useNavigate } from "react-router-dom"                
import { useState } from "react";


function Login ({setIsAuto}){
    const navigate= useNavigate()
    function  handleLogin(){
        
        setIsAuto(true)
        navigate("/dashboard" );
    }
    return(
        <div>
            <h1> login</h1>
          <button onClick={handleLogin}>login</button>
          {/* <input type="email" onChange={(e)=>} />
          <input type="password" onChange={(e)=>} /> */}
        </div>
    )
}

export default Login

