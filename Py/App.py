from flask import  Flask, abort, config, jsonify, render_template, request
import requests
import sqlite3
import os
from config import Config

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    return app

app = create_app()

@app.route("/")
def accueil():
    return render_template("main.html")


if __name__ == "__main__":
    app.run(debug=True)