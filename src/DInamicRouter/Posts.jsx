import React , {useEffect} from "react";

import axios from "axios";
import { Link } from "react-router-dom";

import { useState } from "react";
import './Dinamic.css'
function Posts() {

     const [data, setData] = useState ([])
     useEffect(()=>{  
        axios.get(`https://jsonplaceholder.typicode.com/posts/`)
        .then(res=> setData(res.data))
     },[])

    return(
        <div >
            <button className="btnp"> <Link to="/">Back</Link> </button>
            <h2>All posts</h2>
            <div className="mainpo">
            {data.map(post=>{
                return(
                    <div className="post">
                        <h1>{post.title}</h1>
                        <p>{post.body}</p>
                        <Link to={`/posts/${post.id}`}>Read more</Link>
                    </div>
                )
            })}
            </div>

        </div>
    )
}

export default Posts