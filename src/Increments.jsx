import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'

const Increments = () => {
    const[count,setCount] = useState(0);
    const [counter , setCounter] = useState(0)

    useEffect(()=>{
        console.log("side effect code");
    },[count]); //mention count ,so counter is not effected only side effect show when we click increment
  return (
    <div>
      <h2>Count :{count}</h2>
      <button onClick={()=>setCount(count+1)}>Increment</button>

      <h2>Counter :{counter}</h2>
      <button onClick={()=>setCounter(counter+1)}>Counter</button>
    </div>
  );
}

export default Increments;
