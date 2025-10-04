import React from "react"
import axios from "axios"
import { BrowserRouter  as Router, Routes, Route} from "react-router-dom"
import Home from './Home'
import Posts from './Posts'
import Postdet from './Postdet'
import './Dinamic.css'




function App() {
    return(
        <div>
           <Router>
            <Routes>
               {/* <Route path="/" element={<Home/>}> */}
               <Route path="/" element={<Home/>}></Route>
               <Route path="/posts" element={<Posts/>}></Route>
               <Route path="/posts/:id" element={<Postdet/>}></Route>
            </Routes>
           </Router>
        </div>
    )
}

export default App