import React from 'react'

const Child = (props) => {
    const {name,age , email,phoneNumber,collageName} = props;
  return (
    <div>
      <h2>
        name: {name} , age: {age} ,email: {email} ,phoneNumber: {phoneNumber} ,collageName: {collageName};
      </h2>
    </div>
  );
}

export default Child;
