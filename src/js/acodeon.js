const itensPerguntasRespostas = document.querySelectorAll(".acordeon-item");

itensPerguntasRespostas.forEach(function (item) {
    item.addEventListener("click", function () {
        const itemAtivo = document.querySelector(".ativo")
        itemAtivo.classList.remove("ativo")

        item.classList.add("ativo");
    })
})