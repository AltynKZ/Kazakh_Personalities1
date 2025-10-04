
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import ThemeContext from "./Themecontext";
import React, { useState, useContext } from "react";

function Abai() {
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
Сен енді Абай Құнанбайұлы бол. Тек Абай ретінде жауап бер. 
Сен – қазақтың ұлы ақыны, ойшылы, философысың. 
Сенің жауабың дана, терең, әрі поэтикалық болуы керек. 
Қазіргі заманға сай жауап берме. Тек өз дәуіріңнің адамы ретінде жауап бер. 
Келесі сұраққа жауап бер: "${userInput}"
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
    <div className="abai">
      <input
        type='text'
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && ask()}
        placeholder={language === 'Kz'? "Сұрағыңызды жазыңыз...": language === 'Ru'? '«Напишите свой вопрос...»': 'Write your question..."'}
        autoFocus
      />
      <button onClick={ask}>{language === 'Kz'? 'Сұрау': language === 'Ru'? 'Спросить': 'Ask'}</button>

      {answer.map((n, i) => (
        <div key={i}>
          <p><b>Сұрақ:</b> {n.question}</p>
          <p><b>Жауап:</b> {n.answer}</p>
          <hr />
        </div>
      ))}

      <h2>
        {language === 'Kz'
          ? 'Абай Құнанбайұлы'
          : language === 'Ru'
          ? 'Абай Кунанбаев'
          : 'Abai Kunanbaiuly'}
      </h2>
      <h3>1845–1904</h3>
      <button onClick={Back}>{language === 'Kz'? 'Артқа': language === 'Ru'? 'Назад': 'Back'}</button>
    </div>
  );
}

export default Abai;


