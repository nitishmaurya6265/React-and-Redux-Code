import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { BagActions } from "../store/BagSlice";

export default function Homeitem({ item }) {
  const dispatch = useDispatch();

  const bagitems = useSelector((store) => store.bag);
  const element = bagitems.indexOf(item.id) >= 0;

  const addHandler = () => {
    dispatch(BagActions.addtobag(item.id));
  };
  const removeHandler = () => {
    dispatch(BagActions.removefrombag(item.id));
  };
  return (
    <>
      <div className="item-container">
        <img className="item-image" src={item.image} alt="item image" />
        <div className="rating">
          {item.rating.stars} ⭐ | {item.rating.count}
        </div>
        <div className="company-name">{item.company}</div>
        <div className="item-name">{item.item_name}</div>
        <div className="price">
          <span className="current-price">Rs {item.current_price}</span>
          <span className="original-price">Rs {item.original_price}</span>
          <span className="discount">({item.discount_percentage}% OFF)</span>
        </div>
        {element ? (
          <button
            className="btn-add-bag  btn btn-danger"
            onClick={removeHandler}
          >
            Remove from bag
          </button>
        ) : (
          <button className="btn-add-bag" onClick={addHandler}>
            Add to Bag
          </button>
        )}
      </div>
    </>
  );
}
