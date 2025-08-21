import React, { useContext } from "react";
import { TodoItemContext } from "../store/Todoitem-store";

export default function Todoitem({ name, dueDate }) {
  const { deleteItem } = useContext(TodoItemContext);
  return (
    <>
      <div className="container text-center">
        <div className="row">
          <div className="col-4">
            <h3>{name}</h3>
          </div>
          <div className="col-4">
            <h3>{dueDate}</h3>
          </div>
          <div className="col-2">
            <button
              type="button "
              className="btn btn-danger"
              onClick={() => {
                deleteItem(name);
              }}
            >
              delete
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
