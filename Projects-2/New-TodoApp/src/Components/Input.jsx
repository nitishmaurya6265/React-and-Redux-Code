import React from "react";
import { useRef, useContext } from "react";
import { listitemContext } from "../store/Todoitem-store";
export default function Input() {
  const { additem } = useContext(listitemContext);
  const itemname = useRef();
  const itemdate = useRef();

  const additemclick = () => {
    const name = itemname.current.value;
    const date = itemdate.current.value;
    additem(name, date);
    itemname.current.value = "";
    itemdate.current.value = "";
  };

  return (
    <div>
      <div className="container ">
        <div className="row">
          <div className="col-4 display">
            <input type="text" placeholder="Enter Item name" ref={itemname} />
          </div>
          <div className="col-4 display">
            <input type="date" placeholder="Enter date" ref={itemdate} />
          </div>
          <div className="col-2">
            <button className="btn btn-success" onClick={additemclick}>
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
