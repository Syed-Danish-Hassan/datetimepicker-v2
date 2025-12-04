import { useState } from "react";
import "./App.css";

export default function App() {
  return (
    <div className="App">
      <Counter />
    </div>
  );
  // return (
  //   <div className="App">
  //     <h1>Hello, World!</h1>
  //   </div>
  // );
}

function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [theDate, setTheDate] = useState(new Date());
  const d = new Date();
  d.setDate(d.getDate() + count);

  const addDays = (c) => {
    const newDate = new Date(); // Create a copy to avoid direct mutation
    newDate.setDate(newDate.getDate() + count + c); // Modify the day of the new Date object
    setTheDate(newDate); // Update the state with the new Date object
  };

  function handleInputCount(e) {
    const value = e.target.value;
    const numericValue = Number(value);
    if (!isNaN(numericValue)) {
      setCount(numericValue);
    }
  }
  function resetAll() {
    setCount(0);
    setStep(1);
    //setTheDate(new Date());
  }
  return (
    <>
      <div>
        <span>
          <p>
            Step:
            <input
              type="range"
              min="0"
              max="100"
              value={step}
              onChange={(e) => setStep(Number(e.target.value))}
            ></input>
            {step}
          </p>
        </span>
      </div>
      <div>
        <span>
          <button
            onClick={() => {
              setCount((c) => c - step);
              addDays(-1);
              console.log(count + " " + theDate.toDateString);
            }}
          >
            -
          </button>
        </span>

        <input type="text" value={count} onInput={handleInputCount} />

        <span>
          <button
            onClick={() => {
              setCount((c) => c + step);
              addDays(1);
              console.log(count + " " + theDate.toDateString());
            }}
          >
            +
          </button>
        </span>
      </div>
      <p>
        {count > 0 &&
          `${count} days from today is ${d.toDateString()} 
          `}
        {count === 0 && ` Today is  ${d.toDateString()}`}
        {count < 0 && `${-1 * count}  days ago was ${d.toDateString()}`}
      </p>
      {(count !== 0 || step !== 1) && (
        <div>
          <button onClick={() => resetAll()}>Reset</button>
        </div>
      )}
    </>
  );
}
