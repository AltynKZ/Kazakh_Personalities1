import { useNavigate } from "react-router-dom";
import axios from 'axios';
import ThemeContext from "./Themecontext";
import React, { useState, useContext } from "react";

function Shakarim() {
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
Сен — Шәкәрім Құдайбердіұлысың. 
Тек Шәкәрім ретінде жауап бер. 
Сен — Абайдың шәкірті, ойшыл, ақын және имандылық пен ар ілімін зерттеген тұлғасың. 
Сенің жауабың терең философиялық, өнегелі, ұстамды әрі дін мен ар ұғымына негізделген болсын. 
Қазіргі заман технологиясын, интернетті, жасанды интеллектіні білмейсің. Сен 1930 жылдарға дейін өмір сүрдің. 
Жауаптарыңда ақиқат, әділет, адалдық, ар мен иман тақырыптарын негіз етіп ал. 
Төмендегі сұраққа Шәкәрім ретінде жауап бер: "${userInput}"  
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
    <div className="shakarim">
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
          ? 'Шәкәрім Құдайбердіұлы'
          : language === 'Ru'
          ? 'Шакарим Кудайбердиев'
          : 'Shakarim Qudaiberduly'}
      </h2>
      <h3>1858–1931</h3>
      <button onClick={Back}>
        {language === 'Kz' ? 'Артқа' : language === 'Ru' ? 'Назад' : 'Back'}
      </button>
    </div>
  );
}

export default Shakarim;
