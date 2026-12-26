//import counter from "./components/counter.jsx";
import Buttons from "./components/Buttons.jsx";
import {useCounter} from "./context/counterContext.jsx";
export default function App(){
  const {count}= useCounter();
  return(
    <div>
      <h1>React API:{count}</h1>
      
      <Buttons />
    </div>
  );
}
//export default App;