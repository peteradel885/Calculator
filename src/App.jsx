import { useState, useRef } from "react";
import soundclick from "./assets/soundclick.mp3";

function Calc() {
  const [display, setdisplay] = useState("");

  const clickRef = useRef(null);

  const playClick = () => {
    if (!clickRef.current) return;

    clickRef.current.currentTime = 0;
    clickRef.current.volume = 0.25;
    clickRef.current.play().catch(() => {});
  };

  const numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  const operations = ["+", "-", "x", "/"];

  const nums = (n) => {
    if (display === "" && n === 0) {
      return;
    }

    playClick();
    setdisplay((pre) => pre + n);
  };

  const operates = (opt) => {
    if (display === "") return;

    playClick();
    setdisplay((pre) => pre + opt);
  };

  const lastDisplayCharacter = display[display.length - 1];
  const lastCharacterIsOperator = operations.includes(lastDisplayCharacter);

  function calculate() {
    playClick();

    let chars = display.split("");
    let currentNumber = [];
    let final = [];

    
    for (let i = 0; i < chars.length; i++) {
      if (!isNaN(chars[i])) {
        currentNumber.push(chars[i]);
      } else {
        if (currentNumber.length > 0) {
          final.push(Number(currentNumber.join("")));
        }
        final.push(chars[i]);
        currentNumber = [];
      }
    }

    if (currentNumber.length > 0) {
      final.push(Number(currentNumber.join("")));
    }

    function oneStep(final) {
      
      for (let i = 0; i < final.length; i++) {
        if (final[i] === "%") {
          let prev = final[i - 1];
          let beforePrev = final[i - 2];

          
          if (final[i - 2] === "+" || final[i - 2] === "-") {
            let base = final[i - 3];
            let op = (base * prev) / 100;
            return [...final.slice(0, i - 1), op, ...final.slice(i + 1)];
          }

          
          if (beforePrev === "x" || beforePrev === "/") {
            let op = prev / 100;
            return [...final.slice(0, i - 1), op, ...final.slice(i + 1)];
          }

          
          let op = prev / 100;
          return [...final.slice(0, i - 1), op, ...final.slice(i + 1)];
        }
      }

      for (let i = 0; i < final.length; i++) {
        if (final[i] === "x") {
          let op = final[i - 1] * final[i + 1];
          return [...final.slice(0, i - 1), op, ...final.slice(i + 2)];
        } else if (final[i] === "/") {
          let op = final[i - 1] / final[i + 1];
          return [...final.slice(0, i - 1), op, ...final.slice(i + 2)];
        }
      }

      for (let i = 0; i < final.length; i++) {
        if (final[i] === "+") {
          let op = final[i - 1] + final[i + 1];
          return [...final.slice(0, i - 1), op, ...final.slice(i + 2)];
        } else if (final[i] === "-") {
          let op = final[i - 1] - final[i + 1];
          return [...final.slice(0, i - 1), op, ...final.slice(i + 2)];
        }
      }
    }

    function result(final) {
      while (final.length > 1) {
        final = oneStep(final);
      }
      return final[0];
    }

    setdisplay(String(result(final)));
  }

  const clearDisplay = () => {
    playClick();
    setdisplay("");
  };

  return (
    <div className="bodyCalc">
      <audio ref={clickRef} src={soundclick} preload="auto" />

      <h1 className="screen">{display || 0}</h1>

      <div className="buttons">
        {numbers.map((b) => (
          <button key={b} onClick={() => nums(b)}>
            {b}
          </button>
        ))}

        {operations
          .filter((op) => op !== "%")
          .map((op) => (
            <button
              key={op}
              onClick={() => operates(op)}
              disabled={!display || lastCharacterIsOperator}
            >
              {op}
            </button>
          ))}

        <button
          className="percentBtn"
          onClick={() => operates("%")}
          disabled={!display || lastCharacterIsOperator}
        >
          %
        </button>

        <button onClick={clearDisplay}>AC</button>

        <button
          className="equalBtn"
          onClick={calculate}
          disabled={!display || lastCharacterIsOperator}
        >
          =
        </button>
      </div>
    </div>
  );
}

export default Calc;