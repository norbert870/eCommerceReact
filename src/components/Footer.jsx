import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';

const Footer = () => {
    return (
        <div className="footer">
            <div className="footerLeft">
                <h1 className="footerTitle">SHOP.</h1>
                <p className="footerDesc">
                    This is demo site.
                </p>
                <div className="socials">
                    <div className="socialIcon">
                        <Link to="/thanks"><FacebookIcon/></Link>
                    </div>
                    <div className="socialIcon">
                        <Link to="/thanks"><InstagramIcon/></Link>
                    </div>
                </div>
            </div>
            <div className="footerCenter">
                <h2 className="footerLinks">Links</h2>
                <ul className="footerList">
                    <li className="footerListItem"><Link to="/">Home</Link></li>
                    <li className="footerListItem"><Link to="/cart">Cart</Link></li>
                    <li className="footerListItem"><Link to="/womenFashion">Women Fashion</Link></li>
                    <li className="footerListItem"><Link to="/liked">Liked</Link></li>
                </ul>
            </div>
            <div className="footerRight">
                <h2 className="footerRightTitle">Contact</h2>
                <div className="contactItem">
                    000 000 000
                </div>
                <div className="contactItem">
                    demosite@demosite.com
                </div>
            </div>
        </div>    
    );
};

export default Footer;