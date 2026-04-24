import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [age, setAge] = useState("");
  const [fever, setFever] = useState("");
  const [cough, setCough] = useState("");
  const [fatigue, setFatigue] = useState("");
  const [result, setResult] = useState("");

  const handleSubmit = async () => {
    try {
      const res = await axios.post("http://localhost:5000/predict", {
        age,
        fever,
        cough,
        fatigue
      });

      setResult(res.data.prediction);
    } catch (err) {
      console.error(err);
      alert("Error connecting to server");
    }
  };

  return (
    <div className="container">
      <h1>Disease Prediction System</h1>

      <input placeholder="Age" onChange={(e) => setAge(e.target.value)} />
      <input placeholder="Fever (0/1)" onChange={(e) => setFever(e.target.value)} />
      <input placeholder="Cough (0/1)" onChange={(e) => setCough(e.target.value)} />
      <input placeholder="Fatigue (0/1)" onChange={(e) => setFatigue(e.target.value)} />

      <button onClick={handleSubmit}>Predict Disease</button>

      {result && <h2 className="result">{result}</h2>}
    </div>
  );
}

export default App;