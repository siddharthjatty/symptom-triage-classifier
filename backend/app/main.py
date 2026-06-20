from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from app.schemas import SymptomInput, PredictionOutput
from app.predict import predict_disease, get_symptoms_list

app = FastAPI(
    title="Symptom Triage Classifier",
    description="Predicts disease based on symptoms using Random Forest / XGBoost",
    version="1.0.0"
)

# CORS — allows React frontend to talk to this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"status": "ok", "message": "Symptom Triage Classifier API is running"}

@app.get("/symptoms")
def get_symptoms():
    """Returns full list of 132 valid symptoms"""
    return {"symptoms": get_symptoms_list()}

@app.post("/predict", response_model=PredictionOutput)
def predict(input: SymptomInput):
    """Accepts a list of symptoms, returns predicted disease + confidence"""
    if not input.symptoms:
        raise HTTPException(status_code=400, detail="No symptoms provided")
    
    if len(input.symptoms) > 17:
        raise HTTPException(status_code=400, detail="Maximum 17 symptoms allowed")

    result = predict_disease(input.symptoms)
    return result