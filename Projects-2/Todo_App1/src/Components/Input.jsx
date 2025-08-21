import React, { useContext, useRef } from "react";

import { IoAddCircle } from "react-icons/io5";
import { fooditemContext } from "../store/items-store";

export default function Input() {
  const { addnewitems } = useContext(fooditemContext);
  const itemname = useRef("");
  const itemdate = useRef("");
  const addnewitem = (event) => {
    event.preventDefault();
    const elementname = itemname.current.value;
    const elementdate = itemdate.current.value;
    addnewitems(elementname, elementdate);
    itemdate.current.value = "";
    itemname.current.value = "";
  };

  return (
    <>
      <div className="container ">
        <div className="row Nrow">
          <div className="col-4">
            <input type="text" placeholder="Enter Item" ref={itemname} />
          </div>

          <div className="col-4">
            <input type="date" placeholder="Enter date" ref={itemdate} />
          </div>

          <div className="col-2 ncol">
            <button className=" nbtn btn btn-success" onClick={addnewitem}>
              <IoAddCircle />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
