import React from 'react'
import Dashboard from './Dashboard'
import Login from './Login';
import Parent from './Parent';

const Ternary = () => {
    const isLoggedIn = false; 
  return (
    <div>
      {isLoggedIn ? <Dashboard/> : <Login/>}
    </div>
  );
}

export default Ternary;
