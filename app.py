from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/analyze", methods=["POST"])
def analyze():
    text = request.json["text"].lower()

    danger_words = ["help", "danger", "don't come", "leave me", "panic"]
    score = sum(1 for w in danger_words if w in text)

    if score >= 2:
        risk = "HIGH"
    elif score == 1:
        risk = "MEDIUM"
    else:
        risk = "LOW"

    return jsonify({"risk": risk})

app.run(debug=True)