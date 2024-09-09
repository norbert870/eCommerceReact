import React from "react";
import "./ErrorPage.css";
import { Link } from "react-router-dom";

const ErrorPage = () => {

    return (
        <div className="errorPage">
            <h1>Not Found</h1>
            <Link to="/" className="errorPageBack">Back To Home Page</Link>
        </div>    
    );
};

export default ErrorPage;