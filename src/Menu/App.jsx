import React from 'react'
import { BrowserRouter as Router , Routes , Route } from 'react-router-dom'
import { useState } from 'react'
import './Menu.css'
import Navgation from './Navigation'


function App() {

    return(
        <div>
            <Router>
                <div style={{
                    display:'flex'
                }}>
                <Navgation/>
                <h1>aeqweqw</h1>
                </div>
            </Router>
            {/* <button onClick={abai}>Abai</button> */}
            
        </div>
    )
}

export default App