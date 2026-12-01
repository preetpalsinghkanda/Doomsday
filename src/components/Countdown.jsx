import React from "react";
import countdownImg from "../assets/countdown.jpg";
import CountdownLib from "react-countdown";

const Countdown = () => {
  const date = new Date("2026-12-18T10:30:23+05:30").getTime();

  const fullDate = ({ completed, days, hours, minutes, seconds }) => {
    if (completed) {
      return (
        <h3 className="uppercase font-milk text-4xl">
          DOOMSDAY has arrived! :)
        </h3>
      );
    }

    const time = [
      { value: "00", name: "months" },
      { value: String(days).padStart(2, "0"), name: "days" },
      { value: String(hours).padStart(2, "0"), name: "hours" },
      { value: String(minutes).padStart(2, "0"), name: "minutes" },
      { value: String(seconds).padStart(2, "0"), name: "seconds" },
    ];

    return (
      <div className="flex gap-4 font-milk">
        {time.map((x, i) => (
          <React.Fragment key={x.name}>
            <div className="flex flex-col items-center ">
              <span className="text-8xl  tracking-[16px] tabular-nums text-center ">
                {x.value}
              </span>

              <span className="tracking-[4px]">{x.name}</span>
            </div>

            {i != time.length - 1 && (
              <span className="font-milk  text-8xl">:</span>
            )}
          </React.Fragment>
        ))}
      </div>
    );
  };

  return (
    <div
      className="h-full relative overflow-hidden"
      style={{
        backgroundImage: `url(${countdownImg})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <div
        style={{
          background:
            "linear-gradient(to bottom ,#c9cdcc 0%,#c9cdcc 0% ,  #c9cdcc00 100% ",
        }}
        className="absolute pointer-events-none top-0 h-1/7 inset-x-0"
      />

      <div className="absolute -translate-x-1/2 translate-y-16 top-1/2 gap-2  flex items-center flex-col left-1/2  text-white">
        <h4 className="text-5xl  font-extrabold font-milk tracking-[8px]">
          doomsday is coming
        </h4>
        <CountdownLib date={date} renderer={fullDate} />
      </div>
    </div>
  );
};

export default Countdown;
