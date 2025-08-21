import React, { useState } from "react";
import Display from "./Components/Display";
import Buttonlist from "./Components/Buttonlist";

export default function App() {
  const [displayValue, setDisplayValue] = useState("");
  const [count, setcount] = useState("");
  const changeHandler = (event) => {
    const value = event.target.value;
    setDisplayValue(value);
  };

  const btn = [
    "UpperCase",
    "LowerCase",
    "CountLatter",
    "CountSpace",
    "ClearAll",
  ];

  const clickHandler = (button) => {
    if (button === "UpperCase") {
      const disvalue = displayValue.toUpperCase();
      setDisplayValue(disvalue);
    } else if (button === "LowerCase") {
      const disvalue = displayValue.toLowerCase();
      setDisplayValue(disvalue);
    } else if (button === "CountLatter") {
      const latter = displayValue.split("");
      const word = latter.filter((item) => {
        return item != " ";
      }).length;
      setcount(word);
    } else if (button === "CountSpace") {
      const space = displayValue.split(" ").length - 1;
      setcount(space);
    } else if (button === "ClearAll") {
      setDisplayValue("");
    }
  };

  return (
    <center>
      <h1>Play with text</h1>
      <Display
        changeHandler={changeHandler}
        displayValue={displayValue}
      ></Display>
      <Buttonlist button={btn} clickHandler={clickHandler}></Buttonlist>
      <h2>The Number of character is {count}</h2>
    </center>
  );
}
