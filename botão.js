let ListaPessoas = JSON.parse(localStorage.getItem("pessoa")) || [];

let botao = document.getElementById("enviar");
if(botao){

    botao.addEventListener("click", function(){
    let nome = document.getElementById("nome").value;

    let rg = document.getElementById("rg").value;

    let pessoa = { nome, rg };

    ListaPessoas.push(pessoa);

    localStorage.setItem("pessoa", JSON.stringify(ListaPessoas));

    document.getElementById("nome").value = "";
    document.getElementById("rg").value = "";

});

};

let corpo = document.getElementById("tabela")

if(corpo) {
    ListaPessoas.forEach(function(pessoa){
        let linha = document.createElement("tr");

        let TdNome = document.createElement("td");
        TdNome.textContent = pessoa.nome;

        let TdRg = document.createElement("td");
        TdRg.textContent = pessoa.rg;

        linha.appendChild(TdNome);
        linha.appendChild(TdRg);

        corpo.appendChild(linha);

    })
        
    };
