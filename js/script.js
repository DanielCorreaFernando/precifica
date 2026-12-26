
// ELEMENTOS HTML

const form = document.getElementById("form-produto");

const campoNome = document.getElementById("nome");

const campoCusto = document.getElementById("custo");

const campoVenda = document.getElementById("venda");

const listaProdutos = document.getElementById("lista-produtos");

const totalProdutos = document.getElementById("total-produtos");

const faturamento = document.getElementById("faturamento");

const lucro = document.getElementById("lucro");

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

        linha.innerHTML = `
            <td>${produto.nome}</td>
            <td>R$ ${produto.custo.toFixed(2)}</td>
            <td>R$ ${produto.venda.toFixed(2)}</td>
            <td>R$ ${(produto.venda - produto.custo).toFixed(2)}</td>
            <td>${(((produto.venda - produto.custo) / produto.venda) * 100).toFixed(2)}%</td>

            <td>
                <button onclick="editarProduto(${produto.id})">
                    Editar
                </button>

                <button onclick="excluirProduto(${produto.id})">
                    Excluir
                </button>
            </td>
        `;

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

    faturamento.textContent = totalVendas.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    lucro.textContent = totalLucro.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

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

}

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
