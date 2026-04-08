//1. Ouvir o evento de quando o usuário sair do campo de CEP
document.getElementById("cep").addEventListener("blur", (evento) => {
    const elemento = evento.target;
    const cepInformado = elemento.value;
   
    //2. Validar CEP
    if(!(cepInformado.length === 8))
        return;

    //3. Fazer busca no ViaCEP
    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
    .then(response => response.json())
    .then(data => {

        //3.1 Processamento da pagina
        if(!data.erro){
            document.getElementById('logradouro').value = data.logradouro;
            document.getElementById('bairro').value = data.bairro;
            document.getElementById('cidade').value = data.localidade;
            document.getElementById('estado').value = data.uf;

            salvarDados(); 
        }else{
            alert("CEP não encontrado.")
        }
    })
    .catch(error => console.error("Erro ao buscar CEP: ", error));
    
});


//  Funcão pra salvar
function salvarDados(){
    const dados = {
        nome: document.getElementById("nome").value,
        cep: document.getElementById("cep").value,
        logradouro: document.getElementById("logradouro").value,
        bairro: document.getElementById("bairro").value,
        cidade: document.getElementById("cidade").value,
        estado: document.getElementById("estado").value
    };

    localStorage.setItem("cadastro", JSON.stringify(dados));
}


//  Salvar sempre que digitar
document.querySelectorAll("input").forEach(input => {
    input.addEventListener("input", salvarDados);
});


//  Restaurar quando abrir a pagina
window.addEventListener("load", () => {
    const dadosSalvos = localStorage.getItem("cadastro");

    if (dadosSalvos) {
        const dados = JSON.parse(dadosSalvos);

        document.getElementById("nome").value = dados.nome || "";
        document.getElementById("cep").value = dados.cep || "";
        document.getElementById("logradouro").value = dados.logradouro || "";
        document.getElementById("bairro").value = dados.bairro || "";
        document.getElementById("cidade").value = dados.cidade || "";
        document.getElementById("estado").value = dados.estado || "";
    }
});