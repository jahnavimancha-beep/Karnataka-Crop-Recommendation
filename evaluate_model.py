import joblib
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix,
    ConfusionMatrixDisplay
)
import matplotlib.pyplot as plt

# Load test data
X_train, X_test, y_train, y_test = joblib.load(
    "models/processed_data.pkl"
)

# Load trained model and target encoder
model = joblib.load("models/crop_recommendation_model.pkl")
target_encoder = joblib.load("models/target_encoder.pkl")

# Make predictions
y_pred = model.predict(X_test)

# Calculate accuracy
accuracy = accuracy_score(y_test, y_pred)

print("MODEL EVALUATION")
print("----------------")
print("Accuracy:", round(accuracy * 100, 2), "%")

# Display report using actual crop names
print("\nClassification Report:\n")

print(classification_report(
    y_test,
    y_pred,
    labels=range(len(target_encoder.classes_)),
    target_names=target_encoder.classes_,
    zero_division=0
))

# Generate confusion matrix
cm = confusion_matrix(
    y_test,
    y_pred,
    labels=range(len(target_encoder.classes_))
)

display = ConfusionMatrixDisplay(
    confusion_matrix=cm,
    display_labels=target_encoder.classes_
)

fig, ax = plt.subplots(figsize=(18, 18))
display.plot(
    ax=ax,
    xticks_rotation=90,
    cmap="Blues",
    colorbar=False
)

plt.title("Crop Recommendation Model - Confusion Matrix")
plt.tight_layout()

plt.savefig("models/confusion_matrix.png", dpi=300)
plt.show()

print("\nConfusion matrix saved successfully!")
# Find the most commonly confused crop pairs
import numpy as np

np.fill_diagonal(cm, 0)

confused_pairs = []

for i in range(len(target_encoder.classes_)):
    for j in range(len(target_encoder.classes_)):
        if cm[i, j] > 0:
            confused_pairs.append((
                cm[i, j],
                target_encoder.classes_[i],
                target_encoder.classes_[j]
            ))

confused_pairs.sort(reverse=True)

print("\nMOST COMMONLY CONFUSED CROPS")
print("-----------------------------")

for count, actual, predicted in confused_pairs[:10]:
    print(
        f"Actual: {actual} | Predicted: {predicted} | "
        f"Wrong predictions: {count}"
    )
print("\nMOST COMMONLY CONFUSED CROPS")
print("-----------------------------")

for count, actual, predicted in confused_pairs[:10]:
    print(
        f"Actual: {actual} | Predicted: {predicted} | "
        f"Wrong predictions: {count}"
    )