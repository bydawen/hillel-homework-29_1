import React, { useEffect } from 'react';
import { FaPlus, FaMinus } from 'react-icons/fa';

import './App.css'

import { useDispatch, useSelector } from 'react-redux';
import { UP_COUNTER, DOWN_COUNTER, TRIGGER_ANIMATION } from './store/actions.js';

function App() {
  const { counter, animation} = useSelector(state => state.counter);
  const dispatch = useDispatch();
  console.log(counter);

  const handleUpCounter = () => {
    dispatch({type: UP_COUNTER, payload: 1});
  }

  const handleDownCounter = () => {
    dispatch({type: DOWN_COUNTER, payload: 1});
  }

  useEffect(() => {
    if (animation) {
      const timer = setTimeout(() => {
        dispatch({type: TRIGGER_ANIMATION})
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [animation, dispatch]);

  return (
    <>
      <h1>
        Homework 29_1
      </h1>
      <div className="card">
        <div className={`counter-display ${counter < 0 ? 'is-negative' : counter > 0 ? 'is-positive' : ''}`}>
          <span className="counter-label">Counter:</span>
          <span className={`counter-value ${animation ? 'animate' : ''}`}>
            {counter}
          </span>
        </div>
        <div className="btn-group">
          <button type="button" onClick={handleUpCounter} className="btn-plus icon-btn">
            <FaPlus />
          </button>
          <button type="button" onClick={handleDownCounter} className="btn-minus icon-btn">
            <FaMinus />
          </button>
        </div>
      </div>
    </>
  )
}

export default App
