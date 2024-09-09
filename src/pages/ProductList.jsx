import React,{useState} from "react";
import {useParams} from "react-router-dom";
import Navbar from "../components/Navbar";
import Products from "../components/Products";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";
import "./ProductList.css";

const ProductList = () => {

    
    const params = useParams();

    const products = params.products;
    const [filter, setFilter] = useState(null);

    return (
        <div className="productList">
            <Navbar/>
            <h1 className="productListTitle">{products}</h1>
            <Products  products={products} filter={filter}/>
            <Newsletter/>
            <Footer/>
        </div>    
    );
};

export default ProductList;