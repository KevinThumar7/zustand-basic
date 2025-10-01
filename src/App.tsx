import { useCounterStore } from "./store/store";

export const App = () => {
  const count = useCounterStore((state) => state.count);

  return (
    <div>
      <h1>Hello</h1>
      <OtherCompo count={count} />
    </div>
  );
};

export default App;

const OtherCompo = ({ count }: { count: number }) => {
  const increment = useCounterStore((state) => state.increment);
  const decrement = useCounterStore((state) => state.decrement);

  return (
    <div>
      <h1>Count is {count}</h1>
      <button type="button" onClick={increment}>
        Increase
      </button>
      <br />
      <button type="button" onClick={decrement}>
        Decrease
      </button>
    </div>
  );
};
