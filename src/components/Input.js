import { useState } from "react";

function Input() {
  const [text, setText] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    setLoading(true);
    setOutput("");

    setTimeout(() => {
      setOutput(text);
      setLoading(false);
    }, 2000);
  };

 return (
  <div className="container">
    <input
      type="text"
      placeholder="Write something"
      onChange={(e) => setText(e.target.value)}
    />

    <button onClick={handleClick}>Show Text</button>

    {loading && <p>Loading...</p>}
    {!loading && <p>{output}</p>}
  </div>
);

}

export default Input;
