import React, { useContext } from "react";
import { useRef } from "react";
import { TodoItemContext } from "../store/Todoitem-store";

export default function Input() {
  const { addnewitem } = useContext(TodoItemContext);

  const elementname = useRef("");
  const elementdate = useRef("");
  const addnewitems = () => {
    const itemname = elementname.current.value;
    const itemdate = elementdate.current.value;
    addnewitem(itemname, itemdate);
    elementdate.current.value = "";
    elementname.current.value = "";
  };
  return (
    <>
      <div className="container text-center">
        <div className="row">
          <div className="col-4">
            <input
              type="text"
              placeholder="Enter the name of the product"
              ref={elementname}
            />
          </div>
          <div className="col-4">
            <input
              type="date"
              placeholder="Enter the date of product"
              ref={elementdate}
            />
          </div>
          <div className="col-2">
            <button
              type="button "
              className="btn btn-success"
              onClick={addnewitems}
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
