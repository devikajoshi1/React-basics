import React from 'react'

const Counter = () => {
    let count = 0;
    function increment() {
        count ++;
        console.log(count);
    }
  return (
    <div>
        <h2>Count : {count}</h2>
        <button onClick={increment}>Increment</button>
    </div>
  )
}

export default Counter
