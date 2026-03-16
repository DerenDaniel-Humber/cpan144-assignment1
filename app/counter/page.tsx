"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";

type MessageProps = {
  count: number;
};

function Message({ count }: MessageProps) {
  if (count > 5) {
    return <p style={{ color: "green" }}>The count is greater than 5.</p>;
  }

  return <p style={{ color: "blue" }}>The count is 5 or less.</p>;
}

export default function CounterPage() {
  const [count, setCount] = useState(0);

  return (
    <main style={{ fontFamily: "Arial" }}>
      <Navbar />

      <div style={{ padding: "40px" }}>
        <h1>Counter Example</h1>

        <h2>Count: {count}</h2>

        <button
          onClick={() => setCount(count + 1)}
          style={{ marginRight: "10px", padding: "10px" }}
        >
          Increase
        </button>

        <button
          onClick={() => setCount(count - 1)}
          style={{ padding: "10px" }}
        >
          Decrease
        </button>

        <div style={{ marginTop: "20px" }}>
          <Message count={count} />
        </div>
      </div>
    </main>
  );
}