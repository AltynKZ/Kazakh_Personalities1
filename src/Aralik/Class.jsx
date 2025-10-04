import React from "react";
import { Link } from "react-router-dom";

function Class() {
    return(
        <div>
           <h1>Sabak kalai otti</h1>
           <br />
           <Link to="/Write">Pikir kaldiru</Link>
           <br />
           <Link to="/Read">Pikirlerdi oky</Link>
        </div>
    )
}

export default Class