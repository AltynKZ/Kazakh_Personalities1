
import { Navigate, useNavigate } from "react-router-dom"
function Mypost() {
    const navigate = useNavigate()
     function domoi() {
        navigate ('/')
     }
    return(

        <div> 
           <button onClick={domoi}> back</button>
        </div>
    )
}

export default Mypost