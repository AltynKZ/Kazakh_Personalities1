import { BrowserRouter as Router, Routes , Route } from "react-router-dom"
import React from "react"
import axios from "axios"
import Class from "./Class"
import Read from './Read'
import Write from "./Write"


function App() {
    return(
        <div>
            <Router>
                <Routes>
                    <Route path="/" element={<Class/>}></Route>
                    <Route path="/Write" element={<Write/>}></Route>
                    <Route path="/Read" element={<Read/>}></Route>
                </Routes>
            </Router>
            
        </div>
    )
}

export default App