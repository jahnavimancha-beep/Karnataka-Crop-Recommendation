import joblib
import pandas as pd

# Load the trained model and saved files
model = joblib.load("models/crop_recommendation_model.pkl")
encoders = joblib.load("models/encoders.pkl")
target_encoder = joblib.load("models/target_encoder.pkl")
feature_columns = joblib.load("models/feature_columns.pkl")

print("\n================================")
print("   KARNATAKA CROP RECOMMENDATION")
print("================================")

# Get numerical inputs
n = float(input("Enter Nitrogen (N): "))
p = float(input("Enter Phosphorus (P): "))
k = float(input("Enter Potassium (K): "))
temperature = float(input("Enter Temperature: "))
humidity = float(input("Enter Humidity: "))
ph = float(input("Enter soil pH: "))
rainfall = float(input("Enter Rainfall: "))

# Get categorical inputs
soil_type = input("Enter Soil Type: ").strip()
season = input("Enter Season: ").strip()
district = input("Enter District: ").strip()
region = input("Enter Region: ").strip()

# Create input data
input_data = pd.DataFrame([{
    "n": n,
    "p": p,
    "k": k,
    "temperature": temperature,
    "humidity": humidity,
    "ph": ph,
    "rainfall": rainfall,
    "soil_type": soil_type,
    "season": season,
    "district": district,
    "region": region
}])

# Encode categorical inputs using saved encoders
for column, encoder in encoders.items():
    value = input_data.loc[0, column]

    if value not in encoder.classes_:
        print(f"\nError: '{value}' is not a known {column}.")
        print("Available values:", list(encoder.classes_))
        raise SystemExit

    input_data[column] = encoder.transform(input_data[column])

# Arrange columns in the exact training order
input_data = input_data[feature_columns]

# Predict top 3 recommended crops
probabilities = model.predict_proba(input_data)[0]

# Get indexes of top 3 probabilities
top_3_indices = probabilities.argsort()[-3:][::-1]

# Convert predicted numbers into crop names
top_3_crops = target_encoder.inverse_transform(top_3_indices)

print("\n================================")
print("       TOP 3 CROP RECOMMENDATIONS")
print("================================")

for i in range(3):
    crop = top_3_crops[i]
    confidence = probabilities[top_3_indices[i]] * 100

    print(f"{i + 1}. {crop} - {confidence:.2f}%")

print("================================")