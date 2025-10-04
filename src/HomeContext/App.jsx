import React, {useState} from "react";
import './Context.css'
import ThemContext from './ThemContext'
import Child from './Child';
import Child2 from './Child2';

function App(){
    const [language,  setlanguage]= useState('kaz')
    // function Change(){
    //    setlanguage(value)
    // }
    
    
    return( 
        <div className="arti">
            <h1 className="hh"> 🕶  Homework UseContext</h1>
            
            <div className="arti2">
                <h1 className="aa">This is Test component</h1>
                <hr />
                <div className="aldi">
                    <h3 className="bb" >This is Main companent 🕵️‍♂️</h3>
                    
            
             <div className="soz">
            <ThemContext.Provider value={language}>
                <Child/>
                {/* <Child2/> */}
            </ThemContext.Provider>
            <select onChange={(e)=>setlanguage(e.target.value)}
                className="tanday">
                <option value="kaz">Қазақша</option>
                <option value="ru">Руский</option>
                <option value="en">English</option>
            </select>
            </div>

                </div>
            </div>
  
        </div>      
    )
}
export default App