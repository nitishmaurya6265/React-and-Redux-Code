

export default function Random() {
    var random=Math.random()*100

  return (
    <h2 style={{'background-color':'#f934'}}>
        The Random Number is:{Math.round(random)}
      
    </h2>
  );
}
