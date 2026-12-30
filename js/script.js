function formatarPreco(valor) {
    return Number(valor).toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
        style: 'currency',
        currency: 'BRL'
    });
}
async function carregarProdutosCSV(csvUrl) {
    const res = await fetch(csvUrl);

    if (!res.ok) {
        throw new Error("Erro ao carregar o CSV");
    }

    const text = await res.text();
    const linhas = text.trim().split(/\r?\n/);
    const cabecalho = linhas[0].split(',');

    const produtos = linhas.slice(1).map(linha => {
        const colunas = linha.split(',');
        const obj = {};

        cabecalho.forEach((chave, i) => {
            obj[chave.trim()] = colunas[i]?.trim() || "";
        });

        obj.preco = parseFloat(obj.preco);

        return obj;
    });

    return produtos;
}

function renderizarProdutos(produtos, containerId) {
    const container = document.getElementById(containerId);

    if (!container) return;

    container.innerHTML = "";

    produtos.forEach(produto => {
        const card = document.createElement('div');
        card.classList.add('card');

        card.innerHTML = `
            <img src="${produto.imagem}" alt="${produto.nome}">
            <h3>${produto.nome}</h3>
            <p class="preco">${formatarPreco(produto.preco)}</p>
            <a href="${produto.link}" class="btn" target="_blank" rel="noopener noreferrer">
                Ver opções
            </a>
            <button class="btn btn-carrinho" data-id="${produto.id}">
    Adicionar ao carrinho
</button>
        `;

        container.appendChild(card);
    });
}

function filtrarProdutos(produtos, termo, categoria) {
    return produtos.filter(produto => {

        const correspondeNome = produto.nome
            .toLowerCase()
            .includes(termo.toLowerCase());

        const correspondeCategoria = categoria === null ||
            produto.categoria === categoria;

        return correspondeNome && correspondeCategoria;
    });
}

(async function () {

    try {
        let produtos;
        try {
            const res = await fetch('http://localhost:3000/produtos');
            if (!res.ok) throw new Error('API indisponível');
            produtos = await res.json();
            console.log('Produtos carregados da API');
        } catch {
            produtos = await carregarProdutosCSV('dados/produtos.csv');
            console.log('API indisponível, usando CSV');
        }
        function adicionarAoCarrinho(id) {
            const produto = produtos.find(p => String(p.id) === String(id));

            if (!produto) return;

            const itemExistente = carrinho.find(
                item => item.id === String(id)
            );

            if (itemExistente) {
                itemExistente.quantidade++;
            } else {
                carrinho.push({
                    id: String(produto.id),
                    nome: produto.nome,
                    preco: produto.preco,
                    imagem: produto.imagem,
                    quantidade: 1
                });
            }

            salvarCarrinho();
            atualizarContadorCarrinho();

            console.log('Carrinho atualizado:', carrinho);
        }
        const listaCarrinho = document.getElementById('listaCarrinho');

        listaCarrinho.addEventListener('click', function (event) {
            const botao = event.target.closest('.btn-remover');

            if (!botao) return;

            removerDoCarrinho(botao.dataset.id);
        });
        const iconeCarrinho = document.getElementById('iconeCarrinho');
        const modalCarrinho = document.getElementById('modalCarrinho');
        const fecharCarrinho = document.getElementById('fecharCarrinho');

        iconeCarrinho.addEventListener('click', () => {
            renderizarCarrinho();
            modalCarrinho.style.display = 'flex';
        });

        fecharCarrinho.addEventListener('click', () => {
            modalCarrinho.style.display = 'none';
        });

        modalCarrinho.addEventListener('click', (event) => {
            if (event.target === modalCarrinho) {
                modalCarrinho.style.display = 'none';
            }
        });
        const lancamentos = produtos.filter(p => p.tipo === 'lancamento');
        const ofertas = produtos.filter(p => p.tipo === 'oferta');

        renderizarProdutos(lancamentos, 'produtos-lancamentos');
        renderizarProdutos(ofertas, 'produtos-oferta');

        const inputBusca = document.getElementById('busca');
        const iconeBusca = document.getElementById('iconeBusca');

        const secaoBusca = document.getElementById('secao-busca');
        const containerResultados = document.getElementById('resultados-busca');
        const mensagemBusca = document.getElementById('mensagem-busca');

        const secoesProdutos = document.querySelectorAll('main > section.produtos');

        let categoriaSelecionada = null;

        function atualizarBusca() {
            console.log("Busca acionada!");
            console.log("Texto digitado:", inputBusca.value);
            const termo = inputBusca.value.trim();

            const resultados = filtrarProdutos(
                produtos,
                termo,
                categoriaSelecionada
            );

            const pesquisando = termo !== "" || categoriaSelecionada !== null;

            secaoBusca.hidden = !pesquisando;

            secoesProdutos.forEach(secao => {
                if (secao !== secaoBusca) {
                    secao.hidden = pesquisando;
                }
            });

            renderizarProdutos(resultados, 'produtos-busca');

            mensagemBusca.textContent = resultados.length === 0
                ? "Nenhum produto encontrado."
                : "";
        }

        inputBusca.addEventListener('input', atualizarBusca);

        iconeBusca.addEventListener('click', atualizarBusca);
        console.log("Eventos da busca registrados!");
        const categorias = document.querySelectorAll('.cat-item');

        categorias.forEach(item => {
            item.addEventListener('click', () => {

                categoriaSelecionada = item.dataset.categoria;

                atualizarBusca();
            });
        });
        document.getElementById('limparFiltro').addEventListener('click', () => {
            inputBusca.value = '';
            categoriaSelecionada = null;
            atualizarBusca();
        });
        document.addEventListener('click', function (event) {
            const botao = event.target.closest('.btn-carrinho');

            if (!botao) return;

            adicionarAoCarrinho(botao.dataset.id);
        });
    } catch (erro) {
        console.error("Erro ao carregar produtos:", erro);
    }

})()

