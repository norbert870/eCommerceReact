import React, {useState} from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {

    const navigate = useNavigate();
    const [username, setUsername] = useState();
    const [password, setPassword] = useState();

    function submit(){
        if(username.length === 0 || password.length === 0){
            return;
        }
        localStorage.setItem("login", "loged");
        navigate("/");
    }

    return (
        <div className="loginPage">
            <div className="loginWrapper">
                <h1 className="loginTitle">Sign In</h1>
                <form className="loginForm">
                    <input placeholder="username" onChange={(event)=>{setUsername(event.target.value)}} required/>
                    <input type="password" placeholder="password" onChange={(event)=>{setPassword(event.target.value)}} required/>
                    <button type="submit" className="loginButton" onClick={submit}>Log in</button>
                </form>
            </div>
        </div>    
    );
};

export default Login;