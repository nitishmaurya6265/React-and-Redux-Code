import React from "react";
import Homeitem from "../Componets/Homeitem";
import { useSelector } from "react-redux";
export default function Home() {
  const item = useSelector((store) => store.items);
  return (
    <>
      <main>
        <div className="items-container">
          {item.map((item) => (
            <Homeitem key={item.id} item={item}></Homeitem>
          ))}
        </div>
      </main>
    </>
  );
}
