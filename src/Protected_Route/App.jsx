import React, { useState } from "react";
import { BrowserRouter as Router, Routes , Route } from "react-router-dom";
import Dashboard from './Dashboard'
import Login from './Login'
import ProtectRoutes from './ProtectRoutes'

function App() {
    const [isAuto, setIsAuto] = useState(false)
 return(
    <div> 
        <Router>
          <Routes>  
          <Route path="/login" element={<Login setIsAuto={setIsAuto}/>}/>
          <Route path="/dashboard" element={
            <ProtectRoutes isAuto={isAuto}>
                <Dashboard/>
        </ProtectRoutes>   
          }/></Routes>
    </Router> 

    </div>
 )
}

export default App