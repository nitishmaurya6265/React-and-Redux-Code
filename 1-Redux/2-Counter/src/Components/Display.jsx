import React from "react";
import { useSelector } from "react-redux";
export default function Display() {
  const { counterval } = useSelector((store) => store.counter);
  return (
    <>
      <div className="col-lg-5 mx-auto">
       
         <h3 className="mb-4"> The Current Value is: {counterval}</h3>
     
      </div>
    </>
  );
}
