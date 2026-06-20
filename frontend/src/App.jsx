import { useEffect, useState } from "react";
import SymptomSelector from "./components/SymptomSelector";
import ResultCard from "./components/ResultCard";
import { getSymptoms, predictDisease } from "./api/client";
import "./App.css";

export default function App() {
  const [allSymptoms, setAllSymptoms]         = useState([]);
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [result, setResult]                   = useState(null);
  const [loading, setLoading]                 = useState(false);
  const [error, setError]                     = useState("");

  useEffect(() => {
    getSymptoms().then(setAllSymptoms).catch(() => setError("Failed to load symptoms"));
  }, []);

  const handlePredict = async () => {
    if (selectedSymptoms.length === 0) {
      setError("Please select at least one symptom");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const data = await predictDisease(selectedSymptoms);
      setResult(data);
    } catch {
      setError("Prediction failed. Make sure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedSymptoms([]);
    setResult(null);
    setError("");
  };

  return (
    <div className="container">
      <h1>🩺 Symptom Triage Classifier</h1>
      <p className="subtitle">Select your symptoms to get a disease prediction</p>

      <SymptomSelector
        allSymptoms={allSymptoms}
        selectedSymptoms={selectedSymptoms}
        setSelectedSymptoms={setSelectedSymptoms}
      />

      {error && <p className="error">{error}</p>}

      <div className="actions">
        <button onClick={handlePredict} disabled={loading} className="btn-predict">
          {loading ? "Predicting..." : "Predict Disease"}
        </button>
        <button onClick={handleReset} className="btn-reset">Reset</button>
      </div>

      <ResultCard result={result} />
    </div>
  );
}