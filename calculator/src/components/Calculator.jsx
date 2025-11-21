import { useState } from "react";

const Calculator = () => {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const clear = () => setInput("");

  const backspace = () => {
    setInput(input.slice(0, -1));
  };

  const calculate = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="w-full max-w-xs sm:max-w-sm bg-gray-800/60 backdrop-blur-lg p-6 rounded-2xl shadow-xl border border-gray-700">
      <h2 className="text-center text-xl font-bold mb-4">Modern Calculator</h2>

      {/* Display */}
      <div className="mb-4">
        <input
          type="text"
          value={input}
          readOnly
          className="w-full text-white bg-gray-900 p-4 text-right text-2xl rounded-lg outline-none border border-gray-700"
        />
      </div>

      {/* Buttons Grid */}
      <div className="grid grid-cols-4 gap-3">
        {/* Row 1 */}
        <button onClick={clear} className="btn bg-red-500 hover:bg-red-600">
          C
        </button>
        <button
          onClick={backspace}
          className="btn bg-yellow-500 hover:bg-yellow-600"
        >
          ⌫
        </button>
        <button onClick={() => handleClick("/")} className="btn">
          /
        </button>
        <button onClick={() => handleClick("*")} className="btn">
          *
        </button>
        <button onClick={() => handleClick("-")} className="btn">
          -
        </button>

        {/* Row 2 */}
        {[7, 8, 9].map((n) => (
          <button key={n} onClick={() => handleClick(n)} className="btn">
            {n}
          </button>
        ))}
        <button onClick={() => handleClick("+")} className="btn">
          +
        </button>

        {/* Row 3 */}
        {[4, 5, 6].map((n) => (
          <button key={n} onClick={() => handleClick(n)} className="btn">
            {n}
          </button>
        ))}
        <button
          onClick={calculate}
          className="btn bg-blue-500 hover:bg-blue-600 row-span-2"
        >
          =
        </button>

        {/* Row 4 */}
        {[1, 2, 3].map((n) => (
          <button key={n} onClick={() => handleClick(n)} className="btn">
            {n}
          </button>
        ))}

        {/* Row 5 */}
        <button onClick={() => handleClick("0")} className="col-span-2 btn">
          0
        </button>
        <button onClick={() => handleClick(".")} className="btn">
          .
        </button>
      </div>
    </div>
  );
};

export default Calculator;
