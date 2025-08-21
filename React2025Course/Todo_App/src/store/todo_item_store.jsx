import {createContext,useReducer} from "react";

export const TodoItemContext=createContext({
    iteminfo:[],
    addNewItem:()=>{},
    deleteItem:()=>{},
})





const ItemReducer = (currState, action) => {
  let newItemInfo = currState;
  if (action.type === "NEW_ITEM") {
    const newItem = {
      name: action.payload.newName,
      date: action.payload.newDate,
    };
    newItemInfo = [...currState, newItem];
  } else if (action.type === "DEL_ITEM") {
    newItemInfo = currState.filter((item) => item.name !== action.payload.name);
  }

  return newItemInfo;
};
const FoodItemContextProvider=({children})=>{


  const [iteminfo, dispatchItemInfo] = useReducer(ItemReducer, []);

  const addNewItem = (newName, newDate) => {
    const addItem = {
      type: "NEW_ITEM",
      payload: {
        newName,
        newDate,
      },
    };
    dispatchItemInfo(addItem);
  };

  const deleteItem = (name) => {
    const delItem = {
      type: "DEL_ITEM",
      payload: {
        name,
      },
    };

    dispatchItemInfo(delItem);
  };

  return(
      <TodoItemContext.Provider value={{ iteminfo, addNewItem, deleteItem }}>

        {children}
      </TodoItemContext.Provider>
  );
}

export default FoodItemContextProvider;