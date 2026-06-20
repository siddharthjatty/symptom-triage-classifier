export default function ResultCard({ result }) {
    if (!result) return null;
  
    return (
      <div className="result-card">
        <h2>Predicted Disease</h2>
        <div className="primary-result">
          <span className="disease-name">{result.disease}</span>
          <span className="confidence">{result.confidence}% confidence</span>
        </div>
  
        <h3>Top 5 Possibilities</h3>
        <ul className="all-predictions">
          {result.all_predictions.map((p, i) => (
            <li key={i}>
              <span className="rank">#{i + 1}</span>
              <span className="pred-disease">{p.disease}</span>
              <div className="bar-wrapper">
                <div className="bar" style={{ width: `${p.confidence}%` }} />
              </div>
              <span className="pred-conf">{p.confidence}%</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }