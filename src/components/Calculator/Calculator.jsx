import { useState } from "react";
import "./Calculator.css";

const Calculator = () => {
  const [input, setInput] = useState("");
  const [firstNumber, setFirstNumber] = useState(null);
  const [operation, setOperation] = useState(null);
  const [lastResult, setLastResult] = useState(null);
  const [history, setHistory] = useState([]);

  const handleNumberClick = (num) => {
    setInput(input + num);
  };

  const handleOperation = (op) => {
    if (input !== "") {
      setFirstNumber(Number(input));
      setOperation(op);
      setInput("");
    }
  };

  const calculate = () => {
    if (firstNumber !== null && input !== "") {
      const secondNumber = Number(input);
      let result = 0;

      switch (operation) {
        case "+": result = firstNumber + secondNumber; break;
        case "-": result = firstNumber - secondNumber; break;
        case "x": result = firstNumber * secondNumber; break;
        case "/": result = secondNumber !== 0 ? firstNumber / secondNumber : "Error"; break;
        case "%": result = firstNumber % secondNumber; break;
        default: break;
      }

      setLastResult(result);
      setHistory((prev) => [...prev, result].sort((a, b) => a - b));

      setInput("");
      setFirstNumber(null);
      setOperation(null);
    }
  };

  const clear = () => {
    setInput("");
    setFirstNumber(null);
    setOperation(null);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="calculator">
      <div className="calculator-display">
        {firstNumber !== null && operation
          ? `${firstNumber} ${operation} ${input}`
          : input || "0"}
      </div>

      <div className="calculator-layout">
        <div className="numbers-grid">
          {[7, 8, 9, 4, 5, 6, 1, 2, 3].map((num) => (
            <button key={num} onClick={() => handleNumberClick(num)}>
              {num}
            </button>
          ))}
          <button className="zero" onClick={() => handleNumberClick(0)}>0</button>
        </div>

        <div className="operations-grid">
          <button onClick={() => handleOperation("+")}>+</button>
          <button onClick={() => handleOperation("-")}>-</button>
          <button onClick={() => handleOperation("x")}>x</button>
          <button onClick={() => handleOperation("/")}>/</button>
          <button onClick={() => handleOperation("%")}>%</button>
          <button onClick={calculate}>=</button>
          <button onClick={clear} className="clear-btn">C</button>
        </div>
      </div>

      {lastResult !== null && (
        <p className="calculator-result">Último resultado: {lastResult}</p>
      )}

      <div className="calculator-history-section">
        <h3>Resultados históricos</h3>
        {history.length > 0 && (
          <button onClick={clearHistory} className="clear-history-btn">
            Borrar historial
          </button>
        )}
      </div>

      <div className="calculator-history">
        {history.map((res, i) => (
          <p key={i}>{res}</p>
        ))}
      </div>
    </div>
  );
};

export default Calculator;