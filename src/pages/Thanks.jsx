import { useNavigate } from "react-router-dom";
import "./Thanks.css";

const Thanks = () => {

    const navigate = useNavigate();

    function backHandler(){
        navigate('/');
    }

    return (
        <div className="thanks">
            <h1>Thanks</h1>
            <button onClick={backHandler}>Back</button>
        </div>    
    );
}

export default Thanks;