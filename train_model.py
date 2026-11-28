import joblib
import os
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report

# Load preprocessed training and testing data
X_train, X_test, y_train, y_test = joblib.load(
    "models/processed_data.pkl"
)

print("Preprocessed data loaded successfully!")

# Create the Random Forest model
model = RandomForestClassifier(
    n_estimators=200,
    random_state=42,
    class_weight="balanced"
)

# Train the model
print("Training the model...")
model.fit(X_train, y_train)

print("Model training completed!")

# Test the model
y_pred = model.predict(X_test)

accuracy = accuracy_score(y_test, y_pred)

print("\nModel Accuracy:", round(accuracy * 100, 2), "%")

print("\nClassification Report:")
print(classification_report(y_test, y_pred))

# Save the trained model
os.makedirs("models", exist_ok=True)

joblib.dump(model, "models/crop_recommendation_model.pkl")

# Save the correct feature column names
joblib.dump(X_train.columns.tolist(), "models/feature_columns.pkl")

print("Trained model saved successfully!")
print("Feature columns saved successfully!")