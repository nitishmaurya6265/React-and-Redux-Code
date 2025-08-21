import React from "react";

export default function item() {
  return (
    <>
      <div class="container ">
        <div class="row Nrow">
          <div class="col-4">Cold drink</div>
          <div class="col-4">3/2/2023</div>
          <div class="col-2">
            {" "}
            <button className=" nbtn btn btn-danger">Delete</button>
          </div>
        </div>
      </div>
    </>
  );
}
