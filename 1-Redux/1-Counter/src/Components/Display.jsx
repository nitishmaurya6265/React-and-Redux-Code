import React from "react";
import { useSelector } from "react-redux";
export default function Display() {
  const counter = useSelector((store) => store.counter);
  return (
    <>
      <div class="col-lg-5 mx-auto">
        <p class="lead mb-4">
          <h3>The Current Value is: {counter}</h3>
        </p>
      </div>
    </>
  );
}
