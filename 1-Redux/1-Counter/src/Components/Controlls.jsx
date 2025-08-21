import React, { useRef } from "react";
import { useDispatch } from "react-redux";

export default function Controlls() {
  const dispatch = useDispatch();
  const inputval = useRef();

  const incrementHandle = () => {
    dispatch({ type: "INCREMENT" });
  };
  const decrementHandle = () => {
    dispatch({ type: "DECREMENT" });
  };
  const addHandle = () => {
    dispatch({ type: "ADD", payload: { num: inputval.current.value } });
  };
  const substractHandle = () => {
    dispatch({ type: "SUBSTRACT", payload: { num: inputval.current.value } });
  };
  const privacytoggle = () => {
    dispatch({ type: "PRIVACY" });
  };

  return (
    <>
      <div class="d-grid gap-2 d-sm-flex justify-content-sm-center">
        <button type="button" class="btn btn-success" onClick={incrementHandle}>
          +1
        </button>
        <button type="button" class="btn btn-danger" onClick={decrementHandle}>
          -1
        </button>

        <button
          type="button"
          className="btn btn-warning"
          onClick={privacytoggle}
        >
          Privacy Toggle
        </button>
      </div>

      <div class="d-grid gap-2 d-sm-flex justify-content-sm-center new">
        <input
          type="text"
          placeholder="Enter Number"
          className="display"
          ref={inputval}
        />
        <button type="button" class="btn btn-success" onClick={addHandle}>
          Add
        </button>
        <button type="button" class="btn btn-danger" onClick={substractHandle}>
          Substract
        </button>
      </div>
    </>
  );
}
