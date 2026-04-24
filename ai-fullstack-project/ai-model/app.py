from flask import Flask, request, jsonify

app = Flask(__name__)

def predict_disease(age, fever, cough, fatigue):
    age = int(age)
    fever = int(fever)
    cough = int(cough)
    fatigue = int(fatigue)

    # Simple ML-like rule-based logic
    if fever == 1 and cough == 1 and fatigue == 1:
        return "Flu"
    elif fever == 1 and fatigue == 1:
        return "Viral Infection"
    elif cough == 1:
        return "Common Cold"
    elif age > 60 and fatigue == 1:
        return "Weak Immunity"
    else:
        return "Healthy"

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json

    prediction = predict_disease(
        data["age"],
        data["fever"],
        data["cough"],
        data["fatigue"]
    )

    return jsonify({"prediction": prediction})

if __name__ == "__main__":
    app.run(port=8000)