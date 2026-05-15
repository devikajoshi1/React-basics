import React from 'react'

const EventObject = () => {
    const handleChange = (event) => {
        console.log(event.target.value);
    };
    return (
        <div>
            <input onChange={handleChange} />
        </div>
    )
}

export default EventObject;
