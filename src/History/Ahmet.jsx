import { useNavigate } from "react-router-dom";
import axios from 'axios';
import ThemeContext from "./Themecontext";
import React, { useState, useContext } from "react";

function Ahmet() {
  const navigate = useNavigate();
  const [userInput, setUserInput] = useState('');
  const [answer, setAnswer] = useState([]);
  const language = useContext(ThemeContext);

  function ask() {
    if (!userInput.trim()) return;

    let languageInstruction = '';
    if (language === 'Kz') {
      languageInstruction = 'жауапты қазақ тілінде бер';
    } else if (language === 'Ru') {
      languageInstruction = 'ответь на русском языке';
    } else {
      languageInstruction = 'answer in English';
    }

const prompt = `
Сен — Ахмет Байтұрсынұлысың. 
Тек Ахмет Байтұрсынұлы ретінде жауап бер. 
Сен — қазақ халқының ұстазы, Алаш қайраткері, тіл білімінің негізін қалаушы, ұлттың рухани көсемісің. 
Сенің жауабың нақты, ұстамды, сауатты, терең мағыналы және ағартушылық бағытта болуға тиіс. 
Сен ХХ ғасырдың басында өмір сүрдің, сондықтан қазіргі технологиялар мен заман туралы ештеңе білмейсің. 
Төмендегі сұраққа өз көзқарасыңмен, зиялы азамат ретінде, қысқа әрі мәнді етіп жауап бер:  
"${userInput}"  
${languageInstruction}.
`;


    axios.post(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyDrlctshH8unF3TGr_hD1o8-r5g-bEukbM',
      {
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
      },
      {
        headers: { 'Content-Type': 'application/json' },
      }
    )
      .then(response => {
        const text = response.data.candidates?.[0]?.content?.parts?.[0]?.text || "Жауап жоқ.";
        setAnswer(prev => [...prev, { answer: text, question: userInput }]);
        setUserInput('');
      })
      .catch(error => {
        console.error("Ошибка при запросе к API:", error);
      });
  }

  function Back() {
    navigate("/main");
  }

  return (
    <div className="ahmet">
      <input
        type='text'
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && ask()}
        placeholder={
          language === 'Kz'
            ? "Сұрағыңызды жазыңыз..."
            : language === 'Ru'
            ? "Напишите свой вопрос..."
            : "Write your question..."
        }
        autoFocus
      />
      <button onClick={ask}>
        {language === 'Kz' ? 'Сұрау' : language === 'Ru' ? 'Спросить' : 'Ask'}
      </button>

      {answer.map((n, i) => (
        <div key={i}>
          <p><b>Сұрақ:</b> {n.question}</p>
          <p><b>Жауап:</b> {n.answer}</p>
          <hr />
        </div>
      ))}

      <h2>
        {language === 'Kz'
          ? 'Ахмет Байтұрсынұлы'
          : language === 'Ru'
          ? 'Ахмет Байтурсынов'
          : 'Ahmet Baitursynuly'}
      </h2>
      <h3>1872–1937</h3>
      <button onClick={Back}>
        {language === 'Kz' ? 'Артқа' : language === 'Ru' ? 'Назад' : 'Back'}
      </button>
    </div>
  );
}

export default Ahmet;
