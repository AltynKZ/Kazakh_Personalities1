import React from 'react';
import axios from "axios";
import {useState} from 'react'
function App() {
 const[userInput, setUserInput]  = useState('')
  const[answer, setAnswer] =  useState([])
 function ask(){
    axios.post('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyDrlctshH8unF3TGr_hD1o8-r5g-bEukbM',
  {
    contents: [{ parts: [{ text: userInput + "Түстер туралы жауап бер" }] }]
  },
  {
    headers: { 'Content-Type': 'application/json' }
  }
)
.then(response=> {
    setAnswer([...answer, {answer: response.data.candidates?.[0]?.content?.parts?.[0]?.text, question: userInput}])
    console.log(response.data)
})
 }

  return (
    <div>
             <input style={
        {width:'700px',
            height:'40px',
        // marginTop:'850px',
        marginLeft:'550px',
        borderRadius:'20px',
        
      }} type="text" onChange={(e)=> setUserInput(e.target.value)}/>
        <button style={{
            width:'60px',
            height:'30px'
        }} onClick={ask}>ask</button>  
      
    {
        answer.map(n=>{

            return(
                <div>
                     <p><b>Сұрақ: </b>{n.question}</p>
                     <h1><b>Жауап: </b>{n.answer}</h1>
                </div>
 
            )
          
        })
    }
 
    </div>
  );
}

export default App;