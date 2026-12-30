let idQuestion = null

function initAccueil() {
document.getElementById("btn-akinator").addEventListener("click", () => {
    window.location.href = "/jeu"
})
document.getElementById("btn-inverse").addEventListener("click", () => {
    window.location.href = "/defi"
})}


document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  if (page === "accueil") initAccueil();
  if (page === "jeu") {
    brancherBoutonJeu()
    initJeu();}
  if (page === "defi") {
    brancherBoutonDefi()
    initDefi();}
});


function afficherErreur(message){
    const zone = document.getElementById("erreur")
    zone.textContent = message
    zone.hidden = false
}

async function api(methode,url,donnees){
    if (url.startsWith("/api/reverse")){
        const reponse = await fetch(url, {
            method: methode,
            headers: {  "Content-type": "application/json"},
            body: JSON.stringify(donnees)
        })
        const contenu = await reponse.json()
        if (!reponse.ok){
            afficherErreur(contenu.erreur)
            throw new Error(contenu.erreur)
        }
        document.getElementById("erreur").hidden = true
        return contenu
    }
    if (url === "/api/game/start")
        return { question: { id : 3 , texte :"Est-ce une femme ?"}, numero :1}
    if (url === "/api/game/answer" && donnees.question_id === 4)
        return {proposition: { id : 7 , nom : "Jett" , jeu : "Valorant" , image : "img/jett.png"}}
    if (url === "/api/game/answer")
        return { question: { id : 4 , texte :"Est-ce un homme ?"}, numero : 2}
    if (url === "/api/questions")
        return [
            { id : 1 , texte : "Est-ce une femme ?"},
            { id : 2 , texte : "Porte-t-il un masque ?"},
            { id : 3 , texte : "Vient-il de Valorant ?"}
        ]
    if (url === "/api/characters")
        return [
            { id : 7 , nom : "Jett" , jeu : "Valorant" , image : "img/jett.png"},
            { id : 8 , nom : "Sage" , jeu : "Valorant" , image : "img/sage.png"},
            { id : 9 , nom : "Ghost" , jeu : "Call of Duty" , image : "img/ghost.png"}
        ]
    
}

function afficherQuestion(question,numero){
    document.getElementById("question").textContent = question.texte
    document.getElementById("compteur").textContent = numero
    idQuestion = question.id
}

async function initJeu(){
    document.getElementById("zone-question").hidden = false
    document.getElementById("zone-proposition").hidden = true
    document.getElementById("zone-fin").hidden = true
    const donnees = await api("POST","/api/game/start")
    afficherQuestion(donnees.question, donnees.numero)
}

async function envoyerReponse(reponse){
    const donnees = await api("POST","/api/game/answer",{question_id: idQuestion , reponse:reponse})
    if (donnees.proposition){
        afficherProposition(donnees.proposition)
    } else if (donnees.perdu) {
        afficherFin("Tu m'as eu")
    }
    else {
        afficherQuestion(donnees.question, donnees.numero)
    }    
}

function brancherBoutonJeu(){
    document.getElementById("btn-oui").addEventListener("click", () => {envoyerReponse("oui")})
    document.getElementById("btn-non").addEventListener("click", () => {envoyerReponse("non")})
    document.getElementById("btn-jsp").addEventListener("click", () => {envoyerReponse("?")})
    document.getElementById("btn-c-est-lui").addEventListener("click", () => {afficherFin("J'ai trouvé")})
    document.getElementById("btn-pas-lui").addEventListener("click" , () => {afficherFin("Tu m'as eu")})
    document.getElementById("btn-rejouer").addEventListener("click" , () => {initJeu()})
}

function afficherProposition(perso){
    document.getElementById("perso-nom").textContent = perso.nom
    document.getElementById("perso-image").src = "../static/" + perso.image
    document.getElementById("perso-image").alt = perso.nom
    document.getElementById("zone-question").hidden = true
    document.getElementById("zone-proposition").hidden = false
}

function afficherFin(message){
    document.getElementById("message-fin").textContent = message
    if (document.body.dataset.page === "jeu"){
        document.getElementById("zone-question").hidden = true
        document.getElementById("zone-proposition").hidden = true
    } else {
        document.getElementById("zone-jeu").hidden = true
    }
    document.getElementById("zone-fin").hidden = false
}

function creerBoutonQuestion(question) {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.textContent = question.texte;
    bouton.addEventListener("click", () => poserQuestion(question.id, bouton));
    document.getElementById("liste-questions").append(bouton);
}

async function initDefi(){
    document.getElementById("zone-jeu").hidden = false
    document.getElementById("zone-fin").hidden = true
    document.getElementById("compteur").textContent = 0
    document.getElementById("liste-questions").textContent = ""
    document.getElementById("historique").textContent = ""
    document.getElementById("grille-persos").textContent = ""
    document.getElementById("choix-perso").textContent = ""
    await api ("POST" , "/api/reverse/start")
    const questions = await api ("GET" , "/api/questions")
    for (const question of questions){
        creerBoutonQuestion(question)
    }
    const persos = await api ("GET", "/api/characters")
    for (const perso of persos){
        creerCartePerso(perso)
        creerOptionPerso(perso)
    }
}


function creerCartePerso(perso){
    const carte = document.createElement("button")
    carte.type = "button"
    carte.className = "carte-perso"

    const photo = document.createElement("img")
    photo.src = "/static/" + perso.image
    photo.alt = ""

    const titre = document.createElement("span")
    titre.textContent = perso.nom

    carte.append(photo, titre)
    carte.addEventListener("click", () => griserPerso(carte))
    document.getElementById("grille-persos").append(carte)
}

function griserPerso(carte){
    carte.classList.toggle("grise")
}

async function poserQuestion(id,button){
    button.disabled = true 
    const donnees = await api("POST","/api/reverse/ask",{question_id: id})
    document.getElementById("compteur").textContent = donnees.nb_questions
    const ligne = document.createElement("li")
    ligne.textContent = button.textContent + " : " + donnees.reponse
    document.getElementById("historique").append(ligne)
}

function creerOptionPerso(perso){
    const option = document.createElement("option")
    option.value = perso.id
    option.textContent = perso.nom
    document.getElementById("choix-perso").append(option)
}

async function abandonner(){
    const donnees = await api("POST" , "/api/reverse/giveup")
    afficherFin("C'était : " + donnees.personnage.nom)
}

function brancherBoutonDefi(){
    document.getElementById("btn-abandon").addEventListener("click" , () => {abandonner()})
    document.getElementById("btn-rejouer").addEventListener("click" , () => {initDefi()})
    document.getElementById("btn-proposer").addEventListener("click" , () => {proposerPerso()})
}

async function proposerPerso() {
    const idPerso = Number(document.getElementById("choix-perso").value)
    const donnees = await api("POST" , "/api/reverse/guess" , {personnage_id : idPerso})
    if (donnees.gagne === true){
        afficherFin("Gagné !")
    } else {
        const ligne = document.createElement("li")
        ligne.textContent = "Raté ce n'est pas lui"
        document.getElementById("historique").append(ligne)
    }
    
}