// Recupera o carrinho salvo
let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

// Salva o carrinho no navegador
function salvarCarrinho() {
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
}

// Atualiza o contador do carrinho
function atualizarContadorCarrinho() {
    const contador = document.getElementById('contadorCarrinho');

    const quantidade = carrinho.reduce((total, produto) => {
        return total + produto.quantidade;
    }, 0);

    contador.textContent = quantidade;
}

atualizarContadorCarrinho();

function renderizarCarrinho() {
    const listaCarrinho = document.getElementById('listaCarrinho');
    const totalCarrinho = document.getElementById('totalCarrinho');

    listaCarrinho.innerHTML = '';

    if (carrinho.length === 0) {
        listaCarrinho.innerHTML = '<p>Seu carrinho está vazio.</p>';
        totalCarrinho.textContent = formatarPreco(0);
        return;
    }

    let total = 0;

    carrinho.forEach(produto => {
        const subtotal = produto.preco * produto.quantidade;

        total += subtotal;

        const item = document.createElement('div');

        item.classList.add('item-carrinho');

        item.innerHTML = `
            <div>
                <h3>${produto.nome}</h3>

                <p>Quantidade: ${produto.quantidade}</p>

                <p>Preço: ${formatarPreco(produto.preco)}</p>

                <p>Subtotal: ${formatarPreco(subtotal)}</p>

                <button class="btn-remover" data-id="${produto.id}">
                    Remover produto
                </button>
            </div>
        `;

        listaCarrinho.appendChild(item);
    });

    totalCarrinho.textContent = formatarPreco(total);
}

function removerDoCarrinho(id) {
    carrinho = carrinho.filter(
        produto => produto.id !== String(id)
    );

    salvarCarrinho();
    atualizarContadorCarrinho();
    renderizarCarrinho();
}
;

const modalLogin = document.getElementById('modalLogin');
const btnEntrar = document.getElementById('btnEntrar');
const fecharLogin = document.getElementById('fecharLogin');
const formLogin = document.getElementById('formLogin');
const loginErro = document.getElementById('loginErro');

function atualizarBotaoEntrar() {
    const usuario = JSON.parse(localStorage.getItem('usuario') || 'null');
    btnEntrar.textContent = usuario ? `Olá, ${usuario.nome}` : 'Entrar';
}

btnEntrar.addEventListener('click', () => {
    const token = localStorage.getItem('token');
    if (token) {
        // Já logado: clicar desloga
        localStorage.removeItem('token');
        localStorage.removeItem('usuario');
        atualizarBotaoEntrar();
        return;
    }
    loginErro.hidden = true;
    modalLogin.style.display = 'flex';
});

fecharLogin.addEventListener('click', () => {
    modalLogin.style.display = 'none';
});

modalLogin.addEventListener('click', (evento) => {
    if (evento.target === modalLogin) {
        modalLogin.style.display = 'none';
    }
});

formLogin.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const email = document.getElementById('loginEmail').value.trim();
    const senha = document.getElementById('loginSenha').value;

    try {
        const res = await fetch('http://localhost:3000/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, senha })
        });

        const dados = await res.json();

        if (!res.ok) {
            loginErro.textContent = dados.erro || 'Erro ao fazer login';
            loginErro.hidden = false;
            return;
        }

        localStorage.setItem('token', dados.token);
        localStorage.setItem('usuario', JSON.stringify(dados.usuario));

        modalLogin.style.display = 'none';
        formLogin.reset();
        atualizarBotaoEntrar();
    } catch {
        loginErro.textContent = 'Servidor indisponível. O backend tá rodando?';
        loginErro.hidden = false;
    }
});

atualizarBotaoEntrar();