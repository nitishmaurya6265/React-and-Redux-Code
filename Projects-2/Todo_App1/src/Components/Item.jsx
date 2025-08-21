import React from "react";
import { MdDelete } from "react-icons/md";
export default function Item({ name, date, deleteclickhandler }) {
  return (
    <>
      <div className="container ">
        <div className="row Nrow">
          <div className="col-4">{name}</div>
          <div className="col-4">{date}</div>
          <div className="col-2">
            {" "}
            <button
              className=" nbtn btn btn-danger"
              onClick={() => deleteclickhandler(name)}
            >
              <MdDelete />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
