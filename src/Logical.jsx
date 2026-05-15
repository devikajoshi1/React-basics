import React from 'react'
import Parent from './Parent';
import Login from './Login';

const Logical = () => {
    const showMessage = true; 
  return (
    
     <div>
        <h2>Welcome</h2>
      {showMessage && <Login/>}
    </div>
  );
}

export default Logical;
