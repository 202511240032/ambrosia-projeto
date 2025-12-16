/* --- 1. FUNÇÃO DE SALVAR O CADASTRO --- */
function salvarCadastro(tipoUsuario) {
    var usuarioNovo = document.getElementById("novoUsuario").value;
    var senhaNova = document.getElementById("novaSenha").value;

    if (usuarioNovo === "" || senhaNova === "") {
        alert("Por favor, preencha o Usuário e a Senha!");
        return;
    }

    // SALVA OS DADOS
    localStorage.setItem("usuarioSalvo", usuarioNovo.toLowerCase());
    localStorage.setItem("senhaSalva", senhaNova);
    localStorage.setItem("tipoSalvo", tipoUsuario); 

    alert("Conta criada com sucesso!\nTipo: " + tipoUsuario.toUpperCase());
    window.location.href = "login.html";
}

/* --- 2. FUNÇÃO DE LOGIN --- */
function verificarLogin() {
    var usuarioDigitado = document.getElementById("usuario").value.toLowerCase();
    var senhaDigitada = document.getElementById("senha").value;
    var erro = document.getElementById("msg-erro");

    var usuarioMemoria = localStorage.getItem("usuarioSalvo");
    var senhaMemoria = localStorage.getItem("senhaSalva");
    var tipoMemoria = localStorage.getItem("tipoSalvo");

    // Verifica Usuário Recém Criado
    if (usuarioDigitado === usuarioMemoria && senhaDigitada === senhaMemoria) {
        if (tipoMemoria === 'idoso') {
            window.location.href = "painel-idoso.html";
        } else {
            window.location.href = "painel.html";
        }
    
    // Verifica Usuários Fixos
    } else if (usuarioDigitado === "dani" && senhaDigitada === "123") {
        window.location.href = "painel-idoso.html";

    } else if (usuarioDigitado === "iza" && senhaDigitada === "123") {
        window.location.href = "painel.html";

    } else {
        if (erro) { erro.style.display = "block"; }
        else { alert("Usuário ou senha incorretos!"); }
    }
}

/* --- 3. FUNÇÃO DE TAREFAS --- */
function adicionarTarefa() {
    var input = document.getElementById("inputTarefa");
    var lista = document.getElementById("lista-tarefas");

    if (input.value === "") { alert("Escreva uma tarefa!"); return; }

    var novoItem = document.createElement("li");
    novoItem.className = "tarefa-item";
    novoItem.innerHTML = `<span>${input.value}</span><button class="btn-check" onclick="this.parentElement.style.display='none'">✔</button>`;
    
    lista.appendChild(novoItem);
    input.value = "";
}