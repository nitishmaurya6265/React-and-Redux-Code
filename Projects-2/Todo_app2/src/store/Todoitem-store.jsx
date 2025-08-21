import { createContext } from "react";
import React, { useReducer } from "react";
 

 export  const TodoItemContext=createContext(
    { todoitems:[],
     addnewitem:()=>{}, 
     deleteItem:()=>{} }
 );

 const ItemReducer = (curr, action) => {
    let newTodoitems = curr;
    if (action.type === "NEW_ITEM") {
      newTodoitems = [
        ...curr,
        { name: action.payload.itemname, dueDate: action.payload.itemdate },
      ];
    } else if (action.type === "DELETE") {
      newTodoitems = curr.filter((item) => item.name !== action.payload.itemName);
    }
    return newTodoitems;
  };

 const TodoItemContextProvider=({children})=>{

    const [todoitems, dispatchtodoitems] = useReducer(ItemReducer, []);

  const addnewitem = (itemname, itemdate) => {
    const NewItemAction = {
      type: "NEW_ITEM",
      payload: {
        itemname,
        itemdate,
      },
    };
    dispatchtodoitems(NewItemAction);
  };

  const deleteItem = (itemName) => {
    const DeleteItemAction = {
      type: "DELETE",
      payload: {
        itemName,
      },
    };

    dispatchtodoitems(DeleteItemAction);
  };

    return (
        <TodoItemContext.Provider value={{ todoitems, addnewitem, deleteItem }}>
            {children}
        </TodoItemContext.Provider>

    );

 }

 export default TodoItemContextProvider;


 