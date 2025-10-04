import { Navigate, useNavigate } from "react-router-dom"

function About() {
    const navigate = useNavigate()
    function main(){
        navigate ('/')
    }
    return(
        <div>
           <h1>My name is Altynbek</h1>
           <button onClick={main}>back</button>
        </div>
    )
}

export default About