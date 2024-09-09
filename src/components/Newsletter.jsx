import React from "react";
import { useNavigate } from "react-router-dom";
import "./Newsletter.css";

const Newsletter = () => {

    const navigate = useNavigate();

    function info(){
        navigate('/thanks');
    }

    return (
        <div className="newsletter">
            <h1 className="newsletterTitle">Newsletter</h1>
            <p className="newsletterDesc">
                Join our newsletter and get notifications.
            </p>
            <div className="newsletterInput">
                <input placeholder="your email" className="productInputStyle"/>
                <button className="productButton" onClick={info}>Send</button>
            </div>
        </div>    
    );
};

export default Newsletter;