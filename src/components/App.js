
import React from "react";
import './../styles/App.css';

const App = () => {
  const [count, setCount]=React.useState(0);
  return (
    <div>
        <p>`Button is clicked ${count} times`</p>
        <button onClick={()=>setCount(count+1)}>Click</button>
    </div>
  )
}

export default App
