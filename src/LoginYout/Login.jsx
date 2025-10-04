import React, { useState } from "react";
import './Login.css'


function Login() {
    
    const [action, setAction] = useState("Login")
     
    return(
    <div className="continer">
     <div className="header">
        <div className="text">{action}</div>
        <div className="underline"></div>
     </div>
     <div className="inputs">
        {action==="Login"? <div></div>:  <div className="input">
            <input type="text" placeholder="Name" />
        </div>}
      
            <div className="input">
            <input type="email" placeholder="Email"/>
        </div>
            <div className="input">
            <input type="password" placeholder="Password" />
        </div>
     </div>
      {action==="Sing Up"? <div></div>:     <div className="forgot_password">Lost Password? <span>Click Here!</span></div>}
     <div className="submit_continer">
        <div className={action==="Login"?"submit gray":"submit"} onClick={()=>{setAction("Sing Up")}}>Sing up</div>
         <div className={action==="Sing Up"? "submit gray": "submit"} onClick={()=>{setAction("Login")}}>Login</div>
     </div>
    </div>
    )
}

export default Login