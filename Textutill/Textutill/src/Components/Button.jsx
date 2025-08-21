import React from "react";

export default function Button({ buttons, clickHandler }) {
  return (
    <div className="btn">
      <button onClick={() => clickHandler(buttons)}>{buttons}</button>
    </div>
  );
}
