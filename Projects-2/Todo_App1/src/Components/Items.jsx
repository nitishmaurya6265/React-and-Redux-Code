import React, { useContext } from "react";
import Item from "./Item";
import { fooditemContext } from "../store/items-store";
export default function Items() {
  const { fooditem, deleteitem } = useContext(fooditemContext);

  return (
    <>
      {fooditem.map((foods) => (
        <Item
          key={foods.name}
          name={foods.name}
          date={foods.duedate}
          deleteclickhandler={deleteitem}
        ></Item>
      ))}
    </>
  );
}
