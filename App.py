from flask import  Flask, abort, config, jsonify, render_template, request
import requests
import sqlite3
import os
from config import Config
from routes_crud import bp as crud_bp
app.register_blueprint(crud_bp)


app = Flask(__name__)
app.config.from_object(Config)


@app.route("/")
def accueil():
    return render_template("main.html")


if __name__ == "__main__":
    app.run(debug=True)