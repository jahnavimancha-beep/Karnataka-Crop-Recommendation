import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
import os
import joblib


# Read the Excel file from your Downloads folder
df = pd.read_csv("dataset/Karnataka_crop_dataset_v2_cleaned.xlsx")

# Save it as a CSV file without the extra row index column
df.to_csv("Karnataka_crop_dataset_v2_cleaned.csv", index=False)

print("Dataset loaded successfully!")
print("Dataset shape:", df.shape)

# Step 2: Separate input features and target
X = df.drop("label", axis=1)
y = df["label"]

# Step 3: Encode categorical columns
categorical_columns = ["soil_type", "season", "district", "region"]

encoders = {}

for column in categorical_columns:
    encoder = LabelEncoder()
    X[column] = encoder.fit_transform(X[column])
    encoders[column] = encoder

# Encode target labels
target_encoder = LabelEncoder()
y = target_encoder.fit_transform(y)

# Step 4: Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X, y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

# Step 5: Create output folder
os.makedirs("models", exist_ok=True)

# Step 6: Save processed data
joblib.dump(
    (X_train, X_test, y_train, y_test),
    "models/processed_data.pkl"
)

joblib.dump(encoders, "models/encoders.pkl")
joblib.dump(target_encoder, "models/target_encoder.pkl")

print("Data preprocessing completed successfully!")
print("Training samples:", len(X_train))
print("Testing samples:", len(X_test))
print("Number of features:", X_train.shape[1])