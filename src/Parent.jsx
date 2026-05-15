import React from 'react';
import Child from './Child';

const Parent = () => {
  return (
    <div>
        <h1>Registration form</h1>
         <table align='center' border={2}>
            
            <tr>
                <td>name</td>
                <td>age</td>
                <td>email</td>
                <td>phoneNumber</td>
                <td>collageName</td>
            </tr>
            <tr>
                <td>Rahul</td>
                <td>21</td>
                <td>rahul@email.com</td>
                <td>9911991199</td>
                <td>SREZ</td>
            </tr>
        </table> 
        {/* <Child name="Rahul" age={21} 
            email={"devikajoshi2923@email.com"} 
            phoneNumber={9911991199} 
            collageName={"SREZ"}
        /> */}
    </div>
  )
}

export default Parent;
