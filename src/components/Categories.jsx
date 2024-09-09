import React from "react";
import "./Categories.css";
import {categories} from "../data.js";
import CategoryItem from "../components/CategoryItem";

const Categories = () => {
    return (
        <div className="categories">
            {categories.map((categorie)=>(
                <CategoryItem categorie={categorie} key={categorie.id}/>
            ))}
        </div>    
    );
}

export default Categories;