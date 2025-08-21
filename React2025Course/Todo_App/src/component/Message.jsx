import {useContext} from "react";
import {TodoItemContext} from "../store/todo_item_store";
function Message(){
    const {iteminfo}=useContext(TodoItemContext);

    return(
        iteminfo.length==0 && <h1>Enjoy your Day</h1>
    );

}

export default Message;