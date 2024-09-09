import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";

const Register = () => {

    const navigate = useNavigate();
    const [username, setUsername] = useState();
    const [email, setEmail] = useState();
    const [password, setPassword] = useState();

    function submit(){
        if(username.length===0 || email.length===0 || password.length===0){
            return;
        }
        navigate("/");
        localStorage.setItem("login", "loged");
    }

    return (
        <div className="registerPage">
            <div className="registerWrapper">
                <h1 className="registerTitle">Create An Account</h1>
                <form className="registerForm">
                    <input placeholder="username" onChange={(event)=>{setUsername(event.target.value)}} required/>
                    <input placeholder="email" onChange={(event)=>{setEmail(event.target.value)}} required/>
                    <input type="password" placeholder="password" onChange={(event)=>{setPassword(event.target.value)}} required/>
                    <button type="submit" className="registerButton" onClick={submit}>Create</button>
                </form>
            </div>
        </div>    
    );
};

export default Register;