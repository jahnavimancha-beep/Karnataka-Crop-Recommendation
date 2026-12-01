
import joblib
import numpy as np
from pathlib import Path

# Project paths
BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_DIR = BASE_DIR / "models"

# Load trained model and encoders
model = joblib.load(MODEL_DIR / "crop_recommendation_model.pkl")
encoders = joblib.load(MODEL_DIR / "encoders.pkl")
target_encoder = joblib.load(MODEL_DIR / "target_encoder.pkl")
feature_columns = joblib.load(MODEL_DIR / "feature_columns.pkl")


def predict_crops(data):
    """
    Return the top 3 crop recommendations with confidence scores.
    """

    input_data = data.copy()

    # Encode categorical features
    for column, encoder in encoders.items():
        value = input_data[column]

        if value not in encoder.classes_:
            raise ValueError(f"Invalid value for {column}: {value}")

        input_data[column] = int(encoder.transform([value])[0])

    # Arrange features in the model's expected order
    features = [input_data[column] for column in feature_columns]

    # Convert input into a NumPy array
    features_array = np.array([features], dtype=float)

    # Predict probabilities
    probabilities = model.predict_proba(features_array)[0]

    # Select top 3 predictions
    top_indices = np.argsort(probabilities)[-3:][::-1]
    top_crops = target_encoder.inverse_transform(top_indices)

    recommendations = []

    for index, crop in zip(top_indices, top_crops):
        recommendations.append({
            "crop": str(crop),
            "confidence": round(float(probabilities[index]) * 100, 2)
        })

    return recommendations
