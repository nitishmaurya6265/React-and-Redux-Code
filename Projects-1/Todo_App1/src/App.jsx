import Title from "./Components/Title";
import Input from "./Components/Input";
import Item from "./Components/Item";
import "./App.css";
export default function App() {
  return (
    <center className="com">
      <Title></Title>
      <Input></Input>
      <div className="item_container">
        <Item></Item>
        <Item></Item>
      </div>
    </center>
  );
}
