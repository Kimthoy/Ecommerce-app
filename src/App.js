import React from "react";
import Navbar from "./components/Navbar";
import CategoryMenu from "./components/CategoryMenu";
import FurniturePage from "./pages/product/FurniturePage";

function App() {
  return (
    <>
      <Navbar />
      <CategoryMenu />
      <FurniturePage />
    </>
  );
}

export default App;
