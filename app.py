import urllib.request
import urllib.parse
from flask import Flask, render_template, request, Response

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

import os

if __name__ == '__main__':
    # Em produção, usaremos a variável de ambiente $PORT injetada pelo Cloud Run
    port = int(os.environ.get('PORT', 5000))
    app.run(debug=True, host='0.0.0.0', port=port)
