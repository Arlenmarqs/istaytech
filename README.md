# StayTech

\<p align="center">   \<strong>StayTech — Sua loja de tecnologia!\</strong> \</p>

\<p align="center">   Loja virtual de produtos e acessórios tecnológicos, desenvolvida como projeto de estudo e portfólio, com foco na evolução de habilidades em desenvolvimento Full Stack. \</p>

---

## Sobre o projeto

A **StayTech** é uma loja virtual em desenvolvimento, criada para simular a experiência de um e-commerce de produtos tecnológicos.

Atualmente, o projeto possui um front-end funcional desenvolvido com HTML, CSS e JavaScript puro, com catálogo dinâmico, sistema de busca, filtros por categoria e carrinho de compras com persistência de dados.

O objetivo é evoluir gradualmente a aplicação, implementando uma API, banco de dados e funcionalidades de gerenciamento de usuários e pedidos.

## Demonstração

<img width="1889" height="962" alt="tela1" src="https://github.com/user-attachments/assets/4bf9d8d0-a209-4edf-9c5a-ecafd995d3f6" />

\<!-- ![Página inicial da StayTech]\ <img width="1893" height="961" alt="tela2" src="https://github.com/user-attachments/assets/83b21aea-9c0d-4b53-b804-c88151e65f5b" />
 -->

## Funcionalidades

- [x] Catálogo dinâmico de produtos carregado a partir de arquivo CSV.
- [x] Organização de produtos em Lançamentos e Ofertas.
- [x] Busca de produtos por nome.
- [x] Filtros por categoria.
- [x] Carrinho de compras com modal.
- [x] Controle de quantidade por produto.
- [x] Cálculo automático do valor total.
- [x] Formatação de preços em Real Brasileiro (BRL).
- [x] Persistência do carrinho utilizando LocalStorage.
- [x] Layout responsivo para diferentes dispositivos.

## Tecnologias utilizadas

| Tecnologia   | Aplicação                          |
| ------------ | ---------------------------------- |
| HTML5        | Estrutura da aplicação             |
| CSS3         | Estilização e responsividade       |
| JavaScript   | Lógica e interatividade            |
| CSV          | Armazenamento inicial dos produtos |
| LocalStorage | Persistência dos dados do carrinho |
| Font Awesome | Biblioteca de ícones               |

## Como executar o projeto

Como os produtos são carregados utilizando `fetch()`, é necessário executar o projeto através de um servidor HTTP.

**Opção 1 — VS Code (Live Server)**

1. Clone o repositório.
2. Abra a pasta do projeto no VS Code.
3. Instale a extensão Live Server.
4. Clique em **Go Live**.

**Opção 2 — Python**

Com Python instalado, execute no terminal:

```bash
python -m http.server 8000
```

Acesse no navegador:

```text
http://localhost:8000
```

## Estrutura do projeto

```text
istaytech/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── dados/
│   └── produtos.csv
└── img/
```

## Roadmap

### Front-end

- [x] Catálogo dinâmico de produtos.
- [x] Busca e filtros por categoria.
- [x] Carrinho com persistência no LocalStorage.
- [ ] Imagens reais para todos os produtos.
- [ ] Melhorias na interação do carrinho.
- [ ] Deploy da aplicação.

### Back-end

- [ ] Desenvolvimento de API com Node.js e Express.
- [ ] Integração com banco de dados PostgreSQL.
- [ ] Cadastro e autenticação de usuários com JWT.
- [ ] Integração do catálogo com o banco de dados.
- [ ] Sistema de pedidos e finalização de compras.
- [ ] Painel administrativo para gerenciamento de produtos.

### Evolução tecnológica

- [ ] Reestruturação do front-end utilizando React.
- [ ] Migração para TypeScript.

## Aprendizados

Este projeto está sendo utilizado para praticar e consolidar conhecimentos em:

- Manipulação do DOM com JavaScript.
- Consumo e carregamento de dados.
- Manipulação de arrays e objetos.
- Eventos e interatividade.
- Persistência de dados no navegador.
- Organização de arquivos e estrutura de projetos.
- Controle de versão utilizando Git e GitHub.

## Status do projeto

**Em desenvolvimento.**

A aplicação possui funcionalidades de front-end implementadas. Recursos como autenticação, checkout e integração com banco de dados ainda fazem parte dos próximos objetivos.

## Autor

Desenvolvido por **Arlen Marques**.

GitHub: [@Arlenmarqs](https://github.com/Arlenmarqs)
