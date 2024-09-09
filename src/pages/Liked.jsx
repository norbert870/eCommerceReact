import React,{useState} from "react";
import Navbar from "../components/Navbar";
import "./Liked.css";
import { Link } from "react-router-dom";
import {useSelector, useDispatch} from "react-redux";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";
import { deleteFromLiked, clearLiked } from "../redux/cartRedux";
import Product from "../components/Product";
import RemoveIcon from '@mui/icons-material/Remove';
import ClearIcon from '@mui/icons-material/Clear';

const Liked = () => {

    const quantityLiked = useSelector(state=>state.liked.quantity);
    const quantityBag = useSelector(state=>state.cart.quantity);
    const likedItems = useSelector(state=>state.liked.liked);
    const dispatch = useDispatch();
    const [arrayOfLikedItems, setArrayOfLikedItems] = useState(likedItems);

    function deleteFromLiked2(id){
        let newLikedItems = arrayOfLikedItems.filter((item)=>{
            return item.id !== id;
        })
        dispatch(deleteFromLiked(newLikedItems));
        setArrayOfLikedItems(newLikedItems);
        console.log(newLikedItems);
    }

    function clearLiked2(){
        dispatch(clearLiked());
        setArrayOfLikedItems([]);
    }

    return(
        <div className="liked">
            <Navbar/>
            <div>
                <div className="likedItems">
                    {arrayOfLikedItems.length===0&&<h1 className="likedError">No liked items</h1>}
                    {arrayOfLikedItems.map((item)=>(
                        <div className="likedItemContainer" key={item.id}>
                            <Product product={item}/>
                            <button onClick={()=>deleteFromLiked2(item.id)}><RemoveIcon/></button>
                        </div>    
                    ))}
                </div>
                {arrayOfLikedItems.length!==0&&
                    <div className="likedButtonClear">
                        <button onClick={clearLiked2}><ClearIcon/></button>
                    </div>
                }
            </div>
            <Newsletter/>
            <Footer/>
        </div>    
    );
}

export default Liked;