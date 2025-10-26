"use client";
import { Button } from "@arco-design/web-react";
import { useState } from "react";

export default function page() {
  const [count, setCount] = useState(0);
  return (
    <>
      <div>{count}</div>
      <Button onClick={() => setCount((count) => count + 1)}>Click me</Button>
      <div>
        <h1>Home Page</h1>
      </div>
    </>
  );
}
