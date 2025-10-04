import React, { useState, useContext } from "react";
import './History.css';
import { useNavigate } from "react-router-dom";
import ThemeContext from "./Themecontext";

function Login() {
  const navigate = useNavigate();
  const [action, setAction] = useState("Login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const language = useContext(ThemeContext);

  const translations = {
    Kz: {
      actionLogin: "Жүйеге кіру",
      actionSignUp: "Тіркелу",
      headerLogin: "Кіру",
      headerSignUp: "Тіркелу",
      placeholderName: "Аты жөні",
      placeholderEmail: "Емайл",
      placeholderPassword: "Құпиясөз",
      forgotPasswordText: "Құпиясөзді ұмыттыңыз ба?",
      forgotPasswordClick: "Осыны басыңыз",
      submitLogin: "Жүйеге кіру",
      submitSignUp: "Тіркелу",
      buttonLogin: "Кіру",
      buttonSignUp: "Есептік жазба жасау",
      alertFillAll: "Барлық жолдарды толтырыңыз",
    },
    Ru: {
      actionLogin: "Авторизоваться",
      actionSignUp: "Зарегистрироваться",
      headerLogin: "Вход",
      headerSignUp: "Регистрация",
      placeholderName: "Имя",
      placeholderEmail: "Емайл",
      placeholderPassword: "Пароль",
      forgotPasswordText: "Забыли пароль?",
      forgotPasswordClick: "Нажмите сюда!",
      submitLogin: "Авторизоваться",
      submitSignUp: "Зарегистрироваться",
      buttonLogin: "Войти",
      buttonSignUp: "Создать аккаунт",
      alertFillAll: "Пожалуйста, заполните все поля",
    },
    En: {
      actionLogin: "Login",
      actionSignUp: "Sign Up",
      headerLogin: "Login",
      headerSignUp: "Sign Up",
      placeholderName: "Name",
      placeholderEmail: "Email",
      placeholderPassword: "Password",
      forgotPasswordText: "Forgot password?",
      forgotPasswordClick: "Click Here!",
      submitLogin: "Login",
      submitSignUp: "Sign Up",
      buttonLogin: "Login",
      buttonSignUp: "Create Account",
      alertFillAll: "Please fill all the fields",
    }
  };

 function handleSubmit() {

  if (!email || !password || (action === "Sign Up" && !name)) {
    alert(translations[language].alertFillAll);
    return;
  }


  if (!email.includes("@")) {
    alert(language === "Kz"
      ? "Электрондық пошта '@' символын қамтуы керек"
      : language === "Ru"
      ? "Электронная почта должна содержать символ '@'"
      : "Email must contain '@'");
    return;
  }

 
  if (!/\d/.test(password)) {
    alert(language === "Kz"
      ? "Құпиясөз кем дегенде бір санды қамтуы керек"
      : language === "Ru"
      ? "Пароль должен содержать хотя бы одну цифру"
      : "Password must contain at least one number");
    return;
  }


  localStorage.setItem("isAuth", "true");
  localStorage.setItem("userEmail", email);

  navigate("/main");
}
  return (
    <div className="continer">
      <div className="header">
        <div className="text">
          {action === "Login" ? translations[language].headerLogin : translations[language].headerSignUp}
        </div>
        <div className="underline"></div>
      </div>

      <div className="inputs">
        {action === "Login" ? null : (
          <div className="input">
            <input
              type="text"
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              placeholder={translations[language].placeholderName}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        )}

        <div className="input">
          <input
            type="email"
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder={translations[language].placeholderEmail}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input">
          <input
            type="password"
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder={translations[language].placeholderPassword}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
      </div>

      {action === "Sign Up" ? null : (
        <div className="forgot_password">
          <p>
            {translations[language].forgotPasswordText}{" "}
            <span>{translations[language].forgotPasswordClick}</span>
          </p>
        </div>
      )}

      <div className="submit_continer">
        <div
          className={action === "Sign Up" ? "submit gray" : "submit"}
          onClick={() => setAction("Sign Up")}
        >
          {translations[language].submitSignUp}
        </div>
        <div
          className={action === "Login" ? "submit gray" : "submit"}
          onClick={() => setAction("Login")}
        >
          {translations[language].submitLogin}
        </div>
      </div>

      <button onClick={handleSubmit} className="submit_button">
        {action === "Login" ? translations[language].buttonLogin : translations[language].buttonSignUp}
      </button>
    </div>
  );
}

export default Login;

