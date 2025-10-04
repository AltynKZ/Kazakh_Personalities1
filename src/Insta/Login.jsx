import { useNavigate } from "react-router-dom"
import { useState } from "react"



function Login() {
    const navigate = useNavigate()
    function handlog() {
        setIsDash(true)
        navigate ('/dashboard')
    }
    function Home(){
        navigate('/')
    }
    return(
        <div>
            login
           <button onClick={handlog}> login</button>
           <button onClick={Home}>Back</button>
        </div>
    )
}

export default Login