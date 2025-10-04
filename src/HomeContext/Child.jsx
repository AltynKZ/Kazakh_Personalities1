import React, { useContext } from "react";
import ThemContext from "./ThemContext";

function Child(){
    const language = useContext(ThemContext)
    return(
        <div>
           <h2 className="gg">{language=='kaz'?'Егерде сен осы сөйлемді оқи алсаң сен  ақылдысың':language=='ru'?'Если ты сможешь прочитать этот текст ты умный': language=='en'?'If you can read this text you are stupid':""} </h2> 
                   </div>
    )
}
export default Child