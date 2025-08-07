import { useState } from "react";
import "./index.css"; 

function App() {
  const [name, setName] = useState("");
  const [greeting, setGreeting] = useState("");

  const fetchGreeting = async () => {
    if (!name) {
      setGreeting("Please enter your name.");
      return;
    }
    try {
      const response = await fetch(`http://localhost:5000/api/greet?name=${name}`);
      const data = await response.json();
      setGreeting(data.message || data.error);
    } catch (error) {
      setGreeting("Error fetching greeting.");
      console.log(error)
    }
  
  };

  return (
    <div className="container">
      <h1>Get Your Greeting</h1>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={fetchGreeting}>Get Greeting</button>
      {greeting && <p>{greeting}</p>}
    </div>
  );
}

export default App;
