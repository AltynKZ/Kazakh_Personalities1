import React from 'react'
import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useContext } from 'react'
import ThemeContext from "./Themecontext";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';


function Home() {
    const [userInput, setUserInput]= useState('')  
    const language = useContext(ThemeContext);
    
        const navigate = useNavigate ()

        function logout() {
  localStorage.removeItem("isAuth");
  localStorage.removeItem("userEmail");
  navigate("/");
}

        function abai() {
            navigate ('/abai')
        }
        function ibir(){
            navigate ('/ibirai')
        }
        function ahmet() {
            navigate ('/ahmet')
        }  
        function alfarabi() {
            navigate ('/alfarabi')
        }
          function shakarim() {
            navigate ('/shakarim')
        }
         function saken() {
            navigate ('/saken')
        }
           function mukagali() {
            navigate ('/mukagali')
        }
    return(
        <div className='home'>
            {/* <div>
                <input type="text" name="" id="" />
                <button>find</button>
            </div> */}

            <div>
              
              <button className='logout'   onClick={logout}> {language === 'Kz'? 'Шығу': language === 'Ru'? 'Выйти': 'Logout'}</button>
      
             <h1> {language === 'Kz'? 'Қазақ Тұлғалары': language === 'Ru'? 'Казахские личности': 'Kazakh Personalities'}</h1>
    
        
            <img onClick={abai} src="https://tse4.mm.bing.net/th/id/OIP.EAbrY2ef1ZNpFSR12eDaoQAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="abai" />
            <img onClick={ibir} src="https://tse4.mm.bing.net/th/id/OIP._KDV8ifnDtcfZoasdQr5dgHaFj?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="ibirai" />
            <img onClick={ahmet}  src="https://stihi.ru/pics/2022/09/03/4687.jpg" alt='ahmet' />
            <img onClick={alfarabi} src="https://th.bing.com/th/id/R.cf86f68245b42d460fc41c268823fc38?rik=qEyiEhYWvq9afg&pid=ImgRaw&r=0" alt='alfarabi'/>
            <img onClick={shakarim} src="https://th.bing.com/th/id/R.03a19914977bb14c5570d6dff8d11333?rik=3006NueySk5VUg&pid=ImgRaw&r=0" alt='shakarim'/>   
            <img onClick={saken} src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Saken_Seifullin.jpg/330px-Saken_Seifullin.jpg" alt='saken'/> 
            <img onClick={mukagali} src="https://th.bing.com/th/id/R.5e19d2caba2ddc3e5e6e7a6a4231e890?rik=PXq6QlaKliP2SQ&pid=ImgRaw&r=0" alt="mukagali" />
            </div>

                  {/* <div className='lotediv'>
               <DotLottieReact
      src="https://lottie.host/5231ccab-6cb9-48e3-939e-82e8792d0610/L1AA6Qgkuz.lottie"
      loop
      autoplay
    />
            </div> */}
        </div>
    )
}

export default Home