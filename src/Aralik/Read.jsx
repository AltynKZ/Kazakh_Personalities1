import React, { useEffect } from "react"
import { useParams } from "react-router-dom"
import { useState } from "react"
import { Link } from "react-router-dom"
import axios from "axios"



function Read() {

    // const {id}= useParams()
    const [data, setData]= useState({})

  useEffect(()=>{
    axios.get('https://68848e23745306380a389d2e.mockapi.io/order/a1/Orders')
    .then(res=>setData(res.data))
  },[])















































































  


    return(
        <div>
             {data.map(dat=>{
              return(
                <div>
                  <h1>{dat.Name}</h1>
                  <p>{dat.id}</p>
                </div>
              )
             })}
             <Link to="/">BAck</Link>
        </div>
    )
}
export default Read