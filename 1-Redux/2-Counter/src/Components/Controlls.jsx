import React, { useRef } from "react";
import { useDispatch } from "react-redux";
import { counterAction } from "../store/Counter";
import { privacyAction } from "../store/Privacy";

export default function Controlls() {
  const dispatch = useDispatch();
  const inputval = useRef();

  const incrementHandle = () => {
    dispatch(counterAction.increment());
  };
  const decrementHandle = () => {
    dispatch(counterAction.decrement());
  };
  const addHandle = () => {
    dispatch(counterAction.add(inputval.current.value));
  };
  const substractHandle = () => {
    dispatch(counterAction.subtract(inputval.current.value));
  };
  const privacytoggle = () => {
    dispatch(privacyAction.private());
  };

  return (
    <>
      <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
        <button
          type="button"
          className="btn btn-success"
          onClick={incrementHandle}
        >
          +1
        </button>
        <button
          type="button"
          className="btn btn-danger"
          onClick={decrementHandle}
        >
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

      <div className="d-grid gap-2 d-sm-flex justify-content-sm-center new">
        <input
          type="text"
          placeholder="Enter Number"
          className="display"
          ref={inputval}
        />
        <button type="button" className="btn btn-success" onClick={addHandle}>
          Add
        </button>
        <button
          type="button"
          className="btn btn-danger"
          onClick={substractHandle}
        >
          Substract
        </button>
      </div>
    </>
  );
}
