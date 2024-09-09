import React,{useState,useEffect} from "react";
import Product from "../components/Product";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Cart.css";
import {useDispatch, useSelector} from "react-redux";
import {Link, useNavigate} from "react-router-dom";
import {deleteFromProducts,clearBag,changeTotal} from "../redux/cartRedux";
import {popularProducts} from "../data";
import DeleteIcon from '@mui/icons-material/Delete';
import ClearIcon from '@mui/icons-material/Clear';

const Cart = (props) => {

    const quantityLiked = useSelector(state=>state.liked.quantity);
    const quantityBag = useSelector(state=>state.cart.quantity);
    const cartItems = useSelector(state=>state.cart.products);
    const total = useSelector(state=>state.cart.total);
    const dispatch = useDispatch();
    const [arrayOfBagItems, setArrayOfBagItems] = useState(cartItems);
    const navigate = useNavigate();
    const [loged, setLoged] = useState(localStorage.getItem("login"));

    function deleteFromProducts2(product){
        let newArrayOfBagItems = arrayOfBagItems.filter((item)=>{
            return item.id!==product.id;
        });
        dispatch(deleteFromProducts(newArrayOfBagItems));
        setArrayOfBagItems(newArrayOfBagItems);
        dispatch(changeTotal(popularProducts[product.id-1].price));
    }
    function clearBag2(){
        dispatch(clearBag());
        setArrayOfBagItems([]);
    }

    function clickHandler(){
        navigate('/thanks');
    }

    return (
        <div className="cart">
            <Navbar/>
            <div className="cartWrapper">
                <h1 className="cartTitle">Your Bag</h1>
                <div className="cartBottom">
                    <div>
                        <div className="cartInfo">
                            {cartItems.length===0&&<h1 className="cartBagNoItems">No Items</h1>}
                            {cartItems.map((item)=>(
                                <div className="cartBagItem" key={item.id}>
                                    <Product product={item} key={item.id}/>
                                    {/*<img src={item.img} className="cartBagImg"/>*/}
                                    <div className="cartBagItemButton">
                                        <button onClick={()=>deleteFromProducts2(item)}><DeleteIcon/></button>
                                    </div>
                                </div>
                            ))}
                            
                        </div>
                    </div>
                    <div className="cartSummary">
                        <h1 className="cartSummartTitle">Order Summary</h1>
                        <div className="cartSummaryItem">
                            <span className="cartSummaryItemText">Total:</span>
                            <span className="cartSummaryItemPrice">${total}</span>
                        </div>
                        {total!=0 && loged && <button className="cartSummaryButton" onClick={clickHandler}>Checkout</button>}
                        {!loged && total!=0 && <span className="errorOrder">Login first to buy </span>}
                    </div>
                </div>
                {arrayOfBagItems.length!==0 &&
                        <div className="cartClearBag">
                            <button onClick={clearBag2}><ClearIcon/></button>
                        </div>
                    }
            </div>
            <Footer/>
        </div>    
    );
};

export default Cart;