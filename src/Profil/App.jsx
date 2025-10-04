// import React, { useState } from "react"

// import { BrowserRouter as Router, Routes , Route, useNavigate } from "react-router-dom"
// import './Profil.css'
// import Welcome from './Welcome'
// import ThemContext from "./ThemContext"
// import Language from "./Language"
// import { Navigate } from "react-router-dom"
// import About from "./About"
// import { Link } from "react-router-dom"



// function App() {
//     // const navigate = useNavigate()
//     // function about(){
//     //     navigate('/about')
//     // }


//     const [ til, setTil ]= useState ('EN')
//     return(
//         <div>
//             <div>
//                <Router>
//                  <Routes>
//                     <Route path="/" element={<Language/>}></Route>
//                      <Route path="/about" element={<About/>}></Route>
//                       {/* <Route path="/works" element={<Works/>}></Route>
//                        <Route path="/contact" element={<Contact/>}></Route> */}
//                  </Routes>
//                </Router>
//             </div>
        
        
        
        
//         <div> 
//               <select onChange={(e)=>setTil(e.target.value)}>
//              <option value="EN">EN</option>
//              <option value="KZ">KZ</option>
//              <option value="RU">RU</option>
//             </select> 

//             <ThemContext.Provider value={til}>
//                  <Welcome/>
//                  <Language/>
                
//             </ThemContext.Provider>
         
              
//         </div> 

//         </div>
//     )
// }

// export default App



import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './Profil.css';
import Welcome from './Welcome';
import ThemContext from "./ThemContext";
import Language from "./Language";
import About from "./About";

function App() {
  const [til, setTil] = useState('EN');

  return (
    <ThemContext.Provider value={til}>
      <Router>
        <div>
          {/* Язык переключатель */}
          <select onChange={(e) => setTil(e.target.value)}>
            <option value="EN">EN</option>
            <option value="KZ">KZ</option>
            <option value="RU">RU</option>
          </select>

          {/* Роутинг */}
          <Routes>
            <Route path="/" element={<Language />} />
            <Route path="/about" element={<About />} />
          </Routes>

          {/* Дополнительные компоненты (если нужно) */}
          <Welcome />
        </div>
      </Router>
    </ThemContext.Provider>
  );
}

export default App;