import React from "react";
import {Link} from "react-router-dom";
import "./CategoryItem.css";

const CategoryItem = (props) => {
    return (
        <div className="categoryItem">
            <Link to={`/products/${props.categorie.products}`}>
                <img src={props.categorie.img} alt="categorie" className="img"></img>
                <div className="info">
                    <h1 className="categoryTitle">{props.categorie.title}</h1>
                    <button className="categoryButton">FIND PRODUCTS</button>
                </div>
            </Link>
        </div>    
    );
}

export default CategoryItem;