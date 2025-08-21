import Item from "./Item";
import { useState } from "react";
import styles from "./Items.module.css";
const Items = ({ items }) => {
  let [activestate, setactivestate] = useState([]);

  let onBuybutton = (item, event) => {
    let newactivestate = [...activestate, item];
    setactivestate(newactivestate);
  };
  return (
    <>
      <ul className="list-group">
        {items.map((item) => (
          <Item
            key={item}
            item={item}
            bought={activestate.includes(item)}
            Buyhandler={(event) => onBuybutton(item, event)}
          ></Item>
        ))}
      </ul>
    </>
  );
};

export default Items;
