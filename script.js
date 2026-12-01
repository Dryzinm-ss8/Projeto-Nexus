
const formulario = document.getElementById("contactForm");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = formulario.querySelector('input[type="text"]').value;
    const email = formulario.querySelector('input[type="email"]').value;
    const assunto = formulario.querySelectorAll('input[type="text"]')[1].value;
    const mensagem = formulario.querySelector("textarea").value;

    if (!nome || !email || !assunto || !mensagem) {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    alert(
        "Mensagem enviada com sucesso!\n\n" +
        "Nome: " + nome +
        "\nE-mail: " + email +
        "\nAssunto: " + assunto
    );

    formulario.reset();

});
