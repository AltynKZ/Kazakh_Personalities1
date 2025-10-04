import React from "react";
import { Link } from "react-router-dom";
import './Dinamic.css'

function Home() {
    return(
      <div className="home">
         <h1>Main page</h1>
        <button className="btnh"> <Link to="/posts">my posts</Link> </button> 
      </div>
    )
}

export default Home 