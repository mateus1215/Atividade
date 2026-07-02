// ================================
// BOTÃO VOLTAR AO TOPO
// ================================

const botaoTopo = document.getElementById("topo");

window.addEventListener("scroll", function () {

    if (window.scrollY > 200) {
        botaoTopo.style.display = "block";
    } else {
        botaoTopo.style.display = "none";
    }

});

botaoTopo.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ================================
// VALIDAÇÃO DO FORMULÁRIO
// ================================

const formulario = document.getElementById("formContato");

if (formulario) {

    formulario.addEventListener("submit", function (event) {

        event.preventDefault();

        let nome = document.getElementById("nome").value.trim();
        let email = document.getElementById("email").value.trim();
        let mensagem = document.getElementById("mensagem").value.trim();

        if (nome === "" || email === "" || mensagem === "") {

            alert("Preencha todos os campos!");

            return;
        }

        if (!email.includes("@") || !email.includes(".")) {

            alert("Digite um e-mail válido!");

            return;
        }

        document.getElementById("mensagemSucesso").innerHTML =
            "<strong>Mensagem enviada com sucesso!</strong>";

        formulario.reset();

    });

}

// ================================
// ANIMAÇÃO DOS CARDS
// ================================

const elementos = document.querySelectorAll(".efeito");

function aparecerElementos() {

    elementos.forEach(function (elemento) {

        const posicao = elemento.getBoundingClientRect().top;

        if (posicao < window.innerHeight - 100) {

            elemento.classList.add("aparecer");

        }

    });

}

window.addEventListener("scroll", aparecerElementos);

aparecerElementos();