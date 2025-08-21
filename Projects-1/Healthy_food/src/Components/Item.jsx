import React from "react";
import styles from "./Item.module.css";
export default function Item({ item, Buyhandler, bought }) {
  let buy = () => {
    if (bought == "true") {
      <p>buy</p>;
    }
  };
  return (
    <>
      <li className={`list-group-item ${bought && "active"}`}>
        {item}
        <button className={`${styles.btns} btn btn-info `} onClick={Buyhandler}>
          {" "}
          Buy{bought && "remove"}`
        </button>
      </li>
    </>
  );
}
