import React , {useContext} from "react";
import ThemContext from "./ThemContext";
function Child2(){
     const language = useContext(ThemContext)
    return(
        <div>
            <p>{language}</p> 
        </div>
    )
}
export default Child2