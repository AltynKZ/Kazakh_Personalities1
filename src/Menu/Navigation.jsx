import React from 'react'
import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { Link, useNavigate } from 'react-router-dom'

function Navgation() {
    return(
        <div className='navigation'>
            <Link  className='link' to='/'> <h1>Home</h1></Link>
           
        </div>
    )
}

export default Navgation