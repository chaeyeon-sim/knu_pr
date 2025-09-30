import {useContext} from "react";
import {CounterContext} from "../CounterContext";

const HomePage = () => {
    const {count, setCount} = useContext(CounterContext);

    return (
        <>
            <div>{count}</div>
            <button onClick={() => setCount(count+1)}>+</button>
        </>
    );
}

export default HomePage;