import Item from "./Item";
import {TodoItemContext} from "../store/todo_item_store";
import {useContext} from "react";


const ItemsContainer = () => {


  const {iteminfo,deleteItem}=useContext(TodoItemContext);


  return (
    <div className="item-container">
      {iteminfo.map((item) => (
        <Item key={item.name} name={item.name} date={item.date}
        handleOnDel={deleteItem}
        ></Item>
      ))}
    </div>
  );
};

export default ItemsContainer;
