import React from "react";

export default function Input() {
  return (
    <>
      <div class="container ">
        <div class="row Nrow">
          <div class="col-4">
            <input type="text" placeholder="Enter Item" />
          </div>
          <div class="col-4">
            <input type="date" placeholder="Enter date" />
          </div>
          <div class="col-2 ncol">
            <button className=" nbtn btn btn-success">Add</button>
          </div>
        </div>
      </div>
    </>
  );
}
