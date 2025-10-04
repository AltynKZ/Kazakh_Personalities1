import { useNavigate } from "react-router-dom"


function Myprof() {
    const navigate = useNavigate ()
    function art() {
        navigate ('/')
    }
    return(
        <div>
          <button onClick={art}> back</button>
        </div>
    )
}

export default Myprof