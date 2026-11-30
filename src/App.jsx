import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Bar from "./components/Bar";
import Production from "./components/Production";

const App = () => {
  return <div className="bg-black h-screen max-w-[100rem]">
     <Navbar/>
    <Hero/> 
    {/* <Bar/> */}
    <Production/>


  </div>;
};

export default App;
