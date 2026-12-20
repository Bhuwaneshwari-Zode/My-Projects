# 🌤️ SkyCast – Weather Application

SkyCast is a responsive weather application that provides real-time weather information for cities around the world.

## Features

- Search weather by city name.
- Display current temperature and feels-like temperature.
- Show weather conditions and icons.
- Display humidity and wind speed.
- Show atmospheric pressure and visibility.
- Handle invalid city names and API errors.
- Responsive user interface.
- Secure API key handling using environment variables.

## Technologies Used

**Frontend:**
- HTML5
- CSS3
- JavaScript

**Backend:**
- Python
- Flask
- REST API

**Weather Data:**
- OpenWeatherMap API

## Project Structure

```text
SkyCast-Weather-App/
│
├── static/
│   ├── style.css
│   └── script.js
│
├── templates/
│   └── index.html
│
├── app.py
├── .env
├── .gitignore
├── requirements.txt
└── README.md
```

## Installation and Setup

1. Clone this repository.
2. Install Python dependencies:

   `pip install -r requirements.txt`

3. Create a `.env` file in the project root.
4. Add your own OpenWeatherMap API key:

   `OPENWEATHER_API_KEY=your_api_key`

5. Run the Flask application:

   `python app.py`

6. Open `http://127.0.0.1:5000` in your browser.

## Author

Bhuwaneshwari Zode