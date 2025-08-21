import React from "react";
import { useContext } from "react";
import { listitemContext } from "../store/Todoitem-store";

export default function Todoitem({ name, date }) {
  const { deleteitem } = useContext(listitemContext);

  return (
    <div>
      <div className="container ">
        <div className="row">
          <div className="col-4 display">
            <h3>{name}</h3>
          </div>
          <div className="col-4 display">
            <h3>{date}</h3>
          </div>
          <div className="col-2">
            <button className="btn btn-danger" onClick={() => deleteitem(name)}>
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
