import { useState } from "react";

export default function SymptomSelector({ allSymptoms, selectedSymptoms, setSelectedSymptoms }) {
  const [search, setSearch] = useState("");

  const filtered = allSymptoms.filter(
    (s) => s.toLowerCase().includes(search.toLowerCase()) && !selectedSymptoms.includes(s)
  );

  const addSymptom = (symptom) => {
    if (selectedSymptoms.length >= 17) return;
    setSelectedSymptoms([...selectedSymptoms, symptom]);
    setSearch("");
  };

  const removeSymptom = (symptom) => {
    setSelectedSymptoms(selectedSymptoms.filter((s) => s !== symptom));
  };

  return (
    <div className="selector">
      {/* Selected symptoms as tags */}
      <div className="tags">
        {selectedSymptoms.map((s) => (
          <span key={s} className="tag">
            {s.replace(/_/g, " ")}
            <button onClick={() => removeSymptom(s)}>×</button>
          </span>
        ))}
      </div>

      {/* Search input */}
      <input
        type="text"
        placeholder="Search symptom..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      {/* Dropdown suggestions */}
      {search && (
        <ul className="dropdown">
          {filtered.slice(0, 8).map((s) => (
            <li key={s} onClick={() => addSymptom(s)}>
              {s.replace(/_/g, " ")}
            </li>
          ))}
          {filtered.length === 0 && <li className="no-match">No match found</li>}
        </ul>
      )}

      <p className="hint">{selectedSymptoms.length}/17 symptoms selected</p>
    </div>
  );
}