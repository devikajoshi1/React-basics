import { useEffect, useState } from 'react';

function Counteres() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    console.log("side effect code");
    return()=>{
      console.log("Unmount...")
    }
  }, [count]);

  return (
    <div>
      <h2>Count:{count}</h2>
      <button onClick={() => setCount(count + 1)}>increment</button>
    </div>
  );
}

const Clean = () => {
  const [showCounter, setShowCounter] = useState(true);
  return (
    <div>
      <button onClick={()=>setShowCounter(!showCounter)}>Toggle</button>
      {showCounter && <Counteres/>}
    </div>
  )
}

export default Clean
