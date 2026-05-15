import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'

const Increment = () => {
    const [count , setCount] = useState(0);
    useEffect(()=>{
        console.log('side effect code');
    },[])
  return (
    <div>
      <h2>count : {count}</h2>
      <button onClick={()=>setCount(count + 1)}>count</button>
    </div>
  )
}

export default Increment
