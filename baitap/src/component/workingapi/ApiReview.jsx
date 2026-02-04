import React, { useState } from 'react';
import axios from 'axios';

export default function ApiReview() {
  const [data, setData] = useState("");

  // Dùng Fetch với async-await
  const runFetch = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/todos/1');
    const json = await res.json();
    setData("Fetch: " + json.title);
  };

  // Dùng Axios với async-await
  const runAxios = async () => {
    const res = await axios.get('https://jsonplaceholder.typicode.com/todos/2');
    setData("Axios: " + res.data.title);
  };

  return (
    <div style={{ border: '1px solid blue', padding: '10px', marginTop: '10px' }}>
      <h3>API Review</h3>
      <button onClick={runFetch}>Fetch Run</button>
      <button onClick={runAxios} style={{ marginLeft: '10px' }}>Axios Run</button>
      <p>Kết quả: {data}</p>
    </div>
  );
}