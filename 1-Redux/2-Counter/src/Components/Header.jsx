import React from "react";
import Display from "./Display";
import Controlls from "./Controlls";
import PrivacyMessage from "./PrivacyMessage";
import { useSelector } from "react-redux";
export default function Header() {
  const privacy = useSelector((store) => store.privacy);
  return (
    <>
      <div className="card" style={{ width: "70%", margin: "auto" }}>
        <div className="card-body">
          <div className="px-4 py-5 my-5 text-center">
            <h1 className="display-5 fw-bold text-body-emphasis">Counter</h1>

            {privacy ? <PrivacyMessage /> : <Display></Display>}

            <Controlls></Controlls>
          </div>
        </div>
      </div>
    </>
  );
}
