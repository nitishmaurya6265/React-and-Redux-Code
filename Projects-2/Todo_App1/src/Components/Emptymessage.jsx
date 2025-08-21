import React, { useContext } from "react";
import { fooditemContext } from "../store/items-store";

export default function Emptymessage() {
  
  const { fooditem } = useContext(fooditemContext);
  return fooditem.length == 0 && <h2>Enjoy Your Day</h2>;
}
