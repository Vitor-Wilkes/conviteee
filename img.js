const fotos = [
    "carro.png",
    "iate.png",
    "jet.png",
    "dinheiro.png"
];

let i = 0

document.getElementById("img").src = fotos[i];

setInterval(function(){

    i++;

    if(i >= fotos.length){
        i = 0;
    }

    document.getElementById("img").src = fotos[i];
    
}, 3000)