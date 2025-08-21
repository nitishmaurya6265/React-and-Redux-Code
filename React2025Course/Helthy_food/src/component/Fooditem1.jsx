import style from "./Fooditem1.module.css";

function Fooditem1({ item, clickHandl }) {
  return (
    <ul>
      <li>
        <span>{item}</span>
        <button className={`${style.btn} btn btn-info `} onClick={clickHandl}>
          Buy
        </button>
      </li>
    </ul>
  );
}

export default Fooditem1;
