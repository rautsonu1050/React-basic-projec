import { useState } from "react";

function Calculator() {
  const [currentValue, setCurrentValue] = useState("0");
  const [previousValue, setPreviousValue] = useState(null);
  const [operator, setOperator] = useState(null);

  // Add a digit or decimal point to the screen
  function handleNumberClick(digit) {
    if (digit === "." && currentValue.includes(".")) {
      return; // Avoid two decimal points in one number
    }

    if (currentValue === "0" && digit !== ".") {
      setCurrentValue(digit);
    } else {
      setCurrentValue(currentValue + digit);
    }
  }

  // Save the first number and chosen operator (+, -, *, /)
  function handleOperatorClick(selectedOperator) {
    if (previousValue !== null && operator !== null) {
      const result = calculate(previousValue, currentValue, operator);
      setPreviousValue(result);
      setCurrentValue("0");
    } else {
      setPreviousValue(currentValue);
      setCurrentValue("0");
    }
    setOperator(selectedOperator);
  }

  // Perform the math and show the result
  function handleEqualsClick() {
    if (previousValue === null || operator === null) {
      return;
    }

    const result = calculate(previousValue, currentValue, operator);
    setCurrentValue(result);
    setPreviousValue(null);
    setOperator(null);
  }

  // Reset everything back to 0
  function handleClear() {
    setCurrentValue("0");
    setPreviousValue(null);
    setOperator(null);
  }

  // Remove the last typed character
  function handleDelete() {
    if (currentValue.length === 1) {
      setCurrentValue("0");
    } else {
      setCurrentValue(currentValue.slice(0, -1));
    }
  }

  // Helper function to do the actual arithmetic
  function calculate(first, second, op) {
    const num1 = parseFloat(first);
    const num2 = parseFloat(second);

    if (op === "+") return String(num1 + num2);
    if (op === "-") return String(num1 - num2);
    if (op === "*") return String(num1 * num2);
    if (op === "/") {
      return num2 === 0 ? "Error" : String(num1 / num2);
    }
    return second;
  }

  return (
    <div className="calculator">
      {/* Display screen */}
      <div className="display">
        <div className="previous">
          {previousValue !== null ? `${previousValue} ${operator || ""}` : ""}
        </div>
        <div className="current">{currentValue}</div>
      </div>

      {/* Button grid */}
      <div className="buttons">
        <button className="btn-clear" onClick={handleClear}>C</button>
        <button onClick={handleDelete}>DEL</button>
        <button className="btn-operator" onClick={() => handleOperatorClick("/")}>/</button>
        <button className="btn-operator" onClick={() => handleOperatorClick("*")}>*</button>

        <button onClick={() => handleNumberClick("7")}>7</button>
        <button onClick={() => handleNumberClick("8")}>8</button>
        <button onClick={() => handleNumberClick("9")}>9</button>
        <button className="btn-operator" onClick={() => handleOperatorClick("-")}>-</button>

        <button onClick={() => handleNumberClick("4")}>4</button>
        <button onClick={() => handleNumberClick("5")}>5</button>
        <button onClick={() => handleNumberClick("6")}>6</button>
        <button className="btn-operator" onClick={() => handleOperatorClick("+")}>+</button>

        <button onClick={() => handleNumberClick("1")}>1</button>
        <button onClick={() => handleNumberClick("2")}>2</button>
        <button onClick={() => handleNumberClick("3")}>3</button>
        <button className="btn-equals" onClick={handleEqualsClick}>=</button>

        <button className="btn-zero" onClick={() => handleNumberClick("0")}>0</button>
        <button onClick={() => handleNumberClick(".")}>.</button>
      </div>
    </div>
  );
}

export default Calculator;