import { Navigate, useNavigate } from "react-router-dom"

function About() {
    const navigate = useNavigate()
    function artka(){
        navigate ('/')
    }
    return(
        <div>
           <h1>Ua meirimsiz mahabat</h1>
           <button onClick={artka}>back</button>
        </div>
    )
}

export default About