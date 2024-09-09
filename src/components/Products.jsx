import React,{useState, useEffect} from "react";
import "./Products.css";
import {popularProducts} from "../data";
import Product from "./Product";

const Products = (props) => {

    const [products, setProducts] = useState(popularProducts);

    useEffect(()=>{
        if(props.products!==null){
        let newProductsList = popularProducts.filter((product)=>{
            return product.categorie === props.products;
        });
        setProducts(newProductsList);
    }
    },[props.products]);

    return(
        <div className="products">
            {products.map((product) => <Product product={product} key={product.id}/>)}
        </div>
    );
};

export default Products;