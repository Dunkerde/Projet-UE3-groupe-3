import os
import secrets


class Config:
    SECRET_KEY = os.environ.get("SECRET_KEY") or secrets.token_hex(32)
    DATABASE = os.path.join(
        os.path.abspath(os.path.dirname(__file__)),
        "instance",
        "database.sqlite"
    )
