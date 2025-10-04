import React from "react";
import { Navigate } from "react-router-dom";

function ProtectRoutes({isAuto, children}) {
    return isAuto? children : <Navigate to='/login'/>
}

export default ProtectRoutes