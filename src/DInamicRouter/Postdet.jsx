import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import './Dinamic.css'

function Postdet() {
   
    const {id} = useParams()
    const [data,setData]= useState([])

    useEffect(()=>{
        axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`)
        .then(res=>setData(res.data))
    })

    return(
        <div className="detail">
        <h1>{data.title}</h1>
        <p>{data.body}</p>
        <button className="btnd"> <Link to="/posts">Back</Link> </button>
       
        </div>
    )
}

export default Postdet