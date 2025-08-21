import React, { useState } from "react";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Createpost from "./Components/Createpost";
import Sidebar from "./Components/Sidebar";

import PostlistProvider from "./store/Post-list";
import Postlist from "./Components/Postlist";
export default function App() {
  const [selectedtabs, setselectedtabs] = useState("Home");

  const clickhandler = (tabname) => {
    setselectedtabs(tabname);
  };

  return (
    <PostlistProvider>
      <div className="app-container">
        <Sidebar
          clickhandler={clickhandler}
          selectedtabs={selectedtabs}
        ></Sidebar>
        <div className="content">
          <Header></Header>
          {selectedtabs === "Home" ? (
            <Postlist></Postlist>
          ) : (
            <Createpost></Createpost>
          )}

          <Footer></Footer>
        </div>
      </div>
    </PostlistProvider>
  );
}
