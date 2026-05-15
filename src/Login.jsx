import React from 'react'

const Login = () => {
  return (
    <div>
        <h1>Login page</h1>
        <label>User Name : </label>
        <input type='text' placeholder='Enter your user name' /><br/>
        <label>Password : </label>
        <input type="password" placeholder='Enter your password'/>
    </div>
  );
}

export default Login;
