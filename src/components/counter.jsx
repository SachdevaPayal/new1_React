import{useCounter} from "../context/counterContext.jsx";
function Counter() {
    const {count}= useCounter();
    return(
        <div>
            <h2>Counter values: </h2>
        </div>
    );
}
export default Counter;