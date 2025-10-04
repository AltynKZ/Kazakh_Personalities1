import React from "react";
import { Navigate } from "react-router-dom";

function DashDad({isDash, children}) {
    return isDash? children : <Navigate to='/login'/>
}

export default DashDad