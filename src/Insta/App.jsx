import React, { useState } from "react"
import { BrowserRouter as Router , Routes , Route } from "react-router-dom"
import Home from './Home'
import Dashboard from "./Dashboard"
import About from './About'
import Mypost from './Mypost'
import Myprof from './Myprof'
import Login from "./Login"
import Dashdad from './DashDad'
import ProfDad from './ProfDad'
import LoginPro from "./LoginPro"


function App() {
    const [isDash , setIsDash] = useState(false)
    const [isProf , setIsProf] = useState(false)
    return(
        <div>
            <Router>
                <Routes>
                    <Route path="/" element={<Home/>}></Route>
                    <Route path="/about" element={<About/>}></Route>
                    <Route path="/mypost" element={<Mypost/>}></Route>
                    <Route path="/login" element={<Login setIsDash={setIsDash}/>}></Route>
                    <Route path="/LoginPro" element={<LoginPro setIsProf={setIsProf}/>}></Route>
                    <Route path="/dashboard" element={
                        <Dashdad isDash={isDash}>
                        <Dashboard/>
                    </Dashdad>
                    }></Route>
                    <Route path="/myprof" element={
                         <ProfDad isProf={isProf}>
                        <Myprof/>
                    </ProfDad>
                    }></Route>
                   
                </Routes>
            </Router>
        </div>
    )
}

export default App