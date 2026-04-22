import urllib.request
import urllib.parse
from flask import Flask, render_template, request, Response

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

if __name__ == '__main__':
    # Roda a aplicação localmente na porta 5000
    app.run(debug=True, port=5000)
