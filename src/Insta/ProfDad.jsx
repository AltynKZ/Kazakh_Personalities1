import { Navigate } from "react-router-dom"

function ProfDad() {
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

export default ProfDad