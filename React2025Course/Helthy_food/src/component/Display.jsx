import style from "./Display.module.css";

function Display({ handleOnKeyDown }) {
  return (
    <input
      className={style.display}
      type="text"
      name="cal"
      onKeyDown={handleOnKeyDown}
    ></input>
  );
}

export default Display;
