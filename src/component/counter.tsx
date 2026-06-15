import React, { useEffect, useState } from "react";

export default function CounterUI() {
  const [counter, setCounter] = useState(0);

  const increment = () => {
    setCounter(counter + 1);
  };
  const Decrenemt = () => {
    counter >= 1 && setCounter(counter - 1);
  };
  const Reset = () => {
    setCounter(0);
  };
  useEffect(() => {
    console.log("countere is render");
  }, []);

  return (
    <div className="flex flex-col items-center justify-center mt-12 font-sans">
      <h1 className="text-3xl font-bold text-pink-800 mb-6 tracking-tight">
        Smart Counter
      </h1>

      <div className="flex items-center gap-8 bg-white border border-gray-100 shadow-xl px-8 py-6 rounded-3xl backdrop-blur-sm bg-opacity-80">
        {/* Decrease Button */}
        <button
          className="w-12 h-12 flex items-center justify-center text-2xl font-semibold bg-gray-900 text-white rounded-2xl hover:bg-gray-700 hover:-translate-y-1 active:translate-y-0 transition-all duration-200 shadow-lg shadow-gray-200"
          onClick={Decrenemt}
        >
          -
        </button>

        {/* Count Display */}
        <span className="text-5xl font-extrabold text-gray-900 min-w-[60px] text-center tabular-nums">
          {counter}
        </span>

        {/* Increase Button */}
        <button
          className="w-12 h-12 flex items-center justify-center text-2xl font-semibold bg-indigo-600 text-white rounded-2xl hover:bg-indigo-500 hover:-translate-y-1 active:translate-y-0 transition-all duration-200 shadow-lg shadow-indigo-200"
          onClick={increment}
        >
          +
        </button>
        <button onClick={Reset}>Reset</button>
      </div>
    </div>
  );
}
