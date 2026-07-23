import { useState } from "react";
import { useEffect} from "react";
function Counter() {
    const [count, setCount] = useState(0);
    // useEffect(()=>{console.log(count)},[count])
    useEffect(()=>{document.title=count},[count])

    function increment() {
        setCount(count + 1);
    }

    function decrement() {
        setCount(count - 1);
    }

    function reset() {
        setCount(0);
    }

    return (
        <div>
            <h1>{count}</h1>

            <button onClick={increment}>
                Increment
            </button>

            <button onClick={decrement}>
                Decrement
            </button>

            <button onClick={reset}>
                Reset
            </button>
        </div>
    );
}

export default Counter;
