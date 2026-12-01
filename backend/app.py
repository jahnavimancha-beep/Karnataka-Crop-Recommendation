
from flask import Flask, request, jsonify
from flask_cors import CORS
from prediction import predict_crops

app = Flask(__name__)
CORS(app, resources={
    r"/predict": {
        "origins": "http://127.0.0.1:5500"
    }
})

# All features required by the trained model
REQUIRED_FIELDS = [
    "n",
    "p",
    "k",
    "temperature",
    "humidity",
    "ph",
    "rainfall",
    "soil_type",
    "season",
    "district",
    "region"
]


@app.route("/predict", methods=["POST"])
def predict():

    try:
        data = request.get_json()

        if not isinstance(data, dict):
            return jsonify({
                "error": "Invalid request. JSON data is required."
            }), 400

        # Check for missing fields
        missing_fields = [
            field for field in REQUIRED_FIELDS
            if field not in data or data[field] in (None, "")
        ]

        if missing_fields:
            return jsonify({
                "error": "Missing required fields",
                "fields": missing_fields
            }), 400

        # Convert numerical inputs
        numerical_fields = [
            "n", "p", "k", "temperature",
            "humidity", "ph", "rainfall"
        ]

        for field in numerical_fields:
            try:
                data[field] = float(data[field])
            except (ValueError, TypeError):
                return jsonify({
                    "error": f"{field} must be a valid number."
                }), 400

        # Get recommendations from the trained model
        recommendations = predict_crops(data)

        return jsonify({
            "success": True,
            "recommendations": recommendations
        }), 200

    except ValueError as error:
        return jsonify({
            "error": str(error)
        }), 400

    except Exception:
        app.logger.exception("Prediction failed")

        return jsonify({
            "error": "An internal error occurred while generating recommendations."
        }), 500


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=False)
