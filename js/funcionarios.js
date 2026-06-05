const ref = db.ref("funcionarios");

let idcapturado = null;

$("#cancelar").hide();

/* SALVAR */
$("#salvar").click(function () {
    let nome = $("#nome").val().toUpperCase();
    let salario = parseFloat($("#salario").val());
    let cargo = $("#cargo").val();

    if (nome === "" || isNaN(salario) || cargo === "") {
        alert("Preencha todos os campos!");
        return;
    }

    if (idcapturado) {
        ref.child(idcapturado).update({ nome, salario, cargo });
        resetar();
    } else {
        ref.push({ nome, salario, cargo });
    }

    limpar();
});

/* LISTAR */
ref.on("value", dados_tabela => {
    $("#lista").empty();

    $("#lista").append(`
        <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Salário</th>
            <th>Cargo</th>
            <th colspan="2">Opções</th>
        </tr>
    `);

    dados_tabela.forEach(registro => {
        let reg = registro.val();
        let id = registro.key;

        $("#lista").append(`
            <tr>
                <td>${id}</td>
                <td>${reg.nome}</td>
                <td>R$ ${Number(reg.salario).toFixed(2)}</td>
                <td>${reg.cargo}</td>
                <td>
                    <button class="btn btn-danger btn-sm" onclick="excluir('${id}')">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
                <td>
                    <button class="btn btn-warning btn-sm"
                        onclick="editar('${id}', '${reg.nome}', '${reg.salario}', '${reg.cargo}')">
                        <i class="bi bi-pencil"></i>
                    </button>
                </td>
            </tr>
        `);
    });
});

/* LIMPAR */
function limpar() {
    $("#nome").val("");
    $("#salario").val("");
    $("#cargo").val("");
    $("#nome").focus();
}

/* EDITAR */
function editar(id, nome, salario, cargo) {
    $("#nome").val(nome);
    $("#salario").val(salario);
    $("#cargo").val(cargo);

    idcapturado = id;

    $("#cancelar").show().addClass("btn-danger");

    $("#salvar")
        .text("Atualizar")
        .removeClass("btn-primary")
        .addClass("btn-success");

    $("#status").text("Editando registro...");
}

/* RESETAR */
function resetar() {
    idcapturado = null;
    limpar();

    $("#status").text("");

    $("#salvar")
        .text("Salvar")
        .removeClass("btn-success")
        .addClass("btn-primary");

    $("#cancelar").hide();
}

/* CANCELAR */
$("#cancelar").click(function () {
    resetar();
});

/* EXCLUIR */
function excluir(id) {
    if (confirm("Deseja excluir este funcionário?")) {
        ref.child(id).remove()
            .then(() => {
                alert("Funcionário excluído");
            })
            .catch((erro) => {
                alert("Erro ao excluir: " + erro.message);
            });
    }
}

/* SALÁRIO só números decimais */
$("#salario").on("input", function () {
    let valor = $(this).val();

    valor = valor.replace(",", "."); 
    valor = valor.replace(/[^0-9.]/g, ""); 

    $(this).val(valor);
});