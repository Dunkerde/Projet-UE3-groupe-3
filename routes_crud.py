from flask import Blueprint, jsonify, request 
from db import get_connexion 
bp = Blueprint("crud", __name__) 
@bp.get("/api/characters")       
def lister_persos():
    conn = get_connexion() 
    cursor = conn.cursor() 
    cursor.execute("SELECT * FROM characters") 
    characters = cursor.fetchall() 
    cursor.close() 
    conn.close() 
    return jsonify(characters)