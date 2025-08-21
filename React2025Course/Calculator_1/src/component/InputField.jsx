import style from "./InputField.module.css";

function InputField({ displayValue }) {
  return (
    <input
      className={style.inputField}
      type="text"
      name="cal"
      value={displayValue}
      readOnly
    ></input>
  );
}

export default InputField;
