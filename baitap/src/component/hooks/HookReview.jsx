import React, {
  useState,
  useEffect,
  useReducer,
  useRef,
  useMemo,
  useCallback,
} from "react";

export default function HookReview() {
  const [count, setCount] = useState(0); // useState
  const [num, dispatch] = useReducer((s, a) => (a === "up" ? s + 1 : s), 0); // useReducer
  const inputRef = useRef(); // useRef
  const total = useMemo(() => count * 2, [count]); // useMemo
  const greet = useCallback(() => console.log("Hi"), []); // useCallback

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]); // useEffect

  return (
    <div style={{ border: "1px solid green", padding: "10px" }}>
      <h3>Hooks Review</h3>
      <button onClick={() => setCount(count + 1)}>
        useState (Count: {count})
      </button>
      <p>useMemo (x2): {total}</p>
      <button onClick={() => dispatch("up")}>useReducer: {num}</button>
      <br />
      <br />
      <input ref={inputRef} />{" "}
      <button onClick={() => inputRef.current.focus()}>useRef Focus</button>
      <button onClick={greet}>useCallback: Log Hi</button>
    </div>
  );
}
