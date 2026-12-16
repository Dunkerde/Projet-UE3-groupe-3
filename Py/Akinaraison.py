def persos_compatibles(perso, reponses_joueur):
    """
    Retourne une liste de personnages compatibles avec les réponses du joueur.

    Args:
        perso (list): Liste de personnages.
        reponses_joueur (dict): Dictionnaire contenant les réponses du joueur.

    Returns:
        list: Liste de personnages compatibles.
    """
    compatibles = []
    for personnage in perso:
        compatible = True
        for question, reponse in reponses_joueur.items():
            if personnage.get(question) != reponse:
                compatible = False
                break
        if compatible:
            compatibles.append(personnage)
    return compatibles