import React, { useEffect } from "react"
import axios from "axios"
import { Link } from "react-router-dom"
import { useState } from "react"



function Write() {
    const[data, setData]= useState([])
    const [name , setName] = useState ('')
    const [think, setThink] = useState ('')
    const [point, setPoint] = useState ('')
  

    function send() {
        
          useEffect(()=>{
        axios.post('https://68848e23745306380a389d2e.mockapi.io/order/a1/Orders',{
            Name:name,
            Think:think,
            Point:point,
        })
        .then(res=>setData(res.data))
    })
    }
    return(
        <div>
          <h1>ghjkuio</h1>
           <label htmlFor="">Name</label>
           <br />
           <input type="text"  onChange={(e)=> setName(e.target.value)} />
           <br />
           <input type="text"  onChange={(e)=> setThink(e.target.value)} />
           <br />
           <input type="text"  onChange={(e)=> setPoint(e.target.value)} />
           <select name="" id="">
            <option value="">1</option>
            <option value="">2</option>
             <option value="">3</option>
              <option value="">4</option>
               <option value="">5</option>
           </select>
           <button onClick={send}>send</button>
          <Link to="/">Back</Link>
        </div>
    )
}


export default Write







// import axios from 'axios'
// import { useEffect , useState } from 'react'
// import './Axios.css'


// function App () {

// const [data , setData]= useState([])
// const [name , setName]= useState('')
// const [email, setEmail] =useState('')
// const [user, setUser] =useState('')
// const [phone, setPhone] =useState('')
// const [reason, setReason]= useState ('')
// const [password2, setPassword2]= useState('')
// const [info, setInfo]= useState(false)
// const [success, setSuccess] = useState(null);
//   const [error, setError] = useState('');

//   function validateForm() {
//     const nameRegex = /^[A-Za-zА-Яа-я\s]+$/;
//     const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;

//     if (!nameRegex.test(name)) {
//       setError("Name тек әріптерден тұруы керек.");
//       return false;
//     }

//     if (!passwordRegex.test(password)) {
//       setError("Пароль кемінде 8 таңба, 1 үлкен әріп, 1 сан, 1 арнайы символ болуы керек.");
//       return false;
//     }

//     if (password !== confirmpassword) {
//       setError("Қайталанған пароль дұрыс емес.");
//       return false;
//     }

//     setError('');
//     return true;
//   }

//   function send() {
//     if (!validateForm()) return;

//   }




// function send(){
//     setInfo(true)
//     axios.post('https://68848e1f745306380a389d1f.mockapi.io/order/a2/Altynbek',
//         {
//             name: name,
//             email: email,
//             user: user,
//             phone: phone,
//             reason: reason,
//             password2:password2,
//         })
//         .then(res=>{
//             console.log(res.data)
//             setSuccess (true)
//         })
// }

// useEffect(()=>{
//     axios.get('https://68848e1f745306380a389d1f.mockapi.io/order/a2/Altynbek')
//     .then(res=> { setData(res.data)})
// },[])

//     return(
//         <div className='main'>
//            <h1>Жаңа қолданушы регистрациясы</h1>
//            <br />
//            <label htmlFor="">Аты-жөні</label>
//            <br />
//            <input type="text" onChange={(e)=> setName(e.target.value)} placeholder='Name' />
//            <br />
//            <label htmlFor="">Эмайл</label>
//            <br />
//            <input type="email" onChange={(e)=> setEmail(e.target.value)} placeholder='Email' />
//            <br />
//            <label htmlFor="">Қолданушы аты</label>
//            <br />
//            <input type="text" onChange={(e)=> setUser(e.target.value)} placeholder='User '/>
//             <br />
//            <label htmlFor="">Телефон номері</label>
//            <br />
//            <input type="number" onChange={(e)=> setPhone(e.target.value)} placeholder='phone'/>
//            <br />
//            <label htmlFor="">Құпия сөз</label>
//            <br />
//            <input type="password"  onChange={(e)=> setReason(e.target.value)} placeholder='password' />
//            <br />
//            <label htmlFor="">Құпия сөзді растау</label>
//            <br />
//            <input type="password"  onChange={(e)=> setPassword2(e.target.value)} placeholder='Құпия сөзді растау'/>
//            <br />
//             {success && <p className="ppp" style={{ color: 'green' }}>Successfully registered!</p>}
//       {error && <p style={{ color: 'red' }}>{error}</p>}
//            <button onClick={send}>Тіркелу</button>
           
    

//            <div>
//                      {data.map(d=>{
//             return(
//                 <div className='info' style={{
//                     display: info ? 'block' : 'none'
//                 }}>
//                     <h1>Қолданушы детальдары</h1>
//                     <p>id: {d.id}</p>
//                     <p>Аты-жөні: {d.name}</p>
//                     <p>Эмайл: { d.email}</p>
//                     <p>Қолданушы аты: {d.user}</p>
//                     <p>Телефон номері: {d.phone}</p>
//                     <p>Құпия сөз: {d.reason}</p>
//                     {/* <p>{d.password2}</p> */})
//                 </div>
                
//                )
//            })}
//            </div>
//       </div>
        
//                 )
// }

// export default App