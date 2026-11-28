import pandas as pd
from pathlib import Path

# Step 1: Define dataset paths
BASE_DIR = Path(__file__).resolve().parent

EXCEL_PATH = BASE_DIR / "dataset" / "karnataka_crop_dataset_v2_cleaned.xlsx"
CSV_PATH = BASE_DIR / "dataset" / "karnataka_crop_data.csv"

# Step 2: Load Excel dataset
df = pd.read_excel(EXCEL_PATH)

print("Excel dataset loaded successfully!")

# Step 3: Convert Excel into CSV
df.to_csv(CSV_PATH, index=False)

print("Excel converted into CSV successfully!")

# Step 4: Display first five rows
print("\n========== FIRST FIVE ROWS ==========")
print(df.head())

# Step 5: Dataset shape
print("\n========== DATASET SHAPE ==========")
print("Total Rows:", df.shape[0])
print("Total Columns:", df.shape[1])

# Step 6: Column names
print("\n========== COLUMN NAMES ==========")
print(df.columns.tolist())

# Step 7: Data types
print("\n========== DATA TYPES ==========")
print(df.dtypes)

# Step 8: Missing values
print("\n========== MISSING VALUES ==========")
print(df.isnull().sum())

# Step 9: Duplicate records
print("\n========== DUPLICATE RECORDS ==========")
print("Duplicates:", df.duplicated().sum())

# Step 10: Statistical summary
print("\n========== STATISTICAL SUMMARY ==========")
print(df.describe(include="all"))

# Step 11: Unique values
print("\n========== UNIQUE VALUES ==========")
print(df.nunique())

# Step 12: Crop distribution
print("\n========== CROP DISTRIBUTION ==========")
print(df["label"].value_counts())

# Step 13: Soil types
print("\n========== SOIL TYPES ==========")
print(df["soil_type"].value_counts())

# Step 14: Seasons
print("\n========== SEASONS ==========")
print(df["season"].value_counts())

# Step 15: Districts
print("\n========== DISTRICTS ==========")
print(df["district"].unique())

# Step 16: Numerical ranges
print("\n========== NUMERICAL RANGES ==========")
print(df.describe().loc[["min", "max", "mean"]])

print("\nDataset inspection completed successfully!")