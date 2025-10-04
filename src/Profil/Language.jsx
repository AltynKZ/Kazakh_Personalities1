import React, { useContext } from "react";
import ThemContext from "./ThemContext";
import { Navigate } from "react-router-dom";
import { Link, useNavigate } from "react-router-dom";

function Language(){
    const til = useContext(ThemContext)

       const navigate = useNavigate()
        function abo(){
            navigate('/about')
        }
    return(
        <div>
           <h1 className="langu">{til=='EN'?'My Pordfolio':til=='KZ'?'Менің Портфолиям': til=='RU'?'Мой Пордфолио':""} </h1> 
               
               
            <button onClick={abo}>About Me</button>
            <button>My works</button>
            <button>My Contact</button>  
        </div>
    )
}
export default Language