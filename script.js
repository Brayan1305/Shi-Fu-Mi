const pierres = document.querySelector('#pierres')
pierres.innerText = 'Pierre'

const feuilles = document.querySelector('#feuilles')
feuilles.innerText = 'Feuille'

const ciseaux = document.querySelector('#ciseaux')
ciseaux.innerText = 'Ciseau'

pierres.addEventListener("click" , ()=> console.log( 'Tu as choisi:' ,pierres.innerText))
feuilles.addEventListener("click" , ()=> console.log( 'Tu as choisi:' ,feuilles.innerText))
ciseaux.addEventListener("click" , ()=> console.log( 'Tu as choisi:' ,ciseaux.innerText))

let btn = true
let joueur
let bot

function choix(joueur,bot){
if((joueur === 'Pierre' && bot === 'Ciseau') || (joueur === 'Ciseau' && bot === 'Feuille') || (joueur === 'Feuille' && bot === 'Pierre')){
    console.log('gagné')
}else if((joueur === 'Pierre' && bot === 'Pierre') || (joueur === 'Ciseau' && bot === 'Ciseau') || (joueur === 'Feuille' && bot === 'Feuille')){
    console.log('égalité')
}else{
    console.log('perdu')
}

}
let score = 0
if(joueur === 'gagné' || bot === 'gagné'){
    score += 50
}else if(joueur === 'égalité' || bot === 'égalité'){
    score += 0
}else if(joueur === 'perdu' || bot === 'perdu'){
    if(score >= 10){
        score -= 10
    }else{
        score = 0
    }
}
console.log(joueur, 'tu as', score, 'points')
console.log(bot, 'tu as', score, 'points')

if(vies === 0){
    btn = false
    console.log('Game Over💔💔💔')
}
