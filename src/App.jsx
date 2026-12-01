import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Bar from "./components/Bar";
import Production from "./components/Production";
import Photos from "./components/Photos";
import Director from "./components/Director";
import Countdown from "./components/Countdown";
import Theaters from "./components/theaters";

const App = () => {
  return <div className="bg-black  h-screen max-w-[100rem]">
     <Navbar/>
    <Hero/> 
    {/* <Bar/> */}
    <Production/>
    <Photos/>
    {/* <Production/> */}
    <Director/>
    <Theaters/>
    <Countdown/>


  </div>;
};

export default App;
