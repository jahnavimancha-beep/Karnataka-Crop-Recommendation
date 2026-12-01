
import csv
from collections import defaultdict

file_path = "Karnataka_crop_dataset_v2_cleaned.csv"

crop_data = defaultdict(lambda: {
    "count": 0,
    "n": [],
    "p": [],
    "k": [],
    "ph": []
})

with open(file_path, "r", encoding="utf-8-sig") as file:
    reader = csv.DictReader(file)

    for row in reader:
        if row["label"].strip().lower() == "rice":
            crop_data[row["district"].strip()]["count"] += 1

            for field in ["n", "p", "k", "ph"]:
                crop_data[row["district"].strip()][field].append(
                    float(row[field])
                )

for district, values in sorted(crop_data.items()):
    print(f"\n{district} - Records: {values['count']}")

    for field in ["n", "p", "k", "ph"]:
        average = sum(values[field]) / len(values[field])
        print(f"{field}: {average:.2f}")
