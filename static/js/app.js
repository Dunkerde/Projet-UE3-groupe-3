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
  if (page === "defi") initDefi();
});


async function api(methode,url,donnees){
    if (url === "/api/game/start")
        return { question: { id : 3 , texte :"Est-ce une femme ?"}, numero :1}
    if (url === "/api/game/answer" && donnees.question_id === 4)
        return {proposition: { id : 7 , nom : "Jett" , jeu : "Valorant" , image : "img/jett.png"}}
    if (url === "/api/game/answer")
        return { question: { id : 4 , texte :"Est-ce un homme ?"}, numero : 2}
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
    document.getElementById("zone-question").hidden = true
    document.getElementById("zone-proposition").hidden = true
    document.getElementById("zone-fin").hidden = false
}