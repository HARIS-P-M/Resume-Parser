from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
import os
import logging

app = Flask(__name__)

# Set up logging
logging.basicConfig(level=logging.DEBUG)
logger = logging.getLogger(__name__)

# Allow CORS requests from localhost:8080 (React frontend)
CORS(app, resources={r"/chat": {"origins": "http://localhost:8080"}}, supports_credentials=True)

# NVIDIA API setup for DeepSeek
NVIDIA_API_KEY = os.environ.get("NVIDIA_API_KEY", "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")
NVIDIA_API_URL = "https://integrate.api.nvidia.com/v1/chat/completions"  # DeepSeek endpoint

@app.route("/chat", methods=["POST", "OPTIONS"])
def chat():
    if request.method == "OPTIONS":
        # Respond to preflight request
        response = jsonify({})
        response.status_code = 200
        return response

    data = request.get_json()
    message = data.get("message", "")
    if not message:
        logger.error("No message provided in request")
        return jsonify({"error": "No message provided"}), 400

    try:
        # Generate completion using NVIDIA API for DeepSeek
        headers = {
            "Authorization": f"Bearer {NVIDIA_API_KEY}",
            "Content-Type": "application/json",
            "Accept": "application/json"
        }
        
        payload = {
            "model": "deepseek-ai/deepseek-r1",
            "messages": [
                {"role": "system", "content": "You are a helpful AI assistant specialized in resume optimization."},
                {"role": "user", "content": message}
            ],
            "max_tokens": 4096,
            "temperature": 0.6,
            "top_p": 0.7,
            "frequency_penalty": 0,
            "presence_penalty": 0,
            "stream": False
        }

        logger.debug(f"Sending request to NVIDIA API with payload: {payload}")
        response = requests.post(NVIDIA_API_URL, headers=headers, json=payload, timeout=30)
        
        # Check response status
        response.raise_for_status()
        response_data = response.json()
        
        logger.debug(f"Received response: {response_data}")
        
        # Validate response structure
        if "choices" not in response_data or not response_data["choices"]:
            logger.error("Invalid response structure: 'choices' missing or empty")
            return jsonify({"error": "Invalid response from NVIDIA API"}), 500
            
        reply = response_data["choices"][0]["message"]["content"]
        return jsonify({"reply": reply})
        
    except requests.exceptions.HTTPError as http_err:
        logger.error(f"HTTP error occurred: {http_err}")
        return jsonify({"error": f"API request failed: {str(http_err)}"}), 500
    except requests.exceptions.RequestException as req_err:
        logger.error(f"Request error occurred: {req_err}")
        return jsonify({"error": f"Network error: {str(req_err)}"}), 500
    except KeyError as key_err:
        logger.error(f"Response parsing error: {key_err}")
        return jsonify({"error": "Unexpected response format from NVIDIA API"}), 500
    except Exception as e:
        logger.error(f"Unexpected error: {e}")
        return jsonify({"error": f"Internal server error: {str(e)}"}), 500

if __name__ == "__main__":
    app.run(debug=True, port=5001)