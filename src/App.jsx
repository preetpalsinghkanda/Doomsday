import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Bar from "./components/Bar";

const App = () => {
  return <div className="bg-black h-screen max-w-[100rem]">
     <Navbar/>
    <Hero/> 
    {/* <Bar/> */}


  </div>;
};

export default App;
