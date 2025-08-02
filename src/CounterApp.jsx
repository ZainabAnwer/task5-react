import React, { useState } from 'react';
import './CounterApp.css';

const CounterApp = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);
  const reset = () => setCount(0);

  return (
    <div className="counter-container">
      <h2>React Counter App</h2>
      <div className="counter-display">{count}</div>
      <div className="button-group">
        <button onClick={increment}>Increment</button>
        <button onClick={decrement} disabled={count === 0}>Decrement</button>
        <button onClick={reset} disabled={count === 0}>Reset</button>
      </div>
    </div>
  );
};

export default CounterApp;
