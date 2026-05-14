let usuarios = [];
let editandoIndex = null;
const id = (nome) => document.getElementById(nome);

id("salvar").addEventListener("click", salvar);
id("campoBusca").addEventListener("input", buscar);
id("filtrarTipo").addEventListener("change", buscar);
id("btnAZ").addEventListener("click", () => ordenar("AZ"));
id("btnRecente").addEventListener("click", () => ordenar("recente"));
id("btnAntigo").addEventListener("click", () => ordenar("antigo"));
id("lista").addEventListener("click", function (evento) {

    if (evento.target.className == "editar") editar(evento.target.value);
    if (evento.target.className == "remover") remover(evento.target.value);
});

function salvar() {
    const nome = id("nome").value;
    const idade = id("idade").value;
    if (nome == "" || idade == "") {
        mostrarErro("Preencha todos os campos!");
        return;
    } else if (idade < 18) {
        mostrarErro("A idade minima e 18 anos!");
        return;
    }
    if (editandoIndex === null) {
        usuarios.push({ nome, idade, data: new Date() });
    } else {
        usuarios[editandoIndex] = { nome, idade, data: usuarios[editandoIndex].data };
        editandoIndex = null;
    }
    limparCampos();
    listar();
}

function listar(listaParaExibir = usuarios) {
    const lista = id("lista");
    lista.innerHTML = "";
    listaParaExibir.forEach((user) => {
        const index = usuarios.indexOf(user);
        lista.innerHTML += `
            <li>
                ${user.nome} - ${user.idade}
                <button class="editar" value="${index}">Editar</button>
                <button class="remover" value="${index}">Remover</button>
            </li>
        `;
    });
}

function editar(index) {
    const user = usuarios[index];
    id("nome").value = user.nome;
    id("idade").value = user.idade;
    editandoIndex = index;
}

function remover(index) {
    Swal.fire({
        title: "هل تريد الاستمرار؟",
        icon: "question",
        iconHtml: "؟",
        confirmButtonText: "نعم",
        cancelButtonText: "لا",
        showCancelButton: true,
        showCloseButton: true,
        background: "#111 url('matrixrain.gif') center / cover no-repeat",
        color: "#fff",  
        confirmButtonColor: "#00ff9d",
        cancelButtonColor: "#444"
    }).then((resultado) => {
        if (resultado.isConfirmed) {
            usuarios.splice(index, 1);
            listar();
        }
    });
}

function limparCampos() {
    id("nome").value = "";
    id("idade").value = "";
}

function mostrarErro(texto) {
    Swal.fire({
        icon: "error",
        title: "Oops...",
        text: texto,
        footer: "<a href=\"#\">Verifique os dados e tente novamente.</a>",
        background: "linear-gradient(rgba(0,0,0,0.15), rgba(0,0,0,0.15)), url('matrixrain.gif') center / cover no-repeat",
        color: "#fff",
        confirmButtonColor: "#00ff9d"
    });
}

function buscar() {
    const termo = id("campoBusca").value.toLowerCase();
    const tipo = id("filtrarTipo").value;
    const listaFiltrada = usuarios.filter((user) =>
        String(user[tipo]).toLowerCase().includes(termo)
    );
    listar(listaFiltrada);
}

function ordenar(criterio) {
    if (criterio === "AZ") {
        usuarios.sort((a, b) => a.nome.localeCompare(b.nome));
    } else {
        usuarios.sort((a, b) => criterio === "recente" ? b.data - a.data : a.data - b.data);
    }
    listar();
}

listar();
