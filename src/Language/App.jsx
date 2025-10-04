import React, {useState} from "react";

import ThemContext from './ThemContext'
import Child from './Child';
import Child2 from './Child2';

function App(){
    const [language,  setlanguage]= useState('kaz')
    // function Change(){
    //    setlanguage(value)
    // }
    
    
    return(
        <div>
            <ThemContext.Provider value={language}>
                <Child/>
                <Child2/>
            </ThemContext.Provider>
            <select onChange={(e)=>setlanguage(e.target.value)}>
                <option value="kaz">Қазақша</option>
                <option value="ru">Руский</option>
                <option value="en">English</option>
            </select>
        </div>
    )
}
export default App