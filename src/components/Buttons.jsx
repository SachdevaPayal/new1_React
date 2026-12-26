//import {useContext} from "react";
import {useCounter} from "../context/counterContext.jsx";

function Buttons() {
    const {increment, decrement, reset}=useCounter();
    return(
        <div>
            <button onClick={increment}>Inc</button>
            <button onClick={decrement}>Decc</button>
            <button onClick={reset}>reset</button>
        </div>
    );
}
export default Buttons;