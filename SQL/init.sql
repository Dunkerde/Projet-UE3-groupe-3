CREATE TABLE personnages(
    id INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(200) NOT NULL,
    jeu VARCHAR(200) NOT NULL,
    rôle VARCHAR(200) NOT NULL,
    images VARCHAR(200) NOT NULL,
    classe VARCHAR(50) NOT NULL,
    descriptions VARCHAR(200) NOT NULL
)


CREATE TABLE questions(
    id INT PRIMARY KEY AUTO_INCREMENT,
    texte VARCHAR(350) NOT NULL,
)

CREATE TABLE réponses(
    personnage_id INT PRIMARY KEY AUTO_INCREMENT,
    question_id VARCHAR(350) NOT NULL,
    valeur ENUM('oui','non','?'),
    FOREIGN KEY (question_id) REFERENCES questions(id)
)

