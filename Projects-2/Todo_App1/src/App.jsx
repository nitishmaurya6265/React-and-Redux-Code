import Title from "./Components/Title";
import Input from "./Components/Input";
import Items from "./Components/Items";
import "./App.css";
import Emptymessage from "./Components/Emptymessage";
import { useReducer } from "react";
import { fooditemContext } from "./store/items-store";

const fooditemreducer = (curritem, action) => {
  let newitem = curritem;
  if (action.type === "ADD_ITEM") {
    newitem=[
      ...curritem,
      { name: action.paylod.itemname, duedate: action.paylod.itemduedate },
    ];
  } else if (action.type === "DELETE_ITEM") {
     newitem = curritem.filter((item) => item.name !== action.paylod.itemname);


  }

  return newitem;
};

export default function App() {
  // const [fooditem, setfooditem] = useState([]);
  const [fooditem, dispatchitem] = useReducer(fooditemreducer, []);

  let addnewitems = (itemname, itemduedate) => {
    const newitemaction = {
      type: "ADD_ITEM",
      paylod: {
        itemname,
        itemduedate,
      },
    }
    dispatchitem(newitemaction);
  }
   

    //   setfooditem((currVal) =>
    // };

    const deleteitem = (itemname) => {
      const newitemaction = {
        type: "DELETE_ITEM",
        paylod: {
          itemname
        
        },
      }
      dispatchitem(newitemaction);
    };
      
      
    
    return (
      <fooditemContext.Provider value={{ fooditem, addnewitems, deleteitem }}>
        <center>
          <Title></Title>
          <Input></Input>
          <Emptymessage></Emptymessage>
          <div className="item_container">
            <Items></Items>
          </div>
        </center>
      </fooditemContext.Provider>
    );
  };

