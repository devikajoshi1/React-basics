import React from 'react'
import EventObject from './EventObject';
import Parent from './Parent';
import Ternary from './Ternary';

const MyComponent = () => {
  const isLoggedIn = true; 
  const error = null;

  if (isLoggedIn) {
    return <h1>Hello</h1>//<EventObject />;
  }

  if (error) {
    return <h1>welcome</h1>//<Parent />;
  }

  return <h1>Hi</h1> //<Ternary />;
}

export default MyComponent;