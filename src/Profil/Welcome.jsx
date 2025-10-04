import React, { useContext } from "react";
import ThemContext from "./ThemContext";

function Welcome(){
    const til = useContext(ThemContext)
    return(
        <div>
           <h1 className="wel">{til=='EN'?'Welcome to my site':til=='KZ'?'Менің сайтыма Қош келдің': til=='RU'?'Добро пожаловать в мой сайт':""} </h1> 
        </div>
    )
}
export default Welcome