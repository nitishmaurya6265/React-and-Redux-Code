import Title from "./Title";
import Slogan from "./Slogan";

function DateTime() {
  let date = new Date();
  let time = new Date();

  return (
    <>
      <Title></Title>
      <Slogan></Slogan>
      <p>
        The date is: {date.toLocaleDateString()} And The Time is:{" "}
        {time.toLocaleTimeString()}
      </p>
    </>
  );
}

export default DateTime;
