import { useRef } from "react";

import {TodoItemContext} from "../store/todo_item_store";
import {useContext} from "react";
function Input() {
  // const [newName, setnewName] = useState("");
  // const [newDate, setnewDate] = useState("");

  const {addNewItem}=useContext(TodoItemContext);
  const refnewName = useRef();
  const refnewDate = useRef();

  // const handleOnChangeDate = (event) => {
  //   setnewDate(event.target.value);
  //   console.log(newDate);
  // };
  // const handleOnChangeItem = (event) => {
  //   setnewName(event.target.value);
  // };

  const handleOnclick = (event) => {
    event.preventDefault();
    const newName = refnewName.current.value;
    const newDate = refnewDate.current.value;

    addNewItem(newName, newDate);

    refnewDate.current.value = "";
    refnewName.current.value = "";
    // setnewName("");
    // setnewName("");
  };
  return (
    <>
      <form className="container " onSubmit={handleOnclick} >
        <div className="row my-row">
          <div className="col-6">
            <input
              type="text"
              placeholder="Enter your Item"
              ref={refnewName}
              // value={newName}
              // onChange={handleOnChangeItem}
            ></input>
          </div>
          <div className="col-4">
            <input
              type="date"
              placeholder="Enter your Item"
              ref={refnewDate}
              // value={newDate}
              // onChange={handleOnChangeDate}
            ></input>
          </div>
          <div className="col-2">
            <button
              // type="button"
              className="btn btn-success my-button"
            >
              Add
            </button>
          </div>
        </div>
      </form>
    </>
  );
}

export default Input;
