
import '../App.css'
import React, { useState } from 'react';

const First = () => {
  const start=0;
  const [count, setCount] = useState(start);

  return (
    <div className='div'>
      <div className='heading'>
        <h2>Count {count}</h2>
      </div>

      <div className="btns">
        <button className='btn-reset' onClick={() => setCount(start)}>Reset</button>

        <button className='btn-increment' onClick={() => setCount(prev => prev + 1)}>Increment</button>

        <button className='btn-decrement' onClick={() => { count <= 0 ? setCount(start)  : setCount(prev => prev - 1) }}> Decrement</button>
      </div>
    </div>
  );
};

export default First
