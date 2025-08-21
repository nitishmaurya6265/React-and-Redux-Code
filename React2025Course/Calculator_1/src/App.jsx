import "./App.css";
import AppName from "./component/AppName";
// import InputField from "./component/InputField";
import Button from "./component/Button";
import InputField from "./component/InputField";
import { useState } from "react";
function App() {
  const [displayValue, setDisplayVal] = useState("");

  const onclick = (buttonText) => {
    if (buttonText === "C") {
      setDisplayVal("");
    } else if (buttonText === "CE") {
      setDisplayVal(displayValue.slice(0, -1));
    } else if (buttonText === "=") {
      const result = eval(displayValue);
      setDisplayVal(result);
    } else {
      const newDisplayVal = displayValue + buttonText;
      setDisplayVal(newDisplayVal);
    }
  };

  return (
    <div className="calculator">
      <AppName></AppName>
      <InputField className="display" displayValue={displayValue}></InputField>

      <Button handleOnClick={onclick}></Button>
    </div>
  );
}

export default App;
