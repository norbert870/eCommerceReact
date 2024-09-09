import React, {useState, useEffect} from "react";
import {Link} from "react-router-dom";
import "./Product.css";
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import AddIcon from '@mui/icons-material/Add';
import InfoIcon from '@mui/icons-material/Info';
import { useDispatch, useSelector } from "react-redux";
import { addToLiked } from "../redux/cartRedux";
import { addProduct } from "../redux/cartRedux";

const Product = (props) => {

    const [unliked, setUnliked] = useState();
    const [product, setProduct] = useState(props.product);
    const likedItems = useSelector(state=>state.liked.liked);

    const [unadded, setUnadded] = useState();
    const cartItems = useSelector(state=>state.cart.products);
    const dispatch = useDispatch();

    useEffect(()=>{
        for(let i=0; i<likedItems.length;i++){
            if(likedItems[i].id===product.id){
                setUnliked(false);
                return
            }
        }
        setUnliked(true);
    },[likedItems, product.id]);

    useEffect(()=>{
        for(let i=0; i<cartItems.length;i++){
            if(cartItems[i].id===product.id){
                setUnadded(false);
                return
            }
        }
        setUnadded(true);
    },[cartItems, product.id]);

    function addToLikedHandler(){
        for(let i=0; i<likedItems.length;i++){
            if(likedItems[i].id===product.id){
                setUnliked(false);
                return;
            }
        }
        dispatch(addToLiked({...product}));
        setUnliked(false);
    }

    function addToCartHandler(){
        for(let i=0; i<cartItems.length;i++){
            if(cartItems[i].id===product.id){
                setUnadded(false);
                return;
            }
        }
        dispatch(addProduct({...product}));
        setUnadded(false);
    }

    return(
        
            <div className="product">
                <div className="circle"></div>
                <div className="productInfo">
                    {unliked && <div className="producticon redicon" onClick={addToLikedHandler}><FavoriteBorderIcon/></div>}
                    {unadded && <div className="producticon" onClick={addToCartHandler}><AddIcon/></div>}
                    <div className="producticon">
                        <Link to={`/product/${props.product.id}`}>
                            <div className="productInfoIcon">
                                <InfoIcon/>
                            </div>
                        </Link>
                    </div>
                </div>
                <img src={props.product.img} className="productimg" alt="product"></img>
            </div>  
    );
};

export default Product;