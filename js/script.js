
// ELEMENTOS HTML

const form = document.getElementById("form-produto");

const campoNome = document.getElementById("nome");

const campoCusto = document.getElementById("custo");

const campoVenda = document.getElementById("venda");

const listaProdutos = document.getElementById("lista-produtos");

const totalProdutos = document.getElementById("total-produtos");

const faturamento = document.getElementById("faturamento");

const lucro = document.getElementById("lucro");

const formatarMoeda = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
});

const btnCancelar = document.getElementById("btn-cancelar");

// LISTA DE PRODUTOS

let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

let proximoId = produtos.length > 0
    ? Math.max(...produtos.map(function(produto) {
        return produto.id;
    })) + 1
    : 1;

let idEditando = null;

// SALVAR PRODUTOS NO LOCAL STORAGE

function salvarProdutos() {

    localStorage.setItem("produtos", JSON.stringify(produtos));

}

// CADASTRAR PRODUTO


function renderizarProdutos() {

    listaProdutos.innerHTML = "";

    produtos.forEach(function(produto) {

        const linha = document.createElement("tr");

       const colunaNome = document.createElement("td");
colunaNome.textContent = produto.nome;

const colunaCusto = document.createElement("td");
colunaCusto.textContent = formatarMoeda.format(produto.custo);

const colunaVenda = document.createElement("td");
colunaVenda.textContent = formatarMoeda.format(produto.venda);

const colunaLucro = document.createElement("td");
colunaLucro.textContent = formatarMoeda.format(produto.venda - produto.custo);

const colunaMargem = document.createElement("td");
colunaMargem.textContent =
    (((produto.venda - produto.custo) / produto.venda) * 100).toFixed(2) + "%";

const colunaAcoes = document.createElement("td");

colunaAcoes.innerHTML = `
    <button onclick="editarProduto(${produto.id})">Editar</button>
    <button onclick="excluirProduto(${produto.id})">Excluir</button>
`;

linha.append(
    colunaNome,
    colunaCusto,
    colunaVenda,
    colunaLucro,
    colunaMargem,
    colunaAcoes
);

        listaProdutos.appendChild(linha);

    });

}

function atualizarIndicadores() {

    const quantidade = produtos.length;

    const totalVendas = produtos.reduce(function(total, produto) {
        return total + produto.venda;
    }, 0);

    const totalLucro = produtos.reduce(function(total, produto) {
        return total + (produto.venda - produto.custo);
    }, 0);

    totalProdutos.textContent = quantidade;

    faturamento.textContent = formatarMoeda.format(totalVendas);

lucro.textContent = formatarMoeda.format(totalLucro);

}


// EDITAR PRODUTO


function editarProduto(id) {

    const produto = produtos.find(function(item) {
        return item.id === id;
    });

    campoNome.value = produto.nome;
    campoCusto.value = produto.custo;
    campoVenda.value = produto.venda;

    idEditando = id;

    document.getElementById("btn-cadastrar").textContent =
        "Salvar alterações";
    document.getElementById("btn-cancelar").style.display = "inline-block";
    btnCancelar.style.display = "inline-block";

    // CANCELAR EDIÇÃO
}
function cancelarEdicao() {

    idEditando = null;

    form.reset();

    document.getElementById("btn-cadastrar").textContent =
        "Adicionar produto";

    btnCancelar.style.display = "none";

}

btnCancelar.addEventListener("click", cancelarEdicao);

// EXCLUIR PRODUTO


function excluirProduto(id) {

    const confirmar = confirm(
        "Deseja realmente excluir este produto?"
    );

    if (confirmar) {

        produtos = produtos.filter(function(produto) {
            return produto.id !== id;
        });

        salvarProdutos();

        renderizarProdutos();
        atualizarIndicadores();

    }

}





form.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = campoNome.value.trim();

    const custo = Number(campoCusto.value);

    const venda = Number(campoVenda.value);

    if (!nome || custo <= 0 || venda <= 0 || !Number.isFinite(custo) || !Number.isFinite(venda)) {
        alert("Preencha os campos corretamente.");
        return;
    }

    if (venda <= custo) {
    alert("Atenção: o preço de venda deve ser maior que o custo.");
    return;
}

    if (idEditando !== null) {

        const produto = produtos.find(function(item) {
            return item.id === idEditando;
        });

        produto.nome = nome;
        produto.custo = custo;
        produto.venda = venda;

        idEditando = null;

        document.getElementById("btn-cadastrar").textContent =
            "Adicionar produto";

    } else {

        const produto = {
            id: proximoId++,
            nome: nome,
            custo: custo,
            venda: venda
        };

        produtos.push(produto);

    }

    salvarProdutos();

    renderizarProdutos();
    atualizarIndicadores();

form.reset();

});

renderizarProdutos();
atualizarIndicadores();
