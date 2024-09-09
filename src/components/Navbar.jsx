import React, { useEffect, useState } from "react";
import "./Navbar.css";
import {Link} from "react-router-dom";
import AppRegistrationIcon from '@mui/icons-material/AppRegistration';
import LoginIcon from '@mui/icons-material/Login';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import {useSelector} from "react-redux";
import FavoriteIcon from '@mui/icons-material/Favorite';
import LogoutIcon from '@mui/icons-material/Logout';

const Navbar = () => {

    const quantity = useSelector(state=>state.cart.quantity);
    const liked = useSelector(state=>state.liked.quantity);
    const [loged, setLoged] = useState(localStorage.getItem("login")); 
    const [log, setLog] = useState();

    function logout(){
        localStorage.removeItem("login");
        setLoged(null);
        setLog(false);
    }

    useEffect(()=>{
        if(loged){
            setLog(true);
        }else{
            setLog(false);
        }
    }, [log, loged]);

    return (
        <div className="navbar">
            <div className="nav">
                <div className="left">
                    <span className="lan">EN</span>
                    {/* <div className="search">
                        <SearchIcon/>
                        <input className="input"/>
                    </div> */}
                    <Link to="/womenfashion"><span className="navbarAllProducts">All Products</span></Link>
                </div>
                <div className="center">
                    <Link to="/">
                        <h1 className="name">Shop.</h1>
                    </Link>
                </div>
                <div className="right">
                    {!log && <Link to="/login">
                        <div className="navitem">
                            <LoginIcon/>
                            Sign In
                        </div>
                    </Link>}
                    {!log && 
                    <Link to="/register">
                        <div className="navitem">
                            <AppRegistrationIcon/>
                            Register
                        </div>
                    </Link>}
                    {log && <button className="navbarLogout" onClick={logout}><LogoutIcon/></button>}
                    <Link to="/cart">
                        <div className="navitem">
                            <ShoppingCartIcon/>    
                            {quantity}
                        </div>
                    </Link>
                    <Link to="/liked">
                        <div className="navitem pinkicon">
                            <FavoriteIcon/>    
                            {liked}
                        </div>
                    </Link>
                </div>
                
            </div>
        </div>
    );
}

export default Navbar;