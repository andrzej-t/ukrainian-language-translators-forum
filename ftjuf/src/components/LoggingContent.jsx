import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import LogForm from "./LogForm.jsx";
import './LoggingContent.css'


function LoggingContent() {

    return <div className="logging-content">
        <div className="log-form-container">
            <LogForm/>
        </div>
    </div>
}

export default LoggingContent
