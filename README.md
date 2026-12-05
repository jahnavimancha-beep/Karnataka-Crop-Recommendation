# Karnataka Crop Recommendation System

## About the Project
The Karnataka Crop Recommendation System is a machine learning-based web application that recommends suitable crops based on soil and environmental conditions. It is designed to help farmers make informed crop-selection decisions through a simple, user-friendly interface.

## Features
- User-friendly interface with English and Kannada language support.
- Manual input of soil and environmental parameters.
- Automatic location detection using GPS.
- Weather information retrieval using the Open-Meteo API.
- Machine learning-based crop recommendations.
- Top 3 crop recommendations with confidence scores.
- Crop details for recommended crops.

## Technologies Used

**Frontend**
- HTML
- CSS
- JavaScript

**Backend**
- Python
- Flask
- Flask-CORS

**Machine Learning**
- Scikit-learn
- NumPy
- Joblib
- Random Forest Classifier

**External APIs**
- Open-Meteo Weather API
- OpenStreetMap Nominatim Reverse Geocoding

## Project Structure
```text
Karnataka-Crop-Recommendation/
│
├── backend/
│   ├── __init__.py
│   ├── app.py
│   └── prediction.py
│
├── dataset/
├── images/
├── models/
│   ├── crop_recommendation_model.pkl
│   ├── encoders.pkl
│   ├── target_encoder.pkl
│   └── feature_columns.pkl
│
├── automatic.html
├── manual.html
├── crop-details.html
├── cropDetails_39_crops.js
├── language.html
├── location.html
├── index.html
├── requirements.txt
└── README.md
```

## Installation and Setup

### 1. Clone the repository
```bash
git clone https://github.com/jahnavimancha-beep/Karnataka-Crop-Recommendation.git
```

### 2. Open the project folder
```bash
cd Karnataka-Crop-Recommendation
```

### 3. Create a virtual environment
```bash
python -m venv .venv
```

### 4. Activate the virtual environment

Windows:
```bash
.venv\Scripts\activate
```

### 5. Install dependencies
```bash
pip install -r requirements.txt
```

### 6. Start the Flask backend
```bash
python backend/app.py
```

The backend runs at:
`http://127.0.0.1:5000`

### 7. Run the frontend
Open the project using the VS Code Live Server extension and visit `manual.html` or `automatic.html`.

## How It Works
1. The user selects a language.
2. The user chooses manual or automatic input.
3. Required soil and environmental values are collected.
4. The frontend sends the input data to the Flask backend.
5. The trained machine learning model predicts suitable crops.
6. The application displays the top three recommendations with confidence scores.
7. Users can view additional details about recommended crops.

## Important Note
Automatic mode retrieves current temperature, humidity, and forecast rainfall from the Open-Meteo API. The rainfall period and units should be verified against the model's training dataset before treating recommendations as agronomically validated.

## Project Status
The frontend and Flask backend have been integrated and locally tested. Further validation of input-data consistency and model recommendations is recommended.

## Team Project
Developed as an academic project focused on crop recommendation for Karnataka.
