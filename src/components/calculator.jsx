import React, { useState } from "react";

const Calculator = () => {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
      if (value === "=") {
        setInput(eval(input).toString())
      } else if (value === "c") {
        setInput("")
      } else {
        setInput(input + value)
      }

  };
  
  const buttons = [
    "c",
    "+/-",
    "%",
    "/",
    "7",
    "8",
    "9",
    "x",
    "4",
    "5",
    "6",
    "-",
    "1",
    "2",
    "3",
    "+",
    "0",
    ".",
    "=",
  ];
  return (
    <div className="w-[400px] h-auto mx-auto mt-[100px] p-5" id="calculator">
      <input
        type="text"
        value={input}
        readOnly
        className="w-[100%] mb-[20px] p-3 outline-0"
        placeholder="Enter number"
      />

      <div className="w-full h-auto  grid gap-2 grid-cols-4">
        {buttons.map((btn, index) => {
          return (
            <button
              onClick={() => handleClick(btn)}
              key={index}
              className="bg-gray-700  text-white h-[70px] w-[90%] rounded-[50%] cursor-pointer"
            >
              {btn}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Calculator;
