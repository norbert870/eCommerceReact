import React, {useState} from "react";
import {useParams} from "react-router-dom";
import {popularProducts} from "../data";
import Navbar from "../components/Navbar";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";
import "./ProductPage.css";
import { addProduct } from "../redux/cartRedux";
import { addToLiked } from "../redux/cartRedux";
import {useDispatch} from "react-redux";

const Product = (props) => {

    const [unliked, setUnliked] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const idOfProducts = useParams();
    const [product, setProduct] = useState(popularProducts[idOfProducts.id-1]);

    const dispatch = useDispatch();

    function addToCartHandler(){
        dispatch(addProduct({...product, quantity}));
    }

    function addToLikedHandler(){
        dispatch(addToLiked({...product, unliked}));
        setUnliked(false);
    }

    return (
        <div className="productPage">
            <Navbar/>
            <div className="productPageContentWrapper">
                <div className="imgProductPageContainer">
                    <img src={popularProducts[idOfProducts.id-1].img} className="productPageImg"/>
                </div>
                <div className="infoProductPageContainer">
                    <h1 className="productPageTitle"></h1>
                    <span className="productPagePrice">${popularProducts[idOfProducts.id-1].price}</span>
                    <div className="productPageFiterContainer">
                        <div className="productPageButtons">
                            <button className="productPageAmountAddToButton" onClick={addToCartHandler}>Add To Cart</button>
                            {unliked&&<button className="productPageLikedButton" onClick={addToLikedHandler}>Add to liked</button>}
                        </div>
                    </div>
                </div>
            </div>
            <Newsletter/>
            <Footer/>
        </div>    
    );
};

export default Product;