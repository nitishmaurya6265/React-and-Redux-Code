import style from "./Button.module.css";

function Button({ handleOnClick }) {
  const calculatorKeys = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    ".",
    "+",
    "-",
    "*",
    "/",
    "%",
    "=",
    "C",
    "CE",
    "←", // Clear, Clear Entry, Backspace
    "(",
    ")",
  ];

  return (
    <div className={style.btnContainer}>
      {calculatorKeys.map((key) => (
        <button
          className={style.myBtn}
          key={key}
          onClick={() => handleOnClick(key)}
        >
          {key}
        </button>
      ))}
    </div>
  );
}

export default Button;
