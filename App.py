import os

from flask import Flask, render_template

from config import Config
from routes_inverse import bp as inverse_bp

app = Flask(__name__)
app.config.from_object(Config)
app.register_blueprint(inverse_bp)


@app.after_request
def ajouter_entetes(reponse):
    reponse.headers["Content-Security-Policy"] = (
        "default-src 'self'; "
        "img-src 'self' data:; "
        "frame-ancestors 'none'; "
        "form-action 'self'; "
        "base-uri 'self'"
    )
    reponse.headers["X-Frame-Options"] = "DENY"
    reponse.headers["X-Content-Type-Options"] = "nosniff"
    return reponse


@app.route("/")
def accueil():
    return render_template("main.html")


@app.route("/jeu")
def jeu():
    return render_template("jeu.html")


@app.route("/defi")
def defi():
    return render_template("defi.html")


if __name__ == "__main__":
    app.run(debug=os.environ.get("FLASK_DEBUG") == "1")
