import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

const App = () => {
  return <div className="bg-black h-screen max-w-[100rem]">
    <Navbar/>
    <Hero/>
  </div>;
};

export default App;
