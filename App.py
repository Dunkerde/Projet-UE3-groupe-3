import os

from flask import Flask, render_template

from config import Config

app = Flask(__name__)
app.config.from_object(Config)


@app.route("/")
def accueil():
    return render_template("main.html")


if __name__ == "__main__":
    app.run(debug=os.environ.get("FLASK_DEBUG") == "1")
    