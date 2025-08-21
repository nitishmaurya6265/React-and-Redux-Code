import Input from "./component/Input";
import Title from "./component/Title";
import ItemsContainer from "./component/ItemsContainer";
import "./App.css";
import Message from "./component/Message";
import  FoodItemContextProvider  from "./store/todo_item_store";


function App() {
  // const [iteminfo, setiteminfo] = useState([
  //   {
  //     name: "milk",
  //     date: "10/02/293",
  //   }
  // ]);

  return (
    <FoodItemContextProvider>
      <center className="container text-center">
        <Title></Title>

        <div className="todo-container">
          <Input></Input>
        </div>
        <Message></Message>

        <ItemsContainer></ItemsContainer>
      </center>
    </FoodItemContextProvider>
  );
}

export default App;
