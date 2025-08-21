import React from "react";
import Bagsummery from "../Componets/Bagsummery";
import BagItem from "../Componets/BagItem";
import { useSelector } from "react-redux";

export default function Bag() {
  const bagitems = useSelector((store) => store.bag);
  const items = useSelector((store) => store.items);

  const finalitems = items.filter((item) => {
    const itemindex = bagitems.indexOf(item.id);
    return itemindex >= 0;
  });

  return (
    <div>
      <main>
        <div className="bag-page">
          <div className="bag-items-container">
            {finalitems.map((item) => (
              <BagItem key={item.id} item={item}></BagItem>
            ))}
          </div>

          <Bagsummery></Bagsummery>
        </div>
      </main>
    </div>
  );
}
