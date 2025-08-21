import React, { useContext } from "react";
import Item from "./Item";
import { useEffect } from "react";
import { ProductsContext } from "../store/Items-logic-store";
export default function Itemlist() {
  const { item, addServer } = useContext(ProductsContext);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((resobj) => {
        addServer(resobj.products);
      });
  }, []);

  return (
    <div className="itemscontainer">
      {item.map((p) => (
        <Item key={p.id} product={p}></Item>
      ))}
    </div>
  );
}
