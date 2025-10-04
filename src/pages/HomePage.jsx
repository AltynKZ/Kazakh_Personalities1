import { Link } from 'react-router-dom';

function Home() {                               
    return (
        <div>
        <h1>Home Page</h1>
        <p>Welcome to the home page of our application.</p>
        </div>
    );
    }   
    export default Home;




    

// import { useState } from "react";
// import { Link } from "react-router-dom";

// function Home() {
    
   
//     const [sama, setSama] = useState('false')
//     const [isok, setIsok] = useState ('false')
//     const [nurs, setNurs] = useState ('false')
//     const [main, setMain] = useState ('true')
     
//     function saman(){
//         setSama ('true')
//         setIsok ('false')
//         setNurs ('false')
//     }
//      function isko(){
//         setSama ('false')
//         setIsok ('true')
//         setNurs ('false')
//     }

//      function nuras(){
//         setSama ('false')
//         setIsok ('false')
//         setNurs ('true')
//     }


//     return(
//         <div style={{
//             display: setMain? "block" : "none"
//         }}>
//         <h1>Пайдалары</h1>
//         <button onClick={saman}>Самандар</button>
//         <button onClick={isko}>Исок</button>
//         <button onClick={nuras}>Нұрасыл</button>
//         <div style={{
//             display: sama? "block" : "none",
//         }}>
//              <h2>Самандар ақща квартира</h2>
//         </div>
//         <div style={{
//             display: isok? "block" : "none",
//         }}> 
//           <h2>Исок ақща</h2>
//         </div>
//         <div style={{
//             display: nurs? "block" : "none",
//         }}>
//          <h2>Нұрасыл айтқанының бәрін істейді</h2>
//         </div>
       
         
//         </div>
//     )
// }

// export default Home