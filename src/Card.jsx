import React from "react";
import "./Card.css";
function Card() {
    return (
        <>
            <div className="card">
                Card Component
            </div>
            <button className="btn btn-primary" onClick={()=>alert("Hello")}>Submit</button>
        </>

    )
}
export default Card;