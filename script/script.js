function validarLogin() {
    var usuario = document.getElementById("usuario").value;
    var senha = document.getElementById("senha").value;
    var mensagem = document.getElementById("mensagem");

    if (usuario === "user" && senha === "1234") {
        mensagem.innerHTML = "login realizado com sucesso";
       
    } else {
        mensagem.innerHTML = "usuário ou senha incorretos!";
       
    }
    return false; 
}