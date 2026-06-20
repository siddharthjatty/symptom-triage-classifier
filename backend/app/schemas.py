from pydantic import BaseModel
from typing import List

class SymptomInput(BaseModel):
    symptoms: List[str]

class PredictionOutput(BaseModel):
    disease: str
    confidence: float
    all_predictions: List[dict]