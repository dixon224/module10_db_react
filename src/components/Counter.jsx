import { useState, useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count !== 0 && count % 10 === 0) {
      alert(`${count} is divisible by 10`);
    }
  }, [count]);

  return (
    <section className="text-center py-10">
      <h2 className="text-3xl font-bold mb-6">Counter Demo</h2>

      <p className="text-5xl font-bold mb-6">{count}</p>

      <div className="flex justify-center gap-4">
        <button
          onClick={() => setCount(count - 1)}
          className="px-6 py-2 bg-red-500 text-white rounded-lg"
        >
          -
        </button>

        <button
          onClick={() => setCount(0)}
          className="px-6 py-2 bg-gray-500 text-white rounded-lg"
        >
          Reset
        </button>

        <button
          onClick={() => setCount(count + 1)}
          className="px-6 py-2 bg-green-500 text-white rounded-lg"
        >
          +
        </button>
      </div>
    </section>
  );
}

export default Counter;
