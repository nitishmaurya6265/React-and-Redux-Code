import React from "react";

export default function Display({ changeHandler, displayValue }) {
  return (
    <div>
      <div className="form-floating">
        <textarea
          onChange={changeHandler}
          className="form-control"
          value={displayValue}
          placeholder="Leave a comment here"
          id="floatingTextarea2"
          style={{
            height: "100px",
            width: "500px",
            margin: "auto",
            border: "2px solid",
          }}
          // Set value to displayValue
        ></textarea>
      </div>
    </div>
  );
}
