const foto = [
    "fotooo.jpeg",
    "me.png"
];

let I = 0

document.getElementById("imgs").src = foto[I];

setInterval(function(){

    I++;

    if(I >= foto.length){
        I = 0;
    }

    document.getElementById("imgs").src = foto[I];
    
}, 4500)