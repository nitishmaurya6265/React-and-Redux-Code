import React from "react";
import styles from "./Button.module.css";
export default function Button({ button, clickhandler }) {
  return (
    <div className={styles["btn-container"]}>
      {button.map((btn) => (
        <button className={styles["btns"]} onClick={clickhandler} key={btn}>
          {btn}
        </button>
      ))}
    </div>
  );
}
