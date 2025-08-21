import React from "react";
import Header from "./Componets/Header";
import Footer from "./Componets/Footer";
import { Outlet } from "react-router";

export default function App() {
  return (
    <div>
      <Header></Header>
      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  );
}
