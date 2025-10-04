import React from "react";
import ThemeContext from "./ThemeContext";
import { useContext } from "react";

function Child2() {
     const theme = useContext(ThemeContext)
    return(
        <div>
             <p>{theme}</p>
        </div>  
    )
}

export default Child2