import joblib
import json
import numpy as np
from pathlib import Path

# Paths
BASE_DIR = Path(__file__).resolve().parent.parent.parent
MODEL_PATH    = BASE_DIR / "ml" / "models" / "model.pkl"
ENCODER_PATH  = BASE_DIR / "ml" / "models" / "label_encoder.pkl"
SYMPTOMS_PATH = BASE_DIR / "ml" / "models" / "symptoms_list.json"

# Load artifacts once at startup
model   = joblib.load(MODEL_PATH)
encoder = joblib.load(ENCODER_PATH)

with open(SYMPTOMS_PATH, "r") as f:
    symptoms_list = json.load(f)

def get_symptoms_list():
    return symptoms_list

def predict_disease(symptoms: list[str]):
    # Build binary feature vector
    input_vector = np.array(
        [1 if symptom in symptoms else 0 for symptom in symptoms_list]
    ).reshape(1, -1)

    # Get prediction + probabilities
    prediction    = model.predict(input_vector)[0]
    probabilities = model.predict_proba(input_vector)[0]

    # Top 5 predictions with confidence
    top5_indices = np.argsort(probabilities)[::-1][:5]
    all_predictions = [
        {
            "disease":    encoder.inverse_transform([i])[0],
            "confidence": round(float(probabilities[i]) * 100, 2)
        }
        for i in top5_indices
    ]

    return {
        "disease":         encoder.inverse_transform([prediction])[0],
        "confidence":      round(float(probabilities[prediction]) * 100, 2),
        "all_predictions": all_predictions
    }