
from flask import Flask, render_template, request, jsonify
from dotenv import load_dotenv
import requests
import os

# Load environment variables
load_dotenv()

app = Flask(__name__)

API_KEY = os.getenv("OPENWEATHER_API_KEY")


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/weather")
def get_weather():

    city = request.args.get("city", "").strip()

    if not city:
        return jsonify({"message": "Please enter a city name."}), 400

    if not API_KEY:
        return jsonify({"message": "Weather API key is not configured."}), 500

    try:
        url = "https://api.openweathermap.org/data/2.5/weather"

        params = {
            "q": city,
            "appid": API_KEY,
            "units": "metric"
        }

        response = requests.get(url, params=params, timeout=10)

        data = response.json()

        if response.status_code != 200:
            return jsonify({
                "message": data.get("message", "Unable to fetch weather data.")
            }), response.status_code

        return jsonify(data)

    except requests.exceptions.Timeout:
        return jsonify({"message": "Weather service timed out. Try again."}), 504

    except requests.exceptions.RequestException:
        return jsonify({"message": "Unable to connect to weather service."}), 502


if __name__ == "__main__":
    app.run(debug=True)
