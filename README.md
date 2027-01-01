# Akinator FPS — Projet UE3 (groupe 3)

![CI](https://github.com/Dunkerde/Projet-UE3-groupe-3/actions/workflows/ci.yml/badge.svg)

> Dernière mise à jour : **01/01/2027**

## Présentation du projet

Un jeu web inspiré d'Akinator, autour de personnages de jeux de tir : **Apex Legends**, **Valorant**, **Rainbow Six Siege** et **Call of Duty** (20 personnages au total).

Le jeu propose deux modes :

| Mode | Page | Principe |
|---|---|---|
| **Mode Akinator** | `/jeu` | Le joueur pense à un personnage. Le site pose des questions (**oui**, **non** ou **je ne sais pas**) et essaie de le deviner. |
| **Mode inverse** | `/defi` | Le site tire un personnage secret. Le joueur pose des questions, élimine des personnages et propose une réponse. |

En mode Akinator, l'algorithme choisit à chaque tour la question qui coupe le mieux en deux les personnages restants, puis élimine ceux qui ne correspondent plus à la réponse. Il propose un personnage quand il n'en reste qu'un, ou quand le nombre maximum de questions est atteint.

| Partie | Technologies |
|---|---|
| Back-end | Python 3, Flask (blueprints), gunicorn |
| Front-end | HTML, CSS, JavaScript (`fetch`) |
| Base de données | MySQL |
| Déploiement | Docker, Docker Compose |
| Sécurité / qualité | GitHub Actions : Gitleaks, Flake8, Bandit, pip-audit, pytest, Trivy, Syft & Grype, ZAP |

## Feuille de route : V1 puis V2

Nous avançons en deux temps : d'abord une version **qui fonctionne de bout en bout**, puis une version enrichie avec de nouvelles options.

### V1 — un jeu complet qui marche

1. **Premier objectif** : une partie complète du mode Akinator avec 5 personnages et 5 questions.
2. **V1 complète** :
   - les deux modes de jeu (Akinator et inverse) ;
   - les 20 personnages, avec leurs images ;
   - l'API CRUD des personnages et des questions ;
   - l'application lancée avec Docker Compose (Flask + MySQL) ;
   - la CI DevSecOps verte sur `main`.

### V2 — plus d'options

Une fois la V1 fusionnée sur `main` :

- un espace d'administration ;
- des statistiques de parties ;
- l'ajout de nouveaux personnages ;
- la publication de l'image sur Docker Hub (facultatif).

## Équipe — qui fait quoi

| Membre | Pseudo GitHub | Rôle | Tâches principales | Branche |
|---|---|---|---|---|
| Shaine | `Waz` | Personne 1 — Algo et routes du jeu | Algorithme de recherche, routes du mode Akinator, `App.py`, tests de l'algo | `feature/back-algo` |
| Alexis | `Fantome` | Personne 2 — Base de données et Docker | Base MySQL, `db.py`, API CRUD, Dockerfile et Docker Compose | `feature/bdd-docker` |
| Ulysse Sonnet | `Dunkerde` | Personne 3 — Front, CI/CD et README | Pages HTML, CSS, JavaScript, pipeline CI/CD, README | `feature/front-js` |
| Ali | `aliguardia` | Personne 4 — Mode inverse | Routes du mode inverse et leurs tests, images et descriptions des 20 personnages | `feature/mode-inverse` |

## Avancement au 01/01/2027

Une tâche est « Fait » quand elle est fusionnée sur `Dev`.

### Phase 1 — Mise en route

| Tâche | Qui | Statut |
|---|---|---|
| Nettoyage du dépôt | Ulysse | ✅ Fait |
| Configuration MySQL (`config.py`, `requirements.txt`) | Alexis | 🚧 En cours, sur `feature/bdd-docker` |
| Page d'accueil et routes `/`, `/jeu` et `/defi` | Ulysse, Shaine | ✅ Fait |
| CI étape 1 : Gitleaks, Flake8, Bandit, pip-audit | Ulysse | ✅ Fait |
| Algorithme : filtrage des personnages | Shaine | 🚧 En cours, sur `feature/back-algo` |
| Images et descriptions des 20 personnages | Ali | 🚧 En cours : les 20 images et les 20 descriptions sont prêtes, les descriptions restent à ajouter à la base |

### Phase 2 — Première partie jouable

| Tâche | Qui | Statut |
|---|---|---|
| Base MySQL et `db.py` | Alexis | 🚧 En cours, sur `feature/bdd-docker` |
| Routes `/api/game/start` et `/api/game/answer` | Shaine | ⏳ À faire |
| Page `jeu.html` et JavaScript du mode Akinator | Ulysse | ✅ Fait, avec de fausses réponses en attendant l'API |
| Brancher `jeu.html` sur l'API | Ulysse | ⏳ À faire, attend les routes du jeu |

### Phase 3 — V1 complète

| Tâche | Qui | Statut |
|---|---|---|
| Docker Compose complet (Flask + MySQL) | Alexis | 🚧 En cours : Flask est prêt, MySQL à ajouter |
| Routes CRUD et leurs tests | Alexis | 🚧 En cours, sur `feature/bdd-docker` |
| Routes du mode inverse et leurs tests | Ulysse, Ali | 🚧 En cours : les 4 routes et leurs 3 tests sont faits avec 3 personnages, la base est à brancher |
| Page `defi.html` et JavaScript du mode inverse | Ulysse | ✅ Fait |
| Brancher `defi.html` sur l'API | Ulysse | 🚧 En cours : les 4 routes du mode inverse sont branchées, les listes de questions et de personnages attendent le CRUD |
| CI étape 2 : Trivy, Syft & Grype, ZAP | Ulysse | ✅ Fait |
| CSS des pages | Ulysse | ✅ Fait |

## Prochaines étapes

Le chemin critique passe par la phase 2 : chaque tâche débloque la suivante.

| Ordre | Étape | Qui | Débloque | Échéance |
|---|---|---|---|---|
| 1 | Livrer `db.py` et la base MySQL | Alexis | Shaine | À définir avec le groupe |
| 2 | Écrire les routes du mode Akinator | Shaine | Ulysse | À définir avec le groupe |
| 3 | Brancher `jeu.html` sur l'API | Ulysse | Partie jouable | À définir avec le groupe |
| 4 | Jouer une partie complète sur `Dev` | Tous | Phase 3 | À définir avec le groupe |
| Après l'étape 1 | Brancher le mode inverse sur la base | Ulysse, Ali | Mode inverse avec les 20 personnages | À définir avec le groupe |
| En parallèle | Ajouter les descriptions des personnages à la base | Ali | Alexis, Ulysse | À définir avec le groupe |

## Organisation et vérifications

### Branches

```
feature/*  ──►  Dev  ──►  main
```

- Chaque membre travaille sur sa propre branche `feature/...`.
- Une étape terminée = une Pull Request vers `Dev`.
- Une tâche compte comme livrée quand sa PR est **fusionnée sur `Dev`**, pas seulement poussée.
- Une fois une PR fusionnée, on prévient sur Discord les membres qu'elle débloque.
- `main` ne reçoit que la V1 complète, testée par tout le groupe.
- `main` et `Dev` sont protégées.

### Vérifications avant chaque fusion

| Vérification | Comment | Qui |
|---|---|---|
| Relecture du code | La PR est relue et approuvée par un autre membre | Un membre autre que l'auteur |
| Test en local avant la PR | `flake8 .`, `bandit -r . -ll` et `python -m pytest tests` | L'auteur de la PR |
| Aucun secret dans le code | Gitleaks, sur tout l'historique Git | CI automatique |
| Style Python | Flake8 (lignes de 120 caractères maximum) | CI automatique |
| Failles dans le code | Bandit | CI automatique |
| Failles dans les dépendances | pip-audit | CI automatique |
| Tests du mode inverse, puis de l'algorithme | pytest | CI automatique |
| Failles de l'image Docker | Trivy, Syft & Grype | CI automatique |
| Analyse de l'application en marche | ZAP | CI automatique |

Une Pull Request n'est fusionnée que si **la CI est verte** et **un autre membre l'a validée**.

## Architecture

L'application est découpée en trois couches qui tournent dans Docker :

```
Navigateur (HTML, CSS, JavaScript)
        │  fetch, JSON
        ▼
Flask (App.py + blueprints)  ──►  MySQL
        │
        ├── routes_jeu.py      mode Akinator
        ├── routes_inverse.py  mode inverse
        └── routes_crud.py     CRUD des personnages et des questions
```

- **Front** : trois pages HTML (`main.html`, `jeu.html`, `defi.html`) qui chargent un seul fichier JavaScript. Toutes les données passent par l'API en JSON.
- **Back** : Flask sert les pages et l'API. Chaque groupe de routes est rangé dans son propre blueprint pour que chacun travaille dans son fichier.
- **Base de données** : MySQL, initialisée par `sql/init.sql`. Les identifiants sont lus depuis un fichier `.env`, jamais écrits dans le code.

### Arborescence prévue

```
Projet-UE3-groupe-3/
├── App.py                 # point d'entrée, branche les routes            (Shaine)
├── akinator.py            # algorithme du mode Akinator                     (Shaine)
├── routes_jeu.py          # routes du mode Akinator                         (Shaine)
├── routes_inverse.py      # routes du mode inverse                          (Ulysse, Ali)
├── config.py              # lit le .env                                     (Alexis)
├── db.py                  # connexion MySQL                                 (Alexis)
├── routes_crud.py         # CRUD des personnages et des questions           (Alexis)
├── sql/init.sql           # tables, personnages, questions, réponses        (Alexis)
├── templates/             # main.html, jeu.html, defi.html                  (Ulysse)
├── static/                # css/, js/app.js, img/                           (Ulysse)
├── tests/                 # test_akinator.py, test_inverse.py, test_crud.py
├── .github/workflows/ci.yml                                                 (Ulysse)
├── Dockerfile, docker-compose.yml, .env.example                             (Alexis)
├── requirements.txt, requirements-dev.txt
└── README.md                                                                (Ulysse)
```

## Fonctionnement

Le cœur du jeu est une table qui donne la réponse de chaque personnage à chaque question :

| Personnage | Est-ce une femme ? | Utilise un arc ? | Porte un masque ? |
|---|---|---|---|
| Wraith | oui | non | non |
| Jett | oui | non | non |
| Sova | non | oui | non |
| Ghost | non | non | oui |

**Mode Akinator**

1. Parmi les questions pas encore posées, le serveur choisit celle dont les « oui » et les « non » sont le plus proches de 50/50.
2. Le joueur répond **oui**, **non** ou **je ne sais pas**.
3. Le serveur garde les personnages qui ont la même réponse. « Je ne sais pas » n'élimine personne.
4. Il recommence jusqu'à ce qu'il ne reste qu'un personnage, ou que le nombre maximum de questions soit atteint. Il propose alors sa réponse.

**Mode inverse** : la même table, lue dans l'autre sens. Le serveur tire un personnage secret au hasard et, pour chaque question du joueur, lit la case correspondante.

Les questions portent sur les caractéristiques des personnages (apparence, équipement, capacités), jamais sur leur jeu d'origine.

**Partie en cours** : la session Flask ne contient qu'un identifiant de partie. Les personnages restants et le personnage secret restent côté serveur, pour que le joueur ne puisse pas les lire dans son cookie.

## Utilisation de l'API

Toutes les routes échangent du JSON. Une erreur renvoie toujours `{"erreur": "message"}` avec le code **400** (donnée invalide) ou **404** (introuvable).

### Mode Akinator

| Route | Le front envoie | Le serveur répond |
|---|---|---|
| `POST /api/game/start` | rien | `{"question": {"id": 3, "texte": "Est-ce une femme ?"}, "numero": 1}` |
| `POST /api/game/answer` | `{"question_id": 3, "reponse": "oui"}` (`oui`, `non` ou `?`) | la question suivante, ou `{"proposition": {"id": 7, "nom": "Jett", "jeu": "Valorant", "image": "img/jett.png"}}`, ou `{"perdu": true}` |

### Mode inverse

| Route | Le front envoie | Le serveur répond |
|---|---|---|
| `POST /api/reverse/start` | rien | `{"ok": true}` (le personnage secret reste côté serveur) |
| `POST /api/reverse/ask` | `{"question_id": 3}` | `{"reponse": "oui", "nb_questions": 4}` |
| `POST /api/reverse/guess` | `{"personnage_id": 7}` | `{"gagne": true, "nb_questions": 5}` ou `{"gagne": false}` |
| `POST /api/reverse/giveup` | rien | `{"personnage": {"id": 7, "nom": "Jett", ...}}` |

### CRUD

Les mêmes routes existent pour `/api/questions`, avec `{"id", "texte"}`.

| Route | Le front envoie | Le serveur répond |
|---|---|---|
| `GET /api/characters` | rien | `[{"id": 7, "nom": "Jett", "jeu": "Valorant", "role": "Duelliste", "image": "img/jett.png"}, ...]` |
| `GET /api/characters/7` | rien | le personnage et ses réponses : `"reponses": {"3": "oui", "4": "non"}` |
| `POST /api/characters` | le personnage complet avec ses `reponses` | **201** et le personnage créé |
| `PUT /api/characters/7` | le personnage complet avec ses `reponses` | **200** et le personnage modifié |
| `PATCH /api/characters/7` | seulement les champs à changer, ex. `{"image": "img/jett2.png"}` | **200** et le personnage modifié |
| `DELETE /api/characters/7` | rien | **204**, sans contenu |

## Installation et lancement

Prérequis : Git, Docker et Docker Compose.

```bash
git clone https://github.com/Dunkerde/Projet-UE3-groupe-3.git
cd Projet-UE3-groupe-3
cp .env.example .env          # puis remplacer les valeurs factices
docker compose up --build
```

Le site est ensuite accessible sur <http://localhost:5000>.

Pour développer sans Docker (base MySQL à lancer à part) :

```bash
python -m venv venv
venv\Scripts\activate         # Windows ; source venv/bin/activate sous Linux et macOS
pip install -r requirements.txt -r requirements-dev.txt
flask --app App run
```

## Déploiement

- L'application tourne dans deux conteneurs lancés par Docker Compose : **web** (Flask servi par gunicorn, port 5000) et **MySQL**.
- gunicorn est lancé avec `--workers 1`, pour que les parties en cours, gardées en mémoire, soient partagées entre toutes les requêtes.
- Les secrets (mot de passe MySQL, `SECRET_KEY`) sont dans `.env`, qui n'est jamais commité. Seul `.env.example`, avec des valeurs factices, est dans Git.
- En option, la CI publie l'image sur Docker Hub à chaque mise à jour de `main` (étape 3).

## Contrôles automatisés (CI/CD)

La pipeline est dans `.github/workflows/ci.yml`. Elle se lance à chaque push et à chaque Pull Request sur `Dev` et `main`.

| Job | Outil | Ce qu'il vérifie | Bloque la PR |
|---|---|---|---|
| Secrets | Gitleaks | aucun mot de passe ni clé dans tout l'historique Git | oui |
| Style | Flake8 | conformité du code Python (PEP 8, 120 caractères) | oui |
| SAST | Bandit | failles dans le code Python (SQL en f-string, `debug=True`…) | oui |
| SCA | pip-audit | failles connues dans les dépendances | oui |
| Tests | pytest | tous les tests du dossier `tests/` : mode inverse pour l'instant, algorithme et CRUD ensuite | oui |
| Image | Trivy, Syft & Grype | failles de l'image Docker, inventaire (SBOM) | oui, dès qu'une faille élevée ou critique a un correctif |
| DAST | ZAP | visite les trois pages pendant que l'application tourne et signale les protections manquantes | non, produit un rapport |
| CD | Docker Hub | publie l'image (facultatif, `main` seulement) | — |

Le job Image ne tourne que si les contrôles du code sont verts, et le job DAST seulement si le job Image est vert. Le SBOM (`inventaire-akinator.spdx.json`) et le rapport ZAP (`rapport-site`) sont téléchargeables dans les artefacts de chaque run.

## Risques de sécurité

| Risque | Ce que nous faisons |
|---|---|
| Fuite de mots de passe ou de clés | Secrets dans `.env` (ignoré par Git), Gitleaks sur tout l'historique |
| Injection SQL | Requêtes toujours paramétrées (`%s`), jamais en f-string ; Bandit le vérifie |
| Triche en lisant le cookie de session | La session ne contient qu'un identifiant de partie ; le personnage secret reste côté serveur et n'est jamais envoyé avant la fin |
| Injection de code dans la page (XSS) | Le JavaScript affiche les textes avec `textContent`, jamais `innerHTML` ; l'en-tête `Content-Security-Policy` n'autorise que les scripts du site |
| Site affiché dans le cadre d'un autre site (clickjacking) | En-têtes `X-Frame-Options: DENY` et `frame-ancestors 'none'` |
| Mode debug activé en production | Pas de `debug=True` en dur ; le mode debug est lu depuis l'environnement |
| Tirage du personnage secret prévisible | `secrets.choice` au lieu de `random.choice` |
| Dépendances ou image vulnérables | pip-audit, Trivy et Grype à chaque PR ; pip est retiré de l'image une fois les paquets installés |
| Actions GitHub modifiées par un tiers | Droits du jeton limités à la lecture ; Trivy, Syft, Grype et ZAP sont épinglés par hash de commit, les autres actions le seront à terme |
| Modification de la base par n'importe qui | Routes CRUD ouvertes en V1 ; la connexion admin est prévue en V2 |

## Vérifier que l'application marche

```bash
docker compose ps                 # les conteneurs web et MySQL doivent être « running »
docker compose logs -f web        # logs de Flask : chaque requête et chaque erreur
docker compose logs db            # logs de MySQL, utiles si la base ne démarre pas
curl http://localhost:5000/       # la page d'accueil doit répondre
curl http://localhost:5000/api/characters   # l'API doit renvoyer la liste des personnages
```

Dans le navigateur, l'onglet **Réseau** des outils de développement montre chaque appel à l'API et sa réponse JSON.

## Problèmes rencontrés

| Problème | Solution |
|---|---|
| La CI échouait sur Flake8 à cause d'espaces en fin de fichier (`W293`, `W292`) | Correction de `App.py` et `config.py`, et `flake8 .` lancé en local avant chaque push |
| Les boutons menaient à `../templates/jeu.html` et donnaient une erreur 404 : Flask ne donne pas accès au dossier `templates/` | Ajout des routes `/jeu` et `/defi` dans `App.py`, et liens vers ces routes |
| Le front dépendait de l'API, qui n'était pas encore prête | La fonction `api()` renvoie de fausses réponses au format prévu ; il n'y a que cette fonction à changer, c'est déjà fait pour le mode inverse |
| Avec le bouton Rejouer, les clics risquaient d'être branchés plusieurs fois et d'envoyer plusieurs réponses | Les boutons sont branchés une seule fois au chargement, à part de `initJeu()` |
| Trivy a trouvé 5 failles élevées dans l'image Docker, toutes dans des copies de paquets fournies avec pip | pip ne sert qu'à construire l'image : le `Dockerfile` le désinstalle après l'installation des paquets |
| Le premier rapport ZAP signalait 2 alertes moyennes : pas de `Content-Security-Policy` ni de protection contre le clickjacking | Trois en-têtes de sécurité ajoutés à chaque réponse dans `App.py` ; il ne reste que des alertes faibles |

## Améliorations possibles

- Les options prévues pour la V2 : espace d'administration, statistiques de parties, ajout de personnages depuis le mode inverse.
- Plus de personnages et de jeux.
- Épingler aussi les dernières actions GitHub (`checkout`, `setup-python`, `gitleaks-action`) par hash de commit plutôt que par tag.
- Garder les parties en cours dans la base ou dans Redis, pour ne pas les perdre au redémarrage et pouvoir lancer plusieurs workers.

## Sources des images

Les images des personnages viennent des sites officiels. Elles restent la propriété de leurs studios et sont utilisées ici dans un cadre scolaire, sans but commercial. Elles ont été recadrées en 400 × 400 pixels.

| Jeu | Personnages | Source |
|---|---|---|
| Valorant (Riot Games) | Jett, Sage, Phoenix, Sova, Viper | [Agents](https://playvalorant.com/fr-fr/agents/) |
| Apex Legends (Electronic Arts) | Wraith, Pathfinder, Lifeline, Caustic, Octane | [Personnages](https://www.ea.com/games/apex-legends/apex-legends/characters-hub) |
| Rainbow Six Siege (Ubisoft) | Ash, Twitch, Doc, Jäger, Caveira | [Ash](https://www.ubisoft.com/en-us/game/rainbow-six/siege/game-info/operators/ash), [Twitch](https://www.ubisoft.com/en-us/game/rainbow-six/siege/game-info/operators/twitch), [Doc](https://www.ubisoft.com/en-us/game/rainbow-six/siege/game-info/operators/doc), [Jäger](https://www.ubisoft.com/en-us/game/rainbow-six/siege/game-info/operators/jager), [Caveira](https://www.ubisoft.com/en-us/game/rainbow-six/siege/game-info/operators/caveira) |
| Call of Duty (Activision) | Price, Soap, Gaz | [Modern Warfare II](https://www.callofduty.com/modernwarfare2/home) |
| Call of Duty (Activision) | Ghost | [Blog Activision, février 2020](https://blog.activision.com/content/atvi/activision/atvi-touchui/web/en_ca/blog/call-of-duty/2020-02/Ghost-joins-the-Coalition-Operators-of-Call-of-Duty-Modern-Warfare) |
| Call of Duty (Activision) | Farah | [Blog Activision, septembre 2020](https://blog.activision.com/call-of-duty/2020-09/Modern-Warfare-Campaign-hero-Farah-and-series-veteran-Nikolai-arrive-in-the-Season-Six-Battle-Pass) |

## Usage de l'IA

Les consignes autorisent l'IA uniquement pour le CSS.

Nous avons utilisé l'IA pour le CSS et pour l'aide à l'écriture de ce README.
