import { useDispatch, useSelector } from "react-redux";
import {
  decrement,
  getCounter,
  getDoubleCounter,
  increment,
} from "./counterSlice";

export default function Counter() {
  // Access the counter state from the Redux store
  const counter = useSelector((state) => state.counter);

  const dispact = useDispatch();

  // Dispatch actions to increment or decrement the counter
  function handleIncrement() {
    dispact(increment());
  }

  function handleDecrement() {
    dispact(decrement());
  }

  const doubleCounter = useSelector(getDoubleCounter);

  // state with a parameter
  // getCounter is a selector that takes a state and a value
  const trippleCounter = useSelector((state) => getCounter(state, 3));

  return (
    <div>
      <h1>Counter : {counter}</h1>
      <h1>Double Counter : {doubleCounter}</h1>
      <h1>Triple Counter : {trippleCounter}</h1>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={() => dispact(increment(2))}>Increment + 2</button>
      <button onClick={handleDecrement}>Decrement</button>
      <button onClick={() => dispact(decrement(2))}>Decrement - 2</button>
    </div>
  );
}
