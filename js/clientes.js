const ref = db.ref("clientes");

let idcapturado = null;

$("#cancelar").hide();

$("#salvar").click(function () {
    let nome = $("#nome").val().toUpperCase();
    let email = $("#email").val().toLowerCase();
    let telefone = $("#telefone").val();

    if (nome === "" || email === "" || telefone === "") {
        alert("Preencha todos os campos!");
        return;
    }

    if (idcapturado) {
        ref.child(idcapturado).update({ nome, email, telefone });
        resetar();
    } else {
        ref.push({ nome, email, telefone });
    }

    limpar();
});

ref.on("value", dados_tabela => {
    $("#lista").empty();

    $("#lista").append(`
        <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>E-mail</th>
            <th>Telefone</th>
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
                <td>${reg.email}</td>
                <td>${reg.telefone}</td>
                <td>
                    <button class="btn btn-danger btn-sm" onclick="excluir('${id}')">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
                <td>
                    <button class="btn btn-warning btn-sm"
                        onclick="editar('${id}', '${reg.nome}', '${reg.email}', '${reg.telefone}')">
                        <i class="bi bi-pencil"></i>
                    </button>
                </td>
            </tr>
        `);
    });
});

$("#telefone").on("input", function () {
    let valor = $(this).val();
    // remove tudo que não for número
    valor = valor.replace(/\D/g, "");
    // limita a 11 dígitos (DDD + número)
    valor = valor.substring(0, 11);
    // aplica máscara
    if (valor.length > 10) {
        valor = valor.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
    } else if (valor.length > 6) {
        valor = valor.replace(/(\d{2})(\d{4})(\d+)/, "($1) $2-$3");
    } else if (valor.length > 2) {
        valor = valor.replace(/(\d{2})(\d+)/, "($1) $2");
    } else if (valor.length > 0) {
        valor = "(" + valor;
    }
    $(this).val(valor);
});

function limpar() {
    $("#nome").val("");
    $("#email").val("");
    $("#telefone").val("");
    $("#nome").focus();
}

function editar(id, nome, email, telefone) {
    $("#nome").val(nome);
    $("#email").val(email);
    $("#telefone").val(telefone);

    idcapturado = id;

    $("#cancelar").show()
        .addClass("btn-danger");

    $("#salvar")
        .text("Atualizar")
        .removeClass("btn-primary")
        .addClass("btn-success");

    $("#status").text("Editando registro...");
}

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

$("#cancelar").click(function () {
    resetar();
});

function excluir(id) {
    if (confirm("Deseja excluir este cliente?")) {
        db.ref("clientes/" + id).remove();
    }
}