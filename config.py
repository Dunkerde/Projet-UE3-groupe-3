import os 
from dotenv import load_dotenv 
# Hors Docker, lit le fichier .env du dossier. Dans Docker, les variables 
# sont déjà fournies par env_file et cette ligne ne fait rien. 
load_dotenv() 
class Config: 
"""Réglages de l'appli, lus dans les variables d'environnement.""" 
# Clé qui signe la session Flask : obligatoire, jamais écrite ici. 
SECRET_KEY = os.environ["SECRET_KEY"] 
# Connexion MySQL. Dans Docker, l'hôte est le nom du service : "db". 
MYSQL_HOST = os.environ.get("MYSQL_HOST", "db") 
MYSQL_PORT = int(os.environ.get("MYSQL_PORT", "3306")) 
MYSQL_USER = os.environ["MYSQL_USER"] 
MYSQL_PASSWORD = os.environ["MYSQL_PASSWORD"] 
MYSQL_DATABASE = os.environ["MYSQL_DATABASE"]