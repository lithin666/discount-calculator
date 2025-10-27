
import React from 'react';
import './App.css';
import Discount from './Discount';

function App() {
  return (
    <div className="app">
      <div className="app-header">
        <h1 className="heading">DISCOUNT CALCULATOR</h1>
        <p className="paragraph">
          "Calculate your savings in seconds! The ultimate discount calculator at your fingertips."
        </p>
      </div>
      <Discount />
    </div>
  );
}

export default App;
