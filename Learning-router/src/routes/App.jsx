// import React, { useState } from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
// import Createpost from "../Components/Createpost";
import Sidebar from "../Components/Sidebar";
import "./App.css";
import PostlistProvider from "../store/Post-list";
// import Postlist from "../Components/Postlist";
import { Outlet } from "react-router-dom";
export default function App() {
  return (
    <PostlistProvider>
      <div className="app-container">
        <Sidebar></Sidebar>
        <div className="content">
          <Header></Header>

          <Outlet />

          <Footer></Footer>
        </div>
      </div>
    </PostlistProvider>
  );
}
