
function ErrorMessage({items}){

    return (
        <>
    {items.length==0 && <h2>No food </h2> }   
    </> 
      
    );
}

export default ErrorMessage;