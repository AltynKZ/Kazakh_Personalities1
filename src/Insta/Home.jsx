import React from "react"
import { Link, useNavigate } from "react-router-dom"
import { Navigate } from "react-router-dom"

function Home() {

const navigate = useNavigate()
function about(){
    navigate ('/About')
}

    return(
        <div>
           
            <h1> main page</h1>
             <button onClick={about}> About</button>
             <button><Link to='/dashboard'>Dashboard</Link></button>
             <button><Link to='/myprof'>Profile</Link></button>
             <button><Link to='/mypost'>Post</Link></button>

        </div>
    )
}

export default Home