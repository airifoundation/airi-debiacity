"""
AIRI De-BiaCity - Optional Python Backend
This is an OPTIONAL enhancement - the tool works perfectly without it.
Use this if you want to add advanced features like ML-based analysis.

FREE DEPLOYMENT OPTIONS:
- Hugging Face Spaces (recommended)
- PythonAnywhere free tier
- Replit
- Google Cloud Run free tier
"""

from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import os
import re
from collections import Counter

app = Flask(__name__, static_folder='.')
CORS(app)  # Enable CORS for frontend communication

# Serve the frontend
@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory('.', path)

# API endpoint for advanced analysis (optional enhancement)
@app.route('/api/analyze', methods=['POST'])
def analyze_text():
    """
    Optional API endpoint for server-side analysis.
    The frontend works perfectly without this.
    This is here for future enhancements like ML-based sentiment analysis.
    """
    try:
        data = request.json
        text = data.get('text', '')
        
        if not text:
            return jsonify({'error': 'No text provided'}), 400
        
        # Basic server-side analysis (can be enhanced)
        word_count = len(text.split())
        sentence_count = len(re.split(r'[.!?]+', text))
        avg_word_length = sum(len(word) for word in text.split()) / max(word_count, 1)
        
        # Could add here:
        # - Machine learning sentiment analysis
        # - Advanced NLP features
        # - Database logging (with user consent)
        # - Comparative analysis across documents
        
        return jsonify({
            'status': 'success',
            'stats': {
                'word_count': word_count,
                'sentence_count': sentence_count,
                'avg_word_length': round(avg_word_length, 2)
            },
            'message': 'Server-side analysis complete'
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Health check endpoint
@app.route('/health')
def health():
    return jsonify({'status': 'healthy', 'message': 'AIRI De-BiaCity backend is running'})

# API info endpoint
@app.route('/api/info')
def api_info():
    return jsonify({
        'name': 'AIRI De-BiaCity API',
        'version': '1.0.0',
        'description': 'Optional backend for advanced bias analysis',
        'endpoints': {
            '/': 'Frontend application',
            '/api/analyze': 'Text analysis endpoint (POST)',
            '/api/info': 'API information',
            '/health': 'Health check'
        }
    })

if __name__ == '__main__':
    # For local development
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
