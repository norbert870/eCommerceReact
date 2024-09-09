import React,{useState} from "react";
import Navbar from "../components/Navbar";
import Products from "../components/Products";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";
import "./WomenFashion.css";

const WomenFashion = () => {

    const [products, setProducts] = useState(null);

    function filt(event){
        setProducts(event.target.value);
    }

    return (
        <div className="productList">
            <Navbar/>
            <div className="productListCategory">
                Category:
                <select onChange={filt}>
                    <option>winter</option>
                    <option>summer</option>
                    <option>autumn</option>
                    <option>spring</option>
                </select>
            </div>
            <h1 className="productListTitle">{products}</h1>
            <Products  products={products}/>
            <Newsletter/>
            <Footer/>
        </div>    
    );
};

export default WomenFashion;