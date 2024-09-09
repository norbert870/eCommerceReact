import React, {useEffect, useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import "./Slider.css";
import {sliderItems} from "../data";
import RotateLeftIcon from '@mui/icons-material/RotateLeft';
import RotateRightIcon from '@mui/icons-material/RotateRight';

const Slider = () => {

    const [sliderNumber, setSliderNumber] = useState(0);

    const navigate = useNavigate();

    useEffect(()=>{
        const s = setTimeout(()=>{
            if(sliderNumber<=(sliderItems.length-1)*-100){
                setSliderNumber(0);
            }else{
                setSliderNumber(sliderNumber - 100);
            }
        },5000)
        return ()=>clearTimeout(s);
    },[sliderNumber]);

    function redirect(category){
        navigate(`/products/${category}`);
    }

    function backHandler(){
        if(sliderNumber>=0){
            setSliderNumber((prev)=>(prev = (sliderItems.length-1)*-100));
        }else{
            setSliderNumber((prev)=> prev = sliderNumber + 100);
        }
    }

    function nextHandler(){
        if(sliderNumber<=(sliderItems.length-1)*-100){
            setSliderNumber((prev)=> prev = 0);
        }else{
            setSliderNumber((prev) => prev = sliderNumber - 100);
        }
    }


    const styles = {
        transform: `translateX(${sliderNumber}vw)`,
    };

    return (
        <div className="slider">
            <div className="sliderContainer" style={styles}>
                {sliderItems.map((item)=>(
                    <div className="content" key={item.id}>
                        <Link to={`/products/${item.category}`}>
                            <div className="img">
                                <img src={item.img} alt="starting" className="imgSlider"></img>
                            </div>
                        </Link>
                        <div className="infoContainer">
                            <h1 className="title">{item.title}</h1>
                            <p className="desc">{item.desc}</p>
                            <button className="sliderButton" onClick={()=>redirect(item.category)}>More</button>
                        </div>
                    </div>
                ))}
            </div>
            <div className="slide back" onClick={backHandler}><RotateLeftIcon/></div>
            <div className="slide next" onClick={nextHandler}><RotateRightIcon/></div>
        </div>    
    );
}

export default Slider;