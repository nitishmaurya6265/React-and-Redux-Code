import React, { useRef } from "react";

export default function item({product}) {
 
  return (
    <div>
      <div className="  item" >
        <img src={product.images[1]} className="card-img-top " alt="..." />
        <div className="card-body">
          <h5 className="card-title">{product.title}</h5>
          <p className="card-text">
            {product.description}
          </p>
          <h3>{product.price}</h3>
          <a href="#" className="btn btn-primary">
            Add to Cart
          </a>
        </div>
      </div>
    </div>
  );
}
