import secrets

from flask import Blueprint, jsonify, request, session

bp = Blueprint("inverse", __name__)

PERSOS = [
    {"id": 7, "nom": "Jett", "jeu": "Valorant", "image": "img/jett.png", "reponses": {1: "oui", 2: "non", 3: "oui"}},
    {"id": 8, "nom": "Sage", "jeu": "Valorant", "image": "img/sage.png", "reponses": {1: "oui", 2: "non", 3: "oui"}},
    {"id": 9, "nom": "Ghost", "jeu": "Call of Duty", "image": "img/ghost.png",
     "reponses": {1: "non", 2: "oui", 3: "non"}}
]


PARTIES_INVERSE = {}


def choisir_perso(persos):
    return secrets.choice(persos)


@bp.post("/api/reverse/start")
def reverse_start():
    id_parties = secrets.token_hex(16)
    PARTIES_INVERSE[id_parties] = {"secret": choisir_perso(PERSOS), "nb_questions": 0}
    session["partie_inverse"] = id_parties
    return jsonify({"ok": True})


@bp.post("/api/reverse/ask")
def reverse_ask():
    partie = PARTIES_INVERSE.get(session.get("partie_inverse"))
    if partie is None:
        return jsonify({"erreur": "Aucune partie en cours"}), 404
    donnees = request.get_json(silent=True) or {}
    reponse = partie["secret"]["reponses"].get(donnees.get("question_id"))
    if reponse is None:
        return jsonify({"erreur": "Question inconnue"}), 400
    partie["nb_questions"] += 1
    return jsonify({"reponse": reponse, "nb_questions": partie["nb_questions"]})


@bp.post("/api/reverse/giveup")
def reverse_giveup():
    partie = PARTIES_INVERSE.get(session.get("partie_inverse"))
    if partie is None:
        return jsonify({"erreur": "Aucune partie en cours"}), 404
    del PARTIES_INVERSE[session["partie_inverse"]]
    return jsonify({"personnage": partie["secret"]})


@bp.post("/api/reverse/guess")
def reverse_guess():
    partie = PARTIES_INVERSE.get(session.get("partie_inverse"))
    if partie is None:
        return jsonify({"erreur": "Aucune partie en cours"}), 404
    donnees = request.get_json(silent=True) or {}
    id_perso = donnees.get("personnage_id")
    if id_perso not in [perso["id"] for perso in PERSOS]:
        return jsonify({"erreur": "Personnage inconnu"}), 400
    if id_perso != partie["secret"]["id"]:
        return jsonify({"gagne": False})
    del PARTIES_INVERSE[session["partie_inverse"]]
    return jsonify({"gagne": True, "nb_questions": partie["nb_questions"]})
