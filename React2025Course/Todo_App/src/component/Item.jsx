function Item({ name, date,handleOnDel }) {
  return (
    <>
      <div className="container ">
        <div className="row my-row">
          <div className="col-6">
            <h3>{name}</h3>
          </div>
          <div className="col-4">
            <h3>{date}</h3>
          </div>
          <div className="col-2">
            <button
             type="button" 
             className="btn btn-danger my-button"
             onClick={()=>handleOnDel(name)}
             >
              Delete
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Item;
