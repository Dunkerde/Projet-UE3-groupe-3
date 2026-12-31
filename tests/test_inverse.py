import routes_inverse
from App import app


def test_reponse_perso(monkeypatch):
    monkeypatch.setattr(routes_inverse, "choisir_perso", lambda persos: persos[2])
    client = app.test_client()
    client.post("/api/reverse/start")
    reponse = client.post("/api/reverse/ask", json={"question_id": 2})
    assert reponse.status_code == 200
    assert reponse.get_json() == {"reponse": "oui", "nb_questions": 1}


def test_partie_complete(monkeypatch):
    monkeypatch.setattr(routes_inverse, "choisir_perso", lambda persos: persos[2])
    client = app.test_client()
    client.post("/api/reverse/start")
    client.post("/api/reverse/ask", json={"question_id": 1})
    rate = client.post("/api/reverse/guess", json={"personnage_id": 7})
    assert rate.get_json() == {"gagne": False}
    bravo = client.post("/api/reverse/guess", json={"personnage_id": 9})
    assert bravo.get_json() == {"gagne": True, "nb_questions": 1}
    apres = client.post("/api/reverse/ask", json={"question_id": 1})
    assert apres.status_code == 404


def test_secret(monkeypatch):
    monkeypatch.setattr(routes_inverse, "choisir_perso", lambda persos: persos[2])
    client = app.test_client()
    debut = client.post("/api/reverse/start")
    question = client.post("/api/reverse/ask", json={"question_id": 1})
    assert "Ghost" not in debut.get_data(as_text=True)
    assert "Ghost" not in question.get_data(as_text=True)
