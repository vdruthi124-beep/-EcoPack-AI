
import pandas as pd
import joblib

model = joblib.load("packaging_model.pkl")
from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)
@app.route("/recommend", methods=["POST"])
def recommend():
    from flask import request

    data = request.get_json()

    input_data = pd.DataFrame([[
        data.get("foodType"),
        data.get("moisture"),
        float(data.get("ph")),
        float(data.get("temperature")),
        float(data.get("duration"))
    ]], columns=[
        "Food", "Moisture", "PH", "Temperature", "Duration"
    ])

    prediction = model.predict(input_data)[0]

    return jsonify({
        "message": "Food details received successfully!",
        "recommended_material": prediction,
        "reason": f"{prediction} was selected using all five input features.",
        "food": data.get("foodType"),
        "moisture": data.get("moisture"),
        "ph": data.get("ph"),
        "temperature": data.get("temperature"),
        "duration": data.get("duration")
    })

    

@app.route("/")
def home():
    return jsonify({
        "message": "Smart Food Packaging API is working!"
    })
@app.route("/material-info")
def material_info():
    return jsonify({
        "materials": [
            {
                "name": "Chitosan",
                "benefits": "Biodegradable and antimicrobial properties",
                "uses": "Suitable for certain fresh food packaging"
            },
            {
                "name": "Alginate",
                "benefits": "Biodegradable and forms protective films",
                "uses": "Used in food coating and packaging"
            },
            {
                "name": "Bagasse",
                "benefits": "Made from sugarcane waste",
                "uses": "Used in food containers"
            },
            {
                "name": "Nanocellulose",
                "benefits": "Renewable and can improve packaging strength",
                "uses": "Used in bio-based packaging films"
            }
        ]
    })
@app.route("/materials")
def materials():
    return jsonify({
        "materials": [
            "Bagasse",
            "Chitosan",
            "Alginate",
            "Nanocellulose"
        ]
    })

import os

if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=int(os.environ.get("PORT", 5000))
    )